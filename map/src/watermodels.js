// --- water agent ---
// Low-poly models for the water layer, in km at close-zoom "toy" scale (a farm tile is ~5 km, a gum ~2 km tall).
// Every model faces +Z, sits with its waterline / ground at y = 0 and is coloured per face.
import * as THREE from "three";
import { mulberry } from "./geo.js";
import { paint, mergeAll, box, cyl, cone, ico, disc } from "./waterkit.js";

const FOAM = "#f4f1e8";
// a V-shaped foam wake trailing behind the stern (z < 0), lying just above the water
function wake(len, w0, spread, z0 = 0) {
  const g = new THREE.BufferGeometry(), y = 0.012, hw = w0 / 2;
  const v = [];
  for (const sd of [-1, 1]) {   // two arms
    const ax = sd * hw, bx = sd * (hw + spread), cx = sd * (hw + spread * 0.75);
    v.push(ax, y, z0, bx, y, z0 - len, cx, y, z0 - len * 0.9);
    v.push(ax, y, z0, cx, y, z0 - len * 0.9, ax * 0.7, y, z0 - 0.08);
  }
  v.push(-hw * 0.6, y, z0, hw * 0.6, y, z0, 0, y, z0 - len * 0.55);    // churned centre
  g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  // make sure the faces point up
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);
  return paint(g, FOAM);
}
// a ship hull: a box with a pointed bow (z+)
function hull(w, h, l, col, bow = 0.18) {
  const g = new THREE.BoxGeometry(w, h, l, 1, 1, 2).toNonIndexed(), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i);
    if (z > l / 2 - 1e-4) p.setX(i, p.getX(i) * 0.12);
    else if (z > -1e-4 && z < 1e-4) { /* mid ring */ }
    if (z > l / 2 - 1e-4 && p.getY(i) < 0) p.setZ(i, z - l * bow * 0.6);
  }
  g.computeVertexNormals();
  return paint(g.translate(0, h / 2, 0), col);
}

export function bulkCarrierGeo(withWake = true) {
  const L = 2.4, W = 0.4, parts = [hull(W, 0.16, L, "#7a2a22"), paint(box(W * 0.98, 0.04, L * 0.9, 0, 0.16, -0.02), "#b8b2a6")];
  for (let i = 0; i < 7; i++) parts.push(paint(box(W * 0.7, 0.05, 0.2, 0, 0.2, -0.7 + i * 0.27), i % 2 ? "#8c3a2c" : "#7e3428"));   // hatch covers
  parts.push(paint(box(W * 0.9, 0.26, 0.26, 0, 0.18, -L * 0.42), "#efece4"), paint(box(W * 0.94, 0.04, 0.3, 0, 0.44, -L * 0.42), "#f6f3ec"));
  parts.push(paint(cyl(0.035, 0.04, 0.16, 6, 0, 0.44, -L * 0.47), "#2a2a2a"));
  for (let i = 0; i < 4; i++) parts.push(paint(box(0.025, 0.24, 0.025, 0, 0.2, -0.55 + i * 0.36), "#d8b23a"));                     // cranes
  if (withWake) parts.push(wake(L * 1.1, W, 0.5, -L / 2));
  return mergeAll(parts);
}
export function containerShipGeo() {
  const L = 2.7, W = 0.42, rnd = mulberry(77), parts = [hull(W, 0.15, L, "#2b3a4a"), paint(box(W, 0.03, L * 0.95, 0, 0.15, 0), "#b03a2a")];
  const cols = ["#b8413a", "#3f6f9f", "#d8a23a", "#4f7f4f", "#d0d0cc", "#8a5a3a", "#2f4f8f", "#e07a30"];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) {
    const h = 0.08 + Math.floor(rnd() * 3) * 0.05;
    parts.push(paint(box(W * 0.46, h, 0.21, (j - 0.5) * W * 0.48, 0.18, -0.9 + i * 0.235), cols[Math.floor(rnd() * cols.length)]));
  }
  parts.push(paint(box(W * 0.9, 0.3, 0.22, 0, 0.18, -L * 0.4), "#f2efe8"), paint(cyl(0.04, 0.045, 0.14, 6, 0, 0.48, -L * 0.45), "#c03a2a"));
  parts.push(wake(L * 1.2, W, 0.55, -L / 2));
  return mergeAll(parts);
}
export function tankerGeo(withWake = true) {
  const L = 2.3, W = 0.4, parts = [hull(W, 0.15, L, "#2a2a30"), paint(box(W, 0.03, L * 0.92, 0, 0.15, 0), "#7a8a6a")];
  parts.push(paint(box(0.05, 0.05, L * 0.75, 0, 0.18, 0.05), "#c8c2b6"));
  for (let i = 0; i < 4; i++) parts.push(paint(cyl(0.08, 0.08, 0.06, 8, 0, 0.17, -0.5 + i * 0.4), "#d8d2c4"));                       // LNG domes
  parts.push(paint(box(W * 0.9, 0.28, 0.22, 0, 0.18, -L * 0.42), "#f2efe8"), paint(cyl(0.035, 0.04, 0.14, 6, 0, 0.46, -L * 0.46), "#2a2a2a"));
  if (withWake) parts.push(wake(L * 1.1, W, 0.5, -L / 2));
  return mergeAll(parts);
}
export function ferryGeo() {           // Sydney First Fleet / Freshwater ferry: green hull, cream cabins, yellow trim
  const L = 0.8, W = 0.2, parts = [hull(W, 0.07, L, "#2f6a3a", 0.1)];
  parts.push(paint(box(W * 0.94, 0.09, L * 0.7, 0, 0.07, 0), "#efe4c4"), paint(box(W * 0.98, 0.02, L * 0.74, 0, 0.16, 0), "#d8b23a"));
  parts.push(paint(box(W * 0.6, 0.06, L * 0.3, 0, 0.18, 0), "#efe4c4"), paint(cyl(0.02, 0.025, 0.08, 6, 0, 0.24, 0), "#2f6a3a"));
  parts.push(wake(L * 1.3, W, 0.22, -L / 2));
  return mergeAll(parts);
}
export function catGeo() {             // CityCat / fast ferry catamaran
  const L = 0.55, W = 0.2, parts = [];
  for (const s of [-1, 1]) parts.push(hull(0.05, 0.05, L, "#2a5a8a", 0.25).translate(s * 0.075, 0, 0));
  parts.push(paint(box(W, 0.07, L * 0.62, 0, 0.05, -0.02), "#f0f0ec"), paint(box(W * 0.92, 0.02, L * 0.5, 0, 0.12, -0.04), "#2a5a8a"));
  parts.push(wake(L * 1.6, W, 0.28, -L / 2));
  return mergeAll(parts);
}
export function carFerryGeo() {        // Spirit of Tasmania: red hull band, white superstructure
  const L = 1.7, W = 0.3, parts = [hull(W, 0.13, L, "#c02a2a", 0.12)];
  parts.push(paint(box(W * 0.96, 0.2, L * 0.78, 0, 0.13, -0.05), "#f4f2ee"), paint(box(W * 0.86, 0.08, L * 0.5, 0, 0.33, -0.12), "#f4f2ee"));
  parts.push(paint(box(W * 0.98, 0.03, L * 0.78, 0, 0.2, -0.05), "#2a3a6a"), paint(box(0.08, 0.1, 0.12, 0, 0.41, -0.45), "#c02a2a"));
  parts.push(wake(L * 1.2, W, 0.4, -L / 2));
  return mergeAll(parts);
}
export function trawlerGeo() {
  const L = 0.45, W = 0.13, parts = [hull(W, 0.06, L, "#e8e4da", 0.15)];
  parts.push(paint(box(W * 0.8, 0.08, 0.14, 0, 0.06, 0.08), "#f4f1ea"), paint(box(W * 0.86, 0.015, 0.16, 0, 0.14, 0.08), "#3a6f9f"));
  parts.push(paint(cyl(0.008, 0.01, 0.26, 4, 0, 0.06, -0.04), "#3a3a3a"));
  for (const s of [-1, 1]) parts.push(paint(cyl(0.005, 0.006, 0.22, 3, 0, 0, 0).rotateZ(s * 0.9).translate(s * 0.08, 0.18, -0.06), "#3a3a3a"));   // outriggers
  parts.push(wake(L * 1.2, W, 0.12, -L / 2));
  return mergeAll(parts);
}
export function yachtGeo() {
  const L = 0.32, W = 0.09, parts = [hull(W, 0.04, L, "#f6f4ee", 0.3)];
  parts.push(paint(box(W * 0.6, 0.03, 0.1, 0, 0.04, -0.02), "#dcd6c6"));
  parts.push(paint(cyl(0.004, 0.005, 0.48, 3, 0, 0.04, 0.03), "#9a9a9a"));
  const sail = new THREE.BufferGeometry();
  sail.setAttribute("position", new THREE.Float32BufferAttribute([0, 0.08, 0.03, 0, 0.5, 0.035, 0, 0.08, -0.14, 0, 0.08, 0.03, 0, 0.08, -0.14, 0, 0.5, 0.035,
    0, 0.08, 0.05, 0, 0.42, 0.04, 0, 0.08, 0.16, 0, 0.08, 0.05, 0, 0.08, 0.16, 0, 0.42, 0.04], 3));
  sail.computeVertexNormals();
  parts.push(paint(sail, "#fbfaf4"));
  parts.push(wake(L * 1.1, W, 0.07, -L / 2));
  return mergeAll(parts);
}
export function mooredYachtGeo() { return yachtGeo(); }
export function paddleSteamerGeo() {   // PS Adelaide / Pevensey: white two-deck, red trim, twin stacks, side wheels
  const L = 0.7, W = 0.18, parts = [hull(W, 0.05, L, "#efe8d8", 0.08)];
  parts.push(paint(box(W * 0.98, 0.08, L * 0.8, 0, 0.05, 0), "#f4efe2"), paint(box(W * 1.02, 0.015, L * 0.84, 0, 0.13, 0), "#a03a2a"));
  parts.push(paint(box(W * 0.8, 0.06, L * 0.5, 0, 0.145, -0.04), "#f4efe2"), paint(box(W * 0.84, 0.012, L * 0.54, 0, 0.205, -0.04), "#a03a2a"));
  for (const s of [-1, 1]) {
    parts.push(paint(cyl(0.014, 0.014, 0.17, 6, s * 0.03, 0.2, 0.08), "#2a2a2a"));
    parts.push(paint(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 10).rotateZ(Math.PI / 2).translate(s * (W / 2 + 0.015), 0.06, 0.02), "#a03a2a"));
  }
  parts.push(wake(L * 0.9, W, 0.12, -L / 2));
  return mergeAll(parts);
}
export function houseboatGeo() {
  const L = 0.42, W = 0.15, parts = [paint(box(W, 0.035, L, 0, 0, 0), "#d8d4cc")];
  parts.push(paint(box(W * 0.9, 0.08, L * 0.7, 0, 0.035, -0.03), "#f2eee4"), paint(box(W * 1.04, 0.018, L * 0.8, 0, 0.115, -0.03), "#3f6f8f"));
  parts.push(wake(L * 0.8, W, 0.08, -L / 2));
  return mergeAll(parts);
}
export function tugGeo() {
  const L = 0.32, W = 0.12, parts = [hull(W, 0.06, L, "#c8402a", 0.2), paint(box(W * 0.7, 0.08, 0.12, 0, 0.06, 0.03), "#f2efe8"), paint(cyl(0.02, 0.02, 0.06, 6, 0, 0.14, 0), "#2a2a2a")];
  parts.push(wake(L * 1.4, W, 0.12, -L / 2));
  return mergeAll(parts);
}

// ---------------- marine life ----------------
export function whaleGeo() {           // humpback: dark grey back, pale belly, long white pectoral fins, fluke
  const parts = [];
  const body = new THREE.SphereGeometry(0.17, 10, 6).scale(1, 0.85, 4.4);
  parts.push(paint(body, (x, y) => (y < -0.05 ? "#c9ccce" : "#3c4248")));
  for (const s of [-1, 1]) parts.push(paint(new THREE.BoxGeometry(0.36, 0.015, 0.09).translate(s * 0.22, 0, 0).rotateZ(s * -0.35).rotateY(s * -0.5).translate(0, -0.06, 0.28), "#e2e4e2"));
  parts.push(paint(new THREE.BoxGeometry(0.42, 0.02, 0.12).translate(0, 0, -0.78), "#33383e"));                 // fluke
  parts.push(paint(cone(0.03, 0.06, 4, 0, 0.12, -0.25), "#3c4248"));                                          // dorsal hump
  return mergeAll(parts);
}
export function spoutGeo() {           // a misty blow above the head
  return mergeAll([paint(new THREE.ConeGeometry(0.1, 0.5, 6, 1, true).rotateX(Math.PI).translate(0, 0.25, 0), "#f2f6f8"), paint(ico(0.12, 0, 0.5, 0, 1.2, 0.8, 1.2), "#f6f8fa")]);
}
export function splashGeo() {          // white water ring where a breaching whale lands
  const rnd = mulberry(31), parts = [paint(disc(0.5, 12, 0.01), "#f4f6f4")];
  for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.28; parts.push(paint(ico(0.09, Math.cos(a) * 0.4, 0.06 + rnd() * 0.08, Math.sin(a) * 0.4, 1, 1.6, 1), "#f8faf8")); }
  return mergeAll(parts);
}
export function dolphinGeo() {
  return mergeAll([
    paint(new THREE.SphereGeometry(0.035, 7, 4).scale(1, 0.9, 4.2), (x, y) => (y < -0.01 ? "#c8ccd0" : "#6a7480")),
    paint(cone(0.018, 0.045, 3, 0, 0.02, -0.02).rotateX(-0.4), "#5a6470"),
    paint(new THREE.BoxGeometry(0.09, 0.006, 0.03).translate(0, 0, -0.15), "#5a6470"),
  ]);
}
export function turtleGeo() {
  return mergeAll([
    paint(new THREE.SphereGeometry(0.06, 7, 3, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.45, 1.25), "#6a6a3a"),
    paint(ico(0.022, 0, 0.005, 0.085), "#8a8a5a"),
    ...[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([s, f]) => paint(new THREE.BoxGeometry(0.06, 0.006, 0.025).translate(s * 0.06, 0, f * 0.04).rotateY(s * f * 0.5), "#7a7a4a")),
  ]);
}
export function penguinGeo() {        // little (fairy) penguins, a waddling group of three
  const parts = [];
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 0.05, z = (i % 2) * 0.04;
    parts.push(paint(new THREE.SphereGeometry(0.022, 6, 4).scale(1, 1.5, 1).translate(x, 0.033, z), (xx, y, zz) => (zz > z + 0.006 ? "#f2f2f0" : "#3a4a6a")));
    parts.push(paint(ico(0.014, x, 0.072, z + 0.004), "#3a4a6a"));
  }
  return mergeAll(parts);
}

// ---------------- static coastal props ----------------
export function lighthouseGeo(col = "#f6f3ec", band = null) {
  const parts = [paint(cyl(0.07, 0.11, 0.62, 8, 0, 0), col)];
  if (band) parts.push(paint(cyl(0.085, 0.092, 0.12, 8, 0, 0.28), band));
  parts.push(paint(cyl(0.1, 0.1, 0.025, 8, 0, 0.62), "#3a3a3a"), paint(cyl(0.06, 0.06, 0.09, 8, 0, 0.645), "#f4d880"));
  parts.push(paint(new THREE.SphereGeometry(0.065, 8, 3, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 0.735, 0), "#a83a2a"));
  parts.push(paint(box(0.28, 0.11, 0.18, 0.24, 0, 0.06), "#f4f1ea"), paint(new THREE.ConeGeometry(0.21, 0.09, 4).rotateY(Math.PI / 4).scale(1, 1, 0.65).translate(0.24, 0.155, 0.06), "#b04a32"));
  parts.push(paint(box(0.2, 0.08, 0.15, -0.2, 0, -0.1), "#f4f1ea"), paint(new THREE.ConeGeometry(0.15, 0.07, 4).rotateY(Math.PI / 4).scale(1, 1, 0.7).translate(-0.2, 0.115, -0.1), "#b04a32"));
  return mergeAll(parts);
}
export function surfClubGeo() {       // surf life saving club, red-and-yellow flags, a lifeguard tower and umbrellas
  const parts = [paint(box(0.4, 0.12, 0.2, 0, 0, -0.18), "#eae2cc"), paint(box(0.42, 0.02, 0.22, 0, 0.12, -0.18), "#3a6f9f")];
  for (const x of [-0.3, 0.3]) {
    parts.push(paint(cyl(0.004, 0.004, 0.16, 3, x, 0, 0.12), "#e0e0e0"));
    parts.push(paint(box(0.002, 0.04, 0.07, x, 0.12, 0.155), (xx, y) => (y > 0.14 ? "#d8302a" : "#f2d03a")));
  }
  parts.push(paint(box(0.05, 0.1, 0.05, 0.12, 0, 0.04), "#f2d03a"), paint(box(0.07, 0.015, 0.07, 0.12, 0.1, 0.04), "#d8302a"));
  const umb = ["#d8302a", "#3a7fbf", "#f2d03a", "#2f9f6f", "#f08a3a"];
  for (let i = 0; i < 5; i++) parts.push(paint(cone(0.035, 0.015, 6, -0.25 + i * 0.12, 0.05, 0.25 + (i % 2) * 0.05), umb[i]), paint(cyl(0.002, 0.002, 0.05, 3, -0.25 + i * 0.12, 0, 0.25 + (i % 2) * 0.05), "#dddddd"));
  return mergeAll(parts);
}
// jetty: unit length 1 along +Z (scale z for its length), deck on piles, a shed at the end
export function jettyGeo() {
  const parts = [paint(box(0.05, 0.02, 1, 0, 0.06, 0.5), "#b89a72")];
  for (let i = 0; i <= 10; i++) for (const s of [-1, 1]) parts.push(paint(box(0.008, 0.08, 0.008, s * 0.02, -0.02, i * 0.1), "#6a5a48"));
  parts.push(paint(box(0.09, 0.02, 0.06, 0, 0.06, 0.97), "#b89a72"));
  return mergeAll(parts);
}
export function jettyEndGeo() {       // Busselton: the underwater observatory / little train shed at the end
  return mergeAll([paint(box(0.14, 0.03, 0.12, 0, 0.06, 0), "#b89a72"), paint(cyl(0.05, 0.05, 0.12, 8, 0.0, 0.09, 0), "#e8d8c0"), paint(cone(0.06, 0.04, 8, 0, 0.21, 0), "#b04a32")]);
}
export function marinaGeo() {         // pontoons with rows of moored yachts and a clubhouse
  const rnd = mulberry(91), parts = [paint(box(0.04, 0.012, 0.9, 0, 0.02, 0), "#e0d8c8")];
  for (let r = 0; r < 4; r++) {
    const z = -0.36 + r * 0.24;
    parts.push(paint(box(0.7, 0.01, 0.03, 0, 0.02, z), "#e0d8c8"));
    for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) {
      if (rnd() < 0.15) continue;
      const x = -0.3 + i * 0.12, zz = z + sd * 0.06;
      parts.push(paint(box(0.035, 0.022, 0.09, x, 0.012, zz), rnd() < 0.8 ? "#f6f4ee" : "#2a3a5a"), paint(cyl(0.002, 0.002, 0.16, 3, x, 0.03, zz), "#c8c8c8"));
    }
  }
  parts.push(paint(box(0.22, 0.08, 0.14, 0.45, 0.0, 0.3), "#f0ece2"), paint(box(0.24, 0.015, 0.16, 0.45, 0.08, 0.3), "#3a6f9f"));
  return mergeAll(parts);
}
export function weirGeo() {           // weir / lock: concrete wall across the river with gates and a lock chamber
  const parts = [paint(box(1.2, 0.08, 0.08, 0, -0.02, 0), "#c8c4b8")];
  for (let i = 0; i < 6; i++) parts.push(paint(box(0.04, 0.14, 0.1, -0.5 + i * 0.2, -0.02, 0), "#9a968c"));
  parts.push(paint(box(0.12, 0.03, 0.4, 0.62, -0.02, 0), "#b8b4a8"), paint(box(0.2, 0.08, 0.12, 0.8, 0, 0.12), "#e8e2d2"), paint(box(0.22, 0.015, 0.14, 0.8, 0.08, 0.12), "#a03a2a"));
  parts.push(paint(box(1.0, 0.012, 0.12, 0, -0.025, -0.08), "#f2f0e8"));      // white water spilling over
  return mergeAll(parts);
}
export function redGumGeo(seed) {      // river red gum: pale mottled trunk, broad spreading crown
  const rnd = mulberry(seed), parts = [];
  const h = 0.9 + rnd() * 0.5;
  parts.push(paint(cyl(0.05, 0.09, h * 0.55, 4, 0, 0), "#d9d2c2"));
  parts.push(paint(cyl(0.025, 0.04, h * 0.35, 3, 0, 0, 0).rotateZ(0.6).translate(0.08, h * 0.45, 0), "#cfc6b4"));
  parts.push(paint(ico(0.42, 0.12, h * 0.75, 0, 1.25, 0.55, 1.1), "#5f7a4a"), paint(ico(0.3, -0.22, h * 0.68, 0.12, 1.2, 0.55, 1.1), "#6a8352"));
  return mergeAll(parts);
}
export function mangroveGeo(seed) {    // a clump of mangroves: dark glossy domes on stilt roots, at the waterline
  const rnd = mulberry(seed), parts = [];
  for (let i = 0; i < 5; i++) {
    const x = (rnd() - 0.5) * 1.2, z = (rnd() - 0.5) * 0.7, r = 0.18 + rnd() * 0.12;
    parts.push(paint(ico(r, x, r * 0.65 + 0.06, z, 1.3, 0.7, 1.3), i % 2 ? "#3f5f3a" : "#4a6a40"));
    parts.push(paint(cone(r * 0.6, 0.1, 4, x, -0.02, z), "#5a4a3a"));
  }
  return mergeAll(parts);
}
export function cayGeo(seed) {         // coral cay: white sand rim, green pisonia top, a reef-flat halo
  const rnd = mulberry(seed), parts = [];
  parts.push(paint(disc(0.62, 10, 0.004, 1.3, 1), "#bfe9dc"));
  parts.push(paint(cyl(0.34, 0.42, 0.04, 9, 0, 0).scale(1.25, 1, 1), "#f2ecd8"));
  parts.push(paint(ico(0.26, 0.02, 0.06, 0, 1.25, 0.35, 1), "#4f7f45"));
  if (rnd() < 0.6) parts.push(paint(ico(0.12, 0.18, 0.1, -0.08, 1, 0.8, 1), "#3f6f3a"));
  return mergeAll(parts);
}
export function sealsGeo() {           // fur seals hauled out on a granite rock
  const rnd = mulberry(23), parts = [paint(ico(0.3, 0, 0.02, 0, 1.4, 0.35, 1.1), "#8a8680"), paint(ico(0.18, 0.32, 0, 0.12, 1.3, 0.3, 1), "#7a766f")];
  for (let i = 0; i < 9; i++) {
    const a = rnd() * 6.28, d = rnd() * 0.3;
    parts.push(paint(new THREE.SphereGeometry(0.03, 5, 3).scale(1, 0.8, 2).rotateY(rnd() * 3).translate(Math.cos(a) * d, 0.09, Math.sin(a) * d * 0.7), "#5a4a3e"));
  }
  return mergeAll(parts);
}
export function koalaTreeGeo(seed) {    // manna gum with a koala in the fork
  const rnd = mulberry(seed), h = 1.2 + rnd() * 0.4;
  return mergeAll([
    paint(cyl(0.04, 0.07, h * 0.6, 4, 0, 0), "#d6cfc0"),
    paint(ico(0.36, 0, h * 0.82, 0, 1.1, 0.75, 1.1), "#6b8458"), paint(ico(0.24, 0.2, h * 0.7, -0.1, 1, 0.7, 1), "#5f7a4e"),
    paint(ico(0.05, 0.05, h * 0.55, 0.05, 1, 1.2, 1), "#8a8a88"), paint(ico(0.03, 0.05, h * 0.62, 0.07), "#9a9a98"),
  ]);
}
function roo(x, z, rot, s = 1, col = "#a07a5a") {
  const c = Math.cos(rot), sn = Math.sin(rot), at = (dx, dz) => [x + (c * dx + sn * dz) * s, z + (-sn * dx + c * dz) * s];
  const [hx, hz] = at(0, 0.09), [tx, tz] = at(0, -0.13);
  return [
    paint(box(0.06, 0.16, 0.08).rotateX(0.35).rotateY(rot).scale(s, s, s).translate(x, 0, z), col),
    paint(box(0.04, 0.045, 0.06).rotateY(rot).scale(s, s, s).translate(hx, 0.17 * s, hz), col),
    paint(new THREE.ConeGeometry(0.02, 0.17, 3).rotateX(-1.25).rotateY(rot).scale(s, s, s).translate(tx, 0.04 * s, tz), "#8f6c50"),
  ];
}
export function rooMobGeo(seed, grey = false) {   // a mob of eastern greys / red kangaroos grazing
  const rnd = mulberry(seed), parts = [], col = grey ? "#8a8278" : "#a07a5a";
  const n = 6 + Math.floor(rnd() * 5);
  for (let i = 0; i < n; i++) parts.push(...roo((rnd() - 0.5) * 1.1, (rnd() - 0.5) * 0.8, rnd() * 6.28, 0.8 + rnd() * 0.5, col));
  return mergeAll(parts);
}
export function emuGeo(seed) {
  const rnd = mulberry(seed), parts = [];
  for (let i = 0; i < 3 + Math.floor(rnd() * 3); i++) {
    const x = (rnd() - 0.5) * 0.8, z = (rnd() - 0.5) * 0.6, r = rnd() * 6.28;
    parts.push(paint(new THREE.OctahedronGeometry(0.07, 0).scale(1.3, 0.85, 1).rotateY(r).translate(x, 0.14, z), "#5a4e44"));
    parts.push(paint(cyl(0.012, 0.015, 0.12, 3, x + Math.cos(r) * 0.06, 0.15, z - Math.sin(r) * 0.06), "#4a4038"));
    parts.push(paint(cyl(0.008, 0.008, 0.1, 3, x, 0, z), "#6a5a4a"));
  }
  return mergeAll(parts);
}
export function crocGeo(seed) {        // saltwater crocodiles basking on a mud bank
  const rnd = mulberry(seed), parts = [paint(ico(0.35, 0, -0.06, 0, 1.6, 0.25, 1), "#8a7a5a")];
  for (let i = 0; i < 2 + Math.floor(rnd() * 2); i++) {
    const x = (rnd() - 0.5) * 0.5, z = (rnd() - 0.5) * 0.3, r = rnd() * 6.28, c = Math.cos(r), s = Math.sin(r);
    parts.push(paint(box(0.05, 0.025, 0.22).rotateY(r).translate(x, 0.0, z), "#4a4f34"));
    parts.push(paint(new THREE.ConeGeometry(0.022, 0.16, 4).rotateX(-Math.PI / 2).rotateY(r).translate(x - s * 0.18, 0.012, z - c * 0.18), "#454a30"));
    parts.push(paint(box(0.035, 0.02, 0.08).rotateY(r).translate(x + s * 0.14, 0.003, z + c * 0.14), "#4a4f34"));
  }
  return mergeAll(parts);
}
export function pelicansGeo(seed) {    // a raft of pelicans on the water
  const rnd = mulberry(seed), parts = [];
  for (let i = 0; i < 7; i++) {
    const x = (rnd() - 0.5) * 0.7, z = (rnd() - 0.5) * 0.5, r = rnd() * 0.8 + 1.0;
    parts.push(paint(new THREE.SphereGeometry(0.035, 6, 3).scale(1, 0.7, 1.6).rotateY(r).translate(x, 0.02, z), "#f6f6f2"));
    parts.push(paint(box(0.012, 0.012, 0.06).rotateY(r).translate(x + Math.sin(r) * 0.06, 0.04, z + Math.cos(r) * 0.06), "#e8c060"));
    parts.push(paint(box(0.05, 0.006, 0.04).rotateY(r).translate(x, 0.035, z), "#2a2a2a"));
  }
  return mergeAll(parts);
}
export function brolgasGeo(seed) {     // a dancing pair of brolgas (grey cranes with red heads)
  const rnd = mulberry(seed), parts = [];
  for (let i = 0; i < 2 + Math.floor(rnd() * 3); i++) {
    const x = (rnd() - 0.5) * 0.5, z = (rnd() - 0.5) * 0.4;
    parts.push(paint(new THREE.OctahedronGeometry(0.05, 0).scale(1, 0.8, 1.5).translate(x, 0.14, z), "#a8acb0"));
    parts.push(paint(cyl(0.006, 0.008, 0.08, 3, x, 0.16, z + 0.05), "#a8acb0"), paint(ico(0.014, x, 0.245, z + 0.055), "#c03a2a"));
    parts.push(paint(cyl(0.004, 0.004, 0.11, 3, x, 0, z), "#5a5a5a"));
    if (i % 2) for (const s of [-1, 1]) parts.push(paint(new THREE.BoxGeometry(0.13, 0.005, 0.05).translate(s * 0.08, 0, 0).rotateZ(s * 0.6).translate(x, 0.17, z), "#9a9ea2"));
  }
  return mergeAll(parts);
}
export function steamerJettyGeo() {    // a wharf with a paddle-steamer shed (Echuca / Mannum)
  return mergeAll([paint(box(0.5, 0.03, 0.12, 0, 0.05, 0), "#9a7a58"), paint(box(0.22, 0.1, 0.14, 0.12, 0.08, -0.12), "#c8b89a"), paint(new THREE.ConeGeometry(0.18, 0.06, 4).rotateY(Math.PI / 4).scale(1, 1, 0.75).translate(0.12, 0.21, -0.12), "#8a8f96")]);
}
