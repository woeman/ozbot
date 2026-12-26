// Plays a scenario many times with different kinds of player and prints how each fares against its tests.
// Use it to set a scenario's numbers so that sensible play wins and neglect loses.
//   node tools/scenario-lab.mjs gfc            every policy, 8 seeds
//   node tools/scenario-lab.mjs gfc 16         16 seeds
//   node tools/scenario-lab.mjs gfc 4 history  one policy, with a month-by-month trace of the first seed
// Policies:
//   auto      both seats on autopilot
//   nothing   a player in both seats who never moves the rate, passes every Budget and plays the do-nothing card
//   history   a player in both seats following the scenario's `playbook` (what Australia did)
//   advice    a Governor who takes the staff advice at every meeting, with an autopilot Treasurer
//   splurge   a player who cuts to the floor and plays the biggest card, and never winds anything back
import { HubGame, LEVERS } from "../hub/game.js";
import { SCENARIO_BY_ID } from "../hub/scenarios/index.js";

const main = import.meta.url === `file://${process.argv[1]}`;
const [id, nSeeds = "8", only] = main ? process.argv.slice(2) : [];
const def = SCENARIO_BY_ID[id] || {};
if (main && !def.id) { console.error("Scenarios: " + Object.keys(SCENARIO_BY_ID).join(", ")); process.exit(1); }

const QUIET = (cards) => (cards.find((c) => c.id === "none") || cards.find((c) => c.id === "hold") || cards.find((c) => c.id === "lookThrough") || cards[0]).id;
export const POLICIES = {
  auto: { seats: { rba: "auto", treasurer: "auto" } },
  nothing: { seats: { rba: "player", treasurer: "player" }, card: (g, d) => QUIET(d.cards), rate: (g) => g.snap.national.cash, budget: () => null },
  history: { seats: { rba: "player", treasurer: "player" },
    card: (g, d, seat) => { const want = ((g.scenario.def.playbook || {}).cards || {})[d.rec.id]; const c = want && want[seat]; return c && d.cards.some((x) => x.id === c) ? c : d.advice; },
    rate: (g, date) => ((g.scenario.def.playbook || {}).rates || {})[date] ?? g.snap.seats.pendingCash ?? g.snap.national.cash,
    budget: (g, date) => ((g.scenario.def.playbook || {}).budgets || {})[date] || null,
    fiscalNow: (g, date) => ((g.scenario.def.playbook || {}).fiscal || {})[date] || null },
  advice: { seats: { rba: "player", treasurer: "auto" }, card: (g, d) => d.advice, rate: (g) => g.rbaAdvice().rate },
  // a student in the scenario's own seat who takes every "what Australia did" hint, and the advisers otherwise
  hints: { seats: "scenario", card: (g, d) => d.real || d.advice, rate: (g) => (g.rbaHistory() || g.rbaAdvice()).rate },
  splurge: { seats: { rba: "player", treasurer: "player" }, card: (g, d) => d.cards[d.cards.length - 1].id === "hold" ? d.cards[0].id : d.cards[d.cards.length - 1].id, rate: () => 0.1,
    budget: () => ({ purchasesAdj: 0.03, transfersAdj: 0.02 }) },
};

/** Play one game of the scenario under a policy. Returns the game. trace: print a line a month. */
export function play(def, policy, seed, trace = false) {
  const P = POLICIES[policy], SEAT = { rba: { rba: "player", treasurer: "auto" }, treasurer: { rba: "auto", treasurer: "player" }, both: { rba: "player", treasurer: "player" } };
  const g = new HubGame({ scenario: def.id, seed, seats: P.seats === "scenario" ? SEAT[def.seat] || SEAT.both : P.seats });
  let last = null;                           // the playbook's rate holds between its dated moves
  const line = () => { const n = g.snap.national, b = g.snap.budget; return `${g.snap.date} cash ${n.cash.toFixed(2)} cpi ${n.cpi.toFixed(1)} u ${n.unemployment.toFixed(1)} growth ${n.gdpGrowth.toFixed(1)} aud ${(n.aud * 100).toFixed(0)} budget ${b.budgetGDP.toFixed(1)} debt ${b.debtGDP.toFixed(0)} iron ${g.history[g.history.length - 1].ironOre.toFixed(0)}`; };
  if (trace) console.log(line());
  for (let guard = 0; g.snap.month < def.months && guard < 2000; guard++) {
    const gate = g.gate();
    if (gate && gate.shock) { const d = g.decisions(gate.seat)[0]; g.respond(d.key, gate.seat, P.card(g, d, gate.seat)); continue; }
    if (gate && gate.seat === "rba") { const r = P.rate(g, gate.date); last = r; g.decideRate(r); continue; }
    if (gate && gate.seat === "treasurer") { const b = P.budget ? P.budget(g, gate.date) : null; if (b) g.decideFiscal(b, "budget"); else g.passBudget(); continue; }
    const now = P.fiscalNow && P.fiscalNow(g, g.snap.calendar.next.date);
    if (now && !g.notes["_lab" + g.snap.month]) { g.notes["_lab" + g.snap.month] = 1; g.decideFiscal(now, "now"); }
    const r = g.step();
    if (r.blocked) throw new Error("Blocked: " + JSON.stringify(r.blocked));
    if (trace) console.log(line());
  }
  return g;
}

if (main) {
  const seeds = Array.from({ length: +nSeeds }, (_, i) => 101 + i * 37);
  console.log(`${def.title}: ${def.months} months from ${def.start.year}-${String(def.start.month).padStart(2, "0")}, need ${def.need ?? def.tests.length} of ${def.tests.length}\n`);
  for (const policy of Object.keys(POLICIES)) {
    if (only && only !== policy) continue;
    const res = seeds.map((s, i) => play(def, policy, s, !!only && i === 0).scenarioResult());
    const won = res.filter((r) => r.result === "won").length, grades = res.map((r) => r.grade).join("");
    console.log(`${policy.padEnd(8)} won ${won}/${res.length}  grades ${grades}  score ${Math.round(res.reduce((a, r) => a + r.score, 0) / res.length)}`);
    def.tests.forEach((t, i) => console.log(`    ${t.label.padEnd(30)} pass ${String(res.filter((r) => r.tests[i].ok).length).padStart(2)}/${res.length}   ${res.map((r) => r.tests[i].value).join(" | ")}`));
  }
}
