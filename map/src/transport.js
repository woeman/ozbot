import * as THREE from "three";
import { toXZ, mulberry } from "./geo.js";
import { nightUniform, camUniform } from "./fade.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Highways, main railway lines and animated traffic (trains, cars, trucks, road trains).
// Data: window.OZ_TRANSPORT from tools/build_transport.py (Natural Earth 10m, public domain).
//
// Draw calls: highway ribbon, rail ribbon, locomotives/prime movers, wagons/coaches/trailers,
// cars, headlight points = 6. Vehicles are InstancedMeshes whose matrices are written straight
// into instanceMatrix.array each frame; routes are resampled to a uniform 1 km step so a
// position lookup is O(1).

const STEP = 1.0;          // km between route samples
const RIB_STEP = 3.0;      // km between ribbon samples
const SPEED = 2.0;         // km/s multiplier on the per-vehicle base speeds below (time-compressed, game-like)
const BASE = 2.0;          // vehicle model size multiplier at close zoom (toy scale, matches the trees)
const TAU = Math.PI * 2;

// ---------- exact terrain-mesh height (matches the alternating triangle split in terrain.js) ----------
function meshHeight(T, x, z) {
  const { nx, ny } = T.G;
  const fi = (x - T.x0) / T.dx, fj = (z - T.z0) / T.dz;
  const i = Math.floor(fi), j = Math.floor(fj);
  if (i < 0 || j < 0 || i >= nx - 1 || j >= ny - 1) return -1;
  const u = fi - i, v = fj - j, k = j * nx + i, Y = T.Y;
  const a = Y[k], b = Y[k + 1], c = Y[k + nx], d = Y[k + nx + 1];
  if ((i + j) & 1) return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
  return v >= u ? a + (d - c) * u + (c - a) * v : a + (b - a) * u + (d - b) * v;
}
// highest of the mesh height and a few samples around it, so long vehicles do not dip into hills
function groundAt(T, x, z) {
  const e = 0.6;
  return Math.max(meshHeight(T, x, z), meshHeight(T, x + e, z), meshHeight(T, x - e, z), meshHeight(T, x, z + e), meshHeight(T, x, z - e));
}

// ---------- ribbons with an arc-length coordinate (dashes, sleepers) ----------
class TransportRibbon {
  constructor(scene, T, kind, order) {
    this.T = T; this.kind = kind; this.lines = []; this.lift = kind === "rail" ? 0.16 : 0.14;
    this.width = { value: 1 };
    this.u = {
      uWidth: this.width, uNight: nightUniform, uDetail: { value: 0 }, uMinor: { value: 0 },
      uC2: { value: new THREE.Color() }, uC3: { value: new THREE.Color() }, uC4: { value: new THREE.Color() },
      uRep: { value: kind === "rail" ? 0.14 : 0.55 },
    };
    this.mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6 });
    this.mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.u);
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec3 aN; attribute vec3 aW; uniform float uWidth; varying float vSide; varying float vS; varying float vMinor;")
        .replace("#include <begin_vertex>", "vec3 transformed = position + vec3(aN.x, 0.0, aN.y) * aN.z * aW.y * uWidth; vSide = aN.z; vS = aW.x; vMinor = aW.z;");
      const rail = kind === "rail";
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform float uNight; uniform float uDetail; uniform float uRep; uniform float uMinor; varying float vMinor; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uC4; varying float vSide; varying float vS;")
        .replace("#include <color_fragment>", rail ? `#include <color_fragment>
          {
            float e = abs(vSide);
            vec3 col = mix(diffuseColor.rgb, uC2, uDetail * 0.85);                 // dark line far, ballast near
            float sl = step(0.5, fract(vS / uRep)) * (1.0 - smoothstep(0.78, 0.86, e));
            col = mix(col, uC3, sl * uDetail);                                     // sleepers
            float rl = 1.0 - smoothstep(0.05, 0.11, abs(e - 0.42));
            col = mix(col, uC4, rl * uDetail);                                     // two steel rails
            diffuseColor.rgb = col * (1.0 - 0.8 * uNight);
            diffuseColor.a *= (1.0 - smoothstep(0.86, 1.0, e) * 0.7) * (1.0 - vMinor * uMinor);
          }` : `#include <color_fragment>
          {
            float e = abs(vSide);
            vec3 col = diffuseColor.rgb;
            col = mix(col, uC3, smoothstep(0.8, 0.9, e) * uDetail * 0.8);           // pale shoulders
            float dash = step(0.45, fract(vS / uRep));
            col = mix(col, uC2, (1.0 - smoothstep(0.05, 0.1, e)) * dash * uDetail); // centre line
            diffuseColor.rgb = col * (1.0 - 0.82 * uNight);
            diffuseColor.a *= (1.0 - smoothstep(0.9, 1.0, e) * 0.6) * (1.0 - vMinor * uMinor);
          }`);
    };
    this.mat.customProgramCacheKey = () => "oz-transport-ribbon-" + kind;   // both ribbons share onBeforeCompile source
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), this.mat);
    this.mesh.renderOrder = order; this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }
  rebuild() {
    const pos = [], nrm = [], aw = [], idx = [];
    for (const { line, wf, minor = 0 } of this.lines) {
      const pts = [];
      for (let i = 0; i < line.length - 1; i++) {
        const [ax, az] = toXZ(line[i][0], line[i][1]), [bx, bz] = toXZ(line[i + 1][0], line[i + 1][1]);
        const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / RIB_STEP));
        for (let s = 0; s < n; s++) pts.push([ax + ((bx - ax) * s) / n, az + ((bz - az) * s) / n]);
      }
      const last = line[line.length - 1]; pts.push(toXZ(last[0], last[1]));
      if (pts.length < 2) continue;
      const base = pos.length / 3; let s = 0;
      for (let i = 0; i < pts.length; i++) {
        if (i > 0) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
        let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
        const y = Math.max(0.05, groundAt(this.T, pts[i][0], pts[i][1])) + this.lift;
        for (const side of [-1, 1]) { pos.push(pts[i][0], y, pts[i][1]); nrm.push(-dz, dx, side); aw.push(s, wf, minor); }
        if (i > 0) { const p = base + (i - 1) * 2; idx.push(p, p + 1, p + 2, p + 1, p + 3, p + 2); }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aN", new THREE.Float32BufferAttribute(nrm, 3));
    g.setAttribute("aW", new THREE.Float32BufferAttribute(aw, 3));
    g.setIndex(idx);
    this.mesh.geometry.dispose(); this.mesh.geometry = g;
    this.tris = idx.length / 3;
  }
}

// ---------- vehicle geometry (unit size: width 1, height 1, length 1 along +Z, base at y=0) ----------
function part(w, h, l, x, y, z, col, extra = {}) {
  const g = new THREE.BoxGeometry(w, h, l).translate(x, y + h / 2, z).toNonIndexed();
  g.deleteAttribute("uv");
  const n = g.attributes.position.count, c = new THREE.Color(col), cc = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) cc.set([c.r, c.g, c.b], i * 3);
  g.setAttribute("color", new THREE.BufferAttribute(cc, 3));
  for (const k of ["aWin", "aLoad"]) {
    const a = new Float32Array(n);
    if (extra[k] === "top") { const p = g.attributes.position.array; for (let i = 0; i < n; i++) a[i] = p[i * 3 + 1] > y + h * 0.99 ? 1 : 0; }
    else a.fill(extra[k] || 0);
    g.setAttribute(k, new THREE.BufferAttribute(a, 1));
  }
  return g;
}
const DARK = "#2a2622", GLASS = "#3a4650";
function locoGeo() {   // locomotive / truck prime mover: body takes the instance colour, cab at the front
  return mergeGeometries([
    part(0.9, 0.22, 0.96, 0, 0, 0, DARK),
    part(0.92, 0.6, 0.72, 0, 0.22, -0.12, "#ffffff"),
    part(0.96, 0.78, 0.26, 0, 0.22, 0.35, "#ffffff"),
    part(0.98, 0.2, 0.1, 0, 0.66, 0.44, GLASS),
    part(0.7, 0.08, 0.5, 0, 0.82, -0.15, "#9a9a96"),
  ]);
}
function boxGeo() {    // wagon / coach / container flat / trailer
  return mergeGeometries([
    part(0.8, 0.2, 0.9, 0, 0, 0, DARK),
    part(0.94, 0.72, 0.94, 0, 0.2, 0, "#ffffff", { aLoad: "top" }),
    part(0.96, 0.16, 0.86, 0, 0.56, 0, "#ffffff", { aWin: 1 }),
  ]);
}
function carGeo() {
  return mergeGeometries([
    part(1, 0.5, 1, 0, 0.08, 0, "#ffffff"),
    part(0.86, 0.36, 0.55, 0, 0.58, -0.05, GLASS),
    part(0.8, 0.06, 0.5, 0, 0.94, -0.05, "#ffffff"),
    part(0.9, 0.12, 0.9, 0, 0, 0, DARK),
  ]);
}

// consist recipes: [mesh, length, width, height, colour, kind] ; kind 0 plain, 1 coach windows, 2 ore load, 3 coal load
const TRAIN = {
  ip:        { speed: 0.30, locos: 2, loco: ["#a8322d"], cars: 16, car: ["#c7cbcf"], kind: 1 },
  ghan:      { speed: 0.28, locos: 2, loco: ["#a8322d"], cars: 18, car: ["#c7cbcf"], kind: 1 },
  passenger: { speed: 0.36, locos: 1, loco: ["#d8dde0", "#2f4f8f"], cars: 6, car: ["#cfd4d8"], kind: 1 },
  freight:   { speed: 0.25, locos: 2, loco: ["#e2a92b", "#2f4f8f", "#3a6f4a"], cars: 20, car: ["#a8452f", "#2f5f8f", "#c9a13a", "#4f6f4f", "#8a8f96", "#d0c8b8"], kind: 0 },
  coal:      { speed: 0.22, locos: 3, loco: ["#2f4f8f", "#e2a92b"], cars: 26, car: ["#3a3a3a"], kind: 3 },
  ore:       { speed: 0.20, locos: 3, loco: ["#e06a1f", "#c0c4c8"], cars: 40, car: ["#7a3a22"], kind: 2 },
  suburban:  { speed: 0.30, locos: 1, loco: ["#e8e4da", "#d8b23a"], cars: 4, car: ["#d0d4d8", "#c9c2b0"], kind: 1 },
};
const KIND_WEIGHT = { ip: 1.3, ghan: 1.3, passenger: 1.2, freight: 1, coal: 1.6, ore: 3.0 };
const CAR_COL = ["#e8e4da", "#b8413a", "#3f5f8f", "#2b2b2b", "#8a8f96", "#d8c49a", "#4f6f4f", "#f0f0ec"];
const CAB_COL = ["#c8302a", "#e8e4da", "#2f5f9f", "#e0a020", "#3a3a3a"];
const TRAILER_COL = ["#d8d4cc", "#9aa0a6", "#b8b0a0", "#c0563a", "#e8e4da"];

class Route {
  constructor(line, T) {
    const pts = line.map(([lo, la]) => toXZ(lo, la));
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    this.L = cum[cum.length - 1];
    const n = Math.max(2, Math.ceil(this.L / STEP) + 1);
    this.n = n; this.h = this.L / (n - 1);
    this.x = new Float32Array(n); this.z = new Float32Array(n); this.y = new Float32Array(n);
    let k = 0;
    for (let i = 0; i < n; i++) {
      const s = i * this.h;
      while (k < cum.length - 2 && cum[k + 1] < s) k++;
      const t = (s - cum[k]) / ((cum[k + 1] - cum[k]) || 1);
      this.x[i] = pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t;
      this.z[i] = pts[k][1] + (pts[k + 1][1] - pts[k][1]) * t;
    }
    this.heights(T, 0.14);
  }
  heights(T, lift) {
    for (let i = 0; i < this.n; i++) this.y[i] = Math.max(0.05, groundAt(T, this.x[i], this.z[i])) + lift;
  }
}

export class Transport {
  constructor(scene, terrain, D = window.OZ_TRANSPORT) {
    this.scene = scene; this.T = terrain; this.D = D || { highways: [], secondary: [], rail: [], railRoutes: [], roadRoutes: [] };
    this.hwy = new TransportRibbon(scene, terrain, "road", 3);
    this.rail = new TransportRibbon(scene, terrain, "rail", 4);
    this.hwy.lines = [...this.D.highways.map((line) => ({ line, wf: 1 })), ...this.D.secondary.map((line) => ({ line, wf: 0.72, minor: 1 }))];
    const main = this.D.railMain || [];
    this.rail.lines = this.D.rail.map((line, i) => (main[i] === 0 ? { line, wf: 0.62, minor: 1 } : { line, wf: 1, minor: 0 }));
    this.railRoutes = this.D.railRoutes.map((r) => Object.assign(new Route(r.line, terrain), { name: r.name, kind: r.kind, rail: true }));
    this.roadRoutes = this.D.roadRoutes.map((r) => Object.assign(new Route(r.line, terrain), { name: r.name, outback: !!r.outback, rail: false }));
    // highway coverage hash (10 km cells) for hiding generated country tracks that duplicate a highway
    this.cover = new Set();
    for (const { line } of this.hwy.lines) for (let i = 0; i < line.length - 1; i++) {
      const [ax, az] = toXZ(line[i][0], line[i][1]), [bx, bz] = toXZ(line[i + 1][0], line[i + 1][1]);
      const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 4) + 1;
      for (let s = 0; s <= n; s++) this.cover.add(Math.floor((ax + ((bx - ax) * s) / n) / 10) + "," + Math.floor((az + ((bz - az) * s) / n) / 10));
    }
    // vehicles
    const mat = (box) => {
      const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.15 });
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uNight = nightUniform;
        if (box) {
          sh.vertexShader = sh.vertexShader
            .replace("#include <common>", "#include <common>\nattribute float aWin; attribute float aLoad; attribute float aKind; varying float vWin;")
            .replace("#include <color_vertex>", `#include <color_vertex>
              vWin = aWin * step(0.5, aKind) * step(aKind, 1.5);
              vColor.rgb = mix(vColor.rgb, vec3(0.16, 0.19, 0.22), vWin);
              float ld = aLoad * step(1.5, aKind);
              vColor.rgb = mix(vColor.rgb, aKind > 2.5 ? vec3(0.07) : vec3(0.42, 0.17, 0.09), ld);`);
          sh.fragmentShader = sh.fragmentShader
            .replace("#include <common>", "#include <common>\nuniform float uNight; varying float vWin;")
            .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.62, 0.28) * vWin * uNight * 0.9;");
        }
      };
      m.customProgramCacheKey = () => "oz-transport-vehicle-" + box;
      return m;
    };
    this.locoMat = mat(false); this.boxMat = mat(true); this.carMat = mat(false);
    this.geos = { loco: locoGeo(), box: boxGeo(), car: carGeo() };
    this.meshes = {};
    this.lightsGeo = new THREE.BufferGeometry();
    this.lightU = { uNight: nightUniform, uOn: { value: 1 }, uSize: { value: 6 } };
    this.lights = new THREE.Points(this.lightsGeo, new THREE.ShaderMaterial({
      uniforms: this.lightU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 color; varying vec3 vC; uniform float uSize;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uSize; }`,
      fragmentShader: `varying vec3 vC; uniform float uNight; uniform float uOn;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = 1.0 - smoothstep(0.0, 1.0, d); a = a * a * 0.6 + (1.0 - smoothstep(0.0, 0.45, d)) * 0.9;
          gl_FragColor = vec4(vC * a * uNight * uOn * 1.6, 1.0); }`,
    }));
    this.lights.frustumCulled = false; this.lights.renderOrder = 6;
    scene.add(this.lights);
    this.key = ""; this.ms = 0; this.stats = {};
  }

  // country tracks (main.js roadLines) that mostly run along a highway are dropped
  filterTracks(lines, on = true) {
    if (!on) return lines;
    return lines.filter((line) => {
      let hit = 0;
      for (const [lo, la] of line) { const [x, z] = toXZ(lo, la); if (this.cover.has(Math.floor(x / 10) + "," + Math.floor(z / 10))) hit++; }
      return hit / line.length < 0.6;
    });
  }

  rebuildHeights() {
    this.hwy.rebuild(); this.rail.rebuild();
    for (const r of this.railRoutes) r.heights(this.T, this.rail.lift);
    for (const r of this.roadRoutes) r.heights(this.T, this.hwy.lift);
  }

  _buildVehicles(P) {
    const rnd = mulberry(4242), pick = (a) => a[Math.floor(rnd() * a.length) % a.length];
    const V = [], U = { loco: [], box: [], car: [] };
    const addUnit = (v, mesh, len, w, h, col, kind = 0) => {
      const off = v.len + len / 2; v.len += len + (mesh === "car" ? 0 : 0.06);
      const list = U[mesh];
      v.units.push({ mesh, i: list.length, off, len, w, h });
      list.push({ col: new THREE.Color(col), kind });
    };
    // routes may be run over a sub-range [a, a + L] (commuter traffic near the big cities)
    const big = (this.T.G.places || []).filter((p) => p.tier === "metropolis" || p.tier === "capital").map((p) => toXZ(p.lon, p.lat));
    const nearBig = (x, z) => big.some(([bx, bz]) => Math.hypot(bx - x, bz - z) < 30);
    const cityRanges = (r, len) => {
      const out = [];
      if (nearBig(r.x[0], r.z[0])) out.push([0, Math.min(r.L, len)]);
      if (nearBig(r.x[r.n - 1], r.z[r.n - 1])) out.push([Math.max(0, r.L - len), Math.min(r.L, len)]);
      return out;
    };
    const train = (r, spec, a, L, phase, nCars) => {
      const v = { route: r, a, L, S: phase * 2 * L, speed: spec.speed * (0.9 + rnd() * 0.2), units: [], len: 0, rail: true, light: [1, 0.9, 0.7] };
      const lc = pick(spec.loco), nc = Math.max(1, Math.round(nCars * (0.75 + rnd() * 0.5) * P.trainLength));
      for (let k = 0; k < spec.locos; k++) addUnit(v, "loco", 0.95, 0.32, 0.42, lc);
      for (let k = 0; k < nc; k++) addUnit(v, "box", spec.kind === 1 ? 0.95 : 0.62, 0.3, spec.kind === 0 ? 0.36 : 0.34, pick(spec.car), spec.kind);
      V.push(v);
    };
    const road = (r, a, L, phase, outback) => {
      const v = { route: r, a, L, S: phase * 2 * L, units: [], len: 0, rail: false, light: [1, 0.95, 0.8] };
      const x = rnd();
      const roadTrain = outback ? x < 0.42 : false, truck = outback ? x < 0.62 : x < 0.3, bdouble = !outback && x < 0.08;
      if (truck || roadTrain) {
        v.speed = 0.24 * (0.92 + rnd() * 0.12);
        addUnit(v, "loco", 0.3, 0.2, 0.26, pick(CAB_COL));
        const nt = roadTrain ? 3 : bdouble ? 2 : 1, tc = pick(TRAILER_COL);
        for (let k = 0; k < nt; k++) addUnit(v, "box", 0.56, 0.2, 0.24, tc);
      } else {
        v.speed = 0.32 * (0.88 + rnd() * 0.24);
        addUnit(v, "car", 0.34, 0.17, 0.13, pick(CAR_COL));
      }
      V.push(v);
    };
    // long-distance trains, spread over routes by length x kind weight; at least one per route when there are enough
    const rr = this.railRoutes;
    const wsum = rr.reduce((a, r) => a + r.L * KIND_WEIGHT[r.kind], 0);
    const nT = Math.round(P.trains);
    const per = rr.map((r) => (nT >= rr.length ? 1 : 0) + (r.L * KIND_WEIGHT[r.kind] / wsum) * Math.max(0, nT - (nT >= rr.length ? rr.length : 0)));
    const counts = per.map(Math.floor); let rest = nT - counts.reduce((a, b) => a + b, 0);
    per.map((p, i) => [p - Math.floor(p), i]).sort((a, b) => b[0] - a[0]).slice(0, rest).forEach(([, i]) => counts[i]++);
    rr.forEach((r, ri) => {
      const spec = TRAIN[r.kind] || TRAIN.freight;
      for (let t = 0; t < counts[ri]; t++) train(r, spec, 0, r.L, (t + rnd() * 0.6) / counts[ri], spec.cars);
    });
    // suburban trains shuttling on the city end of lines into the capitals
    const sub = rr.flatMap((r) => (r.kind === "passenger" || r.kind === "ip" || r.kind === "freight" ? cityRanges(r, 70).map((g) => [r, g]) : []));
    for (let t = 0; t < Math.round(P.suburbanTrains || 0) && sub.length; t++) {
      const [r, [a, L]] = sub[t % sub.length];
      train(r, TRAIN.suburban, a, L, rnd(), TRAIN.suburban.cars);
    }
    // road vehicles, spread by route length; cars / trucks / B-doubles / road trains; a share runs near the cities
    const qr = this.roadRoutes, lsum = qr.reduce((a, r) => a + r.L, 0);
    const nCity = Math.round(P.cars * (P.cityTraffic || 0)), nC = Math.round(P.cars) - nCity;
    let acc = 0;
    qr.forEach((r) => {
      const n = Math.round(((acc + r.L) / lsum) * nC) - Math.round((acc / lsum) * nC); acc += r.L;
      for (let t = 0; t < n; t++) road(r, 0, r.L, (t + rnd() * 0.8) / n, r.outback);
    });
    const cr = qr.flatMap((r) => cityRanges(r, 110).map((g) => [r, g]));
    for (let t = 0; t < nCity && cr.length; t++) { const [r, [a, L]] = cr[t % cr.length]; road(r, a, L, rnd(), false); }
    // meshes
    for (const k of Object.keys(U)) {
      const old = this.meshes[k]; if (old) { this.scene.remove(old); old.dispose(); }
      const n = Math.max(1, U[k].length);
      const im = new THREE.InstancedMesh(this.geos[k], k === "loco" ? this.locoMat : k === "box" ? this.boxMat : this.carMat, n);
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      im.frustumCulled = false; im.castShadow = false; im.receiveShadow = false;
      const kinds = new Float32Array(n);
      U[k].forEach((u, i) => { im.setColorAt(i, u.col); kinds[i] = u.kind; });
      if (k === "box") this.geos.box.setAttribute("aKind", new THREE.InstancedBufferAttribute(kinds, 1));
      im.count = U[k].length; im.renderOrder = 5;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      this.scene.add(im); this.meshes[k] = im;
    }
    // aKind must exist on the shared box geometry before first compile; loco/car geometries do not need it
    this.V = V;
    const nl = V.length * 2;
    this.lightPos = new Float32Array(nl * 3); this.lightCol = new Float32Array(nl * 3);
    this.lightsGeo.dispose(); this.lightsGeo = new THREE.BufferGeometry();
    this.lightsGeo.setAttribute("position", new THREE.BufferAttribute(this.lightPos, 3).setUsage(THREE.DynamicDrawUsage));
    this.lightsGeo.setAttribute("color", new THREE.BufferAttribute(this.lightCol, 3));
    this.lights.geometry = this.lightsGeo;
    this.stats = { trains: V.filter((v) => v.rail).length, roadVehicles: V.filter((v) => !v.rail).length, units: U.loco.length + U.box.length + U.car.length };
  }

  apply(S) {
    const P = S.transport || {};
    this.P = P;
    this.hwy.mat.color.set(P.highwayColour); this.hwy.mat.opacity = P.highways ? P.highwayOpacity : 0; this.hwy.mesh.visible = !!P.highways;
    this.hwy.u.uC2.value.set(P.highwayLine); this.hwy.u.uC3.value.set(P.highwayShoulder);
    this.rail.mat.color.set(P.railColour); this.rail.mat.opacity = P.rail ? P.railOpacity : 0; this.rail.mesh.visible = !!P.rail;
    this.rail.u.uC2.value.set(P.ballastColour); this.rail.u.uC3.value.set(P.sleeperColour); this.rail.u.uC4.value.set("#b9b6ae");
    const key = [P.trains, P.cars, P.trainLength, P.suburbanTrains, P.cityTraffic].join("|");
    if (key !== this.key) { this.key = key; this._buildVehicles(P); }
  }

  _time(t0) {   // mean JS cost of update() over the last 60 frames, in ms
    this._acc = (this._acc || 0) + performance.now() - t0; this._n = (this._n || 0) + 1;
    if (this._n >= 60) { this.ms = this._acc / this._n; this._acc = 0; this._n = 0; }
  }
  // per frame: dist = camera distance (km), night 0..1
  update(dt, dist) {
    const t0 = performance.now();
    const P = this.P; if (!P) return;
    const hwW = P.highwayWidth * THREE.MathUtils.clamp(dist / 900, P.highwayMinZoom, 3.0);
    this.hwy.width.value = hwW;
    this.rail.width.value = P.railWidth * THREE.MathUtils.clamp(dist / 900, P.railMinZoom, 2.4);
    const det = 1 - THREE.MathUtils.smoothstep(dist, P.detailStartKm, P.detailEndKm);
    this.hwy.u.uDetail.value = det; this.rail.u.uDetail.value = det;
    const mf = THREE.MathUtils.smoothstep(dist, 350, 1400) * P.minorFade;
    this.hwy.u.uMinor.value = mf * 0.6; this.rail.u.uMinor.value = mf;
    const ratio = THREE.MathUtils.clamp(dist / P.zoomRefKm, 1, 60);
    const zs = BASE * Math.pow(ratio, P.zoomScale), zl = BASE * Math.pow(ratio, P.zoomScale * 0.75); // across / along the track
    const fade = 1 - THREE.MathUtils.smoothstep(dist, P.fadeStartKm, P.fadeEndKm);
    const vis = fade > 0.001 && (P.trainsOn || P.carsOn);
    for (const k in this.meshes) this.meshes[k].visible = vis;
    this.lights.visible = vis && nightUniform.value > 0.02 && P.headlights > 0;
    if (!vis) { this._time(t0); return; }
    this.lightU.uOn.value = P.headlights * fade;
    this.lightU.uSize.value = THREE.MathUtils.clamp(11 * Math.pow(ratio, 0.12), 6, 16) * (window.devicePixelRatio > 1 ? 1.5 : 1);
    const spd = SPEED * Math.pow(ratio, P.speedZoom) * dt;
    const arr = { loco: this.meshes.loco.instanceMatrix.array, box: this.meshes.box.instanceMatrix.array, car: this.meshes.car.instanceMatrix.array };
    const LP = this.lightPos, LC = this.lightCol; let li = 0;
    const lane = hwW * 0.48;
    const cx = camUniform.value.x, cz = camUniform.value.z, cullR = Math.max(300, dist * 2.8);
    for (let vi = 0; vi < this.V.length; vi++) {
      const v = this.V[vi], r = v.route, L = v.L, L2 = 2 * L, a0f = v.a, show = v.rail ? P.trainsOn : P.carsOn;
      const sm = (v.rail ? P.trainScale : P.carScale) * (show ? fade : 0), sc = sm * zl, sw = sm * zs;
      v.S = (v.S + v.speed * (v.rail ? P.trainSpeed : P.carSpeed) * spd) % L2;
      const endF = 4 + 2 * sc;   // km over which a vehicle shrinks into a terminus
      // CPU cull: vehicles well outside the view are collapsed once and then skipped
      {
        const Sf = v.S, pf = a0f + (Sf < L ? Sf : L2 - Sf), i = Math.min(r.n - 1, (pf / r.h) | 0);
        const far = Math.hypot(r.x[i] - cx, r.z[i] - cz) > cullR + v.len * sc;
        if (far) {
          if (!v.hidden) { for (const u of v.units) arr[u.mesh].fill(0, u.i * 16, u.i * 16 + 16); v.hidden = true; }
          continue;
        }
        v.hidden = false;
      }
      for (let ui = 0; ui < v.units.length; ui++) {
        const u = v.units[ui];
        let Su = v.S - u.off * sc; Su = ((Su % L2) + L2) % L2;
        const fwd = Su < L, p = fwd ? Su : L2 - Su, pr = a0f + p;
        // centre, and a point ahead/behind for heading + pitch
        const d = Math.max(0.5, u.len * sc * 0.5);
        const ia = Math.min(r.n - 1, Math.max(0, (pr - d) / r.h)), ib = Math.min(r.n - 1, Math.max(0, (pr + d) / r.h)), ic = Math.min(r.n - 1, pr / r.h);
        const a0 = ia | 0, a1 = Math.min(r.n - 1, a0 + 1), at = ia - a0;
        const b0 = ib | 0, b1 = Math.min(r.n - 1, b0 + 1), bt = ib - b0;
        const c0 = ic | 0, c1 = Math.min(r.n - 1, c0 + 1), ct = ic - c0;
        let fx = (r.x[b0] + (r.x[b1] - r.x[b0]) * bt) - (r.x[a0] + (r.x[a1] - r.x[a0]) * at);
        let fy = (r.y[b0] + (r.y[b1] - r.y[b0]) * bt) - (r.y[a0] + (r.y[a1] - r.y[a0]) * at);
        let fz = (r.z[b0] + (r.z[b1] - r.z[b0]) * bt) - (r.z[a0] + (r.z[a1] - r.z[a0]) * at);
        if (!fwd) { fx = -fx; fy = -fy; fz = -fz; }
        const hl = Math.hypot(fx, fz) || 1e-6; fy = THREE.MathUtils.clamp(fy / hl, -0.5, 0.5);
        fx /= hl; fz /= hl;
        // basis: X = up x fwd (flat), Y = fwd x X, Z = fwd tilted by pitch
        const fl = Math.sqrt(1 + fy * fy), Fx = fx / fl, Fy = fy / fl, Fz = fz / fl;
        const Rx = fz, Rz = -fx;                       // +X axis = up x fwd = vehicle's left side
        const Ux = Fy * Rz, Uy = Fz * Rx - Fx * Rz, Uz = -Fy * Rx;  // F x R
        let x = r.x[c0] + (r.x[c1] - r.x[c0]) * ct, y = r.y[c0] + (r.y[c1] - r.y[c0]) * ct, z = r.z[c0] + (r.z[c1] - r.z[c0]) * ct;
        if (!v.rail) { x += Rx * lane; z += Rz * lane; }     // drive on the LEFT: the geometry's +X axis is the vehicle's left
        const ef = Math.min(1, Math.min(p, L - p) / endF), k = sc * (ef <= 0 ? 0 : ef * ef * (3 - 2 * ef));
        const kw = sc > 0 ? k * sw / sc : 0, sx = u.w * kw, sy = u.h * kw, sz = u.len * k;
        const m = arr[u.mesh], o = u.i * 16;
        m[o] = Rx * sx; m[o + 1] = 0; m[o + 2] = Rz * sx; m[o + 3] = 0;
        m[o + 4] = Ux * sy; m[o + 5] = Uy * sy; m[o + 6] = Uz * sy; m[o + 7] = 0;
        m[o + 8] = Fx * sz; m[o + 9] = Fy * sz; m[o + 10] = Fz * sz; m[o + 11] = 0;
        m[o + 12] = x; m[o + 13] = y; m[o + 14] = z; m[o + 15] = 1;
        if (ui === 0) {          // headlight
          const q = li * 3, hx = u.len * k * 0.55;
          LP[q] = x + Fx * hx; LP[q + 1] = y + u.h * kw * 0.5; LP[q + 2] = z + Fz * hx;
          const on = k > 0 ? 1 : 0;
          LC[q] = v.light[0] * on; LC[q + 1] = v.light[1] * on; LC[q + 2] = v.light[2] * on; li++;
        }
        if (ui === v.units.length - 1 && !v.rail) {   // tail light
          const q = li * 3, hx = u.len * k * 0.55;
          LP[q] = x - Fx * hx; LP[q + 1] = y + u.h * kw * 0.4; LP[q + 2] = z - Fz * hx;
          const on = k > 0 ? 0.9 : 0;
          LC[q] = on; LC[q + 1] = 0.08 * on; LC[q + 2] = 0.05 * on; li++;
        }
      }
    }
    for (const k in this.meshes) this.meshes[k].instanceMatrix.needsUpdate = true;
    if (this.lights.visible) {
      this.lightsGeo.setDrawRange(0, li);
      this.lightsGeo.attributes.position.needsUpdate = true; this.lightsGeo.attributes.color.needsUpdate = true;
    }
    this._time(t0);
  }
}
