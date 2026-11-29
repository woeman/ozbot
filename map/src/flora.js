// --- flora agent ---
// Colourful flora, flowering with the month (S.lighting.month):
//   jacarandas (purple, Oct-Dec: Brisbane, Grafton, Sydney suburbs ...), Illawarra flame trees (red, Nov-Dec),
//   poinciana and frangipani in the tropical towns, wattle (gold, Jul-Sep, everywhere in the settled bush),
//   bottlebrush and grevillea (red shrubs, Sep-Jan), Sturt's desert pea patches in the arid zone (Jul-Oct),
//   Mid West WA everlasting carpets (pink / yellow / white, Aug-Oct) and autumn-coloured deciduous trees in the
//   cool-climate towns (Mar-May). Three instanced models (flowering tree, flowering shrub, ground carpet), with the
//   bloom colour mixed in the vertex shader so the season runs live without rebuilding.
import * as THREE from "three";
import { B } from "./terrain.js";
import { mulberry, fbm, toXZ } from "./geo.js";
import { sp, smerge, seasonMaterial, seasonChunks, monthUniform } from "./season.js";

// a ground patch: a low irregular disc of colour with tufts on it (unit radius)
function carpetGeo() {
  const rnd = mulberry(31), parts = [];
  const disc = new THREE.CircleGeometry(1, 9).rotateX(-Math.PI / 2);
  const p = disc.attributes.position;
  for (let i = 1; i < p.count; i++) { const k = 0.7 + rnd() * 0.45; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  parts.push(sp(disc.translate(0, 0.03, 0), "#ffffff", 10));
  for (let i = 0; i < 9; i++) {
    const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 0.8, s = 0.12 + rnd() * 0.12;
    parts.push(sp(new THREE.ConeGeometry(s, s * 0.9, 4).translate(Math.cos(a) * r, s * 0.4, Math.sin(a) * r), i % 3 ? "#ffffff" : "#d8d8d8", 10));
  }
  return smerge(parts);
}

const C = (h) => new THREE.Color(h);
// lon, lat, radius km, weight
// (suburban street jacarandas are drawn by cities.js; these are the river country, bushland edges and the city fringe)
const JACARANDA = [[152.94, -29.69, 14, 2.2], [152.6, -29.4, 18, 0.8], [153.0, -29.1, 14, 0.6], [152.72, -27.55, 30, 0.9], [152.55, -27.2, 20, 0.7],
  [153.15, -27.9, 14, 0.8], [151.95, -27.56, 12, 0.9], [153.28, -28.81, 10, 0.8], [152.70, -25.53, 9, 0.5], [152.85, -26.6, 14, 0.6],
  [150.85, -33.55, 22, 1.2], [151.25, -33.55, 16, 0.6], [150.7, -34.0, 16, 0.6], [151.65, -32.75, 14, 0.5], [152.9, -31.1, 12, 0.4]];
const FLAME = [[150.88, -34.42, 16, 1.4], [151.20, -33.75, 16, 0.6], [153.05, -30.30, 22, 0.8], [152.92, -31.43, 14, 0.5], [153.02, -27.48, 20, 0.6], [153.25, -28.6, 14, 0.5]];
const TROPIC = [[130.84, -12.46, 16, 1.4], [145.77, -16.92, 13, 1.2], [146.80, -19.26, 13, 1], [149.18, -21.14, 10, 0.8], [150.51, -23.38, 9, 0.6],
  [122.24, -17.96, 7, 0.5], [132.26, -14.46, 5, 0.3], [148.25, -20.27, 6, 0.4], [145.97, -17.52, 6, 0.4], [151.25, -23.85, 6, 0.3]];
const AUTUMN = [[146.96, -36.73, 7, 1.6], [147.17, -36.62, 4, 0.5], [144.58, -37.40, 6, 1.1], [144.14, -37.35, 5, 0.7], [147.32, -42.88, 10, 1.2],
  [147.14, -41.44, 7, 0.8], [149.13, -35.28, 13, 1.6], [149.10, -33.28, 7, 0.9], [150.36, -33.56, 7, 1], [151.93, -28.65, 6, 0.6],
  [151.67, -30.51, 7, 0.8], [143.85, -37.56, 6, 0.6], [138.72, -35.00, 5, 0.6], [146.32, -41.18, 4, 0.3], [148.62, -36.42, 5, 0.4]];

// All flora items. Trees and shrubs join the single-tree instancer in props.js (the tree / shrub models' crowns are
// bloom parts, so a flowering tree costs no extra draw call); carpets are drawn here.
export function floraItems(T, S, clear) {
  const F = S.flora, out = { trees: [], shrubs: [], pea: [], wild: [], counts: {} };
  if (!F || !F.enabled) return out;
    const G = T.G, W = T.weights, N = T.N, rnd = mulberry(5150), sc = F.scale * (S.trees?.scale ?? 1);
    const land = (x, z, m = 200) => { const k = T.indexAt(x, z); return k >= 0 && G.mask[k] > m && !T.lakeType[k] ? k : -1; };
    const trees = out.trees, shrubs = out.shrubs, counts = out.counts;
    const blend = (a, b, t) => a.clone().lerp(b, t);
    const tree = (kind, x, z, h, leaf, bloom, season, wide = 1) => {
      const y = T.heightAt(x, z); if (y < 0.05) return;
      if (kind !== "autumn") { const k = T.indexAt(x, z); if (k < 0 || W[k * 8 + B.urban] > 0.3) return; }   // suburbs have the cities' street trees
      const s = h * sc * (0.75 + rnd() * 0.5);
      trees.push({ x, y: y - 0.05, z, sx: s * wide, sy: s * (0.85 + rnd() * 0.3), sz: s * wide, rot: rnd() * 6.28, color: leaf.clone().multiplyScalar(0.88 + rnd() * 0.22), bloom: bloom.clone().multiplyScalar(0.9 + rnd() * 0.18), season });
      counts[kind] = (counts[kind] || 0) + 1;
    };
    // clustered around town centres: gaussian-ish scatter, kept on land
    const around = (list, total, fn) => {
      const sumW = list.reduce((a, c) => a + c[3], 0);
      for (const [lon, lat, r, w] of list) {
        const n = Math.round((total * w) / sumW), [cx, cz] = toXZ(lon, lat);
        for (let i = 0, made = 0; i < n * 3 && made < n; i++) {
          const a = rnd() * 6.28, d = r * Math.sqrt(-Math.log(1 - rnd() * 0.95)) * 0.6;
          const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
          const k = land(x, z, 180); if (k < 0 || W[k * 8 + B.urban] > 0.3) continue;   // not inside the suburbs
          fn(x, z); made++;
        }
      }
    };
    const leafGreen = C("#6f8c55"), leafDark = C("#5f7d4c"), leafGrey = C("#82916a");
    // jacarandas: lilac-violet, October to mid December
    const jac = [C("#8e7bb8"), C("#9a86c2"), C("#8371ae")];
    around(JACARANDA, F.jacarandas, (x, z) => tree("jacaranda", x, z, 2.5, leafGreen, jac[Math.floor(rnd() * 3)], [9.9 + rnd() * 0.4, 2.4, 0, 0], 1.2));
    // Illawarra flame trees: scarlet, Nov-Dec
    around(FLAME, F.flameTrees, (x, z) => tree("flame", x, z, 2.2, leafDark, C(rnd() < 0.5 ? "#c4473a" : "#b8403a"), [10.6 + rnd() * 0.4, 2.0, 0, 0], 0.9));
    // tropical towns: poinciana (red-orange, Nov-Feb, wide umbrella), frangipani (cream / pink, Oct-Apr, small)
    around(TROPIC, F.tropicalFlowers, (x, z) => {
      if (rnd() < 0.55) tree("poinciana", x, z, 1.9, C("#5f8a4a"), C(rnd() < 0.6 ? "#c9573a" : "#c46a3a"), [10.8, 3.6, 0, 0], 1.45);
      else tree("frangipani", x, z, 1.2, C("#6f8a50"), C(rnd() < 0.5 ? "#eadcc8" : "#e3b9b0"), [9.6, 6.5, 0, 0], 1.0);
    });
    // autumn colour in the cool-climate towns: gold, orange and red, March-May
    const aut = [C("#c9a040"), C("#c47a36"), C("#b5543a"), C("#d2b04a")];
    around(AUTUMN, F.autumnTrees, (x, z) => tree("autumn", x, z, 1.7, C("#6c8a4e"), aut[Math.floor(rnd() * 4)], [2.9 + rnd() * 0.5, 2.6, 0, 0], 0.95));

    // spread through the country by colour zone: a per-cell expectation, like the trees
    const spread = (total, pf, fn) => {
      let sum = 0; const pr = new Float32Array(N);
      for (let k = 0; k < N; k++) { if (G.mask[k] < 200 || T.lakeType[k]) continue; const p = pf(k, k * 8); if (p > 0) { pr[k] = p; sum += p; } }
      const per = total / Math.max(1e-6, sum), dx = Math.abs(T.dx), dz = Math.abs(T.dz);
      for (let k = 0; k < N; k++) {
        let e = pr[k] * per;
        while (e > 0) { if (rnd() < Math.min(1, e)) { const x = T.X[k] + (rnd() - 0.5) * dx, z = T.Z[k] + (rnd() - 0.5) * dz; if (!clear || !clear(x, z)) fn(x, z, k); } e -= 1; }
      }
    };
    const south = (k) => Math.min(1, Math.max(0, (-24 - T.lat[k]) / 5));
    // wattle: golden yellow, late winter to spring, all through the settled south-east and south-west
    const wat = [C("#d6b13c"), C("#dcbc48"), C("#cfa834")];
    spread(F.wattle, (k, o) => (W[o + B.bush] * 0.8 + W[o + B.farm] * 0.35 + W[o + B.scrub] * 0.25 + W[o + B.alpine] * 0.3 + W[o + B.coast] * 0.3) * (0.2 + 0.8 * south(k)) * (0.6 + 0.6 * fbm(T.lon[k] * 1.7, T.lat[k] * 1.7, 2)),
      (x, z) => tree("wattle", x, z, 1.35, leafGrey, wat[Math.floor(rnd() * 3)], [6.6 + rnd() * 0.6, 3.0, 0, 0], 1.1));
    // bottlebrush and grevillea shrubs: red, spring into summer; heath, coast and forest edges
    const bb = [C("#b8443a"), C("#c25a3c"), C("#ad3c3c"), C("#c46a7a")];
    spread(F.bottlebrush, (k, o) => (W[o + B.coast] * 1.2 + W[o + B.bush] * 0.35 + W[o + B.farm] * 0.12 + W[o + B.scrub] * 0.1) * (0.3 + 0.7 * south(k)) + (T.lon[k] < 120 && T.lat[k] < -30 ? 0.6 * (W[o + B.bush] + W[o + B.farm] * 0.4) : 0),
      (x, z) => {
        const y = T.heightAt(x, z); if (y < 0.05) return;
        const s = 1.2 * sc * (0.7 + rnd() * 0.6);
        shrubs.push({ x, y: y - 0.04, z, sx: s, sy: s * (0.8 + rnd() * 0.4), sz: s, rot: rnd() * 6.28, color: leafDark.clone().multiplyScalar(0.9 + rnd() * 0.2), bloom: bb[Math.floor(rnd() * 4)].clone(), season: [8.7 + rnd() * 0.8, 4.2, 0, 0] });
        counts.bottlebrush = (counts.bottlebrush || 0) + 1;
      });
    const carpet = (carpets, kind, x, z, r, leaf, bloom, season) => {
      const y = T.heightAt(x, z); if (y < 0.05) return;
      const s = r * F.carpetScale * (0.7 + rnd() * 0.6);
      carpets.push({ x, y: y - 0.02, z, sx: s, sy: s * 0.6, sz: s * (0.7 + rnd() * 0.5), rot: rnd() * 6.28, color: leaf, bloom: bloom.clone().multiplyScalar(0.92 + rnd() * 0.14), season });
      counts[kind] = (counts[kind] || 0) + 1;
    };
    // Sturt's desert pea: scarlet patches across the arid zone after winter rain
    const pea = [C("#b8352e"), C("#c2402f"), C("#aa2f2c")];
    spread(F.desertPea, (k, o) => (W[o + B.desert] * 0.7 + W[o + B.scrub] * 0.5) * (G.rain[k] > 25 ? 1 : 0.3) * Math.max(0, 0.3 + fbm(T.lon[k] * 0.8 + 3, T.lat[k] * 0.8, 2)) * (T.lat[k] < -19 ? 1 : 0.3),
      (x, z) => carpet(out.pea, "desertPea", x, z, 1.3, C("#8a9070"), pea[Math.floor(rnd() * 3)], [6.6 + rnd() * 0.6, 3.8, 0, 1]));
    // WA wildflowers: Mid West everlastings carpets, pink / yellow / white, in a dense band, plus the south-west
    const wf = [C("#d39aa8"), C("#c98a9a"), C("#e6e0d2"), C("#d8c46c"), C("#d2b45a")];
    // drifts: neighbouring patches share a hue (pink everlastings here, yellow there, white between)
    const drift = (x, z) => wf[Math.min(wf.length - 1, Math.max(0, Math.floor(((fbm(x * 0.025 + 7, z * 0.025, 2) + 1) / 2) * wf.length + (rnd() - 0.5) * 1.4)))];
    const midwest = (k) => { const lo = T.lon[k], la = T.lat[k]; if (lo > 118.5 || la > -25.8 || la < -31.2) return 0; return Math.min(1, (118.5 - lo) / 1.2) * Math.min(1, (la + 31.2) / 0.8) * Math.min(1, (-25.8 - la) / 0.8); };
    spread(F.wildflowers, (k, o) => {
      const mw = midwest(k) * (W[o + B.scrub] * 1.0 + W[o + B.farm] * 0.55 + W[o + B.coast] * 0.8 + W[o + B.desert] * 0.25) * 4;
      const sw = T.lon[k] < 119.5 && T.lat[k] < -31 ? (W[o + B.farm] * 0.25 + W[o + B.bush] * 0.2 + W[o + B.coast] * 0.4) : 0;
      const fl = T.lon[k] > 137.8 && T.lon[k] < 139.6 && T.lat[k] > -33.5 && T.lat[k] < -30 ? W[o + B.scrub] * 0.25 : 0;   // Flinders Ranges spring
      return (mw + sw + fl) * (0.6 + 0.5 * fbm(T.lon[k] * 2.3, T.lat[k] * 2.3 + 5, 2));
    }, (x, z) => carpet(out.wild, "wildflowers", x, z, 1.5, C("#8f9670"), drift(x, z), [7.5 + rnd() * 0.5, 3.0, 0, 1]));

    return out;
}

export class Flora {
  constructor(scene, terrain) {
    this.T = terrain; this.group = new THREE.Group(); scene.add(this.group);
    this.cfade = { value: new THREE.Vector4(500, 1000, 0, 0) };
    this.grow = { value: new THREE.Vector2(220, 2.2) };
    const c = seasonMaterial(this.cfade, this.grow, "floracarpet", { polygonOffset: 1 });
    this.cmat = c.mat; this.cdepth = c.depth;
    this.sets = []; this.counts = {}; this.tris = 0;
  }
  // props.rebuild() has already made the flora items (props.flora)
  rebuild(S, props) {
    for (const s of this.sets) s.dispose(); this.sets = [];
    const F = S.flora, out = props.flora; this.counts = out ? out.counts : {}; this.tris = 0;
    if (!F || !F.enabled || !out) return;
    if (!this.geo) this.geo = carpetGeo();
    this.cfade.value.set(F.fadeStartKm * F.carpetFade, F.fadeEndKm * F.carpetFade, 0, 0);
    this.grow.value.set(F.carpetGrowth > 0 ? 220 : 0, 1 + F.carpetGrowth);
    for (const [items, gate] of [[out.pea, [6.4, 4.3]], [out.wild, [7.3, 3.8]]]) {
      if (!items.length) continue;
      const s = seasonChunks(this.group, this.geo, this.cmat, this.cdepth, items, this.cfade, 900, false, 0.35);
      s.gate = gate; this.sets.push(s); this.tris += s.tris;
    }
  }
  update(camPos, S) {
    const F = S.flora;
    const m = monthUniform.value = F && F.followSeason === false ? (F.showMonth ?? 10) : S.lighting.month;
    for (const s of this.sets) {
      const ph = (((m - s.gate[0]) % 12) + 12) % 12;
      if (ph > s.gate[1]) { for (const me of s.meshes) me.visible = false; continue; }   // out of season: skip the draw
      s.update(camPos);
    }
  }
}
// --- end flora agent ---
