import * as THREE from "three";
import { toXZ, mulberry } from "./geo.js";
import { B } from "./terrain.js";
// --- cities agent --- building kit, instanced house kits and LOD sets live in citykit.js
import { Mesher, KitSet, lin, shade, mixc, WIN_NONE, WIN_OFFICE, WIN_HOME, staticMaterial, staticDepth, kitMaterial, kitDepth, houseKit, queenslanderKit, terraceKit } from "./citykit.js";
import { moreIcons } from "./landmarks2.js";
import { ESTUARIES } from "./rivers.js";
// harbours and estuaries drawn by the river ribbon: keep buildings off the water
const EST_SEGS = (() => {
  const out = [];
  for (const [, hw, , line] of ESTUARIES) {
    const p = line.map(([lo, la]) => toXZ(lo, la)), r = hw * 1.1 + 0.15;
    for (let i = 0; i < p.length - 1; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1]; out.push([ax, az, bx, bz, r, Math.min(ax, bx) - r, Math.max(ax, bx) + r, Math.min(az, bz) - r, Math.max(az, bz) + r]); }
  }
  return out;
})();
function onEstuary(x, z) {
  for (const [ax, az, bx, bz, r, x0, x1, z0, z1] of EST_SEGS) {
    if (x < x0 || x > x1 || z < z0 || z > z1) continue;
    const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    if ((x - ax - t * dx) ** 2 + (z - az - t * dz) ** 2 < r * r) return true;
  }
  return false;
}

const GLASS = ["#8fb1c6", "#a9c3d2", "#6f8fa6", "#9db7b0", "#b8c8d4", "#5f7d92", "#7d9fb5", "#a3b5bf"];
const STONE = ["#d9d2c4", "#cfc6b4", "#e3dfd6", "#b9a48a", "#c9b79a", "#e8e2d4"];
const DARK = ["#3f4f5f", "#4a5866", "#2f3d4a", "#55606b"];
const SANDSTONE = ["#d9bf8f", "#cfa877", "#c49766", "#e0caa0", "#b8865a", "#a8644a", "#9a5a44", "#e6dcc8", "#d8cbb0"];
const RESI = ["#f2efe6", "#e8e0cc", "#efe6d6", "#dcd6c8", "#f4f0e8", "#e2d6c0"];
const WAREHOUSE = ["#d8d4c8", "#c9cdd0", "#b8c2c8", "#d9cfb8", "#a9b3b8", "#e0dcd2"];
const CONTAINER = ["#b4432e", "#2f6f9a", "#3f7f4f", "#d98a2b", "#8a8f96", "#c9b04a", "#6a3f6a", "#e8e4da"];
const TREE_GREEN = ["#5e8a4a", "#6f9650", "#4f7a45", "#7a9a5a"];
const ROOF_COLS = ["#c46a4a", "#d9d2c4", "#8a8f96", "#b5785a", "#e2dccf"];
const DEF_WALLS = ["#ece2c8", "#f2efe6", "#b8664a", "#9a5a44", "#e8d8a8", "#c9c4b8", "#d9a88a", "#efe1c4"];
const DEF_QLD_WALLS = ["#f4f1ea", "#efe7cf", "#e9e2b8", "#cfe0d0", "#d6e2e8", "#f2e6d8", "#ffffff", "#e8dcc0"];
const DEF_QLD_ROOFS = ["#8a9096", "#a83a2e", "#4f6b4f", "#b9bec2", "#7a8a7a", "#9a4a3a", "#c9ccc8", "#5a6a78"];
const DEF_TERRACE = ["#d9b38c", "#c98d6a", "#e6d4b8", "#a8644a", "#efe4cc", "#c7b299", "#b9775a", "#ddc9a6"];
const DEF_TERRACE_ROOFS = ["#5a6068", "#6d737a", "#9a4426", "#4a5058", "#7a6a5a", "#8a5a3a", "#646a70", "#b4532d"];

// per-city character: CBD radius (km, before scale), street-grid angle, tower share, secondary centres, extras
const SPEC = {
  Sydney:    { cbd: 3.2, rot: 0.22, sig: "sydney", stadium: [151.2247, -33.8917], port: [151.215, -33.968], subs: [[151.003, -33.815, 0.13], [151.207, -33.836, 0.1], [151.183, -33.797, 0.07]], jac: 0.35 },
  Melbourne: { cbd: 3.2, rot: 0.36, sig: "melbourne", stadium: [144.9834, -37.8200], port: [144.915, -37.835], subs: [[145.121, -37.819, 0.06], [144.946, -37.83, 0.12]], jac: 0.1 },
  Brisbane:  { cbd: 2.8, rot: 0.55, sig: "brisbane", stadium: [153.0381, -27.4858], port: [153.17, -27.385], subs: [[153.02, -27.48, 0.12]], jac: 0.45, flame: 0.2 },
  Perth:     { cbd: 2.6, rot: 0.0, sig: "perth", stadium: [115.8891, -31.9512], port: [115.748, -32.05], jac: 0.3 },
  Adelaide:  { cbd: 2.2, rot: 0.0, parkRing: [2.0, 3.0], stadium: [138.5961, -34.9156], port: [138.50, -34.80], jac: 0.25 },
  Canberra:  { cbd: 1.8, rot: 0.6, jac: 0.2, green: 0.6 },
  Hobart:    { cbd: 1.6, rot: 0.3, port: [147.335, -42.885] },
  Darwin:    { cbd: 1.6, rot: 0.8, port: [130.86, -12.47], flame: 0.3 },
  "Gold Coast": { cbd: 1.4, rot: 0.25, sig: "q1", strip: [[153.412, -27.965], [153.43, -28.0], [153.433, -28.04], [153.45, -28.09]], subs: [[153.415, -27.97, 0.15]], flame: 0.2, jac: 0.2 },
  Newcastle: { cbd: 1.6, rot: 0.4, port: [151.785, -32.915] },
  Wollongong: { cbd: 1.4, rot: 0.1, port: [150.905, -34.47] },
  Geelong:   { cbd: 1.4, rot: 0.0, port: [144.38, -38.125] },
  Townsville: { cbd: 1.4, rot: 0.3, port: [146.83, -19.255], flame: 0.35 },
  Cairns:    { cbd: 1.4, rot: 0.4, port: [145.78, -16.93], flame: 0.35 },
};
const CITY_TOWERS = { "Gold Coast": 3.2, Newcastle: 1.4, Wollongong: 1.1, Geelong: 1.0, Townsville: 0.9, Cairns: 0.9, Albury: 0.35, Warrnambool: 0.25, Cranbourne: 0 };

export class Cities {
  constructor(scene, terrain) {
    this.scene = scene; this.T = terrain;
    this.group = new THREE.Group(); scene.add(this.group);
    this.fade = { value: new THREE.Vector2(900, 1700) };
    this.glow = { value: 1 };
    // --- cities agent ---
    this.bands = { value: 1 };
    this.mat = staticMaterial(this.fade, this.glow, this.bands);
    this.depth = staticDepth(this.fade);
    this.kitDepthMat = kitDepth(this.fade);
    this.statics = []; this.kits = []; this.sets = [];
    this.frustum = new THREE.Frustum(); this.sph = new THREE.Sphere(); this.pv = new THREE.Matrix4();
    this.lastCam = new THREE.Vector3(1e9, 0, 0); this.lastQ = new THREE.Quaternion();
    const prev = scene.onBeforeRender;
    scene.onBeforeRender = (r, s, cam, rt) => { if (cam && cam.isPerspectiveCamera) this.cam = cam; prev.call(scene, r, s, cam, rt); };
  }

  _land(x, z) {
    const k = this.T.indexAt(x, z);
    return k >= 0 && this.T.G.mask[k] > 150 && !this.T.lakeType[k];
  }
  // exact height of the terrain triangles (same diagonals as Terrain._buildGeometry)
  gy(x, z) {
    const T = this.T, { nx, ny } = T.G;
    const fi = (x - T.x0) / T.dx, fj = (z - T.z0) / T.dz, i = Math.floor(fi), j = Math.floor(fj);
    if (i < 0 || j < 0 || i >= nx - 1 || j >= ny - 1) return -1;
    const u = fi - i, v = fj - j, k = j * nx + i, Y = T.Y;
    const a = Y[k], b = Y[k + 1], c = Y[k + nx], d = Y[k + nx + 1];
    if ((i + j) & 1) return u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
    return v > u ? a + (d - c) * u + (c - a) * v : a + (b - a) * u + (d - b) * v;
  }
  _ok(x, z) {
    const T = this.T, k = T.indexAt(x, z);
    if (k < 0 || T.G.mask[k] < 140 || T.lakeType[k]) return false;
    if (this.gy(x, z) < this.minLand) return false;
    if (onEstuary(x, z)) return false;
    for (const q of this.keep) if ((x - q[0]) ** 2 + (z - q[1]) ** 2 < q[2] * q[2]) return false;
    return true;
  }
  // footprint check: all corners on land; returns [minY, maxY] or null
  _site(x, z, hw, hd, rot, steep = 0.45) {
    const c = Math.cos(rot), s = Math.sin(rot);
    let lo = 1e9, hi = -1e9;
    for (const [px, pz] of [[0, 0], [-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]]) {
      const X = x + px * c + pz * s, Z = z - px * s + pz * c;
      if (!this._ok(X, Z)) return null;
      const y = this.gy(X, Z); lo = Math.min(lo, y); hi = Math.max(hi, y);
    }
    if (hi - lo > steep * Math.max(hw, hd) * 2 + 0.05) return null;
    return [lo, hi];
  }
  // distance to the nearest river / highway / railway (clearance corridors through the suburbs)
  _buildLines(S) {
    const H = new Map(), cs = 2;
    const addLine = (line, clear) => {
      for (let i = 0; i < line.length - 1; i++) {
        const [ax, az] = toXZ(line[i][0], line[i][1]), [bx, bz] = toXZ(line[i + 1][0], line[i + 1][1]);
        const n = Math.ceil(Math.hypot(bx - ax, bz - az) / cs) + 1, seg = [ax, az, bx, bz, clear];
        for (let s = 0; s <= n; s++) {
          const key = Math.floor((ax + ((bx - ax) * s) / n) / cs) * 100003 + Math.floor((az + ((bz - az) * s) / n) / cs);
          let arr = H.get(key); if (!arr) H.set(key, (arr = [])); if (arr[arr.length - 1] !== seg) arr.push(seg);
        }
      }
    };
    const rc = S.cities.roadClearKm ?? 0.35;
    if (S.borders.rivers) for (const r of this.T.G.rivers || []) if ((r.rank ?? 99) <= S.borders.riverMaxRank) addLine(r.line, rc + 0.35);
    const D = window.OZ_TRANSPORT;
    if (D && S.transport?.highways !== false) for (const l of [...(D.highways || []), ...(D.secondary || [])]) addLine(l, rc);
    if (D && S.transport?.railways !== false) for (const l of D.rail || []) addLine(l, rc * 0.9);
    this.lineHash = H;
  }
  _lineClear(x, z, pad) {
    const H = this.lineHash, cs = 2, i0 = Math.floor(x / cs), j0 = Math.floor(z / cs);
    for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) {
      const arr = H.get(i * 100003 + j); if (!arr) continue;
      for (const [ax, az, bx, bz, cl] of arr) {
        const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz || 1;
        const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L));
        if (Math.hypot(ax + dx * t - x, az + dz * t - z) < cl + pad) return false;
      }
    }
    return true;
  }
  _nearLine(x, z, r) { return !this._lineClear(x, z, r); }
  _landPt(lon, lat, maxKm = 20, minMask = 210) {
    const T = this.T, G = T.G; let [x, z] = toXZ(lon, lat), best = null, bd = 1e9;
    for (let dz = -maxKm; dz <= maxKm; dz += 2) for (let dx = -maxKm; dx <= maxKm; dx += 2) {
      const k = T.indexAt(x + dx, z + dz); if (k < 0 || G.mask[k] < minMask) continue;
      const d = dx * dx + dz * dz; if (d < bd) { bd = d; best = [x + dx, z + dz]; }
    }
    return best || [x, z];
  }
  // landmark tokens that must stay clear of buildings (positions as landmarks.js places them)
  _keepouts(S) {
    const out = [], sc = S.cities.scale, L = S.landmarks || {};
    if (L.showOperaHouse !== false) {
      const p = this._landPt(151.262, -33.832, 6);
      out.push([p[0], p[1], 4.2 * sc], [p[0] - 5.2, p[1] - 1.8, 3.2 * sc], [p[0] - 2.6, p[1] - 0.9, 3 * sc]);
    }
    if (L.showNewLandmarks !== false) for (const [lon, lat, r] of [[149.1245, -35.3081, 3], [121.505, -30.777, 4], [118.5753, -20.3106, 3], [153.11, -30.30, 2], [153.57, -28.64, 2], [150.31, -33.73, 2.5]]) {
      const p = this._landPt(lon, lat, 10); out.push([p[0], p[1], r]);
    }
    try {
      for (const [, lon, lat, o] of moreIcons(L.farFadeKm || 2600)) {
        const p = o.y !== undefined ? toXZ(lon, lat) : this._landPt(lon, lat, 12);
        out.push([p[0], p[1], 2.6]);
      }
    } catch (e) { /* landmarks module changed shape: no keep-outs */ }
    return out;
  }
  _m(x, z) {
    const key = Math.floor(x / 450) + "," + Math.floor(z / 450);
    let m = this.ms.get(key); if (!m) this.ms.set(key, (m = new Mesher(false)));
    return m;
  }

  rebuild(S) {
    for (const s of this.statics) { this.group.remove(s); s.geometry.dispose(); }
    for (const k of this.kits) k.dispose();
    this.statics = []; this.kits = []; this.ms = new Map();
    const C = S.cities, sc = C.scale;
    this.S = S; this.C = C; this.sc = sc;
    this.fade.value.set(C.fadeStartKm, C.fadeEndKm);
    this.glow.value = C.windowGlow;
    this.bands.value = C.windowBands ?? 1;
    this.minLand = Math.max(0.15, (S.terrain.landLift || 0) * 0.9);
    this.rnd = mulberry(99);
    this.keep = this._keepouts(S);
    this._buildLines(S);
    this.counts = { towers: 0, midrise: 0, blocks: 0, houses: 0, civic: 0, trees: 0 };
    const pal = (arr, def) => { const a = (arr && arr.length ? arr : def).slice(0, 8); while (a.length < 8) a.push(a[a.length % Math.max(1, a.length)] || "#ffffff"); return a.map((h) => new THREE.Color(h)); };
    const roofs = pal(C.roofColours, ROOF_COLS);
    const mk = (geo, roofP, wallP, name) => { const ks = new KitSet(this.group, geo, kitMaterial(this.fade, this.glow, this.bands, roofP, wallP, name), this.kitDepthMat, this.fade); this.kits.push(ks); return ks; };
    this.kHouse = mk(houseKit(), roofs, pal(C.wallColours, DEF_WALLS), "house");
    this.kQld = mk(queenslanderKit(), pal(C.qldRoofColours, DEF_QLD_ROOFS), pal(C.qldWallColours, DEF_QLD_WALLS), "qld");
    this.kTer = mk(terraceKit(), pal(C.terraceRoofColours, DEF_TERRACE_ROOFS), pal(C.terraceColours, DEF_TERRACE), "terrace");

    for (const p of this.T.G.places || []) this._place(p);
    if (C.hamlets > 0) this._hamlets();

    // assemble
    let tris = 0;
    for (const [, m] of this.ms) {
      if (!m.vc) continue;
      const g = m.build(), mesh = new THREE.Mesh(g, this.mat);
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.customDepthMaterial = this.depth;
      mesh.userData.c = g.boundingSphere.center.clone(); mesh.userData.r = g.boundingSphere.radius;
      this.group.add(mesh); this.statics.push(mesh); tris += m.tris;
    }
    for (const k of this.kits) k.finalize();
    this.ms = null; this.lineHash = null;
    this.staticTris = tris;
    this.count = this.counts.towers + this.counts.midrise + this.counts.houses + this.counts.civic;
    this.lastCam.set(1e9, 0, 0);
  }

  update(camPos) {
    const cam = this.cam;
    let fr = null;
    if (cam) {
      cam.updateMatrixWorld();
      this.pv.multiplyMatrices(cam.projectionMatrix, this.pv.copy(cam.matrixWorld).invert());
      this.frustum.setFromProjectionMatrix(this.pv); fr = this.frustum;
    }
    const far = this.fade.value.y;
    for (const s of this.statics) s.visible = s.userData.c.distanceTo(camPos) - s.userData.r < far;
    for (const k of this.kits) k.update(camPos, fr, this.sph);
  }

  // ------------------------------------------------------------------ one settlement
  _place(p) {
    const C = this.C, sc = this.sc, rnd = this.rnd;
    const [cx, cz] = toXZ(p.lon, p.lat);
    const spec = SPEC[p.name] || { cbd: p.tier === "city" ? 1.3 : 1.0, rot: rnd() * 0.8 };
    const qld = p.state === "QLD" || p.state === "NT";
    let towers = 0, blocks = 0, subR = 3.2, cbdR = spec.cbd * sc, houseK = C.houseFade ?? 0.7;
    if (p.tier === "metropolis") { towers = p.name === "Brisbane" ? C.brisbaneTowers : C.metroTowers; blocks = C.suburbs * (p.name === "Brisbane" ? 0.75 : 1); subR = 30; }
    else if (p.tier === "capital") { towers = C.capitalTowers * (p.name === "Perth" || p.name === "Adelaide" ? 1.2 : 0.3); blocks = C.suburbs * (p.name === "Perth" || p.name === "Adelaide" ? 0.5 : 0.16); subR = p.name === "Perth" || p.name === "Adelaide" ? 20 : 11; }
    else if (p.tier === "city") { towers = (C.cityTowers ?? 4) * (CITY_TOWERS[p.name] ?? 0.6); blocks = (C.townBlocks ?? 10) * 4 * (p.name === "Gold Coast" ? 2.2 : 1); subR = p.name === "Gold Coast" ? 12 : 7; }
    else { blocks = (C.townBlocks ?? 10) * (p.tier === "village" ? 0.4 : 1); subR = 5; cbdR = 0.6 * sc; houseK = C.townFade ?? 0.85; }
    towers = Math.round(towers);
    const ga = spec.rot, gc = Math.cos(ga), gs = Math.sin(ga);
    const W = (u, v, cell) => [cx + (u * gc + v * gs) * cell, cz + (-u * gs + v * gc) * cell];
    const ctx = { p, cx, cz, ga, qld, spec, houseK, used: new Set(), tier: p.tier };

    // ---- CBD: towers on a fine street grid, tallest in the middle; secondary centres take a share
    const cell = 1.0 * sc;
    const usedLots = new Set();
    if (towers > 0) {
      const centres = [[cx, cz, 1 - (spec.subs || []).reduce((a, s) => a + s[2], 0), cbdR]];
      for (const [lon, lat, share] of spec.subs || []) { const [x, z] = toXZ(lon, lat); centres.push([x, z, share, cbdR * 0.55]); }
      const lots = [];
      const Rl = Math.ceil((cbdR * 3) / cell);
      const ring = spec.parkRing;
      for (const [ox, oz, share, cr] of centres) {
        const nT = Math.round(towers * share); if (nT <= 0) continue;
        const cand = [];
        // lots on the CBD grid around this centre
        const du = ((ox - cx) * gc - (oz - cz) * gs) / cell, dv = ((ox - cx) * gs + (oz - cz) * gc) / cell;
        for (let u = Math.round(du) - Rl; u <= Math.round(du) + Rl; u++) for (let v = Math.round(dv) - Rl; v <= Math.round(dv) + Rl; v++) {
          const key = u + "," + v; if (usedLots.has(key)) continue;
          const [x, z] = W(u, v, cell), r = Math.hypot(x - ox, z - oz);
          if (ring) { const ch = Math.max(Math.abs(u), Math.abs(v)) * cell / sc; if (ch >= ring[0] && ch < ring[1]) continue; }
          cand.push({ u, v, x, z, r, s: Math.exp(-((r / cr) ** 2)) * (0.55 + 0.45 * rnd()) });
        }
        if (spec.strip) {
          // Gold Coast: towers line the beach
          for (const c of cand) {
            let dmin = 1e9;
            for (let i = 0; i < spec.strip.length - 1; i++) {
              const [ax, az] = toXZ(...spec.strip[i]), [bx, bz] = toXZ(...spec.strip[i + 1]), dx = bx - ax, dz = bz - az;
              const t = Math.max(0, Math.min(1, ((c.x - ax) * dx + (c.z - az) * dz) / (dx * dx + dz * dz)));
              dmin = Math.min(dmin, Math.hypot(ax + dx * t - c.x, az + dz * t - c.z));
            }
            c.s = Math.exp(-((dmin / (1.6 * sc)) ** 2)) * (0.55 + 0.45 * rnd());
          }
        }
        cand.sort((a, b) => b.s - a.s);
        let made = 0;
        const H = C.towerHeightKm * sc * (share < 0.5 ? 0.62 : 1);
        for (const c of cand) {
          if (made >= nT) break;
          const w = (0.42 + rnd() * 0.36) * cell, d = w * (0.7 + rnd() * 0.45);
          const site = this._site(c.x, c.z, w * 0.55, d * 0.55, ga, 0.6);
          if (!site) continue;
          usedLots.add(c.u + "," + c.v);
          const f = spec.strip ? c.s : Math.exp(-((c.r / cr) ** 2) * 0.8);
          let h = H * (0.22 + 0.78 * f) * (0.5 + 0.55 * Math.pow(rnd(), 0.8));
          if (made < 3 && share > 0.5) h = H * (0.92 + rnd() * 0.12);
          this._plaza(c.x, c.z, site, cell, ga, 1);
          this._tower(c.x, site[0], c.z, w, d, h, ga + (rnd() < 0.15 ? (rnd() - 0.5) * 0.5 : 0), ctx);
          made++; this.counts.towers++;
        }
        // mid-rise ring around the towers: sandstone, brick, apartment slabs, the odd construction crane
        const nMid = Math.round(nT * (C.midrises ?? 1.5));
        let mid = 0, cranes = Math.round((C.cranes ?? 6) * share * (p.tier === "metropolis" ? 1 : p.tier === "capital" ? 0.5 : 0.25));
        for (const c of cand.slice(made).sort((a, b) => a.r - b.r + (rnd() - 0.5) * cell * 1.5)) {
          if (mid >= nMid) break;
          if (usedLots.has(c.u + "," + c.v) || c.r > cr * 2.6) continue;
          if (rnd() < 0.18) continue; // streets & plazas
          const w = (0.5 + rnd() * 0.35) * cell, d = w * (0.7 + rnd() * 0.4);
          const site = this._site(c.x, c.z, w * 0.55, d * 0.55, ga, 0.6);
          if (!site) continue;
          usedLots.add(c.u + "," + c.v);
          this._plaza(c.x, c.z, site, cell, ga, C_K(C, "midFade", 0.85));
          if (cranes > 0 && rnd() < 0.3) { this._construction(c.x, site[0], c.z, w, ga, H * (0.3 + rnd() * 0.4)); cranes--; }
          else this._midrise(c.x, site[0], c.z, w, d, (0.5 + rnd() * 1.2) * sc * (1 - 0.4 * Math.min(1, c.r / (cr * 3))), ga, ctx);
          mid++; this.counts.midrise++;
        }
        if (ring && share > 0.5) this._parkRing(cx, cz, ga, cell, ring, ctx);
      }
      if (C.signatures !== false) this._signature(p, spec, ctx);
    }
    if (p.tier === "town" || p.tier === "village") this._mainStreet(cx, cz, ga, ctx);
    if (C.stadiums !== false && spec.stadium) this._stadium(...toXZ(...spec.stadium), ga);
    if (C.ports !== false && spec.port && (C.industry ?? 1) > 0) this._port(...toXZ(...spec.port), ctx);

    // ---- suburbs: blocks on a coarser street grid, densest near the centre and along the coast and rivers
    if (blocks <= 0) return;
    const bk = (C.blockKm ?? 1.25) * sc, R = subR * sc;
    const T = this.T, G = T.G, Rb = Math.ceil(R / bk);
    const inner = towers > 0 ? cbdR * (spec.strip ? 1.0 : 1.6) : 0;
    const cand = [];
    for (let u = -Rb; u <= Rb; u++) for (let v = -Rb; v <= Rb; v++) {
      const [x, z] = W(u, v, bk), r = Math.hypot(x - cx, z - cz);
      if (r > R * 1.15) continue;
      if (inner && r < inner * 0.6) continue;
      if (towers > 0 && this._nearTowers(x, z, usedLots, cx, cz, gc, gs, cell)) continue;
      if (ctx.streetLen) { const lu = (x - cx) * gc - (z - cz) * gs, lv = (x - cx) * gs + (z - cz) * gc; if (Math.abs(lu) < ctx.streetLen / 2 + 1.1 * sc && Math.abs(lv) < 1.3 * sc) continue; }
      const k = T.indexAt(x, z); if (k < 0) continue;
      const coast = Math.exp(-((G.coastKm?.[k] ?? 50) * 2) / 10);
      const elev = Math.max(0, G.elev[k]);
      let re = r / R / (1 + 0.45 * coast) * (1 + Math.max(0, elev - 250) / 500);
      const s = Math.exp(-(re ** 2) * 2.2) * (0.5 + 0.5 * rnd()) * (1 + 0.25 * (T.noise2?.[k] ?? 0));
      cand.push({ u, v, x, z, r, s });
    }
    cand.sort((a, b) => b.s - a.s);
    let made = 0;
    for (const c of cand) {
      if (made >= blocks) break;
      if (!this._lineClear(c.x, c.z, bk * (p.tier === "town" || p.tier === "village" ? 0.3 : 0.42))) continue;
      const hb = bk * 0.44, site = this._site(c.x, c.z, hb, hb, ga, 0.5);
      if (!site) continue;
      this._block(c.x, c.z, site, bk, ga, c.r / R, ctx);
      made++;
    }
    this.counts.blocks += made;
  }
  _nearTowers(x, z, used, cx, cz, gc, gs, cell) {
    const u = Math.round(((x - cx) * gc - (z - cz) * gs) / cell), v = Math.round(((x - cx) * gs + (z - cz) * gc) / cell);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (used.has(u + a + "," + (v + b))) return true;
    return false;
  }

  // ------------------------------------------------------------------ towers
  _tower(x, y, z, w, d, h, rot, ctx) {
    const rnd = this.rnd, m = this._m(x, z);
    m.frame(x, y, z, rot).origin(x, y, z, 1);
    const gold = ctx.p.state === "QLD" ? 0.55 : 0.35;
    const kinds = ctx.spec.strip ? ["resi", "resi", "resi", "crown", "cyl", "glass", "twist"] : ["glass", "glass", "setback", "podium", "podium", "cyl", "twist", "crown", "helipad", "slope", "resi", "twin", "stone"];
    let kind = kinds[Math.floor(rnd() * kinds.length)];
    if (h < 2.2 * this.sc && kind !== "resi") kind = rnd() < 0.5 ? "stone" : "podium";
    const pick = (a) => shade(lin(a[Math.floor(rnd() * a.length)]), 0.92 + rnd() * 0.12);
    const glass = pick(rnd() < 0.15 ? DARK : GLASS), stone = pick(STONE), sk = 0.6;
    const sk2 = h * 0.04 + sk;
    let top = h;
    m.win = WIN_OFFICE;
    switch (kind) {
      case "glass": m.box(0, 0, 0, w, h, d, glass, 0, sk2); break;
      case "setback": {
        m.box(0, 0, 0, w, h * 0.55, d, glass, 0, sk2);
        m.box(0, h * 0.55, 0, w * 0.8, h * 0.28, d * 0.8, glass);
        m.box(0, h * 0.83, 0, w * 0.6, h * 0.17, d * 0.6, glass);
        m.win = WIN_NONE; m.box(0, h * 0.55, 0, w * 1.02, h * 0.012, d * 1.02, stone); m.box(0, h * 0.83, 0, w * 0.82, h * 0.012, d * 0.82, stone);
        break;
      }
      case "podium": {
        const ph = Math.min(0.55 * this.sc, h * 0.18);
        m.win = WIN_HOME; m.box(0, 0, 0, w * 1.25, ph, d * 1.25, pick(SANDSTONE), 0, sk2);
        m.win = WIN_OFFICE; m.box(w * 0.08, ph, 0, w * 0.78, h - ph, d * 0.82, glass);
        break;
      }
      case "cyl": {
        const r = Math.min(w, d) * 0.55;
        m.cyl(0, -sk2, 0, r, r, h + sk2, 10, glass, true);
        m.win = WIN_NONE; m.cyl(0, h * 0.9, 0, r * 1.06, r * 1.06, h * 0.05, 10, stone, true);
        break;
      }
      case "twist": {
        const n = 7, hs = h / n;
        for (let i = 0; i < n; i++) { const s = 1 - i * 0.045; m.box(0, i * hs, 0, w * s, hs, d * s, i % 2 ? glass : shade(glass, 0.93), i * 0.11, i === 0 ? sk2 : 0); }
        break;
      }
      case "crown": {
        m.box(0, 0, 0, w, h * 0.88, d, glass, 0, sk2);
        m.win = WIN_NONE; m.hip(0, h * 0.88, 0, w, h * 0.12, d, rnd() < gold ? lin("#d9b55a") : stone, 0, 0);
        m.box(0, h, 0, w * 0.05, h * 0.1, w * 0.05, lin("#e6e2da")); top = h * 1.1;
        break;
      }
      case "helipad": {
        m.box(0, 0, 0, w, h, d, glass, 0, sk2);
        m.win = WIN_NONE; m.cyl(0, h, 0, Math.min(w, d) * 0.4, Math.min(w, d) * 0.4, 0.02, 10, lin("#4f5a52"), true);
        m.cyl(0, h + 0.02, 0, Math.min(w, d) * 0.16, Math.min(w, d) * 0.16, 0.006, 8, lin("#f2efe6"), true);
        break;
      }
      case "slope": {
        m.box(0, 0, 0, w, h * 0.86, d, glass, 0, sk2);
        m.win = WIN_NONE;
        m.poly([[w / 2, h * 0.86, d / 2], [w / 2, h * 0.86, -d / 2], [-w / 2, h, -d / 2], [-w / 2, h, d / 2]], stone);
        m.poly([[-w / 2, h * 0.86, d / 2], [w / 2, h * 0.86, d / 2], [-w / 2, h, d / 2]], stone);
        m.poly([[w / 2, h * 0.86, -d / 2], [-w / 2, h * 0.86, -d / 2], [-w / 2, h, -d / 2]], stone);
        m.poly([[-w / 2, h * 0.86, -d / 2], [-w / 2, h * 0.86, d / 2], [-w / 2, h, d / 2], [-w / 2, h, -d / 2]], stone);
        top = h * 0.86; break;
      }
      case "resi": {
        const c = pick(RESI);
        m.win = WIN_HOME; m.box(0, 0, 0, w * 0.9, h, d * 0.7, c, 0, sk2);
        m.win = WIN_NONE;
        const nb = Math.max(2, Math.round(h / (0.9 * this.sc)));
        for (let i = 1; i <= nb; i++) m.box(0, (h * i) / (nb + 1), 0, w * 0.96, h * 0.012, d * 0.82, lin("#f8f6f0"));
        m.win = WIN_OFFICE; m.box(w * 0.2, 0, 0, w * 0.3, h * 1.03, d * 0.74, glass);
        top = h * 1.03; break;
      }
      case "twin": {
        m.box(-w * 0.24, 0, 0, w * 0.5, h, d, glass, 0, sk2);
        m.box(w * 0.26, 0, 0, w * 0.48, h * 0.8, d * 0.9, shade(glass, 0.9), 0, sk2);
        break;
      }
      case "stone": {
        const c = pick(SANDSTONE);
        m.win = WIN_HOME; m.box(0, 0, 0, w, h, d, c, 0, sk2);
        m.win = WIN_NONE; m.box(0, h, 0, w * 1.04, h * 0.02, d * 1.04, shade(c, 1.08));
        break;
      }
    }
    // roof details: plant room, mast, water tank
    m.win = WIN_NONE;
    if (kind !== "crown" && kind !== "slope" && kind !== "helipad") {
      const r = rnd();
      if (r < 0.55) m.box((rnd() - 0.5) * w * 0.2, top, (rnd() - 0.5) * d * 0.2, w * 0.45, Math.min(0.22, h * 0.04), d * 0.45, lin("#b9b4aa"));
      if (r > 0.35 && r < 0.75) m.box(w * 0.15, top, 0, w * 0.04, h * (0.06 + rnd() * 0.08), w * 0.04, lin("#d9d4cc"));
      if (r > 0.8) { m.cyl(-w * 0.18, top, d * 0.15, w * 0.12, w * 0.12, w * 0.15, 6, lin("#8a8f96"), true); }
    }
  }

  _midrise(x, y, z, w, d, h, rot, ctx) {
    const rnd = this.rnd, m = this._m(x, z), r = rnd();
    m.frame(x, y, z, rot).origin(x, y, z, C_K(this.C, "midFade", 0.85));
    const sk = 0.5;
    if (r < 0.45) {
      // sandstone / brick block with a cornice and, sometimes, a copper mansard
      const c = shade(lin(SANDSTONE[Math.floor(rnd() * SANDSTONE.length)]), 0.92 + rnd() * 0.12);
      m.win = WIN_HOME; m.box(0, 0, 0, w, h, d, c, 0, sk);
      m.win = WIN_NONE; m.box(0, h, 0, w * 1.05, 0.05, d * 1.05, shade(c, 1.1));
      if (rnd() < 0.3) m.hip(0, h + 0.05, 0, w * 0.98, Math.min(0.3, w * 0.35), d * 0.98, lin(rnd() < 0.5 ? "#6f9a8a" : "#55606b"), 0, 0.5);
    } else if (r < 0.75) {
      // apartment slab with balcony bands
      const c = shade(lin(RESI[Math.floor(rnd() * RESI.length)]), 0.95 + rnd() * 0.08);
      m.win = WIN_HOME; m.box(0, 0, 0, w * 1.1, h, d * 0.62, c, 0, sk);
      m.win = WIN_NONE; const nb = Math.max(1, Math.round(h / 0.28));
      for (let i = 1; i <= nb; i++) m.box(0, (h * i) / (nb + 1), 0, w * 1.14, 0.025, d * 0.74, lin("#f6f3ec"));
      m.box(w * 0.3, h, 0, w * 0.2, 0.12, d * 0.3, lin("#b9b4aa"));
    } else {
      // modern low office with glass bands and a podium
      const g = shade(lin(GLASS[Math.floor(rnd() * GLASS.length)]), 0.95 + rnd() * 0.1);
      m.win = WIN_OFFICE; m.box(0, 0, 0, w, h, d, g, 0, sk);
      m.win = WIN_NONE; m.box(0, h, 0, w * 0.5, 0.1, d * 0.5, lin("#b9b4aa"));
    }
  }
  // paved lot under a CBD building, so the street grid reads between lots
  _plaza(x, z, site, cell, ga, k) {
    if (this.C.blockPads === false) return;
    const m = this._m(x, z), top = site[1] + 0.02, rnd = this.rnd;
    m.frame(x, top, z, ga).origin(x, top, z, k); m.win = WIN_NONE;
    m.box(0, site[0] - 0.3 - top, 0, cell * 0.84, top - site[0] + 0.3, cell * 0.84, shade(lin(this.C.pavingColour || "#c4bba6"), 0.9 + rnd() * 0.08));
  }
  _construction(x, y, z, w, rot, hc) {
    const m = this._m(x, z), rnd = this.rnd;
    m.frame(x, y, z, rot).origin(x, y, z, C_K(this.C, "detailFade", 0.6));
    m.win = WIN_NONE;
    const core = hc * (0.35 + rnd() * 0.3);
    m.box(0, 0, 0, w, core * 0.5, w * 0.85, lin("#c9c2b5"), 0, 0.5);
    m.box(0, core * 0.5, 0, w * 0.5, core * 0.5, w * 0.45, lin("#a9a49a"));
    this._crane(m, w * 0.35, 0, -w * 0.3, hc, rnd() * 6.28);
  }
  _crane(m, x, y, z, h, a) {
    const Y = lin("#e8b923"), ca = Math.cos(a), sa = Math.sin(a), L = h * 0.55;
    m.box(x, y, z, 0.07, h, 0.07, Y);
    m.box(x + ca * L * 0.35, y + h, z - sa * L * 0.35, L * 1.3, 0.05, 0.06, Y, a);
    m.box(x - ca * L * 0.22, y + h - 0.06, z + sa * L * 0.22, 0.14, 0.1, 0.12, lin("#8a8f96"), a);
    m.box(x, y + h, z, 0.03, 0.22, 0.03, Y);
    m.box(x + ca * 0.05, y + h - 0.1, z - sa * 0.05, 0.1, 0.08, 0.1, lin("#f2efe6"), a);
  }
  _parkRing(cx, cz, ga, cell, ring, ctx) {
    const sc = this.sc, R0 = Math.ceil((ring[1] * sc) / cell), rnd = this.rnd;
    const gc = Math.cos(ga), gs = Math.sin(ga);
    for (let u = -R0; u <= R0; u++) for (let v = -R0; v <= R0; v++) {
      const ch = (Math.max(Math.abs(u), Math.abs(v)) * cell) / sc;
      if (ch < ring[0] || ch >= ring[1]) continue;
      const x = cx + (u * gc + v * gs) * cell, z = cz + (-u * gs + v * gc) * cell;
      const site = this._site(x, z, cell * 0.48, cell * 0.48, ga, 0.6); if (!site) continue;
      this._park(x, z, site, cell, ga, ctx, 3);
    }
  }

  // ------------------------------------------------------------------ signature buildings
  _signature(p, spec, ctx) {
    const sc = this.sc, H = this.C.towerHeightKm * sc;
    const at = (lon, lat) => { const [x, z] = toXZ(lon, lat); return this._ok(x, z) ? [x, z] : this._landPt(lon, lat, 6, 180); };
    const put = (lon, lat, fn) => { const [x, z] = at(lon, lat); const y = this.gy(x, z); const m = this._m(x, z); m.frame(x, y, z, ctx.ga).origin(x, y, z, 1.15); m.win = WIN_NONE; fn(m, y); this.counts.towers++; };
    const GOLD = lin("#d9b55a"), WHITE = lin("#ece8de"), CONC = lin("#d6d0c2");
    if (spec.sig === "sydney") {
      // Sydney Tower (Centrepoint): slender shaft, golden turret, spire
      put(151.2089, -33.8704, (m) => {
        m.win = WIN_HOME; m.box(0, 0, 0, 1.0 * sc, 0.5 * sc, 0.9 * sc, lin("#cdbf9f"), 0, 0.6); m.win = WIN_NONE;
        m.cyl(0, 0.5 * sc, 0, 0.12 * sc, 0.1 * sc, H * 1.05, 8, CONC, false);
        m.cyl(0, H * 1.02, 0, 0.36 * sc, 0.46 * sc, 0.32 * sc, 12, GOLD, true);
        m.cyl(0, H * 1.02 + 0.32 * sc, 0, 0.46 * sc, 0.3 * sc, 0.2 * sc, 12, lin("#c9a447"), true);
        m.cyl(0, H * 1.02 + 0.52 * sc, 0, 0.03 * sc, 0.01, H * 0.22, 4, WHITE, true);
      });
      // Crown Sydney at Barangaroo: tall white sculpted tower
      put(151.2016, -33.8617, (m) => {
        m.win = WIN_OFFICE; for (let i = 0; i < 6; i++) m.cyl(0, (i * H * 0.85) / 6, 0, 0.42 * sc * (1 - i * 0.03), 0.42 * sc * (1 - (i + 1) * 0.03), (H * 0.85) / 6, 8, i % 2 ? lin("#e9ecee") : lin("#d3dde3"), i === 5, i * 0.12, 0.8);
      });
    } else if (spec.sig === "melbourne") {
      // Eureka: dark tower with a gold crown and the red stripe; Australia 108 with its starburst
      put(144.9644, -37.8216, (m) => {
        m.win = WIN_OFFICE; m.box(0, 0, 0, 0.62 * sc, H * 0.82, 0.55 * sc, lin("#3c4652"), 0, 0.8);
        m.win = WIN_NONE; m.box(0, H * 0.82, 0, 0.62 * sc, H * 0.14, 0.55 * sc, GOLD);
        m.box(0.31 * sc, H * 0.35, 0, 0.04 * sc, H * 0.62, 0.12 * sc, lin("#b33a2e"));
        m.box(0, H * 0.96, 0, 0.35 * sc, 0.12 * sc, 0.3 * sc, lin("#8a8f96"));
      });
      put(144.9625, -37.8199, (m) => {
        m.win = WIN_OFFICE; m.box(0, 0, 0, 0.6 * sc, H * 0.7, 0.6 * sc, lin("#6f7f8c"), 0, 0.8);
        m.win = WIN_NONE; m.box(0.08 * sc, H * 0.7, 0, 0.86 * sc, H * 0.05, 0.7 * sc, GOLD);
        m.win = WIN_OFFICE; m.box(0.12 * sc, H * 0.75, 0, 0.6 * sc, H * 0.33, 0.56 * sc, lin("#7d8d99"));
        m.win = WIN_NONE; m.box(0.12 * sc, H * 1.08, 0, 0.3 * sc, 0.15 * sc, 0.3 * sc, lin("#b9b4aa"));
      });
      // Arts Centre spire
      put(144.9686, -37.8213, (m) => {
        m.cyl(0, 0, 0, 0.5 * sc, 0.5 * sc, 0.35 * sc, 8, CONC, true);
        m.cyl(0, 0.35 * sc, 0, 0.42 * sc, 0, H * 0.45, 8, lin("#e8e4dc"), false);
      });
    } else if (spec.sig === "brisbane") {
      // Story Bridge: cantilever truss over the river near Kangaroo Point
      put(153.0355, -27.4637, (m) => {
        const L = 3.2 * sc, S = lin("#5f7d8f"), y0 = 0.43 * sc, yt = 1.0 * sc;
        m.box(0, 0.35 * sc, 0, L, 0.08 * sc, 0.22 * sc, S);
        const tri = (A, Bq, Cq) => { m.poly([A, Bq, Cq], S); m.poly([A, Cq, Bq], S); };
        for (const sx of [-1, 1]) {
          m.box(sx * L * 0.25, 0, 0, 0.12 * sc, 0.95 * sc, 0.26 * sc, S, 0, 0.5);
          for (const zz of [-0.12 * sc, 0.12 * sc]) tri([sx * L * 0.5, y0, zz], [sx * L * 0.25, yt, zz], [0, y0, zz]);
        }
      });
      // Skytower
      put(153.0236, -27.4707, (m) => { m.win = WIN_HOME; m.box(0, 0, 0, 0.5 * sc, H * 0.95, 0.75 * sc, lin("#e9e6de"), 0, 0.8); m.win = WIN_OFFICE; m.box(0.2 * sc, 0, 0, 0.18 * sc, H * 1.0, 0.78 * sc, lin("#7d9fb5")); });
    } else if (spec.sig === "perth") {
      // Elizabeth Quay: the white Spanda arches on the waterfront; Central Park tower
      put(115.8575, -31.9595, (m) => {
        const n = 9, Rr = 0.9 * sc;
        for (let i = 0; i < n; i++) { const a0 = (i / n) * Math.PI, a1 = ((i + 1) / n) * Math.PI, xa = Math.cos(a0) * Rr, ya = Math.sin(a0) * Rr * 1.4, xb = Math.cos(a1) * Rr, yb = Math.sin(a1) * Rr * 1.4; m.box((xa + xb) / 2, Math.min(ya, yb), 0, Math.abs(xb - xa) + 0.06, Math.abs(yb - ya) + 0.08, 0.06, WHITE); }
        m.cyl(0, 0, 1.0 * sc, 0.55 * sc, 0.55 * sc, 0.02, 10, lin("#5d9fa6"), true);
      });
      put(115.8540, -31.9530, (m) => {
        m.win = WIN_OFFICE; m.box(0, 0, 0, 0.7 * sc, H * 0.55, 0.6 * sc, lin("#9fb4c2"), 0, 0.8);
        m.box(0, H * 0.55, 0, 0.55 * sc, H * 0.3, 0.5 * sc, lin("#a9bdc9"));
        m.box(0, H * 0.85, 0, 0.38 * sc, H * 0.15, 0.36 * sc, lin("#b4c6d1"));
        m.win = WIN_NONE; m.box(0, H, 0, 0.04 * sc, H * 0.12, 0.04 * sc, WHITE);
      });
    } else if (spec.sig === "q1") {
      // Q1, Surfers Paradise: slender tower with a tapering crown and a long spire
      put(153.4296, -28.0063, (m) => {
        const Hq = H * 1.1;
        m.win = WIN_OFFICE; m.cyl(0, 0, 0, 0.36 * sc, 0.3 * sc, Hq * 0.86, 8, lin("#9fb8c8"), false, 0.4, 0.75);
        m.win = WIN_NONE; m.cyl(0, Hq * 0.86, 0, 0.3 * sc, 0.12 * sc, Hq * 0.1, 8, lin("#c9d6dd"), true, 0.4, 0.75);
        m.cyl(0, Hq * 0.96, 0, 0.05 * sc, 0.005, Hq * 0.3, 4, WHITE, true);
      });
    }
  }

  _stadium(x, z, ga) {
    const sc = this.sc, site = this._site(x, z, 1.1 * sc, 0.9 * sc, ga, 0.6); if (!site) return;
    const y = site[0], m = this._m(x, z), R = 1.05 * sc, ez = 0.8;
    m.frame(x, y, z, ga).origin(x, y, z, C_K(this.C, "midFade", 0.85)); m.win = WIN_NONE;
    const n = 18, hS = 0.42 * sc, W = lin("#e6e2da"), G = lin("#5f9a4a"), SEAT = lin("#8a8f96");
    m.cyl(0, -0.5, 0, R, R * 1.02, hS + 0.5, n, W, false, 0, ez);
    // seating bowl sloping down to the field
    const P = (r, a, yy) => [Math.cos(a) * r, yy, Math.sin(a) * r * ez];
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
      m.poly([P(R * 1.02, a1, hS), P(R * 1.02, a0, hS), P(R * 0.72, a0, 0.08 * sc), P(R * 0.72, a1, 0.08 * sc)], i % 3 ? SEAT : shade(SEAT, 0.85));
    }
    m.cyl(0, -0.3, 0, R * 0.72, R * 0.72, 0.3 + 0.08 * sc, n, G, true, 0, ez);
    for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2; m.box(Math.cos(a) * R * 1.08, 0, Math.sin(a) * R * ez * 1.08, 0.05, hS * 1.9, 0.05, W); m.box(Math.cos(a) * R * 1.08, hS * 1.9, Math.sin(a) * R * ez * 1.08, 0.16, 0.08, 0.16, lin("#f2efe6")); }
    this.counts.civic++;
  }

  // ------------------------------------------------------------------ ports & industry
  _port(px, pz, ctx) {
    const sc = this.sc, rnd = this.rnd;
    // find the seaward direction from the nearest land point
    let best = null;
    for (let r = 0; r <= 10 && !best; r += 1) for (let a = 0; a < 16; a++) { const x = px + Math.cos((a / 16) * 6.283) * r, z = pz + Math.sin((a / 16) * 6.283) * r; if (this._ok(x, z)) { best = [x, z]; break; } }
    if (!best) return;
    // choose the direction with the nearest sea
    let bestSea = null;
    for (let a = 0; a < 24; a++) { const ang = (a / 24) * 6.283; for (let r = 0.5; r < 9; r += 0.5) { const x = best[0] + Math.cos(ang) * r, z = best[1] + Math.sin(ang) * r; const k = this.T.indexAt(x, z); if (k >= 0 && this.T.G.mask[k] < 120) { if (!bestSea || r < bestSea.r) bestSea = { ang, r }; break; } } }
    if (!bestSea) return;
    const dx = Math.cos(bestSea.ang), dz = Math.sin(bestSea.ang), tx = -dz, tz = dx;
    const rot = Math.atan2(dx, dz); // local +z faces the sea
    // walk toward the sea, stay on land, wharf line
    let qx = best[0], qz = best[1];
    const T = this.T, mk = (x, z) => { const k = T.indexAt(x, z); return k < 0 ? 0 : T.G.mask[k]; };
    const top = this.minLand;
    for (let s = 0; s < 80; s++) { const nx = qx + dx * 0.25, nz = qz + dz * 0.25; if (this.gy(nx + dx * 0.7, nz + dz * 0.7) < top || mk(nx, nz) < 100) break; qx = nx; qz = nz; }
    const wharf = (x, z, hw) => { let lo = 1e9, hi = -1e9; for (const [a, b] of [[0, 0], [-hw, -hw], [hw, -hw], [hw, hw], [-hw, hw]]) { const y = this.gy(x + a, z + b); if (mk(x + a, z + b) < 100 || y < top * 0.85) return null; lo = Math.min(lo, y); hi = Math.max(hi, y); } return [lo, hi]; };
    const ind = this.C.industry ?? 1, nearWater = mk(qx + dx * 1.6, qz + dz * 1.6) < 110;
    for (let i = -3; i <= 3; i++) {
      const x = qx + tx * i * 1.1 * sc - dx * 0.4 * sc, z = qz + tz * i * 1.1 * sc - dz * 0.4 * sc;
      if (this.keep.some((q) => (x - q[0]) ** 2 + (z - q[1]) ** 2 < q[2] * q[2])) continue;
      const site = wharf(x, z, 0.5 * sc); if (!site) continue;
      const y = site[0], m = this._m(x, z);
      m.frame(x, y, z, rot).origin(x, y, z, C_K(this.C, "midFade", 0.85)); m.win = WIN_NONE;
      m.box(0, 0, 0, 1.1 * sc, 0.04, 1.2 * sc, lin("#9a978e"), 0, 0.6);
      if (nearWater && Math.abs(i) <= 2 && rnd() < 0.9 * ind) {
        // gantry crane on the wharf edge, boom over the water
        const G = lin(rnd() < 0.5 ? "#c4442e" : "#3f6f9a"), h = 0.6 * sc;
        for (const [ox, oz] of [[-0.18, 0.2], [0.18, 0.2], [-0.18, -0.1], [0.18, -0.1]]) m.box(ox * sc, 0.04, oz * sc + 0.3 * sc, 0.04 * sc, h, 0.04 * sc, G);
        m.box(0, h, 0.6 * sc, 0.42 * sc, 0.06 * sc, 0.95 * sc, G);
        m.box(0, h + 0.06 * sc, 0.3 * sc, 0.14 * sc, 0.07 * sc, 0.14 * sc, lin("#e6e2da"));
      }
      // container stacks
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        if (rnd() < 0.2) continue;
        const hh = (1 + Math.floor(rnd() * 3)) * 0.07 * sc;
        m.box((c - 1.5) * 0.24 * sc, 0.04, (-0.4 + r * 0.17) * sc, 0.2 * sc, hh, 0.12 * sc, lin(CONTAINER[Math.floor(rnd() * CONTAINER.length)]));
      }
      this.counts.civic++;
    }
    // fuel tanks and sheds behind the wharf
    for (let i = 0; i < 4 * ind; i++) {
      const x = qx - dx * (2 + rnd() * 2.5) * sc + tx * (rnd() - 0.5) * 6 * sc, z = qz - dz * (2 + rnd() * 2.5) * sc + tz * (rnd() - 0.5) * 6 * sc;
      const site = this._site(x, z, 0.6 * sc, 0.6 * sc, rot, 0.6); if (!site || !this._lineClear(x, z, 0.5)) continue;
      const m = this._m(x, z); m.frame(x, site[0], z, rot).origin(x, site[0], z, C_K(this.C, "midFade", 0.85)); m.win = WIN_NONE;
      if (i % 2) for (let t = 0; t < 3; t++) m.cyl((t - 1) * 0.36 * sc, -0.4, 0, 0.16 * sc, 0.16 * sc, 0.4 + 0.22 * sc, 10, lin("#e8e6e0"), true);
      else this._warehouse(m, 0, 0, 1.0 * sc, 0.6 * sc, 0.25 * sc);
      this.counts.civic++;
    }
  }
  _warehouse(m, x, z, w, d, h) {
    const rnd = this.rnd, c = shade(lin(WAREHOUSE[Math.floor(rnd() * WAREHOUSE.length)]), 0.95 + rnd() * 0.08);
    const roof = lin(rnd() < 0.6 ? "#c9ccc8" : "#a9b3b8");
    m.box(x, 0, z, w, h, d, c, 0, 0.5);
    if (rnd() < 0.5) { const n = 3; for (let i = 0; i < n; i++) m.gable(x - w / 2 + (w / n) * (i + 0.5), h, z, w / n, h * 0.35, d, roof, 0, c); }
    else m.box(x, h, z, w * 0.98, 0.03, d * 0.98, roof);
  }

  // ------------------------------------------------------------------ suburban blocks
  _pad(x, z, site, bk, ga, col, k) {
    const m = this._m(x, z), top = site[1] + 0.03;
    m.frame(x, top, z, ga).origin(x, top, z, k); m.win = WIN_NONE;
    if (this.C.blockPads !== false) m.box(0, site[0] - 0.3 - top, 0, bk * 0.86, top - site[0] + 0.3, bk * 0.86, col);
    return top;
  }
  _block(x, z, site, bk, ga, rel, ctx) {
    const C = this.C, rnd = this.rnd, sc = this.sc, hk = ctx.houseK;
    const town = ctx.tier === "town" || ctx.tier === "village";
    const lawn = shade(lin(C.lawnColour || "#a9ad80"), 0.95 + rnd() * 0.08), paving = shade(lin(C.pavingColour || "#c4bba6"), 0.96 + rnd() * 0.06);
    const civ = C.civic ?? 1;
    const r = rnd();
    // special blocks
    let kind = "houses";
    const tSchool = 0.03 * civ, tPark = tSchool + 0.06 * (C.parks ?? 1) * (1 + (ctx.spec.green || 0) * 2);
    const tMall = tPark + (town || rel < 0.15 ? 0 : 0.015 * civ), tChurch = tMall + (town ? 0.008 : 0.02) * civ, tOval = tChurch + (town ? 0.01 : 0.02) * civ;
    if (r < tSchool) kind = "school";
    else if (r < tPark) kind = "park";
    else if (r < tMall) kind = "mall";
    else if (r < tChurch) kind = "church";
    else if (r < tOval) kind = "oval";
    else {
      const nearRail = this._nearLine(x, z, 1.2 * sc);
      const ind = (C.industry ?? 1) * (nearRail ? 0.18 : 0.035) * (town ? 0.4 : 1);
      if (rnd() < ind) kind = "industry";
      else if (!town && rel < 0.45 && rnd() < (C.apartments ?? 0.25) * (1.2 - rel * 2)) kind = "flats";
      else if (!town && rel < 0.55 && rnd() < (C.terraces ?? 0.4) * (ctx.qld ? 0.3 : 1) * (1.6 - rel * 2.6)) kind = "terraces";
      else if (!town && rnd() < 0.05 * civ) kind = "shops";
    }
    const padCol = kind === "houses" || kind === "park" || kind === "school" || kind === "oval" || kind === "church" || kind === "terraces" ? lawn : paving;
    const top = this._pad(x, z, site, bk, ga, kind === "park" || kind === "oval" ? shade(lawn, 0.93) : padCol, kind === "houses" || kind === "terraces" ? hk : C_K(C, "midFade", 0.85) * 0.85);
    const m = this._m(x, z);
    const lot = bk * 0.215, gc = Math.cos(ga), gs = Math.sin(ga);
    const L = (lu, lv) => [x + (lu * gc + lv * gs), z + (-lu * gs + lv * gc)];
    const kRand = () => hk * (0.6 + 0.4 * Math.pow(rnd(), 0.6));
    this.counts.civic += kind !== "houses" && kind !== "terraces" ? 1 : 0;
    switch (kind) {
      case "houses": {
        const fill = (C.lotFill ?? 0.9) * (rel > 0.75 ? 0.7 : 1) * (town ? 0.85 : 1);
        for (const [su, sv] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
          if (rnd() > fill) { if (rnd() < 0.5) this._streetTree(m, ...L(su * lot, sv * lot), top, ctx, 0.9); continue; }
          const [hx, hz] = L(su * lot, sv * lot);
          const faceU = rnd() < 0.5, face = faceU ? (su > 0 ? Math.PI / 2 : -Math.PI / 2) : (sv > 0 ? 0 : Math.PI);
          const w = bk * (0.25 + rnd() * 0.07) * (town ? 1.05 : 1), hh = w * (0.7 + rnd() * 0.25);
          const k = kRand();
          if (ctx.qld && rnd() < (C.queenslanders ?? 0.6)) {
            this.kQld.add(hx, top, hz, ga + face, w, hh * 1.05, w, Math.floor(rnd() * 8), Math.floor(rnd() * 8), k, rnd() < 0.5 ? 1 : 0);
          } else {
            const bits = (rnd() < 0.62 ? 1 : 2) | (rnd() < 0.3 ? 4 : 0) | (rnd() < 0.45 ? 8 : 0);
            this.kHouse.add(hx, top, hz, ga + face, w, hh, w * (0.9 + rnd() * 0.15), Math.floor(rnd() * 8), Math.floor(rnd() * 8), k, bits);
          }
          this.counts.houses++;
          if (rnd() < (C.streetTrees ?? 0.5) * 0.6) this._streetTree(m, ...L(su * lot * 1.85, sv * lot * (rnd() < 0.5 ? 1.85 : 0.2)), top, ctx, 0.7);
        }
        break;
      }
      case "terraces": {
        for (const sv of [-1, 1]) {
          const [hx, hz] = L(0, sv * lot * 1.05);
          this.kTer.add(hx, top, hz, ga + (sv > 0 ? 0 : Math.PI), bk * 0.78, bk * 0.27, bk * 0.3, Math.floor(rnd() * 8), Math.floor(rnd() * 8), kRand(), rnd() < 0.6 ? 1 : 0);
          this.counts.houses++;
        }
        if (rnd() < (C.streetTrees ?? 0.5)) this._streetTree(m, ...L(bk * 0.4, 0), top, ctx, 0.8);
        break;
      }
      case "flats": {
        const n = rnd() < 0.5 ? 1 : 2;
        for (let i = 0; i < n; i++) {
          const [hx, hz] = n === 1 ? [x, z] : L(0, (i ? 1 : -1) * lot * 1.0);
          const w = bk * (n === 1 ? 0.6 : 0.62), d = bk * (n === 1 ? 0.45 : 0.3), h = (0.45 + rnd() * 0.55) * sc;
          m.frame(hx, top, hz, ga).origin(hx, top, hz, C_K(C, "midFade", 0.85) * 0.9);
          const c = shade(lin(rnd() < 0.5 ? SANDSTONE[5 + Math.floor(rnd() * 4)] : RESI[Math.floor(rnd() * RESI.length)]), 0.95 + rnd() * 0.08);
          m.win = WIN_HOME; m.box(0, 0, 0, w, h, d, c, 0, 0.1);
          m.win = WIN_NONE; m.box(0, h, 0, w * 1.02, 0.03, d * 1.02, shade(c, 0.8));
          m.box(w * 0.3, h, 0, w * 0.14, 0.08, d * 0.3, lin("#b9b4aa"));
          this.counts.houses++;
        }
        this._streetTree(m, ...L(-bk * 0.36, bk * 0.36), top, ctx, 0.8);
        break;
      }
      case "shops": {
        m.frame(x, top, z, ga).origin(x, top, z, C_K(C, "midFade", 0.85) * 0.85);
        this._shopRow(m, 0, bk * 0.25, bk * 0.8, 5, 0);
        m.win = WIN_NONE; m.box(0, 0, -bk * 0.15, bk * 0.8, 0.01, bk * 0.4, lin("#7d7a74"));
        break;
      }
      case "school": {
        m.frame(x, top, z, ga).origin(x, top, z, C_K(C, "midFade", 0.85) * 0.85);
        const brick = lin(rnd() < 0.6 ? "#b8664a" : "#d9c39a"), roof = lin(rnd() < 0.5 ? "#8a8f96" : "#b4532d");
        m.win = WIN_HOME; m.box(-bk * 0.2, 0, -bk * 0.25, bk * 0.36, 0.28 * sc, bk * 0.16, brick, 0, 0.1);
        m.box(-bk * 0.31, 0, -bk * 0.05, bk * 0.14, 0.28 * sc, bk * 0.3, brick, 0, 0.1);
        m.win = WIN_NONE; m.gable(-bk * 0.2, 0.28 * sc, -bk * 0.25, bk * 0.38, 0.1 * sc, bk * 0.18, roof);
        m.box(-bk * 0.31, 0.28 * sc, -bk * 0.05, bk * 0.15, 0.03, bk * 0.31, roof);
        m.box(bk * 0.38, 0, -bk * 0.38, 0.02, 0.45 * sc, 0.02, lin("#e6e2da"));
        this._oval(m, bk * 0.17, bk * 0.12, bk * 0.2, 0.75);
        break;
      }
      case "oval": {
        m.frame(x, top, z, ga).origin(x, top, z, C_K(C, "midFade", 0.85) * 0.85);
        this._oval(m, 0, 0, bk * 0.36, 0.78);
        m.win = WIN_NONE; m.box(0, 0, -bk * 0.36, bk * 0.3, 0.12 * sc, 0.1 * sc, lin("#e6e2da"));
        m.gable(0, 0.12 * sc, -bk * 0.36, bk * 0.32, 0.05 * sc, 0.12 * sc, lin("#8a8f96"));
        break;
      }
      case "park": this._park(x, z, [top - 0.03, top - 0.03], bk, ga, ctx, 4, top); break;
      case "church": {
        m.frame(x, top, z, ga).origin(x, top, z, C_K(C, "midFade", 0.85) * 0.85);
        this._church(m, 0, 0, sc * 0.8);
        for (const [su, sv] of [[1, 1], [-1, 1]]) {
          const [hx, hz] = L(su * lot, sv * lot);
          this.kHouse.add(hx, top, hz, ga, bk * 0.27, bk * 0.2, bk * 0.25, Math.floor(rnd() * 8), Math.floor(rnd() * 8), kRand(), 1);
        }
        this._streetTree(m, ...L(lot, -lot), top, ctx, 1);
        break;
      }
      case "mall": {
        m.frame(x, top, z, ga).origin(x, top, z, C_K(C, "midFade", 0.85) * 0.9); m.win = WIN_NONE;
        const c = lin(rnd() < 0.5 ? "#e0d8c6" : "#d6d2ca");
        m.box(0, 0, -bk * 0.12, bk * 0.72, 0.22 * sc, bk * 0.42, c, 0, 0.1);
        m.box(0, 0.22 * sc, -bk * 0.12, bk * 0.5, 0.03, bk * 0.25, lin("#c9ccc8"));
        m.win = WIN_OFFICE; m.box(-bk * 0.1, 0, bk * 0.06, bk * 0.2, 0.28 * sc, bk * 0.1, lin("#9fb8c8"));
        m.win = WIN_NONE; m.box(0, 0, bk * 0.26, bk * 0.78, 0.008, bk * 0.25, lin("#77746e"));
        m.box(bk * 0.33, 0, bk * 0.1, 0.05 * sc, 0.5 * sc, 0.05 * sc, lin("#c4442e"));
        m.box(bk * 0.33, 0.5 * sc, bk * 0.1, 0.06 * sc, 0.12 * sc, 0.22 * sc, lin("#c4442e"));
        break;
      }
      case "industry": {
        m.frame(x, top, z, ga).origin(x, top, z, C_K(C, "midFade", 0.85) * 0.85); m.win = WIN_NONE;
        this._warehouse(m, -bk * 0.12, -bk * 0.15, bk * 0.5, bk * 0.4, (0.16 + rnd() * 0.12) * sc);
        if (rnd() < 0.5) this._warehouse(m, bk * 0.2, bk * 0.22, bk * 0.36, bk * 0.28, (0.12 + rnd() * 0.1) * sc);
        else for (let t = 0; t < 2; t++) m.cyl(bk * (0.15 + t * 0.2), 0, bk * 0.25, 0.1 * sc, 0.1 * sc, 0.3 * sc, 8, lin("#d9d6cf"), true);
        if (rnd() < 0.3) m.cyl(-bk * 0.33, 0, bk * 0.3, 0.05 * sc, 0.035 * sc, 0.8 * sc, 6, lin("#b9775a"), true);
        break;
      }
    }
  }
  _oval(m, x, z, r, ez) {
    m.win = WIN_NONE;
    m.cyl(x, 0, z, r * 1.06, r * 1.06, 0.012, 14, lin("#e8e4da"), true, 0, ez);
    m.cyl(x, 0, z, r, r, 0.02, 14, lin("#6fa457"), true, 0, ez);
    m.box(x, 0.02, z, r * 0.12, 0.004, r * 0.3, lin("#c9b98a"));
  }
  _park(x, z, site, bk, ga, ctx, nTrees, top) {
    const m = this._m(x, z), rnd = this.rnd;
    if (top === undefined) top = this._pad(x, z, site, bk, ga, shade(lin(this.C.lawnColour || "#a9ad80"), 0.9), C_K(this.C, "midFade", 0.85) * 0.85);
    for (let i = 0; i < nTrees; i++) {
      const a = rnd() * 6.283, d = Math.sqrt(rnd()) * bk * 0.33;
      this._streetTree(m, x + Math.cos(a) * d, z + Math.sin(a) * d, top, ctx, 1.1 + rnd() * 0.5);
    }
    if (rnd() < 0.4) { m.frame(x, top, z, ga).origin(x, top, z, C_K(this.C, "detailFade", 0.6)); m.win = WIN_NONE; m.cyl(bk * 0.1, 0, -bk * 0.1, bk * 0.12, bk * 0.12, 0.012, 10, lin("#5d9fa6"), true); }
  }
  _streetTree(m, x, z, y, ctx, s) {
    const C = this.C, rnd = this.rnd;
    if ((C.streetTrees ?? 0.5) <= 0) return;
    const sc = this.sc, size = 0.3 * sc * s * (0.8 + rnd() * 0.4);
    const r = rnd(), sp = ctx.spec;
    const col = r < (sp.jac ?? 0.1) * (C.jacarandas ?? 1) ? lin(rnd() < 0.5 ? "#9b7fd0" : "#8a6bc4") : r < ((sp.jac ?? 0.1) + (sp.flame ?? 0)) * (C.jacarandas ?? 1) ? lin("#d9502e") : lin(TREE_GREEN[Math.floor(rnd() * TREE_GREEN.length)]);
    m.frame(x, y, z, 0).origin(x, y, z, C_K(C, "detailFade", 0.6)); m.win = WIN_NONE;
    m.tree(0, 0, 0, size, shade(col, 0.92 + rnd() * 0.12));
    this.counts.trees++;
  }
  _shopRow(m, x, z, len, n, rot) {
    const rnd = this.rnd, sc = this.sc, HER = ["#e6d4a8", "#d9b38c", "#c98d6a", "#a8644a", "#cfe0c8", "#efe4cc", "#e8c9a0", "#b9c9d6"];
    const wu = len / n;
    for (let i = 0; i < n; i++) {
      const c = lin(HER[Math.floor(rnd() * HER.length)]), h = (0.22 + rnd() * 0.16) * sc, lx = x - len / 2 + wu * (i + 0.5);
      m.win = WIN_HOME; m.box(lx, 0, z, wu * 0.96, h, 0.3 * sc, c, rot, 0.1);
      m.win = WIN_NONE; m.box(lx, h, z + 0.13 * sc, wu * 0.96, 0.06 * sc, 0.04 * sc, shade(c, 1.08), rot);
      m.box(lx, 0.12 * sc, z + 0.2 * sc, wu * 0.96, 0.02 * sc, 0.12 * sc, lin(i % 2 ? "#7a2f2a" : "#e8e4da"), rot);
    }
  }
  _church(m, x, z, s) {
    const st = lin(this.rnd() < 0.5 ? "#d9c39a" : "#b8664a"), roof = lin("#55606b");
    m.win = WIN_HOME; m.box(x, 0, z, 0.32 * s, 0.26 * s, 0.6 * s, st, 0, 0.1);
    m.win = WIN_NONE; m.gable(x, 0.26 * s, z, 0.34 * s, 0.16 * s, 0.62 * s, roof, Math.PI / 2, st);
    m.box(x, 0, z - 0.36 * s, 0.16 * s, 0.6 * s, 0.16 * s, st);
    m.cyl(x, 0.6 * s, z - 0.36 * s, 0.12 * s, 0, 0.42 * s, 4, roof, false, Math.PI / 4);
  }

  // ------------------------------------------------------------------ country towns
  _mainStreet(cx, cz, ga, ctx) {
    const C = this.C, sc = this.sc, rnd = this.rnd;
    if (C.mainStreets === false) return;
    const site = this._site(cx, cz, 1.4 * sc, 0.5 * sc, ga, 0.5);
    if (!site) return;
    const y = site[1] + 0.02, m = this._m(cx, cz), k = C_K(C, "townFade", 0.85);
    m.frame(cx, y, cz, ga).origin(cx, y, cz, k); m.win = WIN_NONE;
    const len = (ctx.tier === "village" ? 1.6 : 2.6) * sc, n = ctx.tier === "village" ? 4 : 7;
    ctx.streetLen = len;
    m.box(0, site[0] - 0.3 - y, 0, len + 0.3 * sc, y - site[0] + 0.3, 0.95 * sc, shade(lin(C.pavingColour || "#c4bba6"), 0.97));
    m.box(0, 0, 0, len + 0.3 * sc, 0.006, 0.22 * sc, lin("#8f8a80"));
    this._shopRow(m, 0, 0.3 * sc, len, n, 0);
    // opposite side faces the street
    m.frame(cx, y, cz, ga + Math.PI).origin(cx, y, cz, k);
    this._shopRow(m, 0.2 * sc, 0.3 * sc, len * 0.85, n - 1, 0);
    // the pub on the corner: two storeys with a wrap-around veranda
    m.frame(cx, y, cz, ga).origin(cx, y, cz, k);
    const px = len / 2 + 0.3 * sc, pc = lin(rnd() < 0.5 ? "#e6d4a8" : "#cfe0c8");
    m.win = WIN_HOME; m.box(px, 0, 0.32 * sc, 0.42 * sc, 0.4 * sc, 0.36 * sc, pc, 0, 0.1);
    m.win = WIN_NONE; m.box(px, 0.19 * sc, 0.32 * sc, 0.5 * sc, 0.025 * sc, 0.46 * sc, lin("#2f5a3a"));
    m.hip(px, 0.4 * sc, 0.32 * sc, 0.44 * sc, 0.14 * sc, 0.38 * sc, lin("#8a9096"), 0, 0.3);
    // church at the end of the street, war memorial / clock tower in the middle
    this._church(m, -len / 2 - 0.4 * sc, -0.45 * sc, sc * 0.75);
    if (ctx.tier !== "village") { m.box(-len * 0.12, 0, -0.42 * sc, 0.12 * sc, 0.55 * sc, 0.12 * sc, lin("#d9c39a")); m.hip(-len * 0.12, 0.55 * sc, -0.42 * sc, 0.15 * sc, 0.12 * sc, 0.15 * sc, lin("#6f9a8a"), 0, 0); }
    // wheatbelt silos and a water tower at the edge of town
    const T = this.T, kk = T.indexAt(cx, cz), W = T.weights;
    const wheat = kk >= 0 && W[kk * 8 + B.farm] + W[kk * 8 + B.scrub] * 0.6 > 0.45 && (T.G.coastKm?.[kk] ?? 99) * 2 > 40;
    if (wheat && (C.silos ?? 1) > 0) this._silos(cx - Math.cos(ga) * (len / 2 + 1.6 * sc) + Math.sin(ga) * 0.8 * sc, cz + Math.sin(ga) * (len / 2 + 1.6 * sc) + Math.cos(ga) * 0.8 * sc, ga, 1);
    const wx = cx + Math.sin(ga) * 1.6 * sc, wz = cz + Math.cos(ga) * 1.6 * sc, ws = this._site(wx, wz, 0.2, 0.2, 0, 0.8);
    if (ws) { const mm = this._m(wx, wz); mm.frame(wx, ws[0], wz, 0).origin(wx, ws[0], wz, k * 0.9); mm.win = WIN_NONE; mm.cyl(0, -0.3, 0, 0.05 * sc, 0.05 * sc, 0.3 + 0.6 * sc, 6, lin("#cfc9bc"), false); mm.cyl(0, 0.6 * sc, 0, 0.2 * sc, 0.2 * sc, 0.22 * sc, 10, lin("#e8e6e0"), true); mm.cyl(0, 0.82 * sc, 0, 0.2 * sc, 0, 0.06 * sc, 10, lin("#b9bec2"), false); }
    this.counts.civic += 3;
  }
  _silos(x, z, rot, k) {
    const sc = this.sc, site = this._site(x, z, 0.6 * sc, 0.3 * sc, rot, 0.8); if (!site) return;
    const m = this._m(x, z), rnd = this.rnd, n = 3 + Math.floor(rnd() * 4), c = lin(rnd() < 0.7 ? "#dcd6c8" : "#c9ccc8");
    m.frame(x, site[0], z, rot).origin(x, site[0], z, C_K(this.C, "townFade", 0.85) * k); m.win = WIN_NONE;
    const h = (0.9 + rnd() * 0.5) * sc, r = 0.13 * sc;
    for (let i = 0; i < n; i++) { m.cyl((i - (n - 1) / 2) * r * 2.05, -0.4, 0, r, r, h + 0.4, 10, c, false); m.cyl((i - (n - 1) / 2) * r * 2.05, h, 0, r, r * 0.25, r * 0.6, 10, shade(c, 0.95), true); }
    m.box(((n - 1) / 2 + 0.9) * r * 2.05, 0, 0, r * 1.6, h * 1.25, r * 1.6, shade(c, 0.9), 0, 0.4);
    m.gable(((n - 1) / 2 + 0.9) * r * 2.05, h * 1.25, 0, r * 1.7, r * 0.5, r * 1.7, lin("#8a8f96"));
    this.counts.civic++;
  }

  // ------------------------------------------------------------------ farm hamlets through the settled country (Vassalia look)
  _hamlets() {
    const C = this.C, sc = this.sc, rnd = this.rnd, T = this.T, G = T.G, W = T.weights, N = T.N;
    let made = 0;
    for (let i = 0; i < C.hamlets * 40 && made < C.hamlets; i++) {
      const k = Math.floor(rnd() * N);
      if (G.mask[k] < 200 || T.lakeType[k]) continue;
      const o = k * 8;
      const p = W[o + B.farm] * 1.0 + W[o + B.bush] * 0.45 + W[o + B.coast] * 0.6 + W[o + B.tropical] * 0.25 + W[o + B.scrub] * 0.25 + W[o + B.desert] * 0.03 + W[o + B.alpine] * 0.15;
      if (rnd() > p) continue;
      const n = 1 + Math.floor(rnd() * (rnd() < 0.3 ? 6 : 3)), a0 = rnd() * 6.28;
      for (let j = 0; j < n; j++) {
        const x = T.X[k] + (rnd() - 0.5) * 2.4 * sc, z = T.Z[k] + (rnd() - 0.5) * 2.4 * sc;
        if (!this._land(x, z)) continue;
        const w = (0.55 + rnd() * 0.35) * sc * 1.15, rot = a0 + (rnd() < 0.5 ? 0 : 1.57);
        const y = Math.min(this.gy(x - w * 0.5, z - w * 0.5), this.gy(x + w * 0.5, z + w * 0.5), this.gy(x - w * 0.5, z + w * 0.5), this.gy(x + w * 0.5, z - w * 0.5)) - 0.02;
        if (j === 1 && rnd() < 0.35) {
          // farm shed
          const m = this._m(x, z); m.frame(x, y, z, rot).origin(x, y, z, 1); m.win = WIN_NONE;
          const c = lin(rnd() < 0.5 ? "#a8443a" : "#c9ccc8");
          m.box(0, 0, 0, w * 1.2, w * 0.45, w * 0.8, c, 0, 0.4); m.gable(0, w * 0.45, 0, w * 1.24, w * 0.25, w * 0.84, lin("#b9bec2"), 0, c);
        } else {
          const bits = (rnd() < 0.7 ? 1 : 2) | (rnd() < 0.35 ? 4 : 0) | (rnd() < 0.5 ? 8 : 0);
          this.kHouse.add(x, y, z, rot, w, w * (0.8 + rnd() * 0.4), w, Math.floor(rnd() * 8), Math.floor(rnd() * 3), 1, bits);
          this.counts.houses++;
        }
      }
      // wheatbelt silos at some hamlets
      if ((C.silos ?? 1) > 0 && W[o + B.farm] > 0.55 && (G.coastKm?.[k] ?? 99) * 2 > 60 && rnd() < 0.06 * (C.silos ?? 1)) this._silos(T.X[k] + 1.6 * sc, T.Z[k], a0, 1.15);
      made++;
    }
  }
}
function C_K(C, key, def) { return C[key] ?? def; }
// --- end cities agent ---

// ---------------- landmarks ----------------
// --- landmarks agent --- the Landmarks class moved to landmarks.js (zoom-scaling hero icons in one BatchedMesh)
export { Landmarks } from "./landmarks.js";
