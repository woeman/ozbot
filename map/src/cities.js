import * as THREE from "three";
import { toXZ, mulberry } from "./geo.js";
import { makeFading, makeFadingDepth, chunkedInstances } from "./fade.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { B } from "./terrain.js";

const TOWER_COLS = ["#9fb8c8", "#c9d3da", "#b9a48a", "#7f98ab", "#dfe3e6", "#a9b4bd"];
const ROOF_COLS = ["#c46a4a", "#d9d2c4", "#8a8f96", "#b5785a", "#e2dccf"];

// A little house: cream walls under a hipped roof. The roof takes the instance colour (aTint = 1).
function houseGeo() {
  const parts = [];
  const paint = (g, hex, t) => {
    g = g.index ? g.toNonIndexed() : g; g.deleteAttribute("uv");
    const n = g.attributes.position.count, c = new THREE.Color(hex), col = new Float32Array(n * 3), tt = new Float32Array(n);
    for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; tt[i] = t; }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("aTint", new THREE.BufferAttribute(tt, 1)); return g;
  };
  parts.push(paint(new THREE.BoxGeometry(1, 0.6, 0.75).translate(0, 0.3, 0), "#ece2c8", 0));
  parts.push(paint(new THREE.ConeGeometry(0.78, 0.5, 4, 1).rotateY(Math.PI / 4).scale(1, 1, 0.78).translate(0, 0.85, 0), "#ffffff", 1));
  return mergeGeometries(parts);
}

export class Cities {
  constructor(scene, terrain) {
    this.scene = scene; this.T = terrain;
    this.group = new THREE.Group(); scene.add(this.group);
    this.fade = { value: new THREE.Vector2(900, 1700) };
    this.glow = { value: 1 };
    this.geo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    this.geo.deleteAttribute("uv");
    this.mat = makeFading(new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.1, emissive: 0x000000 }), this.fade, { windows: { glow: this.glow } });
    this.depth = makeFadingDepth(this.fade);
    this.house = houseGeo();
    this.houseMat = makeFading(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, flatShading: true, emissive: 0x000000 }), this.fade, { tint: true, windows: { glow: this.glow } });
    this.sets = [];
  }

  _land(x, z) {
    const k = this.T.indexAt(x, z);
    return k >= 0 && this.T.G.mask[k] > 150 && !this.T.lakeType[k];
  }

  rebuild(S) {
    for (const s of this.sets) s.dispose();
    this.sets = [];
    const C = S.cities, items = [], houses = [];
    this.fade.value.set(C.fadeStartKm, C.fadeEndKm);
    this.glow.value = C.windowGlow;
    const rnd = mulberry(99);
    const pick = (arr) => new THREE.Color(arr[Math.floor(rnd() * arr.length)]);
    const sc = C.scale;
    for (const p of this.T.G.places || []) {
      const [cx, cz] = toXZ(p.lon, p.lat);
      let towers = 0, suburbs = 0, cbdR = 3, subR = 20;
      if (p.tier === "metropolis") { towers = p.name === "Brisbane" ? C.brisbaneTowers : C.metroTowers; suburbs = C.suburbs * (p.name === "Brisbane" ? 0.7 : 1); cbdR = 4.5; subR = 30; }
      else if (p.tier === "capital") { towers = C.capitalTowers * (p.name === "Perth" || p.name === "Adelaide" ? 1.2 : 0.6); suburbs = C.suburbs * 0.35; cbdR = 3; subR = 16; }
      else if (p.tier === "city") { towers = 4; suburbs = C.townHouses * 4; cbdR = 2; subR = 7; }
      else { suburbs = C.townHouses; subR = 3.2; cbdR = 1; }
      // CBD towers: tall in the middle, falling away
      let placed = 0;
      for (let i = 0; i < towers * 4 && placed < towers; i++) {
        const r = Math.sqrt(-2 * Math.log(1 - rnd() * 0.999)) * cbdR * 0.55 * sc, a = rnd() * 6.283;
        const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
        if (!this._land(x, z)) continue;
        const y = this.T.heightAt(x, z);
        const f = Math.exp(-(r * r) / (2 * (cbdR * sc) ** 2));
        const h = C.towerHeightKm * sc * (0.25 + 0.75 * f) * (0.45 + rnd() * 0.75);
        const w = (0.45 + rnd() * 0.5) * sc;
        items.push({ x, y: y - 0.05, z, sx: w, sy: h, sz: w * (0.7 + rnd() * 0.6), rot: rnd() * 0.3, color: pick(TOWER_COLS) });
        placed++;
      }
      placed = 0;
      // suburbs: blocks snapped to a street grid (rotated per city) so they read as neighbourhoods
      const ga = rnd() * 0.8, gc = Math.cos(ga), gs = Math.sin(ga), cell = 1.35 * sc;
      const used = new Set();
      for (let i = 0; i < suburbs * 4 && placed < suburbs; i++) {
        const r = Math.sqrt(rnd()) * subR * sc, a = rnd() * 6.283;
        let u = Math.round((Math.cos(a) * r) / cell), v = Math.round((Math.sin(a) * r) / cell);
        if (Math.hypot(u, v) * cell < cbdR * sc * 0.6 && towers > 0) continue;
        if (used.has(u + "," + v)) continue; used.add(u + "," + v);
        const x = cx + (u * gc - v * gs) * cell, z = cz + (u * gs + v * gc) * cell;
        if (!this._land(x, z)) continue;
        const y = this.T.heightAt(x, z);
        const w = (0.55 + rnd() * 0.4) * sc * (p.tier === "town" ? 0.8 : 1);
        if (C.roofs) houses.push({ x, y: y - 0.05, z, sx: w * 0.9, sy: w * (0.8 + rnd() * 0.4), sz: w * 0.9, rot: -ga + (rnd() < 0.3 ? 1.57 : 0), color: pick(C.roofColours || ROOF_COLS) });
        else items.push({ x, y: y - 0.05, z, sx: w, sy: (0.25 + rnd() * 0.45) * sc, sz: w * (0.6 + rnd() * 0.5), rot: -ga, color: pick(ROOF_COLS) });
        placed++;
      }
    }
    // hamlets and farmsteads scattered through the settled country (Vassalia look)
    if (C.hamlets > 0) {
      const T = this.T, G = T.G, W = T.weights, N = T.N;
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
          const w = (0.55 + rnd() * 0.35) * sc * 1.15;
          houses.push({ x, y: T.heightAt(x, z) - 0.05, z, sx: w, sy: w * (0.8 + rnd() * 0.4), sz: w, rot: a0 + (rnd() < 0.5 ? 0 : 1.57), color: pick(C.roofColours || ROOF_COLS) });
        }
        made++;
      }
    }
    this.count = items.length + houses.length;
    if (items.length) this.sets.push(chunkedInstances(this.group, this.geo, this.mat, this.depth, items, this.fade, 500));
    if (houses.length) this.sets.push(chunkedInstances(this.group, this.house, this.houseMat, this.depth, houses, this.fade, 500));
  }
  update(camPos) { for (const s of this.sets) s.update(camPos); }
}

// ---------------- landmarks ----------------
// --- landmarks agent --- the Landmarks class moved to landmarks.js (zoom-scaling hero icons in one BatchedMesh)
export { Landmarks } from "./landmarks.js";
