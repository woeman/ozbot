// A scenario: one piece of economic history, played from its real opening numbers to a fixed finish, with a
// few plain tests and an ending. Pure and DOM-free (node tests in tests/scenarios.test.mjs). The screen
// (hub/ui/scenario-ui.js) only reads from here; the rules of the two seats stay in hub/game.js.
//
// A scenario is data (hub/scenarios/<id>.js):
//   id, title, years ("2008 to 2011"), icon, tagline (one line for the picker)
//   briefing    [paragraphs]: where the country stands on the opening day, in first-year words
//   start       { year, month }  the first month on the board (January, April, July or October)
//   init        the engine's opening numbers: { inflation, unemployment, cash, debtGDP, cost, growth }
//   params      optional engine parameters for this scenario only (for example e0, the dollar's anchor)
//   months      how many months are played after the opening month
//   seat        the seat the scenario suits best: "rba" | "treasurer" | "both" (the player may take any)
//   script      what the world does, by month (1 = the month after the opening month):
//                 { at, fire: [shockId, tier, placeId] }   a shock from hub/shocks/catalogue.js, with its cards and map effect
//                 { at, shock: { ...SharedEconomy.injectShock arguments } }   an engine event or a custom one, no card
//                 { at, commodity: [item, pct, months] }   one commodity's price
//                 { at, history: "text", why }             a "what really happened" line for the news
//   track       optional { name: (game) => number }: extra monthly readings a test can use as its `series`
//               (a business's cash, a commodity price), kept beside the economy's own history
//   tests       [{ key, label, target, real, kind, ... }] (see measure() below for the kinds). `series` is a column of
//               the economy's monthly history (cash, mortgageRate, cpi, unemployment, gdpGrowth, outputGap, wageGrowth,
//               aud, budgetGDP, debtGDP, dwellingPrices, consumerConfidence, ironOre) or a name from `track`
//   playbook    what Australia did, for tools/scenario-lab.mjs and the tests: { cards: { shockId: { treasurer, rba } },
//               rates: { "2008-11": 5.25 }, budgets: { "2009-05": { lever: value } }, fiscal: { "2009-02": { lever: value } } }
//   need        how many tests must be passed to win (default: all of them)
//   goalTitle, goalWhy   the banner's heading and explanation
//   won, lost   the ending's first paragraph, either way
//   real        [paragraphs]: what Australia actually did, with the real numbers
//   lesson      the first-year idea the scenario teaches, in a sentence or two
import { shown } from "../round.js";

export const SCENARIO_VERSION = 1;
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const dateWords = (ym) => `${MONTHS[+ym.slice(5) - 1]} ${ym.slice(0, 4)}`;

/** A number as the test shows it. unit: "%" (default), "% of GDP", "c" (US cents, from a dollar value), "" (bare), "idx". */
export function fmt(v, t = {}) {
  if (v === null || v === undefined || Number.isNaN(v)) return "no reading yet";
  const d = t.digits ?? (t.unit === "% of GDP" || t.unit === "idx" ? 0 : 1), unit = t.unit ?? "%";
  if (unit === "c") return "US" + shown(v * 100, 0).toFixed(0) + "¢";
  const x = shown(v, d);
  return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d) + (unit === "idx" ? "" : unit);
}
const within = (v, t) => (t.max === undefined || v <= t.max + 1e-9) && (t.min === undefined || v >= t.min - 1e-9);
/** How far v is outside the test's limits (0 when inside), judged on the number as shown. */
const miss = (v, t) => (t.max !== undefined && v > t.max ? v - t.max : t.min !== undefined && v < t.min ? t.min - v : 0);
const seen = (v, t) => (t.unit === "c" ? shown(v * 100, 0) / 100 : shown(v, t.digits ?? (t.unit === "% of GDP" || t.unit === "idx" ? 0 : 1)));

/**
 * One test against the months played so far.
 * rows: the history rows of the scenario (opening month first). q: real GDP at each quarter's end. total: months in the scenario.
 * Returns { value (number or null), text, ok (passing as things stand), final (cannot change any more), credit 0..1 }.
 *
 * Kinds:
 *   peak     { series, max }            the highest reading over the whole scenario stays at or under max
 *   trough   { series, min }            the lowest reading stays at or over min
 *   end      { series, min, max, avg }  the average of the last `avg` months (default 3) is inside the limits
 *   months   { series, min, max, need } at least `need` months inside the limits
 *   reach    { series, min, max, by }   the series gets inside the limits in some month up to month `by` (default: the end)
 *   recession { allow }                 no more than `allow` (default 0) recessions: two quarters running of falling real GDP
 *   fn       { measure(rows, q, ctx) }  anything else: returns { value, text, ok, final }
 */
export function measure(t, rows, q, total) {
  const m = rows.length - 1, over = m >= total, vals = t.series ? rows.map((r) => r[t.series]).filter((v) => typeof v === "number") : [];
  const scale = (v) => (t.series && typeof v === "number" ? seen(v, t) : v);
  const tol = t.tol ?? Math.max(0.5, Math.abs(t.max ?? t.min ?? 2) * 0.25);
  const credit = (ok, off) => (ok ? 1 : Math.max(0, 0.6 * (1 - off / tol)));
  let value = null, ok = false, final = over, text = null;
  if (t.kind === "peak" || t.kind === "trough") {
    value = vals.length ? scale(t.kind === "peak" ? Math.max(...vals) : Math.min(...vals)) : null;
    ok = value === null || within(value, t); final = over || !ok;
  } else if (t.kind === "end") {
    const k = Math.min(t.avg ?? 3, vals.length), last = vals.slice(-k);
    value = last.length ? scale(last.reduce((a, b) => a + b, 0) / last.length) : null;
    ok = value !== null && within(value, t);
  } else if (t.kind === "months") {
    const n = vals.filter((v) => within(scale(v), t)).length;   // the opening month counts: it is on the board too
    value = n; ok = n >= t.need; final = over || ok || n + (total - m) < t.need;
    text = `${n} of ${plural(t.need, "month")}`;
    return { value, text, ok, final, credit: ok ? 1 : 0.6 * Math.min(1, n / t.need) };
  } else if (t.kind === "reach") {
    const by = Math.min(t.by ?? total, total), upto = vals.slice(0, by + 1).map(scale), hit = upto.findIndex((v) => within(v, t));
    ok = hit >= 0; final = over || ok || m >= by;
    value = ok ? upto[hit] : vals.length ? scale(vals[vals.length - 1]) : null;
    text = ok ? `${fmt(value, t)} in ${dateWords(rows[hit].date)}` : null;
    // not reached: credit for how close it came
    const best = upto.length ? Math.min(...upto.map((v) => miss(v, t))) : tol;
    return { value, text: text || fmt(value, t), ok, final, credit: credit(ok, best) };
  } else if (t.kind === "recession") {
    let run = 0, count = 0, first = null;
    for (let i = 1; i < q.length; i++) { if (q[i].y < q[i - 1].y * (1 - 1e-6)) { run++; if (run === 2) { count++; first = first || q[i].date; } } else run = 0; }
    value = count; ok = count <= (t.allow ?? 0); final = over || !ok;
    text = count ? `${count === 1 ? "A recession" : count + " recessions"}, from ${dateWords(first)}` : over ? "None" : "None so far";
    return { value, text, ok, final, credit: ok ? 1 : 0 };
  } else if (t.kind === "fn") {
    const r = t.measure(rows, q, { total, over, m });
    return { value: r.value ?? null, text: r.text ?? fmt(r.value, t), ok: !!r.ok, final: over || !!r.final, credit: r.credit ?? (r.ok ? 1 : 0) };
  } else throw new Error("Unknown test kind: " + t.kind);
  return { value, text: text || fmt(value, t), ok, final, credit: credit(ok, value === null ? tol : miss(value, t)) };
}

const GRADES = "ABCDE";

export class ScenarioRun {
  /** def: the scenario's data. save: what serialize() returned, or nothing for a new run. */
  constructor(def, save = null) {
    this.def = def;
    this.s = save && save.v === SCENARIO_VERSION ? structuredClone(save) : { v: SCENARIO_VERSION, id: def.id, start: null, q: [], x: [], done: {}, seen: false };
  }
  serialize() { return structuredClone(this.s); }
  get total() { return this.def.months; }

  /** The options a HubGame needs to open this scenario. The world is scripted, so the random roller is off. */
  static gameOptions(def) {
    return { events: false, mode: "scenario", economy: { start: { ...def.start }, init: { ...(def.init || {}) }, ...(def.params ? { params: { ...def.params } } : {}) } };
  }

  /** Month index within the scenario of the month on the board (0 = the opening month). */
  monthOf(game) { return game.snap.month; }
  /** The scenario's months: the economy's history rows, each with the scenario's own tracked readings beside it. */
  rows(game) {
    const x = this.s.x || [];
    return game.history.filter((r) => r.m <= this.total).map((r) => (x[r.m] ? { ...r, ...x[r.m] } : r));
  }
  _track(game) {
    const t = this.def.track; if (!t) return;
    const row = {};
    for (const [k, f] of Object.entries(t)) { try { const v = f(game); if (typeof v === "number" && Number.isFinite(v)) row[k] = v; } catch (e) { /* no reading this month */ } }
    (this.s.x = this.s.x || [])[game.snap.month] = row;
  }
  get over() { return !!this.s.over; }

  /** Before the month about to be played: start whatever the script has for it. Called once in the opening month too. */
  before(game) {
    const next = game.snap.month + 1;
    for (const [i, a] of this.def.script.entries()) {
      if (a.at !== next || this.s.done[i] || a.history) continue;
      this.s.done[i] = 1;
      if (a.fire) game.shocks.fire(game.eco, a.fire[0], a.fire[1] || null, a.fire[2] || null);
      if (a.shock) game.eco.injectShock(structuredClone(a.shock));
      if (a.commodity) game.eco.commodityShock(...a.commodity);
    }
  }
  /** What Australia chose on a response card, from the playbook: a card id, or null. */
  realCard(shockId, seat) { const c = ((this.def.playbook || {}).cards || {})[shockId]; return (c && c[seat]) || null; }
  /** What the Reserve Bank set at the meeting ahead: { rate, date }, or null. Between its dated moves it held. */
  realRate(game) {
    const rates = (this.def.playbook || {}).rates, next = game.snap.calendar.next;
    if (!rates || !next || !next.rbaMeeting) return null;
    const dates = Object.keys(rates).sort(), before = dates.filter((d) => d <= next.date);
    if (!before.length) return null;                      // the playbook has not started moving yet
    return { rate: rates[before[before.length - 1]], date: next.date, moved: rates[next.date] != null };
  }
  /** After a month has been played: keep the quarter's real GDP, file the history lines, and close the scenario at its last month. */
  after(game) {
    const snap = game.snap, m = snap.month;
    if (!this.s.start) this.s.start = game.history[0].date;
    if (m <= this.total) {
      this._track(game);
      if (snap.monthInQuarter === 2 && !snap.provisional) this.s.q.push({ date: snap.date, y: game.eco.ms.shown.realGDP });
      for (const [i, a] of this.def.script.entries()) {
        if (!a.history || a.at !== m || this.s.done[i]) continue;
        this.s.done[i] = 1;
        game.eco._news({ kind: "history", source: "What really happened", icon: "📜", headline: a.history, why: a.why || "", major: !!a.major }, m);
      }
    }
    if (m >= this.total && !this.s.over) { this.s.over = true; this.s.overDate = snap.date; }
  }
  /** The opening month's record (the game calls this once, when a new scenario is made). */
  open(game) {
    this.s.start = game.history[0].date;
    this._track(game);
    const snap = game.snap;
    if (snap.monthInQuarter === 2 && !snap.provisional) this.s.q.push({ date: snap.date, y: game.eco.ms.shown.realGDP });
    this.before(game);
  }

  /** Every test as it stands: [{ key, label, target, real, value, text, ok, final, credit }]. */
  tests(game) {
    const rows = this.rows(game);
    return this.def.tests.map((t) => ({ key: t.key, label: t.label, target: t.target, real: t.real || null, why: t.why || null, ...measure(t, rows, this.s.q, this.total) }));
  }

  /** The banner (the same shape as goalState in hub/goal.js, with mode "scenario"). */
  goal(game) {
    const d = this.def, tests = this.tests(game), n = tests.length, need = d.need ?? n;
    const m = Math.min(this.total, game.snap.month), left = this.total - m, over = this.over;
    const passing = tests.filter((t) => t.ok).length, lostFor = tests.filter((t) => t.final && !t.ok).length, canWin = n - lostFor >= need;
    const result = over ? (passing >= need ? "won" : "lost") : null;
    const targets = tests.map((t) => ({ key: t.key, label: t.label, value: t.text, target: t.target, ok: t.ok,
      word: t.ok ? (t.final ? "passed" : "on track") : t.final ? "missed" : "not there yet" }));
    const off = tests.filter((t) => !t.ok).map((t) => `${t.label.toLowerCase()} (${t.text}; target ${t.target})`);
    const status = over ? (result === "won" ? "won" : "lost") : !canWin ? "lost" : passing === n ? "ok" : passing >= need ? "ok" : lostFor ? "bad" : "warn";
    const label = over ? `${result === "won" ? "Scenario won" : "Scenario lost"} · ${passing} of ${n} tests passed`
      : `${passing} of ${n} tests on track · ${plural(left, "month")} to go`;
    const note = over ? `The scenario finished in ${dateWords(this.s.overDate || game.snap.date)}. You can keep playing; the tests are closed.`
      : !canWin ? `Too many tests are already missed to win (${need} of ${n} needed). Finish as well as you can: the grade still counts.`
      : off.length ? `Not passing yet: ${off.join("; ")}.` : "Every test is on track. Hold it there.";
    return { mode: "scenario", id: d.id, value: over ? 1 : m / this.total, status, label, note, kicker: "Scenario", title: d.goalTitle, why: d.goalWhy + (need < n ? ` Pass ${need} of the ${n} tests to win.` : ` Pass all ${n} tests to win.`),
      targets, good: passing, need, total: this.total, monthsLeft: left, over, result, date: game.snap.date, best: 0, streak: 0, nowGood: passing === n };
  }

  /** The result, for the ending card and the report card. Always readable; `over` says whether it is final. */
  result(game) {
    const d = this.def, tests = this.tests(game), n = tests.length, need = d.need ?? n, passed = tests.filter((t) => t.ok).length;
    const over = this.over, won = passed >= need, result = over ? (won ? "won" : "lost") : null;
    const grade = GRADES[Math.min(4, n - passed)], score = Math.round(100 * tests.reduce((a, t) => a + t.credit, 0) / n);
    const headline = over ? (won ? d.won : d.lost) : `${passed} of ${n} tests on track.`;
    const summary = over ? (won ? d.won : d.lost) : `${plural(Math.max(0, this.total - game.snap.month), "month")} to go.`;
    return { id: d.id, title: d.title, years: d.years, over, result, status: over ? result : "running", grade, score, passed, need, headline, summary,
      tests: tests.map((t) => ({ key: t.key, label: t.label, value: t.text, target: t.target, real: t.real, ok: t.ok })),
      lines: [], real: Array.isArray(d.real) ? d.real.join(" ") : d.real || "", lesson: d.lesson };
  }
}

/** The address that opens a scenario: ?scenario=id, with the world's seed and the seat when given. */
export function shareLink(base, id, { seed, seat } = {}) {
  const u = new URL(base);
  u.search = ""; u.hash = "";
  u.searchParams.set("scenario", id);
  if (seat) u.searchParams.set("seat", seat);
  if (seed) u.searchParams.set("seed", String(seed));
  return u.toString();
}
/** What a link asks for: { id, seat, seed } or null. `search` is location.search. */
export function readLink(search, byId) {
  const p = new URLSearchParams(search), id = p.get("scenario");
  if (!id || !byId[id]) return null;
  const seat = ["rba", "treasurer", "both", "observe"].includes(p.get("seat")) ? p.get("seat") : null, seed = +p.get("seed");
  return { id, seat, seed: Number.isFinite(seed) && seed > 0 ? Math.floor(seed) : null };
}
/** A result as a few lines of plain text, for pasting to a class or a friend. */
export function resultText(r, link) {
  return [`OzBot scenario: ${r.title} (${r.years}). ${r.over ? (r.result === "won" ? "Won" : "Lost") : "In progress"}, grade ${r.grade}, ${r.passed} of ${r.tests.length} tests passed.`,
    ...r.tests.map((t) => `${t.ok ? "✓" : "✗"} ${t.label}: ${t.value} (target ${t.target}${t.real ? `; Australia: ${t.real}` : ""})`),
    link ? `Same world, your turn: ${link}` : null].filter(Boolean).join("\n");
}
