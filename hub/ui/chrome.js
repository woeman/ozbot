// The hub's standing furniture from the shared kit (hub/theme/oz-ui.js): the goal pendant under the top bar,
// the radio in the top bar, and the election-night card. All of it is drawn when something changes (a month,
// a decision), never per frame.
import { h, put, clear } from "./dom.js";
import { OzUI } from "../theme/oz-ui.js";
import { STATIONS, AMBIENCE } from "../radio/stations.js";
import { GOAL, monthCheck } from "../goal.js";

const GOAL_STORE = "ozbot.hub.goal.v1";

/** The goal, always in view. host: the #goal element. game: () => HubGame. Call update() whenever the game changes. */
export function createGoalBar(host, { game, observing }) {
  const bar = OzUI.goal(host, { kicker: "Your goal", title: "", why: "", icon: "★" });
  const box = bar.el, q = (s) => box.querySelector(s);
  const chips = h("div", { class: "goal-chips" }), note = h("p", { class: "goal-note" }), more = h("span", { class: "goal-more", "aria-hidden": "true" });
  q(".oz-goal__title").after(chips); q(".oz-goal__why").before(note); box.append(more);
  box.setAttribute("tabindex", "0"); box.setAttribute("role", "button"); box.id = "goalBar";
  let open = false;
  try { open = JSON.parse(localStorage.getItem(GOAL_STORE) || "{}").open === true; } catch (e) { /* storage blocked */ }
  const paint = () => { box.classList.toggle("is-collapsed", !open); box.setAttribute("aria-expanded", String(open)); more.textContent = open ? "Hide ▴" : "▾"; box.title = open ? "Click to fold the goal away" : "Your goal. Click for the details."; };
  // OzUI.goal toggles the class itself on a click; this runs after it and makes the choice stick
  box.addEventListener("click", () => { open = !open; paint(); try { localStorage.setItem(GOAL_STORE, JSON.stringify({ open })); } catch (e) { /* fine */ } });
  box.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); box.click(); } });
  paint();
  let sig = "";
  function update() {
    const g = game(); if (!g) return;
    const s = g.goal(), seats = g.snap.seats, both = seats.rba === "player" && seats.treasurer === "player";
    const mine = !observing() && (seats.rba === "player" || seats.treasurer === "player");
    const role = both ? "Governor and Treasurer" : seats.rba === "player" ? "Governor" : "Treasurer";
    const kicker = mine ? "Your goal" : "The government's goal";
    const why = (mine ? `You are ${role}. ` : "Both seats are on autopilot; this is its scorecard. ") + s.why;
    const next = JSON.stringify([kicker, s.title, s.label, s.status, s.value, s.note, s.targets.map((t) => [t.value, t.ok])]);
    if (next === sig) return;
    sig = next;
    bar.set({ kicker, title: s.title, why, icon: s.status === "won" ? "✓" : s.status === "lost" ? "✕" : "★" });
    bar.update({ value: s.value, label: s.label, status: s.status });
    note.textContent = s.note || "";
    put(clear(chips), s.targets.map((t) => h("span", { class: "goal-chip" + (t.ok ? "" : " off"), title: `${t.label} ${t.value}: ${t.word}. Target ${t.target}.` },
      h("i", { class: "lamp " + (t.ok ? "ok" : "warn"), "aria-hidden": "true" }), h("span", { class: "k", text: t.label }), h("b", { text: t.value.replace(" of GDP", "") }), h("span", { class: "t", text: `${t.word} (target ${t.target})` }))));
  }
  /** Draw the eye to the goal (a new game has just begun). */
  function pulse() { box.classList.remove("pulse"); void box.offsetWidth; box.classList.add("pulse"); }
  return { el: box, update, pulse, get open() { return open; } };
}

/** The one radio, in the top bar. Silent under automation (?quiet, ?mute or a driven browser) so tests make no sound and fetch no music. */
export function mountRadio(host) {
  const radio = OzUI.radio, params = new URLSearchParams(location.search);
  radio.configure({ stations: STATIONS, hub: true });
  radio.setAmbienceSources(AMBIENCE);
  if (navigator.webdriver || params.has("quiet") || params.has("mute")) radio.mute(true);
  radio.mount(host);
  radio.host = host;
  return radio;
}

/** Election night. root: the #election element. s: the goal state at the election. */
export function showElection(root, g, s, { onClose, onNew }) {
  const rows = g.history.filter((r) => r.date > g.goalInfo.start && r.date <= GOAL.election), n = rows.length || 1;
  const checks = rows.map(monthCheck), inBand = checks.filter((c) => c.inflation).length, jobs = checks.filter((c) => c.jobs).length, peak = Math.max(...rows.map((r) => r.debtGDP), 0);
  const head = s.result === "landslide" ? "Returned in a landslide" : s.result === "returned" ? "The government is returned" : "The government is voted out";
  const line = s.result === "out" ? `The country wanted ${GOAL.need} good months and got ${s.good}. A new term starts anyway: you can keep governing, or start again.`
    : s.result === "landslide" ? "Steady prices, plenty of jobs and sound books. Voters noticed." : `You delivered the ${GOAL.need} good months the country asked for, with ${s.good - GOAL.need} to spare.`;
  const close = () => { root.hidden = true; clear(root); onClose(); };
  put(clear(root), h("div", { class: "card", role: "dialog", "aria-label": "Election night" },
    h("div", { class: "el-kicker", text: "Election night · May 2030" }),
    h("h2", { text: head }),
    h("div", { class: "el-count", text: String(s.good) }), h("div", { class: "dim", text: `good months out of ${n} (${GOAL.need} needed, ${GOAL.landslide} for a landslide)` }),
    h("div", { class: "el-stats" },
      h("div", null, h("b", { text: `${inBand} of ${n}` }), "months inflation in the band"),
      h("div", null, h("b", { text: `${jobs} of ${n}` }), "months unemployment at 5% or lower"),
      h("div", null, h("b", { text: `${Math.round(peak)}%` }), "peak debt, share of GDP")),
    h("p", { text: line }),
    h("div", { class: "row", style: "justify-content:center;margin-top:16px" },
      h("button", { class: "primary", id: "electionOk", onclick: close }, "Keep governing"),
      h("button", { onclick: () => { close(); onNew(); } }, "New game"))));
  root.hidden = false;
  root.querySelector("#electionOk").focus();
}
