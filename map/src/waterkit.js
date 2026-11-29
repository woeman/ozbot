// --- water agent ---
// Shared helpers for the water layer (rivers, coast, ships, wildlife):
//  - meshHeight: exact terrain-mesh height (matches the alternating triangle split in terrain.js)
//  - StaticKit: many small static models merged into a few spatial tiles (one draw call per visible tile).
//    Every vertex carries its model's anchor point, so the vertex shader can grow a model with zoom and
//    shrink it away with distance around its own base, and bob floating things on the water.
//  - Movers: one BatchedMesh (one draw call) holding every moving thing (ships, boats, whales, dolphins ...)
//    with several model types; poses are written per frame.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { camUniform } from "./fade.js";

export function meshHeight(T, x, z) {
  const { nx, ny } = T.G;
  const fi = (x - T.x0) / T.dx, fj = (z - T.z0) / T.dz;
  const i = Math.floor(fi), j = Math.floor(fj);
  if (i < 0 || j < 0 || i >= nx - 1 || j >= ny - 1) return -1;
  const u = fi - i, v = fj - j, k = j * nx + i, Y = T.Y;
  const a = Y[k], b = Y[k + 1], c = Y[k + nx], d = Y[k + nx + 1];
  if ((i + j) & 1) return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
  return v >= u ? a + (d - c) * u + (c - a) * v : a + (b - a) * u + (d - b) * v;
}
// bilinear sample of a per-grid-vertex field
export function fieldAt(T, F, x, z) {
  const { nx, ny } = T.G;
  const fi = (x - T.x0) / T.dx, fj = (z - T.z0) / T.dz;
  const i = Math.floor(fi), j = Math.floor(fj);
  if (i < 0 || j < 0 || i >= nx - 1 || j >= ny - 1) return 0;
  const u = fi - i, v = fj - j, k = j * nx + i;
  return (F[k] * (1 - u) + F[k + 1] * u) * (1 - v) + (F[k + nx] * (1 - u) + F[k + nx + 1] * u) * v;
}

const _c = new THREE.Color();
// colour a geometry (non-indexed, position + normal + color only)
export function paint(g, hex) {
  g = g.index ? g.toNonIndexed() : g;
  for (const a of Object.keys(g.attributes)) if (a !== "position" && a !== "normal") g.deleteAttribute(a);
  if (!g.attributes.normal) g.computeVertexNormals();
  const p = g.attributes.position, n = p.count, col = new Float32Array(n * 3);
  for (let t = 0; t < n; t += 3) {
    if (typeof hex === "function") _c.set(hex((p.getX(t) + p.getX(t + 1) + p.getX(t + 2)) / 3, (p.getY(t) + p.getY(t + 1) + p.getY(t + 2)) / 3, (p.getZ(t) + p.getZ(t + 1) + p.getZ(t + 2)) / 3));
    else _c.set(hex);
    for (let v = t; v < Math.min(n, t + 3); v++) { col[v * 3] = _c.r; col[v * 3 + 1] = _c.g; col[v * 3 + 2] = _c.b; }
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}
export const mergeAll = (parts) => mergeGeometries(parts.filter(Boolean));
export const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
export const cyl = (rt, rb, h, seg, x = 0, y = 0, z = 0, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open).translate(x, y + h / 2, z);
export const cone = (r, h, seg, x = 0, y = 0, z = 0) => new THREE.ConeGeometry(r, h, seg).translate(x, y + h / 2, z);
export const ico = (r, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => new THREE.IcosahedronGeometry(r, 0).scale(sx, sy, sz).translate(x, y, z);
// a flat disc / blob lying on y=0
export const disc = (r, seg = 10, y = 0, sx = 1, sz = 1) => new THREE.CircleGeometry(r, seg).rotateX(-Math.PI / 2).scale(sx, 1, sz).translate(0, y, 0);

// ---------------- StaticKit ----------------
// items: { geo, x, y, z, rot, s, ref, max, fade, bob }
//   ref  = camera distance (km) from which the model starts to grow, max = largest growth factor,
//   fade = camera distance (km) at which it has shrunk to nothing (it starts shrinking at 60% of that),
//   bob  = vertical bob amplitude (km at scale 1) for things floating on water.
export class StaticKit {
  constructor(scene, { tileKm = 350, shadows = false, name = "kit" } = {}) {
    this.scene = scene; this.tileKm = tileKm; this.items = []; this.meshes = []; this.name = name; this.tris = 0;
    this.u = { uCamPos: camUniform, uTime: { value: 0 }, uScale: { value: 1 }, uFadeMul: { value: 1 }, uGrowMul: { value: 1 } };
    this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.02, flatShading: true });
    this.mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.u);
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec3 aAnchor; attribute vec4 aKit; uniform vec3 uCamPos; uniform float uTime, uScale, uFadeMul, uGrowMul;")
        .replace("#include <begin_vertex>", `
          float _d = distance(aAnchor, uCamPos);
          float _g = clamp(_d / aKit.x, 1.0, max(1.0, 1.0 + (aKit.y - 1.0) * uGrowMul)) * uScale;
          float _fe = aKit.z * uFadeMul;
          float _f = 1.0 - smoothstep(_fe * 0.6, _fe, _d);
          vec3 transformed = aAnchor + (position - aAnchor) * _g * _f;
          if (aKit.w > 0.0) transformed.y += (sin(uTime * 1.7 + aAnchor.x * 3.1 + aAnchor.z * 1.7) * 0.5 + 0.5) * aKit.w * _g * _f;`);
    };
    this.mat.customProgramCacheKey = () => "oz-water-statickit";
  }
  add(it) { this.items.push(it); }
  clear() { for (const m of this.meshes) { this.scene.remove(m); m.geometry.dispose(); } this.meshes = []; this.items = []; this.tris = 0; }
  build() {
    for (const m of this.meshes) { this.scene.remove(m); m.geometry.dispose(); }
    this.meshes = []; this.tris = 0;
    const tiles = new Map(), T = this.tileKm;
    for (const it of this.items) { const k = Math.floor(it.x / T) + "," + Math.floor(it.z / T); if (!tiles.has(k)) tiles.set(k, []); tiles.get(k).push(it); }
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), s = new THREE.Vector3(), p = new THREE.Vector3();
    for (const [, arr] of tiles) {
      let nv = 0; for (const it of arr) nv += it.geo.attributes.position.count;
      const pos = new Float32Array(nv * 3), nrm = new Float32Array(nv * 3), col = new Float32Array(nv * 3), anc = new Float32Array(nv * 3), kit = new Float32Array(nv * 4);
      let o = 0, maxFade = 0, cx = 0, cz = 0;
      const nm = new THREE.Matrix3();
      for (const it of arr) {
        const g = it.geo, P = g.attributes.position.array, N = g.attributes.normal.array, C = g.attributes.color.array, n = g.attributes.position.count;
        q.setFromAxisAngle(up, it.rot || 0); const sc = it.s || 1; s.set(sc * (it.sx || 1), sc * (it.sy || 1), sc * (it.sz || 1)); p.set(it.x, it.y, it.z);
        m4.compose(p, q, s); nm.getNormalMatrix(m4);
        const e = m4.elements, f = nm.elements;
        for (let v = 0; v < n; v++) {
          const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2], i3 = (o + v) * 3, i4 = (o + v) * 4;
          pos[i3] = e[0] * x + e[4] * y + e[8] * z + e[12]; pos[i3 + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; pos[i3 + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
          const a = N[v * 3], b = N[v * 3 + 1], c = N[v * 3 + 2];
          let nx = f[0] * a + f[3] * b + f[6] * c, ny = f[1] * a + f[4] * b + f[7] * c, nz = f[2] * a + f[5] * b + f[8] * c; const l = Math.hypot(nx, ny, nz) || 1;
          nrm[i3] = nx / l; nrm[i3 + 1] = ny / l; nrm[i3 + 2] = nz / l;
          const tint = it.color;
          col[i3] = C[v * 3] * (tint ? tint.r : 1); col[i3 + 1] = C[v * 3 + 1] * (tint ? tint.g : 1); col[i3 + 2] = C[v * 3 + 2] * (tint ? tint.b : 1);
          anc[i3] = it.x; anc[i3 + 1] = it.y; anc[i3 + 2] = it.z;
          kit[i4] = it.ref || 60; kit[i4 + 1] = it.max || 1; kit[i4 + 2] = it.fade || 500; kit[i4 + 3] = it.bob || 0;
        }
        o += n; maxFade = Math.max(maxFade, it.fade || 500); cx += it.x; cz += it.z;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(nrm, 3));
      g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("aAnchor", new THREE.BufferAttribute(anc, 3)); g.setAttribute("aKit", new THREE.BufferAttribute(kit, 4));
      g.computeBoundingSphere();
      g.boundingSphere.radius += 40;            // models grow with zoom
      const mesh = new THREE.Mesh(g, this.mat);
      mesh.receiveShadow = true; mesh.castShadow = false; mesh.renderOrder = 1;
      mesh.userData.center = new THREE.Vector3(cx / arr.length, 0, cz / arr.length);
      mesh.userData.radius = g.boundingSphere.radius; mesh.userData.maxFade = maxFade;
      this.scene.add(mesh); this.meshes.push(mesh); this.tris += nv / 3;
    }
    this.items = [];
  }
  update(camPos, time) {
    this.u.uTime.value = time;
    const fm = this.u.uFadeMul.value;
    for (const m of this.meshes) m.visible = m.userData.center.distanceTo(camPos) - m.userData.radius < m.userData.maxFade * fm;
  }
}

// ---------------- Movers (BatchedMesh) ----------------
export class Movers {
  constructor(scene, geos, maxInstances = 4000) {
    let nv = 0; for (const g of Object.values(geos)) nv += g.attributes.position.count;
    this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.08, flatShading: true });
    this.mesh = new THREE.BatchedMesh(maxInstances, nv + 16, nv * 2 + 16, this.mat);
    this.mesh.sortObjects = false; this.mesh.perObjectFrustumCulled = true; this.mesh.frustumCulled = false;
    this.mesh.castShadow = false; this.mesh.receiveShadow = false; this.mesh.renderOrder = 5;
    this.ids = {};
    for (const [k, g] of Object.entries(geos)) this.ids[k] = this.mesh.addGeometry(g);
    this.max = maxInstances; this.n = 0; this.vis = [];
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(0, 0, 0, "YXZ"); this.s = new THREE.Vector3(); this.p = new THREE.Vector3();
    this.counts = {};
    scene.add(this.mesh);
  }
  add(type, colour) {
    if (this.n >= this.max) return -1;
    const id = this.mesh.addInstance(this.ids[type]);
    if (colour) this.mesh.setColorAt(id, _c.set(colour));
    else this.mesh.setColorAt(id, _c.set(0xffffff));
    this.mesh.setVisibleAt(id, false); this.vis[id] = false;
    this.n++; this.counts[type] = (this.counts[type] || 0) + 1;
    return id;
  }
  // yaw: heading angle (0 = model +Z points to world +Z); pitch / roll in radians
  pose(id, x, y, z, yaw, s, pitch = 0, roll = 0, sy = s) {
    if (id < 0) return;
    this.e.set(pitch, yaw, roll); this.q.setFromEuler(this.e); this.p.set(x, y, z); this.s.set(s, sy, s);
    this.m4.compose(this.p, this.q, this.s);
    this.mesh.setMatrixAt(id, this.m4);
    if (!this.vis[id]) { this.mesh.setVisibleAt(id, true); this.vis[id] = true; }
  }
  hide(id) { if (id >= 0 && this.vis[id]) { this.mesh.setVisibleAt(id, false); this.vis[id] = false; } }
  reset() {
    // drop every instance (geometries stay)
    for (let i = 0; i < this.vis.length; i++) if (this.vis[i] !== undefined) this.mesh.deleteInstance(i);
    this.vis = []; this.n = 0; this.counts = {};
  }
}
