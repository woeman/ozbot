// --- polish --- Close-zoom detail textures for the terrain.
//
// Fourteen of Will's photo textures (red dirt, gibber, cracked clay, banded ironstone, sandstone, leaf litter, forest
// floor, alpine grass, granite scree, pasture, stubble, soil, lake shore, beach sand) packed into ONE texture array
// (256 px layers with mipmaps: about 5 MB on the graphics card, one sampler, no extra draw call). The terrain shader
// picks layers per pixel from what the map already knows (biome weights, slope, local relief, paddock cells, beaches)
// and MULTIPLIES the painted biome colour by them, so the board-game look stays and the photos only add grain.
//   - Each tile is baked as "colour / its own average" (map/tools/build_textures.py): 0.5 = no change.
//   - Repeats are hidden by bending the tiling grid with slow noise and turning alternate layers 37 degrees, with
//     broad light and dark drifts on top: one texture lookup per layer, and never more than two layers per pixel.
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
  // per layer: the tile's size on the ground (km) and how it is laid:
  //   0 on the (bent) map grid, 1 the same turned 37 degrees (so two layers never share a grid),
  //   2 strata (u runs along the hillside, v up it, so the photo's bands lie along the contours),
  //   3 turned with its paddock and shifted per paddock (so rows follow the fences)
  const float DET_SC[14] = float[14](5.0, 4.0, 6.5, 11.0, 7.0, 2.6, 3.6, 4.0, 5.0, 3.5, 4.0, 3.5, 4.0, 3.5);
  const int DET_K[14] = int[14](0, 1, 0, 2, 2, 0, 1, 0, 1, 3, 3, 3, 0, 1);
  // one tap of one layer (0.5 = neutral). P is the bent grid position; w, wx, wy the world position and its screen steps.
  vec3 detLayer(int l, vec3 w, vec3 wx, vec3 wy, vec2 P, mat2 R, float h) {
    float s1 = 1.0 / DET_SC[l]; int kd = DET_K[l];
    vec2 uv, ux, uy;
    if (kd == 2) {
      uv = vec2(dot(w.xz, vec2(0.6, 0.8)) / 1.7, w.y * 1.5 + dot(w.xz, vec2(-0.8, 0.6)) * 0.2);
      ux = vec2(dot(wx.xz, vec2(0.6, 0.8)) / 1.7, wx.y * 1.5 + dot(wx.xz, vec2(-0.8, 0.6)) * 0.2);
      uy = vec2(dot(wy.xz, vec2(0.6, 0.8)) / 1.7, wy.y * 1.5 + dot(wy.xz, vec2(-0.8, 0.6)) * 0.2);
    } else if (kd == 3) { uv = R * w.xz + h * 13.7; ux = R * wx.xz; uy = R * wy.xz; }
    else { uv = P; ux = wx.xz; uy = wy.xz; if (kd == 1) { uv = DET_M * uv; ux = DET_M * ux; uy = DET_M * uy; } }
    return textureGrad(uDetTex, vec3(uv * s1, float(l)), ux * s1, uy * s1).rgb;
  }`;

// Runs inside the terrain's colour block. In scope there: vWP, vN, vRelief, vFarm, vDesert, vUrban, tn(), the paddock
// grid (R, h), and dBeach / dShore from the coast shading.
// (nMot and nDune are noise values the terrain has already looked up.)
// Cost: nothing while uDetail is 0, and nothing for a pixel the detail would not show on (the far ground of a tilted
// view, a city). Otherwise the layer weights (arithmetic only) and then exactly ONE or TWO texture lookups: the two
// heaviest layers at that pixel are blended and the rest dropped. Round 1 made two noise lookups of its own and tapped
// every layer over a threshold (up to five where biomes meet).
export const DETAIL_GLSL = /* glsl */`
  if (uDetail > 0.003) {
    float dCam = (1.0 - smoothstep(380.0, 820.0, length(vWP - cameraPosition))) * (1.0 - vUrban);     // the far ground of a tilted view stays plain
    if (dCam > 0.004) {
    vec3 dPx = dFdx(vWP), dPy = dFdy(vWP);
    // two slow noises pick the patches and bend the grid. Both are lookups the terrain makes anyway (the mottle's and
    // the dune streaks'), so the detail adds no noise lookups of its own.
    float patN = nMot < 0.0 ? tn(vWP.xz / 47.0 + 3.3) : nMot, dampN = nDune;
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
    int lPad = fal > 0.5 ? 11 : stub > 0.5 ? 10 : 9;
    float wBeach = dBeach, wShore = dShore * (1.0 - dBeach);
    wClay *= 1.0 - dBeach;
    // the two heaviest layers
    float w1 = 0.0, w2 = 0.0; int l1 = 0, l2 = 0;
    #define DET_C(w, l) if (w > w1) { w2 = w1; l2 = l1; w1 = w; l1 = l; } else if (w > w2) { w2 = w; l2 = l; }
    DET_C(wDirt, 0) DET_C(wGib, 1) DET_C(wClay, 2) DET_C(wIron, 3) DET_C(wSst, 4) DET_C(wLeaf, 5) DET_C(wFloor, 6)
    DET_C(wAGrass, 7) DET_C(wScree, 8) DET_C(fm, lPad) DET_C(wShore, 12) DET_C(wBeach, 13)
    #undef DET_C
    if (w1 > 0.12) {
      vec3 d = detLayer(l1, vWP, dPx, dPy, P, R, h); float dW = w1;
      if (w2 > 0.12) { d = (d * w1 + detLayer(l2, vWP, dPx, dPy, P, R, h) * w2) / (w1 + w2); dW += w2; }
      d *= 2.0;                                                                      // 1 = no change
      d *= 1.0 + (dampN - 0.5) * 0.22 + (patN - 0.5) * 0.14;                         // broad light and dark drifts over the grain
      float bright = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
      float k = uDetail * dCam * min(dW, 1.0) * (1.0 - 0.7 * smoothstep(0.6, 0.85, bright) * (1.0 - wBeach) * (1.0 - 0.6 * wClay));   // snow stays clean; salt crust keeps some cracks
      diffuseColor.rgb *= mix(vec3(1.0), d, k);
    }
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

function softwareGL(renderer) {
  try {
    const gl = renderer.getContext(), ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  } catch (e) { return false; }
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
          // A software renderer (no graphics card: a virtual machine, a remote desktop, a blocked driver) pays for every
          // texel: there, one mip level and no anisotropy (2 to 4 texels a tap instead of up to 16). Same look top-down.
          this.software = softwareGL(renderer);
          if (this.software) { t.anisotropy = 1; t.minFilter = THREE.LinearMipmapNearestFilter; }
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
