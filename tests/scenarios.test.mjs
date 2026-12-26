// Scenarios (hub/scenarios/): the framework's measures, share links, saves, and each scenario's balance:
// a player who follows the "what Australia did" hints passes, and a player who does nothing does not.
import test from "node:test";
import assert from "node:assert/strict";
import { HubGame } from "../hub/game.js";
import { SCENARIOS, SCENARIO_BY_ID, measure, shareLink, readLink, resultText, ScenarioRun } from "../hub/scenarios/index.js";
import { play } from "../tools/scenario-lab.mjs";

test("scenarios: six of them, each complete", () => {
  assert.equal(SCENARIOS.length, 6);
  for (const d of SCENARIOS) {
    for (const k of ["id", "title", "years", "icon", "tagline", "goalTitle", "goalWhy", "won", "lost", "lesson"]) assert.equal(typeof d[k], "string", `${d.id}.${k}`);
    assert.ok(d.briefing.length >= 2 && d.real.length >= 2, d.id);
    assert.ok(["rba", "treasurer", "both"].includes(d.seat), d.id);
    assert.ok([1, 4, 7, 10].includes(d.start.month) && d.months >= 24 && d.months <= 40, d.id);
    assert.ok(d.tests.length >= 3 && (d.need ?? d.tests.length) <= d.tests.length, d.id);
    for (const t of d.tests) assert.ok(t.key && t.label && t.target && t.real, `${d.id}: every test has a target and Australia's real figure`);
    for (const a of d.script) assert.ok(a.at >= 1 && a.at <= d.months && (a.fire || a.shock || a.commodity || a.history), `${d.id}: script line at ${a.at}`);
    assert.ok(!/—/.test(JSON.stringify(d)), `${d.id}: no em-dashes`);
  }
});

test("scenarios: a game opens in the real year with the real numbers, and is not a campaign", () => {
  const g = new HubGame({ scenario: "gfc", seed: 5, seats: { rba: "player", treasurer: "player" } });
  assert.equal(g.snap.date, "2008-10");
  assert.equal(g.snap.national.cash, 7);
  assert.equal(g.goalInfo.mode, "scenario");
  const s = g.goal();
  assert.equal(s.mode, "scenario");
  assert.equal(s.targets.length, 4);
  assert.equal(g.scenarioResult().status, "running");
  assert.throws(() => new HubGame({ scenario: "nope" }), /Unknown scenario/);
  assert.equal(new HubGame({ seed: 5 }).scenarioResult(), null);
});

test("scenarios: measures", () => {
  // rows[0] is the opening day, so four months played is five rows
  const rows = [3, 3, 5, 4, 2].map((v, i) => ({ date: `2020-0${i + 1}`, unemployment: v, cpi: v }));
  const peak = measure({ kind: "peak", series: "unemployment", max: 4.5 }, rows, [], 4);
  assert.equal(peak.value, 5); assert.equal(peak.ok, false); assert.equal(peak.final, true);
  assert.equal(measure({ kind: "trough", series: "unemployment", min: 2 }, rows, [], 4).ok, true);
  const end = measure({ kind: "end", series: "cpi", min: 1, max: 3, avg: 1 }, rows, [], 4);
  assert.equal(end.ok, true); assert.equal(end.final, true);
  assert.equal(measure({ kind: "end", series: "cpi", min: 1, max: 3, avg: 1 }, rows.slice(0, 3), [], 4).final, false);
  assert.equal(measure({ kind: "reach", series: "cpi", max: 2, by: 4 }, rows, [], 4).ok, true);
  const q = (ys) => ys.map((y, i) => ({ y, date: `202${i}-03` }));
  assert.equal(measure({ kind: "recession" }, rows, q([100, 101, 102, 103]), 4).ok, true);
  assert.equal(measure({ kind: "recession" }, rows, q([100, 99, 98, 99]), 4).ok, false);
  assert.equal(measure({ kind: "recession" }, rows, q([100, 99, 100, 99]), 4).ok, true);
});

test("scenarios: share links round-trip and ignore what they do not know", () => {
  const url = shareLink("https://example.org/ozbot/index.html?new&x=1#top", "covid", { seed: 4242 });
  assert.equal(url, "https://example.org/ozbot/index.html?scenario=covid&seed=4242");
  assert.deepEqual(readLink(new URL(url).search, SCENARIO_BY_ID), { id: "covid", seat: null, seed: 4242 });
  assert.equal(readLink("?scenario=atlantis", SCENARIO_BY_ID), null);
  assert.equal(readLink("?seed=3", SCENARIO_BY_ID), null);
  assert.equal(readLink("?scenario=gfc&seed=-4", SCENARIO_BY_ID).seed, null);
});

test("scenarios: a save carries the scenario, and the two copies play on identically", () => {
  const a = new HubGame({ scenario: "megadrought", seed: 9, seats: { rba: "auto", treasurer: "auto" } });
  for (let i = 0; i < 9; i++) a.step();
  const b = HubGame.load(JSON.parse(JSON.stringify(a.serialize())));
  assert.equal(b.goalInfo.mode, "scenario");
  assert.equal(b.scenario.def.id, "megadrought");
  for (let i = 0; i < 8; i++) { a.step(); b.step(); }
  assert.equal(b.snap.date, a.snap.date);
  assert.deepEqual(b.scenarioResult(), a.scenarioResult());
  assert.equal(JSON.stringify(b.snap.national), JSON.stringify(a.snap.national));
});

test("scenarios: no election, sacking or campaign ending happens inside one", () => {
  const g = play(SCENARIO_BY_ID.miningboom, "nothing", 77);
  assert.equal(g.scenario.over, true);
  assert.equal(g.politics.s.elections.length, 0);
  assert.ok(!g.politics.s.ended);
});

test("scenarios: the hints are what the playbook did", () => {
  const g = new HubGame({ scenario: "gfc", seed: 3, seats: { rba: "player", treasurer: "player" } });
  const gate = g.gate();
  assert.ok(gate && gate.shock, "the crisis asks for a response in the first month");
  const d = g.decisions(gate.seat)[0];
  assert.equal(d.real, SCENARIO_BY_ID.gfc.playbook.cards.gfc[gate.seat]);
  assert.equal(new HubGame({ seed: 3, seats: { rba: "player", treasurer: "player" } }).rbaHistory(), null);
});

for (const d of SCENARIOS) {
  test(`scenarios: ${d.id} is won by following what Australia did and lost by doing nothing`, () => {
    const seeds = [101, 138, 175];
    const hint = seeds.map((s) => play(d, "hints", s).scenarioResult()), idle = seeds.map((s) => play(d, "nothing", s).scenarioResult());
    assert.ok(hint.filter((r) => r.result === "won").length >= 2, `${d.id} with hints: ${hint.map((r) => r.headline).join("; ")}`);
    assert.equal(idle.filter((r) => r.result === "won").length, 0, `${d.id} doing nothing: ${idle.map((r) => r.headline).join("; ")}`);
    const r = hint[0];
    assert.equal(r.over, true);
    assert.equal(r.tests.length, d.tests.length);
    assert.match(resultText(r, "https://example.org/?scenario=" + d.id), /Same world, your turn/);
    assert.equal(typeof r.real, "string");
  });
}

test("scenarios: Mountainside runs on its own calendar in a game set before 2027", () => {
  const g = new HubGame({ scenario: "gfc", seed: 3 });
  assert.equal(g.mountain.shift, 19);
  assert.equal(g.mountain.ahead("2008-10"), "2027-10");
  assert.equal(g.mountain.home("2027-10"), "2008-10");
  assert.equal(new HubGame({ seed: 3 }).mountain.shift, 0);
  assert.equal(HubGame.load(JSON.parse(JSON.stringify(g.serialize()))).mountain.shift, 19);
  void ScenarioRun;
});
