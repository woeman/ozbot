import test from "node:test";
import assert from "node:assert/strict";
import { HubGame, LEVERS, TEST_EVENTS } from "../hub/game.js";

const runTo = (g, months) => { for (let i = 0; i < months; i++) { const r = g.step(); if (r.blocked) return r; } return null; };

test("a new game opens on January 2027 with both seats on autopilot", () => {
  const g = new HubGame({ seed: 1 });
  assert.equal(g.dateLabel, "January 2027");
  assert.equal(g.seats.rba, "auto");
  assert.equal(g.seats.treasurer, "auto");
  assert.equal(g.snap.national.cash, 4.85);
  assert.equal(g.snap.national.mortgageRate, 6.75);
  assert.equal(g.gate(), null);
});

test("Observe mode runs for years without stopping", () => {
  const g = new HubGame({ seed: 3 });
  assert.equal(runTo(g, 60), null);
  assert.equal(g.dateLabel, "January 2032");
  assert.equal(g.history.length, 61);
  assert.ok(g.news(0).some((n) => n.kind === "rba"));
});

test("a human Governor must decide before each meeting, and the decision is what happens", () => {
  const g = new HubGame({ seed: 1, events: false, seats: { rba: "player" } });
  const r = g.step(); // January to February: the Board meets in February
  assert.deepEqual(r.blocked, { seat: "rba", date: "2027-02" });
  assert.equal(g.dateLabel, "January 2027");
  assert.equal(g.decideRate(4.6), 4.6);
  assert.equal(g.seats.pendingCash, 4.6);
  assert.equal(g.gate(), null);
  const ok = g.step();
  assert.equal(ok.snap.national.cash, 4.6);
  assert.ok(ok.news.some((n) => n.kind === "rba" && /4\.60%/.test(n.headline)));
  // March has no meeting, so the clock runs; April has one, so it stops again
  assert.ok(!g.step().blocked);
  assert.equal(g.step().blocked.date, "2027-04");
  // holding is a decision too
  g.decideRate(g.snap.national.cash);
  assert.equal(g.step().snap.national.cash, 4.6);
});

test("rate decisions snap to 5 basis points and stay in range", () => {
  const g = new HubGame({ seed: 1, events: false, seats: { rba: "player" } });
  assert.equal(g.decideRate(4.62), 4.6);
  assert.equal(g.decideRate(-3), 0.1);
  assert.equal(g.decideRate(99), 15);
});

test("handing the Bank back to autopilot clears the gate", () => {
  const g = new HubGame({ seed: 1, events: false, seats: { rba: "player" } });
  assert.ok(g.gate());
  g.setSeat("rba", "auto");
  assert.equal(g.gate(), null);
  assert.ok(!g.step().blocked);
});

test("a human Treasurer brings down the Budget in May and it starts on 1 July", () => {
  const g = new HubGame({ seed: 1, events: false, seats: { treasurer: "player" } });
  const r = runTo(g, 12);
  assert.deepEqual(r.blocked, { seat: "treasurer", date: "2027-05" });
  const lines = g.decideFiscal({ purchasesAdj: 0.01, gst: 0.125 }, "budget");
  assert.equal(lines.length, 2);
  assert.match(lines[0], /government spending up 1\.0% of GDP/);
  assert.match(lines[1], /GST raised from 10\.0% to 12\.5%/);
  assert.equal(g.gate(), null);
  const f = Object.fromEntries(g.fiscal().map((l) => [l.key, l]));
  assert.equal(f.purchasesAdj.current, 0);
  assert.equal(f.purchasesAdj.pending, 0.01);
  runTo(g, 3); // May, June, July
  assert.equal(g.dateLabel, "July 2027");
  const f2 = Object.fromEntries(g.fiscal().map((l) => [l.key, l]));
  assert.equal(f2.purchasesAdj.current, 0.01);
  assert.equal(f2.gst.current, 0.125);
  assert.equal(f2.purchasesAdj.pending, null);
});

test("a no-change Budget lets the clock run, and next May asks again", () => {
  const g = new HubGame({ seed: 1, events: false, seats: { treasurer: "player" } });
  runTo(g, 12);
  g.passBudget();
  assert.equal(runTo(g, 11), null);
  assert.equal(runTo(g, 3).blocked.date, "2028-05");
});

test("an emergency measure starts at once and moves the budget", () => {
  const a = new HubGame({ seed: 5, events: false, seats: { treasurer: "player" } });
  const b = new HubGame({ seed: 5, events: false, seats: { treasurer: "player" } });
  b.decideFiscal({ transfersAdj: 0.02 }, "now", "Cost-of-living package");
  runTo(a, 3); runTo(b, 3);
  assert.ok(b.snap.budget.budgetGDP < a.snap.budget.budgetGDP - 0.5);
  assert.ok(b.news(0).some((n) => /Cost-of-living package/.test(n.headline)));
});

test("levers are clamped to their ranges and unknown levers are refused", () => {
  const g = new HubGame({ seed: 1, events: false, seats: { treasurer: "player" } });
  g.decideFiscal({ companyTax: 0.9 });
  assert.equal(g.fiscal().find((l) => l.key === "companyTax").current, 0.4);
  assert.throws(() => g.decideFiscal({ cashRate: 1 }));
  for (const l of LEVERS) assert.ok(l.min <= l.base && l.base <= l.max);
});

test("every test event can be set off and shows up as a shock", () => {
  for (const ev of TEST_EVENTS) {
    const g = new HubGame({ seed: 2 });
    g.triggerEvent(ev.id);
    g.step();
    assert.ok(g.snap.shocks.length >= 1, ev.id);
    assert.ok(g.news(0).some((n) => n.kind === "shock"), ev.id);
  }
});

test("a save resumes exactly where it left off", () => {
  const g = new HubGame({ seed: 9, events: false, seats: { rba: "player" } });
  g.decideRate(5.1); runTo(g, 2);
  const save = JSON.parse(JSON.stringify(g.serialize()));
  const h = HubGame.load(save);
  assert.equal(h.dateLabel, g.dateLabel);
  assert.equal(h.seats.rba, "player");
  g.decideRate(5.1); h.decideRate(5.1);
  runTo(g, 1); runTo(h, 1);
  assert.deepEqual(h.snap.national, g.snap.national);
  assert.throws(() => HubGame.load({ v: 99 }));
});

test("the same seed gives the same game", () => {
  const a = new HubGame({ seed: 11 }), b = new HubGame({ seed: 11 }), c = new HubGame({ seed: 12 });
  runTo(a, 30); runTo(b, 30); runTo(c, 30);
  assert.deepEqual(a.snap.national, b.snap.national);
  assert.notDeepEqual(a.snap.commodity, c.snap.commodity);
});

test("each site reads its own slice of the economy", () => {
  const g = new HubGame({ seed: 1 });
  assert.equal(g.site("mine").site.town, "Tom Price");
  assert.equal(g.site("vineyard").site.town, "Renmark");
  assert.equal(g.site("restaurants").site.town, "Lorne");
  assert.ok("ironOre" in g.site("mine").commodity);
  assert.ok(g.comingUp()[0].inMonths >= 1);
});

// ---------------------------------------------------------------- the market strip
import { tickPath, TICKERS, TRADING_DAYS } from "../hub/markets.js";

test("a daily path starts near last month, lands exactly on this month, and repeats for a seed", () => {
  const a = tickPath(0.68, 0.70, { vol: 0.0045, seed: 5 }), b = tickPath(0.68, 0.70, { vol: 0.0045, seed: 5 }), c = tickPath(0.68, 0.70, { vol: 0.0045, seed: 6 });
  assert.equal(a.length, TRADING_DAYS);
  assert.equal(a[a.length - 1], 0.70);
  assert.deepEqual(a, b);
  assert.notDeepEqual(a, c);
  assert.ok(a.every((v) => v > 0.6 && v < 0.78));
  const j = tickPath(100, 90, { vol: 0.001, seed: 1, jumpDay: 2 });
  assert.ok(j[1] > 98 && j[2] < 93, "most of the move lands on the event day");
});

test("the strip's month-end values are the economy's own, and the share index is saved", () => {
  const g = new HubGame({ seed: 4 });
  runTo(g, 8);
  const m = Object.fromEntries(g.markets().map((t) => [t.key, t]));
  assert.equal(m.aud.to, g.snap.national.aud);
  assert.equal(m.bond.to, g.snap.national.bondYield);
  assert.equal(m.ironOre.to, g.snap.commodity.ironOre);
  assert.equal(m.aud.path.at(-1), m.aud.to);
  assert.equal(g.markets().length, TICKERS.length);
  assert.ok(m.shares.to > 600 && m.shares.to < 1600);
  const h = HubGame.load(JSON.parse(JSON.stringify(g.serialize())));
  assert.equal(h.market.shares, g.market.shares);
  runTo(g, 1); runTo(h, 1);
  assert.equal(h.market.shares, g.market.shares);
});

test("a rate rise hits the share index and a financial crisis hits it harder", () => {
  const base = new HubGame({ seed: 8 }), crisis = new HubGame({ seed: 8 });
  crisis.triggerEvent("global_financial_crisis");
  runTo(base, 6); runTo(crisis, 6);
  assert.ok(crisis.market.shares < base.market.shares * 0.97, `${crisis.market.shares} vs ${base.market.shares}`);
});
