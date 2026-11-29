// --- water agent ---
// Shipping and boats, all in the shared Movers BatchedMesh (one draw call):
//  - bulk carriers queued at anchor off Port Hedland, Dampier, Newcastle, Gladstone, Hay Point ... swinging slowly
//  - container ships, tankers and bulkers on the coastal shipping lanes, keeping to starboard
//  - ferries (Sydney Harbour, Brisbane CityCats, Rottnest, Kangaroo Island, Magnetic Island, Whitsundays, Bruny,
//    Sorrento-Queenscliff, Fraser, Stradbroke) and the Spirit of Tasmania across Bass Strait
//  - fishing trawlers and yachts loitering off their ports; the Sydney-Hobart fleet strung down the coast 26-31 Dec
//  - paddle steamers and houseboats on the Murray at Echuca, Mannum, Mildura, Swan Hill and Renmark
// Everything grows a little with zoom (like the road traffic) and fades out at continent zoom; the big ships stay
// as specks out to mid zoom.
import * as THREE from "three";
import { toXZ, mulberry } from "./geo.js";
import { meshHeight } from "./waterkit.js";

const TAU = Math.PI * 2;
// a route on the water, resampled at 1 km: x, z, y arrays and length
export class SeaRoute {
  constructor(xz, ys = null) {
    const cum = [0];
    for (let i = 1; i < xz.length; i++) cum.push(cum[i - 1] + Math.hypot(xz[i][0] - xz[i - 1][0], xz[i][1] - xz[i - 1][1]));
    this.L = Math.max(0.01, cum[cum.length - 1]);
    const n = Math.max(2, Math.ceil(this.L) + 1); this.n = n; this.h = this.L / (n - 1);
    this.x = new Float32Array(n); this.z = new Float32Array(n); this.y = new Float32Array(n);
    let k = 0;
    for (let i = 0; i < n; i++) {
      const s = i * this.h;
      while (k < cum.length - 2 && cum[k + 1] < s) k++;
      const t = (s - cum[k]) / ((cum[k + 1] - cum[k]) || 1);
      this.x[i] = xz[k][0] + (xz[k + 1][0] - xz[k][0]) * t; this.z[i] = xz[k][1] + (xz[k + 1][1] - xz[k][1]) * t;
      this.y[i] = ys ? ys[k] + (ys[k + 1] - ys[k]) * t : 0;
    }
  }
  // position + heading at distance s (clamped); writes into o
  at(s, o) {
    const f = Math.min(this.n - 1.001, Math.max(0, s / this.h)), i = f | 0, t = f - i;
    o.x = this.x[i] + (this.x[i + 1] - this.x[i]) * t; o.z = this.z[i] + (this.z[i + 1] - this.z[i]) * t; o.y = this.y[i] + (this.y[i + 1] - this.y[i]) * t;
    const a = Math.max(0, i - 1), b = Math.min(this.n - 1, i + 2);
    o.dx = this.x[b] - this.x[a]; o.dz = this.z[b] - this.z[a]; const l = Math.hypot(o.dx, o.dz) || 1; o.dx /= l; o.dz /= l;
    return o;
  }
}

const LL = (pts) => pts.map(([a, b]) => toXZ(a, b));
// shipping lanes: [name, kinds, ships per 1000 km, waypoints lon/lat]
const LANES = [
  ["East coast north", ["container", "bulk", "tanker"], 7, [[151.34, -33.84], [151.7, -33.3], [152.5, -32.5], [153.2, -31.3], [153.75, -29.8], [153.85, -28.6], [153.7, -27.6], [153.42, -27.05], [153.28, -27.2], [153.18, -27.37]]],
  ["East coast south", ["container", "tanker", "bulk"], 7, [[151.34, -33.84], [151.35, -34.3], [151.0, -35.0], [150.5, -36.2], [150.25, -37.2], [149.8, -37.75], [148.5, -38.4], [147.0, -39.3], [145.8, -39.25], [144.75, -38.55], [144.64, -38.3], [144.78, -38.12], [144.9, -37.88]]],
  ["Newcastle offshore", ["bulk"], 9, [[151.82, -32.93], [152.1, -32.98], [152.9, -33.1], [154.1, -33.2]]],
  ["Port Botany", ["container"], 10, [[151.22, -34.0], [151.3, -34.02], [151.6, -34.05], [152.8, -34.2]]],
  ["Brisbane offshore", ["container", "bulk"], 9, [[153.42, -27.05], [153.6, -26.9], [154.2, -26.7]]],
  ["Gladstone", ["bulk"], 10, [[151.3, -23.82], [151.42, -23.72], [151.65, -23.6], [152.2, -23.2], [153.3, -22.6], [154.2, -22.3]]],
  ["Hay Point", ["bulk"], 10, [[149.32, -21.28], [149.6, -21.1], [150.5, -20.6], [151.6, -20.1]]],
  ["Inner Route", ["container", "bulk", "tanker"], 5, [[146.9, -19.1], [146.5, -18.4], [146.25, -17.4], [145.95, -16.6], [145.6, -15.6], [145.3, -14.8], [144.6, -14.1], [143.8, -13.3], [143.6, -12.5], [143.3, -11.6], [142.6, -10.6], [142.2, -10.35], [141.4, -10.2], [140.5, -10.0]]],
  ["Port Hedland channel", ["bulk"], 14, [[118.58, -20.28], [118.5, -20.05], [118.3, -19.7], [117.6, -18.7], [116.3, -16.5], [115.3, -14.6]]],
  ["Dampier", ["bulk", "tanker"], 12, [[116.75, -20.6], [116.6, -20.3], [116.2, -19.6], [115.4, -17.8], [114.6, -16.0]]],
  ["Fremantle north", ["container", "bulk"], 6, [[115.72, -32.05], [115.55, -32.0], [114.9, -31.5], [113.9, -30.0], [113.2, -28.0], [112.8, -25.5]]],
  ["Fremantle - Adelaide - Melbourne", ["container", "bulk", "tanker"], 4, [[115.72, -32.05], [115.5, -32.4], [115.0, -33.5], [114.8, -34.6], [116.5, -35.4], [118.5, -35.35], [121.0, -34.3], [124.0, -34.3], [128.0, -33.4], [131.5, -32.6], [134.5, -35.3], [136.2, -35.9], [137.6, -35.55], [138.25, -35.2], [138.45, -34.82], [138.25, -35.2], [137.6, -35.65], [137.2, -36.2], [139.5, -37.5], [141.5, -38.6], [143.6, -39.1], [144.4, -38.7], [144.64, -38.3], [144.8, -38.1], [144.9, -37.88]]],
  ["Darwin", ["container", "tanker"], 10, [[130.83, -12.47], [130.65, -12.25], [130.3, -11.9], [129.5, -11.25], [128.5, -10.8]]],
  ["Bass Strait oil", ["tanker"], 6, [[147.4, -38.4], [147.8, -38.6], [148.4, -38.5]]],
];
// anchorages (ships waiting to load): [name, lon, lat, count, spacing km]
const ANCHOR = [
  ["Port Hedland", 118.33, -19.92, 26, 3.4], ["Dampier", 116.55, -20.32, 12, 3], ["Cape Lambert", 117.22, -20.45, 7, 3], ["Newcastle", 152.0, -32.99, 22, 3.2],
  ["Gladstone", 151.55, -23.66, 12, 3], ["Hay Point", 149.48, -21.12, 16, 3], ["Abbot Point", 148.2, -19.72, 6, 3], ["Port Kembla", 150.98, -34.5, 5, 3],
  ["Fremantle (Gage Roads)", 115.6, -32.02, 6, 2.6], ["Port Botany", 151.35, -34.05, 5, 3], ["Moreton Bay", 153.33, -27.15, 6, 3], ["Geraldton", 114.5, -28.75, 4, 3], ["Darwin", 130.65, -12.3, 4, 3],
  ["Port Phillip", 144.85, -38.0, 5, 3], ["Port Adelaide", 138.35, -34.75, 4, 3], ["Esperance", 121.95, -33.9, 3, 3], ["Port Lincoln", 135.98, -34.75, 3, 3],
];
// ferries: [name, kind, count, waypoints, "harbour" = runs on the estuary decals over the grid]
const FERRIES = [
  ["Manly ferry", "ferry", 3, [[151.211, -33.858], [151.235, -33.856], [151.255, -33.846], [151.268, -33.825], [151.283, -33.802]], true],
  ["Parramatta RiverCat", "cat", 3, [[151.211, -33.858], [151.19, -33.851], [151.15, -33.845], [151.1, -33.84], [151.03, -33.83]], true],
  ["Harbour ferries", "ferry", 3, [[151.17, -33.848], [151.2, -33.853], [151.215, -33.857], [151.235, -33.856], [151.255, -33.847], [151.272, -33.838]], true],
  ["MONA ferry", "cat", 1, [[147.335, -42.885], [147.32, -42.86], [147.29, -42.82], [147.26, -42.795]], true],
  ["Perth ferry", "cat", 2, [[115.86, -31.96], [115.84, -31.98], [115.81, -32.0], [115.77, -32.03], [115.75, -32.044]], true],
  ["Spirit of Tasmania", "carferry", 2, [[144.4, -38.12], [144.55, -38.2], [144.63, -38.3], [144.72, -38.45], [145.3, -39.5], [145.95, -40.55], [146.37, -41.15]], false],
  ["Rottnest ferry", "cat", 2, [[115.73, -32.05], [115.62, -32.03], [115.55, -32.0]], false],
  ["Sealink (Kangaroo Island)", "ferry", 1, [[138.1, -35.6], [138.02, -35.66], [137.94, -35.72]], false],
  ["Magnetic Island ferry", "cat", 1, [[146.82, -19.255], [146.83, -19.21], [146.85, -19.165]], false],
  ["Whitsundays ferries", "cat", 3, [[148.72, -20.26], [148.81, -20.25], [148.88, -20.3], [148.95, -20.345]], false],
  ["Whitehaven cruise", "cat", 2, [[148.72, -20.26], [148.86, -20.2], [148.98, -20.23], [149.05, -20.28]], false],
  ["Bruny Island ferry", "ferry", 1, [[147.25, -43.12], [147.27, -43.135], [147.28, -43.15]], false],
  ["Sorrento-Queenscliff", "ferry", 1, [[144.75, -38.34], [144.7, -38.3], [144.66, -38.27]], false],
  ["Stradbroke ferry", "ferry", 1, [[153.29, -27.52], [153.35, -27.51], [153.4, -27.5]], false],
  ["Fraser Island barge", "ferry", 1, [[152.92, -25.42], [152.98, -25.4], [153.03, -25.39]], false],
  ["Cockatoo Island", "ferry", 1, [[151.17, -33.848], [151.12, -33.843], [151.06, -33.836]], true],
];
// small craft clusters: [name, kind, count, lon, lat, radius km]
const CRAFT = [
  ["Eden", "trawler", 4, 150.05, -37.1, 14], ["Lakes Entrance", "trawler", 4, 148.05, -38.0, 14], ["Port Lincoln", "trawler", 6, 136.1, -34.9, 16], ["Mooloolaba", "trawler", 3, 153.25, -26.65, 12],
  ["Darwin", "trawler", 3, 130.6, -12.2, 16], ["Karumba", "trawler", 5, 140.6, -17.3, 20], ["Exmouth Gulf", "trawler", 4, 114.3, -22.1, 16], ["Geraldton", "trawler", 4, 114.4, -28.85, 14],
  ["Fremantle", "trawler", 3, 115.55, -32.1, 12], ["Ulladulla", "trawler", 2, 150.55, -35.38, 10], ["Coffs Harbour", "trawler", 2, 153.25, -30.3, 10], ["Cairns", "trawler", 3, 145.9, -16.8, 12],
  ["Bowen", "trawler", 2, 148.3, -19.95, 10], ["Hobart", "trawler", 2, 147.5, -43.2, 12], ["Stanley", "trawler", 2, 145.35, -40.7, 10], ["Portland", "trawler", 2, 141.75, -38.45, 10],
  ["Port Stephens", "trawler", 2, 152.25, -32.72, 10], ["Gulf of Carpentaria", "trawler", 4, 139.5, -16.0, 40], ["Shark Bay", "trawler", 3, 113.6, -25.6, 16],
  ["Sydney offshore", "yacht", 12, 151.38, -33.86, 10], ["Sydney Harbour", "yacht", 8, 151.25, -33.85, 2], ["Pittwater", "yacht", 8, 151.3, -33.58, 4],
  ["Whitsundays", "yacht", 32, 148.92, -20.22, 18], ["Moreton Bay", "yacht", 10, 153.27, -27.35, 10], ["Port Phillip", "yacht", 14, 144.92, -38.02, 12],
  ["Derwent", "yacht", 6, 147.38, -42.95, 3], ["Gold Coast", "yacht", 6, 153.47, -27.95, 8], ["Fremantle / Rottnest", "yacht", 10, 115.62, -32.03, 10],
  ["Gulf St Vincent", "yacht", 6, 138.42, -34.98, 8], ["Port Stephens", "yacht", 6, 152.12, -32.72, 6], ["Jervis Bay", "yacht", 5, 150.76, -35.08, 6], ["Airlie Beach", "yacht", 8, 148.74, -20.24, 6],
  ["Hamilton Island", "yacht", 6, 148.98, -20.36, 5], ["Cairns", "yacht", 4, 145.8, -16.85, 6], ["Sydney tugs", "tug", 2, 151.24, -34.0, 4], ["Newcastle tugs", "tug", 2, 151.82, -32.92, 3],
];
const HOBART_RACE = [[151.3, -33.84], [151.42, -34.1], [151.1, -35.0], [150.6, -36.1], [150.35, -37.2], [149.95, -38.0], [149.0, -39.2], [148.65, -40.3], [148.5, -41.3], [148.35, -42.3], [148.1, -43.0], [147.85, -43.25], [147.6, -43.15], [147.45, -42.98], [147.36, -42.89]];
const RIVERBOATS = [
  ["Echuca", 144.75, -36.12, 14, 3, 3], ["Mannum", 139.31, -34.91, 16, 2, 5], ["Mildura", 142.16, -34.18, 12, 1, 3], ["Swan Hill", 143.56, -35.34, 8, 1, 1],
  ["Renmark", 140.75, -34.17, 14, 1, 5], ["Waikerie", 139.98, -34.18, 10, 0, 3], ["Goolwa", 138.95, -35.45, 10, 1, 2], ["Murray Bridge", 139.27, -35.12, 10, 1, 2],
];

export class Ships {
  constructor(terrain, coast, rivers, movers) {
    this.T = terrain; this.coast = coast; this.rivers = rivers; this.M = movers;
    this.V = []; this.o = {}; this.key = "";
  }
  _seaRoute(pts, minKm = 2) {
    // snap every waypoint offshore, resample, and push stray samples back out to sea
    const C = this.coast, xz = LL(pts).map(([x, z]) => C.toSea(x, z, minKm));
    const fine = [];
    for (let i = 0; i < xz.length - 1; i++) {
      const [ax, az] = xz[i], [bx, bz] = xz[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 3));
      for (let s = 0; s < n; s++) fine.push([ax + ((bx - ax) * s) / n, az + ((bz - az) * s) / n]);
    }
    fine.push(xz[xz.length - 1]);
    const out = fine.map(([x, z]) => (C.seaKm(x, z) < minKm * 0.5 ? C.toSea(x, z, minKm * 0.7) : [x, z]));
    // light smoothing so snapped points do not zig-zag
    for (let pass = 0; pass < 2; pass++) for (let i = 1; i < out.length - 1; i++) {
      const q = [(out[i - 1][0] + out[i][0] * 2 + out[i + 1][0]) / 4, (out[i - 1][1] + out[i][1] * 2 + out[i + 1][1]) / 4];
      if (C.seaKm(q[0], q[1]) > minKm * 0.4) out[i] = q;
    }
    return new SeaRoute(out);
  }
  _harbourRoute(pts) {
    const T = this.T, xz = LL(pts), ys = xz.map(([x, z]) => (this.coast.seaKm(x, z) > 0.4 ? 0 : Math.max(0.03, meshHeight(T, x, z)) + 0.16));
    // densify heights along the route
    const fine = [], fy = [];
    for (let i = 0; i < xz.length - 1; i++) {
      const [ax, az] = xz[i], [bx, bz] = xz[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 0.6));
      for (let s = 0; s < n; s++) { const x = ax + ((bx - ax) * s) / n, z = az + ((bz - az) * s) / n; fine.push([x, z]); fy.push(this.coast.seaKm(x, z) > 0.4 ? 0.0 : Math.max(0.03, meshHeight(T, x, z)) + 0.18); }
    }
    fine.push(xz[xz.length - 1]); fy.push(ys[ys.length - 1]);
    return new SeaRoute(fine, fy);
  }

  build(S) {
    const P = S.water || {}, rnd = mulberry(2468), M = this.M, V = (this.V = []);
    const k = P.ships ?? 1, kb = P.boats ?? 1;
    const add = (type, col, o) => { const id = M.add(type, col); if (id >= 0) V.push(Object.assign({ id, type }, o)); };
    // lanes
    for (const [name, kinds, per1000, pts] of LANES) {
      const r = this._seaRoute(pts, 3);
      const n = Math.round((r.L / 1000) * per1000 * k + (k > 0 ? 0.5 : 0));
      for (let i = 0; i < n; i++) {
        const type = kinds[Math.floor(rnd() * kinds.length)];
        add(type, null, { mode: "lane", r, S: ((i + rnd() * 0.7) / n) * 2 * r.L, v: 0.16 * (0.85 + rnd() * 0.3), lane: 2.2, big: true });
      }
    }
    // anchorages
    for (const [name, lon, lat, count, sp] of ANCHOR) {
      const n = Math.round(count * k); if (!n) continue;
      const [cx, cz] = toXZ(lon, lat), side = Math.ceil(Math.sqrt(n));
      for (let i = 0; i < n; i++) {
        const gx = (i % side) - side / 2, gz = Math.floor(i / side) - side / 2;
        const [x, z] = this.coast.toSea(cx + gx * sp + (rnd() - 0.5) * sp * 0.6, cz + gz * sp + (rnd() - 0.5) * sp * 0.6, 3);
        add(rnd() < 0.85 ? "bulkA" : "tankerA", null, { mode: "anchor", x, z, yaw: 2.2 + (rnd() - 0.5) * 0.5, ph: rnd() * TAU, big: true });
      }
    }
    // ferries
    if (P.ferries !== false) for (const [name, type, count, pts, harbour] of FERRIES) {
      if (harbour && P.estuaries === false) continue;
      const r = harbour ? this._harbourRoute(pts) : this._seaRoute(pts, 0.8);
      for (let i = 0; i < count; i++) add(type, null, { mode: "lane", r, S: ((i + rnd() * 0.5) / count) * 2 * r.L, v: (type === "carferry" ? 0.12 : 0.06) * (0.9 + rnd() * 0.2), lane: type === "carferry" ? 1.5 : 0.12, big: type === "carferry", dock: true });
    }
    // trawlers, yachts, tugs
    for (const [name, type, count, lon, lat, rad] of CRAFT) {
      const n = Math.round(count * kb); if (!n) continue;
      const [cx, cz] = this.coast.toSea(...toXZ(lon, lat), Math.min(rad, 4));
      for (let i = 0; i < n; i++) {
        const a = rnd() * TAU, d = Math.sqrt(rnd()) * rad;
        let [x, z] = [cx + Math.cos(a) * d, cz + Math.sin(a) * d];
        if (this.coast.seaKm(x, z) < 0.6) [x, z] = this.coast.toSea(x, z, 1);
        const harbour = this.coast.seaKm(x, z) < 0.3;
        add(type, type === "yacht" && rnd() < 0.2 ? "#d8e4f0" : null, { mode: "wander", x, z, R: 0.6 + rnd() * (type === "trawler" ? 3 : 1.6), w: (type === "trawler" ? 0.015 : 0.03) * (rnd() < 0.5 ? -1 : 1) * (0.7 + rnd() * 0.6), ph: rnd() * TAU, y: harbour ? Math.max(0.03, meshHeight(this.T, x, z)) + 0.18 : 0 });
      }
    }
    // Sydney - Hobart fleet
    if (P.sydneyHobart !== false) {
      const r = this._seaRoute(HOBART_RACE, 3);
      this.race = r;
      for (let i = 0; i < Math.round(60 * kb); i++) add("yacht", rnd() < 0.25 ? "#e8eef6" : null, { mode: "race", r, f: 0.55 + rnd() * 0.45 + (i < 6 ? 0.25 : 0), lane: (rnd() - 0.5) * 6, ph: rnd() * TAU });
    }
    // river boats on the Murray
    if (P.paddleSteamers !== false && P.rivers !== false) for (const [name, lon, lat, half, steamers, houseboats] of RIVERBOATS) {
      const st = this.rivers.stretch("Murray", lon, lat, half); if (!st) continue;
      const r = new SeaRoute(st.x.map((x, i) => [x, st.z[i]]), st.y.map((y) => y + 0.005));
      for (let i = 0; i < steamers; i++) add("steamer", null, { mode: "lane", r, S: rnd() * 2 * r.L, v: 0.022 * (0.8 + rnd() * 0.4), lane: 0.12, river: true, dock: true });
      for (let i = 0; i < Math.round(houseboats * kb); i++) add("houseboat", ["#ffffff", "#e8f0f4", "#f4ece0"][i % 3], { mode: "lane", r, S: rnd() * 2 * r.L, v: 0.012 * (0.7 + rnd() * 0.6), lane: -0.18, river: true, dock: true });
    }
    // CityCats on the Brisbane River
    if (P.ferries !== false && P.rivers !== false) {
      const st = this.rivers.stretch("Brisbane", 153.03, -27.47, 13);
      if (st) { const r = new SeaRoute(st.x.map((x, i) => [x, st.z[i]]), st.y.map((y) => y + 0.005)); for (let i = 0; i < 4; i++) add("cat", null, { mode: "lane", r, S: (i / 4) * 2 * r.L, v: 0.05, lane: 0.12, river: true, dock: true }); }
    }
    this.counts = { vessels: V.length };
  }

  update(dt, camPos, dist, S, time) {
    const P = S.water || {}, M = this.M, o = this.o;
    const ratio = THREE.MathUtils.clamp(dist / (P.vesselZoomRefKm || 70), 1, 80);
    const zs = (P.vesselScale ?? 1) * Math.pow(ratio, P.vesselZoomScale ?? 0.62);
    const fadeBig = 1 - THREE.MathUtils.smoothstep(dist, (P.shipFadeKm || 2800) * 0.65, P.shipFadeKm || 2800);
    const fadeSmall = 1 - THREE.MathUtils.smoothstep(dist, (P.boatFadeKm || 650) * 0.6, P.boatFadeKm || 650);
    const spd = (P.vesselSpeed ?? 1) * Math.pow(ratio, 0.45) * dt * 2;
    const cx = camPos.x, cz = camPos.z, cullR = Math.max(250, dist * 2.6);
    const month = S.lighting.month, raceP = this._raceProgress(month, P);
    for (const v of this.V) {
      const big = v.big, fade = big ? fadeBig : fadeSmall;
      if (fade <= 0.001) { M.hide(v.id); continue; }
      let x, y = 0, z, yaw, pitch = 0, roll = 0, s = zs * fade * (v.river ? 0.8 : 1);
      if (v.mode === "lane") {
        v.S = (v.S + v.v * spd) % (2 * v.r.L);
        const fwd = v.S < v.r.L, p = fwd ? v.S : 2 * v.r.L - v.S;
        v.r.at(p, o);
        const dx = fwd ? o.dx : -o.dx, dz = fwd ? o.dz : -o.dz;
        x = o.x + -dz * v.lane * (v.river ? 1 : Math.min(3, s * 0.8 + 0.6)); z = o.z + dx * v.lane * (v.river ? 1 : Math.min(3, s * 0.8 + 0.6)); y = o.y;
        yaw = Math.atan2(dx, dz);
        // berth at the ends: ferries and river boats turn and shrink into the wharf
        const endK = v.dock ? 0.6 + s * 0.4 : 3 + s * 2, ef = Math.min(1, Math.min(p, v.r.L - p) / endK);
        s *= ef * ef * (3 - 2 * ef);
        roll = Math.sin(time * 0.9 + v.S) * 0.02;
      } else if (v.mode === "anchor") {
        x = v.x; z = v.z; yaw = v.yaw + Math.sin(time * 0.05 + v.ph) * 0.35; roll = Math.sin(time * 0.6 + v.ph) * 0.015;
      } else if (v.mode === "wander") {
        const a = v.ph + time * v.w * (P.vesselSpeed ?? 1) * 3;
        x = v.x + Math.cos(a) * v.R * (1 + 0.3 * Math.sin(a * 2.0)); z = v.z + Math.sin(a) * v.R; y = v.y;
        const dx = -Math.sin(a) * Math.sign(v.w), dz = Math.cos(a) * Math.sign(v.w); yaw = Math.atan2(dx, dz);
        roll = Math.sin(time * 1.3 + v.ph) * (v.type === "yacht" ? 0.08 : 0.04) + (v.type === "yacht" ? 0.12 * Math.sign(v.w) : 0);
        s *= v.type === "yacht" ? 1.15 : 1;
      } else if (v.mode === "race") {
        if (raceP < 0) { M.hide(v.id); continue; }
        const p = Math.min(v.r.L - 0.5, raceP * v.f * v.r.L * 1.0 + 0.5);
        v.r.at(p, o);
        x = o.x + -o.dz * v.lane; z = o.z + o.dx * v.lane; yaw = Math.atan2(o.dx, o.dz) + Math.sin(time * 0.3 + v.ph) * 0.1; roll = 0.18 + Math.sin(time * 1.1 + v.ph) * 0.05;
        s *= 1.2;
        if (p >= v.r.L - 1) s *= 0.6;
      }
      if (Math.abs(x - cx) > cullR || Math.abs(z - cz) > cullR || s < 1e-3) { M.hide(v.id); continue; }
      M.pose(v.id, x, y, z, yaw, s, pitch, roll);
    }
  }
  // 0..1 through the Sydney-Hobart (Boxing Day start, line honours ~1.5 days, the fleet in by ~31 Dec); -1 when not on
  _raceProgress(month, P) {
    if (P.sydneyHobart === false) return -1;
    if (P.sydneyHobartPreview) return 0.45;
    const day = (month - 12) * 31 + 1;        // 12.0 = 1 Dec
    if (month < 12 || day < 26) return -1;
    return Math.min(1, (day - 26) / 4.5);
  }
}
