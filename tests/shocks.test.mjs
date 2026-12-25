// The shock roller, response cards, stand-in managers and explainer (milestone 5).
import test from "node:test";
import assert from "node:assert/strict";
import { HubGame } from "../hub/game.js";
import { SHOCKS, DROUGHT, ENGINE_OTHERS, PLACES } from "../hub/shocks/catalogue.js";
import { TREASURY_CARDS, RBA_CARDS, PROGRAMS } from "../hub/shocks/responses.js";
import { ShockEngine } from "../hub/shocks/engine.js";
import { repaymentChange } from "../hub/observe/commentary.js";
import { ENGINE_EVENT_BY_ID, SITES } from "../vendor/ozbot-economy.mjs";

const run = (g, n) => { for (let i = 0; i < n; i++) { const r = g.step(); assert.ok(!r.blocked, "an all-autopilot game never blocks"); } };

test("the catalogue is well formed", () => {
  const all = [...SHOCKS, DROUGHT];
  assert.ok(SHOCKS.length >= 24);
  for (const d of all) {
    assert.ok(d.title && d.why && d.chain.length >= 3 && d.icon && d.fx, d.id);
    assert.ok(d.places.length, d.id + " has places");
    for (const pl of d.places) { assert.ok(pl.lon > 105 && pl.lon < 160 && pl.lat < -8 && pl.lat > -45, `${d.id}/${pl.id} is in Australia`); for (const s of pl.sites) assert.ok(SITES[s], s); }
    for (const [name, T] of Object.entries(d.tier)) {
      assert.ok(["minor", "major", "severe"].includes(name));
      if (T.engine) assert.ok(ENGINE_EVENT_BY_ID[T.engine.id], `${d.id} uses a real engine event`);
      if (name === "minor") assert.ok(!T.engine && !T.custom, `${d.id}: minor events stay local`);
      if (d.headlines[name]) assert.ok(d.headlines[name].length);
    }
    for (const id of d.treasury) assert.ok(TREASURY_CARDS[id], `${d.id}: treasury card ${id}`);
    for (const id of d.rba) assert.ok(RBA_CARDS[id], `${d.id}: rba card ${id}`);
    for (const s of Object.keys(d.sites || {})) assert.ok(SITES[s], s);
  }
  for (const id of Object.keys(ENGINE_OTHERS)) assert.ok(ENGINE_EVENT_BY_ID[id], id);
  for (const c of [...Object.values(TREASURY_CARDS), ...Object.values(RBA_CARDS)]) assert.ok(c.label && c.blurb && c.tradeoff && c.headline, c.label);
  assert.ok(Object.keys(PLACES).length > 10 && Object.keys(PROGRAMS).length >= 5);
});

test("a game with shocks is deterministic and survives a save in the middle of a shock", () => {
  const a = new HubGame({ seed: 77 }), b = new HubGame({ seed: 77 });
  run(a, 60); run(b, 30);
  const c = HubGame.load(JSON.parse(JSON.stringify(b.serialize())));
  run(c, 30);
  assert.deepEqual(c.snap.national, a.snap.national);
  assert.deepEqual(c.shocks.serialize(), a.shocks.serialize());
  assert.deepEqual(c.news(0).map((n) => n.headline), a.news(0).map((n) => n.headline));
  assert.ok(a.news(0).some((n) => n.kind === "shock"), "five years bring some weather");
});

test("random events can be switched off, and an old save without shocks still loads", () => {
  const g = new HubGame({ seed: 5, events: false });
  run(g, 36);
  assert.equal(g.events().length, 0);
  const save = g.serialize(); delete save.shocks; delete save.managers; delete save.notes;
  const old = HubGame.load(save); run(old, 3);
  assert.ok(old.shocks.on);
});

test("a fired cyclone hits the mine, moves iron ore and shows on the map", () => {
  const g = new HubGame({ seed: 9, events: false });
  run(g, 2);
  const ore0 = g.snap.commodity.ironOre;
  const rec = g.triggerEvent("cyclone", "severe", "hedland");
  assert.match(rec.title, /^Cyclone [A-Z]/);
  run(g, 1);
  const v = g.visuals().find((x) => x.key === rec.key);
  assert.equal(v.type, "cyclone"); assert.equal(v.stage, "active");
  assert.ok(g.news(0).some((n) => /Category 5|devastates|ruins/.test(n.headline) && n.chain && n.lon));
  assert.ok(g.site("mine").shocks.some((s) => s.title === rec.title), "the mine's snapshot lists it");
  const rep = g.snap.sites.mine.lastReport;
  assert.ok(rep.activity < -0.4 && rep.manager === "stand-in", "the stand-in manager shut the mine");
  assert.ok(g.news(0).some((n) => /Tom Price mine shuts/.test(n.headline)));
  assert.ok(g.snap.commodity.ironOre > ore0 * 1.02, "lost supply lifts the iron ore price");
  // the autopilot Treasurer answered its card and the money shows in the settings
  assert.ok(rec.resp.treasurer && rec.resp.treasurer !== "none");
  assert.ok(g.eco.ms.fiscal.purchasesAdj > 0);
  assert.ok(g.news(0).some((n) => n.kind === "treasury" && n.response && n.flow));
  run(g, 14);
  assert.ok(!g.events().some((e) => e.key === rec.key), "it is over within the year");
});

test("a human Treasurer is asked, cannot move on until they answer, and the package expires", () => {
  const g = new HubGame({ seed: 11, events: false, seats: { treasurer: "player", rba: "auto" } });
  g.step(); g.step();
  const rec = g.triggerEvent("flood", "major", "lismore");
  const gate = g.gate();
  assert.equal(gate.seat, "treasurer"); assert.equal(gate.shock, rec.key);
  assert.ok(g.step().blocked);
  const d = g.decisions("treasurer")[0];
  assert.deepEqual(d.cards.map((c) => c.id), ["none", "drfa", "payments", "rebuildBetter"]);
  assert.ok(d.advice && d.why && d.chain.length);
  assert.throws(() => g.respond(rec.key, "treasurer", "wageSubsidy"));
  const before = g.fiscal().find((l) => l.key === "purchasesAdj").current;
  const out = g.respond(rec.key, "treasurer", "rebuildBetter");
  assert.ok(out.costBn > 1 && out.costBn < 12, "a rebuild costs a few billion a year: " + out.costBn);
  assert.ok(g.fiscal().find((l) => l.key === "purchasesAdj").current > before);
  assert.equal(g.gate(), null);
  assert.ok(g.shocks.s.resilience.lismore > 0, "the place is more resilient next time");
  for (let i = 0; i < 26; i++) { if (g.gate()) g.passBudget(); assert.ok(!g.step().blocked); }
  assert.ok(Math.abs(g.fiscal().find((l) => l.key === "purchasesAdj").current - before) < 1e-6, "the package has been withdrawn");
});

test("a human Governor can cut at an emergency meeting; handing the seat back answers the card", () => {
  const g = new HubGame({ seed: 12, events: false, seats: { treasurer: "auto", rba: "player" } });
  g.decideRate(4.85); g.step();
  const rec = g.triggerEvent("gfc");
  assert.equal(g.gate().seat, "rba");
  assert.deepEqual(g.decisions("rba")[0].cards.map((c) => c.id), ["cut100", "cut50", "liquidity", "hold"]);
  const cash = g.snap.national.cash;
  g.respond(rec.key, "rba", "cut50");
  assert.equal(g.snap.national.cash, +(cash - 0.5).toFixed(2));
  assert.ok(g.news(0).some((n) => /emergency meeting/.test(n.headline)));
  const rec2 = g.triggerEvent("bankCollapse", "major");
  assert.ok(g.gate().shock === rec2.key);
  g.setSeat("rba", "auto");
  assert.equal(g.gate(), null);
  assert.equal(rec2.resp.rba, "liquidity");
});

test("drought comes from the weather, is declared, deepens the farm's trouble and breaks with rain", () => {
  const g = new HubGame({ seed: 21, events: false });
  run(g, 3);
  const rec = g.triggerEvent("drought", "severe", "qldInland");
  run(g, 1);
  assert.ok(g.site("kurrajong").region.weather.soilMoisture < 0.2, "the weather layer agrees with the declared drought");
  assert.ok(g.visuals().some((v) => v.type === "drought" && v.stage === "active"));
  assert.ok(g.outlook().droughts.some((d) => /severe/.test(d.stage)));
  assert.ok(g.news(0).some((n) => n.shock === "drought" && n.chain));
  // rain comes back
  g.eco.ms.weather.zones.qldInland.soilMoisture = 0.6;
  for (let i = 0; i < 4; i++) { g.eco.ms.weather.zones.qldInland.soilMoisture = 0.6; g.step(); }
  assert.ok(g.news(0).some((n) => /drought breaks/i.test(n.headline)));
  assert.equal(g.outlook().droughts.length, 0);
  void rec;
});

test("the pacing director allows one severe event at a time", () => {
  const eng = new ShockEngine(1);
  eng.s.active.push({ key: "x", id: "megafire", tone: "bad", tier: "severe", startM: 0, months: 6, sites: [], beats: [], resp: {} });
  const fire = SHOCKS.find((s) => s.id === "cyclone");
  assert.equal(eng._pace(fire, "severe", 2), "major");
  eng.s.active.push({ key: "y", id: "flood", tone: "bad", tier: "major", startM: 0, months: 6, sites: [], beats: [], resp: {} }, { key: "z", id: "flood", tone: "bad", tier: "major", startM: 0, months: 6, sites: [], beats: [], resp: {} });
  assert.equal(eng._pace(fire, "major", 2), "minor");
  assert.equal(eng._pace(SHOCKS.find((s) => s.id === "bumperHarvest"), "major", 2), "major", "good news is never held back");
});

test("forty years on autopilot: plenty happens, nothing breaks, debt stays sane", () => {
  const g = new HubGame({ seed: 303 });
  let maxLive = 0, maxSevere = 0;
  for (let i = 0; i < 480; i++) {
    assert.ok(!g.step().blocked);
    const live = g.events().filter((e) => e.stage === "active" && e.tone === "bad");
    maxLive = Math.max(maxLive, live.length); maxSevere = Math.max(maxSevere, live.filter((e) => e.tier === "severe" && !/^[a-z_]+$/.test("") ).length);
    assert.ok(g.visuals().length <= 12);
  }
  const c = g.shocks.s.counts, n = g.snap.national;
  assert.ok((c["bushfire:minor"] || 0) > 10 && (c["cyclone:minor"] || 0) > 10 && (c["flood:major"] || 0) >= 2, JSON.stringify(c));
  assert.ok((c["other:good"] || 0) >= 3 && (c["other:bad"] || 0) >= 2, JSON.stringify(c));   // world events: about four a decade since the balance pass
  assert.ok(Number.isFinite(n.cpi) && n.cpi > -2 && n.cpi < 12 && n.unemployment > 2 && n.unemployment < 14, JSON.stringify(n));
  assert.ok(g.snap.budget.debtGDP < 110, "debt " + g.snap.budget.debtGDP);
  assert.ok(g.news(0).some((x) => x.kind === "explain"), "the explainer has spoken");
  assert.ok(g.news(0).some((x) => x.kind === "climate"), "the Bureau has declared something");
  for (const id of ["mine", "restaurants", "mountainside", "vineyard"]) assert.ok(g.manager(id) && g.manager(id).status, id);
});

test("the rate explainer's mortgage sum is right", () => {
  const d = repaymentChange(6.75, 0.25);
  assert.ok(d > 90 && d < 110, String(d));
});

test("programmes cost money while they run and can be cancelled", () => {
  const g = new HubGame({ seed: 4, events: false, seats: { treasurer: "player", rba: "auto" } });
  g.step();
  const base = g.fiscal().find((l) => l.key === "purchasesAdj").current;
  g.setProgram("hazardReduce", true);
  assert.ok(g.fiscal().find((l) => l.key === "purchasesAdj").current > base);
  assert.ok(g.snap.policy.programs.includes("hazardReduce"));
  g.setProgram("hazardReduce", false);
  assert.ok(Math.abs(g.fiscal().find((l) => l.key === "purchasesAdj").current - base) < 1e-9);
});

// ---- playtest fixes, December 2026
test("an emergency cut is not offered at the floor, and a headline never claims a cut that did not happen", async () => {
  const { HubGame } = await import("../hub/game.js");
  const g = new HubGame({ seed: 11, events: false, seats: { rba: "player", treasurer: "auto" } });
  g.eco.ms.cash = 0.1; g._refresh();
  g.triggerEvent("megafire", "severe");
  const d = g.decisions("rba")[0];
  assert.ok(d && !d.cards.some((c) => c.cash < 0), "no cut cards at 0.10%");
  assert.match(d.note, /cannot go below 0\.10%/);
  assert.ok(d.cards.some((c) => c.id === d.advice), "the advice is one of the cards on offer");
  // the engine itself, if a cut is played anyway (an old save, the autopilot): the headline tells the truth
  const before = g.news(0).length; g.shocks.respond(g.eco, d.key, "rba", "cut25", "player");
  const n = g.news(0).slice(before).find((x) => x.response === "cut25");
  assert.match(n.headline, /no room left to cut/); assert.equal(g.eco.ms.cash, 0.1);
  // part of a cut: at 0.20% a quarter-point cut reaches the floor and says so; a full one says what it did, in plain words
  const h = new HubGame({ seed: 11, events: false, seats: { rba: "player", treasurer: "auto" } });
  h.triggerEvent("megafire", "severe");
  const full = h.decisions("rba")[0]; assert.ok(full.cards.some((c) => c.id === "cut25")); assert.equal(full.note, null);
  h.respond(full.key, "rba", "cut25");
  assert.match(h.news(0).find((x) => x.response === "cut25").headline, /by 0\.25 of a percentage point/);
});

test("what follows a cyclone depends on where it crossed", async () => {
  const { HubGame } = await import("../hub/game.js");
  const after = (place) => { const g = new HubGame({ seed: 3, events: false }); g.triggerEvent("cyclone", "severe", place); for (let i = 0; i < 4; i++) g.step(); return g.news(0).filter((n) => n.kind === "effect").map((n) => `${n.source}: ${n.headline}`).join(" | "); };
  assert.match(after("cairns"), /Queensland: Banana and sugar prices climb/);
  assert.match(after("whitsundays"), /Queensland: Cane growers around Mackay/);
  for (const p of ["broome", "darwin"]) { const t = after(p); assert.ok(!/[Bb]anana|sugar|[Cc]ane/.test(t), `${p}: ${t}`); assert.match(t, /Roads and the port stay shut/); }
  assert.match(after("hedland"), /Iron ore jumps/); assert.ok(!/Banana/.test(after("hedland")));
});

test("a place that is two places takes a plural verb, and home events are not filed under World", async () => {
  const { agree, worldSource } = await import("../hub/shocks/engine.js");
  assert.equal(agree("Karratha and Dampier battens down as Cyclone Odin passes", { place: "Karratha and Dampier" }), "Karratha and Dampier batten down as Cyclone Odin passes");
  assert.equal(agree("Broome battens down as Cyclone Odin passes", { place: "Broome" }), "Broome battens down as Cyclone Odin passes");
  assert.equal(worldSource({ id: "political_scandal" }), "Canberra"); assert.equal(worldSource({ id: "skills_shortage" }), "Economy");
  assert.equal(worldSource({ id: "share_crash" }), "Markets"); assert.equal(worldSource({ id: "china_stimulus" }), "World");
});

test("a drought that outlasts its first term is shown as ongoing, not as a countdown stuck at two months", async () => {
  const { HubGame } = await import("../hub/game.js");
  const g = new HubGame({ seed: 5, events: false });
  const rec = g.triggerEvent("drought", "major");
  // hold the hub's own drought stage on, the way a dry spell does, and run past the first term
  const first = rec.months; let sawOngoing = false, stuck = 0;
  for (let i = 0, n = first + 8; i < n; i++) {
    for (const d of Object.values(g.shocks.s.drought)) if (d.key === rec.key) d.stage = Math.max(d.stage, 2);
    g.step();
    const e = g.events().find((x) => x.key === rec.key); if (!e) break;
    if (e.ongoing) sawOngoing = true; else if (i > first && e.monthsLeft === 2) stuck++;
  }
  assert.ok(stuck <= 1, `countdown stuck at 2 months for ${stuck} months`);
  assert.ok(sawOngoing, "once past its first term the drought reads as ongoing");
});
