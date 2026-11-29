// --- cities agent ---
// City building kit: a tiny world-space mesher for the one-off buildings (towers, mid-rises, civic, industry,
// signature buildings), merged into a few static meshes; and instanced kits for the many small houses
// (detached house, Queenslander, terrace row) whose roof / wall colours come from per-instance palette indices.
// Everything fades by distance per building (each building has its own fade factor, so the city thins out
// gradually with zoom), and every wall gets procedural window bands that read by day and glow at night.
import * as THREE from "three";
import { camUniform, nightUniform } from "./fade.js";

const _c = new THREE.Color();
const _cache = new Map();
export function lin(hex) {
  let v = _cache.get(hex);
  if (!v) { _c.set(hex); v = [_c.r, _c.g, _c.b]; _cache.set(hex, v); }
  return v;
}
export const shade = (c, f) => [c[0] * f, c[1] * f, c[2] * f];
export const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

// window types (per vertex): 0 none, 1 office glass, 2 residential / masonry
export const WIN_NONE = 0, WIN_OFFICE = 1, WIN_HOME = 2;

// ---------------------------------------------------------------- mesher
// Builds indexed, flat-normalled geometry in a local frame (x, y, z, rotY). Each vertex also stores the
// building's origin + fade factor + window type in aOrigin (static meshes) or a part id in aPart (kits).
export class Mesher {
  constructor(kit = false) {
    this.kit = kit;
    this.P = []; this.N = []; this.C = []; this.A = []; this.I = []; this.vc = 0;
    this.fx = 0; this.fy = 0; this.fz = 0; this.cr = 1; this.sr = 0;
    this.o = [0, 0, 0]; this.k = 1; this.win = 0; this.part = 0;
  }
  frame(x, y, z, rot = 0) { this.fx = x; this.fy = y; this.fz = z; this.cr = Math.cos(rot); this.sr = Math.sin(rot); return this; }
  origin(x, y, z, k) { this.o = [x, y, z]; this.k = k; return this; }
  _v(lx, ly, lz, n, col) {
    const c = this.cr, s = this.sr;
    this.P.push(this.fx + lx * c + lz * s, this.fy + ly, this.fz - lx * s + lz * c);
    this.N.push(n[0] * c + n[2] * s, n[1], -n[0] * s + n[2] * c);
    this.C.push(col[0], col[1], col[2]);
    if (this.kit) this.A.push(this.part);
    else this.A.push(this.o[0], this.o[1], this.o[2], this.k + 8 * this.win);
    return this.vc++;
  }
  // a planar polygon (3 or 4 points, counter-clockwise seen from outside)
  poly(pts, col) {
    const [a, b, c] = pts;
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1; const n = [nx / l, ny / l, nz / l];
    const i0 = this.vc;
    for (const p of pts) this._v(p[0], p[1], p[2], n, col);
    this.I.push(i0, i0 + 1, i0 + 2);
    if (pts.length === 4) this.I.push(i0, i0 + 2, i0 + 3);
  }
  // box: centre x/z, bottom y0, size w (x) h (y) d (z), optional own rotation and a skirt below ground
  box(x, y0, z, w, h, d, col, ry = 0, skirt = 0, topCol = null) {
    const hw = w / 2, hd = d / 2, c = Math.cos(ry), s = Math.sin(ry), yb = y0 - skirt, yt = y0 + h;
    const P = (px, pz) => [x + px * c + pz * s, 0, z - px * s + pz * c];
    const q = [P(-hw, -hd), P(hw, -hd), P(hw, hd), P(-hw, hd)];
    const at = (p, y) => [p[0], y, p[2]];
    this.poly([at(q[0], yt), at(q[3], yt), at(q[2], yt), at(q[1], yt)], topCol || col);
    for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; this.poly([at(b, yb), at(a, yb), at(a, yt), at(b, yt)], col); }
  }
  // gable roof, ridge along x
  gable(x, y0, z, w, h, d, col, ry = 0, endCol = null) {
    const hw = w / 2, hd = d / 2, c = Math.cos(ry), s = Math.sin(ry);
    const P = (px, py, pz) => [x + px * c + pz * s, y0 + py, z - px * s + pz * c];
    this.poly([P(-hw, 0, hd), P(hw, 0, hd), P(hw, h, 0), P(-hw, h, 0)], col);
    this.poly([P(hw, 0, -hd), P(-hw, 0, -hd), P(-hw, h, 0), P(hw, h, 0)], col);
    this.poly([P(-hw, 0, -hd), P(-hw, 0, hd), P(-hw, h, 0)], endCol || col);
    this.poly([P(hw, 0, hd), P(hw, 0, -hd), P(hw, h, 0)], endCol || col);
  }
  // hipped roof (ridge along x of length w*ridge; ridge 0 = pyramid)
  hip(x, y0, z, w, h, d, col, ry = 0, ridge = 0.4) {
    const hw = w / 2, hd = d / 2, r = (w * ridge) / 2, c = Math.cos(ry), s = Math.sin(ry);
    const P = (px, py, pz) => [x + px * c + pz * s, y0 + py, z - px * s + pz * c];
    this.poly([P(-hw, 0, hd), P(hw, 0, hd), P(r, h, 0), P(-r, h, 0)], col);
    this.poly([P(hw, 0, -hd), P(-hw, 0, -hd), P(-r, h, 0), P(r, h, 0)], col);
    this.poly([P(-hw, 0, -hd), P(-hw, 0, hd), P(-r, h, 0)], shade(col, 0.92));
    this.poly([P(hw, 0, hd), P(hw, 0, -hd), P(r, h, 0)], shade(col, 0.92));
  }
  // n-sided prism / frustum / cone; r1 = 0 gives a cone
  cyl(x, y0, z, r0, r1, h, n, col, cap = true, ry = 0, sz = 1) {
    const pts0 = [], pts1 = [];
    for (let i = 0; i < n; i++) {
      const a = ry + (i / n) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a) * sz;
      pts0.push([x + ca * r0, y0, z + sa * r0]); pts1.push([x + ca * r1, y0 + h, z + sa * r1]);
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      if (r1 > 0) this.poly([pts0[j], pts0[i], pts1[i], pts1[j]], col);
      else if (h > 0) this.poly([pts0[j], pts0[i], [x, y0 + h, z]], col);
      else this.poly([pts0[i], pts0[j], [x, y0 + h, z]], col);
    }
    if (cap && r1 > 0) for (let i = 1; i < n - 1; i++) this.poly([pts1[0], pts1[i + 1], pts1[i]], col);
  }
  // low-poly tree: trunk + double cone canopy
  tree(x, y0, z, s, col, trunk = [0.36, 0.28, 0.2]) {
    this.box(x, y0, z, s * 0.12, s * 0.5, s * 0.12, trunk, 0, s * 0.3);
    this.cyl(x, y0 + s * 0.85, z, s * 0.5, 0, s * 0.75, 6, col, false, x);
    this.cyl(x, y0 + s * 0.85, z, s * 0.5, 0, -s * 0.4, 6, shade(col, 0.8), false, x);
  }
  build() {
    const g = new THREE.BufferGeometry();
    const n = this.vc;
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.P), 3));
    g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(this.N), 3));
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(this.C), 3));
    if (this.kit) g.setAttribute("aPart", new THREE.BufferAttribute(new Float32Array(this.A), 1));
    else g.setAttribute("aOrigin", new THREE.BufferAttribute(new Float32Array(this.A), 4));
    g.setIndex(n > 65535 ? new THREE.Uint32BufferAttribute(this.I, 1) : new THREE.Uint16BufferAttribute(this.I, 1));
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
  get tris() { return this.I.length / 3; }
}

// ---------------------------------------------------------------- shaders
const WIN_COMMON = /* glsl */`
  uniform float uNight; uniform float uGlow; uniform float uBands;
  varying vec3 cWPos; varying float cWin; varying float cSeed;
  float cHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`;
// window bands: rows of glass by day (anti-aliased away with distance), lit windows at night
const WIN_COLOR = /* glsl */`
  float cOffice = 1.0 - step(0.5, abs(cWin - 1.0));
  float cHome = 1.0 - step(0.5, abs(cWin - 2.0));
  vec3 cN = normalize(cross(dFdx(cWPos), dFdy(cWPos)));
  float cSide = (1.0 - smoothstep(0.35, 0.6, abs(cN.y))) * (cOffice + cHome);
  float cU = abs(cN.x) > abs(cN.z) ? cWPos.z : cWPos.x;
  vec2 cCell = mix(vec2(0.2, 0.28), vec2(0.15, 0.13), cOffice);
  vec2 cG = vec2(cU / cCell.x, cWPos.y / cCell.y);
  vec2 cF = fract(cG);
  vec2 cFw = fwidth(cG);
  float cAA = 1.0 - smoothstep(0.3, 0.85, max(cFw.x, cFw.y));
  float cRow = step(0.42, cF.y);
  float cPane = cRow * mix(step(0.3, cF.x) * step(cF.x, 0.85), step(0.12, cF.x), cOffice);
  vec2 cId = floor(cG) + vec2(cSeed, cSeed * 0.37);
  float cLit = step(mix(0.62, 0.42, cOffice), cHash(cId));
  // day: darker glass panes (office), small dark windows (masonry / homes)
  float cDay = mix(0.84, 0.66, cOffice);
  float cAvg = mix(0.22, 0.55, cOffice);
  float cPaneD = mix(cAvg, cPane, cAA);
  diffuseColor.rgb *= mix(1.0, mix(1.0, cDay, cPaneD), cSide * uBands * (1.0 - 0.6 * uNight));
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.82, 0.9, 1.04), cOffice * cSide * cPaneD * 0.6);`;
const WIN_EMIT = /* glsl */`
  {
    float cOn = mix(cAvg * mix(0.38, 0.58, cOffice), cPane * cLit, cAA);
    vec3 cWarm = mix(vec3(1.0, 0.62, 0.3), vec3(1.0, 0.86, 0.6), cOffice);
    totalEmissiveRadiance += cWarm * cOn * cSide * uNight * uGlow * 1.35;
  }`;

function patchFragment(sh) {
  sh.uniforms.uNight = nightUniform;
  let fs = sh.fragmentShader;
  fs = fs.replace("#include <common>", "#include <common>\n" + WIN_COMMON);
  fs = fs.replace("#include <color_fragment>", "#include <color_fragment>\n" + WIN_COLOR);
  fs = fs.replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, 0.32, cOffice * cSide);");
  fs = fs.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n" + WIN_EMIT);
  sh.fragmentShader = fs;
}

// static merged buildings: each vertex carries aOrigin = (building origin xyz, fadeK + 8 * windowType)
const STATIC_FADE = /* glsl */`
  float cK = mod(aOrigin.w, 8.0);
  float cD = distance(aOrigin.xyz, uCamPos);
  float cFd = 1.0 - smoothstep(uFade.x * cK, uFade.y * cK, cD);
  vec3 transformed = aOrigin.xyz + (position - aOrigin.xyz) * cFd;`;

export function staticMaterial(fade, glow, bands) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.04, flatShading: true });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCamPos = camUniform; sh.uniforms.uFade = fade; sh.uniforms.uGlow = glow; sh.uniforms.uBands = bands;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\n uniform vec3 uCamPos; uniform vec2 uFade; attribute vec4 aOrigin;\n varying vec3 cWPos; varying float cWin; varying float cSeed;")
      .replace("#include <begin_vertex>", STATIC_FADE + "\n cWin = floor(aOrigin.w / 8.0); cSeed = aOrigin.x * 1.7 + aOrigin.z * 3.1;")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\n cWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    patchFragment(sh);
  };
  m.customProgramCacheKey = () => "city-static";
  return m;
}
export function staticDepth(fade) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCamPos = camUniform; sh.uniforms.uFade = fade;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\n uniform vec3 uCamPos; uniform vec2 uFade; attribute vec4 aOrigin;")
      .replace("#include <begin_vertex>", STATIC_FADE);
  };
  m.customProgramCacheKey = () => "city-static-depth";
  return m;
}

// instanced kits: aPart = gate * 10 + part (part 0 fixed colour, 1 roof palette, 2 wall palette, 3 wall palette + 3,
// 4 roof palette, no windows); iLook = (roof index, wall index, fadeK, gate bits)
const KIT_GATE = /* glsl */`
  float cPart = aPart;
  float cGate = 1.0;
  if (cPart >= 10.0) { float b = floor(cPart / 10.0) - 1.0; cGate = mod(floor(iLook.w / exp2(b)), 2.0); cPart = mod(cPart, 10.0); }
  vec3 cO = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float cFd = (1.0 - smoothstep(uFade.x * iLook.z, uFade.y * iLook.z, distance(cO, uCamPos))) * cGate;`;
export function kitMaterial(fade, glow, bands, roofPal, wallPal, name) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0.03, flatShading: true });
  m.userData.roof = roofPal; m.userData.wall = wallPal;
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCamPos = camUniform; sh.uniforms.uFade = fade; sh.uniforms.uGlow = glow; sh.uniforms.uBands = bands;
    sh.uniforms.uRoofPal = { value: m.userData.roof }; sh.uniforms.uWallPal = { value: m.userData.wall };
    m.userData.shader = sh;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>
        uniform vec3 uCamPos; uniform vec2 uFade; uniform vec3 uRoofPal[8]; uniform vec3 uWallPal[8];
        attribute float aPart; attribute vec4 iLook;
        varying vec3 cWPos; varying float cWin; varying float cSeed;`)
      .replace("#include <color_vertex>", `
        ${KIT_GATE}
        vColor = color;
        int cRi = int(iLook.x + 0.5) & 7, cWi = int(iLook.y + 0.5) & 7;
        if (cPart > 0.5 && cPart < 1.5) vColor *= uRoofPal[cRi];
        else if (cPart > 1.5 && cPart < 2.5) vColor *= uWallPal[cWi];
        else if (cPart > 2.5 && cPart < 3.5) vColor *= uWallPal[(cWi + 3) & 7];
        else if (cPart > 3.5) vColor *= uRoofPal[(cRi + 2) & 7];
        cWin = (cPart > 1.5 && cPart < 3.5) ? 2.0 : 0.0;
        cSeed = cO.x * 1.7 + cO.z * 3.1;`)
      .replace("#include <begin_vertex>", "vec3 transformed = position * cFd;")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\n cWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;");
    patchFragment(sh);
  };
  m.customProgramCacheKey = () => "city-kit-" + name;
  return m;
}
export function kitDepth(fade) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCamPos = camUniform; sh.uniforms.uFade = fade;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\n uniform vec3 uCamPos; uniform vec2 uFade; attribute float aPart; attribute vec4 iLook;")
      .replace("#include <begin_vertex>", KIT_GATE + "\n vec3 transformed = position * cFd;");
  };
  m.customProgramCacheKey = () => "city-kit-depth";
  return m;
}

// ---------------------------------------------------------------- instanced kit geometries (unit footprint)
const WHITE = [1, 1, 1];
// detached house: walls (wall palette) + hipped (gate 1) or gable (gate 2) roof + chimney (gate 3) + front veranda (gate 4)
export function houseKit() {
  const m = new Mesher(true);
  m.part = 2; m.box(0, 0, 0, 1, 0.55, 0.78, WHITE, 0, 0.6);
  m.part = 11; m.hip(0, 0.55, 0, 1.1, 0.42, 0.88, WHITE, 0, 0.35);
  m.part = 21; m.gable(0, 0.55, 0, 1.08, 0.4, 0.88, WHITE, 0, lin("#efe6d2"));
  m.part = 30; m.box(0.27, 0.6, 0.12, 0.11, 0.5, 0.11, lin("#8a4a34"));
  m.part = 44; m.box(0.08, 0.38, 0.47, 0.62, 0.05, 0.22, WHITE);
  return m.build();
}
// Queenslander: timber lattice under a raised body, wrap-around veranda, steep iron roof
export function queenslanderKit() {
  const m = new Mesher(true);
  m.part = 0; m.box(0, 0, 0, 0.84, 0.36, 0.7, lin("#8f8066"), 0, 0.6);
  m.part = 2; m.box(0, 0.36, 0, 0.9, 0.42, 0.76, WHITE);
  m.part = 1; m.box(0, 0.7, 0, 1.18, 0.05, 1.04, WHITE);
  m.part = 1; m.hip(0, 0.78, 0, 0.94, 0.48, 0.8, WHITE, 0, 0.12);
  m.part = 0; m.box(0, 0.36, 0.52, 0.18, 0.04, 0.3, lin("#efe9dc"));
  m.part = 10; m.box(-0.3, 1.0, -0.1, 0.1, 0.36, 0.1, lin("#d8d2c6"));
  return m.build();
}
// row of four two-storey terraces with party walls, a long roof and a lace balcony
export function terraceKit() {
  const m = new Mesher(true);
  for (let i = 0; i < 4; i++) { m.part = i & 1 ? 3 : 2; m.box(-0.375 + i * 0.25, 0, 0, 0.25, 0.72, 0.8, WHITE, 0, 0.6); }
  m.part = 1; m.gable(0, 0.72, 0, 1.0, 0.3, 0.82, WHITE, 0, lin("#d8cdb8"));
  m.part = 0;
  for (let i = 0; i < 5; i++) m.box(-0.5 + i * 0.25, 0.72, -0.05, 0.035, 0.26, 0.7, lin("#c9b9a0"));
  m.box(0, 0.32, 0.44, 1.0, 0.05, 0.1, lin("#ece8de"));
  m.part = 10; for (let i = 0; i < 4; i++) m.box(-0.375 + i * 0.25, 0.9, -0.2, 0.06, 0.25, 0.06, lin("#8a4a34"));
  return m.build();
}

// ---------------------------------------------------------------- compacting instanced set
// Instances are sorted into spatial bins; each update copies only the bins that are in front of the camera
// and inside their fade range to the front of the buffers (one draw call, no work for the rest).
export class KitSet {
  constructor(group, geo, mat, depth, fade, binKm = 40) {
    this.group = group; this.geo = geo; this.mat = mat; this.depth = depth; this.fade = fade; this.binKm = binKm;
    this.items = []; this.mesh = null; this.tris = geo.index.count / 3;
  }
  add(x, y, z, rot, sx, sy, sz, roof, wall, k, bits) { this.items.push([x, y, z, rot, sx, sy, sz, roof, wall, k, bits]); }
  finalize() {
    const it = this.items, n = it.length;
    if (!n) return;
    const B = this.binKm, bins = new Map();
    for (const a of it) { const key = Math.floor(a[0] / B) + "," + Math.floor(a[2] / B); let b = bins.get(key); if (!b) bins.set(key, (b = [])); b.push(a); }
    this.M = new Float32Array(n * 16); this.L = new Float32Array(n * 4); this.bins = [];
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    let i = 0;
    for (const [, arr] of bins) {
      const start = i; let cx = 0, cy = 0, cz = 0, kMax = 0, hMax = 0;
      for (const a of arr) {
        q.setFromAxisAngle(up, a[3]); s.set(a[4], a[5], a[6]); p.set(a[0], a[1], a[2]);
        m4.compose(p, q, s); m4.toArray(this.M, i * 16);
        this.L[i * 4] = a[7]; this.L[i * 4 + 1] = a[8]; this.L[i * 4 + 2] = a[9]; this.L[i * 4 + 3] = a[10];
        cx += a[0]; cy += a[1]; cz += a[2]; kMax = Math.max(kMax, a[9]); hMax = Math.max(hMax, a[5]); i++;
      }
      cx /= arr.length; cy /= arr.length; cz /= arr.length;
      let r = 0; for (const a of arr) r = Math.max(r, Math.hypot(a[0] - cx, a[2] - cz));
      this.bins.push({ start, count: arr.length, c: new THREE.Vector3(cx, cy, cz), r: r + 2 + hMax, kMax });
    }
    const mesh = new THREE.InstancedMesh(this.geo, this.mat, n);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.look = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.look.setUsage(THREE.DynamicDrawUsage);
    this.geo.setAttribute("iLook", this.look);
    mesh.frustumCulled = false; mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.customDepthMaterial = this.depth; mesh.count = 0;
    this.group.add(mesh); this.mesh = mesh;
    this.items = null; this.n = n; this.key = "";
  }
  update(camPos, frustum, sph) {
    if (!this.mesh) return;
    const far = this.fade.value.y, vis = this._vis || (this._vis = []);
    vis.length = 0;
    for (let b = 0; b < this.bins.length; b++) {
      const B = this.bins[b];
      if (B.c.distanceTo(camPos) - B.r > far * B.kMax) continue;
      sph.center.copy(B.c); sph.radius = B.r;
      if (frustum && !frustum.intersectsSphere(sph)) continue;
      vis.push(b);
    }
    const sig = vis.join(",");
    if (sig === this.key) return;
    this.key = sig;
    const MA = this.mesh.instanceMatrix.array, LA = this.look.array;
    let n = 0;
    for (const b of vis) {
      const B = this.bins[b];
      MA.set(this.M.subarray(B.start * 16, (B.start + B.count) * 16), n * 16);
      LA.set(this.L.subarray(B.start * 4, (B.start + B.count) * 4), n * 4);
      n += B.count;
    }
    this.mesh.count = n; this.mesh.visible = n > 0; this.visible = n;
    this.mesh.instanceMatrix.clearUpdateRanges(); this.mesh.instanceMatrix.addUpdateRange(0, Math.max(1, n) * 16); this.mesh.instanceMatrix.needsUpdate = true;
    this.look.clearUpdateRanges(); this.look.addUpdateRange(0, Math.max(1, n) * 4); this.look.needsUpdate = true;
  }
  dispose() { if (this.mesh) { this.group.remove(this.mesh); this.mesh.dispose(); } this.geo.dispose(); }
}
// --- end cities agent ---
