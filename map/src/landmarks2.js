// --- landmarks agent (round 2) ---
// More hero icons for the empty country: canyons and gorges, Red Centre rocks, outback towns and pubs,
// the Big Things, and coastal / highland landmarks. Built from primitives (km, origin on the ground) and
// added to the same single merged landmark mesh as the round-1 icons, with the same zoom rule.
import * as THREE from "three";
import { mulberry } from "./geo.js";
import { part, merge } from "./landmarks.js";

const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
const cyl = (rt, rb, h, seg, x = 0, y = 0, z = 0) => new THREE.CylinderGeometry(rt, rb, h, seg).translate(x, y + h / 2, z);
const cone = (r, h, seg, x = 0, y = 0, z = 0) => new THREE.ConeGeometry(r, h, seg).translate(x, y + h / 2, z);
const lathe = (pts, seg) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const blob = (r, seed, sx = 1, sy = 1, sz = 1) => {
  const g = new THREE.IcosahedronGeometry(r, 1), p = g.attributes.position, rnd = mulberry(seed);
  for (let i = 0; i < p.count; i++) { const k = 0.88 + rnd() * 0.24; p.setXYZ(i, p.getX(i) * k * sx, p.getY(i) * k * sy, p.getZ(i) * k * sz); }
  return g;
};
// soft, desaturated rock palette (the map is being toned down)
const ROCK = { red: "#a65c40", red2: "#b5704c", cream: "#d3b48a", dark: "#7e4a35", rust: "#94503a", iron: "#6e3f30", sand: "#d8c49a", white: "#e4dccb", green: "#768c55", dkgreen: "#55703f", water: "#5b8e98", stone: "#8f8476" };
const bands = (h, cols, y0 = 0) => (x, y) => cols[Math.max(0, Math.min(cols.length - 1, Math.floor(((y - y0) / h) * cols.length)))];

// a flat-topped mesa / butte with banded walls and a jittered outline
export function mesa(rx, rz, h, seed, cols = [ROCK.dark, ROCK.red, ROCK.red2, ROCK.red, ROCK.cream], cap = ROCK.cream) {
  const g = new THREE.CylinderGeometry(1, 1.12, h, 9, cols.length), p = g.attributes.position, rnd = mulberry(seed);
  const jit = Array.from({ length: 10 }, () => 0.82 + rnd() * 0.3);
  for (let i = 0; i < p.count; i++) {
    const a = Math.atan2(p.getZ(i), p.getX(i)), s = Math.floor(((a + Math.PI) / (2 * Math.PI)) * 9) % 9;
    p.setX(i, p.getX(i) * rx * jit[s]); p.setZ(i, p.getZ(i) * rz * jit[s]);
  }
  g.translate(0, h / 2 - 0.06, 0);
  return part(g, (x, y) => (y > h - 0.08 ? cap : bands(h, cols, -0.06)(x, y)));
}
// a straight-ish cliff wall made of jittered segments along x
function cliffWall(len, h, d, seed, cols, nseg = 6) {
  const rnd = mulberry(seed), parts = [];
  for (let i = 0; i < nseg; i++) {
    const L = len / nseg, x = -len / 2 + L * (i + 0.5), hh = h * (0.85 + rnd() * 0.3);
    parts.push(part(box(L * 1.08, hh, d * (0.8 + rnd() * 0.4), x, -0.06, (rnd() - 0.5) * d * 0.4).rotateY((rnd() - 0.5) * 0.08), bands(hh, cols, -0.06)));
  }
  return parts;
}
const palms = (n, seed, spanX, spanZ, x0 = 0, z0 = 0, col = ROCK.dkgreen) => {
  const rnd = mulberry(seed), parts = [];
  for (let i = 0; i < n; i++) parts.push(part(new THREE.IcosahedronGeometry(0.16 + rnd() * 0.08, 0).translate(x0 + (rnd() - 0.5) * spanX, 0.12, z0 + (rnd() - 0.5) * spanZ), col));
  return parts;
};
const waterStrip = (len, w, x = 0, z = 0) => part(box(len, 0.05, w, x, 0.0, z), ROCK.water);

// ---------------- canyons and gorges ----------------
export function kingsCanyonGeo() {
  return merge([
    mesa(2.3, 1.0, 1.25, 1, undefined, "#b07a55").translate(-0.2, 0, -1.25), mesa(2.5, 1.1, 1.15, 2, undefined, "#a8714e").translate(0.3, 0, 1.25),
    ...palms(9, 3, 3.6, 0.5), waterStrip(1.2, 0.18, -0.6, 0),
    ...[[-1.0, -1.2], [-0.2, -1.4], [0.8, 1.1], [1.4, 1.4]].map(([x, z], i) => part(new THREE.SphereGeometry(0.26, 7, 4, 0, 6.3, 0, 1.6).translate(x, 1.12 - i * 0.03, z), "#b9825a")),
  ]);
}
export function karijiniGeo() {
  const cols = [ROCK.iron, ROCK.rust, ROCK.iron, ROCK.rust, ROCK.iron, ROCK.red2];
  return merge([
    mesa(1.4, 1.1, 0.65, 4, cols, "#a08a5a").translate(-1.2, 0, -1.0), mesa(1.3, 1.2, 0.6, 5, cols, "#a08a5a").translate(1.3, 0, -1.1),
    mesa(1.5, 1.0, 0.62, 6, cols, "#a08a5a").translate(-0.9, 0, 1.3), mesa(1.2, 1.1, 0.66, 7, cols, "#a08a5a").translate(1.5, 0, 1.2),
    waterStrip(5.5, 0.22, 0, 0.1), part(box(0.22, 0.05, 4.5, 0.2, 0, 0), ROCK.water), ...palms(8, 8, 4.5, 0.4, 0, 0.1),
  ]);
}
export function katherineGeo() {
  const cols = [ROCK.dark, ROCK.red2, "#b98458", ROCK.red2, ROCK.cream];
  return merge([
    ...cliffWall(6, 0.75, 0.9, 9, cols).map((g) => g.translate(0, 0, -0.75)), ...cliffWall(6, 0.7, 0.9, 10, cols).map((g) => g.translate(0, 0, 0.75)),
    waterStrip(6.4, 0.55), ...palms(10, 11, 5.5, 2.4, 0, 0, ROCK.green).map((g) => g.translate(0, 0.7, 0)),
  ]).rotateY(0.35);
}
export function blueMtnCanyonGeo() {
  const cols = ["#7a6a55", "#a8875f", "#c4a273", "#a8875f"];
  return merge([
    ...cliffWall(3.5, 0.6, 0.8, 12, cols, 4).map((g) => g.translate(0, 0, -0.6)), ...cliffWall(3.5, 0.6, 0.8, 13, cols, 4).map((g) => g.translate(0, 0, 0.6)),
    part(box(3.6, 0.05, 0.4), "#4f7a45"), part(box(0.12, 0.55, 0.05, 0.6, 0, -0.17), "#e6eef0"), ...palms(8, 14, 3, 0.3, 0, 0, "#4f7a45"),
  ]).rotateY(-0.4);
}
export function wilpenaGeo() {
  const rnd = mulberry(15), parts = [part(cyl(2.1, 2.2, 0.06, 18, 0, -0.04), "#869a5e")];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2, r = 2.25, h = 0.55 + rnd() * 0.45 + (Math.sin(a) > 0.3 ? 0.25 : 0);
    const c = new THREE.ConeGeometry(0.55, h, 5).translate(0, h / 2 - 0.05, 0).rotateZ(-0.25).rotateY(-a).translate(Math.cos(a) * r, 0, Math.sin(a) * r * 0.8);
    parts.push(part(c, (x, y) => (y > h * 0.6 ? "#9b8670" : "#8a6a50")));
  }
  parts.push(...palms(10, 16, 2.6, 2.0, 0, 0, "#5f7a45"));
  return merge(parts);
}
export function carnarvonGeo() {
  const cols = ["#b9a688", "#ddd0b6", "#cbbb9c", "#e4dac6"];
  return merge([
    ...cliffWall(5.5, 0.85, 1.0, 17, cols).map((g) => g.translate(0, 0, -0.75)), ...cliffWall(5.5, 0.8, 1.0, 18, cols).map((g) => g.translate(0, 0, 0.75)),
    part(box(5.8, 0.05, 0.6), "#6f8a4c"), ...palms(14, 19, 5, 0.45, 0, 0, "#4f6f3c"), waterStrip(5.6, 0.12),
  ]).rotateY(0.9);
}
export function glenHelenGeo() {
  const cols = [ROCK.dark, ROCK.red, ROCK.red2, ROCK.red];
  return merge([
    ...cliffWall(1.8, 0.8, 0.7, 20, cols, 3).map((g) => g.translate(-1.15, 0, 0)), ...cliffWall(1.8, 0.75, 0.7, 21, cols, 3).map((g) => g.translate(1.15, 0, 0)),
    part(cyl(0.5, 0.5, 0.05, 10, 0, -0.02, 0.6), ROCK.water), ...palms(4, 22, 0.8, 0.4, 0, 1.0),
  ]);
}
export function standleyGeo() {
  const cols = [ROCK.dark, ROCK.red, ROCK.red2, ROCK.red, ROCK.dark];
  return merge([part(box(1.2, 1.1, 0.9, -0.7, -0.06), bands(1.1, cols, -0.06)), part(box(1.2, 1.2, 0.9, 0.7, -0.06), bands(1.2, cols, -0.06)), ...palms(3, 23, 0.1, 0.6)]);
}
export function kalbarriGeo() {
  const cols = ["#8a4a36", "#c99a6e", "#a65c40", "#d6b88e", "#a65c40"];
  const arch = new THREE.TorusGeometry(0.38, 0.13, 5, 10, Math.PI).translate(0, 0.62, 0);
  return merge([
    ...cliffWall(5, 0.6, 0.9, 24, cols).map((g) => g.translate(0, 0, -0.7)), ...cliffWall(5, 0.55, 0.9, 25, cols).map((g) => g.translate(0, 0, 0.7)),
    waterStrip(5.2, 0.4), part(arch.translate(0, 0, 1.1), bands(1.1, cols, 0.1)), part(box(0.3, 0.65, 0.3, -0.38, -0.05, 1.1), bands(0.65, cols)), part(box(0.3, 0.65, 0.3, 0.38, -0.05, 1.1), bands(0.65, cols)),
  ]).rotateY(0.6);
}
// ---------------- Red Centre and outback ----------------
export function devilsMarblesGeo() {
  const rnd = mulberry(26), parts = [], cols = ["#b06a48", "#a35d3f", "#b8784f", "#9a5a3c"];
  for (let i = 0; i < 16; i++) {
    const a = rnd() * 6.28, d = Math.sqrt(rnd()) * 2.4, r = 0.22 + rnd() * 0.25, x = Math.cos(a) * d, z = Math.sin(a) * d;
    parts.push(part(blob(r, 30 + i, 1.1, 0.95, 1).translate(x, r * 0.75, z), cols[i % 4]));
    if (rnd() < 0.45) { const r2 = r * (0.55 + rnd() * 0.3); parts.push(part(blob(r2, 60 + i).translate(x + (rnd() - 0.5) * 0.1, r * 1.55 + r2 * 0.8, z), cols[(i + 1) % 4])); }
  }
  return merge(parts);
}
export function pinnaclesGeo() {
  const rnd = mulberry(27), parts = [part(cyl(2.3, 2.4, 0.05, 16, 0, -0.03), "#ddc996")];
  for (let i = 0; i < 46; i++) {
    const a = rnd() * 6.28, d = Math.sqrt(rnd()) * 2.1, h = 0.18 + rnd() * 0.34;
    parts.push(part(new THREE.ConeGeometry(0.06 + rnd() * 0.06, h, 5).translate(Math.cos(a) * d, h / 2 - 0.02, Math.sin(a) * d), i % 3 ? "#cdb580" : "#bfa271"));
  }
  return merge(parts);
}
export function mountConnerGeo() {
  const talus = lathe([[3.4, 0], [3.0, 0.12], [2.6, 0.3], [0, 0.3]], 12).scale(1, 1, 0.42).translate(0, -0.06, 0);
  return merge([part(talus, "#8c5a40"), mesa(2.5, 1.0, 0.62, 28, [ROCK.dark, ROCK.red, ROCK.red2, ROCK.red], "#a07a58").translate(0, 0.22, 0)]).rotateY(0.1);
}
export function chambersPillarGeo() {
  return merge([
    part(lathe([[1.0, 0], [0.7, 0.18], [0.3, 0.3], [0, 0.32]], 9).translate(0, -0.05, 0), "#b9774f"),
    part(new THREE.CylinderGeometry(0.17, 0.3, 1.4, 7, 4).translate(0, 0.95, 0), bands(1.4, [ROCK.red, ROCK.red2, ROCK.cream, ROCK.white], 0.25)),
  ]);
}
export function breakawaysGeo() {
  const cols = ["#c98a55", "#e0c49a", "#e9e0cf", "#c98a55", "#e6dccb"];
  return merge([mesa(1.3, 0.7, 0.5, 29, cols, "#bfa27a").translate(-1.2, 0, 0), mesa(0.9, 0.6, 0.55, 31, cols, "#bfa27a").translate(0.6, 0, 0.5), mesa(0.7, 0.5, 0.45, 32, cols, "#bfa27a").translate(1.6, 0, -0.6)]);
}
export function cooberPedyGeo() {
  const rnd = mulberry(33), parts = [];
  for (let i = 0; i < 55; i++) {     // opal-field spoil heaps
    const a = rnd() * 6.28, d = 0.9 + Math.sqrt(rnd()) * 2.6, r = 0.1 + rnd() * 0.14;
    parts.push(part(new THREE.ConeGeometry(r, r * (1.1 + rnd() * 0.6), 6).translate(Math.cos(a) * d, r * 0.5, Math.sin(a) * d), rnd() < 0.3 ? "#d6c2b0" : "#e4dccb"));
  }
  for (let i = 0; i < 6; i++) parts.push(part(box(0.28, 0.16, 0.22, (i % 3) * 0.36 - 0.36, -0.03, Math.floor(i / 3) * 0.36 - 0.18), "#d9ccb4"), part(box(0.29, 0.04, 0.23, (i % 3) * 0.36 - 0.36, 0.13, Math.floor(i / 3) * 0.36 - 0.18), "#9a9a92"));
  // the Big Winch: drum and A-frame on the hill
  parts.push(part(cone(0.5, 0.25, 8, 0.2, -0.03, -0.75), "#c9b08a"), part(new THREE.CylinderGeometry(0.12, 0.12, 0.3, 8).rotateX(Math.PI / 2).translate(0.2, 0.42, -0.75), "#8a8f96"));
  parts.push(part(new THREE.ConeGeometry(0.22, 0.42, 4).translate(0.2, 0.44, -0.75), "#6a6a66"));
  return merge(parts);
}
export function ghostTownGeo() {
  const rnd = mulberry(34), parts = [];
  for (let i = 0; i < 7; i++) {
    const x = (i % 4) * 0.5 - 0.75, z = Math.floor(i / 4) * 0.6 - 0.3, h = 0.12 + rnd() * 0.16;
    parts.push(part(box(0.36, h, 0.05, x, -0.03, z - 0.15), "#b9a58a"), part(box(0.05, h * 0.8, 0.3, x - 0.16, -0.03, z), "#a8957a"));
    if (rnd() < 0.4) parts.push(part(box(0.36, h * 0.7, 0.05, x, -0.03, z + 0.15), "#b9a58a"));
  }
  parts.push(part(new THREE.CylinderGeometry(0.02, 0.06, 0.7, 4).translate(0, 0.33, 0).rotateZ(0.25).translate(1.2, 0, 0.3), "#7a7a76"));
  parts.push(part(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 10).rotateX(1.3).rotateZ(0.5).translate(1.36, 0.66, 0.32), "#8a8a84"));
  return merge(parts);
}
function shopfront(w, d, wall, roof, verandah = true) {
  const parts = [part(box(w, 0.26, d, 0, -0.03), wall), part(new THREE.ConeGeometry(Math.hypot(w, d) * 0.56, 0.18, 4).rotateY(Math.PI / 4).scale(w / Math.hypot(w, d) * 1.4, 1, d / Math.hypot(w, d) * 1.4).translate(0, 0.32, 0), roof)];
  if (verandah) { parts.push(part(box(w * 1.05, 0.025, 0.25, 0, 0.2, d / 2 + 0.12), roof)); for (const x of [-w / 2, 0, w / 2]) parts.push(part(box(0.025, 0.22, 0.025, x, -0.02, d / 2 + 0.23), "#e8e0cc")); }
  return parts;
}
export function roadhouseGeo() {
  return merge([
    ...shopfront(0.8, 0.5, "#e6dcc4", "#8a5a3a"),
    part(box(0.6, 0.025, 0.4, 1.0, 0.24, 0.2), "#c9473a"), ...[[0.75, 0.05], [1.25, 0.05], [0.75, 0.35], [1.25, 0.35]].map(([x, z]) => part(box(0.03, 0.25, 0.03, x, -0.02, z), "#e8e0cc")),
    part(cyl(0.012, 0.012, 0.6, 4, -0.6, -0.02, 0.5), "#8a8f96"), part(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 10).rotateX(Math.PI / 2).translate(-0.6, 0.62, 0.5), "#c9473a"),
    part(box(0.75, 0.16, 0.16, 0.4, -0.02, 0.9), "#7a1f2a"), part(box(0.6, 0.18, 0.16, -0.35, -0.02, 0.9), "#c9c2b4"), part(box(0.6, 0.18, 0.16, -1.0, -0.02, 0.9), "#c9c2b4"), // road train
  ]);
}
export function pubGeo(wall = "#d9c9a8", roof = "#8a8f96") {
  return merge([...shopfront(1.0, 0.55, wall, roof), part(cyl(0.12, 0.12, 0.2, 8, 1.0, 0.25, -0.2), "#c9ccce"), part(box(0.2, 0.28, 0.2, 1.0, -0.03, -0.2), "#7a5a3a"),
    ...[0, 1, 2, 3].map((i) => part(box(0.25, 0.12, 0.13, -0.9 + i * 0.32, -0.02, 0.85), ["#c9473a", "#e6dcc4", "#55606b", "#b5785a"][i]))]);
}
// ---------------- the Big Things ----------------
export function bigMerinoGeo() {
  const parts = [part(box(1.4, 0.15, 0.8, 0, -0.05), "#b9a58a"), part(blob(0.55, 35, 1.35, 0.85, 0.8).translate(0, 0.95, 0), "#e6dfcc"), part(blob(0.3, 36, 1, 0.95, 0.85).translate(0.78, 1.15, 0), "#e6dfcc")];
  for (const [x, z] of [[-0.45, -0.25], [0.45, -0.25], [-0.45, 0.25], [0.45, 0.25]]) parts.push(part(cyl(0.08, 0.08, 0.5, 6, x, 0.1, z), "#d9d0bb"));
  for (const z of [-0.2, 0.2]) parts.push(part(new THREE.TorusGeometry(0.14, 0.05, 5, 10, 5).translate(0.8, 1.25, z), "#a08a6a"));
  return merge(parts);
}
export function bigPrawnGeo() {
  const parts = [part(box(1.6, 0.15, 0.7, 0, -0.05), "#b9a58a")];
  for (let i = 0; i < 7; i++) {
    const a = 0.3 + i * 0.36, r = 0.7, s = 0.32 - i * 0.03;
    parts.push(part(new THREE.SphereGeometry(s, 9, 6).scale(1.0, 0.95, 0.9).translate(Math.cos(a) * r, 0.25 + Math.sin(a) * r, 0), i % 2 ? "#d0886a" : "#c47a5e"));
  }
  parts.push(part(new THREE.ConeGeometry(0.16, 0.4, 5).rotateZ(1.6).translate(-0.75, 0.42, 0), "#c47a5e"));
  for (const z of [-0.12, 0.12]) parts.push(part(new THREE.CylinderGeometry(0.01, 0.015, 0.9, 3).rotateZ(-0.9).translate(0.95, 1.0, z), "#a86a52"));
  return merge(parts);
}
export function bigPineappleGeo() {
  const body = new THREE.SphereGeometry(0.5, 10, 8).scale(1, 1.45, 1).translate(0, 0.78, 0);
  const parts = [part(box(1.2, 0.15, 1.2, 0, -0.05), "#b9a58a"), part(body, (x, y, z) => ((Math.floor((Math.atan2(z, x) + 3.2) * 1.6) + Math.floor(y * 6)) % 2 ? "#c9963e" : "#b9853a"))];
  for (let i = 0; i < 7; i++) parts.push(part(new THREE.ConeGeometry(0.09, 0.5, 4).rotateZ(0.35).rotateY((i / 7) * 6.28).translate(0, 1.6, 0), "#6f8a4c"));
  return merge(parts);
}
// ---------------- open-country and coastal landmarks ----------------
export function mountAugustusGeo() {
  const g = blob(1, 37, 4.2, 0.55, 1.6), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { let y = p.getY(i); if (y < 0) y *= 0.05; p.setY(i, y * (1 + 0.25 * p.getX(i) / 4.2)); }
  g.translate(0, -0.05, 0);
  return merge([part(g, (x, y) => (y > 0.42 ? "#9a6448" : y > 0.2 ? "#a86e4c" : "#8a5a40")), ...palms(10, 38, 8, 3.6, 0, 0, "#7d8a55").map((q) => q.scale(1, 0.5, 1))]).rotateY(-0.2);
}
export function kakaduGeo() {
  const cols = ["#6a4a36", "#a8714a", "#8a5a3e", "#b9875c", "#7f8a55"];
  const parts = cliffWall(9, 0.8, 1.1, 39, cols, 9);
  parts.push(part(box(0.18, 0.75, 0.05, 0.6, 0, 0.56), "#e6eef0"), part(cyl(0.35, 0.35, 0.05, 10, 0.6, -0.02, 0.95), ROCK.water));
  parts.push(...palms(26, 40, 9, 1.2, 0, 1.4, "#4f7a3c"));
  return merge(parts).rotateY(0.15);
}
export function glassHouseGeo() {
  const rnd = mulberry(41), parts = [];
  [[0, 0, 1.0], [1.2, 0.5, 0.75], [-1.1, 0.4, 0.8], [0.5, -1.0, 0.6], [-0.4, 1.2, 0.55]].forEach(([x, z, s], i) => {
    const g = lathe([[0.6, 0], [0.55, 0.35], [0.45, 0.8], [0.3, 1.15], [0.12, 1.3], [0, 1.32]], 7).scale(s, s * (0.9 + rnd() * 0.4), s).translate(x, -0.05, z);
    parts.push(part(g, (cx, y) => (y < 0.3 * s ? "#5f7a45" : "#7d7f72")));
  });
  return merge(parts);
}
export function fraserGeo() {
  const g = blob(1, 42, 1.2, 0.45, 6), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) p.setY(i, p.getY(i) * 0.6);
  return merge([part(g.translate(0, 0.05, 0), (x, y) => (y > 0.3 ? "#6f8a4c" : "#e2d3a8")), part(cyl(0.25, 0.25, 0.04, 9, 0.1, 0.37, -1.4), "#4f8fa0"), part(cyl(0.2, 0.2, 0.04, 9, -0.1, 0.36, 1.2), "#4f8fa0")]).rotateY(0.25);
}
export function whitsundaysGeo() {
  const rnd = mulberry(43), parts = [];
  for (let i = 0; i < 7; i++) {
    const a = rnd() * 6.28, d = 0.6 + rnd() * 2.2, x = Math.cos(a) * d, z = Math.sin(a) * d, r = 0.35 + rnd() * 0.45;
    parts.push(part(cyl(r * 1.15, r * 1.2, 0.06, 9, x, -0.03, z), "#eee8da"), part(blob(r, 44 + i, 1, 0.55, 0.8).translate(x, 0, z), "#6a8a4a"));
  }
  return merge(parts);
}
export function wineglassGeo() {
  const beach = new THREE.TorusGeometry(1.0, 0.12, 4, 16, Math.PI).rotateX(Math.PI / 2).scale(1, 0.4, 1);
  return merge([
    part(beach, "#f0eadc"), part(blob(0.9, 45, 1.4, 0.4, 0.7).translate(0, 0, -0.6), "#6f8a4c"),
    ...[[-1.2, 0.9, 0.9], [-0.5, 1.2, 1.1], [0.3, 1.0, 0.85]].map(([x, z, h], i) => part(new THREE.ConeGeometry(0.45, h, 6).translate(x, h / 2 - 0.05, z), i % 2 ? "#b39a8a" : "#a88e7e")),
  ]);
}
export function hangingRockGeo() {
  const rnd = mulberry(46), parts = [part(lathe([[1.1, 0], [0.8, 0.25], [0.3, 0.4], [0, 0.42]], 9).translate(0, -0.05, 0), "#6f7f50")];
  for (let i = 0; i < 10; i++) { const a = rnd() * 6.28, d = rnd() * 0.5, h = 0.3 + rnd() * 0.4; parts.push(part(new THREE.CylinderGeometry(0.03, 0.12, h, 5).translate(Math.cos(a) * d, 0.35 + h / 2, Math.sin(a) * d), "#8f8476")); }
  return merge(parts);
}
export function blueLakeGeo() {
  return merge([part(lathe([[1.5, 0], [1.25, 0.32], [1.05, 0.35], [0.95, 0.12]], 18).translate(0, -0.05, 0), (x, y) => (y > 0.3 ? "#6f7f50" : "#7f8a6a")), part(cyl(1.0, 1.0, 0.1, 18, 0, 0.0), "#4a82a0")]);
}
export function bundaGeo() {
  const cols = ["#8a6a4a", "#c49a6a", "#ddc8a2", "#c49a6a", "#e8e0cc"];
  return merge(cliffWall(14, 1.4, 0.8, 47, cols, 10).map((g) => g.translate(0, -0.1, 0)));
}
export function grampiansGeo() {
  const parts = [];
  [[-1.0, 1.0, 0.9], [0, 1.2, 1.1], [1.0, 0.9, 0.8]].forEach(([z, len, h], i) => {
    const sh = new THREE.Shape(); sh.moveTo(-0.5, 0); sh.lineTo(0.5, 0); sh.lineTo(-0.35, h); sh.lineTo(-0.5, 0);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 3.4 * len, bevelEnabled: false, steps: 3 }).translate(0, -0.06, -1.7 * len).rotateY(Math.PI / 2).translate(0, 0, z);
    parts.push(part(g, (x, y) => (y < h * 0.35 ? "#6f8a4c" : y > h * 0.75 ? "#b39a7a" : "#9a7f62")));
  });
  return merge(parts).rotateY(0.25);
}
export function mountBullerGeo() {
  const h = 1.6, parts = [part(new THREE.ConeGeometry(1.5, h, 7, 2).translate(0, h / 2 - 0.1, 0), (x, y) => (y > h * 0.55 ? "#eeece6" : "#7f8a6a"))];
  for (let i = 0; i < 5; i++) { const t = i / 4, x = 1.4 - t * 1.25, y = 0.1 + t * (h * 0.78); parts.push(part(box(0.03, 0.22, 0.03, x, y, 0.35), "#5a5a58")); }
  const cable = new THREE.BoxGeometry(Math.hypot(1.25, h * 0.78), 0.015, 0.015).rotateZ(-Math.atan2(h * 0.78, 1.25)).translate(0.78, 0.32 + h * 0.39, 0.35);
  parts.push(part(cable, "#3a3a38"));
  for (let i = 0; i < 4; i++) parts.push(part(box(0.18, 0.12, 0.14, 1.3 + (i % 2) * 0.25, -0.03, -0.3 + i * 0.22), "#d9cbb0"), part(new THREE.ConeGeometry(0.14, 0.1, 4).rotateY(Math.PI / 4).translate(1.3 + (i % 2) * 0.25, 0.14, -0.3 + i * 0.22), "#9a4426"));
  return merge(parts);
}

// list of [builder, lon, lat, options, group]; options are passed to Landmarks' add() (near, k, max, appear, vanish, rot, y)
export function moreIcons(far) {
  const t2 = [far * 0.8, far * 1.1], t3 = [far * 0.3, far * 0.45], t25 = [far * 0.5, far * 0.75];
  return [
    // canyons & gorges
    [kingsCanyonGeo, 131.49, -24.25, { near: 2.6, k: 380, max: 8, rot: 0.3 }, "canyons"],
    [karijiniGeo, 118.35, -22.45, { near: 2.4, k: 380, max: 8 }, "canyons"],
    [katherineGeo, 132.45, -14.3, { near: 2.6, k: 380, max: 8 }, "canyons"],
    [blueMtnCanyonGeo, 150.38, -33.62, { near: 2.6, k: 150, max: 2, vanish: t3 }, "canyons"],
    [wilpenaGeo, 138.6, -31.53, { near: 2.8, k: 380, max: 7.5 }, "canyons"],
    [carnarvonGeo, 148.2, -25.05, { near: 2.6, k: 380, max: 8.5 }, "canyons"],
    [glenHelenGeo, 132.68, -23.69, { near: 2.8, k: 150, max: 2.5, vanish: t3 }, "canyons"],
    [standleyGeo, 133.33, -23.72, { near: 2.8, k: 150, max: 2.5, vanish: t3 }, "canyons"],
    [kalbarriGeo, 114.4, -27.6, { near: 2.6, k: 280, max: 6, vanish: t2 }, "canyons"],
    // Red Centre and outback
    [devilsMarblesGeo, 134.26, -20.56, { near: 2.8, k: 320, max: 9 }, "outback"],
    [pinnaclesGeo, 115.16, -30.6, { near: 2.6, k: 300, max: 6, vanish: t2 }, "outback"],
    [mountConnerGeo, 131.93, -25.49, { near: 2.6, k: 300, max: 4, vanish: [1300, 1900] }, "outback"],
    [chambersPillarGeo, 133.83, -24.93, { near: 3, k: 200, max: 3, vanish: t25 }, "outback"],
    [breakawaysGeo, 134.58, -28.85, { near: 2.8, k: 200, max: 3, vanish: t3 }, "outback"],
    [cooberPedyGeo, 134.75, -29.01, { near: 2.6, k: 320, max: 8 }, "outback"],
    [ghostTownGeo, 138.27, -30.07, { near: 3, k: 200, max: 3, vanish: t25 }, "outback"],
    [roadhouseGeo, 130.9, -31.45, { near: 3, k: 250, max: 5, vanish: t2 }, "outback"],
    [() => pubGeo("#d9c9a8", "#8a8f96"), 139.35, -25.9, { near: 3, k: 300, max: 8 }, "outback"],      // Birdsville Hotel
    [() => pubGeo("#c99a90", "#8a8f96"), 135.45, -27.55, { near: 3, k: 250, max: 5, vanish: t2 }, "outback"],  // Pink Roadhouse, Oodnadatta
    [roadhouseGeo, 133.2, -25.2, { near: 3, k: 200, max: 3, vanish: t25, rot: 1.2 }, "outback"],       // Erldunda, Stuart Hwy
    [mountAugustusGeo, 117.6, -24.33, { near: 2.6, k: 350, max: 9 }, "outback"],
    [bundaGeo, 130.2, -31.62, { near: 2.2, k: 300, max: 7, rot: 0.12 }, "outback"],
    // Big Things
    [bigMerinoGeo, 149.72, -34.75, { near: 3, k: 120, max: 2.5, vanish: t3 }, "big"],
    [bigPrawnGeo, 153.52, -28.86, { near: 3, k: 120, max: 2.5, vanish: t3 }, "big"],
    [bigPineappleGeo, 152.95, -26.62, { near: 3, k: 120, max: 2.5, vanish: t3 }, "big"],
    // coast and high country
    [kakaduGeo, 132.9, -12.95, { near: 2.4, k: 350, max: 8, rot: 1.4 }, "coast"],
    [glassHouseGeo, 152.95, -26.9, { near: 2.8, k: 150, max: 3, vanish: t25 }, "coast"],
    [fraserGeo, 153.15, -25.25, { near: 2.6, k: 300, max: 5, vanish: t2, y: 0 }, "coast"],
    [whitsundaysGeo, 148.95, -20.25, { near: 2.4, k: 300, max: 5, vanish: t2, y: 0.02 }, "coast"],
    [wineglassGeo, 148.28, -42.12, { near: 2.8, k: 200, max: 3, vanish: t25 }, "coast"],
    [hangingRockGeo, 144.73, -37.33, { near: 3, k: 120, max: 2.5, vanish: t3 }, "coast"],
    [blueLakeGeo, 140.78, -37.85, { near: 3, k: 160, max: 3, vanish: t25 }, "coast"],
    [grampiansGeo, 142.5, -37.2, { near: 2.6, k: 200, max: 3.5, vanish: t25 }, "coast"],
    [mountBullerGeo, 146.44, -37.15, { near: 2.6, k: 160, max: 2.5, vanish: t3 }, "coast"],
  ];
}
// ---------------- far-visible rock country ----------------
// Hero-scaled clusters of mesas, buttes, granite tors and jump-ups for the empty interior, so the
// continent view still shows rocky terrain. Built about 5 km across; the zoom rule grows them ~14x.
export function rockClusterGeo(kind, seed) {
  const rnd = mulberry(seed * 7 + 3), parts = [];
  const skirt = (r, h, col) => part(lathe([[r, 0], [r * 0.85, h * 0.4], [r * 0.6, h], [0, h]], 10).translate(0, -0.06, 0), col);
  if (kind === "mesas") {
    const n = 3 + Math.floor(rnd() * 2);
    for (let i = 0; i < n; i++) {
      const a = rnd() * 6.28, d = i ? 1.1 + rnd() * 1.1 : 0, r = i ? 0.45 + rnd() * 0.4 : 1.0 + rnd() * 0.3, h = 0.4 + rnd() * 0.35;
      parts.push(skirt(r * 1.55, 0.14, "#9a6248").translate(Math.cos(a) * d, 0, Math.sin(a) * d));
      parts.push(mesa(r, r * (0.6 + rnd() * 0.4), h, seed * 11 + i, undefined, "#a87252").translate(Math.cos(a) * d, 0.08, Math.sin(a) * d));
    }
  } else if (kind === "buttes") {
    parts.push(skirt(2.2, 0.12, "#9a6248"));
    for (let i = 0; i < 5; i++) {
      const a = rnd() * 6.28, d = 0.4 + rnd() * 1.4, r = 0.22 + rnd() * 0.22, h = 0.7 + rnd() * 0.6;
      parts.push(mesa(r, r * 0.85, h, seed * 13 + i, [ROCK.dark, ROCK.rust, ROCK.red, ROCK.red2, ROCK.red], "#a87252").translate(Math.cos(a) * d, 0.04, Math.sin(a) * d));
    }
    parts.push(mesa(0.7, 0.5, 0.45, seed * 13 + 9, undefined, "#a87252").translate(-0.9, 0.04, 0.6));
  } else if (kind === "tors") {
    // granite domes and boulder piles (greyer, rounder)
    const cols = ["#9a6a52", "#8f7666", "#a47658", "#877468"];
    parts.push(part(lathe([[1.5, 0], [1.3, 0.3], [0.8, 0.55], [0, 0.65]], 11).scale(1, 1, 0.75).translate(0, -0.06, 0), "#94705a"));
    for (let i = 0; i < 12; i++) {
      const a = rnd() * 6.28, d = 0.6 + Math.sqrt(rnd()) * 1.6, r = 0.2 + rnd() * 0.3, x = Math.cos(a) * d, z = Math.sin(a) * d * 0.8;
      parts.push(part(blob(r, seed * 17 + i, 1.1, 0.9, 1).translate(x, r * 0.7, z), cols[i % 4]));
    }
    parts.push(part(blob(0.5, seed * 19, 1.2, 0.85, 1).translate(0.1, 0.75, 0), "#a47658"));
  } else {
    // "jumpups": a broken arc of escarpment with flat caps (QLD / far-west NSW)
    const cols = ["#8a5a40", "#a2714c", "#b38d64", "#a2714c"];
    for (let i = 0; i < 4; i++) {
      const a = -0.9 + i * 0.6 + (rnd() - 0.5) * 0.2, R = 1.9;
      for (const w of cliffWall(1.15, 0.5 + rnd() * 0.2, 0.7, seed * 23 + i, cols, 3)) parts.push(w.rotateY(-a - Math.PI / 2).translate(Math.cos(a) * R, 0, Math.sin(a) * R));
    }
    parts.push(mesa(0.75, 0.55, 0.55, seed * 29, cols, "#a8845e").translate(-0.5, 0, -0.2), mesa(0.45, 0.4, 0.45, seed * 31, cols, "#a8845e").translate(0.5, 0, 0.6));
  }
  return merge(parts).rotateY(rnd() * 6.28);
}
// [lon, lat, kind, tier]: tier 1 stays at full zoom-out, tier 2 drops out first. Spread ~250-500 km apart
// over the WA deserts, the NT, SA's north, western QLD and far-west NSW, clear of the named icons and salt pans.
export const ROCK_CLUSTERS = [
  [115.0, -24.6, "mesas", 1],   // Kennedy Range
  [122.3, -21.3, "buttes", 1],  // Great Sandy, Rudall
  [125.3, -19.6, "mesas", 1],   // Great Sandy north
  [124.6, -23.6, "tors", 1],    // Gibson / Little Sandy
  [127.6, -24.4, "mesas", 1],   // Gibson
  [125.6, -27.4, "buttes", 1],  // Great Victoria, west
  [122.0, -26.2, "tors", 1],    // Carnegie
  [129.6, -28.6, "mesas", 1],   // Great Victoria, east
  [129.8, -20.2, "buttes", 1],  // Tanami
  [127.4, -21.3, "tors", 2],    // Tanami west
  [136.2, -21.9, "tors", 1],    // Davenport Ranges
  [137.6, -18.9, "mesas", 1],   // Barkly Tableland
  [133.9, -17.6, "buttes", 2],  // Sturt Plateau
  [130.6, -16.6, "mesas", 1],   // Victoria River escarpments
  [136.7, -25.3, "buttes", 1],  // Simpson edge
  [129.3, -23.6, "tors", 2],    // Kintore
  [133.0, -27.6, "tors", 1],    // Musgrave foothills, SA
  [135.6, -30.2, "mesas", 1],   // Stuart Range
  [137.9, -26.6, "buttes", 2],  // Simpson south
  [133.1, -30.0, "mesas", 2],   // Great Victoria, SA
  [139.6, -29.4, "jumpups", 1], // Strzelecki
  [141.7, -29.6, "jumpups", 1], // Sturt NP jump-ups
  [142.2, -31.6, "tors", 2],    // Mutawintji
  [139.8, -21.7, "tors", 1],    // Selwyn Range / Mt Isa
  [141.2, -24.0, "jumpups", 1], // Diamantina
  [143.4, -22.4, "jumpups", 1], // Winton jump-ups
  [142.6, -26.3, "mesas", 2],   // Channel Country
  [138.6, -23.7, "buttes", 2],  // Georgina
  [118.6, -27.8, "tors", 2],    // Murchison granites
  [120.8, -23.6, "mesas", 2],   // Hamersley south
  [131.8, -21.0, "mesas", 2],   // Tanami east
  [126.4, -30.2, "tors", 2],    // Nullarbor north edge
];
// spots where the stylised peaks are kept clear so these icons are not buried
export const PEAK_CLEAR = [[118.35, -22.45], [132.45, -14.3], [150.38, -33.62], [132.68, -23.69], [133.33, -23.72], [138.6, -31.53], [152.95, -26.9], [148.28, -42.12], [144.73, -37.33], [140.78, -37.85], [142.5, -37.2], [146.44, -37.15], [148.2, -25.05], [131.49, -24.25]];
