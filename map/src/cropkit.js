// --- crops agent ---
// Low-poly models for the crop districts. Each kit is one merged geometry; the parts an instance shows are picked
// by bit flags (aPart), so a whole family of buildings or machines is one instanced draw.
//   buildings: 0 sugar mill, 1 cotton gin, 2 hop kilns (oast houses), 3 dairy, 4 packing shed, 5 grain receival site
//   machines:  0 cotton modules, 1 cotton picker, 2 header + chaser bin, 3 rice straw bales
//   herd:      0 a mob of dairy cows (Holstein-Friesians with a few Jerseys)
//   train:     0 cane loco, 1 cane bin
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { mulberry } from "./geo.js";

// paint a part: flat colour, part bit (-1 = always), phase (0 always, 1 in the instance window, 2 outside it,
// 3 in the second window), anim (1 steam puff around centre c, 2 drives with the harvest front)
export function pp(geo, hex, part = -1, phase = 0, anim = 0, c = null) {
  geo = geo.index ? geo.toNonIndexed() : geo;
  for (const a of Object.keys(geo.attributes)) if (a !== "position" && a !== "normal") geo.deleteAttribute(a);
  if (!geo.attributes.normal) geo.computeVertexNormals();
  const n = geo.attributes.position.count, col = new THREE.Color(hex);
  const C = new Float32Array(n * 3), P = new Float32Array(n).fill(part), H = new Float32Array(n).fill(phase), A = new Float32Array(n).fill(anim), AC = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { C[i * 3] = col.r; C[i * 3 + 1] = col.g; C[i * 3 + 2] = col.b; if (c) { AC[i * 3] = c[0]; AC[i * 3 + 1] = c[1]; AC[i * 3 + 2] = c[2]; } }
  geo.setAttribute("color", new THREE.BufferAttribute(C, 3));
  geo.setAttribute("aPart", new THREE.BufferAttribute(P, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(H, 1));
  geo.setAttribute("aAnim", new THREE.BufferAttribute(A, 1));
  geo.setAttribute("aC", new THREE.BufferAttribute(AC, 3));
  return geo;
}
// boxes without a bottom face
const box = (w, h, d, x = 0, y = 0, z = 0) => {
  const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(), p = g.attributes.position, keep = [];
  for (let f = 0; f < 6; f++) { if (f === 3) continue; for (let v = f * 6; v < f * 6 + 6; v++) keep.push(p.getX(v), p.getY(v), p.getZ(v)); }
  const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.BufferAttribute(new Float32Array(keep), 3)); o.computeVertexNormals();
  return o.translate(x, y + h / 2, z);
};
const cyl = (r, h, seg, x = 0, y = 0, z = 0, open = true) => new THREE.CylinderGeometry(r, r, h, seg, 1, open).translate(x, y + h / 2, z);
const gable = (w, h, d, x, y, z) => new THREE.CylinderGeometry(d * 0.6, d * 0.6, w, 3, 1, true).rotateZ(Math.PI / 2).scale(1, h / (d * 0.6) / 1.5, 0.95).translate(x, y, z);
const merge = (parts) => mergeGeometries(parts);

export function buildingKit() {
  const P = [], rnd = mulberry(55);
  // 0 sugar mill: crushing house, boiler house, two stacks, steam, bagasse heap, molasses tanks, cane yard full of bins
  P.push(pp(box(0.9, 0.42, 0.55, 0, -0.03, 0), "#c9c3b4", 0), pp(gable(0.92, 0.18, 0.55, 0, 0.42, 0), "#8e989c", 0));
  P.push(pp(box(0.55, 0.62, 0.42, 0.68, -0.03, -0.05), "#b5aea0", 0), pp(box(0.57, 0.04, 0.44, 0.68, 0.59, -0.05), "#7f878a", 0));
  for (const [x, z] of [[0.82, 0.12], [0.6, 0.12]]) {
    P.push(pp(cyl(0.05, 0.55, 7, x, 0.55, z), "#d8d2c4", 0), pp(cyl(0.05, 0.28, 7, x, 1.1, z), "#b04a34", 0), pp(cyl(0.052, 0.06, 7, x, 1.36, z), "#f0ece2", 0));
    for (let i = 0; i < 4; i++) { const c = [x, 1.44 + i * 0.1, z]; P.push(pp(new THREE.IcosahedronGeometry(0.05 + i * 0.018, 0).translate(...c), "#f4f2ee", 0, 1, 1, c)); }
  }
  P.push(pp(new THREE.ConeGeometry(0.4, 0.3, 7, 1, true).scale(1.4, 1, 1).translate(-0.85, 0.12, 0.45), "#d9caa0", 0));   // bagasse
  for (let i = 0; i < 2; i++) P.push(pp(cyl(0.13, 0.26, 8, -0.5 + i * 0.3, -0.03, -0.5, false), "#6a5a4a", 0));          // molasses
  for (let i = 0; i < 10; i++) { const x = -0.9 + (i % 5) * 0.12, z = -0.05 + Math.floor(i / 5) * 0.12 + 0.55;
    P.push(pp(box(0.08, 0.05, 0.05, x, -0.01, z), i % 3 ? "#5c6a48" : "#8a6a3a", 0)); }
  P.push(pp(box(1.2, 0.012, 0.3, -0.45, -0.02, 0.62), "#7a7268", 0));   // yard sidings
  // 1 cotton gin: gin house with cyclones, module pad, lint bales, seed heap
  P.push(pp(box(0.8, 0.34, 0.45, 0, -0.03, 0), "#d6d1c4", 1), pp(gable(0.82, 0.12, 0.45, 0, 0.34, 0), "#9aa3a6", 1));
  for (let i = 0; i < 3; i++) P.push(pp(new THREE.ConeGeometry(0.05, 0.14, 6, 1, true).rotateX(Math.PI).translate(-0.25 + i * 0.25, 0.52, 0.1), "#c9cfd2", 1), pp(cyl(0.05, 0.05, 6, -0.25 + i * 0.25, 0.52, 0.1), "#c9cfd2", 1));
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) {   // round modules on the pad: yellow, a few pink
    const pink = rnd() < 0.2;
    P.push(pp(cyl(0.045, 0.07, 6, 0, -0.035, 0).rotateZ(Math.PI / 2).translate(-0.6 + i * 0.12, 0.04, 0.45 + r * 0.13), pink ? "#e48aa8" : "#e8c64a", 1, 1));
  }
  for (let i = 0; i < 6; i++) P.push(pp(box(0.07, 0.05, 0.12, 0.55 + (i % 3) * 0.08, -0.01, -0.45 + Math.floor(i / 3) * 0.14), "#f1efe8", 1));
  P.push(pp(new THREE.ConeGeometry(0.2, 0.14, 6, 1, true).scale(1.5, 1, 1).translate(0.65, 0.05, 0.3), "#efe6cc", 1));
  // 2 hop kilns: three oast towers with pyramid roofs and white cowls, a long kiln barn
  P.push(pp(box(0.7, 0.18, 0.24, 0, -0.03, 0.16), "#b06a4a", 2), pp(gable(0.72, 0.1, 0.24, 0, 0.18, 0.16), "#5f5a56", 2));
  for (let i = 0; i < 3; i++) {
    const x = -0.24 + i * 0.24;
    P.push(pp(box(0.16, 0.26, 0.16, x, -0.03, -0.08), "#a8583c", 2));
    P.push(pp(new THREE.ConeGeometry(0.13, 0.2, 4, 1, true).rotateY(Math.PI / 4).translate(x, 0.33, -0.08), "#6a5f58", 2));
    P.push(pp(box(0.05, 0.06, 0.05, x, 0.43, -0.08), "#f2efe8", 2), pp(new THREE.ConeGeometry(0.045, 0.05, 4, 1, true).rotateY(Math.PI / 4).translate(x, 0.515, -0.08), "#f2efe8", 2));
  }
  // 3 dairy: rotary shed, vat room, feed silo, hay shed, concrete yard
  P.push(pp(cyl(0.18, 0.1, 10, 0, -0.03, 0), "#e8e4da", 3), pp(new THREE.ConeGeometry(0.21, 0.08, 10, 1, true).translate(0, 0.11, 0), "#8e989c", 3));
  P.push(pp(box(0.2, 0.12, 0.14, 0.28, -0.03, 0.05), "#ece8dc", 3), pp(cyl(0.05, 0.36, 8, -0.24, -0.03, -0.12), "#6f8f9a", 3));
  P.push(pp(box(0.34, 0.16, 0.18, -0.05, -0.03, 0.34), "#9aa0a2", 3));
  for (let i = 0; i < 6; i++) P.push(pp(cyl(0.035, 0.05, 6, 0, -0.025, 0).rotateZ(Math.PI / 2).translate(-0.17 + i * 0.07, 0.04, 0.34), "#d8b45a", 3));
  P.push(pp(box(0.4, 0.006, 0.22, 0.05, -0.02, -0.25), "#b8b2a6", 3));
  // 4 packing shed: big white shed, cool rooms, bins
  P.push(pp(box(0.6, 0.18, 0.34, 0, -0.03, 0), "#e6e4de", 4), pp(gable(0.62, 0.07, 0.34, 0, 0.18, 0), "#c2c8ca", 4));
  P.push(pp(box(0.25, 0.14, 0.22, 0.42, -0.03, 0.05), "#f2f1ec", 4));
  for (let i = 0; i < 8; i++) P.push(pp(box(0.04, 0.04, 0.04, -0.25 + (i % 4) * 0.06, -0.01, 0.26 + Math.floor(i / 4) * 0.06), "#3f6ea0", 4));
  // 5 grain receival site: concrete silos, head house, steel bins, tarped bunkers (Nov-Apr)
  for (let i = 0; i < 6; i++) P.push(pp(cyl(0.065, 0.55, 8, -0.2 + (i % 3) * 0.13, -0.03, -0.07 + Math.floor(i / 3) * 0.13), "#d8d2c6", 5));
  P.push(pp(box(0.12, 0.72, 0.12, -0.36, -0.03, 0), "#cfc9bc", 5), pp(box(0.32, 0.03, 0.06, -0.2, 0.55, 0), "#a9a49a", 5));
  for (let i = 0; i < 4; i++) P.push(pp(cyl(0.07, 0.22, 10, 0.28 + (i % 2) * 0.16, -0.03, -0.1 + Math.floor(i / 2) * 0.16), "#c4cacc", 5), pp(new THREE.ConeGeometry(0.075, 0.06, 10, 1, true).translate(0.28 + (i % 2) * 0.16, 0.22, -0.1 + Math.floor(i / 2) * 0.16), "#c4cacc", 5));
  for (let i = 0; i < 2; i++) P.push(pp(new THREE.CylinderGeometry(0.12, 0.12, 1.0, 6, 1, true, 0, Math.PI).rotateZ(Math.PI / 2).scale(1, 0.8, 1).translate(0.1, -0.02, 0.34 + i * 0.28), i ? "#e9d36a" : "#eeeee6", 5, 1));
  return merge(P);
}

export function machineKit() {
  const P = [];
  // 0 cotton modules: a row of round modules on the headland (window 2)
  for (let i = 0; i < 7; i++) P.push(pp(cyl(0.05, 0.075, 8, 0, -0.037, 0).rotateZ(Math.PI / 2).translate(i * 0.095 - 0.3, 0.045, 0), i === 4 ? "#e48aa8" : "#e9c54a", 0, 3));
  // 1 cotton picker (round module builder): green body, yellow cab top, module on the back (window 1, drives)
  P.push(pp(box(0.22, 0.12, 0.14, 0, 0.03, 0), "#3d7a3a", 1, 1, 2), pp(box(0.08, 0.07, 0.1, 0.04, 0.15, 0), "#e8d04a", 1, 1, 2));
  P.push(pp(box(0.08, 0.06, 0.2, 0.14, 0.0, 0), "#e0c840", 1, 1, 2), pp(cyl(0.05, 0.12, 8, 0, -0.06, 0).rotateX(Math.PI / 2).translate(-0.13, 0.11, 0), "#e9c54a", 1, 1, 2));
  for (const z of [-0.07, 0.07]) P.push(pp(cyl(0.04, 0.03, 6, 0, -0.015, 0).rotateX(Math.PI / 2).translate(0.05, 0.04, z), "#2a2a2a", 1, 1, 2));
  // 2 header (comb out front) and a chaser bin alongside (window 1, drives)
  P.push(pp(box(0.18, 0.1, 0.12, 0, 0.03, 0), "#4e8a3a", 2, 1, 2), pp(box(0.06, 0.07, 0.08, 0.06, 0.13, 0), "#e8e0c0", 2, 1, 2));
  P.push(pp(box(0.04, 0.035, 0.42, 0.13, 0.01, 0), "#e0c040", 2, 1, 2), pp(box(0.2, 0.02, 0.02, -0.06, 0.15, -0.06).rotateY(0.6), "#4e8a3a", 2, 1, 2));
  P.push(pp(box(0.1, 0.08, 0.08, -0.02, 0.0, 0.3), "#3c6fb0", 2, 1, 2), pp(box(0.18, 0.09, 0.1, -0.18, 0.0, 0.3), "#c23c2c", 2, 1, 2));
  // 3 rice straw: stacks of big square bales (window 2)
  for (let i = 0; i < 6; i++) P.push(pp(box(0.07, 0.04, 0.05, (i % 3) * 0.08, Math.floor(i / 3) * 0.04, 0), "#e2c97a", 3, 3));
  return merge(P);
}

export function herdKit() {
  const P = [], rnd = mulberry(31);
  for (let i = 0; i < 14; i++) {
    const x = (rnd() - 0.5) * 0.9, z = (rnd() - 0.5) * 0.6, r = rnd() * 6.28, jersey = i % 5 === 4;
    const c = Math.cos(r), s = Math.sin(r);
    const body = box(0.075, 0.035, 0.032, 0, 0.012).rotateY(r).translate(x, 0, z);
    P.push(pp(body, jersey ? "#9a6a44" : "#1f1d1c", 0));
    if (!jersey) P.push(pp(box(0.03, 0.037, 0.034, 0.012, 0.0115).rotateY(r).translate(x, 0, z), "#f4f1ea", 0));   // white patch
    P.push(pp(box(0.022, 0.022, 0.02, 0, 0.028).rotateY(r).translate(x + c * 0.045, 0, z - s * 0.045), jersey ? "#7a5236" : "#f4f1ea", 0));
  }
  return merge(P);
}

export function trainKit() {
  const P = [];
  // 0 loco: Walkers / Clyde style cane diesel, yellow with a red stripe; local x along the track, origin at the middle
  P.push(pp(box(0.2, 0.06, 0.07, 0, 0.012, 0), "#e8b62a", 0), pp(box(0.07, 0.05, 0.075, -0.05, 0.072, 0), "#e8b62a", 0));
  P.push(pp(box(0.205, 0.012, 0.072, 0, 0.03, 0), "#b83228", 0), pp(box(0.08, 0.008, 0.08, -0.05, 0.122, 0), "#3a3a3a", 0));
  P.push(pp(cyl(0.008, 0.03, 5, 0.05, 0.072, 0), "#2a2a2a", 0), pp(box(0.21, 0.012, 0.05, 0, 0.0, 0), "#2a2a2a", 0));
  // 1 bin: wire mesh cage full of chopped cane, on a little bogie frame
  P.push(pp(box(0.1, 0.05, 0.07, 0, 0.012, 0), "#8a8f86", 1), pp(new THREE.CylinderGeometry(0.036, 0.036, 0.096, 5, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).scale(1, 0.6, 0.95).translate(0, 0.062, 0), "#9aa84e", 1));
  P.push(pp(box(0.11, 0.012, 0.04, 0, 0.0, 0), "#2a2a2a", 1));
  return merge(P);
}
// --- end crops agent ---
