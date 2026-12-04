// --- crops agent ---
// Materials for the crop districts.
//  - fieldMaterial: one merged mesh holds every field, bay, orchard row, cane block, ring tank, channel and cane
//    tramline on the map. The look is procedural in the fragment shader (rows, bolls, flooded bays, contour banks,
//    pivot arms, blossom, fruit ...) and follows the month, so a field is only a couple of triangles. Patterns are
//    box-filtered against the pixel footprint, so they fade to their average colour instead of shimmering at
//    continent zoom.
//  - kitMaterial: instanced buildings and machines with optional parts (bit flags), parts shown only inside / outside
//    a per-instance month window, rising steam puffs and machines that drive across their paddock with the harvest.
import * as THREE from "three";
import { camUniform, nightUniform, PAT_GLSL, patUniforms } from "./fade.js";
import { monthUniform } from "./season.js";

export const cropTime = { value: 0 };
export const cropParams = { value: new THREE.Vector4(0.14, 1, 1, 1) };   // cane height km, water shine, row detail, pivot spin

// field types (aA.x = type + 32 * sub)
export const FT = { GRAIN: 0, COTTON: 1, CANE: 2, RICE: 3, ORCH: 4, PIVOT: 5, DAIRY: 6, POPPY: 7, VEG: 8, TANK: 9, RAIL: 10, CHANNEL: 12 };
// parts (aB.z)
export const FP = { GROUND: 0, CANESIDE: 1, ROW: 2, BANK: 3, WATER: 4, RAIL: 5, CANETOP: 6, ROWSIDE: 7 };

// month helpers shared with the JS side (so machines meet the harvest front)
export const grainHarvest = (seed) => [10.05 + seed * 0.9, 1.0];    // start (month - 1, 0 = Jan), length (months)
export const cottonHarvest = (seed) => [3.15 + seed * 0.75, 1.0];

const GLSL_COMMON = `
uniform float uMonth; uniform float uTime; uniform vec4 uCP;
// sin-free hashes (Dave Hoskins): stable for the large km coordinates and slightly jittery interpolated seeds
float cH(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float cH2(vec2 q) { vec3 p3 = fract(vec3(q.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float caneGrow(float seed, float sub, float m) {
  float mo = mod(m - 1.0, 12.0);
  if (sub > 0.5) {                         // plant cane / fallow block: soybeans Dec-Mar, planted Apr, grows on
    if (mo >= 11.0 || mo < 3.0) return 0.0;
    return clamp((mo - 3.0) / 7.0, 0.02, 1.0);
  }
  float hm = 5.2 + seed * 5.6;             // crushed between June and mid November
  float ph = mod(mo - hm, 12.0);
  return clamp(0.03 + max(0.0, ph - 0.25) / 7.5, 0.03, 1.0);
}`;

const VERT_HEAD = `
attribute vec2 aUV; attribute vec4 aA; attribute vec4 aB;
varying vec2 vUV; varying vec4 vA; varying vec4 vB; varying vec3 vWp; varying float vGrow;
` + GLSL_COMMON;
const VERT_PAT = "varying vec2 vPat;\n" + PAT_GLSL;   // --- polish --- drought / flood tint, sampled per vertex

const VERT_BEGIN = `
  vec3 transformed = vec3(position);
  float _ty = mod(aA.x, 32.0), _sub = floor(aA.x / 32.0);
  vGrow = 1.0;
  if (_ty > 1.5 && _ty < 2.5) { vGrow = caneGrow(aA.y, _sub, uMonth); if (aB.w > 0.5) transformed.y += uCP.x * (0.06 + 0.94 * vGrow); }
  vUV = aUV; vA = aA; vB = aB; vWp = transformed;`;

const FRAG_HEAD = `
varying vec2 vUV; varying vec4 vA; varying vec4 vB; varying vec3 vWp; varying float vGrow;
uniform float uNight;
` + GLSL_COMMON + `
float cN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(cH2(i), cH2(i + vec2(1, 0)), f.x), mix(cH2(i + vec2(0, 1)), cH2(i + vec2(1, 1)), f.x), f.y); }
// box-filtered pulse train: 1 for the first w of every period (x in periods)
float pInt(float x, float w) { return floor(x) * w + min(fract(x), w); }
float aaP(float x, float w) { float d = max(fwidth(x), 1e-4); return clamp((pInt(x + 0.5 * d, w) - pInt(x - 0.5 * d, w)) / d, 0.0, 1.0); }
// anti-aliased line of half width hw at distance dist (km); thin lines fade rather than flicker
float aaL(float dist, float hw) { float fw = max(fwidth(dist), 1e-5); return clamp((hw - dist) / fw + 0.5, 0.0, 1.0) * min(1.0, 2.0 * hw / fw + 0.25); }
vec3 cal(float mo, vec3 k0, vec3 k1, vec3 k2, vec3 k3, vec3 k4, vec3 k5, vec3 k6, vec3 k7, vec3 k8, vec3 k9, vec3 k10, vec3 k11) {
  vec3 k[12] = vec3[12](k0, k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11);
  int a = int(floor(mo)) % 12, b = (a + 1) % 12;
  return mix(k[a], k[b], smoothstep(0.5, 1.0, fract(mo)));
}
// broadacre crops. mo: 0 = 1 Jan .. 12
vec3 wheatC(float mo) { return cal(mo, vec3(.76,.68,.48), vec3(.74,.67,.48), vec3(.72,.65,.47), vec3(.62,.52,.38), vec3(.50,.40,.29), vec3(.50,.50,.32),
  vec3(.48,.58,.32), vec3(.44,.58,.30), vec3(.46,.60,.30), vec3(.62,.64,.34), vec3(.82,.70,.36), vec3(.84,.70,.38)); }
vec3 barleyC(float mo) { return cal(mo, vec3(.78,.72,.52), vec3(.76,.70,.50), vec3(.70,.63,.46), vec3(.60,.50,.37), vec3(.50,.40,.29), vec3(.52,.53,.33),
  vec3(.52,.62,.34), vec3(.50,.62,.33), vec3(.58,.64,.34), vec3(.80,.74,.44), vec3(.86,.78,.50), vec3(.78,.71,.50)); }
vec3 canolaC(float mo) { return cal(mo, vec3(.66,.60,.44), vec3(.64,.58,.42), vec3(.60,.52,.38), vec3(.50,.40,.29), vec3(.46,.52,.32), vec3(.40,.54,.30),
  vec3(.42,.56,.30), vec3(.86,.80,.26), vec3(.93,.84,.22), vec3(.58,.62,.30), vec3(.62,.54,.34), vec3(.66,.58,.42)); }
vec3 pulseC(float mo) { return cal(mo, vec3(.66,.58,.42), vec3(.64,.56,.40), vec3(.58,.50,.36), vec3(.52,.42,.31), vec3(.50,.44,.32), vec3(.50,.56,.40),
  vec3(.50,.60,.44), vec3(.52,.62,.46), vec3(.62,.62,.52), vec3(.70,.66,.48), vec3(.70,.62,.44), vec3(.68,.60,.43)); }
vec3 pastureC(float mo) { return cal(mo, vec3(.70,.64,.44), vec3(.70,.63,.43), vec3(.66,.62,.42), vec3(.60,.62,.40), vec3(.56,.62,.40), vec3(.52,.62,.40),
  vec3(.50,.63,.40), vec3(.50,.64,.40), vec3(.52,.64,.40), vec3(.60,.64,.40), vec3(.66,.64,.42), vec3(.70,.64,.44)); }
vec3 sorghumC(float mo) { return cal(mo, vec3(.42,.55,.28), vec3(.56,.48,.30), vec3(.64,.46,.30), vec3(.70,.60,.42), vec3(.62,.54,.40), vec3(.52,.42,.32),
  vec3(.50,.42,.31), vec3(.50,.42,.31), vec3(.48,.40,.30), vec3(.40,.32,.25), vec3(.44,.50,.30), vec3(.40,.56,.28)); }
vec3 fallowC(float mo, float r) { vec3 soil = mix(vec3(.50,.38,.28), vec3(.44,.33,.25), r); return mix(soil, vec3(.70,.64,.48), 0.35 * step(mo, 4.0)); }

float cropWet;   // 0 dry .. 1 open water (lower roughness, sky reflection)
vec3 cropColour() {
  float ty = floor(mod(vA.x + 0.5, 32.0)), sub = floor((vA.x + 0.5) / 32.0), seed = floor(vA.y * 4096.0 + 0.5) / 4096.0, part = floor(vB.z + 0.5);
  float mo = mod(uMonth - 1.0, 12.0);
  float rowDet = uCP.z;
  vec2 hs = vB.xy, p = vUV + hs, nC = max(vec2(1.0), floor(2.0 * hs / max(vA.z, 0.05) + 0.5)), cs = 2.0 * hs / nC;
  vec2 cid = clamp(floor(p / cs), vec2(0.0), nC - 1.0), cl = p - cid * cs;
  float edge = min(min(cl.x, cs.x - cl.x), min(cl.y, cs.y - cl.y));
  float bedge = min(min(p.x, 2.0 * hs.x - p.x), min(p.y, 2.0 * hs.y - p.y));
  float ch = cH2(cid + seed * 137.0), ch2 = cH2(cid * 1.7 + seed * 71.0 + 3.1);
  float rc = ch2 < 0.22 ? cl.x : cl.y;                        // across-row coordinate (rows run along the other axis)
  float along = ch2 < 0.22 ? cl.y : cl.x;
  float mott = cN(vWp.xz * 1.3 + seed * 40.0) * 0.5 + cN(vWp.xz * 4.1) * 0.5;
  float px = fwidth(vUV.x) + fwidth(vUV.y);                  // km per pixel (x2)
  float det = 1.0 - smoothstep(0.03, 0.12, px);
  vec3 c = vec3(0.6, 0.55, 0.4);
  cropWet = 0.0;

  if (ty < 0.5 || (ty > 0.5 && ty < 1.5 && ch > 0.8) || (ty > 2.5 && ty < 3.5 && ch > 0.72)) {   // ---- grain (also rotation cells)
    float r = ch;
    float k = ty < 0.5 ? r : cH(r * 91.0);
    vec3 crop; float harv = 0.0;
    vec2 hw = vec2(10.05 + seed * 0.9, 1.0);
    float prog = clamp((mo - hw.x) / hw.y, 0.0, 1.0);
    if (mo < 1.0 && hw.x + hw.y > 12.0) prog = clamp((mo + 12.0 - hw.x) / hw.y, 0.0, 1.0);
    float front = p.x / (2.0 * hs.x);
    if (sub > 0.5 && k > 0.64 && k < 0.76) crop = sorghumC(mo);          // summer cropping (Downs, Liverpool Plains, Central Highlands)
    else if (k < 0.42) { crop = wheatC(mo); harv = 1.0; }
    else if (k < 0.56) { crop = barleyC(mo); harv = 1.0; }
    else if (k < 0.72) crop = canolaC(mo);
    else if (k < 0.8) crop = pulseC(mo);
    else if (k < 0.9) crop = fallowC(mo, aaP(rc / 0.09, 0.5));
    else crop = pastureC(mo);
    crop *= 0.94 + 0.12 * cH(r * 13.0);
    // drill rows
    crop *= 1.0 - 0.07 * rowDet * aaP(rc / 0.07, 0.45);
    // harvest: the header front moves along the block; stubble with header passes behind it
    if (harv > 0.5 && (prog > 0.0 || (mo > 0.6 && mo < 4.0))) {
      float done = (mo > 0.6 && mo < 4.0) ? 1.0 : step(front, prog);
      vec3 stub = vec3(.80, .72, .52) * (0.95 + 0.1 * aaP(rc / 0.11, 0.5));
      crop = mix(crop, stub, done);
    }
    c = crop * (0.93 + 0.12 * mott);
    // headland track round each paddock, a tree line on some block edges
    c = mix(c, vec3(.74, .67, .52), aaL(edge, 0.022) * 0.8);
    if (cH(seed * 33.0) > 0.45) c = mix(c, vec3(.36, .44, .28), aaL(bedge, 0.045));
  }
  else if (ty < 1.5) {                                        // ---- cotton
    float t = mod(mo - 9.0 + (ch - 0.5) * 0.3, 12.0);          // 0 = 1 Oct (planting)
    vec2 hv = vec2(3.15 + seed * 0.75, 1.0);
    float hp = clamp((mo - hv.x) / hv.y, 0.0, 1.0);
    float picked = (t > 7.6) ? 1.0 : step(p.x / (2.0 * hs.x), hp) * step(5.5, t);
    float bed = aaP(rc / 0.14, 0.55);
    vec3 soil = mix(vec3(.30, .25, .21), vec3(.40, .33, .27), bed);         // black soil hills and furrows
    float cov = t < 1.0 ? 0.0 : t < 3.2 ? smoothstep(1.0, 3.2, t) * 0.88 : (t < 8.4 ? 0.9 : 0.0);
    vec3 green = vec3(.30, .47, .22) * (0.92 + 0.14 * mott);
    vec3 bronze = vec3(.58, .45, .28);
    vec3 can = mix(green, bronze, smoothstep(4.6, 5.5, t));
    // flowering (cream and pink), then open bolls
    float fl = smoothstep(3.2, 3.7, t) * (1.0 - smoothstep(4.2, 4.7, t));
    float sp = cH2(floor(vWp.xz / 0.035));
    can = mix(can, mix(vec3(.94, .88, .72), vec3(.90, .62, .70), step(0.5, cH2(floor(vWp.xz / 0.035) + 7.0))), fl * mix(0.12, step(0.86, sp), det));
    float w = smoothstep(4.4, 5.8, t) * (0.55 + 0.45 * mott);
    can = mix(can, vec3(.97, .96, .93), mix(w * 0.9, step(1.0 - w, sp) * 0.95, det));
    // picked: brown stalks with a little lint left, then slashed and the beds reformed
    vec3 stalk = mix(vec3(.55, .46, .36), vec3(.90, .88, .84), 0.12 * mott);
    can = mix(can, stalk, picked);
    float rows = aaP(rc / 0.14 + 0.275 - cov * 0.5, cov);
    c = mix(soil, can, rows);
    if (t > 8.4) c = mix(soil, vec3(.52, .44, .34), 0.3);   // fallow beds
    // irrigation: head ditch along one end of every field (wet in season), tail drain on the other
    float wetS = step(1.0, t) * (1.0 - step(6.0, t));
    float hd = aaL(along, 0.03), td = aaL(cs.x - along, 0.02);
    c = mix(c, mix(vec3(.55, .47, .36), vec3(.32, .46, .50), wetS), max(hd, td * 0.7));
    cropWet = max(hd, td * 0.7) * wetS;
    c = mix(c, vec3(.70, .63, .50), aaL(edge, 0.02) * 0.6);
  }
  else if (ty < 2.5) {                                        // ---- sugarcane block (top, sides)
    float g = vGrow;
    vec3 trash = vec3(.74, .66, .47) * (0.9 + 0.15 * mott);
    vec3 young = mix(vec3(.42, .34, .27), vec3(.42, .62, .26), aaP(rc / 0.06, 0.25 + g * 1.5));
    vec3 tall = mix(vec3(.30, .50, .21), vec3(.44, .56, .27), smoothstep(6.0, 9.0, mo) * (1.0 - smoothstep(10.5, 11.5, mo)));
    tall *= 0.9 + 0.18 * mott;
    // arrows (silver-mauve flower plumes) on standing cane, May-Jul
    float ar = smoothstep(3.8, 4.6, mo) * (1.0 - smoothstep(6.5, 7.5, mo)) * step(0.85, g);
    tall = mix(tall, vec3(.80, .74, .80), ar * mix(0.3, step(0.62, cH2(floor(vWp.xz / 0.03))), det));
    if (sub > 0.5 && (mo >= 11.0 || mo < 3.0)) { c = mix(vec3(.46, .38, .28), vec3(.44, .62, .28), aaP(rc / 0.07, 0.6)); }
    else c = g < 0.12 ? mix(trash, young, smoothstep(0.03, 0.12, g)) : g < 0.55 ? mix(young, tall, smoothstep(0.12, 0.55, g)) : tall;
    if (part > 0.5 && part < 1.5) {   // the cut face of standing cane
      float y01 = fract(vUV.y);
      c = mix(vec3(.50, .45, .31), vec3(.27, .40, .19), smoothstep(0.0, 0.5, y01)) * (0.85 + 0.2 * aaP(vUV.x / 0.02, 0.5));
    } else c = mix(c, c * 0.8, aaL(edge, 0.015));
  }
  else if (ty < 3.5) {                                        // ---- rice bays
    float t = mod(mo - 8.5 + (ch - 0.5) * 0.25, 12.0);         // 0 = mid Sep
    vec3 soil = vec3(.56, .47, .36) * (0.94 + 0.1 * mott);
    vec3 water = vec3(.33, .50, .55);
    float wf = smoothstep(0.6, 1.4, t) * (1.0 - smoothstep(5.8, 6.4, t));
    float g = smoothstep(1.8, 3.2, t);
    vec3 green = mix(vec3(.40, .64, .24), vec3(.62, .66, .30), smoothstep(5.2, 6.0, t));
    green = mix(green, vec3(.82, .70, .36), smoothstep(6.0, 6.8, t)) * (0.93 + 0.12 * mott);
    float gm = clamp(g * 1.25 - 0.25 + (mott - 0.5) * 0.6, 0.0, 1.0);
    c = mix(soil, water, wf);
    c = mix(c, green, gm * (1.0 - smoothstep(7.2, 7.8, t)) + smoothstep(5.8, 6.8, t) * (1.0 - smoothstep(7.2, 7.8, t)));
    cropWet = wf * (1.0 - gm * 0.85);
    if (t > 7.2) c = mix(vec3(.72, .62, .44), vec3(.66, .56, .40), aaP(rc / 0.12, 0.5)) * (0.94 + 0.1 * mott);   // stubble, straw windrows
    // bay banks: contour banks (curving) on some farms, laser-levelled rectangular bays on others
    float bk;
    if (cH(seed * 9.0) < 0.5) {
      float f = (vUV.y + 0.32 * sin(vUV.x * 1.9 + seed * 6.0) + 0.25 * cN(vWp.xz * 0.5)) / 0.55;
      bk = aaL(abs(fract(f) - 0.5) * 0.55, 0.024);
    } else bk = aaL(abs(fract(rc / (cs.y * 0.5 + 0.001)) - 0.5) * cs.y * 0.5, 0.02);
    c = mix(c, vec3(.60, .60, .42), max(bk, aaL(edge, 0.022)) * 0.9);
    cropWet *= 1.0 - bk;
  }
  else if (ty < 4.5) {                                        // ---- orchards, plantations and row crops
    // sub: 0 citrus 1 apple 2 stone fruit / cherry 3 pear 4 mango 5 macadamia 6 avocado 7 banana 8 pineapple
    //      9 tea 10 coffee 11 hops 12 almond 13 sandalwood 14 strawberry
    vec3 leaf = vec3(.30, .46, .22), dotc = leaf; float dots = 0.0;
    float s = sub;
    float dec = 0.0;   // deciduous bare
    if (s < 0.5) { leaf = vec3(.22, .38, .19); dotc = vec3(.96, .58, .16); dots = smoothstep(4.5, 5.5, mo) * (1.0 - smoothstep(8.5, 9.0, mo)) * 0.2;
      float bl = smoothstep(8.6, 9.0, mo) * (1.0 - smoothstep(9.8, 10.3, mo)); if (bl > 0.0) { dotc = vec3(.97, .97, .92); dots = bl * 0.4; } }
    else if (s < 3.5) {
      leaf = s < 1.5 ? vec3(.38, .53, .26) : s < 2.5 ? vec3(.34, .50, .24) : vec3(.36, .50, .25);
      vec3 bloom = s < 1.5 ? vec3(.98, .90, .92) : s < 2.5 ? vec3(.98, .76, .84) : vec3(.98, .97, .93);
      float b0 = s < 2.5 && s > 1.5 ? 7.6 : 8.4;
      float bl = smoothstep(b0, b0 + 0.4, mo) * (1.0 - smoothstep(b0 + 1.2, b0 + 1.6, mo));
      dec = smoothstep(5.0, 5.6, mo) * (1.0 - smoothstep(b0 - 0.3, b0 + 0.2, mo));
      vec3 aut = s < 2.5 && s > 1.5 ? vec3(.80, .42, .24) : s > 2.5 ? vec3(.78, .48, .22) : vec3(.80, .66, .30);
      leaf = mix(leaf, aut, smoothstep(3.4, 4.4, mo) * (1.0 - dec));
      leaf = mix(leaf, bloom, bl);
      if (s < 1.5) { dotc = vec3(.80, .16, .14); dots = smoothstep(1.0, 1.8, mo) * (1.0 - smoothstep(3.6, 4.2, mo)) * 0.4; }
      else if (s < 2.5) { dotc = vec3(.55, .06, .14); dots = smoothstep(10.3, 10.8, mo) * (1.0 - smoothstep(11.7, 12.0, mo)) * 0.35; }
      else { dotc = vec3(.72, .74, .30); dots = smoothstep(1.0, 1.6, mo) * (1.0 - smoothstep(2.8, 3.4, mo)) * 0.4; }
    }
    else if (s < 4.5) { leaf = vec3(.20, .36, .17); float fl = smoothstep(6.0, 6.6, mo) * (1.0 - smoothstep(8.0, 8.6, mo));
      leaf = mix(leaf, vec3(.62, .36, .22), smoothstep(8.4, 9.0, mo) * (1.0 - smoothstep(10.0, 10.6, mo)) * 0.6);   // bronze flush
      dotc = fl > 0.0 ? vec3(.92, .78, .56) : vec3(.95, .72, .22); dots = max(fl * 0.45, smoothstep(10.2, 10.8, mo) * 0.3); }
    else if (s < 5.5) { leaf = vec3(.24, .40, .21); dotc = vec3(.96, .92, .78); dots = smoothstep(7.0, 7.5, mo) * (1.0 - smoothstep(9.0, 9.5, mo)) * 0.35; }
    else if (s < 6.5) { leaf = vec3(.23, .40, .20); dotc = vec3(.82, .86, .48); dots = smoothstep(7.8, 8.3, mo) * (1.0 - smoothstep(9.6, 10.0, mo)) * 0.4; }
    else if (s < 7.5) { leaf = vec3(.46, .64, .26); dotc = vec3(.22, .42, .86); dots = 0.16; }
    else if (s < 8.5) { leaf = vec3(.46, .55, .47); dotc = vec3(.92, .74, .26); dots = (1.0 - smoothstep(0.6, 1.2, mo)) * 0.25 + smoothstep(11.2, 11.8, mo) * 0.25; }
    else if (s < 9.5) { leaf = mix(vec3(.40, .66, .26), vec3(.50, .74, .30), smoothstep(1.5, 2.5, mo) * (1.0 - smoothstep(4.5, 5.5, mo))); }
    else if (s < 10.5) { leaf = vec3(.19, .34, .17); dotc = vec3(.78, .14, .14); dots = smoothstep(3.8, 4.4, mo) * (1.0 - smoothstep(6.6, 7.2, mo)) * 0.4; }
    else if (s < 11.5) { leaf = vec3(.40, .60, .26); dotc = vec3(.80, .86, .52); dots = smoothstep(0.8, 1.4, mo) * (1.0 - smoothstep(2.6, 3.2, mo)) * 0.45; }
    else if (s < 12.5) { leaf = vec3(.36, .52, .26); float bl = smoothstep(6.6, 7.0, mo) * (1.0 - smoothstep(7.8, 8.3, mo));
      dec = smoothstep(4.6, 5.2, mo) * (1.0 - smoothstep(6.4, 6.8, mo)); leaf = mix(mix(leaf, vec3(.78, .64, .30), smoothstep(3.6, 4.4, mo)), vec3(.98, .84, .88), bl); }
    else if (s < 13.5) { leaf = vec3(.34, .44, .27); }
    else { leaf = vec3(.86, .87, .86); dotc = vec3(.85, .14, .16); dots = smoothstep(6.8, 7.4, mo) * (1.0 - smoothstep(10.4, 11.0, mo)) * 0.3; cropWet = 0.4; }
    float tl = s > 7.5 && s < 9.5 || s > 13.5 ? 0.0 : (s > 3.5 && s < 6.5 ? 0.18 : 0.11);
    float gap = tl > 0.0 ? aaP(vUV.x / tl + seed * 7.0, 0.16) : 0.0;     // spaces between the trees along the row
    vec3 cc = mix(leaf, vec3(.50, .43, .35), dec) * (0.86 + 0.22 * mott) * (1.0 - 0.25 * gap);
    float dd = step(1.0 - dots, cH2(floor(vWp.xz / 0.028)));
    cc = mix(cc, dotc, mix(dots * 0.8, dd, det));
    if (part > 1.5) {                                          // canopy hedge
      if (s > 10.5 && s < 11.5) {                              // hops: green bines Oct-Mar, then bare poles and wires
        float bine = smoothstep(9.0, 10.5, mo) + 1.0 - smoothstep(2.6, 3.4, mo);
        if (bine < 0.5) { if (fract(vUV.x / 0.1) > 0.14) discard; cc = vec3(.52, .47, .40); }
        else cc = mix(leaf, vec3(.62, .70, .42), 0.35 * step(0.5, fract(vUV.x / 0.03))) * (0.9 + 0.2 * mott);
      }
      c = cc;
    } else {                                                    // ground between the rows
      vec3 gr = s > 3.5 && s < 4.5 || s > 12.5 && s < 13.5 ? vec3(.68, .50, .36) : s > 7.5 && s < 9.5 ? vec3(.62, .44, .32) : vec3(.52, .60, .38);
      if (s < 0.5 || s > 11.5 && s < 12.5) gr = vec3(.70, .62, .46);   // sandy Riverland / Sunraysia floors
      if (s > 13.5) gr = vec3(.58, .44, .34);
      c = gr * (0.9 + 0.15 * mott);
      if (s > 7.5 && s < 9.5 || s > 13.5) {                    // low crops drawn flat: pineapples, tea hedges, strawberry beds
        float wr = s > 8.5 ? 0.8 : 0.6;
        c = mix(c, cc, aaP(vUV.y / max(vA.z, 0.02) + 0.5, wr));
      }
      c = mix(c, vec3(.74, .68, .54), aaL(bedge, 0.03));
    }
  }
  else if (ty < 5.5) {                                        // ---- centre pivot
    vec2 q = vUV; float R = min(hs.x, hs.y) * 0.97, r = length(q);
    vec3 dry = sub < 0.5 ? vec3(.70, .62, .45) : sub < 1.5 ? vec3(.56, .62, .40) : vec3(.72, .50, .34);
    dry *= 0.94 + 0.1 * mott;
    float k = cH(seed * 17.0), k2 = cH(seed * 29.0);
    vec3 crop;
    if (k < 0.35) crop = vec3(.42, .62, .28);                               // lucerne
    else if (k < 0.55) crop = cal(mo, vec3(.38,.58,.26), vec3(.56,.60,.30), vec3(.78,.68,.38), vec3(.76,.66,.42), vec3(.56,.46,.34), vec3(.50,.42,.32), vec3(.50,.42,.32), vec3(.48,.40,.30), vec3(.42,.36,.28), vec3(.40,.50,.28), vec3(.36,.56,.26), vec3(.34,.58,.25));   // maize
    else if (k < 0.7) crop = mix(vec3(.38, .31, .25), vec3(.36, .56, .27), aaP(dot(q, vec2(0.7, 0.7)) / 0.07, 0.6));   // potatoes / onions in rows
    else if (k < 0.85) crop = wheatC(mo);
    else crop = pastureC(mo) * vec3(0.9, 1.08, 0.92);
    // the arm sweeps round; a wetter sector just behind it, and a half-harvested pie slice on some
    float ang = atan(q.y, q.x), arm = seed * 6.2832 + uTime * 0.035 * uCP.w;
    float da = mod(ang - arm + 31.4159, 6.2832);
    if (k2 < 0.3 && da > 3.1416) crop = mix(crop, vec3(.62, .54, .40), 0.7);
    crop *= 1.0 - 0.13 * (1.0 - smoothstep(0.0, 0.7, da));
    crop *= 1.0 - 0.07 * rowDet * aaL(abs(fract(r / 0.13) - 0.5) * 0.13, 0.008);
    float ad = abs(sin(ang - arm)) * r; float onArm = step(0.0, cos(ang - arm)) * aaL(ad, 0.012) * step(r, R);
    crop = mix(crop, vec3(.32, .33, .34), onArm);
    crop = mix(crop, vec3(.34, .34, .36), aaL(r, 0.03));
    float inside = 1.0 - smoothstep(R - max(fwidth(r), 0.005), R, r);
    c = mix(dry, crop * (0.94 + 0.1 * mott), inside);
    c = mix(c, vec3(.74, .67, .52), aaL(bedge, 0.02) * 0.6);
  }
  else if (ty < 6.5) {                                        // ---- dairy pasture (irrigated on sub 1)
    vec3 g = sub > 0.5 ? vec3(.40, .62, .28) : cal(mo, vec3(.58,.60,.36), vec3(.60,.60,.36), vec3(.56,.60,.36), vec3(.48,.62,.32), vec3(.44,.62,.30), vec3(.42,.62,.30), vec3(.40,.62,.29), vec3(.40,.63,.29), vec3(.40,.64,.29), vec3(.42,.64,.30), vec3(.48,.62,.32), vec3(.54,.61,.34));
    g *= 0.84 + 0.26 * ch;                                    // rotational grazing: each paddock at its own regrowth
    g *= 0.94 + 0.1 * mott;
    c = mix(g, vec3(.78, .76, .60), aaL(edge, 0.008));        // electric fences
    c = mix(c, vec3(.70, .64, .50), aaL(abs(p.y - hs.y), 0.028)); // the laneway to the dairy
    float tr = aaL(length(cl - cs * vec2(0.5, 0.15)), 0.025);  // a trough per paddock
    c = mix(c, vec3(.55, .58, .62), tr);
  }
  else if (ty < 7.5) {                                        // ---- Tasmania: poppies, potatoes, cereals
    if (ch < 0.42) {
      vec3 fcol = ch < 0.16 ? vec3(.92, .52, .68) : ch < 0.3 ? vec3(.68, .46, .78) : vec3(.96, .94, .92);
      vec3 g = cal(mo, vec3(.62,.67,.52), vec3(.72,.62,.42), vec3(.58,.48,.34), vec3(.54,.56,.40), vec3(.52,.42,.31), vec3(.50,.40,.30), vec3(.50,.52,.44), vec3(.50,.58,.50), vec3(.50,.60,.52), vec3(.48,.62,.50), vec3(.48,.62,.46), vec3(.52,.60,.48));
      float fl = smoothstep(10.6, 11.1, mo) * (1.0 - smoothstep(11.8, 12.0, mo)) + (1.0 - smoothstep(0.0, 0.25, mo)) * 0.6;
      float fm = mix(fl * 0.85, step(1.0 - fl * 0.9, cH2(floor(vWp.xz / 0.025))), det) * (0.75 + 0.25 * mott);
      c = mix(g * (0.94 + 0.1 * mott), fcol, clamp(fm, 0.0, 1.0));
      c *= 1.0 - 0.05 * rowDet * aaP(rc / 0.06, 0.4);
    } else if (ch < 0.68) {
      float t = mod(mo - 9.0, 12.0);   // 0 = Oct planting
      float cov = smoothstep(1.0, 3.0, t) * (1.0 - smoothstep(5.0, 6.5, t)) * 0.9;
      vec3 leaf = mix(vec3(.36, .54, .26), vec3(.62, .54, .32), smoothstep(4.5, 5.5, t));
      float fl = smoothstep(2.6, 3.1, t) * (1.0 - smoothstep(3.8, 4.3, t));
      leaf = mix(leaf, ch < 0.55 ? vec3(.94, .92, .90) : vec3(.70, .56, .82), fl * mix(0.25, step(0.7, cH2(floor(vWp.xz / 0.03))), det));
      vec3 soil = mix(vec3(.44, .26, .20), vec3(.54, .33, .25), aaP(rc / 0.09, 0.5));   // red krasnozem
      c = mix(soil, leaf, aaP(rc / 0.09 + 0.5 - cov * 0.5, cov));
      if (t > 7.0) c = pastureC(mo) * vec3(0.9, 1.06, 0.9);
    } else if (ch < 0.84) c = wheatC(mod(mo - 1.0, 12.0)) * (0.94 + 0.1 * mott);
    else c = vec3(.46, .62, .32) * (0.92 + 0.12 * mott);
    c = mix(c, vec3(.36, .46, .28), aaL(bedge, 0.04) * step(0.4, cH(seed * 5.0)));   // hawthorn / cypress hedgerows
    c = mix(c, vec3(.70, .62, .48), aaL(edge, 0.015) * 0.7);
  }
  else if (ty < 8.5) {                                        // ---- market gardens and glasshouses
    if (sub > 0.5) {
      c = mix(vec3(.84, .87, .88), vec3(.68, .72, .74), aaP(rc / 0.035, 0.3)) * (0.95 + 0.06 * mott);
      cropWet = 0.55;
      c = mix(c, vec3(.60, .58, .52), aaL(edge, 0.02));
    } else {
      float sw = 0.06 + 0.05 * ch, si = floor(rc / sw), sh = cH(si * 3.7 + ch * 91.0);
      vec3 pal = sh < 0.18 ? vec3(.62, .78, .36) : sh < 0.32 ? vec3(.46, .62, .54) : sh < 0.42 ? vec3(.52, .30, .42) : sh < 0.58 ? vec3(.40, .58, .26)
               : sh < 0.7 ? vec3(.54, .41, .31) : sh < 0.8 ? vec3(.48, .60, .50) : sh < 0.9 ? vec3(.70, .76, .40) : vec3(.86, .86, .84);
      vec3 avg = vec3(.56, .58, .42);
      c = mix(avg, pal, det * 0.85 + 0.15) * (0.94 + 0.1 * mott);
      c = mix(c, vec3(.62, .52, .40), aaL(edge, 0.015));
    }
  }
  else if (ty < 9.5) {                                        // ---- ring tank / storage dam
    if (part > 3.5) { c = vec3(.30, .47, .52) * (0.95 + 0.08 * cN(vWp.xz * 3.0 + uTime * 0.05)); cropWet = 1.0; }
    else c = mix(vec3(.66, .58, .43), vec3(.58, .62, .42), 0.5 * mott);
  }
  else if (ty < 10.5) {                                       // ---- cane tramline (2 ft gauge)
    float acr = abs(vUV.y) / max(hs.y, 1e-3);
    c = mix(vec3(.46, .42, .38), vec3(.30, .24, .20), aaP(vUV.x / 0.03, 0.35) * step(acr, 0.7));
    c = mix(c, vec3(.70, .70, .72), aaL(abs(acr - 0.38) * hs.y, 0.004));
  }
  else {                                                      // ---- supply channel
    float acr = abs(vUV.y) / max(hs.y, 1e-3);
    float wet = step(acr, 0.62);
    c = mix(vec3(.64, .60, .44), vec3(.31, .48, .53) * (0.95 + 0.08 * cN(vWp.xz * 2.0 + uTime * 0.08)), wet);
    cropWet = wet;
  }
  return c;
}`;

export function fieldMaterial() {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0 });
  mat.polygonOffset = true; mat.polygonOffsetFactor = -1; mat.polygonOffsetUnits = -1;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uMonth = monthUniform; sh.uniforms.uTime = cropTime; sh.uniforms.uCP = cropParams; sh.uniforms.uNight = nightUniform;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\n" + VERT_HEAD + VERT_PAT)
      .replace("#include <begin_vertex>", VERT_BEGIN + "\n  vPat = wPat(position.xz);");
    patUniforms(sh);
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\n" + FRAG_HEAD + "varying vec2 vPat;\n" + PAT_GLSL)
      // --- polish --- the weather patterns reach the paddocks: browner in drought, lusher after rain. Not water, dams,
      // tramlines, channels or glasshouses; irrigated crops (cotton, rice, orchards, pivots, dairy, vegetables) hold on longer.
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec3 _cc = cropColour();
        if (vPat.x + vPat.y > 0.02) {
          float _ty = floor(mod(vA.x + 0.5, 32.0)), _sub = floor((vA.x + 0.5) / 32.0);
          float _veg = step(_ty, 8.5) * (1.0 - step(0.3, cropWet)) * (1.0 - step(7.5, _ty) * step(0.5, _sub));
          float _exp = (_ty < 0.5 || (_ty > 6.5 && _ty < 7.5) || (_ty > 1.5 && _ty < 2.5)) ? 1.0 : 0.5;
          _cc = mix(_cc, wPatTint(_cc, vPat, _exp), _veg);
        }
        diffuseColor.rgb = pow(_cc, vec3(2.2));`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, 0.16, cropWet * min(1.0, uCP.y));")
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        {
          float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
          totalEmissiveRadiance += cropWet * uCP.y * (0.05 + 0.5 * fr) * vec3(0.55, 0.68, 0.78) * (1.0 - 0.85 * uNight);
        }`);
  };
  mat.customProgramCacheKey = () => "crops-field";
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depth.onBeforeCompile = (sh) => {
    sh.uniforms.uMonth = monthUniform; sh.uniforms.uTime = cropTime; sh.uniforms.uCP = cropParams;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\n" + VERT_HEAD).replace("#include <begin_vertex>", VERT_BEGIN);
  };
  depth.customProgramCacheKey = () => "crops-field-depth";
  return { mat, depth };
}

// ---------- instanced kit (buildings, machines, trains) ----------
const KIT_HEAD = `
uniform vec3 uCamPos; uniform vec2 uFade; uniform float uMonth; uniform float uTime;
attribute float aPart; attribute float aPhase; attribute float aAnim; attribute vec3 aC; attribute vec4 aKit; attribute vec4 aKit2;
float kitWin(float start, float len) {
  if (len >= 12.0) return 1.0;
  if (len <= 0.0) return 0.0;
  float ph = mod(mod(uMonth - 1.0, 12.0) - start + 24.0, 12.0);
  return smoothstep(0.0, 0.15, ph) * (1.0 - smoothstep(len - 0.15, len, ph));
}`;
const KIT_BEGIN = `
  vec4 _io = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  float _f = 1.0 - smoothstep(uFade.x, uFade.y, distance(_io.xyz, uCamPos));
  if (aPart > -0.5) _f *= step(0.5, mod(floor(aKit.x / exp2(aPart) + 0.01), 2.0));
  float _w = kitWin(aKit.y, aKit.z);
  if (aPhase > 0.5 && aPhase < 1.5) _f *= _w; else if (aPhase > 1.5 && aPhase < 2.5) _f *= 1.0 - _w;
  else if (aPhase > 2.5) _f *= kitWin(aKit2.y, aKit2.z);
  vec3 transformed = position;
  if (aAnim > 0.5 && aAnim < 1.5) {          // steam: rises, swells and thins out, on a loop
    float ph = fract(uTime * 0.06 + aKit.w * 3.0 + aC.y * 1.7 + aC.x * 0.37);
    transformed = aC + (position - aC) * (0.6 + 1.6 * ph) * (1.0 - smoothstep(0.7, 1.0, ph)) + vec3(ph * 0.25, ph * 0.7, ph * 0.1);
  } else if (aAnim > 1.5) {                  // machine driving across its paddock with the harvest front
    float ph = clamp(mod(mod(uMonth - 1.0, 12.0) - aKit.y + 24.0, 12.0) / max(aKit.z, 0.01), 0.0, 1.0);
    transformed.x += (ph - 0.5) * aKit2.x;
  }
  transformed *= _f;`;

export function kitMaterial(fade, key) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, flatShading: true });
  const inject = (sh) => {
    sh.uniforms.uCamPos = camUniform; sh.uniforms.uFade = fade; sh.uniforms.uMonth = monthUniform; sh.uniforms.uTime = cropTime;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\n" + KIT_HEAD)
      .replace("#include <begin_vertex>", KIT_BEGIN);
  };
  mat.onBeforeCompile = (sh) => inject(sh);
  mat.customProgramCacheKey = () => "crops-kit-" + key;
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depth.onBeforeCompile = (sh) => inject(sh);
  depth.customProgramCacheKey = () => "crops-kit-depth-" + key;
  return { mat, depth };
}
// --- end crops agent ---
