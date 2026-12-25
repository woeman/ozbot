// Map effects for the hub: disasters and good news drawn on the 3D map, and arrows that show policy
// flowing from Canberra or Martin Place out to the regions. See README.md in this folder.
//
// The map does not hand out its scene, and the hub does not edit the map. So the first frame after
// createFx() is caught by wrapping renderer.render once; the layer adds one group to the scene, puts the
// renderer's own function back, and from then on is driven by that group's onBeforeRender.
import * as THREE from "three";
import { toXZ } from "../../map/src/geo.js";
import { T, P, C, decalVert, decalFrag, cloudVert, cloudFrag, pointVert, pointFrag, arcVert, arcFrag } from "./shaders.js";

const RINGS = 22, SEGS = 72, NV = 1 + RINGS * SEGS;      // decal grid
const NPTS = 520;                                         // particles per event at high quality
const MAX_ENT = 22, MAX_ARCS = 28, ARC_SEG = 56, SHIPS = 7, MAX_SHIPS = 4 * SHIPS;
const SEA_Y = 0.55;                                       // land sits at 1.2 and above on the board, the sea below this
const DEG = Math.PI / 180;

// tell-tale colour of each kind of event (warning outline, pulse, label edge)
const COLOUR = { fire: "#ff7a2a", megafire: "#ff5a1a", flood: "#4a9fc0", cyclone: "#bfe0ee", drought: "#d9a35a", hail: "#c8d4ee", quake: "#c0452f", mice: "#8a6a48",
  locusts: "#b9a83a", blackout: "#6f78c8", port: "#e0403a", disease: "#f0a020", boom: "#f2c14a", frost: "#bfe4f7", snow: "#ffffff" };
const NO_MASK = { cyclone: 1, port: 1, blackout: 1, boom: 1, hail: 1, pulse: 1, disease: 0 };
const KIND = { money: { dash: 9, width: 5.5 }, rate: { dash: 4, width: 5 }, shock: { dash: 14, width: 6 }, trade: { dash: 7, width: 5 } };

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const hashKey = (k) => { let h = 2166136261; for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 100000; };

export const FX_TYPES = Object.keys(COLOUR);

export function createFx(oz) {
  const dummy = { sync() {}, flow() {}, pulse() {}, month() {}, setQuality() {}, setPaused() {}, clear() {}, dispose() {}, stats: () => ({ ready: false }), ready: false };
  if (!oz || !oz.renderer || !oz.terrain || typeof oz.renderer.render !== "function") return dummy;
  let fx = dummy;
  try { fx = build(oz); } catch (e) { console.warn("Map effects are off:", e); }
  if (typeof window !== "undefined") window.hubFx = fx;
  return fx;
}

function build(oz) {
  const renderer = oz.renderer, terrain = oz.terrain;
  const calm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const st = { scene: null, camera: null, paused: false, quality: "high", disposed: false, last: 0, time: 0, clock: 0, ms: 0, wanted: [], dirty: false };
  const uTime = { value: 0 }, uPx = { value: 800 }, uRes = { value: new THREE.Vector2(1, 1) }, uFar = { value: 0 };
  const group = new THREE.Group(); group.name = "hubFx";
  const ents = new Map();          // key -> entity
  const free = { decal: [], points: [], cloud: [] };
  const arcs = [], pulses = [], chips = [];
  const v3 = new THREE.Vector3(), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), s3 = new THREE.Vector3(), e3 = new THREE.Euler();
  const hs = new Float32Array(NV);

  // ---------------------------------------------------------------- capture
  const mapRender = renderer.render;
  function wrapped(scene, camera) {
    if (!st.scene && scene && scene.isScene && camera) {
      st.scene = scene; st.camera = camera; scene.add(group);
      if (renderer.render === wrapped) renderer.render = mapRender;   // hand the renderer back untouched
    }
    return mapRender.apply(this, arguments);
  }
  renderer.render = wrapped;

  // an always-drawn, invisible anchor: its onBeforeRender is this layer's clock
  const anchor = new THREE.Mesh(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(9), 3)), new THREE.MeshBasicMaterial({ visible: true, colorWrite: false, depthWrite: false, depthTest: false }));
  anchor.frustumCulled = false; anchor.renderOrder = -1;
  anchor.onBeforeRender = () => frame();
  group.add(anchor);

  // ---------------------------------------------------------------- DOM chips (labels)
  const layer = document.createElement("div"); layer.id = "fxLabels";
  const css = document.createElement("style");
  css.textContent = `#fxLabels{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:2}
#fxLabels .fx-chip{position:absolute;left:0;top:0;white-space:nowrap;font:700 12px/1 "Cinzel",Georgia,serif;letter-spacing:.04em;color:#f6ead0;background:rgba(74,20,26,.94);border:1px solid rgba(201,166,91,.75);border-left-width:4px;border-radius:4px;padding:5px 9px;box-shadow:0 2px 6px rgba(0,0,0,.45);opacity:0;transition:opacity .5s;will-change:transform}
#fxLabels .fx-chip.flow{font-size:12.5px;border-radius:12px;border-left-width:1px;background:rgba(42,29,18,.92)}`;
  document.head.appendChild(css); document.body.appendChild(layer);
  function chip(text, colour, cls) {
    let c = chips.find((x) => !x.used);
    if (!c) { c = { el: document.createElement("div"), used: false, pos: new THREE.Vector3(), lift: 0 }; layer.appendChild(c.el); chips.push(c); }
    c.used = true; c.el.className = "fx-chip" + (cls ? " " + cls : ""); c.el.textContent = text; c.el.style.borderLeftColor = colour; c.el.style.borderColor = cls ? colour : ""; c.el.style.borderLeftColor = colour; c.show = true;
    return c;
  }
  function dropChip(c) { if (c) { c.used = false; c.show = false; c.el.style.opacity = 0; } }

  // ---------------------------------------------------------------- pools
  const discIndex = (() => {
    const idx = [];
    for (let s = 0; s < SEGS; s++) idx.push(0, 1 + s, 1 + ((s + 1) % SEGS));
    for (let r = 0; r < RINGS - 1; r++) for (let s = 0; s < SEGS; s++) {
      const a = 1 + r * SEGS + s, b = 1 + r * SEGS + ((s + 1) % SEGS), c = a + SEGS, d = b + SEGS;
      idx.push(a, c, b, b, c, d);
    }
    return idx;
  })();
  function newDecal() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(NV * 3), 3));
    g.setAttribute("aUv", new THREE.BufferAttribute(new Float32Array(NV * 2), 2));
    g.setAttribute("aH", new THREE.BufferAttribute(new Float32Array(NV), 1));
    g.setIndex(discIndex);
    const uv = g.attributes.aUv.array;
    for (let r = 0; r < RINGS; r++) for (let s = 0; s < SEGS; s++) { const i = 1 + r * SEGS + s, rr = Math.pow((r + 1) / RINGS, 0.85), a = (s / SEGS) * Math.PI * 2; uv[i * 2] = Math.cos(a) * rr; uv[i * 2 + 1] = Math.sin(a) * rr; }
    const U = { uType: { value: 0 }, uTime, uSeed: { value: 0 }, uAlpha: { value: 0 }, uInt: { value: 1 }, uWarn: { value: 0 }, uAct: { value: 0 }, uRec: { value: 0 }, uR: { value: 50 }, uFar,
      uSeaY: { value: SEA_Y }, uMask: { value: 1 }, uGrow: { value: 1 }, uLevel: { value: 0 }, uPeak: { value: 0 }, uProg: { value: 0 }, uColor: { value: new THREE.Color() }, uFront: { value: new Float32Array(16).fill(1) }, uScale: { value: 1 }, uLift: { value: 0.4 } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: U, vertexShader: decalVert, fragmentShader: decalFrag, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, toneMapped: false, fog: false, side: THREE.DoubleSide }));
    m.frustumCulled = false; m.renderOrder = 8; m.U = U; m.visible = false; group.add(m);
    return m;
  }
  function newPoints() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(NPTS * 3), 3));
    const seed = new Float32Array(NPTS * 4), R = rng(1 + free.points.length + ents.size * 7 + Math.floor(Math.random() * 1e6));
    for (let i = 0; i < seed.length; i++) seed[i] = R();
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 4));
    const U = { uType: { value: 0 }, uTime, uR: { value: 50 }, uInt: { value: 1 }, uAct: { value: 0 }, uRec: { value: 0 }, uAlpha: { value: 0 }, uPx, uGrow: { value: 1 }, uMinPx: { value: 2.5 }, uHead: { value: 0 } };
    const p = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: U, vertexShader: pointVert, fragmentShader: pointFrag, transparent: true, depthWrite: false, toneMapped: false, fog: false,
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor }));
    p.frustumCulled = false; p.renderOrder = 11; p.U = U; p.visible = false; group.add(p);
    return p;
  }
  const planeGeo = new THREE.PlaneGeometry(2, 2); planeGeo.rotateX(-Math.PI / 2);
  function newCloud() {
    const U = { uType: { value: 0 }, uTime, uSeed: { value: 0 }, uAlpha: { value: 0 }, uInt: { value: 1 } };
    const m = new THREE.Mesh(planeGeo, new THREE.ShaderMaterial({ uniforms: U, vertexShader: cloudVert, fragmentShader: cloudFrag, transparent: true, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide }));
    m.frustumCulled = false; m.renderOrder = 10; m.U = U; m.visible = false; group.add(m);
    return m;
  }
  const take = (kind, make) => { const o = free[kind].pop() || make(); o.visible = true; return o; };
  const give = (kind, o) => { if (o) { o.visible = false; free[kind].push(o); } };

  // ships for closed ports: one instanced mesh for all of them
  const shipGeo = (() => {
    const hull = new THREE.BoxGeometry(1, 0.16, 0.24); hull.translate(0, 0.08, 0);
    const bow = new THREE.ConeGeometry(0.12, 0.3, 4); bow.rotateZ(-Math.PI / 2); bow.rotateX(Math.PI / 4); bow.scale(1, 0.66, 1); bow.translate(0.64, 0.08, 0);
    const house = new THREE.BoxGeometry(0.16, 0.2, 0.2); house.translate(-0.36, 0.26, 0);
    const boxes = new THREE.BoxGeometry(0.56, 0.12, 0.2); boxes.translate(0.06, 0.22, 0);
    const parts = [[hull, [0.16, 0.20, 0.30]], [bow, [0.16, 0.20, 0.30]], [house, [0.95, 0.93, 0.86]], [boxes, [0.78, 0.30, 0.20]]];
    const pos = [], nor = [], col = [], idx = []; let base = 0;
    for (const [g, c] of parts) {
      const gi = g.index ? g.index.array : null, n = g.attributes.position.count;
      for (let i = 0; i < n; i++) { pos.push(g.attributes.position.getX(i), g.attributes.position.getY(i), g.attributes.position.getZ(i)); nor.push(g.attributes.normal.getX(i), g.attributes.normal.getY(i), g.attributes.normal.getZ(i)); col.push(...c); }
      if (gi) for (let i = 0; i < gi.length; i++) idx.push(gi[i] + base); else for (let i = 0; i < n; i++) idx.push(i + base);
      base += n;
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); out.setIndex(idx);
    return out;
  })();
  const ships = new THREE.InstancedMesh(shipGeo, new THREE.MeshLambertMaterial({ vertexColors: true }), MAX_SHIPS);
  ships.count = 0; ships.frustumCulled = false; ships.renderOrder = 9; group.add(ships);

  // arcs
  const arcGeo = (() => {
    const g = new THREE.BufferGeometry(), n = (ARC_SEG + 1) * 2, t = new Float32Array(n), side = new Float32Array(n), idx = [];
    for (let i = 0; i <= ARC_SEG; i++) { t[i * 2] = t[i * 2 + 1] = i / ARC_SEG; side[i * 2] = -1; side[i * 2 + 1] = 1; if (i < ARC_SEG) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("aT", new THREE.BufferAttribute(t, 1)); g.setAttribute("aSide", new THREE.BufferAttribute(side, 1)); g.setIndex(idx);
    return g;
  })();
  function newArc() {
    const U = { uA: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector3() }, uH: { value: 100 }, uWidth: { value: 4 }, uProg: { value: 0 }, uRes, uColor: { value: new THREE.Color() }, uTime, uAlpha: { value: 0 }, uDash: { value: 8 } };
    const m = new THREE.Mesh(arcGeo, new THREE.ShaderMaterial({ uniforms: U, vertexShader: arcVert, fragmentShader: arcFrag, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, toneMapped: false, fog: false }));
    m.frustumCulled = false; m.renderOrder = 14; m.U = U; m.visible = false; group.add(m);
    const a = { mesh: m, U, t0: 0, ms: 0, live: false, landed: false, colour: "#fff", to: null };
    arcs.push(a); return a;
  }

  // ---------------------------------------------------------------- placing an event on the ground
  const groundY = (x, z) => Math.max(terrain.heightAt(x, z), 0);
  function drape(decal, x, z, R) {
    const pos = decal.geometry.attributes.position.array, uv = decal.geometry.attributes.aUv.array, H = decal.geometry.attributes.aH.array;
    let n = 0;
    for (let i = 0; i < NV; i++) {
      const px = uv[i * 2] * R, pz = uv[i * 2 + 1] * R, y = terrain.heightAt(x + px, z + pz);
      pos[i * 3] = px; pos[i * 3 + 1] = y; pos[i * 3 + 2] = pz; H[i] = y;
      if (y > SEA_Y + 0.3) hs[n++] = y;
    }
    decal.position.set(x, 0, z);
    decal.geometry.attributes.position.needsUpdate = true; decal.geometry.attributes.aH.needsUpdate = true;
    const land = hs.subarray(0, n); land.sort();
    return { n, q: (f) => (n ? land[Math.min(n - 1, Math.floor(f * n))] : 1.2) };
  }
  function scatter(points, e, x, z, R) {
    const pos = points.geometry.attributes.position.array, rnd = rng(e.seed + 11), y0 = groundY(x, z);
    const front = e.decal ? e.decal.U.uFront.value : null;
    const cols = []; for (let i = 0; i < 6; i++) { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * R * 0.75; cols.push([Math.cos(a) * d, Math.sin(a) * d]); }
    for (let i = 0; i < NPTS; i++) {
      let px, pz, lift = 0.3;
      const a = rnd() * 6.283, d = Math.sqrt(rnd());
      if (e.type === "fire") {              // on the front; the shader pulls smoke back into the burnt ground
        const x16 = (a / 6.2831853 + 0.5) * 16, i0 = Math.floor(x16) % 16, f = x16 - Math.floor(x16), fr = front[i0] * (1 - f) + front[(i0 + 1) % 16] * f;
        px = Math.cos(a) * fr * R; pz = Math.sin(a) * fr * R;
      } else if (e.type === "drought") { const c = cols[i % 6]; px = c[0]; pz = c[1]; }
      else if (e.type === "mice") { const c = cols[i % 6]; px = c[0] + Math.cos(a) * d * R * 0.22; pz = c[1] + Math.sin(a) * d * R * 0.22; }
      else if (e.type === "locusts") { px = Math.cos(a) * d * R * 0.7; pz = Math.sin(a) * d * R * 0.45; }
      else { px = Math.cos(a) * d * R * 0.9; pz = Math.sin(a) * d * R * 0.9; }
      const gy = e.type === "cyclone" || e.type === "locusts" || e.type === "hail" ? y0 : groundY(x + px, z + pz);
      const wet = (e.type === "fire" || e.type === "mice" || e.type === "drought" || e.type === "quake" || e.type === "frost" || e.type === "snow") && terrain.heightAt(x + px, z + pz) < SEA_Y;
      pos[i * 3] = px; pos[i * 3 + 1] = wet ? -1e5 : gy - y0 + lift; pos[i * 3 + 2] = pz;   // nothing burns or scurries on the sea
    }
    points.geometry.attributes.position.needsUpdate = true;
    points.position.set(x, y0, z);
  }
  function seaward(x, z, R) {             // the direction of the nearest open water, for queued ships
    let best = 0, bestH = 1e9;
    for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283; let h = 0; for (const k of [0.5, 0.9, 1.4]) h += terrain.heightAt(x + Math.cos(a) * R * k, z + Math.sin(a) * R * k); if (h < bestH) { bestH = h; best = a; } }
    return best;
  }

  function place(e, ev) {
    const [x, z] = toXZ(ev.lon, ev.lat), R = Math.max(8, ev.radiusKm || 60);
    e.x = x; e.z = z; e.R = R; e.lon = ev.lon; e.lat = ev.lat; e.y0 = groundY(x, z);
    const col = COLOUR[e.type] || "#ffffff";
    if (!e.decal) e.decal = take("decal", newDecal);
    const U = e.decal.U;
    U.uType.value = T[e.type] ?? 15; U.uSeed.value = (e.seed % 997) * 0.137; U.uR.value = R; U.uColor.value.set(col); U.uMask.value = NO_MASK[e.type] ? 0 : 1;
    const rnd = rng(e.seed + 3), fr = U.uFront.value;
    for (let i = 0; i < 16; i++) fr[i] = 0.55 + 0.42 * rnd();
    for (let k = 0; k < 2; k++) for (let i = 0; i < 16; i++) fr[i] = (fr[(i + 15) % 16] + 2 * fr[i] + fr[(i + 1) % 16]) / 4;   // soften into lobes
    const land = drape(e.decal, x, z, R);
    e.q = land.q; e.peak = land.q(0.72);
    if (e.type === "snow") U.uLevel.value = land.q(0.5);
    U.uPeak.value = e.peak;
    if (P[e.type] !== undefined) {
      if (!e.points) e.points = take("points", newPoints);
      const pu = e.points.U; pu.uType.value = P[e.type]; pu.uR.value = R; pu.uHead.value = (ev.heading || 0) * DEG;
      pu.uMinPx.value = e.type === "mice" || e.type === "locusts" ? 2.2 : e.type === "fire" ? 3 : 2.5;
      scatter(e.points, e, x, z, R);
    }
    const ct = e.type === "cyclone" ? C.cyclone : e.type === "hail" ? C.hail : e.pall ? C.pall : null;
    if (ct !== null) {
      if (!e.cloud) e.cloud = take("cloud", newCloud);
      e.cloud.U.uType.value = ct; e.cloud.U.uSeed.value = (e.seed % 997) * 0.071;
    } else if (e.cloud) { give("cloud", e.cloud); e.cloud = null; }
    if (e.type === "port") { const a = seaward(x, z, R); e.sea = a; }
  }

  function makeEntity(key, ev) {
    const e = { key, type: ev.type, seed: hashKey(key), alpha: 0, target: 1, warn: 0, act: 0, rec: 0, grow: 0.3, level: 0, int: clamp(ev.intensity ?? 1, 0, 1), stage: ev.stage || "active",
      decal: null, points: null, cloud: null, chip: null, pall: ev.pall || 0, heading: ev.heading || 0, drift: 0, age: 0, dead: false };
    place(e, ev);
    if (ev.label) e.chip = chip(ev.label, COLOUR[ev.baseType || ev.type] || "#fff");
    ents.set(key, e);
    return e;
  }
  function freeEntity(e) {
    give("decal", e.decal); give("points", e.points); give("cloud", e.cloud); dropChip(e.chip);
    e.decal = e.points = e.cloud = e.chip = null; ents.delete(e.key);
  }

  // ---------------------------------------------------------------- public: sync
  const expanded = [];
  function expand(events) {
    expanded.length = 0;
    for (const ev of events || []) {
      if (!ev || !ev.key || !(ev.type in COLOUR) || !Number.isFinite(ev.lon) || !Number.isFinite(ev.lat)) continue;
      if (ev.type === "megafire") {         // several fronts and one great pall of smoke
        const R = ev.radiusKm || 160, rnd = rng(hashKey(ev.key) + 5);
        const spots = [[0, 0, 0.62], [-0.55, -0.45, 0.42], [0.5, -0.6, 0.4], [-0.35, 0.6, 0.45], [0.6, 0.35, 0.36]];
        spots.forEach(([dx, dz, s], i) => expanded.push({ ...ev, key: ev.key + "#" + i, type: "fire", baseType: "megafire", radiusKm: R * s * (0.9 + 0.2 * rnd()), lon: ev.lon + (dx * R) / 96, lat: ev.lat - (dz * R) / 111, label: i ? null : ev.label, pall: i ? 0 : 2.6 * R }));
      } else if (ev.type === "fire") expanded.push({ ...ev, pall: (ev.intensity ?? 1) > 0.45 ? 1.9 * (ev.radiusKm || 50) : 0 });
      else expanded.push(ev);
      if (expanded.length >= MAX_ENT) break;
    }
    return expanded;
  }
  function sync(events) {
    if (st.disposed) return;
    const list = expand(events), seen = new Set();
    for (const ev of list) {
      seen.add(ev.key);
      let e = ents.get(ev.key);
      if (e && (e.type !== ev.type || e.dead)) { freeEntity(e); e = null; }
      if (!e) { if (ents.size >= MAX_ENT) continue; e = makeEntity(ev.key, ev); }
      else {
        const [x, z] = toXZ(ev.lon, ev.lat), R = Math.max(8, ev.radiusKm || 60);
        if (Math.hypot(x - e.x, z - e.z) > e.R * 0.05 || Math.abs(R - e.R) > e.R * 0.05) { e.pall = ev.pall || 0; place(e, ev); }
        if (ev.label && !e.chip) e.chip = chip(ev.label, COLOUR[ev.baseType || ev.type] || "#fff");
        else if (e.chip && ev.label && e.chip.el.textContent !== ev.label) e.chip.el.textContent = ev.label;
        else if (e.chip && !ev.label) { dropChip(e.chip); e.chip = null; }
      }
      e.target = 1; e.stage = ev.stage || "active"; e.int = clamp(ev.intensity ?? 1, 0, 1); e.heading = ev.heading || 0;
      if (e.points) e.points.U.uHead.value = e.heading * DEG;
    }
    for (const e of ents.values()) if (!seen.has(e.key)) e.target = 0;
  }

  // ---------------------------------------------------------------- public: flow and pulse
  function flow(o) {
    if (st.disposed || !o || !o.from || !o.to || !o.to.length) return;
    const k = KIND[o.kind] || KIND.money, ms = Math.max(1200, o.ms || 4000), now = st.clock;
    const [ax, az] = toXZ(o.from.lon, o.from.lat), ay = groundY(ax, az) + 2;
    for (const t of o.to.slice(0, 12)) {
      const a = arcs.find((x) => !x.live) || (arcs.length < MAX_ARCS ? newArc() : null); if (!a) break;
      const [bx, bz] = toXZ(t.lon, t.lat), len = Math.hypot(bx - ax, bz - az);
      a.U.uA.value.set(ax, ay, az); a.U.uB.value.set(bx, groundY(bx, bz) + 1.5, bz); a.U.uH.value = clamp(len * 0.22, 25, 420);
      a.U.uColor.value.set(o.colour || "#f2c14a"); a.U.uDash.value = Math.max(2, (k.dash * len) / 900); a.U.uWidth.value = k.width;
      a.live = true; a.landed = false; a.t0 = now; a.ms = ms; a.colour = o.colour || "#f2c14a"; a.to = t; a.mesh.visible = true; a.U.uProg.value = calm ? 1 : 0; a.U.uAlpha.value = 0;
    }
    if (o.label) {
      // one label a place: a new announcement from Martin Place or Canberra replaces the last one there, so an old
      // cash rate never sits on the map beside (or under) the new one
      for (const old of chips) if (old.used && old.flow && Math.abs(old.pos.x - ax) < 1 && Math.abs(old.pos.z - az) < 1) { dropChip(old); old.flow = false; }
      const c = chip(o.label, o.colour || "#f2c14a", "flow"); c.pos.set(ax, ay + 6, az); c.until = now + ms; c.flow = true; c.month = st.month;
    }
    pulse({ lon: o.from.lon, lat: o.from.lat, colour: o.colour, radiusKm: 70 });
  }
  function pulse(o) {
    if (st.disposed || !o) return;
    let p = pulses.find((x) => !x.live);
    if (!p) { if (pulses.length >= 14) return; p = { decal: null, live: false, t0: 0 }; pulses.push(p); }
    const [x, z] = toXZ(o.lon, o.lat), R = Math.max(20, o.radiusKm || 80);
    p.decal = take("decal", newDecal);
    const U = p.decal.U; U.uType.value = T.pulse; U.uColor.value.set(o.colour || "#f6ead0"); U.uR.value = R; U.uMask.value = 0; U.uWarn.value = 0; U.uAct.value = 1; U.uRec.value = 0; U.uAlpha.value = 1; U.uProg.value = calm ? 0.6 : 0;
    drape(p.decal, x, z, R);
    p.live = true; p.t0 = st.clock; p.R = R;
  }

  // ---------------------------------------------------------------- the frame
  const ease = (cur, to, dt, rate) => cur + (to - cur) * Math.min(1, dt * rate);
  function frame(force) {
    if (st.paused || st.disposed || !st.camera) return;
    const now = performance.now(), dt = force || Math.min(0.1, st.last ? (now - st.last) / 1000 : 0.016); st.last = now;
    st.clock += dt * 1000;       // flows and pulses run on the layer's own clock, so they slow down with the frame rate instead of skipping
    const tick = st.clock;
    if (!calm) st.time += dt; else st.time = 12.3;
    uTime.value = st.time;
    const cam = st.camera, dist = (oz.camera && oz.camera.dist) || 4000;
    const h = renderer.domElement.clientHeight || 900, w = renderer.domElement.clientWidth || 1440;
    uPx.value = (renderer.getPixelRatio() * h) / (2 * Math.tan(((cam.fov || 40) * DEG) / 2));
    uRes.value.set(w / 2, h / 2);
    uFar.value = clamp((dist - 700) / 3000, 0, 1);
    let nShips = 0;
    for (const e of ents.values()) {
      e.age += dt;
      e.alpha = ease(e.alpha, e.target, dt, 2.2);
      if (e.target === 0 && e.alpha < 0.02) { freeEntity(e); continue; }
      const sw = e.stage === "warning" ? 1 : 0, sa = e.stage === "active" ? 1 : 0, sr = e.stage === "recovery" ? 1 : 0;
      e.warn = ease(e.warn, sw, dt, 1.4); e.act = ease(e.act, sa, dt, 1.4); e.rec = ease(e.rec, sr, dt, 1.4);
      if (calm) { e.warn = sw; e.act = sa; e.rec = sr; e.alpha = e.target; }
      const growTo = sa ? 0.45 + 0.55 * e.int : sr ? Math.max(e.grow, 0.45 + 0.55 * e.int) : 0.3;
      e.grow = calm ? growTo : ease(e.grow, growTo, dt, 0.22);
      // far away, a small event is drawn larger than life so it can still be found on the board
      const scale = Math.max(1, (dist * 0.026) / e.R);
      const far = scale - 1;
      const U = e.decal.U;
      U.uAlpha.value = e.alpha; U.uWarn.value = e.warn; U.uAct.value = e.act; U.uRec.value = e.rec; U.uInt.value = e.int; U.uGrow.value = e.grow;
      U.uScale.value = scale; U.uLift.value = 0.35 + far * 5 + dist * 0.0009;
      if (e.type === "flood") {
        const want = e.q(sa ? 0.28 + 0.4 * e.int : sr ? 0.08 : 0.0) + (sa ? 0.4 : sr ? 0 : -3);
        e.level = e.level === 0 || calm ? want : ease(e.level, want, dt, 0.25);
        U.uLevel.value = e.level; U.uPeak.value = e.q(0.28 + 0.4 * e.int) + 0.4;
      }
      // drifting storms and swarms: a slow there-and-back along the heading
      let ox = 0, oz_ = 0;
      if ((e.type === "cyclone" || e.type === "locusts") && !calm) { const d = Math.sin(st.time * 0.05 + e.seed) * e.R * (e.type === "cyclone" ? 0.35 : 0.5), a = e.heading * DEG; ox = Math.sin(a) * d; oz_ = -Math.cos(a) * d; }
      if (e.type === "cyclone") e.decal.position.set(e.x + ox, 0, e.z + oz_);
      if (e.points) {
        const pu = e.points.U; pu.uAlpha.value = e.alpha; pu.uAct.value = e.act * (0.5 + 0.5 * e.int); pu.uRec.value = e.rec; pu.uGrow.value = e.grow; pu.uInt.value = e.int;
        e.points.scale.setScalar(scale); e.points.position.set(e.x + ox, e.y0 + far * 4, e.z + oz_);
        e.points.visible = e.act + e.rec > 0.02;
      }
      if (e.cloud) {
        const cu = e.cloud.U; cu.uInt.value = e.int;
        if (e.type === "cyclone") { const s = e.R * 1.25 * scale; e.cloud.scale.set(s, 1, s); e.cloud.position.set(e.x + ox, e.y0 + 14 + e.R * 0.16 * scale, e.z + oz_); cu.uAlpha.value = e.alpha * (e.act + 0.35 * e.warn + 0.2 * e.rec); }
        else if (e.type === "hail") { const s = e.R * 1.15 * scale; e.cloud.scale.set(s, 1, s); e.cloud.position.set(e.x, e.y0 + 12 + e.R * 0.3 * scale, e.z); cu.uAlpha.value = e.alpha * e.act; }
        else { const L = e.pall * scale; e.cloud.scale.set(L, 1, L * 0.5); e.cloud.position.set(e.x + L * 0.92, e.y0 + 16 + e.R * 0.75 * scale, e.z - L * 0.08); cu.uAlpha.value = e.alpha * (e.act * (0.35 + 0.65 * e.grow) + 0.15 * e.rec); }
        e.cloud.visible = cu.uAlpha.value > 0.01;
      }
      if (e.type === "port" && nShips + SHIPS <= MAX_SHIPS) {
        const L = Math.max(e.R * 0.3, dist * 0.016), a = e.sea, ca = Math.cos(a), sa2 = Math.sin(a);
        for (let i = 0; i < SHIPS; i++) {
          const row = i % 2 ? 1 : -1, d = e.R * 0.75 * Math.max(1, scale * 0.8) + L * (0.6 + 1.25 * Math.floor(i / 2)), side = row * L * 0.42 + (i === SHIPS - 1 ? L * 0.42 : 0);
          const bob = calm ? 0 : Math.sin(st.time * 0.9 + i * 1.7) * L * 0.012;
          v3.set(e.x + ca * d - sa2 * side, Math.max(0.25, 0.25 + far * 3) + bob, e.z + sa2 * d + ca * side);
          e3.set(0, -a + Math.PI + (i % 3 - 1) * 0.12, 0); q4.setFromEuler(e3); s3.setScalar(L * e.alpha);
          m4.compose(v3, q4, s3); ships.setMatrixAt(nShips++, m4);
        }
      }
      if (e.chip) { e.chip.pos.set(e.x + ox, e.y0 + 6 + e.R * 0.25 * scale, e.z + oz_ - e.R * scale * 0.9); e.chip.show = e.alpha > 0.5; }
    }
    if (ships.count !== nShips || nShips) { ships.count = nShips; ships.instanceMatrix.needsUpdate = true; }

    for (const a of arcs) {
      if (!a.live) continue;
      const u = (tick - a.t0) / a.ms;
      if (u >= 1) { a.live = false; a.mesh.visible = false; continue; }
      a.U.uProg.value = calm ? 1 : clamp(u / 0.28, 0, 1);
      a.U.uAlpha.value = Math.min(1, u * 12) * clamp((1 - u) / 0.18, 0, 1);
      if (!a.landed && u > 0.28) { a.landed = true; pulse({ lon: a.to.lon, lat: a.to.lat, colour: a.colour, radiusKm: Math.max(60, dist * 0.02) }); }
    }
    for (const p of pulses) {
      if (!p.live) continue;
      const u = (tick - p.t0) / 1600;
      if (u >= 1) { p.live = false; give("decal", p.decal); p.decal = null; continue; }
      const U = p.decal.U, scale = Math.max(1, (dist * 0.02) / p.R);
      U.uProg.value = calm ? 0.6 : 1 - Math.pow(1 - u, 2); U.uScale.value = scale; U.uLift.value = 0.5 + (scale - 1) * 5 + dist * 0.0009; U.uAlpha.value = calm ? 1 - u : 1;
    }
    // labels
    for (const c of chips) {
      if (!c.used) continue;
      if (c.flow && tick > c.until) { dropChip(c); c.flow = false; continue; }
      v3.copy(c.pos).project(cam);
      const on = c.show && v3.z < 1 && Math.abs(v3.x) < 1.05 && Math.abs(v3.y) < 1.05;
      c.el.style.opacity = on ? 1 : 0;
      if (on) c.el.style.transform = `translate(-50%,-100%) translate(${((v3.x + 1) * w / 2).toFixed(1)}px,${((1 - v3.y) * h / 2).toFixed(1)}px)`;
    }
    st.ms = st.ms * 0.95 + (performance.now() - now) * 0.05;
  }

  // ---------------------------------------------------------------- public: the rest
  function setQuality(q) {
    st.quality = q === "low" ? "low" : "high";
    const n = st.quality === "low" ? NPTS / 2 : NPTS;
    for (const e of ents.values()) if (e.points) e.points.geometry.setDrawRange(0, n);
    for (const p of free.points) p.geometry.setDrawRange(0, n);
    fx.pointsPerEvent = n;
  }
  /**
   * A month has passed on the hub. Announcement labels are timed on the layer's own clock, which slows with the frame
   * rate, so on a slow machine or at 4x speed a label could outlive its news by months. Three months is the limit.
   */
  function month() { st.month = (st.month || 0) + 1; for (const c of chips) if (c.used && c.flow && st.month - (c.month || 0) >= 3) { dropChip(c); c.flow = false; } }
  function setPaused(on) { st.paused = !!on; group.visible = !on; layer.style.display = on ? "none" : ""; st.last = 0; }
  function clear() {
    for (const e of [...ents.values()]) freeEntity(e);
    for (const a of arcs) { a.live = false; a.mesh.visible = false; }
    for (const p of pulses) if (p.live) { p.live = false; give("decal", p.decal); p.decal = null; }
    for (const c of chips) dropChip(c);
    ships.count = 0;
  }
  function dispose() {
    clear(); st.disposed = true;
    if (renderer.render === wrapped) renderer.render = mapRender;
    group.removeFromParent(); layer.remove(); css.remove();
    group.traverse((o) => { if (o.geometry && o.geometry !== planeGeo) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    planeGeo.dispose();
  }
  /** Test helper: run the layer's clock forward by `seconds` without waiting for frames. */
  function warp(seconds) { for (let t = 0; t < seconds; t += 0.1) frame(0.1); }
  const fx = { warp, sync, flow, pulse, month, setQuality, setPaused, clear, dispose, pointsPerEvent: NPTS, ready: true,
    stats: () => ({ ready: !!st.scene, events: ents.size, arcs: arcs.filter((a) => a.live).length, pulses: pulses.filter((p) => p.live).length, updateMs: +st.ms.toFixed(3), quality: st.quality, calm }) };
  return fx;
}
