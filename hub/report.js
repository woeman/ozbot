// The report card: a whole game, marked. Pure and DOM-free (node tests in tests/report.test.mjs).
// reportCard(game) works in every mode and at any time: mid-game it is "the record so far", at an ending it is final.
// It reads only game.history, game.snap.seats, game.goalInfo, game.politics and (when a scenario is on) game.scenarioResult().
//
// Six subjects, each marked out of 100 from the monthly history since the game began, then weighted by the seat held:
// a Governor is marked mostly on prices and steadiness, a Treasurer on jobs, living standards and the Budget.
// "real" is what Australia actually did from 1993 to 2019 (tools/balance-targets.json, RBA and ABS series), so a
// student can see their record beside the country's.
import { GOAL, monthCheck } from "./goal.js";
import { VERDICT_WORDS, PARTIES, POL, dateWords } from "./politics.js";

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const sd = (a) => { const m = mean(a); return Math.sqrt(mean(a.map((x) => (x - m) ** 2))); };
const one = (x) => (Math.round(x * 10) / 10).toFixed(1);
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
export const gradeOf = (score) => (score >= 85 ? "A" : score >= 70 ? "B" : score >= 55 ? "C" : score >= 40 ? "D" : "E");

export const REAL = { cpi: 2.5, cpiInBand: 32, unemployment: 6.3, growth: 3.2, wage: 3.2, growthSd: 1.1 };   // Australia, 1993 to 2019
const WEIGHTS = {
  rba: { prices: 0.4, jobs: 0.2, living: 0.15, budget: 0, steady: 0.25, voters: 0 },
  treasurer: { prices: 0.05, jobs: 0.25, living: 0.2, budget: 0.25, steady: 0.1, voters: 0.15 },
  both: { prices: 0.2, jobs: 0.2, living: 0.15, budget: 0.15, steady: 0.15, voters: 0.15 },
};
const VERDICTS = { A: "One for the textbooks", B: "A safe pair of hands", C: "A mixed record", D: "A rough ride", E: "A cautionary tale" };

/** The marks for a run of monthly rows (each with cpi, unemployment, gdpGrowth, wageGrowth, debtGDP, budgetGDP). */
export function subjectsOf(rows, pol = null) {
  const n = rows.length || 1, first = rows[0] || {}, last = rows[rows.length - 1] || {};
  const cpi = rows.map((r) => r.cpi), un = rows.map((r) => r.unemployment), gr = rows.map((r) => r.gdpGrowth);
  const inBand = rows.filter((r) => monthCheck(r).inflation).length, miss = mean(cpi.map((c) => Math.abs(c - 2.5)));
  const realWage = mean(rows.map((r) => (r.wageGrowth ?? r.cpi) - r.cpi)), shrink = rows.filter((r) => r.gdpGrowth < 0).length;
  const dDebt = (last.debtGDP ?? 0) - (first.debtGDP ?? 0), peakU = Math.max(...un, 0), maxCpi = Math.max(...cpi, 0), minCpi = Math.min(...cpi, 9);
  const out = [];
  const add = (key, label, score, value, target, real, line) => out.push({ key, label, score: Math.round(clamp(score, 0, 100)), grade: gradeOf(clamp(score, 0, 100)), value, target, real, line });
  add("prices", "Prices", 100 - 40 * Math.max(0, miss - 0.25),
    `Inflation averaged ${one(mean(cpi))}% and was inside the band in ${inBand} of ${plural(rows.length, "month")}`, `${GOAL.band[0]} to ${GOAL.band[1]}%, on average`,
    `Australia averaged ${REAL.cpi}% and was inside the band ${REAL.cpiInBand}% of the time`,
    miss <= 0.5 ? "Prices stayed close to target, so nobody had to think much about them. That is what success looks like." : miss <= 0.9 && mean(cpi) > 2.5 ? "Inflation was a little above target on average. Close, but anyone on a fixed income noticed." : mean(cpi) > 3 ? "Inflation ran above target for long stretches. High inflation is a tax on savings and on anyone whose pay does not keep up." : mean(cpi) < 2 ? "Inflation ran below target, which usually means spending was too weak and people who wanted work went without." : "Inflation swung on both sides of the target.");
  add("jobs", "Jobs", 100 - 22 * (mean(un) - 4.2),
    `Unemployment averaged ${one(mean(un))}% and peaked at ${one(peakU)}%`, `${GOAL.maxUnemployment}% or lower`, `Australia averaged ${REAL.unemployment}%`,
    mean(un) <= 5 ? "Close to full employment for most of the period. Each tenth of a point is about 15,000 people in work." : mean(un) <= 6 ? "Unemployment was a little above what the economy can sustain. Some of that is the price of bringing inflation down." : "Unemployment was high for a long time. Long spells out of work leave scars: skills fade, and some people never return.");
  add("living", "Living standards", 60 + 12 * (mean(gr) - 2) + 10 * realWage - 60 * (shrink / n),
    `Growth averaged ${one(mean(gr))}% a year and pay ${realWage >= 0 ? "rose" : "fell"} ${one(Math.abs(realWage))}% a year after inflation`, "Growth near 2% or better, pay ahead of prices", `Australia grew ${REAL.growth}% a year, with pay about ${one(REAL.wage - REAL.cpi)}% ahead of prices`,
    shrink > 2 ? `The economy was smaller than a year earlier in ${plural(shrink, "month")}. Recessions do most of the lasting damage to living standards.` : realWage < 0 ? "Prices rose faster than pay, so the average worker could buy less at the end than at the start." : "Pay rose faster than prices, which is how living standards rise.");
  add("budget", "The Budget", 75 - 2.5 * dDebt - 2 * Math.max(0, (last.debtGDP ?? 0) - GOAL.maxDebt) + (mean(rows.map((r) => r.budgetGDP ?? 0)) >= 0 ? 5 : 0),
    `Debt went from ${Math.round(first.debtGDP ?? 0)}% to ${Math.round(last.debtGDP ?? 0)}% of GDP`, `At or under ${GOAL.maxDebt}% of GDP`, "Australia's debt fell through the 1990s and 2000s, then rose after 2008",
    dDebt > 8 ? "Debt rose a long way. Borrowing in a slump is what a Budget is for; the test is whether it comes back down in the good years." : dDebt < -3 ? "Debt came down, which leaves room to spend when the next shock arrives." : "Debt was roughly steady as a share of the economy.");
  add("steady", "Steadiness", 100 - 25 * Math.max(0, sd(gr) - 0.8) - 10 * Math.max(0, peakU - 6) - 6 * Math.max(0, maxCpi - 4.5) - 6 * Math.max(0, 0.5 - minCpi),
    `Growth swung by ${one(sd(gr))} points around its average; inflation ranged from ${one(minCpi)}% to ${one(maxCpi)}%`, "No booms, no busts", `Australia's growth swung by ${REAL.growthSd} points`,
    sd(gr) <= 1.1 ? "A steady economy lets households and firms plan. Dull is good." : "Large swings. Policy that changes hard and often can add to the cycle instead of smoothing it, because it works with a lag.");
  if (pol) {
    const es = pol.elections, won = es.filter((e) => e.result !== "out").length, lost = es.length - won, avg = pol.hist.length ? mean(pol.hist.map((x) => x[1])) : 50;
    add("voters", "Voters", 50 + 2 * (avg - 50) + 8 * won - 15 * lost,
      `${es.length ? `${won} of ${plural(es.length, "election")} won` : "No election held yet"}; approval averaged ${Math.round(avg)}`, "Win elections", "Since 1993, Australian governments have won 8 of the 11 elections they contested",
      lost ? "Voters judge on how the last year felt, not on the average. A good record that ends badly loses." : es.length ? "Voters were given no reason to change." : "The voters have not had their say yet.");
  }
  return out;
}

/** Things the record itself teaches, as plain sentences (at most four). */
export function lessonsOf(rows, pol = null, giveaways = []) {
  const out = []; if (rows.length < 6) return out;
  const first = rows[0], last = rows[rows.length - 1];
  const inBandAt = rows.findIndex((r) => monthCheck(r).inflation);
  const peak = rows.reduce((a, r) => (r.unemployment > a.unemployment ? r : a), first);
  if (first.cpi > 3.2 && inBandAt > 0) {
    const cost = peak.unemployment - first.unemployment;
    out.push(`Inflation started at ${one(first.cpi)}% and took ${plural(inBandAt, "month")} to reach the band.` + (cost > 0.4 ? ` Along the way unemployment rose from ${one(first.unemployment)}% to ${one(peak.unemployment)}%. That trade, jobs given up to bring inflation down, is what economists call the sacrifice ratio.` : " It got there without much cost in jobs, which is the soft landing every central bank hopes for."));
  } else if (first.cpi > 3.2) out.push(`Inflation started at ${one(first.cpi)}% and never came back inside the band. The longer it stays high, the more people expect it, and the harder it is to shift.`);
  for (const g of giveaways.slice(-2)) {
    const i = rows.findIndex((r) => r.date >= g.date), later = rows[Math.min(rows.length - 1, i + 12)];
    if (i < 0 || !later || rows.length - 1 - i < 6) continue;
    const d = later.cpi - rows[i].cpi;
    out.push(`The ${dateWords(g.date)} Budget put about ${one(g.push)}% of GDP into the economy${g.toGo != null && g.toGo <= 13 ? `, ${g.toGo <= 1 ? "on the eve of" : plural(g.toGo, "month") + " before"} an election` : ""}. ${Math.abs(d) >= 0.3 ? `A year later inflation was ${one(later.cpi)}%, ${d > 0 ? "up" : "down"} from ${one(rows[i].cpi)}%.` : "Inflation a year later was about the same."} A giveaway lifts spending at once; whether it lifts prices depends on how much spare capacity the economy had.`);
  }
  if (pol && pol.elections.length) {
    const e = pol.elections[pol.elections.length - 1], low = [...e.groups].sort((a, b) => a.mood - b.mood)[0];
    if (e.result === "out" && low && low.gripe) out.push(`At the ${dateWords(e.date)} election the unhappiest voters were ${low.noun || low.label.toLowerCase()}: ${low.gripe}. Different voters feel different parts of the economy, and a government needs most of them.`);
    const span = rows.filter((r) => r.date <= e.date), half = Math.floor(span.length / 2);
    const g1 = span.slice(0, half).filter((r) => monthCheck(r).good).length, g2 = span.slice(half).filter((r) => monthCheck(r).good).length;
    if (e.result !== "out" && g2 > g1 + 6 && pol.elections.length === 1) out.push(`Most of the good months before the ${dateWords(e.date)} election came in the second half of the term (${g2} against ${g1}). Voters weigh the last year most, so the hard medicine is best taken early.`);
  }
  const dDebt = last.debtGDP - first.debtGDP;
  if (dDebt > 10) out.push(`Debt rose by ${Math.round(dDebt)} points of GDP. At an interest rate near ${one(last.cash + 0.4)}%, that adds about ${one((dDebt * (last.cash + 0.4)) / 100)}% of GDP to every future Budget's interest bill.`);
  return out.slice(0, 4);
}

/** A scenario's result in one tolerant shape, or null (hub/scenarios/, another thread's work). */
export function scenarioOf(game) {
  if (typeof game.scenarioResult !== "function") return null;
  let r = null; try { r = game.scenarioResult(); } catch (e) { return null; }
  if (!r) return null;
  const status = r.status || (r.over ? (r.result === "won" ? "won" : r.result === "lost" ? "lost" : "running") : "running");
  return { id: r.id, title: r.title || "Scenario", status, headline: r.headline || r.summary || "", lines: r.lines || [], score: typeof r.score === "number" ? r.score : null, grade: r.grade || (typeof r.score === "number" ? gradeOf(r.score) : null), tests: r.tests || [], real: r.real || "", lesson: r.lesson || "" };
}

/**
 * The whole card.
 * Returns { final, seat, title, verdict, grade, score, from, to, months, subjects, record, lines, scenario, ending, goodMonths }.
 */
export function reportCard(game) {
  const pol = game.politics ? game.politics.s : null, ending = pol && pol.ended ? pol.ended : null;
  const start = game.goalInfo.start, to = ending ? ending.date : game.snap.date;
  const rows = game.history.filter((r) => r.date > start && r.date <= to);
  const seats = game.snap.seats, T = seats.treasurer === "player", R = seats.rba === "player";
  const seat = ending ? (T && R ? "both" : ending.seat) : T && R ? "both" : T ? "treasurer" : R ? "rba" : "both";
  const mode = game.goalInfo.mode, scenario = scenarioOf(game);
  const subjects = subjectsOf(rows, mode === "scenario" ? null : pol && { elections: pol.elections.filter((e) => e.date <= to), hist: pol.hist.filter((x) => x[0] <= to) });
  const W = WEIGHTS[seat]; let tot = 0, wsum = 0;
  for (const s of subjects) { s.weight = W[s.key] ?? 0; s.mine = s.weight > 0; tot += s.weight * s.score; wsum += s.weight; }
  const score = Math.round(wsum ? tot / wsum : 0), grade = gradeOf(score);
  const record = (pol ? pol.elections : []).filter((e) => e.date <= to).map((e) => ({ date: e.date, when: dateWords(e.date), result: e.result, words: `the ${PARTIES[e.party].name} was ${VERDICT_WORDS[e.result]}`, seats: `${e.seats.gov} of ${POL.seats} seats`, vote: `${e.tpp.toFixed(1)} to ${(100 - e.tpp).toFixed(1)}` }));
  const who = !T && !R ? "The autopilot" : seat === "both" ? "Treasurer and Governor" : seat === "rba" ? "Governor of the Reserve Bank" : "Treasurer";
  const final = !!ending || !!(scenario && scenario.status !== "running");
  return { final, seat, who, mode, title: ending ? ending.title : final ? "The final report" : "The record so far", ending,
    verdict: rows.length < 6 ? "Too early to say" : VERDICTS[grade], grade: rows.length < 6 ? "–" : grade, score, from: start, to, months: rows.length,
    goodMonths: rows.filter((r) => monthCheck(r).good).length, subjects, record, lines: lessonsOf(rows, mode === "scenario" ? null : pol, pol ? (pol.giveaways || []).filter((g) => g.date <= to) : []), scenario };
}

/** The card as plain text, for pasting into an assignment or a message. */
export function reportText(c) {
  const L = [`OzBot report card: ${c.who}, ${dateWords(c.from)} to ${dateWords(c.to)} (${plural(c.months, "month")})`, `${c.title}. Overall ${c.grade} (${c.score} of 100): ${c.verdict}.`, ""];
  if (c.scenario) L.push(`Scenario: ${c.scenario.title}. ${c.scenario.status === "won" ? "Won" : c.scenario.status === "lost" ? "Lost" : "Still running"}${c.scenario.grade ? `, grade ${c.scenario.grade}` : ""}. ${c.scenario.headline}`, "");
  for (const s of c.subjects) L.push(`${s.label}: ${s.grade} (${s.score})${s.mine ? "" : " [not this seat's job]"}. ${s.value}. ${s.real}.`);
  if (c.record.length) { L.push(""); for (const r of c.record) L.push(`${r.when} election: ${r.words}, ${r.seats}, two-party vote ${r.vote}.`); }
  if (c.lines.length) { L.push(""); for (const x of c.lines) L.push("- " + x); }
  if (c.ending) L.push("", c.ending.text);
  return L.join("\n");
}
