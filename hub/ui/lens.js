// Map lenses: tint each state by one number from the shared economy and print the number under the
// state's name. Uses only the map's public hooks (oz.S, oz.G, oz.recolour) and its state labels.
import { num, signed } from "./dom.js";

export const LENSES = [
  { id: "off", label: "Map" },
  { id: "unemployment", label: "Jobs", title: "Unemployment rate", legend: "Unemployment by state", get: (s) => s.unemployment, show: (v) => num(v, 1) + "% unemployed", short: (v) => num(v, 1) + "%", minSpan: 0.8, lowGood: true },
  // The states' growth is measured over the year, like the Growth dial. The game's history begins in January 2027, so
  // in the first twelve months there is less than a year to measure and the figure is growth since that January.
  { id: "gsp", label: "Growth", title: "State growth over the year (in the first year: since the game began)", legend: (snap) => (snap.month < 12 ? "State growth since the game began" : "State growth over the year"),
    get: (s) => s.gsp, show: (v, snap) => signed(v, 1, "%") + (snap && snap.month < 12 ? " since the start" : " over the year"), short: (v) => signed(v, 1, "%"), minSpan: 1 },
  { id: "housing", label: "Housing", title: "Median dwelling price", legend: "Median home price by state", get: (s) => s.medianPrice, show: (v) => price(v) + " median home", short: (v) => price(v), minSpan: 300, neutral: true },
  { id: "rain", label: "Rain", title: "Rainfall against normal", legend: "Rain against normal, state by state", get: (s) => s.weather.rainfallAnomaly, show: (v) => (v > 0.25 ? "Wetter than usual" : v < -0.25 ? "Drier than usual" : "Normal rain"), fixed: [-1, 1], rain: true, ends: ["Drier", "Wetter"] },
];
/** A price given in thousands of dollars: "$845k", "$1.27M". */
export const price = (k) => (Math.round(k) >= 1000 ? "$" + (k / 1000).toFixed(2) + "M" : "$" + Math.round(k) + "k");

// colour ramps (low, middle, high), chosen to sit with the Vassalia palette
const RAMP = { good: ["#2f7f8f", "#e8d9b8", "#8f2a3a"], neutral: ["#e8d9b8", "#c9a65b", "#7a1f2a"], rain: ["#b5532d", "#e8d9b8", "#23406b"] };
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
function ramp(stops, t) {
  t = Math.max(0, Math.min(1, t));
  const a = hex(stops[t < 0.5 ? 0 : 1]), b = hex(stops[t < 0.5 ? 1 : 2]), k = t < 0.5 ? t * 2 : t * 2 - 2 + 1;
  return "#" + a.map((x, i) => Math.round(x + (b[i] - x) * k).toString(16).padStart(2, "0")).join("");
}

export class Lens {
  constructor(oz) {
    this.oz = oz; this.id = "off"; this.legend = null;
    this.base = { colours: { ...oz.S.palette.stateColours }, wash: oz.S.terrain.stateWash };
    // find each state's name label and give it a value line
    this.vals = {};
    const byName = Object.fromEntries(oz.G.states.map((s) => [s.name.toUpperCase(), s.code]));
    for (const el of document.querySelectorAll("#labels .lbl-state")) {
      const code = byName[el.textContent.trim()]; if (!code) continue;
      const v = document.createElement("span"); v.className = "lbl-val"; v.hidden = true; el.appendChild(v);
      this.vals[code] = v;
    }
  }
  set(id, snap) { this.id = id; this.update(snap, true); }
  /** Call each month. Recolours the terrain only when a lens is on (or has just been switched off). */
  update(snap, force = false) {
    const L = LENSES.find((l) => l.id === this.id), S = this.oz.S;
    if (!L || L.id === "off") {
      if (force) {
        Object.assign(S.palette.stateColours, this.base.colours); S.terrain.stateWash = this.base.wash;
        for (const v of Object.values(this.vals)) v.hidden = true;
        this.oz.recolour();
      }
      this.legend = null;
      return;
    }
    const codes = Object.keys(snap.states), vals = codes.map((c) => L.get(snap.states[c]));
    let lo = Math.min(...vals), hi = Math.max(...vals);
    if (L.fixed) [lo, hi] = L.fixed;
    else if (hi - lo < L.minSpan) { const mid = (hi + lo) / 2; lo = mid - L.minSpan / 2; hi = mid + L.minSpan / 2; }
    const stops = L.rain ? RAMP.rain : L.neutral ? RAMP.neutral : L.lowGood ? RAMP.good : [...RAMP.good].reverse();
    codes.forEach((c, i) => {
      S.palette.stateColours[c] = ramp(stops, (vals[i] - lo) / (hi - lo));
      if (this.vals[c]) { this.vals[c].textContent = L.show(vals[i], snap); this.vals[c].hidden = false; }
    });
    // what the colours mean, for the key the screen draws beside the lens buttons
    this.legend = { title: typeof L.legend === "function" ? L.legend(snap) : L.legend, stops, lo: L.ends ? L.ends[0] : L.short(lo), hi: L.ends ? L.ends[1] : L.short(hi) };
    S.terrain.stateWash = 0.5;
    this.oz.recolour();
  }
}
