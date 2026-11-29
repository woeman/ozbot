// --- landmarks agent ---
// Hero ornaments: landmarks, city skylines and mountain-range icons, all merged into ONE mesh (one draw call).
// Each vertex carries its icon id; the per-icon position / scale / turn live in a small uniform array that is
// updated every frame, so no multi-draw or instancing extension is needed (works on Safari / Mac too).
// Each icon has a zoom rule: it is life-size up close and grows with camera distance (like the sub-game
// markers) so it still reads as a board-game piece on the whole-continent view. Smaller icons shrink away
// at far zoom so they do not pile up; skylines and range icons only appear once the real CBD / peaks fade.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { toXZ, mulberry } from "./geo.js";
import { rockClusterGeo, ROCK_CLUSTERS, moreIcons } from "./landmarks2.js";   // round 2: canyons, outback, Big Things, coast

const _col = new THREE.Color();
// Non-indexed, uv-free geometry with a per-vertex colour. `hex` may be a function (cx, cy, cz) -> hex,
// evaluated per triangle centroid, for crisp painted bands.
export function part(g, hex) {
  g = g.index ? g.toNonIndexed() : g;
  for (const a of Object.keys(g.attributes)) if (a !== "position" && a !== "normal") g.deleteAttribute(a);
  if (!g.attributes.normal) g.computeVertexNormals();
  const p = g.attributes.position, n = p.count, col = new Float32Array(n * 3);
  for (let t = 0; t < n; t += 3) {
    if (typeof hex === "function") {
      const cx = (p.getX(t) + p.getX(t + 1) + p.getX(t + 2)) / 3, cy = (p.getY(t) + p.getY(t + 1) + p.getY(t + 2)) / 3, cz = (p.getZ(t) + p.getZ(t + 1) + p.getZ(t + 2)) / 3;
      _col.set(hex(cx, cy, cz));
    } else _col.set(hex);
    for (let v = t; v < t + 3 && v < n; v++) { col[v * 3] = _col.r; col[v * 3 + 1] = _col.g; col[v * 3 + 2] = _col.b; }
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}
export const merge = (parts) => mergeGeometries(parts.filter(Boolean));
const box = (w, h, d, x = 0, y = 0, z = 0, hs = 1) => new THREE.BoxGeometry(w, h, d, 1, hs, 1).translate(x, y + h / 2, z);
const cyl = (rt, rb, h, seg, x = 0, y = 0, z = 0) => new THREE.CylinderGeometry(rt, rb, h, seg).translate(x, y + h / 2, z);
const cone = (r, h, seg, x = 0, y = 0, z = 0) => new THREE.ConeGeometry(r, h, seg).translate(x, y + h / 2, z);
const lathe = (pts, seg) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);

const TOWERS = ["#a9b6ba", "#cfd2cc", "#b9a68c", "#8797a0", "#ddd8ca", "#a3a9a6", "#c2b49a"];

// ---------------- models (km, origin on the ground) ----------------
function uluruGeo(s) {
  const g = new THREE.SphereGeometry(1, 56, 14, 0, Math.PI * 2, 0, Math.PI / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), ang = Math.atan2(z, x);
    const groove = 1 - 0.07 * Math.pow(Math.abs(Math.sin(ang * 17 + Math.sin(ang * 3) * 0.8)), 4) * (1 - y * 0.7);
    p.setXYZ(i, Math.sign(x) * Math.pow(Math.abs(x), 0.45) * 1.8 * s * groove,
      Math.pow(Math.max(0, y), 0.22) * 0.348 * s * 2.6 * (1 - 0.12 * x) * (1 + 0.04 * Math.sin(x * 11 + z * 5)) - 0.05 * s,
      Math.sign(z) * Math.pow(Math.abs(z), 0.5) * 0.95 * s * groove);
  }
  const top = 0.348 * s * 2.6;
  return part(g, (x, y) => (y > top * 0.82 ? "#b8552e" : y < top * 0.12 ? "#a9472a" : "#c4542a"));
}
function kataTjutaGeo(s) {
  const rnd = mulberry(7), parts = [];
  for (let i = 0; i < 11; i++) {
    const r = 0.45 + rnd() * 0.6;
    const d = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2)
      .scale(r * s * 0.8, r * s * (1.0 + rnd() * 0.8), r * s * 0.7).translate((rnd() - 0.5) * 2.5 * s, -0.05, (rnd() - 0.5) * 2.1 * s);
    parts.push(part(d, i % 3 ? "#b44a28" : "#a8452a"));
  }
  return merge(parts);
}
function operaGeo(sc) {
  const parts = [part(box(2.4, 0.15, 1.3, 0.4, -0.08, 0.2), "#c9b08a")];
  [[0, 1.0], [0.55, 0.85], [1.05, 0.7], [-0.3, 0.6], [0.3, 0.5]].forEach(([dx, h], i) => {
    const g = new THREE.SphereGeometry(1, 10, 6, 0, Math.PI, 0, Math.PI / 2).scale(0.45 * h, 1.1 * h, 0.35 * h)
      .rotateX(0).rotateZ(-0.35).rotateY(Math.PI / 2).translate(dx * 0.9, 0.07, i > 2 ? 0.5 : 0);
    parts.push(part(g, "#f4f1ea"));
  });
  return merge(parts).scale(sc, sc, sc);
}
function bridgeGeo(sc) {
  const arch = new THREE.TorusGeometry(1.4, 0.09, 4, 18, Math.PI).scale(1, 0.55, 1);
  const parts = [part(arch, "#7f868e"), part(box(3.4, 0.08, 0.35, 0, 0.31), "#7f868e")];
  [-1.6, 1.6].forEach((x) => parts.push(part(box(0.25, 0.7, 0.45, x, 0), "#cdbb98")));
  return merge(parts).rotateY(Math.PI / 2 - 0.35).scale(sc, sc, sc);
}
function apostlesGeo() {
  const rnd = mulberry(11), parts = [];
  for (let i = 0; i < 8; i++) {
    const h = 0.9 + rnd() * 0.8;
    parts.push(part(new THREE.CylinderGeometry(0.18 + rnd() * 0.1, 0.32, h, 6).translate(i * 0.9 - 3.2 + rnd() * 0.3, h / 2 - 0.4, 1.0 + rnd() * 0.8),
      (x, y) => (y > h * 0.45 ? "#e0c28a" : "#c9a06a")));
  }
  return merge(parts).rotateY(0.5);
}
function parliamentGeo() {
  return merge([
    part(box(2.0, 0.12, 1.5, 0, -0.06), "#9fae78"),                       // lawns
    part(box(1.5, 0.2, 1.0, 0, 0), "#e6dcc6"),                            // building
    part(box(1.1, 0.06, 0.7, 0, 0.2), "#7f9a55"),                         // grass roof
    part(box(0.5, 0.05, 0.5, 0, 0, 0.9), "#a0583a"),                       // forecourt
    part(new THREE.ConeGeometry(0.14, 1.2, 4).translate(0, 0.8, 0), "#c9ccce"),   // four-legged flag mast
    part(box(0.34, 0.2, 0.02, 0.17, 1.15, 0), "#23406b"),                  // flag
    part(box(0.12, 0.2, 0.025, 0.06, 1.15, 0), "#a8323a"),
  ]);
}
function waveRockGeo() {
  const sh = new THREE.Shape();
  sh.moveTo(0, 0); sh.lineTo(0.95, 0); sh.quadraticCurveTo(1.05, 0.4, 0.85, 0.72); sh.quadraticCurveTo(0.65, 0.92, 0.5, 0.72);
  sh.quadraticCurveTo(0.62, 0.66, 0.62, 0.45); sh.quadraticCurveTo(0.55, 0.15, 0.1, 0.08); sh.lineTo(0, 0.05);
  const g = new THREE.ExtrudeGeometry(sh, { depth: 3.0, steps: 14, bevelEnabled: false, curveSegments: 4 }).translate(-0.5, -0.04, -1.5);
  const hump = new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(1.6, 0.75, 2.0).translate(1.3, -0.05, 0);
  return merge([
    part(g, (x, y, z) => { const b = Math.floor((z + 1.5) / 0.22) % 3; return y < 0.06 ? "#9a8a72" : b === 0 ? "#b5764a" : b === 1 ? "#cfb08a" : "#8f8578"; }),
    part(hump, "#a8957c"),
  ]).rotateY(0.3);
}
function bungleGeo() {
  const rnd = mulberry(23), parts = [];
  const prof = [[1, 0], [0.99, 0.25], [0.93, 0.55], [0.8, 0.85], [0.58, 1.08], [0.3, 1.22], [0, 1.26]];
  for (let i = 0; i < 15; i++) {
    const r = 0.45 + rnd() * 0.5, a = rnd() * 6.283, d = Math.sqrt(rnd()) * 2.6;
    const g = lathe(prof, 9).scale(r, r * (1.1 + rnd() * 0.5), r).translate(Math.cos(a) * d, -0.06, Math.sin(a) * d * 0.8);
    const hh = r * 1.4;
    parts.push(part(g, (x, y) => (Math.floor((y / hh) * 7) % 2 ? "#5d5248" : "#c8743a")));
  }
  return merge(parts);
}
function superPitGeo() {
  const pts = [[0, 0.03], [0.32, 0.03]];   // (built 1.3 km across; placed at near 3.4)
  const steps = 5; for (let i = 0; i < steps; i++) { const r0 = 0.32 + i * 0.13, y = 0.03 + (i + 1) * 0.06; pts.push([r0, y], [r0 + 0.13, y]); }
  pts.push([1.3, -0.05]);
  const g = lathe(pts, 18).scale(1.6, 1, 1.0);
  const parts = [part(g, (x, y, z) => { const r = Math.hypot(x / 1.6, z); if (r < 0.33) return "#5f5a52"; if (r > 0.98) return "#a5865e"; return Math.floor((r - 0.32) / 0.13) % 2 ? "#b88552" : "#cfa874"; })];
  // haul trucks on the terraces and a headframe on the rim
  [[0.5, 0.2], [-0.7, 0.33], [0.2, -0.75]].forEach(([x, z], i) => parts.push(part(box(0.09, 0.06, 0.06, x, 0.09 + i * 0.07, z), "#e0b030")));
  parts.push(part(box(0.06, 0.45, 0.06, 2.0, 0), "#6f6a64"), part(box(0.3, 0.2, 0.2, 1.85, 0), "#c9c2b4"));
  return merge(parts);
}
function portGeo() {
  const parts = [];
  for (let i = 0; i < 4; i++) parts.push(part(new THREE.ConeGeometry(0.32, 0.38, 4).rotateY(Math.PI / 4).scale(1, 1, 4).translate(i * 0.75 - 1.1, 0.14, 0.4), i % 2 ? "#9a4426" : "#b0552e"));
  parts.push(part(box(3.4, 0.05, 0.12, 0, 0.12, -0.35), "#d9c9a0"));                       // conveyor
  for (const x of [-0.8, 0.8]) {
    parts.push(part(box(0.14, 0.7, 0.14, x, 0, -0.9), "#c9a65b"), part(box(0.12, 0.08, 1.0, x, 0.65, -1.2), "#c9a65b"));
  }
  parts.push(part(box(1.0, 0.25, 0.5, 2.2, 0, 0.6), "#c9c2b4"));                           // sheds
  return merge(parts);
}
function shipGeo() {
  return merge([
    part(box(2.6, 0.25, 0.5, 0, -0.08), "#7a1f2a"), part(box(2.6, 0.06, 0.5, 0, 0.17), "#8a8f96"),
    part(box(0.35, 0.35, 0.42, -1.0, 0.2), "#f2eee4"), part(box(0.08, 0.2, 0.08, -1.05, 0.55), "#2a2a2a"),
    ...[-0.4, 0.2, 0.8].map((x) => part(box(0.4, 0.08, 0.36, x, 0.2), "#b0552e")),
  ]);
}
function damGeo() {
  const parts = [];
  for (let i = 0; i < 7; i++) {                                    // curved concrete wall
    const a = -0.6 + i * 0.2;
    parts.push(part(box(0.32, 0.75, 0.16, 0, -0.2).rotateY(-a).translate(Math.sin(a) * 1.2, 0, Math.cos(a) * 1.2 - 1.2), "#cfcac0"));
  }
  parts.push(part(new THREE.CylinderGeometry(1.15, 1.15, 0.7, 14, 1, false, Math.PI * 0.62, Math.PI * 0.76).translate(0, 0.0, -1.35), "#3f8f9a")); // lake
  for (const x of [-0.25, 0, 0.25]) parts.push(part(new THREE.CylinderGeometry(0.035, 0.035, 1.0, 5).rotateX(1.2).translate(x, 0.12, 0.45), "#8a8f96")); // penstocks
  parts.push(part(box(1.0, 0.28, 0.4, 0, -0.05, 0.95), "#d9d2c4"), part(box(1.0, 0.06, 0.4, 0, 0.23, 0.95), "#8a5a3a"));
  return merge(parts);
}
function summitFlagGeo(flag = "#23406b") {
  return merge([
    part(new THREE.DodecahedronGeometry(0.35, 0).scale(1, 0.6, 1).translate(0, 0.05, 0), "#8e877c"),
    part(new THREE.DodecahedronGeometry(0.2, 0).translate(0.05, 0.32, 0), "#a39b8e"),
    part(cyl(0.035, 0.035, 1.6, 5, 0, 0.3), "#e8e0cc"),
    part(box(0.6, 0.36, 0.03, 0.3, 1.52), flag), part(box(0.2, 0.14, 0.035, 0.12, 1.72), "#e8e0cc"),
  ]);
}
function daintreeGeo() {
  const rnd = mulberry(31), parts = [], greens = ["#2f5a2a", "#3f6f30", "#4f7a35", "#365f2c"];
  for (let i = 0; i < 12; i++) {
    const a = rnd() * 6.283, d = Math.sqrt(rnd()) * 1.8, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 0.9 + rnd() * 0.9;
    parts.push(part(cyl(0.05, 0.08, h * 0.65, 5, x, 0), "#6a5238"));
    parts.push(part(new THREE.IcosahedronGeometry(0.45 + rnd() * 0.25, 0).scale(1.2, 0.75, 1.2).translate(x, h * 0.8, z), greens[i % 4]));
    parts.push(part(new THREE.IcosahedronGeometry(0.3, 0).translate(x + 0.25, h * 0.68, z + 0.1), greens[(i + 1) % 4]));
  }
  parts.push(part(box(0.5, 0.06, 0.12, 2.0, 0, 0.8), "#5a6a3a"), part(box(0.18, 0.05, 0.08, 2.32, 0, 0.8), "#5a6a3a")); // a croc on the bank
  return merge(parts);
}
function bananaGeo() {
  const arc = 2.1;
  const g = new THREE.TorusGeometry(0.7, 0.2, 7, 12, arc).rotateZ(-Math.PI / 2 - arc / 2).translate(0, 0.95, 0);
  return merge([
    part(box(1.4, 0.18, 0.6, 0, -0.05), "#c9b08a"),
    part(g, "#e8c440"),
    part(new THREE.ConeGeometry(0.07, 0.2, 5).rotateZ(-1.0).translate(0.62, 0.64, 0), "#5a4228"),
    part(new THREE.ConeGeometry(0.07, 0.2, 5).rotateZ(1.0).translate(-0.62, 0.64, 0), "#5a4228"),
  ]);
}
function lighthouseGeo() {
  return merge([
    part(cyl(0.12, 0.19, 1.0, 10, 0, -0.05), "#f4f1ea"),
    part(cyl(0.17, 0.17, 0.04, 10, 0, 0.95), "#3a3a3a"),
    part(cyl(0.1, 0.1, 0.14, 8, 0, 0.99), "#f2d27a"),
    part(new THREE.SphereGeometry(0.11, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 1.13, 0), "#a03a2a"),
    part(box(0.45, 0.2, 0.3, 0.45, -0.05, 0.1), "#f4f1ea"), part(new THREE.ConeGeometry(0.34, 0.16, 4).rotateY(Math.PI / 4).scale(1, 1, 0.7).translate(0.45, 0.23, 0.1), "#a03a2a"),
  ]);
}
function reefGeo(big) {
  const rnd = mulberry(big ? 41 : 43), parts = [];
  parts.push(part(cyl(2.3, 2.5, 0.06, 16, 0, -0.03), "#8fd6c4"));         // shallow lagoon
  parts.push(part(cyl(1.0, 1.3, 0.12, 9, 0.5, -0.03, 0.3), "#e8d9b0"));     // sand cay
  const cols = ["#e07a8a", "#e0a050", "#c8a0d0", "#d86a5a", "#f0c070", "#8fc8b0"];
  const n = big ? 16 : 9;
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.283, d = 0.6 + rnd() * 1.4, x = Math.cos(a) * d, z = Math.sin(a) * d, c = cols[i % cols.length], k = i % 3;
    if (k === 0) for (let j = 0; j < 3; j++) parts.push(part(new THREE.ConeGeometry(0.06, 0.45 + rnd() * 0.3, 5).rotateZ((rnd() - 0.5) * 0.8).rotateX((rnd() - 0.5) * 0.8).translate(x + (rnd() - 0.5) * 0.2, 0.2, z + (rnd() - 0.5) * 0.2), c));
    else if (k === 1) parts.push(part(new THREE.SphereGeometry(0.22 + rnd() * 0.12, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2).translate(x, 0, z), c));
    else parts.push(part(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 9).rotateX(Math.PI / 2).rotateY(rnd() * 3).translate(x, 0.28, z), c));
  }
  return merge(parts);
}
function threeSistersGeo() {
  const parts = [part(box(2.2, 0.35, 1.2, 0, -0.1, 0.4), "#9a7a56")];
  [[-0.5, 0.75], [0, 0.95], [0.5, 0.8]].forEach(([x, h]) => {
    parts.push(part(new THREE.CylinderGeometry(0.1, 0.2, h, 6).translate(x, 0.25 + h / 2, -0.25), (cx, y) => (y > 0.25 + h * 0.7 ? "#d8b07a" : "#c9a070")));
  });
  return merge(parts);
}

// a compact stylised city skyline on a sandstone hex token
function skylineGeo(seed, { n = 9, h = 7, r = 3.2, extras = "" } = {}) {
  const rnd = mulberry(seed), parts = [];
  parts.push(part(cyl(r * 1.3, r * 1.45, 0.45, 6, 0, -0.3), "#b9a07a"));
  parts.push(part(cyl(r * 1.22, r * 1.3, 0.06, 6, 0, 0.15), "#d8ccb0"));
  const towers = [];
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996 + rnd() * 0.4, d = r * 0.85 * Math.sqrt((i + 0.4) / n);
    const x = Math.cos(a) * d, z = Math.sin(a) * d * 0.85;
    const hh = h * (1 - 0.55 * (d / r)) * (0.65 + rnd() * 0.35), w = 0.75 + rnd() * 0.5;
    towers.push({ x, z, hh, w });
  }
  towers.sort((a, b) => b.hh - a.hh);
  towers.forEach((t, i) => {
    const base = new THREE.Color(TOWERS[Math.floor(rnd() * TOWERS.length)]), glass = base.clone().multiplyScalar(0.72);
    const segs = Math.max(2, Math.round(t.hh / 0.9)), y0 = 0.2;
    const g = box(t.w, t.hh, t.w * (0.75 + rnd() * 0.4), 0, y0, 0, segs).rotateY(rnd() * 0.5).translate(t.x, 0, t.z);
    parts.push(part(g, (x, y) => (Math.floor(((y - y0) / t.hh) * segs) % 2 ? glass.getHex() : base.getHex())));
    const top = y0 + t.hh, k = rnd();
    if (i === 0 && extras !== "melbourne") parts.push(part(cyl(0.03, 0.05, t.hh * 0.22, 4, t.x, top, t.z), "#d9d2c4"));
    else if (k < 0.3) parts.push(part(new THREE.ConeGeometry(t.w * 0.68, t.w * 0.7, 4).rotateY(Math.PI / 4).translate(t.x, top + t.w * 0.35, t.z), base.clone().multiplyScalar(0.85).getHex()));
    else if (k < 0.55) parts.push(part(box(t.w * 0.6, t.hh * 0.12, t.w * 0.6, t.x, top, t.z), base.getHex()));
    if (extras === "melbourne" && i === 0) parts.push(part(box(t.w * 1.01, t.hh * 0.1, t.w * 0.8, t.x, top - t.hh * 0.1, t.z), "#d9b55a"));
  });
  if (extras === "sydney") {
    // Sydney Tower with its golden turret, and Opera House sails on the harbour edge of the token
    parts.push(part(cyl(0.16, 0.2, h * 1.25, 6, -r * 0.25, 0.2, r * 0.1), "#d9d2c4"));
    parts.push(part(cyl(0.55, 0.45, 0.6, 8, -r * 0.25, 0.2 + h * 1.0, r * 0.1), "#d9b55a"));
    [[0, 1.0], [0.55, 0.85], [1.05, 0.7], [-0.4, 0.6]].forEach(([dx, s]) => parts.push(part(new THREE.SphereGeometry(1, 8, 5, 0, Math.PI, 0, Math.PI / 2)
      .scale(0.7 * s, 1.7 * s, 0.55 * s).rotateZ(-0.35).rotateY(Math.PI / 2).translate(dx * 1.1 + r * 0.25, 0.2, -r * 1.02), "#f4f1ea")));
  }
  if (extras === "melbourne") parts.push(part(new THREE.ConeGeometry(0.4, 2.6, 6).translate(r * 0.55, 1.5, r * 0.75), "#e8e0cc"));
  if (extras === "canberra") {
    parts.push(part(cyl(0.12, 0.25, h * 1.1, 6, r * 0.5, 0.2, -r * 0.3), "#e8e0cc"), part(cyl(0.45, 0.35, 0.5, 8, r * 0.5, 0.2 + h * 0.75, -r * 0.3), "#cfcac0"));
  }
  return merge(parts);
}

// a board-game mountain tile: a row of faceted peaks with optional snow caps
function rangeTileGeo(seed, { stone = "#8e877c", snow = false, n = 4 } = {}) {
  const rnd = mulberry(seed), parts = [];
  const st = new THREE.Color(stone);
  for (let i = 0; i < n; i++) {
    const c = i === Math.floor(n / 2) ? 1 : 0.55 + rnd() * 0.35;
    const r = 3.2 * c * (0.9 + rnd() * 0.2), h = 7 * c;
    const g = new THREE.ConeGeometry(r, h, 5, 2).translate(0, h / 2, 0);
    const p = g.attributes.position;
    for (let v = 0; v < p.count; v++) { const y = p.getY(v); if (y > 0.05 && y < h * 0.95) { const k = 1 + (rnd() - 0.5) * 0.3; p.setX(v, p.getX(v) * k); p.setZ(v, p.getZ(v) * k); } }
    g.rotateY(rnd() * 6.28).translate((i - (n - 1) / 2) * 3.6 + (rnd() - 0.5) * 1.2, -h * 0.08, (rnd() - 0.5) * 2.5);
    const col = st.clone().multiplyScalar(0.85 + rnd() * 0.25), dark = col.clone().multiplyScalar(0.8);
    parts.push(part(g, (x, y) => (snow && y > h * 0.62 ? "#f4f1ea" : y < h * 0.3 ? dark.getHex() : col.getHex())));
  }
  return merge(parts);
}

// named ranges for the zoom-scaled icons: [name, lon, lat, axis (deg from east), stone, snow, peaks]
const RANGE_ICONS = [
  ["Atherton Tableland", 145.55, -17.4, 70, "#7d7f6a", false, 3],
  ["Central Highlands", 147.9, -21.6, 70, "#8a7f6c", false, 3],
  ["New England", 151.7, -30.4, 80, "#848275", false, 4],
  ["Barrington Tops", 151.4, -32.0, 30, "#848275", false, 3],
  ["Snowy Mountains", 148.3, -36.3, 75, "#8e877c", true, 5],
  ["Victorian Alps", 146.8, -37.1, 15, "#8e877c", true, 4],
  ["Flinders Ranges", 138.7, -31.3, 75, "#9a6a4a", false, 4],
  ["MacDonnell Ranges", 132.9, -23.65, 0, "#a0583a", false, 5],
  ["Hamersley Range", 118.2, -22.4, 15, "#9a4a32", false, 4],
  ["Tasmanian Highlands", 146.1, -41.9, 60, "#8e877c", true, 4],
];

const sstep = THREE.MathUtils.smoothstep;
const MAX_ICONS = 160;

export class Landmarks {
  constructor(scene, terrain) {
    this.scene = scene; this.T = terrain;
    this.group = new THREE.Group(); scene.add(this.group);
    // per-icon data in a float texture (2 texels per icon: xyz + scale, cos/sin of the turn): no uniform-count limits
    this.iconData = new Float32Array(MAX_ICONS * 2 * 4);
    this.iconTex = new THREE.DataTexture(this.iconData, MAX_ICONS * 2, 1, THREE.RGBAFormat, THREE.FloatType);
    this.iconTex.magFilter = this.iconTex.minFilter = THREE.NearestFilter; this.iconTex.needsUpdate = true;
    this.uIcon = { value: this.iconTex };
    const hook = (sh) => {
      sh.uniforms.uIconTex = this.uIcon;
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", `#include <common>
          attribute float aIcon; uniform highp sampler2D uIconTex;
          vec3 _icRot(vec3 v, vec2 cs) { return vec3(cs.x * v.x + cs.y * v.z, v.y, -cs.y * v.x + cs.x * v.z); }
          vec4 _icA() { return texelFetch(uIconTex, ivec2(int(aIcon) * 2, 0), 0); }
          vec4 _icB() { return texelFetch(uIconTex, ivec2(int(aIcon) * 2 + 1, 0), 0); }`)
        .replace("#include <beginnormal_vertex>", `vec3 objectNormal = _icRot(normal, _icB().xy);
          #ifdef USE_TANGENT
            vec3 objectTangent = vec3(tangent.xyz);
          #endif`)
        .replace("#include <begin_vertex>", `vec4 _ic = _icA(); vec3 transformed = _icRot(position * _ic.w, _icB().xy) + _ic.xyz;`);
    };
    this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.02, flatShading: true });
    this.mat.onBeforeCompile = hook;
    this.depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
    this.depth.onBeforeCompile = hook;
    this.icons = []; this.mesh = null; this.props = null;
  }
  // nearest land cell to a lon/lat (some data points sit a grid cell into the sea)
  _land(lon, lat, maxKm = 20) {
    const T = this.T, G = T.G;
    let [x, z] = toXZ(lon, lat), best = null, bd = 1e9;
    for (let dz = -maxKm; dz <= maxKm; dz += 2) for (let dx = -maxKm; dx <= maxKm; dx += 2) {
      const k = T.indexAt(x + dx, z + dz); if (k < 0 || G.mask[k] < 210) continue;
      const d = dx * dx + dz * dz; if (d < bd) { bd = d; best = [x + dx, z + dz]; }
    }
    return best || [x, z];
  }
  // highest grid point near a lon/lat (range icons sit on the real high ground)
  _high(lon, lat, rKm) {
    const T = this.T, G = T.G, [x, z] = toXZ(lon, lat);
    let best = [x, z], be = -1e9;
    for (let dz = -rKm; dz <= rKm; dz += 3) for (let dx = -rKm; dx <= rKm; dx += 3) {
      if (dx * dx + dz * dz > rKm * rKm) continue;
      const k = T.indexAt(x + dx, z + dz); if (k < 0 || G.mask[k] < 220) continue;
      if (G.elev[k] > be) { be = G.elev[k]; best = [x + dx, z + dz]; }
    }
    return best;
  }
  rebuild(S) {
    if (this.mesh) { this.group.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh = null; }
    this.icons = [];
    const L = S.landmarks, T = this.T, H = S.cities.heroSkyline || {}, R = S.rocks;
    const geos = [], icons = [];
    const add = (geo, x, z, o) => {
      let gi = geos.indexOf(geo); if (gi < 0) { geos.push(geo); gi = geos.length - 1; }
      const y = o.y !== undefined ? o.y : T.heightAt(x, z) - (o.sink || 0.05);
      icons.push({ gi, pos: new THREE.Vector3(x, y, z), rot: o.rot || 0, k: o.k || 1e9, max: o.max || 1, appear: o.appear || null, vanish: o.vanish || null, kind: o.kind || "landmark", near: o.near ?? 1 });
    };
    const at = (lon, lat) => toXZ(lon, lat);
    const far = L.farFadeKm || 2600;      // where the second-tier landmarks shrink away
    const tier2 = [far * 0.8, far * 1.1], tier3 = [far * 0.3, far * 0.45];

    // classic set (kept from the original Landmarks class)
    const s = L.uluruScale;
    { const [x, z] = at(131.0369, -25.3444); add(uluruGeo(s), x, z, { rot: 0.25, sink: 0.05, k: 420, max: 14 }); }
    { const [x, z] = at(130.73, -25.30); add(kataTjutaGeo(s), x, z, { sink: 0.05, k: 600, max: 4, vanish: [1500, 2300] }); }
    if (L.showOperaHouse) {
      // The 6 km grid has no harbour, so the Opera House and the Bridge sit together on the harbour (north-east)
      // edge of the CBD, a little larger than life, so the towers do not hide them.
      const sc = S.cities.scale * 1.3 * 1.8;
      const harbour = merge([operaGeo(sc), bridgeGeo(S.cities.scale * 1.2 * 1.8).translate(-5.2, 0.15, -1.8)]);
      const p = this._land(151.262, -33.832, 6);
      add(harbour, p[0], p[1], { sink: 0.05, k: 160, max: 3, vanish: [650, 950] });
    }
    if (L.showTwelveApostles) { const [x, z] = at(143.105, -38.665); add(apostlesGeo(), x, z, { y: 0, near: 1.6, k: 240, max: 6, vanish: tier2 }); }

    if (L.showNewLandmarks) {
      let p;
      p = this._land(149.1245, -35.3081); add(parliamentGeo(), p[0], p[1], { rot: 0.7, near: 2.6, k: 260, max: 6, vanish: tier2 });
      p = this._land(118.897, -32.444); add(waveRockGeo(), p[0], p[1], { near: 2.4, k: 260, max: 8, vanish: tier2 });
      p = this._land(128.4, -17.48); add(bungleGeo(), p[0], p[1], { near: 2.4, k: 350, max: 9 });
      p = this._land(121.505, -30.777); add(superPitGeo(), p[0], p[1], { rot: 0.6, near: 3.6, k: 300, max: 5, vanish: tier2 });
      p = this._land(118.5753, -20.3106, 10); add(portGeo(), p[0], p[1], { rot: 0.1, near: 2.2, k: 240, max: 5, vanish: [far * 0.6, far * 0.85] });
      { const [x, z] = at(118.6, -20.22); add(shipGeo(), x, z, { y: 0.02, rot: 0.1, near: 2.2, k: 240, max: 5, vanish: [far * 0.6, far * 0.85] }); }
      p = this._land(148.29, -35.61); add(damGeo(), p[0], p[1], { rot: -0.4, sink: 0.2, near: 4, k: 180, max: 2.5, vanish: tier3 });
      // summit cairns + flags: perch on the stylised peak if one stands there
      for (const [lon, lat, flag] of [[148.2633, -36.4559, "#23406b"], [145.951, -41.684, "#1f5a3a"]]) {
        const [x, z] = at(lon, lat); let top = null;
        for (const q of this.props?.peakItems || []) { const d = Math.hypot(q.x - x, q.z - z); if (d < Math.max(8, q.sx * 0.9) && (!top || q.y + q.sy > top.y + top.sy)) top = q; }
        if (top) add(summitFlagGeo(flag), top.x, top.z, { y: top.y + top.sy * 0.97, near: 2.8, k: 160, max: 3, vanish: tier3 });
        else add(summitFlagGeo(flag), x, z, { near: 2.8, k: 160, max: 3, vanish: tier3 });
      }
      p = this._land(145.42, -16.17); add(daintreeGeo(), p[0], p[1], { near: 3, k: 200, max: 4, vanish: [far * 0.45, far * 0.65] });
      p = this._land(153.11, -30.30, 8); add(bananaGeo(), p[0], p[1], { rot: 0.4, near: 3, k: 120, max: 3, vanish: tier3 });
      p = this._land(153.57, -28.64, 14); add(lighthouseGeo(), p[0], p[1], { near: 3, k: 120, max: 3, vanish: tier3 });
      p = this._land(150.31, -33.73); add(threeSistersGeo(), p[0], p[1], { rot: 0.2, near: 3, k: 120, max: 2.5, vanish: tier3 });
    }
    if (L.showReef) {
      { const [x, z] = at(146.1, -16.7); add(reefGeo(true), x, z, { y: 0.05, near: 2.5, k: 220, max: 10 }); }
      const small = reefGeo(false);
      for (const [lon, lat] of [[149.3, -19.75], [151.9, -23.45], [145.6, -14.9]]) { const [x, z] = at(lon, lat); add(small, x, z, { y: 0.05, rot: lon, near: 2.2, k: 220, max: 6, vanish: tier2 }); }
    }

    // --- round 2: canyons & gorges, Red Centre and outback, Big Things, coast and high country ---
    const groups = { canyons: L.showCanyons !== false, outback: L.showOutbackLandmarks !== false, big: L.showBigThings !== false, coast: L.showCoastLandmarks !== false };
    for (const [build, lon, lat, o, grp] of moreIcons(far)) {
      if (!groups[grp]) continue;
      const p = o.y !== undefined ? toXZ(lon, lat) : this._land(lon, lat, 12);
      add(build(), p[0], p[1], o);
    }
    // far-visible rock country: hero-scaled mesa / butte / tor / jump-up clusters across the interior
    if (L.showRockClusters !== false) {
      const n = Math.round(L.rockClusters ?? ROCK_CLUSTERS.length), sz = L.rockClusterSize ?? 1;
      const pick = [...ROCK_CLUSTERS.filter((r) => r[3] === 1), ...ROCK_CLUSTERS.filter((r) => r[3] !== 1)].slice(0, n);
      pick.forEach(([lon, lat, kind, tier], i) => {
        const p = this._land(lon, lat, 12);
        add(rockClusterGeo(kind, i + 1), p[0], p[1], { near: (tier === 1 ? 3.4 : 3.0) * sz, k: 380, max: tier === 1 ? 7 : 6, vanish: tier === 1 ? null : [far * 1.5, far * 2.1] });
      });
    }

    // hero skylines: appear as the real CBD buildings shrink away, then grow with distance
    if (H.enabled) {
      const C = S.cities, fs = C.fadeStartKm, fe = C.fadeEndKm;
      const appear = [fs * 0.85, fs + (fe - fs) * 0.6];
      const SK = [
        ["Sydney", 1, { n: 11, h: 7.5, extras: "sydney" }, 1], ["Melbourne", 2, { n: 10, h: 7, extras: "melbourne" }, 1], ["Brisbane", 3, { n: 8, h: 6.2 }, 0.92],
        ["Perth", 4, { n: 7, h: 5.5 }, 0.8], ["Adelaide", 5, { n: 6, h: 4.2 }, 0.72],
      ];
      if (H.capitals) SK.push(["Darwin", 6, { n: 4, h: 3.2, r: 2.4 }, 0.6], ["Hobart", 7, { n: 4, h: 3, r: 2.4 }, 0.6], ["Canberra", 8, { n: 4, h: 3, r: 2.6, extras: "canberra" }, 0.62]);
      for (const [name, seed, opt, rel] of SK) {
        const pl = (T.G.places || []).find((q) => q.name === name); if (!pl) continue;
        const p = this._land(pl.lon, pl.lat, 10);
        const small = rel < 0.7;
        add(skylineGeo(seed, opt), p[0], p[1], { kind: "skyline", sink: 0.05, near: rel, k: 230, max: 30, appear, vanish: small ? [far * 1.3, far * 1.7] : null });
      }
    }
    // range icons over the real high ground; they take over from the individual peaks at far zoom
    if (R.rangeIcons) {
      RANGE_ICONS.forEach(([, lon, lat, axis, stone, snow, n], i) => {
        const [x, z] = this._high(lon, lat, 45);
        add(rangeTileGeo(100 + i, { stone, snow, n }), x, z, { kind: "range", rot: (axis * Math.PI) / 180, sink: 0.3, k: 450, max: 12, appear: [700, 1300] });
      });
    }

    // one merged geometry; every vertex knows its icon
    icons.length = Math.min(icons.length, MAX_ICONS);
    const parts = icons.map((ic, n) => {
      const g = geos[ic.gi].clone(), cnt = g.attributes.position.count;
      g.setAttribute("aIcon", new THREE.BufferAttribute(new Float32Array(cnt).fill(n), 1));
      return g;
    });
    const geo = mergeGeometries(parts);
    for (const g of parts) g.dispose();
    for (const g of geos) g.dispose();
    const mesh = new THREE.Mesh(geo, this.mat);
    mesh.customDepthMaterial = this.depth;
    mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.frustumCulled = false;   // icons move and rescale in the shader
    mesh.name = "hero-ornaments";
    this.group.add(mesh);
    this.mesh = mesh; this.icons = icons; this.S = S;

    this.tris = geo.attributes.position.count / 3;
    this.iconData.fill(0); this.iconTex.needsUpdate = true;
    this._lastDist = -1;
  }
  // per frame: zoom rule for every icon
  update(dist) {
    if (!this.mesh || Math.abs(dist - this._lastDist) < 0.01) return;
    this._lastDist = dist;
    const S = this.S, L = S.landmarks, H = S.cities.heroSkyline || {}, R = S.rocks;
    const heroOn = L.heroIcons !== false;
    const U = this.iconData;
    this.icons.forEach((ic, n) => {
      let growth = L.heroGrowth ?? 1, size = L.heroScale ?? 1;
      if (ic.kind === "skyline") { growth = H.growth ?? 1; size = H.size ?? 1; }
      if (ic.kind === "range") { growth = 1; size = R.rangeIconScale ?? 1; }
      const g = heroOn ? THREE.MathUtils.clamp(dist / ic.k, 1, Math.max(1, 1 + (ic.max - 1) * growth)) : 1;
      // landmarks stay life-size close up (size only scales the zoom growth); skylines / range icons scale fully
      let f = ic.kind === "landmark" ? 1 + (g - 1) * size : g * size;
      if (ic.appear) f *= sstep(dist, ic.appear[0], ic.appear[1]);
      if (ic.vanish && heroOn) f *= 1 - sstep(dist, ic.vanish[0], ic.vanish[1]);
      f *= ic.near;
      if (f < 0.02) f = 0;
      U.set([ic.pos.x, ic.pos.y, ic.pos.z, f, Math.cos(ic.rot), Math.sin(ic.rot), 0, 0], n * 8);
    });
    this.iconTex.needsUpdate = true;
  }
}
