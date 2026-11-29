// Calibration for the shock roller: runs long games on autopilot and prints how often each shock
// happened (per decade) and what the economy averaged, with the roller on and off.
//   node tools/calibrate-shocks.mjs [years=60] [seeds=4] [difficulty=standard]
import { SharedEconomy } from "../vendor/ozbot-economy.mjs";
import { ShockEngine, TUNE } from "../hub/shocks/engine.js";

const years = +process.argv[2] || 60, seeds = +process.argv[3] || 4, difficulty = process.argv[4] || "standard";
for (const kv of process.argv.slice(5)) { const [k, v] = kv.split("="); TUNE[k] = isNaN(+v) ? (k === "only" ? v.split(",") : v) : +v; }
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;

function run(seed, on) {
  const eco = new SharedEconomy({ seed }), sh = new ShockEngine(seed, null, { on, difficulty });
  const acc = { gap: [], cpi: [], u: [], g: [], cash: [] }; let liveBad = 0, maxDebt = 0;
  for (let m = 0; m < years * 12; m++) {
    sh.month(eco); const s = eco.advanceMonth();
    if (m >= 24) { acc.gap.push(s.national.outputGap); acc.cpi.push(s.national.cpi); acc.u.push(s.national.unemployment); acc.g.push(s.national.gdpGrowth); acc.cash.push(s.national.cash); }
    liveBad += sh.active.filter((r) => r.tone === "bad" && r.tier !== "minor" && sh.stageOf(r, eco.month) === "active").length;
    maxDebt = Math.max(maxDebt, s.budget.debtGDP);
  }
  return { gap: mean(acc.gap), cpi: mean(acc.cpi), u: mean(acc.u), g: mean(acc.g), cash: mean(acc.cash), debt: eco.snapshot().budget.debtGDP, maxDebt, counts: sh.s.counts, liveBad: liveBad / (years * 12), news: eco.ms.news.length };
}
const t0 = Date.now(), on = [], off = [];
for (let i = 1; i <= seeds; i++) { on.push(run(i * 101, true)); off.push(run(i * 101, false)); }
const row = (name, a) => console.log(name.padEnd(8), "gap", mean(a.map((r) => r.gap)).toFixed(2), "growth", mean(a.map((r) => r.g)).toFixed(2), "cpi", mean(a.map((r) => r.cpi)).toFixed(2), "u", mean(a.map((r) => r.u)).toFixed(2), "cash", mean(a.map((r) => r.cash)).toFixed(2), "debt end", a.map((r) => r.debt.toFixed(0)).join("/"), "max", a.map((r) => r.maxDebt.toFixed(0)).join("/"));
console.log(`${years} years x ${seeds} seeds, ${difficulty}, TUNE ${JSON.stringify(TUNE)} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
row("quiet", off); row("shocks", on);
console.log("big bad events active at once, average:", mean(on.map((r) => r.liveBad)).toFixed(2));
const tot = {}; for (const r of on) for (const [k, v] of Object.entries(r.counts)) tot[k] = (tot[k] || 0) + v;
const dec = years * seeds / 10;
console.log("per decade:"); for (const k of Object.keys(tot).sort()) console.log("  " + k.padEnd(26), (tot[k] / dec).toFixed(2));
