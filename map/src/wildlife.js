// --- water agent ---
// Wildlife. Moving (shared Movers BatchedMesh): humpback whales migrating up and down the east and west coasts
// (June - November: north until August, south after) with spouts and the odd breach; dolphin pods leaping off
// the beaches; green turtles over the reef; little penguins waddling up the beach at Phillip Island at dusk.
// Static (StaticKit, bobbing where they float): kangaroo mobs on the eastern and southern grasslands (the outback
// layer already has the red roos of the desert), emus, koalas in the manna gums, saltwater crocodiles on Top End
// river banks, pelicans on the Coorong / lakes / river mouths and brolgas on the tropical floodplains.
import * as THREE from "three";
import { toXZ, toLonLat, mulberry } from "./geo.js";
import { B } from "./terrain.js";
import { meshHeight } from "./waterkit.js";
import { SeaRoute } from "./ships.js";
import { rooMobGeo, emuGeo, koalaTreeGeo, crocGeo, pelicansGeo, brolgasGeo } from "./watermodels.js";

const TAU = Math.PI * 2;
// migration corridors (south -> north), a little offshore
const WHALE_PATHS = [
  ["East coast", 26, [[150.2, -37.6], [150.5, -36.5], [150.8, -35.4], [151.45, -34.2], [151.6, -33.6], [152.3, -32.6], [153.0, -31.6], [153.4, -30.5], [153.75, -29.2], [153.85, -28.4], [153.7, -27.3], [153.45, -26.4], [153.3, -25.6], [153.05, -25.05], [152.8, -24.6], [152.1, -23.8], [151.5, -22.8], [150.6, -21.6], [149.7, -20.6], [149.2, -20.05]]],
  ["Hervey Bay", 8, [[153.3, -25.6], [153.05, -25.1], [152.95, -24.95], [152.85, -25.05]]],
  ["West coast", 18, [[117.9, -35.3], [116.0, -35.15], [114.95, -34.5], [114.7, -33.5], [115.2, -32.4], [115.0, -31.5], [114.5, -30.0], [113.9, -28.5], [113.2, -26.5], [113.4, -24.5], [113.5, -22.5], [114.2, -21.5], [115.5, -20.6], [117.0, -19.9], [119.0, -19.2], [121.0, -17.6], [122.4, -16.5], [123.6, -15.6], [124.3, -15.3]]],
  ["Bass Strait / Tasmania", 4, [[148.5, -42.9], [148.4, -42.0], [148.4, -41.0], [149.0, -39.6], [149.95, -38.2]]],
];
const DOLPHINS = [[153.63, -28.63], [152.15, -32.68], [150.76, -35.08], [113.72, -25.79], [115.63, -33.31], [144.85, -38.2], [153.35, -27.25], [138.48, -34.85], [151.28, -33.83], [153.2, -26.62], [145.5, -16.4], [147.35, -42.95], [130.75, -12.35], [114.1, -21.9], [153.1, -30.0], [150.25, -36.4], [152.5, -32.25]];
const TURTLES = [[151.91, -23.44], [152.39, -23.9], [144.03, -11.59], [113.8, -22.6], [145.97, -16.75], [145.6, -16.4], [149.0, -20.2], [146.5, -18.5], [152.71, -24.11], [114.1, -21.8], [113.75, -23.1], [147.7, -18.8], [143.3, -12.5]];
const PENGUINS = [["Summerland Beach (Phillip Island)", 145.15, -38.51, 18], ["St Kilda breakwater", 144.965, -37.866, 6], ["Bicheno", 148.3, -41.87, 6], ["Granite Island", 138.63, -35.565, 4], ["Penguin Island", 115.69, -32.305, 5], ["Montague Island", 150.23, -36.25, 6]];
const PELICANS = [[139.35, -35.82], [139.55, -36.02], [139.18, -35.5], [139.0, -35.42], [138.95, -35.55], [142.4, -32.35], [147.6, -37.9], [151.6, -33.05], [151.5, -33.3], [152.95, -25.35], [153.42, -27.94], [153.35, -29.43], [115.72, -32.6], [136.5, -31.1], [141.9, -34.1], [146.3, -19.4], [137.0, -28.8], [143.2, -34.7], [144.9, -37.85], [152.5, -32.4]];

export class Wildlife {
  constructor(terrain, coast, rivers, movers) {
    this.T = terrain; this.coast = coast; this.rivers = rivers; this.M = movers; this.A = []; this.o = {};
  }
  _route(pts, minKm) {
    const C = this.coast, xz = pts.map(([a, b]) => C.toSea(...toXZ(a, b), minKm));
    return new SeaRoute(xz);
  }
  build(S) {
    const W = S.wildlife || {}, M = this.M, A = (this.A = []), rnd = mulberry(1357);
    if (W.enabled === false) return;
    const add = (type, col, o) => { const id = M.add(type, col); if (id >= 0) A.push(Object.assign({ id, type }, o)); return id; };
    // whales: each has its own spout and splash instance
    const kw = W.whales ?? 1;
    for (const [name, n0, pts] of WHALE_PATHS) {
      const r = this._route(pts, 6), n = Math.round(n0 * kw);
      for (let i = 0; i < n; i++) {
        const calf = rnd() < 0.25;
        const o = { mode: "whale", r, th: rnd(), f: rnd(), off: (rnd() - 0.5) * 18, v: 0.0045 * (0.8 + rnd() * 0.4), ph: rnd() * 100, size: calf ? 0.55 : 0.9 + rnd() * 0.25, breachEvery: 28 + rnd() * 40 };
        o.spout = M.add("spout", null); o.splash = M.add("splash", null);
        add("whale", null, o);
        if (calf || rnd() < 0.3) add("whale", null, Object.assign({}, o, { size: o.size * (calf ? 1.6 : 0.55), off: o.off + 0.9, ph: o.ph + 0.7, spout: M.add("spout", null), splash: -1, breachEvery: 1e9 }));
      }
    }
    // dolphin pods
    const kd = W.dolphins ?? 1;
    for (const [lon, lat] of DOLPHINS) {
      if (rnd() > kd) continue;
      const [cx, cz] = this.coast.toSea(...toXZ(lon, lat), 1.5);
      const pod = 4 + Math.floor(rnd() * 5), ph = rnd() * TAU, w = (0.02 + rnd() * 0.02) * (rnd() < 0.5 ? -1 : 1), R = 1.5 + rnd() * 2;
      for (let i = 0; i < pod; i++) add("dolphin", null, { mode: "dolphin", x: cx, z: cz, R, w, ph, dx: (rnd() - 0.5) * 0.5, dz: (rnd() - 0.5) * 0.5, lp: rnd() * TAU });
    }
    // turtles over the reef
    const kt = W.turtles ?? 1;
    for (const [lon, lat] of TURTLES) for (let i = 0; i < Math.round(5 * kt); i++) {
      const [x, z] = this.coast.toSea(toXZ(lon, lat)[0] + (rnd() - 0.5) * 10, toXZ(lon, lat)[1] + (rnd() - 0.5) * 10, 0.6);
      add("turtle", null, { mode: "turtle", x, z, R: 0.3 + rnd() * 0.8, w: 0.01 + rnd() * 0.01, ph: rnd() * TAU });
    }
    // penguins: a line of little groups from the surf up the beach
    const kp = W.penguins ?? 1;
    for (const [name, lon, lat, n] of PENGUINS) {
      const s = this.coast.snap(...toXZ(lon, lat), 0.15, 8); if (!s) continue;
      for (let i = 0; i < Math.round(n * kp); i++) add("penguin", null, { mode: "penguin", x: s.x + (rnd() - 0.5) * 1.6, z: s.z + (rnd() - 0.5) * 1.6, nx: s.nx, nz: s.nz, d: rnd(), ph: rnd() * TAU });
    }
    this.counts = { whales: A.filter((a) => a.type === "whale").length, dolphins: A.filter((a) => a.type === "dolphin").length, turtles: A.filter((a) => a.type === "turtle").length, penguins: A.filter((a) => a.type === "penguin").length };
  }

  // static fauna into the kit
  props(kit, S) {
    const W = S.wildlife || {}, T = this.T, G = T.G, rnd = mulberry(97531), out = {};
    if (W.enabled === false) return out;
    const sc = W.scale ?? 1, fade = W.fadeKm || 420, growth = W.growth ?? 0.5;
    const wt = (k, b) => T.weights[k * 8 + b];
    const roos = [0, 1, 2, 3].map((i) => rooMobGeo(40 + i, i % 2 === 0)), emus = [0, 1].map((i) => emuGeo(50 + i)), koalas = [0, 1, 2].map((i) => koalaTreeGeo(55 + i));
    const crocs = [0, 1].map((i) => crocGeo(60 + i)), pel = [0, 1].map((i) => pelicansGeo(65 + i)), brol = [0, 1].map((i) => brolgasGeo(68 + i));
    const place = (geo, x, z, s, f = fade, g = growth, bob = 0, y = null) => {
      const yy = y !== null ? y : meshHeight(T, x, z); if (yy < 0.04 && y === null) return false;
      kit.add({ geo, x, y: yy - 0.01, z, rot: rnd() * TAU, s: s * sc, ref: 120, max: 1 + g * 2, fade: f, bob });
      return true;
    };
    // kangaroo mobs + emus on the east / south grasslands and farm country (outback.js has the desert roos)
    let nR = 0, nE = 0, nK = 0;
    const kr = W.kangaroos ?? 1, ke = W.emus ?? 1, kk = W.koalas ?? 1;
    const tries = Math.round(26000 * Math.max(kr, ke, kk));
    for (let t = 0; t < tries; t++) {
      const k = Math.floor(rnd() * T.N); if (G.mask[k] < 230 || T.lakeType[k]) continue;
      const lon = T.lon[k], lat = T.lat[k];
      const east = lon > 138 || (lon < 120 && lat < -30);
      const farm = wt(k, B.farm), scrub = wt(k, B.scrub), bush = wt(k, B.bush), urban = wt(k, B.urban);
      if (urban > 0.1) continue;
      const x = T.X[k] + (rnd() - 0.5) * 6, z = T.Z[k] + (rnd() - 0.5) * 6;
      const u = rnd();
      if (east && (farm + scrub * 0.8) > 0.45 && u < 0.05 * kr && nR < 2600 * kr) { if (place(roos[Math.floor(rnd() * 4)], x, z, 1.2 + rnd() * 0.5)) nR++; }
      else if ((farm + scrub) > 0.5 && u > 0.97 - 0.012 * ke && nE < 900 * ke) { if (place(emus[Math.floor(rnd() * 2)], x, z, 1.3)) nE++; }
      else if (bush > 0.55 && lon > 144 && lat < -25 && lat > -39.2 && u > 0.5 && u < 0.5 + 0.035 * kk && nK < 1400 * kk) { if (place(koalas[Math.floor(rnd() * 3)], x, z, 1.1 + rnd() * 0.3)) nK++; }
    }
    out.kangarooMobs = nR; out.emus = nE; out.koalaTrees = nK;
    // crocodiles on the banks of the tropical rivers (and mangrove estuaries)
    let nC = 0; const kc = W.crocodiles ?? 1;
    if (kc > 0) for (const s of this.rivers.samples) {
      if (s.r.tint !== 2) continue;
      for (let i = 2; i < s.x.length - 1; i += 1) {
        if (rnd() > 0.07 * kc) continue;
        const dx = s.x[i + 1] - s.x[i - 1], dz = s.z[i + 1] - s.z[i - 1], l = Math.hypot(dx, dz) || 1, side = rnd() < 0.5 ? -1 : 1;
        const off = s.w[i] * 1.3 + 0.15, x = s.x[i] - (dz / l) * off * side, z = s.z[i] + (dx / l) * off * side;
        if (place(crocs[Math.floor(rnd() * 2)], x, z, 1.4, fade * 0.9, growth, 0, s.y[i] - 0.05)) nC++;
      }
    }
    out.crocodiles = nC;
    // pelicans: rafts on the Coorong, lakes and river mouths
    let nP = 0; const kpl = W.pelicans ?? 1;
    for (const [lon, lat] of PELICANS) for (let i = 0; i < Math.round(3 * kpl); i++) {
      const [x0, z0] = toXZ(lon, lat), x = x0 + (rnd() - 0.5) * 8, z = z0 + (rnd() - 0.5) * 8;
      const k = T.indexAt(x, z), onLake = k >= 0 && T.lakeType[k] === 2, sea = this.coast.seaKm(x, z) > 0.2;
      const st = this.rivers.stretch(null, lon, lat, 3);
      let y = null, px = x, pz = z;
      if (onLake) y = meshHeight(T, x, z) + 0.06;
      else if (sea) y = 0.0;
      else if (st) { const m = Math.floor(rnd() * st.x.length); px = st.x[m]; pz = st.z[m]; y = st.y[m]; }
      else continue;
      kit.add({ geo: pel[i % 2], x: px, y, z: pz, rot: rnd() * TAU, s: 1.6 * sc, ref: 120, max: 1 + growth * 2, fade, bob: 0.01 }); nP++;
    }
    out.pelicans = nP;
    // brolgas on the tropical floodplains near rivers
    let nB = 0; const kb = W.brolgas ?? 1;
    for (const s of this.rivers.samples) {
      if (s.r.tint !== 2 || kb <= 0) continue;
      for (let i = 1; i < s.x.length; i++) {
        if (rnd() > 0.035 * kb) continue;
        const off = s.w[i] * 2 + 1 + rnd() * 6, a = rnd() * TAU, x = s.x[i] + Math.cos(a) * off, z = s.z[i] + Math.sin(a) * off;
        if (place(brol[i % 2], x, z, 1.5)) nB++;
      }
    }
    out.brolgas = nB;
    return out;
  }

  update(dt, camPos, dist, S, time, env) {
    const W = S.wildlife || {}, M = this.M, o = this.o;
    if (W.enabled === false) return;
    const month = S.lighting.month, hour = S.lighting.timeOfDay;
    // humpback season: June - November, peaking in July and October; northbound until mid August
    const m = ((month - 1) % 12) + 1;
    const season = W.whaleMonths === false ? 1 : THREE.MathUtils.smoothstep(m, 5.3, 6.3) * (1 - THREE.MathUtils.smoothstep(m, 11.2, 12.0));
    const north = m < 8.6;
    const ratio = THREE.MathUtils.clamp(dist / 60, 1, 80);
    const zs = (W.scale ?? 1) * Math.pow(ratio, (W.growth ?? 0.5) + 0.15);
    const fade = 1 - THREE.MathUtils.smoothstep(dist, (W.marineFadeKm || 1500) * 0.6, W.marineFadeKm || 1500);
    const fadeSmall = 1 - THREE.MathUtils.smoothstep(dist, 260, 480);
    const cx = camPos.x, cz = camPos.z, cullR = Math.max(200, dist * 2.4);
    const kBreach = W.breaches ?? 1;
    const dusk = THREE.MathUtils.smoothstep(hour, 17.6, 18.6) * (1 - THREE.MathUtils.smoothstep(hour, 21.5, 22.5));
    for (const a of this.A) {
      if (a.mode === "whale") {
        const vis = season * fade;
        if (vis < 0.02 || a.th > season) { M.hide(a.id); M.hide(a.spout); M.hide(a.splash); continue; }
        a.f = (a.f + (north ? 1 : -1) * a.v * dt * (W.whaleSpeed ?? 1) / a.r.L * 60 + 1) % 1;
        a.r.at(a.f * a.r.L, o);
        const dx = north ? o.dx : -o.dx, dz = north ? o.dz : -o.dz;
        let x = o.x + -o.dz * a.off, z = o.z + o.dx * a.off;
        if (Math.abs(x - cx) > cullR || Math.abs(z - cz) > cullR) { M.hide(a.id); M.hide(a.spout); M.hide(a.splash); continue; }
        const ends = Math.min(1, Math.min(a.f, 1 - a.f) * a.r.L / 25);   // slip in / out at the ends of the corridor
        const s = zs * a.size * vis * ends;
        const t = time + a.ph;
        // surfacing cycle (every ~9 s): back rolls up and over, fluke lifts on the dive; breach every ~30-70 s
        const cyc = (t % 9) / 9, roll = Math.sin(cyc * TAU);
        let y = -0.06 * s + Math.max(0, Math.sin(cyc * TAU)) * 0.1 * s, pitch = -Math.cos(cyc * TAU) * 0.12, rl = 0;
        const bt = (t % a.breachEvery) / 3.2;   // 0..1 over the 3.2 s breach
        let breaching = bt < 1 && kBreach > 0 && a.breachEvery < 1e8;
        if (breaching) { const q = Math.sin(bt * Math.PI); y = q * 0.75 * s - 0.1 * s; pitch = -1.25 * (1 - bt * 1.6); rl = bt * 1.6; }
        if (cyc > 0.82 && !breaching) pitch = 0.6 * Math.sin((cyc - 0.82) / 0.18 * Math.PI);    // the dive: fluke up
        M.pose(a.id, x, y, z, Math.atan2(dx, dz), s, pitch, rl);
        // spout on surfacing
        const sp = cyc > 0.12 && cyc < 0.3 && !breaching;
        if (sp && a.spout >= 0) { const k = Math.sin(((cyc - 0.12) / 0.18) * Math.PI); M.pose(a.spout, x + dx * 0.5 * s, 0.05 * s, z + dz * 0.5 * s, 0, s * (0.5 + 0.6 * k), 0, 0, s * k); } else M.hide(a.spout);
        // splash where it lands
        if (a.splash >= 0 && bt > 0.7 && bt < 1.6 && kBreach > 0) { const k = Math.sin(((bt - 0.7) / 0.9) * Math.PI); M.pose(a.splash, x + dx * 0.4 * s, 0.0, z + dz * 0.4 * s, 0, s * (0.6 + bt * 0.5), 0, 0, s * k); } else M.hide(a.splash);
      } else if (a.mode === "dolphin") {
        if (fade * fadeSmall < 0.02 || Math.abs(a.x - cx) > cullR || Math.abs(a.z - cz) > cullR) { M.hide(a.id); continue; }
        const ang = a.ph + time * a.w * 8, sgn = Math.sign(a.w);
        const x = a.x + Math.cos(ang) * a.R + a.dx, z = a.z + Math.sin(ang) * a.R + a.dz;
        const dx = -Math.sin(ang) * sgn, dz = Math.cos(ang) * sgn;
        const s = zs * 0.9 * fadeSmall;
        const lp = (time * 0.9 + a.lp) % TAU;       // leaping arcs
        const arc = Math.sin(lp), y = arc > 0 ? arc * 0.09 * s : arc * 0.05 * s;
        M.pose(a.id, x, y, z, Math.atan2(dx, dz), s, -Math.cos(lp) * 0.7);
      } else if (a.mode === "turtle") {
        if (fadeSmall < 0.02 || Math.abs(a.x - cx) > cullR || Math.abs(a.z - cz) > cullR) { M.hide(a.id); continue; }
        const ang = a.ph + time * a.w;
        const x = a.x + Math.cos(ang) * a.R, z = a.z + Math.sin(ang) * a.R, s = zs * 1.2 * fadeSmall;
        M.pose(a.id, x, 0.004 * s + Math.sin(time * 1.5 + a.ph) * 0.004 * s, z, Math.atan2(-Math.sin(ang), Math.cos(ang)), s, 0, Math.sin(time * 0.8 + a.ph) * 0.1);
      } else if (a.mode === "penguin") {
        if (dusk < 0.02 || fadeSmall < 0.02 || Math.abs(a.x - cx) > cullR || Math.abs(a.z - cz) > cullR) { M.hide(a.id); continue; }
        // walk inland from the waterline over the evening, waddling
        const d = ((a.d + time * 0.01) % 1) * 1.2;
        const x = a.x - a.nx * d, z = a.z - a.nz * d, y = Math.max(0.02, meshHeight(this.T, x, z));
        const s = zs * 1.4 * fadeSmall * dusk;
        M.pose(a.id, x, y, z, Math.atan2(-a.nx, -a.nz), s, 0, Math.sin(time * 9 + a.ph) * 0.15);
      }
    }
  }
}
