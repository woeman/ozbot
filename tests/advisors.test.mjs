// The advisory team's rules: briefings react to the economy, and lessons tick off from game state.
import test from "node:test";
import assert from "node:assert/strict";
import { HubGame } from "../hub/game.js";
import { briefings, QUESTIONS } from "../hub/advisors/tips.js";
import { LESSONS, progress, nextLesson } from "../hub/advisors/lessons.js";
import { TEAM, BY_ID, MOODS } from "../hub/advisors/team.js";

const keys = (list) => list.map((t) => t.key);
/** Answer whatever a seat owes (a response card with the advised option, a meeting with staff advice, a Budget with no change), then play the month. */
const answer = (g) => { for (let gate = g.gate(), n = 0; gate && n < 8; gate = g.gate(), n++) { if (gate.shock) g.respond(gate.shock, gate.seat, g.decisions(gate.seat).find((d) => d.key === gate.shock).advice); else if (gate.seat === "rba") g.decideRate(g.rbaAdvice().rate); else g.passBudget(); } };
const play = (g, months) => { for (let i = 0; i < months; i++) { answer(g); assert.ok(!g.step().blocked, "the month runs"); } };

test("every briefing names a real adviser, a mood they can play, and has plain text", () => {
  const g = new HubGame({ seed: 11, seats: { rba: "player", treasurer: "player" } });
  const seen = new Set();
  for (let i = 0; i < 30; i++) {
    if (i === 3) g.triggerEvent("drought");
    if (i === 9) g.triggerEvent("global_financial_crisis");
    if (i === 20) g.triggerEvent("commodity_supercycle");
    for (const ui of [{}, { side: { type: "site", id: "mine" } }, { side: { type: "chart", key: "aud" } }]) {
      for (const t of briefings(g, ui)) {
        assert.ok(BY_ID[t.who], `unknown adviser ${t.who}`);
        assert.ok(MOODS.includes(t.mood), `unknown mood ${t.mood}`);
        assert.ok(t.title && t.text && !/undefined|NaN/.test(t.title + t.text), `bad text in ${t.id}: ${t.text}`);
        if (t.action) assert.ok(["drawer", "chart", "site", "lens", "news", "panel", "politics"].includes(t.action.do[0]));
        seen.add(t.key);
      }
    }
    play(g, 1);
  }
  // 10, not 12: since balance pass 2 the game opens with expectations near actual inflation, so the
  // "expectations have slipped" and "money is still cheap" briefings no longer fire in a normal opening
  assert.ok(seen.size >= 10, `only ${seen.size} kinds of briefing in 30 eventful months`);
});

test("a decision owed comes first, from the adviser whose desk it is", () => {
  const g = new HubGame({ seed: 7, seats: { rba: "player", treasurer: "auto" } });
  const first = briefings(g)[0];
  assert.equal(first.key, "gate-rba"); assert.equal(first.who, "hayek"); assert.equal(first.level, "urgent");
  g.decideRate(4.85);
  assert.ok(!keys(briefings(g)).includes("gate-rba"));
});

test("Budget night goes to Keynes", () => {
  const g = new HubGame({ seed: 7, seats: { rba: "auto", treasurer: "player" } });
  // a disaster card for the Treasurer may come first: that is not Budget night, and Keynes must not say it is
  for (let gate = g.gate(); !gate || gate.shock; gate = g.gate()) {
    if (gate) { assert.ok(!keys(briefings(g)).includes("gate-budget"), "no Budget prompt on a disaster card"); g.respond(gate.shock, gate.seat, "none"); }
    else g.step();
  }
  assert.equal(g.snap.date.slice(5), "04", "the Budget is asked for at the end of April, for May");
  const first = briefings(g)[0];
  assert.equal(first.key, "gate-budget"); assert.equal(first.who, "keynes"); assert.equal(first.needs, true);
  assert.match(first.text, /May Budget is due/);
});

test("a disaster card is never announced as Budget night or a Board meeting", () => {
  const g = new HubGame({ seed: 7, events: false, seats: { rba: "player", treasurer: "player" } });
  g.decideRate(4.85); g.step();                       // February, nothing owed
  g.triggerEvent("cyclone", "severe");
  assert.equal(g.gate().seat, "treasurer"); assert.ok(g.gate().shock);
  assert.deepEqual(keys(briefings(g)).filter((k) => k.startsWith("gate-")), []);
  g.triggerEvent("gfc", "severe");
  const advised = (seat) => g.decisions(seat).find((d) => d.key === g.gate().shock).advice;
  while (g.gate() && g.gate().seat === "treasurer") g.respond(g.gate().shock, "treasurer", advised("treasurer"));
  assert.equal(g.gate().seat, "rba"); assert.ok(g.gate().shock, "the Governor's card");
  assert.deepEqual(keys(briefings(g)).filter((k) => k.startsWith("gate-")), []);
});

test("Keynes sizes up a Budget when it is announced and on the day it starts", () => {
  const g = new HubGame({ seed: 7, events: false, seats: { rba: "auto", treasurer: "player" } });
  while (!g.gate()) g.step();
  g.decideFiscal({ purchasesAdj: 0.04, transfersAdj: 0.03, companyTax: 0.2, gst: 0.05 }, "budget");
  const pend = briefings(g).find((t) => t.key === "budget-pending");
  assert.equal(pend.level, "watch"); assert.match(pend.text, /very large giveaway/); assert.match(pend.text, /\$\d+bn a year/);
  let start = null;
  for (let i = 0; i < 4 && !start; i++) { g.step(); start = briefings(g).find((t) => t.key === "budget-start"); }
  assert.equal(g.snap.date, "2027-07"); assert.equal(start.level, "urgent"); assert.equal(start.who, "keynes");
  assert.match(start.text, /1 July/); assert.match(start.text, /more into the economy/);
  assert.ok(g.news(0).some((n) => n.kind === "explain" && /Budget.*starts today/.test(n.headline)), "the explainer marks the day too");
  g.step(); assert.ok(!briefings(g).some((t) => t.key === "budget-start"), "said once");
  // a small Budget is only a briefing
  const q = new HubGame({ seed: 7, events: false, seats: { rba: "auto", treasurer: "player" } });
  while (!q.gate()) q.step();
  q.decideFiscal({ purchasesAdj: 0.003 }, "budget");
  assert.equal(briefings(q).find((t) => t.key === "budget-pending").level, "info");
});

test("shocks and rate moves are explained the month they happen", () => {
  const g = new HubGame({ seed: 7 });
  g.triggerEvent("drought"); g.step();
  const t = briefings(g).find((x) => x.key === "shock-drought");
  assert.ok(t && t.who === "malthus" && t.level === "urgent");
  let sawMove = false;
  for (let i = 0; i < 24 && !sawMove; i++) { g.step(); sawMove = keys(briefings(g)).includes("rba-move"); }
  assert.ok(sawMove, "no rate move explained in two years");
});

test("what the player opens is explained, ahead of standing briefings", () => {
  const g = new HubGame({ seed: 7 });
  play(g, 2);
  assert.equal(briefings(g, { side: { type: "site", id: "vineyard" } })[0].key, "look-site-vineyard");
  assert.equal(briefings(g, { side: { type: "chart", key: "cpi" } })[0].who, "hayek");
});

test("a standing problem is raised again only after its period", () => {
  const g = new HubGame({ seed: 7 });
  play(g, 2);
  const id = () => (briefings(g).find((t) => t.key === "wine") || {}).id;
  const a = id(); play(g, 1);
  assert.equal(id(), a);
});

test("questions answer with this month's numbers", () => {
  const g = new HubGame({ seed: 7 });
  for (const Q of QUESTIONS) {
    const a = Q.a(g.snap.national, g.snap);
    assert.ok(BY_ID[Q.who] && a.length > 60 && !/undefined|NaN/.test(a), Q.id);
  }
  assert.match(QUESTIONS.find((q) => q.id === "cash").a(g.snap.national, g.snap), /4\.85%/);
});

test("lessons tick off from what the player has done", () => {
  const g = new HubGame({ seed: 7, seats: { rba: "auto", treasurer: "auto" }, events: false }); // no random shocks (an option the shock roller adds)
  const done = new Set(), ui = { drawer: null, side: null, lens: "off", farmOpen: false, panelSeen: false };
  assert.deepEqual(progress({ game: g, ui }, done), []);
  assert.equal(nextLesson(done).id, "team");
  g.step();
  assert.deepEqual(progress({ game: g, ui }, done).map((L) => L.id), ["clock"]);
  g.setSeat("rba", "player"); g.decideRate(5);
  assert.deepEqual(progress({ game: g, ui: { ...ui, panelSeen: true, side: { type: "chart", key: "cpi" } } }, done).map((L) => L.id), ["team", "dials", "governor", "rate"]);
  g.setSeat("treasurer", "player"); g.decideFiscal({ transfersAdj: 0.005 }, "now");
  assert.deepEqual(progress({ game: g, ui }, done).map((L) => L.id), ["treasury", "measure"]);
  assert.equal(nextLesson(done).id, "dollar");
  assert.equal(new Set(LESSONS.map((L) => L.id)).size, LESSONS.length);
  for (const L of LESSONS) assert.ok(BY_ID[L.who]);
});

test("the team is six, each with a desk", () => {
  assert.equal(TEAM.length, 6);
  for (const a of TEAM) assert.ok(a.name && a.desk && a.covers && a.hello && /^#[0-9a-f]{6}$/.test(a.colour));
});
