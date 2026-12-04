// --- flora agent ---
// Wine country. Each region is an ellipse filled with vineyard blocks on a jittered grid: a block is one instance
// of a row model (trellised vine rows over inter-row grass), sized, tilted to the ground and turned per block so
// the valley reads as a striped patchwork at mid zoom and as rows close up. Vines and grass follow the calendar
// (green summer canopy, gold and red in autumn, bare canes in winter, budburst in spring). Cellar doors, stone
// sheds, tank farms, dams and cypress / gum lines sit between the blocks.
import * as THREE from "three";
import { B } from "./terrain.js";
import { mulberry, fbm, toXZ } from "./geo.js";
import { sp, smerge, tris, seasonMaterial, seasonChunks, groundFrame, tileLift } from "./season.js";

// lon, lat, semi-axes (km, along / across), axis bearing (deg, 0 = north, clockwise), fill density, name
export const VINE_REGIONS = [
  // South Australia: expansive
  { n: "Barossa Valley", lon: 138.95, lat: -34.53, a: 20, b: 10, ang: 30, d: 0.95, w: 1 },
  { n: "Eden Valley", lon: 139.09, lat: -34.62, a: 9, b: 6, ang: 10, d: 0.7, w: 1 },
  { n: "Clare Valley", lon: 138.60, lat: -33.86, a: 19, b: 6, ang: 0, d: 0.85, w: 1 },
  { n: "McLaren Vale", lon: 138.55, lat: -35.21, a: 12, b: 9, ang: 20, d: 0.9, w: 1 },
  { n: "Adelaide Hills", lon: 138.83, lat: -34.97, a: 16, b: 10, ang: 15, d: 0.5, w: 1 },
  { n: "Langhorne Creek", lon: 139.04, lat: -35.29, a: 10, b: 7, ang: 120, d: 0.8, w: 1 },
  { n: "Coonawarra", lon: 140.83, lat: -37.30, a: 14, b: 4, ang: 5, d: 1.0, w: 1 },
  { n: "Padthaway", lon: 140.50, lat: -36.62, a: 9, b: 4.5, ang: 0, d: 0.75, w: 1 },
  { n: "Wrattonbully", lon: 140.68, lat: -36.98, a: 8, b: 5, ang: 10, d: 0.6, w: 1 },
  // the Riverland: irrigated blocks along the Murray (the vineyard sub-game site)
  { n: "Renmark", lon: 140.73, lat: -34.18, a: 15, b: 10, ang: 60, d: 1.0, w: 1, irr: 1 },
  { n: "Berri", lon: 140.60, lat: -34.28, a: 12, b: 9, ang: 40, d: 1.0, w: 1, irr: 1 },
  { n: "Barmera", lon: 140.45, lat: -34.24, a: 10, b: 7, ang: 80, d: 0.85, w: 1, irr: 1 },
  { n: "Loxton", lon: 140.57, lat: -34.45, a: 12, b: 8, ang: 15, d: 0.95, w: 1, irr: 1 },
  { n: "Waikerie", lon: 139.98, lat: -34.18, a: 13, b: 6, ang: 75, d: 0.85, w: 1, irr: 1 },
  { n: "Moorook", lon: 140.36, lat: -34.30, a: 8, b: 5, ang: 30, d: 0.8, w: 1, irr: 1 },
  // elsewhere: smaller
  { n: "Hunter Valley", lon: 151.28, lat: -32.78, a: 12, b: 8, ang: 60, d: 0.65, w: 0 },
  { n: "Yarra Valley", lon: 145.47, lat: -37.68, a: 11, b: 6, ang: 70, d: 0.6, w: 0 },
  { n: "Margaret River", lon: 115.06, lat: -33.85, a: 20, b: 6, ang: 0, d: 0.55, w: 0 },
  { n: "Sunraysia", lon: 142.15, lat: -34.22, a: 14, b: 9, ang: 50, d: 0.8, w: 0, irr: 1 },
  { n: "Riverina", lon: 146.05, lat: -34.28, a: 11, b: 8, ang: 0, d: 0.55, w: 0, irr: 1 },
  { n: "Rutherglen", lon: 146.46, lat: -36.05, a: 7, b: 5, ang: 30, d: 0.6, w: 0 },
  { n: "Mudgee", lon: 149.58, lat: -32.60, a: 8, b: 6, ang: 20, d: 0.5, w: 0 },
  { n: "Tamar Valley", lon: 146.95, lat: -41.25, a: 10, b: 4, ang: 160, d: 0.5, w: 0 },
];
const REG_XZ = VINE_REGIONS.map((r) => { const [x, z] = toXZ(r.lon, r.lat), t = (r.ang * Math.PI) / 180; return { ...r, x, z, ux: Math.sin(t), uz: -Math.cos(t) }; });

// 0 outside .. 1 in the heart of a wine region (others, e.g. trees and paddocks, keep clear of it)
export function vineyardWeight(x, z, pad = 1.15) {
  let w = 0;
  for (const r of REG_XZ) {
    const dx = x - r.x, dz = z - r.z; if (Math.abs(dx) > r.a * 2 || Math.abs(dz) > r.a * 2) continue;
    const u = (dx * r.ux + dz * r.uz) / (r.a * pad), v = (-dx * r.uz + dz * r.ux) / (r.b * pad);
    const e = u * u + v * v; if (e < 1) w = Math.max(w, 1 - e * e);
  }
  return w;
}

// one block of trellised rows: unit footprint x -0.5..0.5 (along the rows), z -0.5..0.5; height unit 1
function blockGeo(rows) {
  const parts = [];
  const base = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0.004, 0);
  parts.push(sp(base, "#ffffff", 0));   // inter-row grass (crop slot 0)
  for (let i = 0; i < rows; i++) {
    const z = -0.5 + (i + 0.5) / rows, hw = 0.36 / rows;
    // triangular hedge (two sloped faces), with a slight lighter top
    const g = new THREE.BufferGeometry();
    const L = 0.47, h = 1;
    const v = [
      -L, 0, z - hw, L, h, z, L, 0, z - hw, -L, 0, z - hw, -L, h, z, L, h, z,
      -L, 0, z + hw, L, h, z, -L, h, z, -L, 0, z + hw, L, 0, z + hw, L, h, z,
    ];
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(v), 3));
    g.computeVertexNormals();
    parts.push(sp(g, i % 2 ? "#ffffff" : "#eef0e8", 1));   // vine canopy (crop slot 1)
  }
  // end posts at the headland on one side (sub-pixel at mid zoom, a nice detail close up)
  return smerge(parts);
}
function wineryGeo() {
  const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
  const parts = [];
  // bluestone cellar door with a tin gable roof, verandah
  parts.push(sp(box(1.0, 0.36, 0.55, 0, -0.05), "#b8a58a", -3));
  parts.push(sp(new THREE.CylinderGeometry(0.33, 0.33, 1.04, 3).rotateZ(Math.PI / 2).scale(1, 0.55, 0.9).translate(0, 0.45, 0), "#8e4a36", -3));
  parts.push(sp(box(1.0, 0.025, 0.22, 0, 0.24, 0.38), "#9a9a92", -3));
  // tall winery shed with a skillion roof
  parts.push(sp(box(0.8, 0.5, 0.7, 1.05, -0.05, -0.2), "#d6cfc0", -3));
  parts.push(sp(box(0.86, 0.04, 0.76, 1.05, 0.45, -0.2).rotateX(0), "#a7aba9", -3));
  // stainless tank farm
  for (let i = 0; i < 4; i++) parts.push(sp(new THREE.CylinderGeometry(0.1, 0.1, 0.55, 7).translate(1.65 + (i % 2) * 0.24, 0.22, -0.4 + Math.floor(i / 2) * 0.26), "#d9dcd8", -3));
  // barrels stacked by the door
  for (let i = 0; i < 3; i++) parts.push(sp(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 6).rotateZ(Math.PI / 2).translate(-0.62, 0.02, 0.1 + i * 0.13), "#7a5236", -3));
  // pencil pines along the drive
  for (let i = 0; i < 5; i++) parts.push(sp(new THREE.ConeGeometry(0.07, 0.6, 5).translate(-0.3 - i * 0.32, 0.25, 0.75), "#4a5f3e", -3));
  return smerge(parts);
}
function shedGeo() {
  const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
  return smerge([
    sp(box(0.7, 0.26, 0.42, 0, -0.04), "#c2ab88", -4),   // stone shed
    sp(new THREE.CylinderGeometry(0.25, 0.25, 0.74, 3).rotateZ(Math.PI / 2).scale(1, 0.5, 0.9).translate(0, 0.32, 0), "#8f9496", -4),
    sp(new THREE.IcosahedronGeometry(0.32, 0).scale(1.2, 0.8, 1.1).translate(0.75, 0.55, 0.2), "#7a8a5c", -4),   // a big old red gum
    sp(new THREE.CylinderGeometry(0.04, 0.06, 0.4, 4).translate(0.75, 0.15, 0.2), "#c8bca8", -4),
    sp(new THREE.CylinderGeometry(0.34, 0.34, 0.02, 9).translate(-0.6, -0.005, 0.55), "#5d8f98", -4),   // dam
  ]);
}

export class Vineyards {
  constructor(scene, terrain) {
    this.T = terrain; this.group = new THREE.Group(); scene.add(this.group);
    this.fade = { value: new THREE.Vector4(600, 1100, 0, 0) };
    this.grow = { value: new THREE.Vector2(0, 1) };
    const m = seasonMaterial(this.fade, this.grow, "vines", { polygonOffset: 1, crops: true });
    this.mat = m.mat; this.depth = m.depth;
    const b = seasonMaterial(this.fade, this.grow, "vinebld");
    this.bmat = b.mat; this.bdepth = b.depth;
    this.sets = []; this.counts = { blocks: 0, wineries: 0 }; this.tris = 0;
  }
  rebuild(S) {
    for (const s of this.sets) s.dispose(); this.sets = [];
    this.counts = { blocks: 0, wineries: 0 }; this.tris = 0;
    const V = S.vineyards; if (!V || !V.enabled) return;
    this.fade.value.set(V.fadeStartKm, V.fadeEndKm, 0, 0);
    const T = this.T, G = T.G, rnd = mulberry(8088), sc = V.scale;
    if (!this.geo) { this.geo = blockGeo(8); this.bgeo = smerge([wineryGeo(), shedGeo().translate(0, 0, 0)]); }
    const blocks = [], bld = [];
    const cellA = 2.2 * sc, cellB = 1.6 * sc;
    const shades = [new THREE.Color("#ffffff"), new THREE.Color("#e8ece0"), new THREE.Color("#f4eedc"), new THREE.Color("#dfe6d6")];
    for (const r of REG_XZ) {
      if (!r.w && !V.otherStates) continue;
      if (r.irr && r.w && !V.riverland) continue;
      const dens = r.d * V.density;
      const nA = Math.ceil(r.a / cellA), nB = Math.ceil(r.b / cellB);
      for (let i = -nA; i <= nA; i++) for (let j = -nB; j <= nB; j++) {
        const u = (i + (rnd() - 0.5) * 0.15) * cellA, v = (j + (rnd() - 0.5) * 0.15) * cellB;
        const e = (u / r.a) ** 2 + (v / r.b) ** 2; if (e > 1) continue;
        const x = r.x + u * r.ux - v * r.uz, z = r.z + u * r.uz + v * r.ux;
        const k = T.indexAt(x, z); if (k < 0 || G.mask[k] < 200 || T.lakeType[k]) continue;
        if (T.weights[k * 8 + B.urban] > 0.3) continue;
        // ragged edges and the odd gap (creek line, scrub remnant, house paddock)
        const nz = fbm(x * 0.11 + r.x, z * 0.11, 2);
        if (rnd() > dens * (1 - e * e * 0.85) + nz * 0.35) continue;
        const roll = rnd();
        if (roll < 0.035 * V.wineries) {
          const q = groundFrame(T, x, z, Math.atan2(r.uz, r.ux) + (rnd() < 0.5 ? 0 : Math.PI / 2), 0.35); if (!q) continue;
          bld.push({ kind: "w", x, y: T.heightAt(x, z) - 0.03, z, s: 0.95 * sc, q, color: new THREE.Color(1, 1, 1), season: [0, 0, 1, 0] });
          continue;
        }
        if (roll < 0.07 * V.wineries + 0.02) {
          const q = groundFrame(T, x, z, rnd() * 6.28, 0.35); if (!q) continue;
          bld.push({ kind: "s", x, y: T.heightAt(x, z) - 0.03, z, s: 1.0 * sc, q, color: new THREE.Color().setScalar(0.9 + rnd() * 0.15), season: [0, 0, 2, 0] });
          continue;
        }
        // rows follow the contour on a slope, else the valley axis with a per-block turn
        const e2 = 1.2, hx = (T.heightAt(x + e2, z) - T.heightAt(x - e2, z)) / (2 * e2), hz = (T.heightAt(x, z + e2) - T.heightAt(x, z - e2)) / (2 * e2);
        let rot;
        const ax = -Math.atan2(r.uz, r.ux);
        if (Math.hypot(hx, hz) > 0.05 && !r.irr) {   // on a real slope: whichever grid direction is nearer the contour
          const c = Math.atan2(hx, hz), d = Math.abs(Math.cos(c - ax));
          rot = ax + (d > 0.707 ? 0 : Math.PI / 2) + (rnd() - 0.5) * 0.06;
        } else rot = ax + (rnd() < 0.3 ? Math.PI / 2 : 0) + (rnd() - 0.5) * 0.06;
        const q = groundFrame(T, x, z, rot, 0.5); if (!q) continue;
        const L = cellA * (0.88 + rnd() * 0.08), Wd = cellB * (0.86 + rnd() * 0.1);
        // block size in rows: a long block along the rows, sometimes split into two half blocks
        const color = shades[Math.floor(rnd() * shades.length)].clone().multiplyScalar(0.93 + rnd() * 0.12);
        const sx = Math.abs(Math.cos(rot - ax)) > 0.7 ? L : Wd;   // turned blocks fit the cell
        const sz = sx === L ? Wd : L;
        blocks.push({ x, y: tileLift(T, x, z, rot, sx / 2, sz / 2) + 0.05, z, sx, sy: 0.1 * sc * (r.irr ? 1.1 : 1), sz, q, color, season: [6 + 8 * 5, 0, 0, 0] });
      }
    }
    if (blocks.length) { const s = seasonChunks(this.group, this.geo, this.mat, this.depth, blocks, this.fade, 900, false); this.sets.push(s); this.tris += s.tris; }
    // cellar doors (flag 1) and stone sheds (flag 2) share one model with optional parts: one draw
    if (bld.length) { const s = seasonChunks(this.group, this.bgeo, this.bmat, this.bdepth, bld, this.fade, 900, true); this.sets.push(s); this.tris += s.tris; }
    this.counts = { blocks: blocks.length, wineries: bld.filter((b) => b.kind === "w").length, sheds: bld.filter((b) => b.kind === "s").length };
  }
  update(camPos) { for (const s of this.sets) s.update(camPos); }
}
// --- end flora agent ---
