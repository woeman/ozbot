// Scenarios on screen (the rules are in hub/scenarios/): the picker and the briefing on the welcome card, and the
// ending card that sets the player's result beside what Australia really did. The ending shares the #election
// overlay with Budget night, election night and the report card, so only one of them is ever up.
import { h, put, clear } from "./dom.js";
import { SCENARIOS, SCENARIO_BY_ID, shareLink, readLink, resultText } from "../scenarios/index.js";

const SEATS = {
  rba: { seats: { rba: "player", treasurer: "auto" }, you: "You are the Governor of the Reserve Bank", how: "You set the cash rate at eight Board meetings a year. An autopilot Treasurer runs the Budget.", go: "Start as Governor" },
  treasurer: { seats: { rba: "auto", treasurer: "player" }, you: "You are the Treasurer", how: "You deliver the Budget each May and act in emergencies. An autopilot Reserve Bank Board sets interest rates.", go: "Start as Treasurer" },
  both: { seats: { rba: "player", treasurer: "player" }, you: "You are the Treasurer and the Governor", how: "You set the cash rate at eight Board meetings a year, deliver the Budget each May and act in emergencies. The two have to work together here.", go: "Start in both seats" },
};
export const scenarioSeats = (def) => SEATS[def.seat] || SEATS.both;

const copy = (text, toast, ok) => (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
  .then(() => toast(ok), () => toast("This browser would not copy it: " + text, 9000));

/**
 * root: the #election overlay. game: () => HubGame. on: { start(id, { seed, observe }), back(), close(), welcome(),
 * report() or null }. Returns { link, tiles, briefing, check, show, isOpen }.
 */
export function createScenarioUi({ root, game, toast, on }) {
  /** What the page address asks for, read once: { id, seat, seed } or null. */
  const link = readLink(location.search, SCENARIO_BY_ID);
  const here = () => location.origin + location.pathname;

  // ---------------------------------------------------------------- the welcome card
  /** The six scenarios as tiles. pick(id) opens a briefing. */
  function tiles(pick) {
    return [
      h("p", { text: "Six moments when Australia's economy was tested. Each opens in its real year with the real numbers, the world behaves as it did, and you are scored against what the country actually achieved." }),
      h("div", { class: "sc-tiles" }, SCENARIOS.map((d) => h("button", { class: "sc-tile", "data-scenario": d.id, onclick: () => pick(d.id) },
        h("span", { class: "si", "aria-hidden": "true" }, d.icon), h("span", { class: "t", text: d.title }), h("span", { class: "y", text: d.years }), h("span", { class: "s", text: d.tagline })))),
    ];
  }
  /** One scenario's briefing: where the country stands, the tests, the seat, and the way in. */
  function briefing(id, { back, seed }) {
    const d = SCENARIO_BY_ID[id], S = scenarioSeats(d), n = d.tests.length, need = d.need ?? n;
    const years = Math.round(d.months / 12 * 10) / 10;
    return [
      h("div", { class: "sc-head" }, h("span", { class: "si", "aria-hidden": "true" }, d.icon),
        h("div", null, h("div", { class: "el-kicker", text: `Scenario · ${d.years}` }), h("h2", { text: d.title }))),
      h("div", { class: "sc-cols" },
        h("div", { class: "sc-story" }, d.briefing.map((t) => h("p", { text: t }))),
        h("div", { class: "sc-side" },
          h("h3", { text: d.goalTitle }),
          h("ul", { class: "sc-tests" }, d.tests.map((t) => h("li", null, h("b", { text: t.label }), h("span", { text: t.target })))),
          h("p", { class: "small", text: need < n ? `Pass ${need} of the ${n} tests to win. The game runs for ${d.months} months (about ${years} years).` : `Pass all ${n} tests to win. The game runs for ${d.months} months (about ${years} years).` }),
          h("p", { class: "small" }, h("b", { text: S.you + ". " }), S.how))),
      h("div", { class: "row sc-go" },
        h("button", { id: "scBack", onclick: back }, "All scenarios"),
        h("span", { class: "grow" }),
        h("button", { id: "scLink", title: "Copy a link that opens this scenario", onclick: () => copy(shareLink(here(), id, { seed }), toast, seed ? "Link copied. It opens this scenario in the same world." : "Link copied. It opens this scenario.") }, "Copy link"),
        h("button", { id: "scWatch", title: "Both seats on autopilot. Watch how it copes.", onclick: () => on.start(id, { seed, observe: true }) }, "Watch the autopilot try"),
        h("button", { class: "primary", id: "scStart", onclick: () => on.start(id, { seed }) }, S.go)),
    ];
  }

  // ---------------------------------------------------------------- the ending
  const isOpen = () => !root.hidden;
  function shut() { root.hidden = true; clear(root); }
  /** The ending card. Also the "Scenario result" menu item, which shows the tests so far while the game is running. */
  function show() {
    const g = game(), r = g && g.scenarioResult(); if (!r) return false;
    const d = g.scenario.def, watching = g.snap.seats.rba !== "player" && g.snap.seats.treasurer !== "player";
    const url = shareLink(here(), r.id, { seed: g.seed });
    const done = () => { shut(); on.close(); };
    const head = !r.over ? "The story so far" : r.result === "won" ? (watching ? "The autopilot passed" : "You passed") : watching ? "The autopilot fell short" : "Not this time";
    put(clear(root), h("div", { class: "card wide sc-end", role: "dialog", "aria-label": "Scenario result" },
      h("div", { class: "el-kicker", text: `Scenario · ${r.title} · ${r.years}` }),
      h("div", { class: "rc-top" }, h("div", { class: "rc-grade g" + r.grade, text: r.grade, title: `${r.passed} of ${r.tests.length} tests passed` }),
        h("div", null, h("h2", { text: head }), h("div", { class: "rc-verdict", text: `${r.passed} of ${r.tests.length} tests passed · ${r.need} needed` }), h("p", { class: "small", text: r.summary }))),
      h("table", { class: "sc-table" },
        h("thead", null, h("tr", null, h("th", { text: "Test" }), h("th", { text: watching ? "The autopilot" : "You" }), h("th", { text: "Target" }), h("th", { text: "Australia" }))),
        h("tbody", null, r.tests.map((t) => h("tr", { class: t.ok ? "ok" : "no" },
          h("td", null, h("span", { class: "mk", "aria-hidden": "true" }, t.ok ? "✓" : "✕"), t.label), h("td", null, h("b", { text: t.value })), h("td", { text: t.target }), h("td", { text: t.real || "" }))))),
      r.over ? [
        h("h3", { text: "What really happened" }), d.real.map((t) => h("p", { class: "small", text: t })),
        h("h3", { text: "The lesson" }), h("p", { class: "sc-lesson", text: r.lesson }),
      ] : h("p", { class: "small dim", text: "The tests close when the scenario ends. What really happened is told then." }),
      h("div", { class: "row", style: "justify-content:center;margin-top:16px;flex-wrap:wrap" },
        h("button", { class: "primary", id: "scenarioOk", onclick: done }, r.over ? "Keep playing" : "Back to the map"),
        h("button", { id: "scenarioAgain", title: "The same scenario in the same world", onclick: () => { shut(); on.start(r.id, { seed: g.seed, observe: false }); } }, r.over ? "Try again" : "Start again"),
        h("button", { id: "scenarioMore", onclick: () => { shut(); on.welcome(); } }, "Other scenarios"),
        h("button", { id: "scenarioCopy", title: "Your result and a link to the same world, as text", onclick: () => copy(resultText(r, url), toast, "Result copied, with a link to the same world. Paste it anywhere.") }, r.over ? "Copy my result" : "Copy link"),
        r.over && on.report ? h("button", { id: "scenarioReport", onclick: () => { shut(); on.report(); } }, "Full report card") : null)));
    root.hidden = false;
    root.querySelector("#scenarioOk").focus();
    return true;
  }
  /**
   * Show the ending once, in the month the scenario finishes. live: false just after a load, when a finished
   * scenario is only marked as seen. Returns true when the card is now on screen.
   */
  function check(live) {
    const g = game(), run = g && g.scenario;
    if (!run || !run.over || run.s.seen) return false;
    run.s.seen = true;
    return live ? show() : false;
  }
  return { link, tiles, briefing, check, show, isOpen, close: shut };
}
