// --- landmarks agent ---
// Rural ornaments: fenced paddocks with hay bales and sheep / cattle in the farm belt, and sparse outback
// cattle stations (homestead, shed, windmill, water tank, cattle yard, a herd) in scrub and savanna country.
// Each kind is one merged low-poly geometry, instanced in spatial chunks and shrunk away with distance
// (same fade helpers as the trees), tilted to the ground so fences do not float or sink.
import * as THREE from "three";
import { B } from "./terrain.js";
import { mulberry } from "./geo.js";
import { makeFading, makeFadingDepth } from "./fade.js";
import { part, merge } from "./landmarks.js";

// board-game scale: real paddocks and homesteads would be invisible at map scale
const PADDOCK_SIZE = 1.4, STATION_SIZE = 2.1;
const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
const cyl = (rt, rb, h, seg, x = 0, y = 0, z = 0) => new THREE.CylinderGeometry(rt, rb, h, seg).translate(x, y + h / 2, z);

function animal(x, z, rot, cattle, a, rnd) {
  const body = cattle ? (rnd() < 0.5 ? "#6a4630" : rnd() < 0.5 ? "#2e2824" : "#8a5a3a") : "#ece6d6";
  const head = cattle ? body : "#3a342e";
  const L = (cattle ? 0.34 : 0.24) * a, Hh = (cattle ? 0.16 : 0.13) * a, Wd = (cattle ? 0.15 : 0.14) * a;
  const c = Math.cos(rot), s = Math.sin(rot);
  return [
    part(box(L, Hh, Wd, 0, Hh * 0.55).rotateY(rot).translate(x, 0, z), body),
    part(box(L * 0.32, Hh * 0.7, Wd * 0.7, 0, Hh * 1.0).rotateY(rot).translate(x + c * L * 0.6, 0, z - s * L * 0.6), head),
  ];
}
// two neighbouring paddocks sharing a fence: sheep and a trough on one side, cattle and round hay bales on the other
function paddockGeo(a) {
  const rnd = mulberry(3), parts = [];
  const w = 3.0, d = 2.2, t = 0.05, h = 0.14, rail = "#e8dcc0", post = "#7a5a3a";
  for (const z of [-d / 2, d / 2]) parts.push(part(box(2 * w, t, t, 0, h, z), rail));
  for (const x of [-w, 0, w]) parts.push(part(box(t, t, d, x, h, 0), rail));
  for (const x of [-w, 0, w]) for (const z of [-d / 2, d / 2]) parts.push(part(box(0.07, h + 0.06, 0.07, x, -0.04, z), post));
  for (let i = 0; i < 4; i++) parts.push(...animal(-w / 2 + (rnd() - 0.5) * w * 0.75, (rnd() - 0.5) * d * 0.75, rnd() * 6.28, false, a, rnd));
  parts.push(part(box(0.35, 0.06, 0.1, -w * 0.2, 0, -d * 0.3), "#8a8f96"));
  for (let i = 0; i < 3; i++) parts.push(...animal(w / 2 + (rnd() - 0.5) * w * 0.75, (rnd() - 0.5) * d * 0.75, rnd() * 6.28, true, a, rnd));
  for (let i = 0; i < 2; i++) parts.push(part(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 7).rotateZ(Math.PI / 2).rotateY(rnd() * 3).translate(w * 0.7 + i * 0.28, 0.1, d * 0.3), "#d9b860"));
  return merge(parts);
}
function stationGeo(a) {
  const rnd = mulberry(77), parts = [];
  // homestead: cream walls, green Colorbond roof, wide verandah
  parts.push(part(box(0.9, 0.32, 0.65, 0, -0.04), "#ece2c8"));
  parts.push(part(new THREE.ConeGeometry(0.72, 0.32, 4).rotateY(Math.PI / 4).scale(1.05, 1, 0.8).translate(0, 0.44, 0), "#4f6a52"));
  parts.push(part(box(1.15, 0.03, 0.9, 0, 0.26), "#6f8a6e"));
  // shed with a silver gable roof
  parts.push(part(box(1.0, 0.35, 0.6, 1.5, -0.04, 0.5), "#b5785a"));
  parts.push(part(new THREE.CylinderGeometry(0.36, 0.36, 1.02, 3).rotateZ(Math.PI / 2).scale(1, 0.45, 0.95).translate(1.5, 0.39, 0.5), "#c9ccce"));
  // windmill: lattice tower, fan, tail vane
  parts.push(part(new THREE.CylinderGeometry(0.03, 0.12, 1.3, 4).translate(-1.2, 0.6, -0.9), "#8a8f96"));
  parts.push(part(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 12).rotateX(Math.PI / 2).translate(-1.2, 1.3, -0.86), "#d9d2c4"));
  parts.push(part(box(0.32, 0.12, 0.02, -1.38, 1.24, -0.94), "#a03a2a"));
  // water tank on a stand and a trough
  parts.push(part(box(0.32, 0.25, 0.32, -0.55, -0.04, 1.0), "#7a5a3a"));
  parts.push(part(cyl(0.22, 0.22, 0.3, 10, -0.55, 0.21, 1.0), "#c9ccce"));
  parts.push(part(box(0.45, 0.06, 0.12, -1.0, -0.02, -0.5), "#8a8f96"));
  // round cattle yard (octagon of rails) with a few head inside
  const yr = 0.65, yx = 2.0, yz = -1.3;
  for (let i = 0; i < 8; i++) {
    const t = (i / 8) * Math.PI * 2, len = 2 * yr * Math.sin(Math.PI / 8);
    parts.push(part(box(len, 0.045, 0.04, 0, 0.12).rotateY(-t - Math.PI / 2 - Math.PI / 8).translate(yx + Math.cos(t + Math.PI / 8) * yr * 0.92, 0, yz + Math.sin(t + Math.PI / 8) * yr * 0.92), "#9a7a56"));
    parts.push(part(box(0.06, 0.22, 0.06, yx + Math.cos(t) * yr, -0.04, yz + Math.sin(t) * yr), "#6a5238"));
  }
  for (let i = 0; i < 3; i++) parts.push(...animal(yx + (rnd() - 0.5) * 0.6, yz + (rnd() - 0.5) * 0.6, rnd() * 6.28, true, a, rnd));
  // the herd out on the run
  for (let i = 0; i < 8; i++) { const t = rnd() * 6.28, r = 2.4 + rnd() * 1.8; parts.push(...animal(Math.cos(t) * r, Math.sin(t) * r, rnd() * 6.28, true, a, rnd)); }
  return merge(parts);
}

// chunked instancing with full orientation (ground-tilted), shrinking with distance in the shader
export function chunkedTilted(group, geometry, material, depth, items, fade, chunkKm, shadows = true) {
  const buckets = new Map();
  for (const it of items) { const k = Math.floor(it.x / chunkKm) + "," + Math.floor(it.z / chunkKm); if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(it); }
  const m4 = new THREE.Matrix4(), s = new THREE.Vector3(), p = new THREE.Vector3(), meshes = [];
  for (const [, arr] of buckets) {
    const im = new THREE.InstancedMesh(geometry, material, arr.length);
    let cx = 0, cz = 0;
    arr.forEach((it, i) => { s.set(it.s, it.s, it.s); p.set(it.x, it.y, it.z); m4.compose(p, it.q, s); im.setMatrixAt(i, m4); im.setColorAt(i, it.color); cx += it.x; cz += it.z; });
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.computeBoundingSphere(); im.castShadow = shadows; im.receiveShadow = true; im.customDepthMaterial = depth;
    im.userData.center = new THREE.Vector3(cx / arr.length, 0, cz / arr.length); im.userData.radius = im.boundingSphere.radius;
    group.add(im); meshes.push(im);
  }
  return {
    meshes,
    update(camPos) { for (const m of meshes) m.visible = m.userData.center.distanceTo(camPos) - m.userData.radius < fade.value.y; },
    dispose() { for (const m of meshes) { group.remove(m); m.dispose(); } },
  };
}

export class Rural {
  constructor(scene, terrain) {
    this.scene = scene; this.T = terrain;
    this.group = new THREE.Group(); scene.add(this.group);
    this.fade = { value: new THREE.Vector2(260, 520) };
    this.mat = makeFading(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true }), this.fade);
    this.depth = makeFadingDepth(this.fade);

    this.sets = []; this.geos = []; this.counts = { paddocks: 0, stations: 0 }; this.tris = 0;
  }
  _frame(x, z, rot, maxSlope) {
    const T = this.T, e = 1.5;
    const hx = (T.heightAt(x + e, z) - T.heightAt(x - e, z)) / (2 * e), hz = (T.heightAt(x, z + e) - T.heightAt(x, z - e)) / (2 * e);
    if (Math.hypot(hx, hz) > maxSlope) return null;
    const n = new THREE.Vector3(-hx, 1, -hz).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot));
    return q;
  }
  rebuild(S) {
    for (const s of this.sets) s.dispose(); this.sets = [];
    for (const g of this.geos) g.dispose(); this.geos = [];
    const Ru = S.rural; this.counts = { paddocks: 0, stations: 0 }; this.tris = 0;
    if (!Ru) return;
    this.fade.value.set(Ru.fadeStartKm, Ru.fadeEndKm);
    const T = this.T, G = T.G, W = T.weights, N = T.N, rnd = mulberry(4242), a = Ru.animalScale;
    const cellOK = (k) => k >= 0 && G.mask[k] > 215 && !T.lakeType[k] && W[k * 8 + B.urban] < 0.15;
    const add = (geo, items, shadows) => {
      if (!items.length) return;
      this.geos.push(geo); this.tris += (geo.attributes.position.count / 3) * items.length;
      this.sets.push(chunkedTilted(this.group, geo, this.mat, this.depth, items, this.fade, 450, shadows));
    };
    if (Ru.pastures && Ru.paddocks > 0) {
      const items = [], used = new Set();
      for (let i = 0; i < Ru.paddocks * 60 && items.length < Ru.paddocks; i++) {
        const k = Math.floor(rnd() * N); if (!cellOK(k)) continue;
        const o = k * 8, south = Math.min(1, Math.max(0, (-21 - T.lat[k]) / 5));   // the wheat-sheep belt is southern
        const p = (W[o + B.farm] * 1.0 + W[o + B.bush] * 0.12 + W[o + B.coast] * 0.08) * (0.15 + 0.85 * south);
        if (rnd() > p * p) continue;
        // small clusters of neighbouring paddocks read as a farm
        const n = 1 + Math.floor(rnd() * 2), rot = rnd() * 0.6 - 0.3;
        for (let j = 0; j < n; j++) {
          const x = T.X[k] + (rnd() - 0.5) * 5 + j * 2.6 * PADDOCK_SIZE * Math.sin(rot), z = T.Z[k] + (rnd() - 0.5) * 5 + j * 2.6 * PADDOCK_SIZE * Math.cos(rot);
          const key = Math.floor(x / (6.5 * PADDOCK_SIZE)) + "," + Math.floor(z / (2.6 * PADDOCK_SIZE)); if (used.has(key)) continue;
          if (!cellOK(T.indexAt(x, z))) continue;
          const sc = PADDOCK_SIZE * Ru.scale * (0.85 + rnd() * 0.3), q = this._frame(x, z, rot + (rnd() < 0.5 ? Math.PI : 0), 0.12); if (!q) continue;
          used.add(key);
          items.push({ x, y: T.heightAt(x, z) - 0.02, z, s: sc, q, color: new THREE.Color().setScalar(0.9 + rnd() * 0.15) });
        }
      }
      this.paddockXZ = items.map((q) => [q.x, q.z]);
      add(paddockGeo(a), items, false);   // fence and animal shadows are sub-pixel: skip the shadow pass
      this.counts.paddocks = items.length * 2;
    }
    if (Ru.stations && Ru.stationCount > 0) {
      const items = [], sp = Ru.stationSpacingKm;
      for (let i = 0; i < Ru.stationCount * 400 && items.length < Ru.stationCount; i++) {
        const k = Math.floor(rnd() * N); if (!cellOK(k)) continue;
        const o = k * 8, rain = G.rain[k] / 255;
        const p = W[o + B.scrub] * 1.0 + W[o + B.desert] * 0.3 * (rain > 0.12 ? 1 : 0.2) + W[o + B.tropical] * 0.45 * (1 - rain);
        if (rnd() > p) continue;
        const x = T.X[k] + (rnd() - 0.5) * 4, z = T.Z[k] + (rnd() - 0.5) * 4;
        if (items.some((q) => Math.hypot(q.x - x, q.z - z) < sp)) continue;
        const q = this._frame(x, z, rnd() * 6.28, 0.1); if (!q) continue;
        items.push({ x, y: T.heightAt(x, z) - 0.02, z, s: STATION_SIZE * Ru.scale * (0.9 + rnd() * 0.2), q, color: new THREE.Color().setScalar(0.92 + rnd() * 0.12) });
      }
      add(stationGeo(a), items, true);
      this.stationXZ = items.map((q) => [q.x, q.z]);
      this.counts.stations = items.length;
    }
  }
  update(camPos) { for (const s of this.sets) s.update(camPos); }
}
