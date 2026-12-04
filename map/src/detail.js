// --- polish --- Close-zoom detail textures for the terrain.
//
// Fourteen of Will's photo textures (red dirt, gibber, cracked clay, banded ironstone, sandstone, leaf litter, forest
// floor, alpine grass, granite scree, pasture, stubble, soil, lake shore, beach sand) packed into ONE texture array
// (256 px layers with mipmaps: about 5 MB on the graphics card, one sampler, no extra draw call). The terrain shader
// picks layers per pixel from what the map already knows (biome weights, slope, local relief, paddock cells, beaches)
// and MULTIPLIES the painted biome colour by them, so the board-game look stays and the photos only add grain.
//   - Each tile is baked as "colour / its own average" (map/tools/build_textures.py): 0.5 = no change.
//   - Repeats are hidden by bending the tiling grid with slow noise and turning alternate layers 37 degrees, with
//     broad light and dark drifts on top: one texture lookup per layer, and usually only one or two layers per pixel.
//   - Rock layers are laid as strata: one texture axis runs up the slope, so bands follow the contours.
//   - Paddock layers turn with their paddock, so stubble rows run along the fences.
//   - Nothing is sampled until the camera is close (uDetail is 0 beyond about 560 km): no cost on the continent view.
// The tiles live in map/textures/oztextures.js as data: URLs. That script is added to the page only when detail
// textures are switched on (quality.detailTextures), and a data: image can go into WebGL from file://.
import * as THREE from "three";

export const DETAIL_LAYERS = 14;
export const DETAIL_GLSL_DECL = /* glsl */`
  uniform highp sampler2DArray uDetTex; uniform float uDetail; uniform vec4 uDetSeason;
  varying vec4 vTex;
  const mat2 DET_M = mat2(0.7986, -0.6018, 0.6018, 0.7986);
  // one tap per layer (0.5 = neutral); p is already warped, so the tiling grid is bent and never reads as a lattice
  vec3 detTap(float layer, vec2 p, vec2 gx, vec2 gy, float sc) {
    float s1 = 1.0 / sc;
    return textureGrad(uDetTex, vec3(p * s1, layer), gx * s1, gy * s1).rgb;
  }
  vec3 detTapR(float layer, vec2 p, vec2 gx, vec2 gy, float sc) {       // the same, turned 37 degrees (so two layers never share a grid)
    float s1 = 1.0 / sc;
    return textureGrad(uDetTex, vec3(DET_M * p * s1, layer), DET_M * gx * s1, DET_M * gy * s1).rgb;
  }
  // strata: u runs along the hillside, v up it, so the photo's bands lie along the contours
  vec3 detStrata(float layer, vec3 w, vec3 wx, vec3 wy, float sc) {
    vec2 a = vec2(dot(w.xz, vec2(0.6, 0.8)) / (sc * 1.7), (w.y * 1.5 + dot(w.xz, vec2(-0.8, 0.6)) * 0.2) / sc);
    vec2 ax = vec2(dot(wx.xz, vec2(0.6, 0.8)) / (sc * 1.7), (wx.y * 1.5 + dot(wx.xz, vec2(-0.8, 0.6)) * 0.2) / sc);
    vec2 ay = vec2(dot(wy.xz, vec2(0.6, 0.8)) / (sc * 1.7), (wy.y * 1.5 + dot(wy.xz, vec2(-0.8, 0.6)) * 0.2) / sc);
    return textureGrad(uDetTex, vec3(a, layer), ax, ay).rgb;
  }`;

// Runs inside the terrain's colour block. In scope there: vWP, vN, vRelief, vFarm, vDesert, vUrban, tn(), the paddock
// grid (R, h), and dBeach / dShore from the coast shading.
// Cost: two noise lookups, then ONE texture lookup for each layer that matters at this pixel (weights are sharpened so
// that is one or two layers almost everywhere). All of it is skipped while uDetail is 0.
export const DETAIL_GLSL = /* glsl */`
  if (uDetail > 0.003) {
    vec3 dP = vWP, dPx = dFdx(vWP), dPy = dFdy(vWP);
    vec2 gx = dPx.xz, gy = dPy.xz;
    float dCam = 1.0 - smoothstep(380.0, 820.0, length(vWP - cameraPosition));     // the far ground of a tilted view stays plain
    float patN = tn(vWP.xz / 47.0 + 3.3), dampN = tn(vWP.xz / 23.0 + 7.7);
    vec2 P = vWP.xz + (vec2(patN, dampN) - 0.5) * 9.0;                              // bend the tiling grid (hides the repeats)
    float steep = 1.0 - smoothstep(0.80, 0.97, normalize(vN).y);
    float rug = smoothstep(0.06, 0.45, vRelief);
    float arid = smoothstep(0.25, 0.75, vDesert);
    float wAlp = smoothstep(0.3, 0.7, vTex.y), wClay = smoothstep(0.3, 0.7, vTex.z);
    float wIron = vTex.w * (0.3 + 0.7 * max(rug, steep)) * (1.0 - wClay);
    float wSst = smoothstep(0.3, 0.7, steep * 0.75 + rug * 0.55 * arid) * (1.0 - wAlp) * (1.0 - vTex.w) * (1.0 - wClay);   // cliffs anywhere, rugged ground in the arid zone
    float rest = (1.0 - wSst) * (1.0 - wIron) * (1.0 - wClay) * (1.0 - dBeach);
    float gib = smoothstep(0.47, 0.55, patN);
    float wDirt = arid * (1.0 - gib) * rest * (1.0 - wAlp), wGib = arid * gib * rest * (1.0 - wAlp);
    float forest = smoothstep(0.3, 0.7, vTex.x) * rest * (1.0 - wAlp) * (1.0 - arid);
    float damp = smoothstep(0.46, 0.54, dampN);
    float wLeaf = forest * (1.0 - damp), wFloor = forest * damp;
    float wScree = wAlp * smoothstep(0.35, 0.6, max(steep, rug * 0.8) + (patN - 0.5) * 0.5) * rest, wAGrass = wAlp * rest - wScree;
    // paddocks: fallow ones are bare soil; after harvest the gold ones are stubble; the rest is green crop or pasture
    float fm = smoothstep(0.25, 0.65, vFarm) * rest * (1.0 - forest) * (1.0 - wAlp);
    float fal = step(0.8, h), stub = (1.0 - fal) * step(0.5, uDetSeason.x * (0.3 + 0.7 * (1.0 - smoothstep(0.3, 0.7, h))) + 0.25);
    float wSoil = fm * fal, wStub = fm * stub, wPast = fm * (1.0 - fal) * (1.0 - stub);
    float wBeach = dBeach, wShore = dShore * (1.0 - dBeach);
    wClay *= 1.0 - dBeach;
    vec3 dAcc = vec3(0.0); float dW = 0.0;
    if (wDirt > 0.12)   { dAcc += detTap(0.0, P, gx, gy, 5.0) * wDirt; dW += wDirt; }
    if (wGib > 0.12)    { dAcc += detTapR(1.0, P, gx, gy, 4.0) * wGib; dW += wGib; }
    if (wClay > 0.12)   { dAcc += detTap(2.0, P, gx, gy, 6.5) * wClay; dW += wClay; }
    if (wIron > 0.12)   { dAcc += detStrata(3.0, dP, dPx, dPy, 11.0) * wIron; dW += wIron; }
    if (wSst > 0.12)    { dAcc += detStrata(4.0, dP, dPx, dPy, 7.0) * wSst; dW += wSst; }
    if (wLeaf > 0.12)   { dAcc += detTap(5.0, P, gx, gy, 2.6) * wLeaf; dW += wLeaf; }
    if (wFloor > 0.12)  { dAcc += detTapR(6.0, P, gx, gy, 3.6) * wFloor; dW += wFloor; }
    if (wAGrass > 0.12) { dAcc += detTap(7.0, P, gx, gy, 4.0) * wAGrass; dW += wAGrass; }
    if (wScree > 0.12)  { dAcc += detTapR(8.0, P, gx, gy, 5.0) * wScree; dW += wScree; }
    if (fm > 0.12) {
      // turned with the paddock (R is the paddock grid's rotation) and shifted per paddock, so rows follow the fences
      vec2 fp = R * vWP.xz + h * 13.7, fx2 = R * gx, fy2 = R * gy;
      if (wPast > 0.12) { dAcc += detTap(9.0, fp, fx2, fy2, 3.5) * wPast; dW += wPast; }
      if (wStub > 0.12) { dAcc += detTap(10.0, fp, fx2, fy2, 4.0) * wStub; dW += wStub; }
      if (wSoil > 0.12) { dAcc += detTap(11.0, fp, fx2, fy2, 3.5) * wSoil; dW += wSoil; }
    }
    if (wShore > 0.12)  { dAcc += detTap(12.0, P, gx, gy, 4.0) * wShore; dW += wShore; }
    if (wBeach > 0.12)  { dAcc += detTapR(13.0, P, gx, gy, 3.5) * wBeach; dW += wBeach; }
    if (dW > 0.12) {
      vec3 d = dAcc / dW * 2.0;                                                      // 1 = no change
      d *= 1.0 + (dampN - 0.5) * 0.22 + (patN - 0.5) * 0.14;                         // broad light and dark drifts over the grain
      float bright = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
      float k = uDetail * dCam * min(dW, 1.0) * (1.0 - vUrban) * (1.0 - 0.7 * smoothstep(0.6, 0.85, bright) * (1.0 - wBeach) * (1.0 - 0.6 * wClay));   // snow stays clean; salt crust keeps some cracks
      diffuseColor.rgb *= mix(vec3(1.0), d, k);
    }
  }`;

function placeholder() {
  const t = new THREE.DataArrayTexture(new Uint8Array([128, 128, 128, 255]), 1, 1, 1);
  t.format = THREE.RGBAFormat; t.needsUpdate = true;
  return t;
}
// where the page loads the map's files from ("map/" in the hub, "" in the prototype): beside settings.js
function mapBase() {
  if (typeof document === "undefined") return "map/";
  for (const s of document.querySelectorAll("script[src]")) { const m = /^(.*?)settings\.js(\?.*)?$/.exec(s.getAttribute("src")); if (m) return m[1]; }
  return window.OZ_HUB ? "map/" : "";
}

export class DetailTextures {
  constructor() {
    this.uniform = { value: placeholder() };
    this.state = "off";          // off | loading | ready | failed
    this.bytes = 0; this.size = 0;
    this._p = null;
  }
  get ready() { return this.state === "ready"; }
  /** Load the texture array once (idempotent). Resolves true when it is on the graphics card's doorstep. */
  load(renderer) {
    if (this._p) return this._p;
    this.state = "loading";
    this._p = new Promise((resolve) => {
      const fail = (why) => { console.warn("detail textures: " + why); this.state = "failed"; resolve(false); };
      const go = async () => {
        try {
          const T = window.OZ_TEXTURES, n = Math.min(DETAIL_LAYERS, T.layers.length), size = T.size;
          const data = new Uint8Array(size * size * 4 * DETAIL_LAYERS).fill(128);
          const cv = document.createElement("canvas"); cv.width = cv.height = size;
          const ctx = cv.getContext("2d", { willReadFrequently: true });
          for (let i = 0; i < n; i++) {
            const img = new Image(); img.src = T.layers[i].url;
            await (img.decode ? img.decode() : new Promise((r, j) => { img.onload = r; img.onerror = j; }));
            ctx.clearRect(0, 0, size, size); ctx.drawImage(img, 0, 0, size, size);
            data.set(ctx.getImageData(0, 0, size, size).data, i * size * size * 4);
          }
          const t = new THREE.DataArrayTexture(data, size, size, DETAIL_LAYERS);
          t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.NoColorSpace;
          t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
          t.generateMipmaps = true; t.anisotropy = Math.min(2, renderer?.capabilities.getMaxAnisotropy?.() || 1);
          t.needsUpdate = true;
          const old = this.uniform.value; this.uniform.value = t; old.dispose();
          this.size = size; this.bytes = Math.round(size * size * 4 * DETAIL_LAYERS * 4 / 3);
          this.state = "ready"; resolve(true);
        } catch (e) { fail(e.message || String(e)); }
      };
      if (window.OZ_TEXTURES) return void go();
      const s = document.createElement("script");
      s.src = mapBase() + "textures/oztextures.js"; s.async = true;
      s.onload = () => (window.OZ_TEXTURES ? go() : fail("oztextures.js did not define OZ_TEXTURES"));
      s.onerror = () => fail("could not load " + s.src);
      document.head.appendChild(s);
    });
    return this._p;
  }
}
