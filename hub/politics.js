// Politics: voters, approval, the two parties, the polls, Budget reactions, elections and the ways a career ends.
// Pure and DOM-free (node tests in tests/politics.test.mjs). The screen (hub/ui/politics-ui.js) only reads from here.
//
// The idea, in first-year terms. Voters do not read the national accounts. Five groups each feel a different part of
// the economy: people with a mortgage feel interest rates, renters and wage earners feel jobs and pay, retirees feel
// prices and what their savings earn, business feels growth and tax, and the bush feels the dollar and the seasons.
// Each group's mood drifts toward what the economy is doing to it now (so the last year counts for far more than the
// first: voters are short-sighted, which is the root of the political business cycle). On top sit short-lived
// reactions to decisions: a Budget that hands money out is liked at once and paid for later, one that takes it away
// is resented about half as much again (losses loom larger than gains), and a stingy answer to a disaster is remembered.
// Approval turns into a two-party vote, the vote into seats state by state, and seats into a government.
//
// Calibration (tools/politics-check.mjs, 16 games each, random events on): see the table at the foot of this file.
import { u } from "./shocks/rng.js";
import { card as cardOf } from "./shocks/responses.js";
import { theTitle } from "./shocks/engine.js";
import { GOAL, monthCheck, monthsBetween } from "./goal.js";

export const POLITICS_VERSION = 1;
export const POL = {
  seats: 150, majority: 76, landslide: 90, crossbench: 6,
  sigma: 17,            // spread of seat margins: about 3 seats change hands for each point of two-party vote
  k: 0.25,              // points of two-party vote for each point of approval away from 50
  memory: 0.12,         // share of the gap a group's mood closes each month (half the way in about five months)
  decay: 0.1,           // share of a decision's glow or sting that fades each month
  base: 47,
  fatigue: 1,         // approval lost for each full term already served ("it's time")
  campaign: 1.0,        // the most the last weeks of a campaign can move the vote either way
  termMonths: 36, terms: 3,
  sackBelow: 30, sackWarn: 3, sackAt: 6,          // months of approval this low before the Treasurer is replaced
  govLo: -1.5, govHi: 7, govWarn: 3, govAt: 9,   // inflation this far out, for this long, costs a Governor the job
  reviewShare: 0.34,                              // a Governor needs inflation inside 1 to 4% this share of the last 18 months
};
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const dateWords = (ym) => `${MONTHS[+ym.slice(5) - 1]} ${ym.slice(0, 4)}`;
const addMonths = (ym, n) => { const t = +ym.slice(0, 4) * 12 + (+ym.slice(5) - 1) + n; return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`; };

// ------------------------------------------------------------------ the two parties
// Invented, and named for flowers so nobody mistakes them for a real party. They differ in one thing the economy
// can feel: how freely they spend when the autopilot holds the Treasury (TREASURER_STYLES in the shared economy).
export const PARTIES = {
  wattle: { id: "wattle", name: "Wattle Party", short: "Wattle", colour: "#d9a72b", leader: "Margaret Oduya", treasurer: "Daniel Reyes" },
  jacaranda: { id: "jacaranda", name: "Jacaranda Party", short: "Jacaranda", colour: "#8a6fc9", leader: "Tom Brannigan", treasurer: "Helen Zhao" },
};
const other = (id) => (id === "wattle" ? "jacaranda" : "wattle");
const STYLE_WORDS = { cautious: "smaller packages and faster budget repair", balanced: "a middle course on spending", bigSpender: "bigger packages, and more patience with debt" };

// ------------------------------------------------------------------ voters
// What each group feels. A term is points of mood, from the facts of the month (see factsOf).
const TERMS = {
  prices: { label: "prices", f: (x) => (x.cpi > 3 ? clamp(-8 * (x.cpi - 3), -30, 0) : x.cpi < 2 ? clamp(-4 * (2 - x.cpi), -12, 0) : 3),
    good: "prices are rising slowly", bad: (x) => (x.cpi > 3 ? `prices are rising ${x.cpi.toFixed(1)}% a year` : "prices are falling, which goes with a weak economy") },
  jobs: { label: "jobs", f: (x) => clamp(-8 * (x.u - 5), -30, 8), good: "work is easy to find", bad: (x) => `unemployment is ${x.u.toFixed(1)}%` },
  wages: { label: "pay", f: (x) => clamp(3 * (x.wage - x.cpi), -8, 8), good: "pay is rising faster than prices", bad: () => "prices are rising faster than pay", flipGood: "wage bills are rising no faster than prices", flipBad: "wage bills are rising faster than prices" },
  growth: { label: "growth", f: (x) => clamp(2.5 * (x.growth - 2), -10, 6), good: "the economy is growing well", bad: (x) => (x.growth < 0 ? "the economy is shrinking" : "the economy is barely growing") },
  mortgage: { label: "interest rates", f: (x) => clamp(-2 * (x.mort - 6) - 5 * x.mort12, -16, 8), good: "repayments are easing", bad: (x) => (x.mort12 > 0.3 ? "repayments have jumped in the past year" : `mortgage rates are ${x.mort.toFixed(1)}%`) },
  savings: { label: "savings", f: (x) => clamp(2.5 * (x.dep - 3.5), -6, 6), good: "savings are earning a decent return", bad: () => "savings are earning very little" },
  homes: { label: "home prices", f: (x) => clamp(0.5 * x.house, -6, 5), good: "home values are rising", bad: () => "home values are falling", flipGood: "homes are getting easier to afford", flipBad: "home prices are climbing out of reach" },
  dollar: { label: "the dollar", f: (x) => clamp(-0.5 * (x.aud - 67), -6, 6), good: "a lower dollar is lifting export earnings", bad: () => "a high dollar is squeezing exporters" },
  books: { label: "the Budget", f: (x) => clamp(-1.2 * Math.max(0, x.debt - GOAL.maxDebt) - 2 * Math.max(0, -x.budget - 3) + (x.budget >= 0 ? 2 : 0), -15, 2), good: "the Budget is in surplus", bad: (x) => (x.debt > GOAL.maxDebt ? `government debt is ${Math.round(x.debt)}% of GDP` : "the deficit is very large") },
};
export const GROUPS = [
  { id: "mortgage", label: "Mortgage belt", noun: "the mortgage belt", who: "Families paying off a home", weight: 0.26, w: { prices: 0.8, jobs: 1, wages: 0.7, growth: 0.4, mortgage: 1, homes: 1, books: 0.3 } },
  { id: "workers", label: "Renters and wage earners", noun: "renters and wage earners", who: "Younger workers, most of them renting", weight: 0.24, w: { prices: 1, jobs: 1.5, wages: 1.5, growth: 0.5, homes: -0.6, books: 0.2 } },
  { id: "retirees", label: "Retirees", noun: "retirees", who: "Pensioners and people living on savings", weight: 0.2, w: { prices: 1.5, jobs: 0.2, growth: 0.2, savings: 1, homes: 0.4, books: 1 } },
  { id: "business", label: "Business", noun: "business", who: "Owners and managers, large and small", weight: 0.14, w: { prices: 0.6, jobs: 0.3, wages: -0.3, growth: 1.5, mortgage: 0.4, dollar: 0.3, books: 1 } },
  { id: "bush", label: "The bush", noun: "the bush", who: "Farming, mining and regional towns", weight: 0.16, w: { prices: 0.8, jobs: 0.7, growth: 0.5, mortgage: 0.4, dollar: 1, books: 0.3 } },
];
const GROUP = Object.fromEntries(GROUPS.map((g) => [g.id, g]));

/** The facts voters feel, from the economy's monthly history (the last row is this month). */
export function factsOf(history) {
  const n = history.length, now = history[n - 1] || {}, ago = history[Math.max(0, n - 13)] || now;
  const num = (v, d) => (Number.isFinite(v) ? v : d);
  return {
    date: now.date, cpi: num(now.cpi, 2.5), u: num(now.unemployment, 5), wage: num(now.wageGrowth, 3.5), growth: num(now.gdpGrowth, 2.5),
    mort: num(now.mortgageRate, 6), mort12: num(now.mortgageRate, 6) - num(ago.mortgageRate, num(now.mortgageRate, 6)), dep: num(now.cash, 4) - 0.6,
    house: n > 12 && ago.dwellingPrices ? 100 * (now.dwellingPrices / ago.dwellingPrices - 1) : 3, aud: num(now.aud, 0.67) * 100,
    debt: num(now.debtGDP, 35), budget: num(now.budgetGDP, -1),
  };
}
/** One group's mood if this month lasted for ever (0 to 100), with the term that helps most and the one that hurts most. */
export function groupTarget(group, facts) {
  let score = POL.base, best = null, worst = null;
  for (const [k, w] of Object.entries(group.w)) {
    const pts = w * TERMS[k].f(facts);
    score += pts;
    if (pts > 0.5 && (!best || pts > best.pts)) best = { key: k, pts };
    if (pts < -0.5 && (!worst || pts < worst.pts)) worst = { key: k, pts };
  }
  const words = (t, good) => { if (!t) return null; const T = TERMS[t.key], flip = group.w[t.key] < 0;   // a negative weight turns the wording round
    return (flip ? (good ? T.flipGood || T.bad(facts) : T.flipBad || T.good) : good ? T.good : T.bad(facts)) || null; };
  return { score: clamp(score, 0, 100), cheer: best ? words(best, true) : null, gripe: worst ? words(worst, false) : null, best, worst };
}

// ------------------------------------------------------------------ Budgets and other decisions
// Points of mood for each group, for one unit of each lever: [up, down]. Spending and payments are per 1% of GDP,
// the two taxes per percentage point. Taking away hurts about 1.6 times as much as giving pleases.
const LEVER_MOOD = {
  transfersAdj: { unit: 100, up: { retirees: 4, workers: 3, mortgage: 2, bush: 2, business: 0 }, down: 1.6, word: ["bigger payments to households", "smaller payments to households"] },
  purchasesAdj: { unit: 100, up: { retirees: 1.5, workers: 1.5, mortgage: 1, bush: 2, business: 1 }, down: 1.6, word: ["more spending on services and building", "cuts to services and building"] },
  companyTax: { unit: 100, up: { retirees: 0, workers: 0.2, mortgage: 0, bush: -0.3, business: -1.5 }, down: 0.8, word: ["a higher company tax rate", "a lower company tax rate"] },
  gst: { unit: 100, up: { retirees: -4, workers: -4, mortgage: -3, bush: -3, business: -1.5 }, down: 0.5, word: ["a higher GST", "a lower GST"] },
};
const soften = (x, cap = 7) => cap * Math.tanh(x / cap);   // the tenth billion buys fewer votes than the first

/**
 * How voters take a change in the Budget's settings.
 * from, to: { leverKey: value } in engine units (missing keys = unchanged). facts: factsOf(history).
 * monthsToElection: null when none is coming. Returns { pts, groups: { id: { pts, why } }, push, notes: [strings] }
 * where pts is the move in approval and push is the size of the package in % of GDP (positive = money handed out).
 */
export function fiscalReaction(from, to, facts, monthsToElection = null) {
  const raw = Object.fromEntries(GROUPS.map((g) => [g.id, { pts: 0, why: [] }]));
  let push = 0;
  for (const [k, L] of Object.entries(LEVER_MOOD)) {
    const a = from[k], b = to[k]; if (typeof a !== "number" || typeof b !== "number") continue;
    const d = (b - a) * L.unit; if (Math.abs(d) < 0.04) continue;
    push += k === "companyTax" ? -d * 0.11 : k === "gst" ? -d * 0.3 : d;
    for (const g of GROUPS) {
      const per = L.up[g.id] || 0; if (!per) continue;
      const pts = d > 0 ? per * d : per * d * L.down;
      raw[g.id].pts += pts; raw[g.id].why.push({ pts, text: L.word[d > 0 ? 0 : 1] });
    }
  }
  const notes = [];
  let scale = 1;
  const giveaway = push > 0.4, cut = push < -0.4;
  if (giveaway && facts.cpi > 3.5) { scale *= 0.6; notes.push(`With inflation at ${facts.cpi.toFixed(1)}%, commentators call it fuel on the fire, and some voters agree.`); }
  if (giveaway && facts.debt > GOAL.maxDebt) { scale *= 0.7; notes.push(`With debt at ${Math.round(facts.debt)}% of GDP, the question on talkback radio is who pays for it.`); }
  if (giveaway && monthsToElection != null && monthsToElection <= 3) { scale *= 0.5; notes.push("Voters have seen an election-eve giveaway before, and the Opposition says it will match every dollar."); }
  if (cut && (facts.debt > GOAL.maxDebt || facts.budget < -3)) { raw.business.pts += 1.5; raw.retirees.pts += 1; raw.business.why.push({ pts: 1.5, text: "a start on repairing the Budget" }); raw.retirees.why.push({ pts: 1, text: "a start on repairing the Budget" }); notes.push("Repair was overdue, and voters who worry about debt give some credit for starting it."); }
  const groups = {}; let pts = 0;
  for (const g of GROUPS) {
    const r = raw[g.id], v = soften(r.pts > 0 ? r.pts * scale : r.pts);
    const top = r.why.sort((x, y) => Math.abs(y.pts) - Math.abs(x.pts))[0];
    groups[g.id] = { pts: Math.abs(v) < 0.05 ? 0 : v, why: top && Math.abs(v) >= 0.05 ? top.text : null };
    pts += g.weight * groups[g.id].pts;
  }
  return { pts, groups, push, notes };
}

const HAZARDS = new Set(["bushfire", "flood", "cyclone", "hail", "megafire", "centuryFlood", "earthquake", "mice", "locusts", "fmd", "pandemic", "drought"]);
/** How a response card to a shock is taken: { pts, text } in points of approval, and the lean it leaves in the state hit. */
export function responseReaction(seat, cardId, rec) {
  const c = cardOf(seat, cardId) || {}, tier = rec.tier === "severe" ? 2 : rec.tier === "major" ? 1 : 0.5, bad = rec.tone !== "good";
  let pts = c.approval || 0;
  if (seat === "treasurer" && bad && HAZARDS.has(rec.id)) {   // an economic shock is judged by what the economy then does
    const b = c.budget || {}, gen = ((b.pa || 0) + Math.max(0, b.ta || 0)) * 1000;   // 0.4 to 2.6
    if (cardId === "none") pts -= tier < 1 ? 0 : 0.4 * tier;
    else if (gen > 0) pts += Math.min(1, 0.4 * gen) * Math.min(1.5, tier);
    if ((b.ta || 0) < 0) pts -= 0.8;                                                // a levy is never popular
  }
  return { pts, state: rec.state && rec.state !== "national" ? clamp(pts * 1.5, -3, 3) : 0 };
}

// ------------------------------------------------------------------ votes and seats
// Seats the two parties fight over in each state (150 in all, 6 of them held by independents and minor parties).
export const STATES = [
  { id: "NSW", name: "New South Wales", seats: 46, cross: 2 }, { id: "VIC", name: "Victoria", seats: 38, cross: 1 }, { id: "QLD", name: "Queensland", seats: 30, cross: 1 },
  { id: "WA", name: "Western Australia", seats: 16, cross: 1 }, { id: "SA", name: "South Australia", seats: 10, cross: 0 }, { id: "TAS", name: "Tasmania", seats: 5, cross: 1 },
  { id: "ACT", name: "Australian Capital Territory", seats: 3, cross: 0 }, { id: "NT", name: "Northern Territory", seats: 2, cross: 0 },
];
// the normal curve's cumulative share
function phi(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp((-z * z) / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; }
export const voteFromApproval = (approval) => clamp(50 + POL.k * (approval - 50), 30, 70);

/**
 * Seats from the two-party vote. tpp: the government's share, 0 to 100. leans: { NSW: points, ... } added in that state.
 * Returns { gov, opp, cross, states: [{ id, name, seats, gov, opp, cross, tpp }] }. Each state's contested seats are
 * shared by where the vote sits on a bell curve of seat margins; the national total is the sum of the states.
 */
export function seatsFrom(tpp, leans = {}) {
  const rows = STATES.map((s) => {
    const t = clamp(tpp + (leans[s.id] || 0), 20, 80), n = s.seats - s.cross, exact = n * phi((t - 50) / POL.sigma);
    return { id: s.id, name: s.name, seats: s.seats, cross: s.cross, tpp: t, n, exact, gov: Math.floor(exact) };
  });
  // largest remainders, so the states add up to the national figure
  const total = Math.round(rows.reduce((a, r) => a + r.exact, 0));
  let left = total - rows.reduce((a, r) => a + r.gov, 0);
  for (const r of [...rows].sort((a, b) => (b.exact - b.gov) - (a.exact - a.gov))) { if (left <= 0) break; if (r.gov < r.n) { r.gov++; left--; } }
  let gov = 0, opp = 0;
  const states = rows.map((r) => { gov += r.gov; opp += r.n - r.gov; return { id: r.id, name: r.name, seats: r.seats, gov: r.gov, opp: r.n - r.gov, cross: r.cross, tpp: r.tpp }; });
  return { gov, opp, cross: POL.crossbench, states };
}
/** "landslide" | "majority" | "minority" | "out". A tie goes to the sitting government, which the crossbench backs. */
export const verdictOf = (seats) => (seats.gov >= POL.landslide ? "landslide" : seats.gov >= POL.majority ? "majority" : seats.gov >= seats.opp ? "minority" : "out");
export const VERDICT_WORDS = { landslide: "returned in a landslide", majority: "returned with a majority", minority: "returned in a hung parliament", out: "voted out" };

/** The first election of a game that starts at `start`: the first May at least 36 months later (May 2030 from January 2027). */
export function firstElection(start) {
  let d = addMonths(start, 36);
  while (d.slice(5) !== "05") d = addMonths(d, 1);
  return d;
}

// ------------------------------------------------------------------ the Opposition's lines
// Each has a test, a headline for the Opposition and a fair-minded "why" that teaches the economics behind the jab.
const ATTACKS = [
  { id: "prices", test: (x) => x.cpi > 3.2, score: (x) => (x.cpi - 3) * 3, line: (x, o) => `${o.leader}: "Prices are up ${x.cpi.toFixed(1)}% in a year and this government has no plan"`,
    why: "Fair or not? Inflation is mainly the Reserve Bank's job, and the Bank is independent of the government. But a Budget that pours money in while prices are rising makes the Bank's job harder, so Treasurers do share the blame." },
  { id: "mortgage", test: (x) => x.mort12 > 0.7, score: (x) => x.mort12 * 3, line: (x, o) => `${o.leader}: "A family with a mortgage is paying hundreds more a month than a year ago"`,
    why: "Fair or not? The Reserve Bank sets rates, not the government, and it raises them to bring inflation down. Voters with a mortgage tend to blame whoever is in office anyway." },
  { id: "jobs", test: (x) => x.u > 5.6, score: (x) => (x.u - 5) * 4, line: (x, o) => `${o.leader}: "Unemployment is ${x.u.toFixed(1)}%. Behind that number are people who want work and cannot get it"`,
    why: "Unemployment rises when spending in the economy is too weak to keep everyone busy. Lower interest rates and a looser Budget both lift spending, at the risk of higher inflation later." },
  { id: "debt", test: (x) => x.debt > GOAL.maxDebt - 2 || x.budget < -3, score: (x) => Math.max(x.debt - 40, -x.budget) * 0.8, line: (x, o) => `${o.treasurer}: "Debt is ${Math.round(x.debt)}% of GDP and still climbing. Somebody's children will pay for this"`,
    why: "Government debt is not like a household's: it can be rolled over for ever if the economy grows faster than the interest bill. But the higher it climbs, the more of each Budget goes on interest and the less room is left for the next emergency." },
  { id: "wages", test: (x) => x.wage - x.cpi < -0.8, score: (x) => (x.cpi - x.wage) * 2.5, line: (x, o) => `${o.leader}: "Your pay packet buys less than it did a year ago"`,
    why: "When prices rise faster than wages, real wages fall: the same pay buys less. Real wages recover when inflation comes down or when productivity lets firms pay more." },
  { id: "growth", test: (x) => x.growth < 0.8, score: (x) => (2 - x.growth) * 2, line: (x, o) => `${o.treasurer}: "The economy has stalled on this government's watch"`,
    why: "Growth slows when households and firms hold back, often because interest rates are high or confidence is low. Two quarters of falling output is the usual definition of a recession." },
];
const QUIET_LINE = { line: (x, o) => `Opposition struggles for a line of attack as the economy hums along`, why: "With inflation in the band, unemployment low and the Budget in order, there is little for an Opposition to say. Governments are rarely thrown out in good times." };

// ------------------------------------------------------------------ the state of politics
export class Politics {
  /** seed: the game's. saved: what serialize() returned, or undefined. opts: { start, style } for a new game. */
  constructor(seed, saved, opts = {}) {
    this.seed = seed;
    if (saved && saved.v === POLITICS_VERSION) { this.s = saved; return; }
    const start = opts.start || GOAL.start, style = opts.style || "balanced";
    // The other side's instinct with money is the opposite of the government's (a coin toss when the government is in the middle).
    const oppStyle = style === "cautious" ? "bigSpender" : style === "bigSpender" ? "cautious" : u(seed, "pol.oppStyle") < 0.5 ? "cautious" : "bigSpender";
    this.s = {
      v: POLITICS_VERSION, start, gov: "wattle", styles: { wattle: style, jacaranda: oppStyle }, terms: 0, term: 1,
      next: firstElection(start), mood: null, glow: Object.fromEntries(GROUPS.map((g) => [g.id, 0])), capital: 0,
      leans: Object.fromEntries(STATES.map((st) => [st.id, 0])), approval: 50, tpp: 50, hist: [], ledger: [], elections: [], counted: {},
      lastTpp: 51.5, lowRun: 0, wildRun: 0, said: {}, night: null, budget: null, ended: null, platform: null,
    };
  }
  serialize() { return this.s; }

  // ---------------------------------------------------------------- reading
  get gov() { return PARTIES[this.s.gov]; }
  get opp() { return PARTIES[other(this.s.gov)]; }
  get ended() { return this.s.ended; }
  /** Months from `date` to the next election (0 on the day), or null when none will be called. */
  monthsToElection(date, mode = "campaign") { return mode === "scenario" || !this.s.next ? null : Math.max(0, monthsBetween(date, this.s.next)); }
  /** Seats if an election were held today. */
  projection() { return seatsFrom(this.s.tpp, this.s.leans); }
  /** Everything the screen needs, as plain data. */
  view(game) {
    const s = this.s, facts = factsOf(game.history), mode = game.goalInfo.mode, seats = this.projection();
    const groups = GROUPS.map((g) => { const t = groupTarget(g, facts), mood = (s.mood ? s.mood[g.id] : t.score) + s.glow[g.id];
      return { id: g.id, label: g.label, who: g.who, weight: g.weight, mood: clamp(mood, 0, 100), heading: t.score > mood + 1.5 ? "up" : t.score < mood - 1.5 ? "down" : "flat", cheer: t.cheer, gripe: t.gripe, glow: s.glow[g.id] }; });
    return { approval: s.approval, tpp: s.tpp, oppTpp: 100 - s.tpp, seats, verdict: verdictOf(seats), gov: this.gov, opp: this.opp, govStyle: s.styles[s.gov], oppStyle: s.styles[other(s.gov)],
      term: s.term, terms: POL.terms, served: s.terms, next: mode === "scenario" ? null : s.next, monthsToElection: this.monthsToElection(facts.date || s.start, mode), groups, hist: s.hist, ledger: s.ledger.slice(-8).reverse(),
      elections: s.elections, ended: s.ended, platform: s.platform, facts, lowRun: s.lowRun, mode, termStart: s.elections.length ? s.elections[s.elections.length - 1].date : s.start, lastTpp: s.lastTpp };
  }

  // ---------------------------------------------------------------- decisions
  _note(game, text, pts) {
    const L = this.s.ledger, last = L[L.length - 1], date = game.snap.date;
    if (last && last.date === date && last.text === text) last.pts = +(last.pts + pts).toFixed(1);   // two droughts answered in one month are one line
    else if (Math.abs(pts) >= 0.15) L.push({ date, text, pts: +pts.toFixed(1) });
    if (L.length > 40) L.splice(0, L.length - 40);
  }
  /**
   * The Budget's settings moved (the player's decision, or the autopilot Treasurer's). from, to: { leverKey: value }.
   * Returns the reaction (fiscalReaction) after applying it to the groups' glow.
   */
  fiscalMove(game, from, to, who = "player") {
    const facts = factsOf(game.history), r = fiscalReaction(from, to, facts, this.monthsToElection(game.snap.date, game.goalInfo.mode));
    for (const g of GROUPS) this.s.glow[g.id] = clamp(this.s.glow[g.id] + r.groups[g.id].pts, -14, 14);
    if (r.push >= 1) { (this.s.giveaways = this.s.giveaways || []).push({ date: game.snap.date, push: +r.push.toFixed(1), toGo: this.monthsToElection(game.snap.date, game.goalInfo.mode) }); if (this.s.giveaways.length > 12) this.s.giveaways.shift(); }
    if (Math.abs(r.pts) >= 0.15) this._note(game, r.push > 0.2 ? "A Budget that hands money out" : r.push < -0.2 ? "A Budget that takes money back" : "Changes to the Budget", r.pts);
    r.who = who;
    return r;
  }
  /** Response cards played since last month are weighed once each. */
  _responses(game) {
    const s = this.s;
    for (const rec of game.shocks.active) for (const [seat, cardId] of Object.entries(rec.resp || {})) {
      const id = rec.key + ":" + seat; if (s.counted[id]) continue;
      s.counted[id] = 1;
      const r = responseReaction(seat, cardId, rec); if (!r.pts) continue;
      s.capital = clamp(s.capital + r.pts, -12, 12);
      if (r.state && s.leans[rec.state] != null) s.leans[rec.state] = clamp(s.leans[rec.state] + r.state, -5, 5);
      this._note(game, r.pts > 0 ? `Help after ${theTitle(rec.title)}` : `The answer to ${theTitle(rec.title)}`, r.pts);
    }
    const live = new Set(game.shocks.active.map((r) => r.key));
    for (const id of Object.keys(s.counted)) if (!live.has(id.split(":")[0])) delete s.counted[id];
  }

  // ---------------------------------------------------------------- the month
  /** Called once a month, after the economy has moved. Returns news items for the log. */
  month(game) {
    const s = this.s, facts = factsOf(game.history), date = game.snap.date, m = game.snap.month, mode = game.goalInfo.mode, news = [];
    const say = (item) => news.push({ kind: "politics", source: "Politics", icon: "🗳", ...item });
    // moods drift toward what the economy is doing now; glow and capital fade
    if (!s.mood) s.mood = Object.fromEntries(GROUPS.map((g) => [g.id, groupTarget(g, facts).score]));
    for (const g of GROUPS) { s.mood[g.id] += POL.memory * (groupTarget(g, facts).score - s.mood[g.id]); s.glow[g.id] *= 1 - POL.decay; }
    s.capital *= 1 - POL.decay;
    this._responses(game);
    // state leans: a state doing worse than the country on jobs leans against the government
    const st = game.snap.states || {};
    for (const x of STATES) { const row = st[x.id]; if (!row || !Number.isFinite(row.unemployment)) continue; s.leans[x.id] += 0.1 * (clamp(-1.5 * (row.unemployment - facts.u), -4, 4) - s.leans[x.id]); }
    s.approval = clamp(GROUPS.reduce((a, g) => a + g.weight * (s.mood[g.id] + s.glow[g.id]), 0) + s.capital - POL.fatigue * s.terms, 5, 95);
    s.tpp = voteFromApproval(s.approval);
    s.hist.push([date, +s.approval.toFixed(1), +s.tpp.toFixed(1)]);
    if (s.hist.length > 240) s.hist.shift();

    const toGo = this.monthsToElection(date, mode), opp = this.opp, playerT = game.snap.seats.treasurer === "player", playerR = game.snap.seats.rba === "player";
    // --- the poll, a few times a year, when it has moved
    if (m - (s.said.poll ?? -99) >= 3 && (Math.abs(s.tpp - (s.said.pollTpp ?? 50)) >= 1 || m - (s.said.poll ?? -99) >= 6) && toGo !== 0) {
      const lead = s.tpp >= 50, a = Math.round(Math.max(s.tpp, 100 - s.tpp)), seats = this.projection();
      say({ headline: `Poll: ${a === 50 ? "the two sides are level at 50 to 50" : `${lead ? "government" : "Opposition"} ahead ${a} to ${100 - a}`}${toGo != null && toGo <= 12 ? `, ${plural(toGo, "month")} from the election` : ""}`,
        why: `On these numbers the government would win about ${seats.gov} of ${POL.seats} seats (${POL.majority} is a majority). ${this.moodLine(facts)}`, major: false });
      s.said.poll = m; s.said.pollTpp = s.tpp;
    }
    // --- the Opposition, when it has something to say
    if (m - (s.said.opp ?? -99) >= 5 && toGo !== 0) {
      const hits = ATTACKS.filter((a) => a.test(facts) && m - (s.said[a.id] ?? -99) >= 14).sort((a, b) => b.score(facts) - a.score(facts));
      const a = hits[0] || (m - (s.said.quiet ?? -99) >= 30 && monthCheck({ cpi: facts.cpi, unemployment: facts.u, debtGDP: facts.debt }).good && s.tpp > 51.5 ? { id: "quiet", ...QUIET_LINE } : null);
      if (a) { say({ source: "Opposition", icon: "📣", headline: a.line(facts, opp), why: a.why }); s.said.opp = m; s.said[a.id] = m; }
    }
    // --- three months out, the Opposition names what it would do
    if (toGo === 3 && !s.platform) {
      const style = s.styles[opp.id], weak = ATTACKS.filter((a) => a.test(facts)).sort((a, b) => b.score(facts) - a.score(facts))[0];
      s.platform = { party: opp.id, style, theme: weak ? weak.id : "steady" };
      say({ source: "Opposition", icon: "📣", major: true, headline: `${opp.name} launches its campaign: ${STYLE_WORDS[style]}`,
        why: `If ${opp.short} wins, it takes over the Treasury${playerT ? "" : " (the autopilot Treasurer will follow its instincts)"}. ${weak ? `Its campaign is built on ${TERMS[weak.id === "debt" ? "books" : weak.id === "mortgage" ? "mortgage" : weak.id === "wages" ? "wages" : weak.id]?.label || "the economy"}, the government's weakest point.` : "It has no obvious weak point to aim at."}` });
    }
    // --- election day
    if (toGo === 0) news.push(...this._election(game, facts));
    else if (mode === "campaign" && !s.ended) news.push(...this._midTerm(game, facts, { playerT, playerR }));
    return news;
  }
  /** One sentence on which voters are happiest and unhappiest, and why. */
  moodLine(facts) {
    const s = this.s, rows = GROUPS.map((g) => ({ g, mood: (s.mood ? s.mood[g.id] : POL.base) + s.glow[g.id], t: groupTarget(g, facts) })).sort((a, b) => a.mood - b.mood);
    const low = rows[0], high = rows[rows.length - 1];
    const lo = low.t.gripe && low.mood < 50 ? `Unhappiest voters: ${low.g.noun} (${low.t.gripe}).` : "", hi = high.t.cheer && high.mood > 52 ? `Happiest: ${high.g.noun} (${high.t.cheer}).` : "";
    return [lo, hi].filter(Boolean).join(" ");
  }

  _election(game, facts) {
    const s = this.s, date = game.snap.date, mode = game.goalInfo.mode, seatsNow = game.snap.seats, news = [];
    // the campaign's last weeks move the vote a little either way, so the polls are a guide and not a promise
    const swingLate = (u(this.seed, "pol.campaign", s.term) + u(this.seed, "pol.campaign2", s.term) - 1) * POL.campaign;
    const tpp = clamp(s.tpp + swingLate, 30, 70), seats = seatsFrom(tpp, s.leans), result = verdictOf(seats);
    const from = s.elections.length ? s.elections[s.elections.length - 1].date : s.start;
    const rows = game.history.filter((r) => r.date > from && r.date <= date), good = rows.filter((r) => monthCheck(r).good).length;
    const moods = GROUPS.map((g) => ({ id: g.id, label: g.label, mood: clamp(s.mood[g.id] + s.glow[g.id], 0, 100), ...groupTarget(g, facts) })).map(({ id, label, mood, cheer, gripe }) => ({ id, label, noun: GROUP[id].noun, mood: +mood.toFixed(1), cheer, gripe }));
    const rec = { date, term: s.term, party: s.gov, tpp: +tpp.toFixed(1), poll: +s.tpp.toFixed(1), swing: +(tpp - s.lastTpp).toFixed(1), seats, result, good, months: rows.length, groups: moods, approval: +s.approval.toFixed(1),
      facts: { cpi: facts.cpi, u: facts.u, debt: facts.debt, growth: facts.growth, mort: facts.mort }, platform: s.platform, by: { treasurer: seatsNow.treasurer, rba: seatsNow.rba } };
    const govName = this.gov.name, oppName = this.opp.name, final = mode === "campaign" && s.term >= POL.terms;
    news.push({ kind: "politics", source: "Election", icon: "🗳", major: true, election: true,
      headline: result === "out" ? `The ${oppName} wins the election: the government is voted out` : result === "minority" ? `Hung parliament: ${govName} clings on with ${seats.gov} seats` : result === "landslide" ? `${govName} returned in a landslide, ${seats.gov} seats to ${seats.opp}` : `${govName} returned with ${seats.gov} seats`,
      why: `Two-party vote ${tpp.toFixed(1)} to ${(100 - tpp).toFixed(1)}. ${this.moodLine(facts)}` });
    if (result === "out") {
      // a new government: the blame resets, the mood of the economy does not
      s.gov = other(s.gov); s.terms = 0; s.lastTpp = 100 - tpp;
      for (const g of GROUPS) { s.mood[g.id] = 0.5 * s.mood[g.id] + 0.5 * 56; s.glow[g.id] = 0; }
      s.capital = 3;
      for (const k of Object.keys(s.leans)) s.leans[k] = -s.leans[k] * 0.5;
      if (seatsNow.treasurer !== "player") { try { game.eco.setTreasurerStyle(s.styles[s.gov]); game._refresh(); } catch (e) { /* an economy without styles */ } }
      rec.newStyle = s.styles[s.gov];
    } else { s.terms += 1; s.lastTpp = tpp; s.capital = clamp(s.capital + 2, -12, 12); }
    s.elections.push(rec);
    s.term += 1; s.next = addMonths(date, POL.termMonths); s.platform = null; s.lowRun = 0;
    s.approval = clamp(GROUPS.reduce((a, g) => a + g.weight * (s.mood[g.id] + s.glow[g.id]), 0) + s.capital - POL.fatigue * s.terms, 5, 95);
    s.tpp = voteFromApproval(s.approval);
    s.night = { date, seen: false };
    // what the result means for whoever is at the desk (campaign only; a sandbox or an unattended game just carries on)
    if (mode === "campaign" && !s.ended) {
      const T = seatsNow.treasurer === "player", R = seatsNow.rba === "player";
      const review = R ? this.governorReview(game) : null;
      if (T && result === "out") s.ended = { kind: "votedOut", seat: "treasurer", date, title: rec.term === 1 ? "A one-term government" : `Voted out after ${plural(rec.term, "term")}`, text: `The voters have chosen the ${PARTIES[s.gov].name}. ${PARTIES[s.gov].treasurer} is the new Treasurer, and you move to the Opposition benches.` };
      else if (R && review && !review.ok) s.ended = { kind: "notReappointed", seat: "rba", date, title: "Not reappointed", text: `${result === "out" ? "The new" : "The returned"} government has reviewed the Reserve Bank. Inflation was inside 1 to 4% in only ${review.inside} of the last ${review.months} months, and the Treasurer has chosen a new Governor.` };
      else if (final && (T || R)) s.ended = { kind: "finale", seat: T ? "treasurer" : "rba", date, title: result === "out" ? "The long government ends" : "Three elections, three wins", text: result === "out" ? "Nine years and more at the desk. The campaign ends here, with the voters' last word." : "Few governments last this long. The campaign ends here, at the top." };
    }
    if (final && mode === "campaign" && !s.ended) s.finale = date;   // nobody at the desk: the campaign's clock still stops being a goal
    return news;
  }
  /** The Governor's record over the last 18 months, as a new government sees it. */
  governorReview(game) {
    const rows = game.history.slice(-18), inside = rows.filter((r) => r.cpi >= 1 && r.cpi <= 4).length;
    return { months: rows.length, inside, ok: rows.length < 12 || inside / rows.length >= POL.reviewShare };
  }
  _midTerm(game, facts, { playerT, playerR }) {
    const s = this.s, date = game.snap.date, news = [], played = monthsBetween(s.start, date);
    const pm = this.gov.leader;
    if (playerT && played > 6) {
      s.lowRun = s.approval < POL.sackBelow ? s.lowRun + 1 : Math.max(0, s.lowRun - 1);
      if (s.lowRun === POL.sackWarn) news.push({ kind: "politics", source: "Canberra", icon: "⚠", major: true, tone: "bad", headline: "Backbench revolt brewing: government MPs fear for their seats", why: `Approval has been under ${POL.sackBelow} for ${plural(POL.sackWarn, "month")}. On these numbers most government MPs would lose their seats, and they blame the Treasurer. ${this.moodLine(facts)} If it lasts another ${plural(POL.sackAt - POL.sackWarn, "month")}, the Prime Minister will act.` });
      if (s.lowRun >= POL.sackAt) s.ended = { kind: "sacked", seat: "treasurer", date, title: "Replaced as Treasurer", text: `After ${plural(POL.sackAt, "month")} of approval below ${POL.sackBelow}, Prime Minister ${pm} has asked for your resignation to save the government. ${this.moodLine(facts)}` };
    }
    if (playerR && played > 6 && !s.ended) {
      const wild = facts.cpi > POL.govHi || facts.cpi < POL.govLo;
      s.wildRun = wild ? s.wildRun + 1 : Math.max(0, s.wildRun - 1);
      if (wild && s.wildRun === POL.govWarn) news.push({ kind: "politics", source: "Canberra", icon: "⚠", major: true, tone: "bad", headline: `Treasurer "watching the Reserve Bank closely" as inflation hits ${facts.cpi.toFixed(1)}%`, why: `The Bank's agreement with the government is to keep inflation between 2 and 3% on average. It has been far outside for ${plural(POL.govWarn, "month")}. The Bank is independent, but a Governor who loses the government's confidence and the public's rarely lasts.` });
      if (s.wildRun >= POL.govAt) s.ended = { kind: "resigned", seat: "rba", date, title: "The Governor resigns", text: `Inflation has been ${facts.cpi > POL.govHi ? `above ${POL.govHi}%` : "far below zero"} for ${plural(POL.govAt, "month")}. With confidence in the Reserve Bank gone, you have resigned so a new Governor can restore it.` };
    }
    if (s.ended) news.push({ kind: "politics", source: "Canberra", icon: "🏛", major: true, tone: "bad", headline: s.ended.kind === "sacked" ? "Prime Minister replaces the Treasurer" : "Reserve Bank Governor resigns", why: s.ended.text });
    return news;
  }

  /** The player carries on after an ending: a sandbox from here, with elections still held. */
  playOn() { if (this.s.ended) this.s.ended.ack = true; }
  /** Election night has been shown. */
  seenNight() { if (this.s.night) this.s.night.seen = true; }
}

// ------------------------------------------------------------------ the campaign goal
/**
 * The campaign's goal with politics in it. base: goalState(history, { mode: "campaign" }) from hub/goal.js (its count
 * of good months and its three target chips are kept). v: Politics.view(game). Same shape as goalState.
 */
export function campaignGoal(base, v) {
  if (base.mode !== "campaign" || !v) return base;
  const last = v.elections[v.elections.length - 1], toGo = v.monthsToElection, ended = v.ended, lead = v.tpp >= 50;
  const a = v.tpp.toFixed(1), b = v.oppTpp.toFixed(1), when = v.next ? dateWords(v.next) : "";
  const proj = v.verdict === "out" ? "would be voted out" : v.verdict === "minority" ? "would hang on in a hung parliament" : v.verdict === "landslide" ? "heading for a landslide" : "would be returned";
  const out = { ...base, need: GOAL.need, politics: true, tpp: v.tpp, seats: v.seats.gov, term: null, after: null };
  out.over = !!ended; out.result = last ? (last.result === "out" ? "out" : last.result === "landslide" ? "landslide" : "returned") : null;
  out.kicker = v.term <= v.terms ? `Campaign goal · term ${v.term} of ${v.terms}` : `Term ${v.term}`;
  out.title = `Win the ${when} election`;
  out.total = v.next ? monthsBetween(v.termStart, v.next) : base.total;
  out.why = `Elections are won on how voters feel, and they feel the last year most. Good months (inflation inside ${GOAL.band[0]} to ${GOAL.band[1]}%, unemployment at ${GOAL.maxUnemployment}% or lower, debt at or under ${GOAL.maxDebt}% of GDP) lift every group of voters; about ${GOAL.need} in a term usually wins. Budgets and how you answer disasters move the polls too, for a while. ${POL.majority} of ${POL.seats} seats is a majority. Win ${plural(v.terms, "election")} to finish the campaign.`;
  out.value = clamp((v.tpp - 44) / 6, 0, 1);
  out.status = v.verdict === "majority" || v.verdict === "landslide" ? "won" : lead ? "ok" : v.tpp >= 48.5 ? "warn" : "bad";
  out.label = `Poll ${a} to ${b} · ${proj}` + (toGo != null ? ` · ${toGo === 0 ? "election this month" : plural(toGo, "month") + " to go"}` : "");
  out.monthsLeft = toGo ?? 0;
  const month = base.nowGood ? "This month is a good month." : (base.note || "").replace(/ Time is getting short\.$/, "").replace(/^There are not enough months.*$/, "") || "";
  out.note = [`About ${v.seats.gov} of ${POL.seats} seats on today's polls.`, month.startsWith("This month") || month.startsWith("Not a good month") ? month : base.nowGood ? "This month is a good month." : ""].filter(Boolean).join(" ");
  if (ended && !ended.ack) { out.status = ended.kind === "finale" && out.result !== "out" ? "won" : "lost"; out.title = ended.title; out.label = ended.kind === "finale" ? `Campaign complete · ${plural(v.elections.filter((e) => e.result !== "out").length, "election")} won` : ended.title; out.note = ended.text; }
  return out;
}

/**
 * The Opposition's reply to a Budget, and the headline the papers run. reaction: fiscalReaction(...) or null for
 * a Budget that changed nothing. Returns { head, reply, who, tone }.
 */
export function budgetReply(reaction, facts, opp, monthsToElection = null) {
  const who = `${opp.treasurer}, for the Opposition`;
  if (!reaction || Math.abs(reaction.push) < 0.15) {
    const fine = monthCheck({ cpi: facts.cpi, unemployment: facts.u, debtGDP: facts.debt }).good;
    return { head: "A steady-as-she-goes Budget", tone: "flat", who, reply: fine ? "\u201cA Budget with nothing in it. Luckily for the Treasurer, the economy is doing the work.\u201d" : facts.cpi > 3 ? "\u201cFamilies are being squeezed by rising prices and this Budget does nothing for them.\u201d" : facts.u > GOAL.maxUnemployment ? "\u201cPeople are losing their jobs and the Treasurer has chosen to do nothing.\u201d" : "\u201cA Budget with no ideas from a government with no plan.\u201d" };
  }
  const size = Math.abs(reaction.push) >= 2 ? "big" : Math.abs(reaction.push) >= 0.8 ? "solid" : "modest";
  if (reaction.push > 0) return { head: size === "big" ? "A big-spending Budget" : size === "solid" ? "A generous Budget" : "A Budget with a little for everyone", tone: "give", who,
    reply: facts.cpi > 3.2 ? "\u201cPouring money into an economy with inflation this high is like fighting a fire with petrol. The Reserve Bank will have to clean it up with higher rates.\u201d" : facts.debt > GOAL.maxDebt - 5 ? "\u201cEvery dollar of this is borrowed. It is a credit-card Budget, and the bill goes to our children.\u201d" : monthsToElection != null && monthsToElection <= 13 ? "\u201cWe will not stand in the way of help for families. We only ask why it took an election on the horizon to deliver it.\u201d" : "\u201cWe will not stand in the way of help for families. But money handed out today has to come from somewhere tomorrow.\u201d" };
  return { head: size === "big" ? "A horror Budget" : size === "solid" ? "A tough Budget" : "A Budget that trims", tone: "take", who,
    reply: facts.u > 5.2 ? "\u201cCutting while people are losing their jobs will cost more jobs. This is the wrong medicine at the wrong time.\u201d" : facts.debt > GOAL.maxDebt || facts.budget < -3 ? "\u201cThe repair is needed. It is being paid for by the people who can least afford it.\u201d" : "\u201cThese are cuts by choice, not by need. Families will remember them.\u201d" };
}

/*
 * Calibration (tools/politics-check.mjs, 16 games of 10 years each, balance pass 3, POL as above, 25 Dec 2026).
 * "Won" counts majorities and hung parliaments the government survives.
 *
 *   play style                                   1st election   then                            how it ends
 *   Observe, both seats on autopilot             12 of 16       12, 13 of 16                    never (nobody to sack)
 *   Both seats, staff advice, no Budget changes  12 of 16       9 of 12, 6 of 9                 6 finish three terms, 10 voted out
 *   Governor following staff advice              13 of 16       12, 12                          all 16 reach the finale
 *   Governor who never moves the rate             7 of 16       9 of 15, 6 of 14                3 not reappointed
 *   Governor with a beginner's rule              11 of 16       8 of 15, 6 of 15                3 not reappointed
 *   Treasurer who does nothing, or refuses
 *     all disaster help                           6 of 16       1 of 6                          all voted out
 *   Both seats held and left alone                1 of 15       -                               15 voted out, 1 replaced
 *   Sensible + maximum giveaway on election eve  13 of 16       1 of 3                          11 replaced in term 2, 5 voted out
 *   Sensible + big giveaway a year out           11 of 16       4 of 9                          mostly voted out
 *   Payments up 1% of GDP every Budget            5 of 16       2 of 5                          all voted out
 *   Deep cuts, held                               5 of 16       4 of 5                          14 voted out, 2 finish
 *   Maximum spending, tax cuts, 0.1% rate        -              -                               Governor resigns, Sep-Oct 2028
 *   Maximum cuts, tax rises, 10% rate            -              -                               Treasurer replaced, Jan 2028
 *
 * What to keep true when changing anything: careful play wins about three elections in four; an election-eve
 * giveaway can win one election and must cost the next; doing nothing loses more often than it wins; the two
 * reckless styles end inside two years.
 */
