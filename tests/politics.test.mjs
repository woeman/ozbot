// Politics: voters, votes and seats, Budget reactions, elections, the ways a career ends, and the report card.
import test from "node:test";
import assert from "node:assert/strict";
import { HubGame } from "../hub/game.js";
import { POL, GROUPS, STATES, PARTIES, Politics, factsOf, groupTarget, fiscalReaction, responseReaction, seatsFrom, verdictOf, voteFromApproval, firstElection, campaignGoal, budgetReply } from "../hub/politics.js";
import { reportCard, reportText, subjectsOf, gradeOf, lessonsOf } from "../hub/report.js";
import { goalState } from "../hub/goal.js";

const GOOD = { cpi: 2.5, u: 4.8, wage: 3.6, growth: 2.6, mort: 5.6, mort12: -0.3, dep: 3.1, house: 4, aud: 66, debt: 34, budget: -0.5 };
const row = (date, o = {}) => ({ date, cpi: 2.5, unemployment: 4.8, wageGrowth: 3.6, gdpGrowth: 2.6, mortgageRate: 5.6, cash: 3.7, dwellingPrices: 100, aud: 0.66, debtGDP: 34, budgetGDP: -0.5, ...o });
const ym = (i) => `${2027 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, "0")}`;

/** Play months with the staff's advice at every decision. */
function play(g, n, budget = (g) => g.passBudget()) {
  for (let i = 0; i < n; i++) {
    for (let guard = 0; guard < 12; guard++) {
      const r = g.step(); if (!r.blocked) break;
      const b = r.blocked;
      if (b.shock) { for (const d of g.decisions(b.seat)) g.respond(d.key, b.seat, d.advice); } else if (b.seat === "rba") g.decideRate(g.rbaAdvice().rate); else budget(g);
    }
  }
}

test("the voter groups add up, and each feels its own part of the economy", () => {
  assert.ok(Math.abs(GROUPS.reduce((a, g) => a + g.weight, 0) - 1) < 1e-9);
  const by = (facts) => Object.fromEntries(GROUPS.map((g) => [g.id, groupTarget(g, facts).score]));
  const base = by(GOOD), dearMoney = by({ ...GOOD, mort: 8, mort12: 1.5, dep: 5.5 }), inflation = by({ ...GOOD, cpi: 6 }), jobless = by({ ...GOOD, u: 7.5 });
  assert.ok(dearMoney.mortgage < base.mortgage - 8, "a rate rise hurts the mortgage belt");
  assert.ok(dearMoney.retirees > base.retirees, "and helps people living on savings");
  assert.ok(base.retirees - inflation.retirees > base.business - inflation.business, "inflation hurts retirees most");
  assert.ok(base.workers - jobless.workers > base.retirees - jobless.retirees, "unemployment hurts wage earners most");
  const t = groupTarget(GROUPS.find((g) => g.id === "workers"), { ...GOOD, house: 12 });
  assert.equal(t.gripe, "home prices are climbing out of reach", "renters dislike what owners like");
});

test("votes turn into seats: 150 in all, about three a point, and the states add up", () => {
  assert.equal(STATES.reduce((a, s) => a + s.seats, 0), POL.seats);
  assert.equal(STATES.reduce((a, s) => a + s.cross, 0), POL.crossbench);
  for (const tpp of [44, 48, 50, 51.3, 53, 57]) {
    const s = seatsFrom(tpp);
    assert.equal(s.gov + s.opp + s.cross, POL.seats);
    assert.equal(s.states.reduce((a, x) => a + x.gov, 0), s.gov);
  }
  assert.equal(seatsFrom(50).gov, seatsFrom(50).opp);
  const perPoint = (seatsFrom(53).gov - seatsFrom(47).gov) / 6;
  assert.ok(perPoint > 2.5 && perPoint < 4, `seats per point ${perPoint}`);
  assert.equal(verdictOf(seatsFrom(50)), "minority"); assert.equal(verdictOf(seatsFrom(49)), "out");
  assert.equal(verdictOf(seatsFrom(52)), "majority"); assert.equal(verdictOf(seatsFrom(56)), "landslide");
  assert.ok(seatsFrom(50, { QLD: 4 }).states.find((x) => x.id === "QLD").gov > seatsFrom(50).states.find((x) => x.id === "QLD").gov);
  assert.equal(voteFromApproval(50), 50);
  assert.equal(firstElection("2027-01"), "2030-05"); assert.equal(firstElection("2008-10"), "2012-05");
});

test("a Budget that gives is liked, one that takes is resented more, and timing matters", () => {
  const base = { transfersAdj: 0, purchasesAdj: 0, companyTax: 0.3, gst: 0.1 };
  const give = fiscalReaction(base, { ...base, transfersAdj: 0.01 }, GOOD), take = fiscalReaction(base, { ...base, transfersAdj: -0.01 }, GOOD);
  assert.ok(give.pts > 1 && take.pts < -1);
  assert.ok(-take.pts > give.pts * 1.3, "losses loom larger than gains");
  assert.ok(give.groups.retirees.pts > give.groups.business.pts);
  assert.equal(fiscalReaction(base, base, GOOD).pts, 0);
  const gst = fiscalReaction(base, { ...base, gst: 0.125 }, GOOD);
  assert.ok(gst.pts < -4, "a GST rise is unpopular with everyone");
  const tax = fiscalReaction(base, { ...base, companyTax: 0.25 }, GOOD);
  assert.ok(tax.groups.business.pts > 2 && Math.abs(tax.groups.retirees.pts) < 0.5);
  // the same giveaway is worth less when inflation is high, and less again on the eve of an election
  const hot = fiscalReaction(base, { ...base, transfersAdj: 0.01 }, { ...GOOD, cpi: 5 }), eve = fiscalReaction(base, { ...base, transfersAdj: 0.01 }, GOOD, 1);
  assert.ok(hot.pts < give.pts * 0.7 && hot.notes.length === 1);
  assert.ok(eve.pts < give.pts * 0.6 && /election-eve/.test(eve.notes[0]));
  // the biggest giveaway the levers allow buys only so much
  const max = fiscalReaction(base, { transfersAdj: 0.03, purchasesAdj: 0.04, companyTax: 0.2, gst: 0.05 }, GOOD);
  assert.ok(max.pts < 7.5, `diminishing returns: ${max.pts}`);
  // repair when the books need it earns some credit
  const repair = fiscalReaction(base, { ...base, purchasesAdj: -0.01 }, { ...GOOD, debt: 60 }), cut = fiscalReaction(base, { ...base, purchasesAdj: -0.01 }, GOOD);
  assert.ok(repair.pts > cut.pts);
});

test("the Opposition's Budget reply fits the Budget and the economy", () => {
  const opp = PARTIES.jacaranda, r = (push) => ({ push, pts: push, groups: {}, notes: [] });
  assert.equal(budgetReply(null, GOOD, opp).head, "A steady-as-she-goes Budget");
  assert.match(budgetReply(r(2.5), { ...GOOD, cpi: 4.5 }, opp).reply, /petrol/);
  assert.match(budgetReply(r(1), GOOD, opp, 6).reply, /election on the horizon/);
  assert.doesNotMatch(budgetReply(r(1), GOOD, opp, 30).reply, /election on the horizon/);
  assert.equal(budgetReply(r(-2.5), GOOD, opp).head, "A horror Budget");
  assert.match(budgetReply(r(-1), { ...GOOD, u: 6.5 }, opp).reply, /wrong medicine/);
});

test("refusing help after a disaster costs approval; an economic shock is judged by the economy", () => {
  const fire = { id: "bushfire", tier: "major", tone: "bad", state: "NSW" };
  assert.ok(responseReaction("treasurer", "none", fire).pts < 0);
  assert.ok(responseReaction("treasurer", "payments", fire).pts > 0);
  assert.ok(responseReaction("treasurer", "payments", fire).state > 0);
  assert.equal(responseReaction("treasurer", "none", { ...fire, tier: "minor" }).pts, 0);
  assert.equal(responseReaction("treasurer", "none", { id: "gfc", tier: "severe", tone: "bad", state: "national" }).pts, 0);
  assert.equal(responseReaction("treasurer", "bailout", { id: "bankCollapse", tier: "major", tone: "bad", state: "national" }).pts, -2);
});

test("a game carries its politics: polls every month, an election in May 2030, and a save that round-trips", () => {
  const g = new HubGame({ seed: 7, events: false });
  assert.equal(g.politics.s.next, "2030-05"); assert.equal(g.poll().term, 1);
  for (let i = 0; i < 12; i++) g.step();
  const v = g.poll();
  assert.equal(v.hist.length, 12); assert.equal(v.groups.length, 5);
  assert.ok(v.tpp > 44 && v.tpp < 56); assert.equal(v.seats.gov + v.seats.opp + v.seats.cross, 150);
  assert.equal(v.monthsToElection, 28);
  const goal = g.goal();
  assert.equal(goal.politics, true); assert.match(goal.title, /Win the May 2030 election/); assert.match(goal.label, /^Poll \d+\.\d to \d+\.\d · .* · 28 months to go$/);
  assert.equal(goal.targets.length, 3); assert.equal(goal.over, false);
  const again = HubGame.load(JSON.parse(JSON.stringify(g.serialize())));
  assert.deepEqual(again.poll().tpp, v.tpp); assert.deepEqual(again.politics.s, g.politics.s);
  for (let i = 0; i < 28; i++) { g.step(); again.step(); }
  assert.equal(g.snap.date, "2030-05");
  const e = g.politics.s.elections[0];
  assert.equal(e.date, "2030-05"); assert.equal(e.term, 1); assert.ok(["landslide", "majority", "minority", "out"].includes(e.result));
  assert.equal(e.seats.gov + e.seats.opp + e.seats.cross, 150); assert.equal(e.groups.length, 5);
  assert.deepEqual(again.politics.s.elections[0], e, "a loaded game replays the same election");
  assert.equal(g.politics.s.next, "2033-05"); assert.equal(g.politics.s.night.seen, false);
  assert.ok(g.news(0).some((n) => n.election && n.major));
  assert.equal(g.politics.ended, null, "nobody at the desk: no ending");
  assert.match(g.goal().title, /Win the May 2033 election/);
});

test("a save from before politics picks up at the next election still ahead", () => {
  const g = new HubGame({ seed: 7, events: false });
  for (let i = 0; i < 50; i++) g.step();
  const old = g.serialize(); delete old.politics;
  const again = HubGame.load(old);
  assert.equal(again.politics.s.next, "2033-05"); assert.equal(again.poll().term, 2);
});

test("the party that wins governs: a change of government swaps the parties and the autopilot Treasurer's style", () => {
  const g = new HubGame({ seed: 7, events: false, treasurerStyle: "cautious" });
  for (let i = 0; i < 39; i++) g.step();
  g.politics.s.mood = Object.fromEntries(GROUPS.map((x) => [x.id, 30]));   // voters are furious
  g.step();
  const e = g.politics.s.elections[0];
  assert.equal(e.result, "out"); assert.equal(g.politics.gov.id, "jacaranda"); assert.equal(g.politics.opp.id, "wattle");
  assert.equal(g.snap.seats.treasurerStyle, "bigSpender"); assert.equal(g.politics.s.terms, 0);
  assert.ok(g.politics.s.approval > 40, "a new government gets a clean slate");
});

test("endings: voted out, sacked, a Governor who loses control, and three wins", () => {
  // voted out
  let g = new HubGame({ seed: 7, events: false, seats: { treasurer: "player" } });
  play(g, 39); g.politics.s.mood = Object.fromEntries(GROUPS.map((x) => [x.id, 30])); play(g, 1);
  assert.equal(g.politics.ended.kind, "votedOut"); assert.equal(g.politics.ended.seat, "treasurer"); assert.equal(g.goal().over, true); assert.equal(g.goal().status, "lost");
  assert.equal(reportCard(g).final, true); assert.equal(reportCard(g).title, "A one-term government");
  // a Governor is not voted out with the government
  g = new HubGame({ seed: 7, events: false, seats: { rba: "player" } });
  play(g, 39); g.politics.s.mood = Object.fromEntries(GROUPS.map((x) => [x.id, 30])); play(g, 1);
  assert.equal(g.politics.s.elections[0].result, "out"); assert.equal(g.politics.ended, null);
  // sacked: months of approval under the floor, with a warning first
  g = new HubGame({ seed: 7, events: false, seats: { treasurer: "player" } });
  play(g, 8);
  const sink = () => { g.politics.s.mood = Object.fromEntries(GROUPS.map((x) => [x.id, 12])); };
  for (let i = 0; i < POL.sackWarn; i++) { sink(); play(g, 1); }
  assert.ok(g.news(0).some((n) => /Backbench revolt/.test(n.headline))); assert.equal(g.politics.ended, null);
  for (let i = 0; i < POL.sackAt - POL.sackWarn; i++) { sink(); play(g, 1); }
  assert.equal(g.politics.ended.kind, "sacked");
  // the sandbox never ends
  g = new HubGame({ seed: 7, events: false, seats: { treasurer: "player" }, mode: "sandbox" });
  play(g, 8); for (let i = 0; i < 8; i++) { g.politics.s.mood = Object.fromEntries(GROUPS.map((x) => [x.id, 12])); play(g, 1); }
  assert.equal(g.politics.ended, null);
  // a Governor who lets inflation run
  g = new HubGame({ seed: 7, events: false, seats: { rba: "player" } });
  play(g, 8);
  const P = g.politics; let news = [];
  for (let i = 0; i < POL.govAt; i++) news.push(...P._midTerm(g, { ...factsOf(g.history), cpi: 9 }, { playerT: false, playerR: true }));
  assert.equal(P.ended.kind, "resigned"); assert.ok(news.some((n) => /watching the Reserve Bank/.test(n.headline)));
  // three wins finish the campaign
  g = new HubGame({ seed: 7, events: false, seats: { treasurer: "player" } });
  const happy = () => { g.politics.s.mood = Object.fromEntries(GROUPS.map((x) => [x.id, 70])); };
  play(g, 39); happy(); play(g, 1); assert.equal(g.politics.ended, null);
  play(g, 35); happy(); play(g, 1); assert.equal(g.politics.ended, null); assert.equal(g.poll().term, 3);
  play(g, 35); happy(); play(g, 1);
  assert.equal(g.politics.ended.kind, "finale"); assert.equal(g.politics.ended.title, "Three elections, three wins");
  assert.equal(g.goal().status, "won");
  g.politics.playOn(); assert.equal(g.politics.ended.ack, true);
});

test("Budget night: a player's Budget is judged on the night, once", () => {
  const g = new HubGame({ seed: 7, events: false, seats: { treasurer: "player" } });
  play(g, 3);
  assert.equal(g.gate().seat, "treasurer"); assert.equal(g.budgetNight(), null);
  const before = g.politics.s.glow.retirees;
  g.decideFiscal({ transfersAdj: 0.01 }, "budget");
  const b = g.budgetNight();
  assert.equal(b.date, "2027-05"); assert.equal(b.seen, false); assert.equal(b.lines.length, 1); assert.ok(b.reaction.pts > 1);
  assert.ok(g.politics.s.glow.retirees > before + 2);
  const glow = g.politics.s.glow.retirees;
  play(g, 3);   // the measures start on 1 July: no second reaction
  assert.ok(g.politics.s.glow.retirees < glow);
  assert.ok(g.poll().ledger.some((x) => /hands money out/.test(x.text)));
  // a Budget with no changes still has its night
  play(g, 9); assert.equal(g.gate().seat, "treasurer");
  g.passBudget();
  assert.equal(g.budgetNight().date, "2028-05"); assert.equal(g.budgetNight().reaction, null);
});

test("the campaign goal reads from the polls and keeps the three targets", () => {
  const hist = Array.from({ length: 20 }, (_, i) => row(ym(i + 1)));
  const base = goalState(hist, { mode: "campaign", start: "2027-01" });
  const v = { tpp: 52.6, oppTpp: 47.4, seats: seatsFrom(52.6), verdict: "majority", term: 1, terms: 3, next: "2030-05", monthsToElection: 20, elections: [], ended: null, termStart: "2027-01" };
  const g = campaignGoal(base, v);
  assert.equal(g.status, "won"); assert.equal(g.value, 1); assert.equal(g.total, 40); assert.equal(g.monthsLeft, 20);
  assert.match(g.label, /Poll 52\.6 to 47\.4 · would be returned · 20 months to go/); assert.match(g.note, /This month is a good month/);
  assert.equal(campaignGoal(base, { ...v, tpp: 47, oppTpp: 53, seats: seatsFrom(47), verdict: "out" }).status, "bad");
  const sand = goalState(hist, { mode: "sandbox", start: "2027-01" });
  assert.equal(campaignGoal(sand, v), sand, "the sandbox goal is left alone");
});

test("the report card marks a record, weights it by seat and reads as text", () => {
  assert.equal(gradeOf(90), "A"); assert.equal(gradeOf(70), "B"); assert.equal(gradeOf(55), "C"); assert.equal(gradeOf(41), "D"); assert.equal(gradeOf(10), "E");
  const good = Array.from({ length: 40 }, (_, i) => row(ym(i + 1))), bad = Array.from({ length: 40 }, (_, i) => row(ym(i + 1), { cpi: 7, unemployment: 8, gdpGrowth: -1, wageGrowth: 4, debtGDP: 35 + i }));
  const sg = Object.fromEntries(subjectsOf(good).map((s) => [s.key, s])), sb = Object.fromEntries(subjectsOf(bad).map((s) => [s.key, s]));
  assert.equal(sg.prices.grade, "A"); assert.equal(sg.jobs.grade, "A"); assert.equal(sb.prices.grade, "E"); assert.equal(sb.jobs.grade, "E"); assert.equal(sb.budget.grade, "E");
  assert.ok(sb.living.score < 30);
  const g = new HubGame({ seed: 7, events: false, seats: { rba: "player" } });
  play(g, 45);
  const c = reportCard(g);
  assert.equal(c.seat, "rba"); assert.equal(c.who, "Governor of the Reserve Bank"); assert.equal(c.final, false); assert.equal(c.months, 45);
  assert.equal(c.subjects.find((s) => s.key === "budget").mine, false); assert.equal(c.subjects.find((s) => s.key === "prices").mine, true);
  assert.equal(c.record.length, 1); assert.match(c.record[0].when, /May 2030/);
  assert.ok(["A", "B", "C", "D", "E"].includes(c.grade));
  const text = reportText(c);
  assert.match(text, /^OzBot report card: Governor of the Reserve Bank, January 2027 to October 2030 \(45 months\)/);
  assert.match(text, /Prices: [A-E] \(\d+\)\./); assert.match(text, /May 2030 election:/);
  assert.equal(reportCard(new HubGame({ seed: 7, events: false })).grade, "–", "too early to mark");
});

test("the report card shows a scenario's result when one is on, in either shape", () => {
  const g = new HubGame({ seed: 7, events: false });
  for (let i = 0; i < 8; i++) g.step();
  assert.equal(reportCard(g).scenario, null);
  g.scenarioResult = () => ({ id: "gfc", title: "The 2008 crash", over: true, result: "won", grade: "B", score: 74, summary: "Unemployment peaked at 5.9%.", tests: [{ label: "Unemployment", value: "5.9%", target: "under 6.5%", ok: true }], real: "It peaked at 5.9% in 2009.", lesson: "Go early, go hard, go households." });
  let c = reportCard(g);
  assert.equal(c.scenario.status, "won"); assert.equal(c.scenario.headline, "Unemployment peaked at 5.9%."); assert.equal(c.final, true);
  assert.match(reportText(c), /Scenario: The 2008 crash\. Won, grade B\./);
  g.scenarioResult = () => ({ id: "x", title: "X", status: "running", headline: "Half way.", lines: ["One."], score: 60 });
  c = reportCard(g); assert.equal(c.scenario.status, "running"); assert.equal(c.scenario.grade, "C"); assert.equal(c.final, false);
  g.scenarioResult = () => { throw new Error("boom"); };
  assert.equal(reportCard(g).scenario, null);
});

test("a scenario game holds no election and ends no career", () => {
  const g = new HubGame({ seed: 7, events: false, seats: { treasurer: "player" } });
  g.goalInfo.mode = "scenario";
  play(g, 44);
  assert.equal(g.politics.s.elections.length, 0); assert.equal(g.politics.ended, null); assert.equal(g.poll().next, null); assert.equal(g.poll().monthsToElection, null);
  assert.ok(g.poll().hist.length === 44, "the polls still run");
  g.scenarioGoal = () => ({ mode: "scenario", title: "Hold the line", label: "x", value: 0.5, status: "ok", targets: [] });
  assert.equal(g.goal().title, "Hold the line");
});

test("the lessons name what the record shows", () => {
  const rows = Array.from({ length: 40 }, (_, i) => row(ym(i + 1), { cpi: Math.max(2.5, 4 - i * 0.1), unemployment: i < 20 ? 5 + i * 0.05 : 6 - (i - 20) * 0.05 }));
  const L = lessonsOf(rows);
  assert.match(L[0], /Inflation started at 4\.0% and took 10 months to reach the band\..*sacrifice ratio/);
  const give = lessonsOf(rows, null, [{ date: ym(10), push: 2.4, toGo: 1 }]);
  assert.ok(give.some((t) => /put about 2\.4% of GDP into the economy, on the eve of an election/.test(t)));
});
