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
// --- flora agent ---
import { toXZ } from "./geo.js";
import { sp, smerge, seasonMaterial, seasonChunks, groundFrame, agRegion, tileLift } from "./season.js";
import { vineyardWeight } from "./vineyards.js";
import { cropWeight } from "./crops.js"; // --- crops agent ---

// A farm tile (~5 km square): four paddocks, each its own crop on the seasonal calendar (crop slots 0..3, with
// darker drill rows), boundary and cross fences, and optional parts switched per instance (bit flags in aSeason.z):
// 1 homestead + machinery shed + silos, 2 windbreak tree line, 4 farm dam, 8 a mob of sheep / cattle, 16 hay bales.
function farmTileGeo() {
  const rnd = mulberry(909), parts = [], H = 2.4;
  // boxes without a bottom (and optionally without ends): nobody sees the underside of a fence or a sheep
  const tb = (w, h, d, x = 0, y = 0, z = 0, ends = true) => {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(), p = g.attributes.position, keep = [];
    for (let f = 0; f < 6; f++) { if (f === 3 || (!ends && (f === 0 || f === 1))) continue; for (let v = f * 6; v < f * 6 + 6; v++) keep.push(p.getX(v), p.getY(v), p.getZ(v)); }
    const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.BufferAttribute(new Float32Array(keep), 3)); o.computeVertexNormals();
    return o.translate(x, y + h / 2, z);
  };
  const quads = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  quads.forEach(([qx, qz], slot) => {
    const cx = qx * H / 2, cz = qz * H / 2, w = H * 0.98;
    parts.push(sp(new THREE.PlaneGeometry(w, w).rotateX(-Math.PI / 2).translate(cx, 0.0, cz), "#ffffff", slot));
    const along = slot % 3 === 0, n = 4;
    for (let i = 0; i < n; i++) {
      const o = -w / 2 + (i + 0.5) * (w / n);
      const g = along ? new THREE.PlaneGeometry(w * 0.96, w / n * 0.45) : new THREE.PlaneGeometry(w / n * 0.45, w * 0.96);
      parts.push(sp(g.rotateX(-Math.PI / 2).translate(cx + (along ? 0 : o), 0.012, cz + (along ? o : 0)), "#e4dfd4", slot));
    }
  });
  const rail = "#a89a7c", t = 0.045, fh = 0.1;
  for (const z of [-H, 0, H]) parts.push(sp(tb(2 * H, fh, t, 0, 0, z, false).rotateY(0), rail, -1));
  for (const x of [-H, 0, H]) parts.push(sp(tb(2 * H, fh, t, 0, 0, 0, false).rotateY(Math.PI / 2).translate(x, 0, 0), rail, -1));
  // 1: homestead, machinery shed, silos (on the corner)
  const hx = H * 0.62, hz = H * 0.6;
  parts.push(sp(tb(0.42, 0.18, 0.3, hx, -0.02, hz), "#e8dec6", -3));
  parts.push(sp(new THREE.ConeGeometry(0.34, 0.16, 4, 1, true).rotateY(Math.PI / 4).scale(1, 1, 0.75).translate(hx, 0.24, hz), "#9a4a32", -3));
  parts.push(sp(tb(0.5, 0.22, 0.32, hx - 0.62, -0.02, hz + 0.1), "#a9aeb0", -3));
  parts.push(sp(new THREE.CylinderGeometry(0.17, 0.17, 0.52, 3, 1, true).rotateZ(Math.PI / 2).scale(1, 0.35, 0.95).translate(hx - 0.62, 0.22, hz + 0.1), "#c8ccce", -3));
  for (let i = 0; i < 2; i++) parts.push(sp(new THREE.CylinderGeometry(0.0, 0.08, 0.5, 5, 1, true).translate(hx + 0.42 + i * 0.18, 0.23, hz - 0.3), "#d9dcd8", -3));
  parts.push(sp(new THREE.OctahedronGeometry(0.2, 0).scale(1.2, 0.85, 1.1).translate(hx + 0.1, 0.32, hz + 0.34), "#667a4e", -3));
  // 2: windbreak along the north fence and half the west fence (open cones: four faces each)
  const tree = (x, z, r) => new THREE.ConeGeometry(r, r * 2.6, 4, 1, true).rotateY(rnd() * 2).translate(x, r * 1.25, z);
  for (let i = 0; i < 9; i++) parts.push(sp(tree(-H + 0.25 + i * 0.55, -H + 0.12, 0.17 + rnd() * 0.06), i % 2 ? "#5f7a4a" : "#6a8450", -4));
  for (let i = 0; i < 4; i++) parts.push(sp(tree(-H + 0.12, -H + 0.8 + i * 0.55, 0.16 + rnd() * 0.05), "#62804c", -4));
  // 4: farm dam with an earth bank
  parts.push(sp(new THREE.CircleGeometry(0.3, 7).rotateX(-Math.PI / 2).translate(-H * 0.45, 0.03, H * 0.5), "#5f929a", -5));
  parts.push(sp(new THREE.RingGeometry(0.3, 0.42, 7).rotateX(-Math.PI / 2).translate(-H * 0.45, 0.025, H * 0.5), "#9a8460", -5));
  // 8: a mob in the first paddock
  for (let i = 0; i < 6; i++) {
    const x = -H / 2 + (rnd() - 0.5) * H * 0.7, z = -H / 2 + (rnd() - 0.5) * H * 0.7, r = rnd() * 3, cattle = i >= 4;
    parts.push(sp(tb(cattle ? 0.2 : 0.15, cattle ? 0.09 : 0.08, cattle ? 0.1 : 0.09, 0, 0.01).rotateY(r).translate(x, 0, z), cattle ? "#6a4630" : "#ece6d6", -6));
  }
  // 16: round hay bales in the second paddock
  for (let i = 0; i < 4; i++) parts.push(sp(new THREE.CylinderGeometry(0.075, 0.075, 0.09, 5, 1, true).rotateZ(Math.PI / 2).translate(H * 0.3 + (i % 2) * 0.32, 0.07, -H * 0.7 + Math.floor(i / 2) * 0.35), "#d4b35e", -7));
  return smerge(parts);
}
// --- end flora agent ---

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
    // --- flora agent ---
    this.farmFade = { value: new THREE.Vector4(380, 760, 0, 0) };
    const fm = seasonMaterial(this.farmFade, { value: new THREE.Vector2(0, 1) }, "farmtile", { polygonOffset: 1, crops: true });
    this.farmMat = fm.mat; this.farmDepth = fm.depth;
    // --- end flora agent ---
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
        const p = (W[o + B.farm] * 1.0 + W[o + B.bush] * 0.12 + W[o + B.coast] * 0.08 + agRegion(T.lon[k], T.lat[k]) * W[o + B.scrub] * 0.75 /* flora agent */) * (0.15 + 0.85 * south);
        if (rnd() > p * p) continue;
        // small clusters of neighbouring paddocks read as a farm
        const n = 1 + Math.floor(rnd() * 2), rot = rnd() * 0.6 - 0.3;
        for (let j = 0; j < n; j++) {
          const x = T.X[k] + (rnd() - 0.5) * 5 + j * 2.6 * PADDOCK_SIZE * Math.sin(rot), z = T.Z[k] + (rnd() - 0.5) * 5 + j * 2.6 * PADDOCK_SIZE * Math.cos(rot);
          const key = Math.floor(x / (6.5 * PADDOCK_SIZE)) + "," + Math.floor(z / (2.6 * PADDOCK_SIZE)); if (used.has(key)) continue;
          if (!cellOK(T.indexAt(x, z))) continue;
          if (vineyardWeight(x, z, 1.3) > 0) continue;   // --- flora agent ---
          if (cropWeight(x, z, S) > 0) continue;   // --- crops agent --- the crop districts lay out their own fields
          const sc = PADDOCK_SIZE * Ru.scale * (0.85 + rnd() * 0.3), q = this._frame(x, z, rot + (rnd() < 0.5 ? Math.PI : 0), 0.12); if (!q) continue;
          used.add(key);
          items.push({ x, y: T.heightAt(x, z) - 0.02, z, s: sc, q, color: new THREE.Color().setScalar(0.9 + rnd() * 0.15) });
        }
      }
      this.paddockXZ = items.map((q) => [q.x, q.z]);
      if (Ru.farmTiles > 0) this._farmTiles(S, items, rnd);   // --- flora agent ---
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
  // --- flora agent --- the wheat-sheep belt as a patchwork of farm tiles
  _farmTiles(S, paddocks, rnd) {
    const Ru = S.rural, T = this.T, G = T.G, W = T.weights, N = T.N;
    this.farmFade.value.set(Ru.farmFadeStartKm ?? 380, Ru.farmFadeEndKm ?? 760, 0, 0);
    const R = { metropolis: 32, capital: 18, city: 7, town: 3.5 }, csc = S.cities?.scale ?? 1;
    const towns = (G.places || []).map((p) => { const [x, z] = toXZ(p.lon, p.lat); return [x, z, (R[p.tier] || 3) * csc]; });
    const near = new Set(); for (const p of paddocks) near.add(Math.floor(p.x / 6) + "," + Math.floor(p.z / 6));
    const prob = new Float32Array(N); let sum = 0;
    for (let k = 0; k < N; k++) {
      if (G.mask[k] < 215 || T.lakeType[k]) continue;
      const o = k * 8, south = Math.min(1, Math.max(0, (-21.5 - T.lat[k]) / 4.5)), ag = agRegion(T.lon[k], T.lat[k]);
      // farm colour zone anywhere in the south, plus the scrub / woodland that is really cropped in the known districts
      const f = W[o + B.farm] * (0.55 + 0.45 * ag) + ag * (W[o + B.scrub] * 0.9 + W[o + B.bush] * 0.75 + W[o + B.desert] * 0.15) - W[o + B.urban] * 2 - W[o + B.alpine];
      if (f < 0.2) continue;
      const p = f * f * south * (0.75 + 0.35 * Math.sin(T.lon[k] * 3.1 + T.lat[k] * 2.3));
      prob[k] = p; sum += p;
    }
    const per = Math.min(1, Ru.farmTiles / Math.max(1, sum)), items = [];
    const sc = Ru.farmScale ?? 1.2;
    for (let k = 0; k < N; k++) {
      if (!prob[k] || rnd() > prob[k] * per) continue;
      const x = T.X[k] + (rnd() - 0.5) * 1.2, z = T.Z[k] + (rnd() - 0.5) * 1.2;
      if (near.has(Math.floor(x / 6) + "," + Math.floor(z / 6))) continue;
      if (towns.some(([tx, tz, r]) => (x - tx) ** 2 + (z - tz) ** 2 < r * r)) continue;
      if (vineyardWeight(x, z, 1.3) > 0) continue;
      if (cropWeight(x, z, S) > 0) continue;   // --- crops agent ---
      const lon = T.lon[k], lat = T.lat[k], rain = G.rain[k] / 255;
      // crop mix by district: 0 wheat/barley, 1 canola, 2 pasture, 3 fallow, 4 irrigated
      const riverina = lon > 144.6 && lon < 147.2 && lat < -33.9 && lat > -35.8;
      const grazing = rain > 0.58 || (lon > 140.9 && lon < 144.6 && lat < -37.2);
      const downs = lon > 150.5 && lat > -28.8;
      const pick = () => {
        const r = rnd();
        if (riverina) return r < 0.38 ? 4 : r < 0.68 ? 0 : r < 0.8 ? 1 : r < 0.93 ? 2 : 3;
        if (grazing) return r < 0.66 ? 2 : r < 0.84 ? 0 : r < 0.92 ? 1 : 3;
        if (downs) return r < 0.45 ? 0 : r < 0.62 ? 4 : r < 0.85 ? 2 : 3;
        return r < 0.46 ? 0 : r < 0.64 ? 1 : r < 0.86 ? 2 : 3;
      };
      const t = [pick(), pick(), pick(), pick()];
      let flags = 0;
      if (rnd() < 0.32) flags |= 1;
      if (rnd() < 0.55) flags |= 2;
      if (rnd() < 0.5) flags |= 4;
      if (t[0] === 2 || rnd() < 0.25) flags |= 8;
      if (t[1] !== 4 && rnd() < 0.35) flags |= 16;
      const rot = (rnd() < 0.8 ? 0 : (rnd() - 0.5) * 0.9) + (rnd() < 0.5 ? 0 : Math.PI / 2) + (rnd() - 0.5) * 0.08;
      const q = groundFrame(T, x, z, rot, 0.14); if (!q) continue;
      const s = sc * (0.92 + rnd() * 0.16), sx = s * (0.8 + rnd() * 0.45), sz = s * (0.8 + rnd() * 0.45);   // paddock shapes vary per farm
      items.push({ x, y: tileLift(T, x, z, rot, 2.4 * sx, 2.4 * sz) + 0.05, z, sx, sy: s, sz, q, color: new THREE.Color().setScalar(0.92 + rnd() * 0.14), season: [t[0] + 8 * t[1], t[2] + 8 * t[3], flags, 0] });
    }
    if (!items.length) return;
    if (!this.farmGeo) this.farmGeo = farmTileGeo();
    const set = seasonChunks(this.group, this.farmGeo, this.farmMat, this.farmDepth, items, this.farmFade, 450, false, Ru.farmThin ?? 0.35);
    this.sets.push(set); this.tris += set.tris; this.counts.farmTiles = items.length;
  }
  // --- end flora agent ---
  update(camPos) { for (const s of this.sets) s.update(camPos); }
}
