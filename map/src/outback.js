// --- landmarks agent (round 2) ---
// Lakes and the dressed outback.
//  - Lake surfaces: a separate mesh over the terrain's lake cells (fresh water with a soft shimmer, salt pans as
//    white crust with pink tinges), plus draped ellipses for reservoirs too small for the 6 km grid.
//  - Instanced ornaments: billabongs and waterholes, red dune ridges with spinifex, termite mounds, desert oaks,
//    boab trees, mesas and buttes, wildlife (kangaroos and emus), camel trains, old windmills and bores.
//    Every set shrinks away with distance like the trees; the bigger ones (dunes, mesas, boabs, billabongs)
//    also grow a little with zoom so the open country still has something on it at mid zoom.
import * as THREE from "three";
import { B } from "./terrain.js";
import { mulberry, fbm, toXZ } from "./geo.js";
import { camUniform } from "./fade.js";
import { part, merge } from "./landmarks.js";
import { mesa } from "./landmarks2.js";
import { chunkedTilted } from "./rural.js";

const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
const cyl = (rt, rb, h, seg, x = 0, y = 0, z = 0) => new THREE.CylinderGeometry(rt, rb, h, seg).translate(x, y + h / 2, z);

// instanced material that shrinks to nothing between fade.x and fade.y and grows by clamp(d / grow.x, 1, grow.y)
function growMaterial(base, fade, grow) {
  const hook = (sh) => {
    sh.uniforms.uCamPos = camUniform; sh.uniforms.uFade = fade; sh.uniforms.uGrow = grow;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uCamPos; uniform vec2 uFade; uniform vec2 uGrow;")
      .replace("#include <begin_vertex>", `
        vec4 _io = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float _d = distance(_io.xyz, uCamPos);
        float _f = (1.0 - smoothstep(uFade.x, uFade.y, _d)) * clamp(_d / uGrow.x, 1.0, uGrow.y);
        vec3 transformed = position * _f;`);
  };
  base.onBeforeCompile = hook;
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depth.onBeforeCompile = hook;
  return { mat: base, depth };
}

// ---------------- ornament models (km, origin on the ground) ----------------
function duneFieldGeo() {
  const rnd = mulberry(51), parts = [];
  for (let i = 0; i < 3; i++) {
    const z = (i - 1) * 2.4, L = 3.6 + rnd() * 1.6;
    const g = new THREE.OctahedronGeometry(1, 1).scale(L, 0.26, 0.9).rotateY((rnd() - 0.5) * 0.2).translate((rnd() - 0.5) * 1.5, -0.05, z);
    parts.push(part(g, (x, y, zz) => (y > 0.12 ? "#c28a5e" : zz > z ? "#b98055" : "#a8704c")));
    for (let j = 0; j < 3; j++) {   // spinifex hummocks in the swales
      const x = (rnd() - 0.5) * L * 1.4, zz = z + 1.2 + (rnd() - 0.5) * 0.5, r = 0.2 + rnd() * 0.12;
      parts.push(part(new THREE.ConeGeometry(r, r * 0.6, 5).translate(x, r * 0.25, zz), j % 2 ? "#9c9c66" : "#a8a26c"));
    }
  }
  return merge(parts);
}
function termitesGeo() {
  const rnd = mulberry(52), parts = [];
  for (let i = 0; i < 6; i++) {
    const a = rnd() * 6.28, d = Math.sqrt(rnd()) * 1.4, h = 0.22 + rnd() * 0.3, r = 0.07 + rnd() * 0.05;
    const g = new THREE.ConeGeometry(r, h, 5).translate(0, h / 2, 0).scale(1, 1, i % 3 ? 1 : 0.45);
    parts.push(part(g.rotateY(rnd() * 3).translate(Math.cos(a) * d, -0.03, Math.sin(a) * d), i % 2 ? "#b07a52" : "#a26e4a"));
  }
  return merge(parts);
}
function desertOakGeo() {
  const rnd = mulberry(53), parts = [];
  for (let i = 0; i < 3; i++) {
    const x = (rnd() - 0.5) * 2.4, z = (rnd() - 0.5) * 2.4, h = 2.2 + rnd() * 1.2;
    parts.push(part(cyl(0.05, 0.09, h * 0.45, 5, x, 0, z), "#5d4c3e"));
    parts.push(part(new THREE.ConeGeometry(0.38, h * 0.75, 6).translate(x, h * 0.62, z), i % 2 ? "#5f6f55" : "#566650"));
  }
  return merge(parts);
}
function boabGeo() {
  const trunk = new THREE.LatheGeometry([[0.28, 0], [0.42, 0.35], [0.4, 0.8], [0.22, 1.2], [0.12, 1.4], [0, 1.42]].map(([x, y]) => new THREE.Vector2(x, y)), 7);
  const parts = [part(trunk.translate(0, -0.05, 0), "#9a8f80")];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * 6.28 + 0.4;
    parts.push(part(new THREE.CylinderGeometry(0.03, 0.06, 0.55, 4).translate(0, 0.27, 0).rotateZ(0.7).rotateY(a).translate(0, 1.25, 0), "#8a8072"));
    parts.push(part(new THREE.IcosahedronGeometry(0.2, 0).scale(1.2, 0.6, 1.2).translate(Math.cos(a) * 0.4, 1.6, -Math.sin(a) * 0.4), "#7d8a55"));
  }
  return merge(parts);
}
function mesaClusterGeo() {
  const cols = ["#7e4a35", "#a65c40", "#c9a07a", "#a65c40", "#b5704c"];
  return merge([mesa(1.5, 1.1, 0.95, 61, cols, "#a8714e"), mesa(0.75, 0.6, 0.8, 62, cols, "#a8714e").translate(2.3, 0, 0.8), mesa(0.45, 0.42, 0.9, 63, cols, "#9e6848").translate(-1.9, 0, -1.0)]);
}
function roo(x, z, rot) {
  const c = Math.cos(rot), s = Math.sin(rot), at = (dx, dz) => [x + c * dx + s * dz, z - s * dx + c * dz];
  const [hx, hz] = at(0.16, 0), [tx, tz] = at(-0.22, 0);
  return [
    part(box(0.26, 0.12, 0.1, 0, 0, 0).rotateZ(0.5).rotateY(rot).translate(x, 0.12, z), "#a07a5a"),
    part(box(0.09, 0.08, 0.06, 0, 0, 0).rotateY(rot).translate(hx, 0.34, hz), "#a07a5a"),
    part(new THREE.ConeGeometry(0.035, 0.28, 3).rotateZ(1.3).rotateY(rot).translate(tx, 0.08, tz), "#8f6c50"),
  ];
}
function emu(x, z, rot) {
  return [part(new THREE.OctahedronGeometry(0.12, 0).scale(1.3, 0.85, 1).rotateY(rot).translate(x, 0.24, z), "#5a4e44"),
    part(cyl(0.02, 0.025, 0.2, 4, x + Math.cos(rot) * 0.11, 0.26, z - Math.sin(rot) * 0.11), "#4a4038"),
    part(cyl(0.015, 0.015, 0.16, 3, x, 0.0, z), "#6a5a4a")];
}
function wildlifeGeo() {
  const rnd = mulberry(54), parts = [];
  for (let i = 0; i < 4; i++) parts.push(...roo((rnd() - 0.5) * 1.6, (rnd() - 0.5) * 1.2, rnd() * 6.28));
  for (let i = 0; i < 2; i++) parts.push(...emu(1.6 + (rnd() - 0.5) * 0.6, 0.8 + (rnd() - 0.5) * 0.5, rnd() * 6.28));
  return merge(parts);
}
function camelsGeo() {
  const parts = [];
  for (let i = 0; i < 3; i++) {
    const x = i * 0.55;
    parts.push(part(box(0.36, 0.14, 0.13, x, 0.2), "#b99a70"), part(new THREE.SphereGeometry(0.09, 6, 3, 0, 6.3, 0, 1.6).translate(x, 0.34, 0), "#ad8e66"));
    parts.push(part(new THREE.CylinderGeometry(0.03, 0.04, 0.22, 4).rotateZ(-0.6).translate(x + 0.22, 0.38, 0), "#b99a70"), part(box(0.1, 0.06, 0.06, x + 0.3, 0.47), "#b99a70"));
    for (const [dx, dz] of [[-0.12, -0.04], [0.12, -0.04], [-0.12, 0.04], [0.12, 0.04]]) parts.push(part(box(0.03, 0.2, 0.03, x + dx, 0, dz), "#a08460"));
  }
  return merge(parts);
}
function boreGeo() {
  return merge([
    part(cyl(0.5, 0.55, 0.04, 10, 0.5, -0.03, 0.3), "#7d9a5a"), part(cyl(0.25, 0.25, 0.05, 10, 0.5, -0.01, 0.3), "#5b8e98"),
    part(new THREE.CylinderGeometry(0.02, 0.07, 0.75, 4).translate(0, 0.35, 0), "#8a8f96"),
    part(new THREE.CylinderGeometry(0.17, 0.17, 0.02, 10).rotateX(Math.PI / 2).translate(0, 0.74, 0.04), "#d9d2c4"),
    part(box(0.2, 0.07, 0.015, -0.12, 0.7, -0.02), "#a03a2a"),
    part(cyl(0.12, 0.12, 0.16, 8, -0.35, 0.12, 0.25), "#c9ccce"), part(box(0.16, 0.12, 0.16, -0.35, 0, 0.25), "#7a5a3a"),
    part(box(0.3, 0.04, 0.07, 0.25, -0.01, -0.25), "#8a8f96"),
  ]);
}
// "kits": several ornament kinds baked into one instanced model, to keep the draw calls down
const scaled = (parts, k, x = 0, z = 0) => parts.map((g) => g.scale(k, k, k).translate(x, 0, z));
function desertKitGeo(animals) {
  const parts = [duneFieldGeo()];
  const oak = desertOakGeo().scale(0.8, 0.8, 0.8); parts.push(oak.translate(1.8, 0, 3.4));
  if (animals) parts.push(...scaled([...roo(0, 0, 0.5), ...roo(0.35, 0.25, 0.9)], 1.6, -2.2, -3.4));
  return merge(parts);
}
function savannaKitGeo(animals) {
  const parts = [termitesGeo()];
  if (animals) parts.push(...scaled([...roo(0, 0, 1.2), ...roo(0.3, 0.3, 2.0), ...emu(0.9, -0.2, 0.3)], 2, 2.2, 0.8));
  return merge(parts);
}
function boreKitGeo(animals) {
  const parts = [boreGeo()];
  if (animals) parts.push(wildlifeGeo().translate(1.8, 0, -1.6));
  return merge(parts);
}
function billabongGeo() {
  const rnd = mulberry(55), parts = [part(cyl(1.0, 1.08, 0.05, 12, 0, -0.04), "#7d9a5a"), part(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 12).scale(1.25, 1, 0.8).translate(0, -0.005, 0), "#5b8e98")];
  for (let i = 0; i < 4; i++) { const a = rnd() * 6.28; parts.push(part(new THREE.IcosahedronGeometry(0.14 + rnd() * 0.08, 0).translate(Math.cos(a) * 0.85, 0.08, Math.sin(a) * 0.7), "#5f7a45")); }
  return merge(parts);
}

// reservoirs and lakes too small for the 6 km grid: [lon, lat, rx km, rz km, turn deg, salt]
const SMALL_LAKES = [
  [145.93, -37.2, 7, 2.6, 35, false],    // Lake Eildon
  [149.105, -35.282, 4.5, 1.1, 18, false], // Lake Burley Griffin
  [147.1, -36.11, 11, 2.6, 8, false],    // Lake Hume
  [148.62, -36.41, 4.0, 1.8, 70, false], // Lake Jindabyne
  [146.17, -42.05, 1.6, 6.5, 12, false], // Lake St Clair
  [145.63, -41.65, 1.4, 4.5, 30, false], // Cradle country (Dove Lake / Lake Rodway, stylised)
  [128.75, -16.25, 7, 12, 25, false],    // Lake Argyle, so it reads even if the grid ring is thin
  [136.4, -31.15, 6, 4.5, 0, true],      // Lake Hart (the train runs along its shore)
];

export class Outback {
  constructor(scene, terrain) {
    this.scene = scene; this.T = terrain;
    this.group = new THREE.Group(); scene.add(this.group);
    this.sets = []; this.geos = []; this.lakeMeshes = []; this.counts = {}; this.tris = 0;

    this.uTime = { value: 0 }; this.uShimmer = { value: 1 };
    this.fresh = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    this.fresh.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = this.uTime; sh.uniforms.uShimmer = this.uShimmer;
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vLW;")
        .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvLW = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vLW; uniform float uTime; uniform float uShimmer;")
        .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
          {
            float near = 1.0 - smoothstep(700.0, 2200.0, distance(vLW, cameraPosition));
            float g = sin(vLW.x * 1.9 + uTime * 1.3) * sin(vLW.z * 1.6 - uTime * 1.1) + 0.6 * sin((vLW.x + vLW.z) * 3.1 + uTime * 2.1);
            totalEmissiveRadiance += vec3(0.85, 0.9, 0.9) * smoothstep(1.05, 1.5, g) * 0.35 * uShimmer * near;
          }`);
    };
    this.salt = new THREE.MeshStandardMaterial({ vertexColors: true, color: 0xd2cabc, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  }
  _frame(x, z, rot, maxSlope = 0.25) {
    const T = this.T, e = 1.5;
    const hx = (T.heightAt(x + e, z) - T.heightAt(x - e, z)) / (2 * e), hz = (T.heightAt(x, z + e) - T.heightAt(x, z - e)) / (2 * e);
    if (Math.hypot(hx, hz) > maxSlope) return null;
    const up = new THREE.Vector3(0, 1, 0);
    return new THREE.Quaternion().setFromUnitVectors(up, new THREE.Vector3(-hx, 1, -hz).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(up, rot));
  }
  _clearLakes() { for (const m of this.lakeMeshes) { this.group.remove(m); m.geometry.dispose(); } this.lakeMeshes = []; }
  // lake surfaces over the terrain's own lake cells, sharing its vertices so the water hugs the ground
  _lakes(S) {
    const T = this.T, G = T.G, nx = G.nx, ny = G.ny, Y = T.Y, O = S.outback;
    const pos = { f: [], s: [] }, col = { f: [], s: [] };
    const cF = new THREE.Color("#4f8a94"), cFe = new THREE.Color("#78a49c"), cS = new THREE.Color("#ddd5c6"), cP = new THREE.Color("#c99a92"), cSe = new THREE.Color("#d3c3a2"), c = new THREE.Color();
    const pink = O.saltPink ?? 0.5;
    const vert = (t, k, y, edge, salt) => {
      pos[t].push(T.X[k], y, T.Z[k]);
      if (salt) {
        const n = fbm(T.lon[k] * 1.4 + 3, T.lat[k] * 1.4, 3), n2 = fbm(T.lon[k] * 6 + 9, T.lat[k] * 6, 2);
        c.copy(cS).lerp(cP, Math.max(0, Math.min(1, (n + 0.1) * 2.5)) * Math.min(1, pink * 1.6)).multiplyScalar(0.95 + n2 * 0.06);
        if (edge) c.lerp(cSe, 0.6);
      } else c.copy(edge ? cFe : cF);
      col[t].push(c.r, c.g, c.b);
    };
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const ks = [j * nx + i, j * nx + i + 1, (j + 1) * nx + i, (j + 1) * nx + i + 1];
      let n = 0, lvl = 0, salt = false;
      for (const k of ks) if (T.lakeType[k]) { n++; lvl += Y[k]; if (T.lakeType[k] === 1) salt = true; }
      if (!n) continue;
      lvl /= n;
      const t = salt ? "s" : "f", lift = salt ? 0.05 : 0.04;
      const h = ks.map((k) => (T.lakeType[k] ? Y[k] : Math.min(Y[k], lvl)) + lift), e = ks.map((k) => !T.lakeType[k]);
      for (const tri of [[0, 2, 1], [1, 2, 3]]) for (const v of tri) vert(t, ks[v], h[v], e[v], salt);
    }
    // small reservoirs: draped ellipses
    for (const [lon, lat, rx, rz, deg, salt] of SMALL_LAKES) {
      const [cx, cz] = toXZ(lon, lat), a = (deg * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a), R = 4, SEG = 24, t = salt ? "s" : "f";
      const P = (ri, si) => {
        const r = ri / R, th = (si / SEG) * Math.PI * 2, lx = Math.cos(th) * rx * r, lz = Math.sin(th) * rz * r;
        const x = cx + lx * ca - lz * sa, z = cz + lx * sa + lz * ca;
        return [x, T.heightAt(x, z) + 0.12, z, ri === R];
      };
      for (let ri = 0; ri < R; ri++) for (let si = 0; si < SEG; si++) {
        const q = [P(ri, si), P(ri + 1, si), P(ri, si + 1), P(ri + 1, si + 1)];
        for (const tri of [[0, 2, 1], [1, 2, 3]]) for (const v of tri) {
          const p = q[v]; pos[t].push(p[0], p[1], p[2]);
          if (salt) { c.copy(cS).lerp(cP, 0.35 * pink); if (p[3]) c.lerp(cSe, 0.6); } else c.copy(p[3] ? cFe : cF);
          col[t].push(c.r, c.g, c.b);
        }
      }
    }
    for (const [t, mat] of [["f", this.fresh], ["s", this.salt]]) {
      if (!pos[t].length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos[t], 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(col[t], 3));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.renderOrder = 1;
      this.group.add(m); this.lakeMeshes.push(m); this.tris += pos[t].length / 9;
    }
  }
  rebuild(S) {
    for (const s of this.sets) s.dispose(); this.sets = [];
    for (const g of this.geos) g.dispose(); this.geos = [];
    this._clearLakes();
    this.counts = {}; this.tris = 0;
    const O = S.outback; if (!O) return;
    if (O.lakes) this._lakes(S);
    const T = this.T, G = T.G, W = T.weights, N = T.N, rnd = mulberry(777), sc = O.scale ?? 1, fs = O.fadeScale ?? 1, gr = O.growth ?? 1;
    const land = (k) => k >= 0 && G.mask[k] > 215 && !T.lakeType[k] && W[k * 8 + B.urban] < 0.1;
    const add = (name, geo, items, fade, grow, shadows = true) => {
      this.counts[name] = items.length;
      if (!items.length) { geo.dispose(); return; }
      const fu = { value: new THREE.Vector2(fade[0] * fs, fade[1] * fs) }, gu = { value: new THREE.Vector2(grow[0], 1 + (grow[1] - 1) * gr) };
      const { mat, depth } = growMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true }), fu, gu);
      this.geos.push(geo); this.tris += (geo.attributes.position.count / 3) * items.length;
      // one instanced mesh per set (one draw, plus one shadow draw where shadows are on); the whole set is
      // switched off once the camera is higher than its fade end, since nothing can then be inside the fade
      const set = chunkedTilted(this.group, geo, mat, depth, items, fu, Infinity, shadows);
      set.update = (camPos) => { for (const m of set.meshes) m.visible = camPos.y < fu.value.y; };
      // chunks are culled at the fade end; grown items are still shrinking to nothing there, so the cull stays valid
      this.sets.push(set);
    };
    // scatter helper: tries random grid cells, p(k) gives the acceptance probability, spacing (km) keeps them apart
    const scatter = (count, p, { spacing = 0, size = [1, 1], slope = 0.2, jitter = 4, rot = null, cluster = 1 } = {}) => {
      const out = [], grid = new Map(), cell = Math.max(spacing, 1);
      const free = (x, z) => {
        if (!spacing) return true;
        const gx = Math.floor(x / cell), gz = Math.floor(z / cell);
        for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const [qx, qz] of grid.get(gx + a + "," + (gz + b)) || []) if (Math.hypot(qx - x, qz - z) < spacing) return false;
        return true;
      };
      for (let i = 0; i < count * 80 && out.length < count; i++) {
        const k = Math.floor(rnd() * N); if (!land(k)) continue;
        if (rnd() > p(k)) continue;
        for (let c2 = 0; c2 < cluster && out.length < count; c2++) {
          const x = T.X[k] + (rnd() - 0.5) * jitter * (c2 ? 3 : 1), z = T.Z[k] + (rnd() - 0.5) * jitter * (c2 ? 3 : 1);
          if (!land(T.indexAt(x, z)) || !free(x, z)) continue;
          const q = this._frame(x, z, rot ? rot(x, z) : rnd() * 6.28, slope); if (!q) continue;
          const y = T.heightAt(x, z); if (y < 0.3) continue;
          out.push({ x, y: y - 0.02, z, s: sc * (size[0] + rnd() * (size[1] - size[0])), q, color: new THREE.Color().setScalar(0.9 + rnd() * 0.16) });
          if (spacing) { const kk = Math.floor(x / cell) + "," + Math.floor(z / cell); if (!grid.has(kk)) grid.set(kk, []); grid.get(kk).push([x, z]); }
        }
      }
      return out;
    };
    const w = (k, b) => W[k * 8 + b];
    const rain = (k) => G.rain[k] / 255;
    const lat = (k) => T.lat[k], lon = (k) => T.lon[k];
    // dune fields swirl anticlockwise around the centre of the continent, as the real ones do
    const [wx, wz] = toXZ(135, -26.5);
    const duneRot = (x, z) => Math.atan2(-(x - wx), -(z - wz)) + (rnd() - 0.5) * 0.25;
    const an = O.animals !== false;
    if (O.dunes > 0) add("dunes", desertKitGeo(an), scatter(O.dunes, (k) => w(k, B.desert) ** 2 * (rain(k) < 0.3 ? 1 : 0.3), { spacing: 12, size: [1.1, 1.5], rot: duneRot }), [700, 1300], [450, 1.8], false);
    if (O.termites > 0) add("termites", savannaKitGeo(an), scatter(O.termites, (k) => (lat(k) > -20.5 ? 1 : 0) * (w(k, B.tropical) * 0.8 + w(k, B.scrub) + w(k, B.desert) * 0.3), { spacing: 6, size: [1.0, 1.3], cluster: 2 }), [250, 500], [1, 1], false);
    if (O.boabs > 0) add("boabs", boabGeo(), scatter(O.boabs, (k) => (lat(k) > -19.8 && lon(k) > 121.5 && lon(k) < 130.5 ? 1 : 0), { spacing: 4, size: [1.9, 2.6], cluster: 3, jitter: 5 }), [700, 1400], [500, 1.8]);
    if (O.mesas > 0) add("mesas", mesaClusterGeo(), scatter(O.mesas, (k) => (w(k, B.desert) + w(k, B.scrub) * 0.7) * (rain(k) < 0.45 ? 1 : 0.1), { spacing: 45, size: [1.2, 2.0], slope: 0.3 }), [2600, 3600], [550, 3.2]);
    if (O.camels > 0) add("camels", camelsGeo(), scatter(O.camels, (k) => w(k, B.desert), { spacing: 25, size: [2.0, 2.4] }), [180, 360], [1, 1], false);
    if (O.bores > 0) add("bores", boreKitGeo(an), scatter(O.bores, (k) => w(k, B.scrub) + w(k, B.desert) * 0.4 + w(k, B.tropical) * 0.2 * (1 - rain(k)), { spacing: 22, size: [2.2, 2.6] }), [300, 650], [1, 1], false);
    // billabongs along the rivers, and outback waterholes
    if (O.billabongs > 0) {
      const items = [], rivers = (G.rivers || []).filter((r) => (r.rank ?? 99) <= 10);
      let tries = 0;
      while (items.length < O.billabongs && tries++ < O.billabongs * 30 && rivers.length) {
        const r = rivers[Math.floor(rnd() * rivers.length)].line, pt = r[Math.floor(rnd() * r.length)];
        const [rx, rz] = toXZ(pt[0], pt[1]), a = rnd() * 6.28, d = 2 + rnd() * 3, x = rx + Math.cos(a) * d, z = rz + Math.sin(a) * d;
        const k = T.indexAt(x, z); if (!land(k)) continue;
        if (items.some((q) => Math.abs(q.x - x) < 6 && Math.abs(q.z - z) < 6)) continue;
        const q = this._frame(x, z, rnd() * 6.28, 0.15); if (!q) continue;
        items.push({ x, y: T.heightAt(x, z) - 0.02, z, s: sc * (1.4 + rnd() * 0.8), q, color: new THREE.Color().setScalar(0.92 + rnd() * 0.12) });
      }
      const holes = scatter(Math.round(O.billabongs * 0.35), (k) => w(k, B.desert) * 0.6 + w(k, B.scrub) * 0.5, { spacing: 35, size: [1.3, 1.9], slope: 0.15 });
      add("billabongs", billabongGeo(), items.concat(holes), [500, 1100], [350, 2.0], false);
    }
  }
  update(camPos, dt, S) {
    this.uTime.value += dt; this.uShimmer.value = S.outback?.lakeShimmer ?? 1;
    for (const s of this.sets) s.update(camPos);
  }
}
