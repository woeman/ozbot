// Words on the screen that have to be right: jargon in plain words, the lens labels, the event lists, election night.
import test from "node:test";
import assert from "node:assert/strict";
import { glosses, glossLine, TERMS } from "../hub/glossary.js";
import { LENSES, price } from "../hub/ui/lens.js";
import { bigEvents, eventClock, eventPlace, storyKey } from "../hub/ui/shocks-ui.js";
import { whatCost } from "../hub/ui/chrome.js";
import { outputWords, srcLabel } from "../hub/ui/dom.js";
import { GOAL } from "../hub/goal.js";
import { HubGame } from "../hub/game.js";

test("jargon gets one plain sentence where it appears, and plain text gets none", () => {
  assert.match(glossLine("Reserve Bank lifts the cash rate 25 basis points to 5.25%"), /^Basis points: 100 basis points is one percentage point/);
  assert.match(glossLine("Leave it to the states, insurers and the automatic stabilisers."), /Automatic stabilisers: in a slump/);
  assert.match(glossLine("with the economy running hot (output gap 1.6%, inflation 1.4%)"), /Output gap:/);
  assert.match(glossLine("Bring down the Budget each May"), /It does not mean to cut it/);
  assert.equal(glossLine("Kurrajong Downs brings in 710 t of sorghum"), "");
  assert.equal(glossLine(""), ""); assert.equal(glossLine(undefined), "");
  assert.equal(glosses("basis points, output gap, spare capacity and a supply shock").length, 2, "never more than two notes under one item");
  for (const t of TERMS) assert.ok(t.plain.length < 200 && !/—/.test(t.plain), `${t.term} stays short`);
});

test("the Growth lens says what period it measures, and house prices read as money", () => {
  const g = LENSES.find((l) => l.id === "gsp");
  assert.equal(g.show(0.5, { month: 6 }), "+0.5% since the start");
  assert.equal(g.show(2.1, { month: 14 }), "+2.1% over the year");
  assert.equal(g.legend({ month: 3 }), "State growth since the game began");
  assert.equal(g.legend({ month: 12 }), "State growth over the year");
  assert.equal(price(1269), "$1.27M"); assert.equal(price(845), "$845k"); assert.equal(price(999.6), "$1.00M");
  for (const l of LENSES) if (l.id !== "off") assert.ok(l.legend, `${l.label} has a key`);
});

test("event lists put the worst first and never show a stuck countdown", () => {
  const ev = [
    { key: "a", tier: "minor", tone: "bad", stage: "active", startM: 9, monthsLeft: 1 },
    { key: "b", tier: "major", tone: "bad", stage: "active", startM: 2, monthsLeft: 3 },
    { key: "c", tier: "severe", tone: "bad", stage: "active", startM: 1, monthsLeft: 2, ongoing: true },
    { key: "d", tier: "major", tone: "good", stage: "active", startM: 8, monthsLeft: 0 },
    { key: "e", tier: "severe", tone: "bad", stage: "recovery", startM: 0, monthsLeft: 0 },
    { key: "f", tier: "major", tone: "bad", stage: "warning", startM: 10, monthsLeft: 6 },
  ];
  assert.deepEqual(bigEvents(ev).map((e) => e.key), ["c", "f", "d", "b"], "severe first, then the newest major; minor and finished ones are left out");
  assert.equal(eventClock(ev[2]), "ongoing"); assert.equal(eventClock(ev[1]), "3 mo"); assert.equal(eventClock(ev[3]), "easing"); assert.equal(eventClock(ev[5]), "starting");
  assert.equal(eventPlace({ id: "gfc", state: "NSW", place: "Sydney" }), "Worldwide");
  assert.equal(eventPlace({ id: "cyclone", state: "WA", place: "Broome" }), "Broome"); assert.equal(eventPlace({ id: "oil_shock", state: "national", place: "Australia" }), "National");
  // an open-ended drought in a live game is marked ongoing
  const g = new HubGame({ seed: 7, events: false });
  for (const e of g.events()) assert.equal(typeof e.ongoing, "boolean");
});

test("the same story with a new decimal counts as the same story", () => {
  const a = { kind: "rba", source: "Reserve Bank", headline: "Reserve Bank holds the cash rate at 3.00%" }, b = { ...a, headline: "Reserve Bank holds the cash rate at 3.25%" };
  assert.equal(storyKey(a), storyKey(b));
  assert.notEqual(storyKey(a), storyKey({ ...a, headline: "Reserve Bank cuts the cash rate to 3.00%" }));
});

test("election night names the test that cost the most months", () => {
  const u = GOAL.maxUnemployment;
  assert.equal(whatCost({ inflation: 40, jobs: 40, debt: 40 }, 40), "");
  assert.equal(whatCost({ inflation: 30, jobs: 9, debt: 40 }, 40), `What cost the most months: unemployment was over ${u}% in 31 of the 40 months, and inflation was outside the 2 to 3% band in 10 of the 40 months.`);
  assert.equal(whatCost({ inflation: 38, jobs: 40, debt: 20 }, 40), "What cost the most months: debt was over 45% of GDP in 20 of the 40 months.");
});

test("small labels: output against normal, and news sources", () => {
  assert.equal(outputWords(0), "Normal"); assert.equal(outputWords(0.12), "12% above normal"); assert.equal(outputWords(-0.3), "30% below normal"); assert.equal(outputWords(-1), "Shut (nothing produced)");
  assert.equal(srcLabel("economy"), "Economy"); assert.equal(srcLabel("Reserve Bank"), "Reserve Bank"); assert.equal(srcLabel(""), "");
});

test("the hub knows when the farm's district is on drought watch or in drought", () => {
  const g = new HubGame({ seed: 7, events: false });
  assert.equal(g.shocks.droughtAt("kurrajong"), null);
  g.shocks.s.drought.qldInland = { stage: 2, since: 0, key: null, low: 0 };
  assert.deepEqual(g.shocks.droughtAt("kurrajong"), { place: "the Darling Downs and inland Queensland", stage: "drought" });
  assert.equal(g.shocks.droughtAt("mine"), null);
});
