// Mountainside inside the hub: the company plays every month, reports to the economy, saves with the game,
// copes with its engine arriving late, and can be handed to the player and back.
import test from "node:test";
import assert from "node:assert/strict";
import { HubGame } from "../hub/game.js";
import "../vendor/ms-geo.js";
import "../vendor/ms-linked.js";

const api = globalThis.MSLinked, engine = { api, ctx: api.createEngine() };
const run = (g, n) => { for (let i = 0; i < n; i++) assert.ok(!g.step().blocked); };
const copy = (x) => JSON.parse(JSON.stringify(x));
/** What the game page does with the rest of a month: play the days, close the books, hand back company and report. */
function playOnPage(state, economy) {
  const S = api.loadCompany(engine.ctx, state);
  const report = api.stepMonth(S, engine.ctx, economy, { autopilot: false });
  return { state: api.pack(S), report };
}

test("the company opens with the game and the economy hears from it every month", () => {
  const g = new HubGame({ seed: 5, mountainEngine: engine });
  let v = g.mountainView();
  assert.equal(v.ready, true); assert.equal(v.status.date, "2027-01"); assert.equal(v.status.cash, 4500000); assert.equal(v.report, null);
  run(g, 30); v = g.mountainView();
  assert.equal(g.snap.date, "2029-07"); assert.equal(v.status.date, "2029-07"); assert.equal(v.report.date, "2029-06");
  const last = g.snap.sites.mountainside.lastReport;
  assert.ok(last && Number.isFinite(last.activity) && last.jobs >= 1, "the shared economy has the report");
  assert.deepEqual(Object.keys(last.insurance).sort(), ["insuredLoss", "protectionGap", "uninsuredLoss"], "insurance arrives as totals only");
  assert.ok(v.status.dwellingsBuilt + v.status.projects.length > 0, "the manager has started building");
});

test("the Jindabyne company borrows at rates set by the hub's Reserve Bank", () => {
  const g = new HubGame({ seed: 5, seats: { rba: "player", treasurer: "auto" }, mountainEngine: engine });
  for (let i = 0; i < 14; i++) { if (g.gate()) g.decideRate(9); assert.ok(!g.step().blocked); }
  assert.ok(g.snap.national.cash > 8.5);
  assert.ok(g.mountainView().status.loanRate > g.snap.national.cash + 3, `loans at ${g.mountainView().status.loanRate}% with cash at ${g.snap.national.cash}%`);
});

test("a save carries the company, and a save from before Mountainside was connected gets a new one", () => {
  const g = new HubGame({ seed: 8, mountainEngine: engine }); run(g, 9);
  const save = copy(g.serialize());
  const h = HubGame.load(save, { mountainEngine: engine });
  assert.deepEqual(h.mountainView().status, g.mountainView().status);
  run(g, 5); run(h, 5);
  assert.equal(h.mountainView().status.cash, g.mountainView().status.cash, "and it carries on identically");
  delete save.mountain;
  const old = HubGame.load(save, { mountainEngine: engine });
  assert.equal(old.mountainView().status.date, old.snap.date); assert.equal(old.mountainView().status.cash, 4500000);
  run(old, 2);
});

test("months played before the engine loads are caught up when it arrives", () => {
  const g = new HubGame({ seed: 9 });
  assert.equal(g.mountainView().ready, false); assert.equal(g.mountainView().status, null);
  run(g, 4); assert.equal(g.mountain.backlog.length, 4);
  const late = HubGame.load(copy(g.serialize())); run(late, 1);
  late.attachMountain(engine);
  assert.equal(late.mountain.backlog.length, 0); assert.equal(late.mountainView().status.date, late.snap.date); assert.equal(late.snap.date, "2027-06");
  assert.equal(late.mountainView().report.date, "2027-05", "the backlog was played, month by month");
  run(late, 3);
});

test("the player runs the company: each month finished in Jindabyne moves the whole country on", () => {
  const g = new HubGame({ seed: 12, mountainEngine: engine }); run(g, 3);
  let state = g.mountainOpen();
  assert.deepEqual(g.step().blocked, { seat: "mountain", date: "2027-04" }, "the map's clock waits for Jindabyne");
  for (let i = 0; i < 3; i++) {
    const rq = g.mountainMonthRequest(); assert.equal(rq.ok, true); assert.equal(rq.economy.date, g.snap.date);
    const p = playOnPage(state, rq.economy);
    const r = g.mountainMonthDone(copy(p.state), copy(p.report)); assert.ok(!r.blocked);
    state = g.mountainOpen();
  }
  assert.equal(g.snap.date, "2027-07"); assert.equal(g.mountainView().status.date, "2027-07"); assert.equal(g.mountainView().report.date, "2027-06");
  assert.equal(g.farm.game.nextDate, "2027-07", "the farm kept pace on autopilot");
  // leave part-way through a month: the manager finishes it
  const S = api.loadCompany(engine.ctx, state); api.playDays(S, engine.ctx, 10);
  assert.equal(S.day % 30, 10);
  g.mountainState(copy(api.pack(S))); g.mountainClose();
  assert.equal(g.mountainView().status.date, "2027-07");
  run(g, 2); assert.equal(g.mountain.S.day % 30, 0); assert.equal(g.mountainView().status.date, "2027-09"); assert.equal(g.mountainView().mode, "auto");
  assert.throws(() => g.mountainMonthDone(copy(state), { date: "2027-01" }), /reported 2027-01/);
});

test("a human Governor's meeting stops the month in Jindabyne until the rate is set", () => {
  const g = new HubGame({ seed: 13, seats: { rba: "player", treasurer: "auto" }, mountainEngine: engine });
  g.mountainOpen();
  const rq = g.mountainMonthRequest();
  assert.equal(rq.ok, false); assert.match(rq.reason, /Reserve Bank/);
  g.decideRate(4.85); assert.equal(g.mountainMonthRequest().ok, true);
});

test("the Jindabyne panel shows this month's loan rate as soon as the Bank moves, and the books do not change", () => {
  const mk = () => new HubGame({ seed: 5, seats: { rba: "player", treasurer: "auto" }, events: false, mountainEngine: engine });
  const g = mk();
  let before = null;
  for (let i = 0; i < 4; i++) {
    if (g.gate()) g.decideRate(9);
    before = g.snap.national.cash; assert.ok(!g.step().blocked);
    if (g.snap.national.cash > before + 3) break;
  }
  assert.ok(g.snap.national.cash > before + 3, "the cash rate jumped this month");
  const v = g.mountainView().status;
  assert.equal(v.date, g.snap.date);
  assert.ok(v.loanRate > g.snap.national.cash + 2, `new loans at ${v.loanRate}% in the month the cash rate went to ${g.snap.national.cash}%`);
  // looking early changes nothing in the company's books: the same months with the preview switched off end the same
  const a = mk(), b = mk(); const off = { ...api, previewEconomy: undefined }; b.mountain.api = off;
  for (const x of [a, b]) for (let i = 0; i < 8; i++) { if (x.gate()) x.decideRate(7); assert.ok(!x.step().blocked); }
  assert.deepEqual(a.mountainView().report, b.mountainView().report);
});
