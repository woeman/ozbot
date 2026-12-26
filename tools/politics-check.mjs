// How politics plays out over many games: who wins elections, how often a career ends early, and whether a
// giveaway before an election pays. Used to set the numbers in hub/politics.js.
//
//   node tools/politics-check.mjs                      every play style, 16 games of 10 years each
//   node tools/politics-check.mjs --seeds 8 --only observe,reckless
//   node tools/politics-check.mjs --pol k=0.3,base=51  try a setting from POL without editing the file
import { runGame, SCENARIOS, PLAYERS } from "./balance.mjs";
import { POL } from "../hub/politics.js";

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf("--" + name); return i < 0 ? dflt : args[i + 1]; };
const SEEDS = +opt("seeds", 16), YEARS = +opt("years", 10);
for (const kv of (opt("pol", "") || "").split(",").filter(Boolean)) { const [k, v] = kv.split("="); POL[k] = +v; }

const quietCard = (d) => (d.options.includes("none") ? "none" : d.options.includes("hold") ? "hold" : d.options[d.options.length - 1]);
const months = (g) => g.politics.monthsToElection(g.snap.date);
Object.assign(PLAYERS, {
  // follows the Bank's staff and leaves the Budget alone: the "sensible" player
  sensible: { seats: { rba: "player", treasurer: "player" }, rba: (g) => g.decideRate(g.rbaAdvice().rate), rbaCard: (d) => d.advice, budget: (g) => g.passBudget(), tCard: (d) => d.advice },
  // the same, but the last Budget before each election hands out as much as the levers allow, and the next takes it back
  eveGiveaway: { seats: { rba: "player", treasurer: "player" }, rba: (g) => g.decideRate(g.rbaAdvice().rate), rbaCard: (d) => d.advice, tCard: (d) => d.advice,
    budget: (g) => (months(g) <= 1 ? g.decideFiscal({ purchasesAdj: 0.04, transfersAdj: 0.03 }, "budget") : g.decideFiscal({ purchasesAdj: 0, transfersAdj: 0 }, "budget")) },
  // a giveaway a year before each election instead (time for it to show up in jobs, and in prices)
  yearOutGiveaway: { seats: { rba: "player", treasurer: "player" }, rba: (g) => g.decideRate(g.rbaAdvice().rate), rbaCard: (d) => d.advice, tCard: (d) => d.advice,
    budget: (g) => (months(g) > 6 && months(g) <= 13 ? g.decideFiscal({ purchasesAdj: 0.02, transfersAdj: 0.02 }, "budget") : g.decideFiscal({ purchasesAdj: 0, transfersAdj: 0 }, "budget")) },
  // payments up 1% of GDP in every Budget until the lever runs out
  drip: { seats: { treasurer: "player" }, tCard: (d) => d.advice, budget: (g) => g.decideFiscal({ transfersAdj: Math.min(0.03, g.fiscal().find((l) => l.key === "transfersAdj").current + 0.01) }, "budget") },
  // a Treasurer who refuses all disaster help
  stingy: { seats: { treasurer: "player" }, tCard: quietCard, budget: (g) => g.passBudget() },
  // deep cuts in the first Budget, held
  cuts: { seats: { treasurer: "player" }, tCard: (d) => d.advice, budget: (g) => g.decideFiscal({ purchasesAdj: -0.02, transfersAdj: -0.015 }, "budget") },
});
const RUNS = {
  observe: SCENARIOS.observe, hawk: SCENARIOS.hawk, dove: SCENARIOS.dove,
  sensible: { label: "Both seats: staff advice, no Budget changes", player: "sensible" },
  adviceRba: SCENARIOS.adviceRba, idleTreasurer: SCENARIOS.idleTreasurer, beginnerRba: SCENARIOS.beginnerRba, frozenRba: SCENARIOS.frozenRba, idleBoth: SCENARIOS.idleBoth,
  eveGiveaway: { label: "Sensible, plus a maximum giveaway in each election Budget", player: "eveGiveaway" },
  yearOutGiveaway: { label: "Sensible, plus a big giveaway a year before each election", player: "yearOutGiveaway" },
  drip: { label: "Treasurer: payments up 1% of GDP every Budget", player: "drip" },
  stingy: { label: "Treasurer: no help after any disaster", player: "stingy" },
  cuts: { label: "Treasurer: deep cuts, held", player: "cuts" },
  reckless: SCENARIOS.reckless, austere: SCENARIOS.austere,
};
const only = (opt("only", "") || "").split(",").filter(Boolean);
const mean = (a) => a.reduce((x, y) => x + y, 0) / (a.length || 1);
console.log(`${SEEDS} games x ${YEARS} years. Elections: share won (majority/minority), mean two-party vote. Endings: how the first one came.`);
for (const [name, sc] of Object.entries(RUNS)) {
  if (only.length && !only.includes(name)) continue;
  const E = [[], [], []], ends = {}, endAt = [], lows = [];
  for (let i = 0; i < SEEDS; i++) {
    let first = null, low = 99;
    const r = runGame(2027 + i * 7919, sc, YEARS, (g) => { const e = g.politics.ended; if (e && !first) first = { kind: e.kind, date: e.date }; low = Math.min(low, g.politics.s.approval); });
    r.game.politics.s.elections.slice(0, 3).forEach((e, k) => { if (!first || e.date <= first.date || first.kind === "finale") E[k].push(e); });
    const k = first ? first.kind : "none"; ends[k] = (ends[k] || 0) + 1; if (first) endAt.push(first.date); lows.push(low);
  }
  const col = (es) => (es.length ? `${es.filter((e) => e.result !== "out").length}/${es.length} (${es.filter((e) => e.result === "majority" || e.result === "landslide").length} maj, ${es.filter((e) => e.result === "landslide").length} land) tpp ${mean(es.map((e) => e.tpp)).toFixed(1)} good ${mean(es.map((e) => e.good)).toFixed(0)}` : "-");
  const sdv = (a) => { const m = mean(a); return Math.sqrt(mean(a.map((x) => (x - m) ** 2))); };
  if (E[0].length) console.log(`\n   first election: vote sd ${sdv(E[0].map((e) => e.tpp)).toFixed(2)} min ${Math.min(...E[0].map((e) => e.tpp))} max ${Math.max(...E[0].map((e) => e.tpp))}; inflation ${mean(E[0].map((e) => e.facts.cpi)).toFixed(1)} unemployment ${mean(E[0].map((e) => e.facts.u)).toFixed(1)} mortgage ${mean(E[0].map((e) => e.facts.mort)).toFixed(1)} debt ${mean(E[0].map((e) => e.facts.debt)).toFixed(0)}; moods ${["mortgage", "workers", "retirees", "business", "bush"].map((id) => mean(E[0].map((e) => e.groups.find((g) => g.id === id).mood)).toFixed(0)).join(" ")}`);
  console.log(`${name}: ${sc.label}\n  1st ${col(E[0])}\n  2nd ${col(E[1])}\n  3rd ${col(E[2])}\n  endings ${JSON.stringify(ends)}  lowest approval mean ${mean(lows).toFixed(0)} min ${Math.min(...lows).toFixed(0)}  ${endAt.sort().slice(0, 6).join(" ")}`);
}
