// Balance check for the shared economy: plays many long games headless and compares what the economy
// did with what Australia's economy really did (tools/balance-targets.json, from the RBA series in the
// project's reference data, 1993 to 2019 and 1993 to 2026).
//
//   node tools/balance.mjs                       every scenario, 40 years x 12 seeds
//   node tools/balance.mjs --years 60 --seeds 30 --scenario observe,quiet
//   node tools/balance.mjs --json out.json       also write the numbers to a file
//   node tools/balance.mjs --impulse             policy experiments: what a rate rise or a spending rise does
//   node tools/balance.mjs --impulse --bp passThrough=0.05   try an economy setting (BALANCE_PARAMS) without rebuilding
//   node tools/balance.mjs --impulse --rc cashFlow=0.5       try a rate-channel share (RATE_CHANNELS) the same way
//   node tools/balance.mjs --check               exit 1 if the Observe scenario is outside the bands in the targets file
//
// Numbers are sampled at the end of each quarter, like the published data. "first 4y" is the campaign
// (January 2027 to the 2030 election), which is what most players see; "long run" skips the first two years.
import { readFileSync, writeFileSync } from "node:fs";
import { HubGame } from "../hub/game.js";
import { TUNE } from "../hub/shocks/engine.js";
import { BALANCE_PARAMS, BALANCE_PARAMS_3, RATE_CHANNELS } from "../vendor/ozbot-economy.mjs";

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf("--" + name); return i < 0 ? dflt : args[i + 1]; };
const has = (name) => args.includes("--" + name);
const YEARS = +opt("years", 40), SEEDS = +opt("seeds", 12);
for (const kv of (opt("tune", "") || "").split(",").filter(Boolean)) { const [k, v] = kv.split("="); TUNE[k] = +v; }
for (const kv of (opt("bp", "") || "").split(",").filter(Boolean)) { const [k, v] = kv.split("="); (k in BALANCE_PARAMS_3 ? BALANCE_PARAMS_3 : BALANCE_PARAMS)[k] = +v; }
for (const kv of (opt("rc", "") || "").split(",").filter(Boolean)) { const [k, v] = kv.split("="); RATE_CHANNELS[k] = +v; }
const TARGETS = JSON.parse(readFileSync(new URL("./balance-targets.json", import.meta.url), "utf8"));

// ------------------------------------------------------------------ players
// Each player answers whatever the game is waiting on. `auto` seats answer themselves.
const cardFor = (g, seat, pick) => { for (const d of g.decisions(seat)) g.respond(d.key, seat, pick(d)); };
const quietCard = (d) => (d.options.includes("none") ? "none" : d.options.includes("hold") ? "hold" : d.options[d.options.length - 1]);
export const PLAYERS = {
  // sits in the Governor's chair and never moves the rate
  frozenRba: { seats: { rba: "player" }, rba: (g) => g.decideRate(g.snap.national.cash), rbaCard: quietCard },
  // a beginner's rule of thumb: inflation above the band, up a quarter point; below it, down a quarter point
  beginnerRba: { seats: { rba: "player" }, rba: (g) => { const c = g.snap.national.cpi, r = g.snap.national.cash; g.decideRate(c > 3 ? r + 0.25 : c < 2 ? r - 0.25 : r); }, rbaCard: quietCard },
  // takes the staff advice every time (should look like the autopilot)
  adviceRba: { seats: { rba: "player" }, rba: (g) => g.decideRate(g.rbaAdvice().rate), rbaCard: (d) => d.advice },
  // a Treasurer who never changes anything and never answers a disaster with money
  idleTreasurer: { seats: { treasurer: "player" }, budget: (g) => g.passBudget(), tCard: quietCard },
  // both seats idle
  idleBoth: { seats: { rba: "player", treasurer: "player" }, rba: (g) => g.decideRate(g.snap.national.cash), rbaCard: quietCard, budget: (g) => g.passBudget(), tCard: quietCard },
  // spends as much as the levers allow, cuts tax, and holds the cash rate at 0.1%
  reckless: { seats: { rba: "player", treasurer: "player" }, rba: (g) => g.decideRate(0.1), rbaCard: quietCard,
    budget: (g) => g.decideFiscal({ purchasesAdj: 0.04, transfersAdj: 0.03, companyTax: 0.2, gst: 0.05 }, "budget"), tCard: (d) => d.options[d.options.length - 1] },
  // the opposite: deep cuts, higher taxes and a 10% cash rate
  austere: { seats: { rba: "player", treasurer: "player" }, rba: (g) => g.decideRate(10), rbaCard: quietCard,
    budget: (g) => g.decideFiscal({ purchasesAdj: -0.03, transfersAdj: -0.02, companyTax: 0.4, gst: 0.15 }, "budget"), tCard: quietCard },
};

export const SCENARIOS = {
  observe: { label: "Observe: both seats on autopilot, events on", game: {} },
  quiet: { label: "Quiet world: autopilot, no random events", game: { events: false } },
  gentle: { label: "Gentle difficulty", game: { difficulty: "gentle" } },
  brutal: { label: "Brutal difficulty", game: { difficulty: "brutal" } },
  hawk: { label: "Hawkish Bank, cautious Treasurer", game: { rbaStance: "hawk", treasurerStyle: "cautious" } },
  dove: { label: "Dovish Bank, big-spending Treasurer", game: { rbaStance: "dove", treasurerStyle: "bigSpender" } },
  adviceRba: { label: "Player Governor who follows staff advice", player: "adviceRba" },
  frozenRba: { label: "Player Governor who never moves the rate", player: "frozenRba" },
  beginnerRba: { label: "Player Governor with a beginner's rule", player: "beginnerRba" },
  idleTreasurer: { label: "Player Treasurer who does nothing", player: "idleTreasurer" },
  idleBoth: { label: "Both seats held and left alone", player: "idleBoth" },
  reckless: { label: "Reckless: maximum spending, tax cuts, 0.1% rate", player: "reckless" },
  austere: { label: "Austere: maximum cuts, tax rises, 10% rate", player: "austere" },
};

/** Play one month, answering anything a held seat owes. */
export function playMonth(g, P) {
  for (let guard = 0; guard < 12; guard++) {
    const r = g.step();
    if (!r.blocked) return r;
    const b = r.blocked;
    if (b.shock) { cardFor(g, b.seat, b.seat === "rba" ? P.rbaCard : P.tCard); continue; }
    if (b.seat === "rba") P.rba(g); else if (b.seat === "treasurer") { P.budget(g); g.passBudget(); } else throw new Error("blocked on " + b.seat);
  }
  throw new Error("the month would not run");
}

const KEYS = ["gdpGrowth", "cpi", "underlying", "unemployment", "wageGrowth", "outputGap", "budgetGDP", "debtGDP", "currentAccountGDP", "dwellingPriceYoY", "aud", "twi", "termsOfTrade", "inflationExpectations", "creditGrowth"];

export function runGame(seed, sc, years = YEARS, hook = null) {
  const P = sc.player ? PLAYERS[sc.player] : null;
  const g = new HubGame({ seed, ...(sc.game || {}), seats: P ? P.seats : undefined });
  const rows = [], monthly = [];
  let prevGDP = null, negRun = 0, recessions = 0, moves = 0, lastCash = g.snap.national.cash, crises = 0;
  for (let m = 1; m <= years * 12; m++) {
    if (hook) hook(g, m);
    if (P) playMonth(g, P); else { const r = g.step(); if (r.blocked) throw new Error("autopilot blocked: " + JSON.stringify(r.blocked)); }
    const sh = g.eco.ms.shown, cash = g.snap.national.cash;
    if (Math.abs(cash - lastCash) > 1e-9) moves++;
    lastCash = cash;
    monthly.push({ m, cash, cpi: sh.cpi, gdpGrowth: sh.gdpGrowth, unemployment: sh.unemployment, realGDP: sh.realGDP, aud: sh.aud, dwellingPrices: sh.dwellingPrices, outputGap: sh.outputGap, debtGDP: sh.debtGDP, budgetGDP: sh.budgetGDP, wageGrowth: sh.wageGrowth, twi: sh.twi });
    if (m % 3 !== 2) continue;               // quarter end (the game opens on January)
    const row = { m, cash, mortgage: g.snap.national.mortgageRate, confidence: g.snap.national.consumerConfidence, realGDP: sh.realGDP };
    for (const k of KEYS) row[k] = sh[k];
    for (const k of Object.keys(row)) if (!Number.isFinite(row[k])) throw new Error(`seed ${seed}: ${k} is not a number in month ${m}`);
    if (prevGDP != null) { if (sh.realGDP < prevGDP) { negRun++; if (negRun === 2) recessions++; } else negRun = 0; }
    prevGDP = sh.realGDP;
    rows.push(row);
  }
  crises = g.eco.ms.news.filter((n) => n.kind === "economy" && n.major).length;
  return { seed, rows, monthly, recessions, moves, crises, game: g };
}

// ------------------------------------------------------------------ statistics
const mean = (a) => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const sd = (a) => { const mu = mean(a); return Math.sqrt(mean(a.map((x) => (x - mu) ** 2))); };
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.round(p * (s.length - 1))]; };
export function describe(a) {
  const d = a.slice(1).map((x, i) => x - a[i]);
  return { mean: mean(a), sd: sd(a), min: Math.min(...a), p5: pct(a, 0.05), p95: pct(a, 0.95), max: Math.max(...a), sdChange: sd(d) };
}
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return n / Math.sqrt(da * db || 1); };

export function summarise(runs, years = YEARS) {
  const out = { long: {}, first4: {} };
  const cols = ["cash", "mortgage", "confidence", ...KEYS];
  // sd is the average within-game sd (what one player sees); mean/min/max are across all games
  for (const [name, pickRows] of [["long", (r) => r.rows.filter((x) => x.m >= 24)], ["first4", (r) => r.rows.filter((x) => x.m < 48)]]) {
    for (const k of cols) {
      const all = runs.flatMap((r) => pickRows(r).map((x) => x[k]));
      const d = describe(all);
      d.sd = mean(runs.map((r) => sd(pickRows(r).map((x) => x[k]))));
      d.sdChange = mean(runs.map((r) => describe(pickRows(r).map((x) => x[k])).sdChange));
      out[name][k] = d;
    }
  }
  const L = runs.flatMap((r) => r.rows.filter((x) => x.m >= 24));
  out.inBand = mean(L.map((x) => (x.cpi >= 2 && x.cpi <= 3 ? 1 : 0)));
  out.in1to4 = mean(L.map((x) => (x.cpi >= 1 && x.cpi <= 4 ? 1 : 0)));
  out.negGrowth = mean(L.map((x) => (x.gdpGrowth < 0 ? 1 : 0)));
  out.recessionsPerDecade = mean(runs.map((r) => r.recessions)) / (years / 10);
  out.movesPerYear = mean(runs.map((r) => r.moves)) / years;
  out.crisesPerDecade = mean(runs.map((r) => r.crises)) / (years / 10);
  out.debtEnd = describe(runs.map((r) => r.rows[r.rows.length - 1].debtGDP));
  out.gamesWithRecessionIn4y = mean(runs.map((r) => { let run = 0, prev = null, hit = 0; for (const x of r.rows.filter((y) => y.m < 48)) { if (prev != null && x.realGDP < prev) { if (++run === 2) hit = 1; } else run = 0; prev = x.realGDP; } return hit; }));
  // co-movement, the relationships a first-year course teaches
  out.okun = corr(L.map((x) => x.outputGap), L.map((x) => x.unemployment));
  out.phillips = corr(L.slice(0, -4).map((x) => x.outputGap), L.slice(4).map((x) => x.underlying));
  out.taylor = corr(L.map((x) => x.cpi), L.map((x) => x.cash));
  // within a year: the biggest swing in year-ended growth between consecutive Decembers
  const swings = runs.flatMap((r) => { const dec = r.rows.filter((x) => x.m % 12 === 11).map((x) => x.gdpGrowth); return dec.slice(1).map((x, i) => Math.abs(x - dec[i])); });
  out.yearToYearSwing = { mean: mean(swings), p95: pct(swings, 0.95), max: Math.max(...swings) };
  return out;
}

const f = (x, d = 2) => (x == null ? "" : x.toFixed(d)).padStart(7);
function printTable(label, S, T) {
  console.log(`\n=== ${label}`);
  console.log("                         | game, long run                             | game, first 4 years  | Australia 1993-2019        | 1993-2026");
  console.log("                         |   mean     sd    min     p5    p95    max  |   mean     sd   min    max |   mean     sd    min    max |   mean     sd");
  for (const k of ["gdpGrowth", "cpi", "underlying", "unemployment", "cash", "mortgage", "wageGrowth", "aud", "twi", "currentAccountGDP", "termsOfTrade", "confidence", "dwellingPriceYoY", "budgetGDP", "debtGDP", "outputGap"]) {
    const a = S.long[k], b = S.first4[k], t = T.series[k] || {}, t1 = t.p1993_2019 || {}, t2 = t.p1993_2026 || {};
    console.log(`${k.padEnd(24)} |${f(a.mean)}${f(a.sd)}${f(a.min)}${f(a.p5)}${f(a.p95)}${f(a.max)} |${f(b.mean)}${f(b.sd)}${f(b.min, 1)}${f(b.max, 1)} |${f(t1.mean)}${f(t1.sd)}${f(t1.min)}${f(t1.max)} |${f(t2.mean)}${f(t2.sd)}`);
  }
  console.log(`inflation inside 2-3%: ${(100 * S.inBand).toFixed(0)}% of quarters (Australia ${T.facts.cpiInBandPct}%), inside 1-4%: ${(100 * S.in1to4).toFixed(0)}%`);
  console.log(`year-ended growth below zero: ${(100 * S.negGrowth).toFixed(1)}% of quarters (Australia ${T.facts.negGrowthPct}%); recessions per decade ${S.recessionsPerDecade.toFixed(2)} (Australia ${T.facts.recessionsPerDecade}); games with a recession before the 2030 election ${(100 * S.gamesWithRecessionIn4y).toFixed(0)}%`);
  console.log(`cash rate moves per year ${S.movesPerYear.toFixed(1)} (Australia ${T.facts.movesPerYear}); home-grown crises per decade ${S.crisesPerDecade.toFixed(2)}; debt at the end ${S.debtEnd.min.toFixed(0)} to ${S.debtEnd.max.toFixed(0)}% of GDP (mean ${S.debtEnd.mean.toFixed(0)})`);
  console.log(`growth swing from one December to the next: mean ${S.yearToYearSwing.mean.toFixed(2)}, 95th pct ${S.yearToYearSwing.p95.toFixed(2)}, max ${S.yearToYearSwing.max.toFixed(2)} (Australia ${T.facts.yearToYearSwing})`);
  console.log(`co-movement: gap with unemployment ${S.okun.toFixed(2)} (should be strongly negative), gap with underlying inflation a year later ${S.phillips.toFixed(2)} (positive), inflation with the cash rate ${S.taylor.toFixed(2)} (positive)`);
}

/** Bands the Observe scenario must stay inside (npm run balance:check and tests/balance.test.mjs). */
export function checkBands(S, T) {
  const bad = [];
  for (const [path, [lo, hi]] of Object.entries(T.bands)) {
    const v = path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
    if (!(v >= lo && v <= hi)) bad.push(`${path} = ${v == null ? v : v.toFixed(2)} is outside ${lo} to ${hi}`);
  }
  return bad;
}

// ------------------------------------------------------------------ policy experiments
// The same game twice, identical but for one decision, so the difference is the effect of the decision.
function impulse() {
  const seeds = Array.from({ length: Math.min(SEEDS, 8) }, (_, i) => 1000 + i * 37), H = 48, at = 36;
  const exp = {
    "cash rate 1 point higher for two years (Bank held, quiet world)": (g, m) => { if (m > at && m <= at + 24) g._rateOffset = 1; else g._rateOffset = 0; },
    "government spending up 1% of GDP for two years (Bank on autopilot, quiet world)": null,
  };
  const diff = (base, alt, k, level) => base.map((b, i) => (level ? 100 * (alt[i][k] / b[k] - 1) : alt[i][k] - b[k]));
  const show = (name, B, A) => {
    console.log(`\n=== ${name}`);
    console.log("months after  |  real GDP %   unemployment   inflation   dollar %   home prices %   budget % GDP");
    for (const h of [3, 6, 12, 18, 24, 36, 48]) {
      const at2 = (k, level) => mean(B.map((b, j) => diff(b, A[j], k, level)[at + h - 1]));
      console.log(`${String(h).padStart(12)}  |${f(at2("realGDP", true))}      ${f(at2("unemployment"))}     ${f(at2("cpi"))}   ${f(at2("aud", true))}       ${f(at2("dwellingPrices", true))}        ${f(at2("budgetGDP"))}`);
    }
  };
  // 1. monetary: the Governor holds the autopilot's path, then adds a point
  {
    const B = [], A = [];
    for (const seed of seeds) {
      const path = runGame(seed, { game: { events: false } }, (at + H) / 12).monthly.map((x) => x.cash);
      const mk = (bump) => { const P = { seats: { rba: "player" }, rbaCard: quietCard, rba: (g) => { const m = g.snap.month + 1; g.decideRate(path[Math.min(path.length - 1, m)] + (m > at && m <= at + 24 ? bump : 0)); } };
        PLAYERS.__x = P; return runGame(seed, { game: { events: false }, player: "__x" }, (at + H) / 12).monthly; };
      B.push(mk(0)); A.push(mk(1));
    }
    show(Object.keys(exp)[0], B, A);
  }
  // 2. fiscal: the Treasurer holds the settings, then spends 1% of GDP more for two years
  {
    const B = [], A = [];
    for (const seed of seeds) {
      const mk = (bump) => { const P = { seats: { treasurer: "player" }, tCard: quietCard, budget: (g) => g.passBudget() };
        PLAYERS.__y = P; return runGame(seed, { game: { events: false }, player: "__y" }, (at + H) / 12, (g, m) => { if (bump && m === at + 1) g.decideFiscal({ purchasesAdj: bump }, "now"); if (bump && m === at + 25) g.decideFiscal({ purchasesAdj: 0 }, "now"); }).monthly; };
      B.push(mk(0)); A.push(mk(0.01));
    }
    show(Object.keys(exp)[1], B, A);
  }
  console.log("\nFor comparison (RBA's MARTIN model, Ballantyne and others 2019): a 1 point higher cash rate lowers GDP by about 0.5 to 0.8% and inflation by about 0.2 to 0.3 points after two to three years, lifts unemployment by about 0.3 to 0.4 points, lifts the dollar by a few per cent and lowers home prices by several per cent. Treasury uses a spending multiplier near 1 in the first year when the Bank does not offset it, less when it does.");
}

// ------------------------------------------------------------------ main
if (import.meta.url === `file://${process.argv[1]}`) {
  if (has("impulse")) { impulse(); process.exit(0); }
  const which = (opt("scenario", has("check") ? "observe" : "all") || "all");
  const names = which === "all" ? Object.keys(SCENARIOS) : which.split(",");
  const results = {}, t0 = Date.now();
  console.log(`${YEARS} years x ${SEEDS} seeds per scenario`);
  for (const name of names) {
    const sc = SCENARIOS[name]; if (!sc) throw new Error("Unknown scenario " + name);
    const runs = [];
    for (let i = 0; i < SEEDS; i++) { const r = runGame(2027 + i * 7919, sc); delete r.game; delete r.monthly; runs.push(r); }
    results[name] = summarise(runs);
    printTable(sc.label, results[name], TARGETS);
  }
  console.log(`\n(${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  if (opt("json")) writeFileSync(opt("json"), JSON.stringify(results, null, 1));
  if (has("check")) { const bad = checkBands(results.observe, TARGETS); if (bad.length) { console.error("\nOUTSIDE THE BANDS:\n  " + bad.join("\n  ")); process.exit(1); } console.log("\nInside every band."); }
}
