import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { B } from "./terrain.js";
import { fbm, mulberry, toXZ } from "./geo.js";
import { makeFading, makeFadingDepth, chunkedInstances } from "./fade.js";
import { PEAK_CLEAR } from "./landmarks2.js";   // --- landmarks agent ---
import { sp, smerge, seasonMaterial, seasonChunks } from "./season.js";   // --- flora agent ---
import { vineyardWeight } from "./vineyards.js";                        // --- flora agent ---
import { floraItems } from "./flora.js";                                // --- flora agent ---
import { agRegion } from "./season.js";                                 // --- flora agent ---
import { cropCover } from "./crops.js";                                  // --- crops agent ---

// --- flora agent ---
// Forest canopy LODs. A clump = five crowns merged into one instance (one instance reads as a patch of forest), used
// close in; a tuft = seven cheap low crowns over a wider footprint, which takes over at mid zoom and grows with
// distance so the forests still read as bumpy canopy from the whole-continent view.
export function canopyClumpGeo() {
  const rnd = mulberry(71), parts = [];
  const pos = [[0, 0], [0.62, 0.18], [-0.5, 0.42], [-0.2, -0.6], [0.42, -0.5]];
  pos.forEach(([x, z], i) => {
    const r = 0.36 + rnd() * 0.1, h = 0.72 + rnd() * 0.25;
    parts.push(sp(new THREE.IcosahedronGeometry(r, 0).scale(1.15, 0.72, 1.1).rotateY(rnd() * 3).translate(x, h, z), ["#ffffff", "#eef0ea", "#e2e6dc", "#f6f4ee", "#e8ebe2"][i], -2));
    if (i < 3) parts.push(sp(new THREE.CylinderGeometry(0.035, 0.06, h, 3, 1, true).translate(x, h / 2 - 0.02, z), "#d9cfc0", -1));
  });
  return smerge(parts);
}
export function canopyTuftGeo() {
  const rnd = mulberry(72), parts = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.28 + rnd() * 0.5, d = i === 0 ? 0 : 0.55 + rnd() * 0.3, r = 0.3 + rnd() * 0.12;
    const g = new THREE.OctahedronGeometry(r, 0).scale(1.2, 0.85, 1.2).rotateY(rnd() * 2).translate(Math.cos(a) * d, r * 0.7, Math.sin(a) * d);
    parts.push(sp(g, ["#ffffff", "#e8ece2", "#dfe4d8", "#f2f2ea"][i % 4], -2));
  }
  return smerge(parts);
}
// --- end flora agent ---

function paint(geo, hex, tint) {
  geo = geo.index ? geo.toNonIndexed() : geo;
  const n = geo.attributes.position.count, c = new THREE.Color(hex);
  const col = new Float32Array(n * 3), t = new Float32Array(n);
  for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; t[i] = tint; }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  geo.setAttribute("aTint", new THREE.BufferAttribute(t, 1));
  geo.deleteAttribute("uv");
  return geo;
}

// Low-poly placeholder models (each well under 100 triangles). Unit height ~1.
export function gumTreeGeo() {
  const trunk = new THREE.CylinderGeometry(0.05, 0.09, 0.62, 5, 1, true).translate(0, 0.31, 0);
  const branch = new THREE.CylinderGeometry(0.025, 0.04, 0.35, 4, 1, true).rotateZ(0.6).translate(0.1, 0.6, 0);
  const c1 = new THREE.IcosahedronGeometry(0.34, 0).scale(1.15, 0.7, 1.05).translate(0.02, 0.86, 0);
  const c2 = new THREE.IcosahedronGeometry(0.24, 0).scale(1.1, 0.75, 1).translate(0.24, 0.72, 0.08);
  const c3 = new THREE.IcosahedronGeometry(0.22, 0).scale(1, 0.75, 1.1).translate(-0.2, 0.74, -0.1);
  return mergeGeometries([
    paint(trunk, "#e6ddd0", 0), paint(branch, "#d9cfc0", 0),
    paint(c1, "#ffffff", 1), paint(c2, "#f0f0f0", 1), paint(c3, "#e8e8e8", 1),
  ]);
}
export function tropicalTreeGeo() {
  const trunk = new THREE.CylinderGeometry(0.05, 0.08, 0.5, 5, 1, true).translate(0, 0.25, 0);
  const c1 = new THREE.IcosahedronGeometry(0.42, 0).scale(1, 0.85, 1).translate(0, 0.78, 0);
  const c2 = new THREE.IcosahedronGeometry(0.28, 0).translate(0.08, 1.08, 0.05);
  return mergeGeometries([paint(trunk, "#8a6a4a", 0), paint(c1, "#ffffff", 1), paint(c2, "#f4f4f4", 1)]);
}
export function shrubGeo() {
  const a = new THREE.IcosahedronGeometry(0.3, 0).scale(1.3, 0.55, 1.2).translate(0, 0.14, 0);
  const b = new THREE.IcosahedronGeometry(0.2, 0).scale(1.2, 0.6, 1.2).translate(0.28, 0.1, 0.12);
  return mergeGeometries([paint(a, "#ffffff", 1), paint(b, "#eeeeee", 1)]);
}
export function rockGeo() {
  return paint(new THREE.DodecahedronGeometry(0.5, 0).scale(1.2, 0.55, 0.9).translate(0, 0.12, 0), "#ffffff", 1);
}

// A low-poly mountain peak in three rings (broad foot, craggy shoulder, summit), stone grey with a pale top.
export function peakGeo() {
  const g = new THREE.ConeGeometry(1, 1, 5, 2).translate(0, 0.5, 0);
  const p = g.attributes.position, rnd = mulberry(5);
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), r = Math.hypot(p.getX(i), p.getZ(i));
    if (y > 0.01 && y < 0.99) { const k = 1 + (rnd() - 0.5) * 0.25; p.setX(i, p.getX(i) * k * (y < 0.4 ? 1.15 : 0.9)); p.setZ(i, p.getZ(i) * k); p.setY(i, y + (rnd() - 0.5) * 0.08); }
    if (r < 0.001 && y > 0.9) p.setX(i, 0.08);
  }
  const ng = g.toNonIndexed(); ng.computeVertexNormals();
  const n = ng.attributes.position.count, col = new Float32Array(n * 3), tint = new Float32Array(n);
  const lo = new THREE.Color("#ffffff"), hi = new THREE.Color("#f4f1ea");
  for (let i = 0; i < n; i++) {
    const y = ng.attributes.position.getY(i), c = y > 0.72 ? hi : lo;
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; tint[i] = y > 0.72 ? 0.25 : 1;
  }
  ng.setAttribute("color", new THREE.BufferAttribute(col, 3));
  ng.setAttribute("aTint", new THREE.BufferAttribute(tint, 1));
  ng.deleteAttribute("uv");
  return ng;
}

export class Props {
  constructor(scene, terrain) {
    this.scene = scene; this.T = terrain;
    this.group = new THREE.Group(); scene.add(this.group);
    this.treeFade = { value: new THREE.Vector2(450, 900) };
    this.rockFade = { value: new THREE.Vector2(450, 900) };
    const mk = (fade) => makeFading(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true }), fade, { tint: true });
    this.treeMat = mk(this.treeFade);
    this.rockMat = mk(this.rockFade);
    this.treeDepth = makeFadingDepth(this.treeFade);
    this.rockDepth = makeFadingDepth(this.rockFade);
    this.geos = { gum: gumTreeGeo(), trop: tropicalTreeGeo(), shrub: shrubGeo(), rock: rockGeo(), peak: peakGeo() };
    this.sets = [];
    // --- flora agent ---
    this.canopyFade = { value: new THREE.Vector4(330, 650, 0, 0) };
    this.tuftFade = { value: new THREE.Vector4(4500, 6500, 420, 650) };
    this.noGrow = { value: new THREE.Vector2(0, 1) };
    this.tuftGrow = { value: new THREE.Vector2(700, 2.5) };
    const cm = seasonMaterial(this.canopyFade, this.noGrow, "canopy"), tm = seasonMaterial(this.tuftFade, this.tuftGrow, "tuft");
    this.canopyMat = cm.mat; this.canopyDepth = cm.depth; this.tuftMat = tm.mat; this.tuftDepth = tm.depth;
    this.geos.clump = canopyClumpGeo(); this.geos.tuft = canopyTuftGeo();
    // the single trees and shrubs go through the same instancer so far chunks can thin out (aTint -> slot -2 / -1)
    this.treeFade4 = { value: new THREE.Vector4(450, 900, 0, 0) };
    const tm2 = seasonMaterial(this.treeFade4, this.noGrow, "trees"); this.treeSMat = tm2.mat; this.treeSDepth = tm2.depth;
    this.geosS = {};
    for (const k of ["gum", "trop", "shrub"]) {
      const g = this.geos[k].clone(), t = g.attributes.aTint, sl = new Float32Array(t.count);
      for (let i = 0; i < t.count; i++) sl[i] = t.getX(i) > 0.5 ? 10 : -1;   // crowns are bloom parts (no bloom unless the instance has a season)
      g.deleteAttribute("aTint"); g.setAttribute("aSlot", new THREE.BufferAttribute(sl, 1)); this.geosS[k] = g;
    }
    // --- end flora agent ---
  }

  rebuild(S, month) {
    for (const s of this.sets) s.dispose();
    this.sets = [];
    const T = this.T, G = T.G, W = T.weights, Tr = S.trees, P = S.palette;
    this.treeFade.value.set(Tr.fadeStartKm, Tr.fadeEndKm);
    this.rockFade.value.set(Tr.fadeStartKm * 0.8, Tr.fadeEndKm * 0.8);
    const rnd = mulberry(1234);
    const kinds = { gum: [], trop: [], shrub: [], rock: [] };
    const N = T.N, nb = 8;
    // pass 1: density per vertex
    const dens = { gum: new Float32Array(N), trop: new Float32Array(N), shrub: new Float32Array(N) };
    let sum = 0;
    const clump = Tr.clumping;
    for (let k = 0; k < N; k++) {
      if (G.mask[k] < 160 || T.lakeType[k]) continue;
      const o = k * nb;
      const cl = clump > 0 ? Math.max(0, Math.min(1, 0.5 + (fbm(T.lon[k] * 2.1 + 9, T.lat[k] * 2.1, 3) * 1.8) * clump + (1 - clump) * 0.5)) : 1;
      const snow = G.elev[k] > S.biomes.alpineStartM + 350 ? 0.2 : 1;
      const g = (W[o + B.bush] * ((Tr.canopy ?? 0) > 0 ? 0.6 : 1.0) /* flora agent: canopy clumps fill the forest */ + W[o + B.farm] * 0.06 + W[o + B.alpine] * 0.55 * snow + W[o + B.coast] * 0.08 + W[o + B.scrub] * 0.05) * (0.25 + 0.75 * cl);
      const t = W[o + B.tropical] * (0.25 + 0.75 * cl) * (0.35 + 0.65 * G.rain[k] / 255);
      const s = W[o + B.scrub] * 0.45 + W[o + B.desert] * 0.16 + W[o + B.tropical] * 0.08;
      dens.gum[k] = g; dens.trop[k] = t; dens.shrub[k] = s;
      sum += g + t + s;
    }
    const budget = Tr.maxCount * Tr.density;
    const perUnit = budget / Math.max(1, sum);
    const cols = {
      gum: [new THREE.Color(P.bush).multiplyScalar(0.75), new THREE.Color("#7f9a6a"), new THREE.Color("#5c7a4c")],
      trop: [new THREE.Color(P.tropical).multiplyScalar(0.7), new THREE.Color("#2f7a3f"), new THREE.Color("#4f8f3a")],
      shrub: [new THREE.Color(P.scrub).lerp(new THREE.Color("#8a9a5a"), 0.6), new THREE.Color("#9aa46a"), new THREE.Color("#b5a86a")],
    };
    const dx = Math.abs(T.dx), dz = Math.abs(T.dz);
    const base = { gum: 2.6, trop: 2.4, shrub: 1.4 };
    // --- flora agent --- clearings: towns and wine regions keep their ground open
    const clr = this.clearing = this._clearing(S);
    // --- end flora agent ---
    for (let k = 0; k < N; k++) {
      for (const kind of ["gum", "trop", "shrub"]) {
        let expected = dens[kind][k] * perUnit;
        while (expected > 0) {
          if (rnd() < Math.min(1, expected)) {
            const x = T.X[k] + (rnd() - 0.5) * dx, z = T.Z[k] + (rnd() - 0.5) * dz;
            const y = T.heightAt(x, z);
            if (y > 0.05 && !(kind !== "shrub" && (W[k * nb + B.urban] > 0.25 || (clr(x, z) && (rnd() < 0.85 || cropCover(T, S, x, z)))))) {   // flora agent: clearings, none in the suburbs
              const sc = base[kind] * Tr.scale * (0.65 + rnd() * 0.7) * (kind === "shrub" ? 1 : cropCover(T, S, x, z, 5) ? (Tr.nearCropScale ?? 0.5) : 1 - (1 - (Tr.nearCropScale ?? 0.5)) * Math.min(1, Math.max(W[k * nb + B.farm] * 1.5, agRegion(T.lon[k], T.lat[k]))));   // smaller shade trees beside crop fields
              const pal = cols[kind];
              const c = pal[Math.floor(rnd() * pal.length)].clone().multiplyScalar(0.85 + rnd() * 0.3);
              kinds[kind].push({ x, y: y - 0.05, z, sx: sc, sy: sc * (0.85 + rnd() * 0.35), sz: sc, rot: rnd() * 6.28, color: c });
            }
          }
          expected -= 1;
        }
      }
    }
    // rocks: desert, scrub, alpine + steep ground
    const Rk = S.rocks, rockC = new THREE.Color(Rk.colour);
    const rockBudget = 9000 * Rk.density;
    for (let i = 0; i < rockBudget * 4 && kinds.rock.length < rockBudget; i++) {
      const k = Math.floor(rnd() * N);
      if (G.mask[k] < 180 || T.lakeType[k]) continue;
      const o = k * nb;
      const p = W[o + B.desert] * 0.5 + W[o + B.scrub] * 0.25 + W[o + B.alpine] * 0.6 + Math.min(1, T.slopeAt(T.X[k], T.Z[k]) * 4) * 0.6;
      if (rnd() > p) continue;
      const n = 1 + Math.floor(rnd() * 3);
      for (let j = 0; j < n; j++) {
        const x = T.X[k] + (rnd() - 0.5) * dx * 1.2, z = T.Z[k] + (rnd() - 0.5) * dz * 1.2;
        const y = T.heightAt(x, z); if (y < 0.05) continue;
        const sc = 1.2 * Rk.scale * (0.5 + rnd() * 1.1);
        const c = rockC.clone().lerp(new THREE.Color(W[o + B.alpine] > 0.5 ? "#8a8a86" : "#c08060"), rnd() * 0.5).multiplyScalar(0.8 + rnd() * 0.3);
        kinds.rock.push({ x, y: y - 0.1, z, sx: sc, sy: sc * (0.6 + rnd()), sz: sc, rot: rnd() * 6.28, color: c });
      }
    }
    // stylised mountain peaks on the highest ground (Vassalia look); real relief stays underneath
    kinds.peak = [];
    const PK = S.rocks.peaks || 0;
    if (PK > 0) {
      const cand = [];
      const { nx } = G;
      for (let k = nx * 3; k < N - nx * 3; k++) {
        const e = G.elev[k]; if (e < S.rocks.peakMinM || G.mask[k] < 200) continue;
        let top = true;
        for (const d of [-3, 3, -3 * nx, 3 * nx, -2 - 2 * nx, 2 + 2 * nx, 2 - 2 * nx, -2 + 2 * nx]) if (G.elev[k + d] > e) { top = false; break; }
        if (top) cand.push(k);
      }
      cand.sort((a, b) => G.elev[b] - G.elev[a]);
      const placed = [], spacing = S.rocks.peakSpacingKm;
      const stone = new THREE.Color(S.rocks.peakColour || "#8e877c");
      for (const k of cand) {
        if (placed.length >= PK) break;
        const x = T.X[k], z = T.Z[k];
        if (placed.some((q) => Math.hypot(q.x - x, q.z - z) < spacing)) continue;
        const e = G.elev[k];
        const r = (5 + Math.min(1, (e - S.rocks.peakMinM) / 1200) * 9) * S.rocks.peakScale * (0.8 + rnd() * 0.4);
        const h = r * (1.5 + rnd() * 0.5);
        const y = T.heightAt(x, z);
        kinds.peak.push({ x, y: y - h * 0.15, z, sx: r, sy: h, sz: r * (0.8 + rnd() * 0.4), rot: rnd() * 6.28, color: stone.clone().multiplyScalar(0.85 + rnd() * 0.3) });
        placed.push({ x, z });
        // a couple of foothills beside each peak
        for (let j = 0; j < 2; j++) {
          const a = rnd() * 6.28, dd = r * (1.1 + rnd() * 0.6), fx = x + Math.cos(a) * dd, fz = z + Math.sin(a) * dd, fy = T.heightAt(fx, fz);
          if (fy < 0.1) continue;
          const fr = r * (0.45 + rnd() * 0.25);
          kinds.peak.push({ x: fx, y: fy - fr * 0.1, z: fz, sx: fr, sy: fr * (0.8 + rnd() * 0.4), sz: fr, rot: rnd() * 6.28, color: stone.clone().multiplyScalar(0.8 + rnd() * 0.3) });
        }
      }
    }
    // --- landmarks agent: ridge-aware range peaks ---
    // Smaller faceted peaks along real ridgelines (cells that are a crest across at least one axis and stand
    // above their surroundings), so the Great Dividing Range, Flinders, MacDonnell, Hamersley and the
    // Tasmanian highlands read as ranges, not just their highest summits. Same mesh as the big peaks: no extra draws.
    const RPn = S.rocks.ridgePeaks || 0;
    if (RPn > 0) {
      const { nx } = G, e0 = S.rocks.ridgeMinM ?? 300, prom0 = S.rocks.ridgeProminenceM ?? 120;
      const R = 4, ring = [-R, R, -R * nx, R * nx, -R - R * nx, R + R * nx, R - R * nx, -R + R * nx, -2 * R, 2 * R, -2 * R * nx, 2 * R * nx];
      const cand = [];
      for (let k = nx * 2 * R + 2 * R; k < N - nx * 2 * R - 2 * R; k++) {
        const e = G.elev[k]; if (e < e0 || G.mask[k] < 210 || T.lakeType[k]) continue;
        const E = G.elev;
        const crest = (e >= E[k - 2] && e >= E[k + 2]) || (e >= E[k - 2 * nx] && e >= E[k + 2 * nx]) || (e >= E[k - 2 - 2 * nx] && e >= E[k + 2 + 2 * nx]) || (e >= E[k + 2 - 2 * nx] && e >= E[k - 2 + 2 * nx]);
        if (!crest) continue;
        let mn = e; for (const d of ring) mn = Math.min(mn, E[k + d]);
        const prom = e - mn; if (prom < prom0) continue;
        cand.push([k, prom + (e - e0) * 0.15]);
      }
      cand.sort((a, b) => b[1] - a[1]);
      const sp = S.rocks.ridgeSpacingKm ?? 14, cell = Math.max(sp, 20), grid = new Map();
      const keyOf = (x, z) => Math.floor(x / cell) + "," + Math.floor(z / cell);
      const put = (x, z, r) => { const kk = keyOf(x, z); if (!grid.has(kk)) grid.set(kk, []); grid.get(kk).push([x, z, r]); };
      for (const q of kinds.peak) put(q.x, q.z, q.sx);
      const stone = new THREE.Color(S.rocks.peakColour || "#8e877c"), warm = new THREE.Color("#9a6a4a");
      let made = 0;
      for (const [k, sc] of cand) {
        if (made >= RPn) break;
        const x = T.X[k] + (rnd() - 0.5) * 2, z = T.Z[k] + (rnd() - 0.5) * 2;
        const r = (2.4 + Math.min(1, (sc - prom0) / 500) * 4.5) * (S.rocks.ridgeScale ?? 1) * (0.8 + rnd() * 0.4);
        const gx = Math.floor(x / cell), gz = Math.floor(z / cell);
        let ok = true;
        for (let a = -2; a <= 2 && ok; a++) for (let b = -2; b <= 2 && ok; b++) for (const [qx, qz, qr] of grid.get(gx + a + "," + (gz + b)) || []) if (Math.hypot(qx - x, qz - z) < Math.max(sp, (qr + r) * 0.75)) { ok = false; break; }
        if (!ok) continue;
        const y = T.heightAt(x, z); if (y < 0.2) continue;
        const h = r * (1.25 + rnd() * 0.5), o = k * nb;
        // outback ranges get warmer, redder stone
        const c = stone.clone().lerp(warm, Math.min(1, (W[o + B.desert] + W[o + B.scrub]) * 0.9)).multiplyScalar(0.82 + rnd() * 0.3);
        kinds.peak.push({ x, y: y - h * 0.15, z, sx: r, sy: h, sz: r * (0.75 + rnd() * 0.45), rot: rnd() * 6.28, color: c });
        put(x, z, r); made++;
      }
      this.ridgeCount = made;
    }
    // keep stylised peaks off the small landmarks so they are not buried (Snowy Hydro, Three Sisters, Parliament House)
    if (S.landmarks?.showNewLandmarks) {
      const keep = [[148.29, -35.61], [150.31, -33.73], [149.1245, -35.3081], [153.11, -30.30], ...PEAK_CLEAR].map(([lo, la]) => toXZ(lo, la));
      kinds.peak = kinds.peak.filter((q) => keep.every(([x, z]) => Math.hypot(q.x - x, q.z - z) > q.sx * 1.1 + 9));
    }
    // and off the wine regions, so the vineyards stay visible
    if (S.vineyards?.enabled !== false) kinds.peak = kinds.peak.filter((q) => vineyardWeight(q.x, q.z) < 0.05);
    kinds.peak = kinds.peak.filter((q) => !cropCover(T, S, q.x, q.z, q.sx * 0.8));   // --- crops agent --- and off the planted crop cells
    this.peakItems = kinds.peak;
    // --- end landmarks agent ---
    // --- flora agent --- dense canopy: clumps close in, tufts at mid zoom
    const canopy = [], tufts = [], Fq = Tr.canopy ?? 0, Ft = Tr.tufts ?? 0;
    this.canopyFade.value.set(Tr.canopyFadeStartKm ?? 330, Tr.canopyFadeEndKm ?? 650, 0, 0);
    this.tuftFade.value.set(Tr.tuftFadeOutKm ?? 4500, (Tr.tuftFadeOutKm ?? 4500) * 1.45, Tr.tuftFadeInKm ?? 420, (Tr.tuftFadeInKm ?? 420) * 1.55);
    this.tuftGrow.value.set(Tr.tuftGrowth > 0 ? 700 : 0, 1 + (Tr.tuftGrowth ?? 0));
    if (Fq > 0 || Ft > 0) {
      const fd = new Float32Array(N); let fsum = 0, tsum = 0;
      for (let k = 0; k < N; k++) {
        if (G.mask[k] < 190 || T.lakeType[k]) continue;
        const o = k * nb, rain = G.rain[k] / 255;
        const snow = G.elev[k] > S.biomes.alpineStartM + 350 ? 0.15 : 1;
        const wet = Math.min(1, Math.max(0, (rain - 0.5) / 0.3));
        let f = W[o + B.bush] + W[o + B.alpine] * 0.6 * snow + W[o + B.tropical] * wet * 0.9 + W[o + B.coast] * 0.15;
        f *= Math.max(0, 1 - W[o + B.farm] * 1.6 - W[o + B.urban] * 3 - W[o + B.desert] * 2) * (1 - 0.85 * agRegion(T.lon[k], T.lat[k]));
        // natural gaps and edges: grassy flats, burnt country, ridgetop heath
        const gap = fbm(T.lon[k] * 3.3 + 40, T.lat[k] * 3.3 - 12, 3);
        f *= Math.min(1, Math.max(0, (gap + 0.42) / 0.3));
        fd[k] = f; fsum += f; if (f > 0.4) tsum += f;
      }
      const cPer = Math.min(1.75 * Fq, (Tr.canopyMax ?? 70000) / Math.max(1, fsum));
      const tPer = Math.min(0.45 * Ft, (Tr.tuftMax ?? 14000) / Math.max(1, tsum));
      const tcol = (k, o) => (W[o + B.tropical] > W[o + B.bush] ? cols.trop : cols.gum);
      for (let k = 0; k < N; k++) {
        const f = fd[k]; if (f <= 0) continue;
        const o = k * nb, pal = tcol(k, o), alp = W[o + B.alpine];
        let e = f * cPer;
        while (e > 0) {
          if (rnd() < Math.min(1, e)) {
            const x = T.X[k] + (rnd() - 0.5) * dx, z = T.Z[k] + (rnd() - 0.5) * dz, y = T.heightAt(x, z);
            if (y > 0.1 && !clr(x, z)) {
              const sc = 2.85 * Tr.scale * (0.8 + rnd() * 0.38) * (cropCover(T, S, x, z, 5) ? (Tr.nearCropScale ?? 0.5) : 1 - (1 - (Tr.nearCropScale ?? 0.5)) * 0.8 * agRegion(T.lon[k], T.lat[k]));
              const c = pal[Math.floor(rnd() * pal.length)].clone().lerp(new THREE.Color("#6f7f5f"), alp * 0.5).multiplyScalar(0.82 + rnd() * 0.26);
              canopy.push({ x, y: y - 0.08, z, sx: sc, sy: sc * (0.85 + rnd() * 0.3), sz: sc, rot: rnd() * 6.28, color: c });
            }
          }
          e -= 1;
        }
        if (f > 0.4 && rnd() < f * tPer) {
          const x = T.X[k] + (rnd() - 0.5) * dx, z = T.Z[k] + (rnd() - 0.5) * dz, y = T.heightAt(x, z);
          if (y > 0.1 && !clr(x, z)) {
            const sc = 4.2 * Tr.scale * (0.8 + rnd() * 0.4);
            tufts.push({ x, y: y - 0.1, z, sx: sc, sy: sc * (0.8 + rnd() * 0.3), sz: sc, rot: rnd() * 6.28, color: pal[Math.floor(rnd() * pal.length)].clone().lerp(new THREE.Color(S.palette.bush), 0.35).multiplyScalar(0.92 + rnd() * 0.16) });
          }
        }
      }
      const th = Tr.farThin ?? 0.3;
      if (canopy.length && Fq > 0) this.sets.push(seasonChunks(this.group, this.geos.clump, this.canopyMat, this.canopyDepth, canopy, this.canopyFade, 450, true, th));
      if (tufts.length && Ft > 0) this.sets.push(seasonChunks(this.group, this.geos.tuft, this.tuftMat, this.tuftDepth, tufts, this.tuftFade, 1100, false, Math.max(th, 0.6)));
    }
    // --- end flora agent ---
    this.counts = { canopy: canopy.length, tufts: tufts.length, /* flora agent */ gum: kinds.gum.length, tropical: kinds.trop.length, shrub: kinds.shrub.length, rock: kinds.rock.length, peaks: kinds.peak.length };
    // --- flora agent --- flowering trees and shrubs ride in the same instanced sets (no extra draw calls)
    this.flora = floraItems(T, S, clr);
    for (const it of this.flora.trees) kinds.gum.push(it);
    for (const it of this.flora.shrubs) kinds.shrub.push(it);
    // --- end flora agent ---
    for (const kind of ["gum", "trop", "shrub"]) {   // flora agent: thinning instancer
      if (kinds[kind].length) this.sets.push(seasonChunks(this.group, this.geosS[kind], this.treeSMat, this.treeSDepth, kinds[kind], this.treeFade4, 600, kind !== "shrub", S.trees.farThin ?? 0.3));
    }
    if (kinds.peak.length) {
      const pf = { value: new THREE.Vector2(1e5, 2e5) };
      this.peakMat = this.peakMat || makeFading(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true }), pf, { tint: true });
      this.peakDepth = this.peakDepth || makeFadingDepth(pf);
      this.sets.push(chunkedInstances(this.group, this.geos.peak, this.peakMat, this.peakDepth, kinds.peak, pf, 2000));
    }
    if (kinds.rock.length) this.sets.push(chunkedInstances(this.group, this.geos.rock, this.rockMat, this.rockDepth, kinds.rock, this.rockFade));
  }

  // --- flora agent --- true where forest should stay clear: towns (by size) and the wine regions
  _clearing(S) {
    const sc = S.cities?.scale ?? 1;
    const R = { metropolis: 30, capital: 17, city: 7, town: 3.6 };
    const towns = (this.T.G.places || []).map((p) => { const [x, z] = toXZ(p.lon, p.lat); return [x, z, (R[p.tier] || 3) * sc]; });
    const cell = 40, grid = new Map();
    for (const t of towns) { const gx = Math.floor(t[0] / cell), gz = Math.floor(t[1] / cell); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const kk = gx + a + "," + (gz + b); if (!grid.has(kk)) grid.set(kk, []); grid.get(kk).push(t); } }
    const vOn = S.vineyards?.enabled;
    return (x, z) => {
      const l = grid.get(Math.floor(x / cell) + "," + Math.floor(z / cell));
      if (l) for (const [tx, tz, r] of l) if ((x - tx) ** 2 + (z - tz) ** 2 < r * r) return true;
      if (cropCover(this.T, S, x, z)) return true;   // --- crops agent --- forest stays off the planted crop cells
      return vOn ? vineyardWeight(x, z) > 0.05 : false;
    };
  }
  // --- end flora agent ---
  update(camPos) { const f = this.treeFade.value; this.treeFade4.value.set(f.x, f.y, 0, 0); for (const s of this.sets) s.update(camPos); }   // flora agent: sync the tree fade
}
