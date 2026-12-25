// The goal and the scorecard: one obvious thing to aim for, scored from the economy's own monthly history.
// Pure and DOM-free (node tests in tests/goal.test.mjs). The screen (hub/ui/) only reads from here.
//
// The numbers (set 2026-12-04, jobs test and landslide moved 2026-12-25 after balance pass 2 and a playtest):
//   a "good month"  = inflation inside the Reserve Bank's 2 to 3% band, unemployment at 5.5% or lower, and
//                     Commonwealth debt at or under 45% of GDP, all as the top bar shows them (one decimal).
//   the campaign    = January 2027 to the election in May 2030 (40 months). Deliver 18 good months to be returned;
//                     28 is a landslide. History: the jobs test was 5.0%, which is where unemployment settles
//                     while inflation is being brought down (median 5.04% over 16 autopilot games), so the result
//                     turned on a 0.1 point margin nobody could see and a playtester who followed the advice
//                     scored 0. The target was 12 months when inflation took until 2029 to reach the band; since
//                     balance pass 2 it gets there in 2028. Measured over 16 games with random events on:
//                     autopilot, staff advice at every meeting and a do-nothing Treasurer are each returned
//                     in 13 of 16 (median 25 good months, a landslide in 6 or 7); a hawkish or dovish pairing in
//                     10 or 11; a Governor who never moves the rate in 1; one who over-steers in none. So
//                     sensible play usually wins, neglect loses, and a rough world can still beat you.
//                     Re-measured after balance pass 3 (a rate rise about half as strong): sensible play is
//                     returned in 10 to 12 of 16, a Governor who never moves in 4, one who over-steers in 2.
//                     Inflation starts near 4% and the easy way to wring it out costs jobs: that is the puzzle.
//                     Debt starts at 35% and only threatens 45% if you spend hard, so it is a guard rail.
//   the sandbox     = no finish line: keep a run of good months going, and beat your longest run.
export const GOAL = { band: [2, 3], maxUnemployment: 5.5, maxDebt: 45, need: 18, landslide: 28, start: "2027-01", election: "2030-05", run: 12 };

import { shown } from "./round.js";
const r1 = (x) => shown(x, 1);   // the same rounding as the top bar (hub/round.js)
const ym = (d) => +d.slice(0, 4) * 12 + (+d.slice(5, 7) - 1);
/** Whole months from date a to date b ("2027-01" style); negative when b is earlier. */
export const monthsBetween = (a, b) => ym(b) - ym(a);
const JOBS = () => `${GOAL.maxUnemployment}% or lower`;
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** One month against the three tests. row: a history row or { cpi, unemployment, debtGDP }. */
export function monthCheck(row) {
  const cpi = r1(row.cpi), un = r1(row.unemployment), debt = Math.round(row.debtGDP);
  const inflation = cpi >= GOAL.band[0] && cpi <= GOAL.band[1], jobs = un <= GOAL.maxUnemployment, debtOk = debt <= GOAL.maxDebt;
  return { inflation, jobs, debt: debtOk, good: inflation && jobs && debtOk, cpi, unemployment: un, debtGDP: debt };
}

/** The three targets as they stand this month, for the chips on the banner and the overview. */
export function targets(row) {
  const c = monthCheck(row);
  return [
    { key: "inflation", label: "Inflation", value: c.cpi.toFixed(1) + "%", target: "2 to 3%", ok: c.inflation, word: c.inflation ? "in the band" : c.cpi > GOAL.band[1] ? "above the band" : "below the band" },
    { key: "jobs", label: "Unemployment", value: c.unemployment.toFixed(1) + "%", target: JOBS(), ok: c.jobs, word: c.jobs ? "on target" : "too high" },
    { key: "debt", label: "Debt", value: c.debtGDP + "% of GDP", target: "45% or lower", ok: c.debt, word: c.debt ? "under the limit" : "over the limit" },
  ];
}
function whatIsOff(row) {
  const off = targets(row).filter((t) => !t.ok);
  return off.length ? off.map((t) => `${t.label.toLowerCase()} ${t.value} is ${t.word}`).join(", ") : "";
}

/**
 * Where a game stands against its goal.
 * history: the economy's monthly rows (oldest first, each with date, cpi, unemployment, debtGDP).
 * opts: { mode: "campaign" | "sandbox", start: the row the goal counts from (that month itself is not counted) }.
 * Returns { mode, value 0..1, status, label, short, good, need, monthsLeft, over, result, streak, best, targets, title, why, kicker }.
 */
export function goalState(history, opts = {}) {
  const mode = opts.mode === "sandbox" ? "sandbox" : "campaign", start = opts.start || GOAL.start;
  const rows = history.filter((r) => r.date > start), now = history[history.length - 1] || { date: start, cpi: 0, unemployment: 0, debtGDP: 0 };
  const counted = mode === "campaign" ? rows.filter((r) => r.date <= GOAL.election) : rows;
  let good = 0, streak = 0, best = 0;
  for (const r of counted) { if (monthCheck(r).good) { good++; streak++; best = Math.max(best, streak); } else streak = 0; }
  const t = targets(now), nowGood = t.every((x) => x.ok), off = whatIsOff(now);
  const out = { mode, good, streak, best, targets: t, nowGood, date: now.date };
  if (mode === "sandbox") {
    const value = Math.min(1, streak / GOAL.run);
    return { ...out, need: GOAL.run, monthsLeft: null, over: false, result: null, value,
      status: streak >= GOAL.run ? "won" : nowGood ? "ok" : "warn",
      kicker: "Sandbox goal", title: "Keep the good months rolling",
      why: `A good month has inflation inside the Reserve Bank's 2 to 3% band, unemployment at ${JOBS()} and government debt at or under 45% of GDP. There is no finish line here: build the longest run you can, and try a year without a miss.`,
      label: streak ? `Run of ${plural(streak, "good month")} · best ${best}` : best ? `Run broken · best ${plural(best, "month")}` : rows.length ? "No good months yet" : "The run starts next month",
      note: nowGood ? "This month is a good month." : off ? `Not a good month: ${off}.` : "" };
  }
  const total = monthsBetween(start, GOAL.election), monthsLeft = Math.max(0, monthsBetween(now.date, GOAL.election)), over = now.date >= GOAL.election;
  const need = GOAL.need; let value = Math.min(1, good / need);
  let status, label, result = null, note;
  if (over) {
    result = good >= GOAL.landslide ? "landslide" : good >= need ? "returned" : "out";
    status = result === "out" ? "lost" : "won";
    label = result === "landslide" ? `Returned in a landslide · ${good} good months` : result === "returned" ? `Government returned · ${good} good months` : `Voted out · ${good} of ${need} good months`;
    note = "The election has been held. A new term starts next month, and the count of good months starts again with it.";
    // After election night the banner must not stay frozen on the result for years. From the first month of the new
    // term it counts good months since the election (out.after), against the same number as the first term.
    const since = rows.filter((r) => r.date > GOAL.election);
    if (since.length) {
      let g2 = 0, run = 0;
      for (const r of since) { if (monthCheck(r).good) { g2++; run++; } else run = 0; }
      out.after = { months: since.length, good: g2, streak: run };
      value = Math.min(1, g2 / need);
      status = g2 >= need ? "won" : nowGood ? "ok" : "warn";
      const verdict = result === "landslide" ? "returned in a landslide" : result === "returned" ? "returned" : "voted out";
      label = `New term · ${plural(g2, "good month")} of ${since.length} since the election`;
      // the banner's heading and explanation for the new term (the screen prefers these to title and why below)
      out.term = { title: "A new term: keep the good months coming",
        why: `A good month has inflation inside the Reserve Bank's ${GOAL.band[0]} to ${GOAL.band[1]}% band, unemployment at ${GOAL.maxUnemployment}% or lower and government debt at or under ${GOAL.maxDebt}% of GDP. The first term's result stands. There is no second election in this game: the count here shows how the new term is going.` };
      note = `The May 2030 election is over (${verdict}, with ${plural(good, "good month")}). What is counted now: good months in the new term. ${need} would match the first term's target. ` + (nowGood ? "This month is a good month." : off ? `Not a good month: ${off}.` : "");
    }
  } else if (good >= need) {
    status = "won"; label = `${good} good months · on course to be returned`;
    note = `The target is met. ${good >= GOAL.landslide ? "A landslide is on the cards." : `${GOAL.landslide} good months would make it a landslide.`} The election is ${monthsLeft === 0 ? "this month" : "in " + plural(monthsLeft, "month")}.`;
  } else {
    const reachable = good + monthsLeft >= need, tight = good + monthsLeft < need + 6;
    status = !reachable ? "lost" : nowGood ? "ok" : tight ? "bad" : "warn";
    label = `${good} of ${need} good months · ${plural(monthsLeft, "month")} to the election`;
    note = !reachable ? `There are not enough months left to reach ${need}. Finish the term as well as you can.`
      : nowGood ? "This month is a good month. Hold it steady."
      : `Not a good month yet: ${off}.` + (tight ? " Time is getting short." : "");
  }
  return { ...out, need, total, monthsLeft, over, result, value, status, label, note,
    kicker: "Campaign goal", title: `Deliver ${need} good months before the May 2030 election`,
    why: `A good month has inflation inside the Reserve Bank's 2 to 3% band, unemployment at ${JOBS()} and government debt at or under 45% of GDP. Inflation starts near 4%, so the first job is to bring it down without throwing people out of work. ${GOAL.landslide} good months wins a landslide.` };
}

/** What each seat is answerable for, and how it is going since the goal began. */
export function seatGoals(history, snap, opts = {}) {
  const start = opts.start || GOAL.start, rows = history.filter((r) => r.date > start), n = rows.length;
  const count = (k) => rows.filter((r) => monthCheck(r)[k]).length;
  const c = monthCheck({ cpi: snap.national.cpi, unemployment: snap.national.unemployment, debtGDP: snap.budget.debtGDP });
  const of = (k) => (n ? `${count(k)} of ${plural(n, "month")}` : "no months played yet");
  return {
    rba: { who: "Reserve Bank", seat: "Governor", goal: "Hold inflation inside the 2 to 3% band, and keep as many people in work as that allows (the Bank's charter is stable prices and full employment)", ok: c.inflation,
      now: `Inflation ${c.cpi.toFixed(1)}%, ${c.inflation ? "in the band" : c.cpi > 3 ? "above the band" : "below the band"}`, record: `In the band ${of("inflation")}`, value: n ? count("inflation") / n : 0 },
    treasurer: { who: "Treasury", seat: "Treasurer", goal: `Keep unemployment at ${JOBS()}, with debt under 45% of GDP`, ok: c.jobs && c.debt,
      now: `Unemployment ${c.unemployment.toFixed(1)}%, debt ${c.debtGDP}% of GDP`, record: `Both on target ${n ? `${rows.filter((r) => { const k = monthCheck(r); return k.jobs && k.debt; }).length} of ${plural(n, "month")}` : "no months played yet"}`,
      value: n ? rows.filter((r) => { const k = monthCheck(r); return k.jobs && k.debt; }).length / n : 0 },
  };
}

/**
 * The national scorecard: seven headline numbers, each with a traffic light and a word.
 * status: "ok" | "warn" | "bad" | "info" (the cash rate is a setting, not a result, so it gets no light).
 * `key` is also the history series behind the sparkline; `scale` multiplies it for display.
 */
export function scorecard(snap) {
  const n = snap.national, b = snap.budget;
  const lamp = (v, okLo, okHi, warnLo, warnHi) => (v >= okLo && v <= okHi ? "ok" : v >= warnLo && v <= warnHi ? "warn" : "bad");
  const cpi = r1(n.cpi), un = r1(n.unemployment), gr = r1(n.gdpGrowth), aud = r1(n.aud * 100), bud = r1(b.budgetGDP), debt = Math.round(b.debtGDP);
  const real = n.cash - n.cpi;
  return [
    { key: "cpi", label: "Inflation", value: cpi.toFixed(1) + "%", target: "Target 2 to 3%", band: GOAL.band, status: lamp(cpi, 2, 3, 1.5, 4), word: cpi > 3 ? "Above the band" : cpi < 2 ? "Below the band" : "In the band" },
    { key: "unemployment", label: "Unemployment", value: un.toFixed(1) + "%", target: `Goal ${JOBS()}`, status: lamp(un, 0, GOAL.maxUnemployment, 0, GOAL.maxUnemployment + 1), word: un <= GOAL.maxUnemployment ? "On target" : un <= GOAL.maxUnemployment + 1 ? "Rising" : "High" },
    { key: "gdpGrowth", label: "Growth", value: (gr < 0 ? "−" : "") + Math.abs(gr).toFixed(1) + "%", target: "Healthy at 2% or more", status: lamp(gr, 2, 99, 0.5, 99), word: gr >= 2 ? "Healthy" : gr >= 0.5 ? "Slow" : gr >= 0 ? "Stalling" : "Shrinking" },
    { key: "cash", label: "Cash rate", value: n.cash.toFixed(2) + "%", target: `${real >= 0 ? "" : "−"}${Math.abs(real).toFixed(1)}% after inflation`, status: "info", word: real > 1.5 ? "Tight" : real < -0.5 ? "Loose" : "About neutral" },
    { key: "aud", label: "Dollar", scale: 100, value: "US" + aud.toFixed(1) + "¢", target: "Comfortable at 62 to 78¢", status: lamp(aud, 62, 78, 55, 85), word: aud > 78 ? "Strong" : aud < 62 ? "Weak" : "Steady" },
    { key: "budgetGDP", label: "Budget", value: (bud < 0 ? "−" : bud > 0 ? "+" : "") + Math.abs(bud).toFixed(1) + "%", target: "Of GDP. Deficit under 1% is sound", status: lamp(bud, -1, 99, -3, 99), word: bud >= 0.05 ? "Surplus" : bud > -0.05 ? "Balanced" : bud >= -1 ? "Small deficit" : bud >= -3 ? "Deficit" : "Deep deficit" },
    { key: "debtGDP", label: "Govt debt", value: debt + "%", target: "Of GDP. Limit 45%", status: lamp(debt, 0, 40, 0, GOAL.maxDebt), word: debt <= 40 ? "Under control" : debt <= GOAL.maxDebt ? "Near the limit" : "Over the limit" },
  ];
}
