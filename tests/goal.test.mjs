import test from "node:test";
import assert from "node:assert/strict";
import { GOAL, monthCheck, monthsBetween, goalState, seatGoals, scorecard, targets } from "../hub/goal.js";
import { HubGame } from "../hub/game.js";

const row = (date, cpi, unemployment, debtGDP = 35) => ({ date, cpi, unemployment, debtGDP });
const dateAt = (i) => { const m = 2027 * 12 + i; return `${Math.floor(m / 12)}-${String((m % 12) + 1).padStart(2, "0")}`; };
const series = (n, f) => Array.from({ length: n + 1 }, (_, i) => row(dateAt(i), ...f(i)));

test("a good month needs all three: inflation in the band, unemployment at 5.5% or lower, debt at 45% or lower", () => {
  assert.equal(monthCheck(row("2027-02", 2.5, 4.8)).good, true);
  assert.equal(monthCheck(row("2027-02", 3.04, 5.54)).good, true, "judged as the top bar shows it, to one decimal");
  assert.equal(monthCheck(row("2027-02", 3.1, 4.8)).good, false);
  assert.equal(monthCheck(row("2027-02", 1.9, 4.8)).good, false);
  assert.equal(monthCheck(row("2027-02", 2.5, 5.6)).good, false);
  assert.equal(monthCheck(row("2027-02", 2.5, 4.8, 46)).good, false);
  assert.equal(monthsBetween("2027-01", "2030-05"), 40);
  assert.deepEqual(targets(row("2027-02", 3.9, 4.8)).map((t) => t.ok), [false, true, true]);
});

test("the campaign counts good months up to the election and says where you stand", () => {
  const start = goalState([row("2027-01", 3.9, 4.85)]);
  assert.equal(start.mode, "campaign"); assert.equal(start.good, 0); assert.equal(start.monthsLeft, 40);
  assert.equal(start.status, "warn"); assert.match(start.label, /0 of 18 good months · 40 months to the election/);
  assert.match(start.note, /inflation 3\.9% is above the band/);

  const mid = goalState(series(13, (i) => (i >= 5 ? [2.6, 4.7] : [3.6, 4.7])));
  assert.equal(mid.good, 9); assert.equal(mid.status, "ok"); assert.equal(mid.value, 0.5); assert.equal(mid.streak, 9);

  const met = goalState(series(24, (i) => (i >= 5 ? [2.6, 4.7] : [3.6, 4.7])));
  assert.equal(met.good, 20); assert.equal(met.status, "won"); assert.equal(met.over, false); assert.equal(met.value, 1);

  const late = goalState(series(34, () => [3.6, 4.7]));       // 6 months left, none banked
  assert.equal(late.status, "lost"); assert.match(late.note, /not enough months left/);
  const tight = goalState(series(20, () => [3.6, 4.7]));      // 20 months left for 18
  assert.equal(tight.status, "bad");
});

test("the election is called in May 2030 and months after it do not count", () => {
  const win = goalState(series(46, (i) => (i > 12 ? [2.5, 4.9] : [3.5, 5.2])));
  assert.equal(win.over, true); assert.equal(win.result, "landslide"); assert.equal(win.good, 28);
  const ok = goalState(series(40, (i) => (i > 20 ? [2.5, 4.9] : [3.5, 5.2])));
  assert.equal(ok.result, "returned"); assert.equal(ok.good, 20); assert.equal(ok.status, "won");
  const out = goalState(series(40, (i) => (i > 34 ? [2.5, 4.9] : [3.5, 5.2])));
  assert.equal(out.result, "out"); assert.equal(out.status, "lost"); assert.match(out.label, /Voted out · 6 of 18/);
});

test("a goal can start part-way through a game, and the sandbox scores a run", () => {
  const h = series(12, (i) => (i % 2 ? [2.5, 4.9] : [2.5, 4.9]));
  assert.equal(goalState(h, { start: "2027-07" }).good, 6);
  const s = goalState(series(9, (i) => (i === 4 ? [3.4, 4.9] : [2.5, 4.9])), { mode: "sandbox" });
  assert.equal(s.mode, "sandbox"); assert.equal(s.streak, 5); assert.equal(s.best, 5); assert.equal(s.over, false);
  assert.match(s.label, /Run of 5 good months · best 5/);
  assert.equal(goalState(series(14, () => [2.5, 4.9]), { mode: "sandbox" }).status, "won");
});

test("the scorecard lights and the seat goals read the live game, and the goal survives a save", () => {
  const g = new HubGame({ seed: 5, events: false, mode: "sandbox" });
  const sc = scorecard(g.snap);
  assert.deepEqual(sc.map((x) => x.key), ["cpi", "unemployment", "gdpGrowth", "cash", "aud", "budgetGDP", "debtGDP"]);
  assert.equal(sc[0].status, "warn"); assert.equal(sc[0].word, "Above the band");   // 3.9% in January 2027
  assert.equal(sc[1].status, "ok"); assert.equal(sc[3].status, "info"); assert.equal(sc[6].status, "ok");
  for (const x of sc) assert.ok(x.key in g.history[0], x.key + " has a history series for its sparkline");
  for (let i = 0; i < 8; i++) g.step();
  const sg = seatGoals(g.history, g.snap);
  assert.match(sg.rba.record, /of 8 months/); assert.match(sg.treasurer.now, /Unemployment \d\.\d%, debt \d+% of GDP/);
  assert.equal(g.goal().mode, "sandbox");
  const again = HubGame.load(JSON.parse(JSON.stringify(g.serialize())));
  assert.equal(again.goal().mode, "sandbox"); assert.deepEqual(again.goal().label, g.goal().label);
  const c = new HubGame({ seed: 5, events: false });
  assert.equal(c.goal().mode, "campaign"); assert.equal(c.goal().monthsLeft, 40);
  const old = c.serialize(); delete old.goal;                                         // a save from before the goal existed
  assert.equal(HubGame.load(old).goal().mode, "campaign");
  assert.equal(GOAL.need, 18);
});

test("after the election the banner counts the new term, and does not stay frozen on the result", () => {
  // voted out with no good months, then eight good months in the new term: the playtest's "Voted out · 0 of 12" for five years
  const s = goalState(series(52, (i) => (i > 44 ? [2.5, 4.9] : [3.5, 5.9])));
  assert.equal(s.over, true); assert.equal(s.result, "out"); assert.equal(s.good, 0, "the campaign's own count is kept");
  assert.deepEqual(s.after, { months: 12, good: 8, streak: 8 });
  assert.match(s.label, /New term · 8 good months of 12 since the election/);
  assert.equal(s.status, "ok"); assert.ok(Math.abs(s.value - 8 / GOAL.need) < 1e-9);
  assert.match(s.note, /voted out, with 0 good months.*What is counted now: good months in the new term.*This month is a good month/);
  // on election night itself the result stands
  const night = goalState(series(40, () => [3.5, 5.9]));
  assert.equal(night.after, undefined); assert.match(night.label, /Voted out · 0 of/); assert.equal(night.status, "lost");
  // a bad month in the new term says why
  const bad = goalState(series(45, () => [3.5, 5.9]));
  assert.equal(bad.status, "warn"); assert.match(bad.note, /Not a good month: inflation 3\.5% is above the band/);
});
