// Mountainside on the hub's screen: the company's figures in the Jindabyne site panel, and the full-screen frame
// that opens the game itself. The game page (woeman/Mountainside, opened with ?linked=1) and this file talk by
// postMessage; the messages are listed in that repo's v2/src/linked/bridge.js.
// Music: the hub's radio (OzUI.radio, hub/theme/oz-ui.js) keeps playing while this frame is open, so the game page
// must not start music of its own when it is opened with ?linked=1. Its copy of oz-ui.js hands it the hub's radio
// when the two pages share a site (OzUI.framedByHub); when they do not (file://, another host) it should stay silent.
import { h, pct } from "../ui/dom.js";
import { money } from "../farm/screen.js";

// Where the playable game lives. A copy beside the hub (mountain/index.html, see tools/sync-mountain.sh) wins, so
// a downloaded hub works offline; otherwise the game's public page is tried.
const GAME_ONLINE = "https://woeman.github.io/Mountainside/v2/dist/index.html";
let gameUrl = (typeof window !== "undefined" && window.OZ_MOUNTAIN_URL) || null;
if (typeof document !== "undefined" && !gameUrl) {
  // mountain/present.js exists only when a local copy does. A script tag is the one probe that also works from file://.
  const s = document.createElement("script");
  s.src = "mountain/present.js"; s.onload = () => { gameUrl = window.OZ_MOUNTAIN_URL || "mountain/index.html"; }; s.onerror = () => { gameUrl = GAME_ONLINE; };
  document.head.append(s);
}
const count = (n) => Math.round(n).toLocaleString("en-AU");

/** The company's section of the Jindabyne site panel. */
export function mountainPanel(game, { onPlay }) {
  const v = game.mountainView(), d = v.status, r = v.report, rows = [];
  const row = (k, val) => rows.push(h("span", { text: k }), h("span", { class: "v", text: val }));
  if (!d) return [h("h3", { text: "The company today" }), h("p", { class: "dim", text: v.failedToLoad ? "Jindabyne could not be loaded in this copy of OzBot, so the developer is running on its baseline." : "Loading Jindabyne: its hills, its 3,600 buildings and a library of simulated fires and storms. A few seconds." })];
  row("Cash at bank", money(d.cash));
  row("Bank debt", `${money(d.debt)} (the company's construction loans, at ${pct(d.loanRate, 2)})`);
  row("Net worth", money(d.netWorth));
  row("Debt as a share of assets", pct(d.gearing * 100, 0));
  row("Projects under way", d.projects.length ? d.projects.map((p) => `${p.name}: ${p.units} × ${p.type.toLowerCase()}${p.stage === "approval" ? " (awaiting approval)" : ` (${Math.round(p.progress * 100)}% built)`}`).join("; ") : "None");
  row("Homes built so far", count(d.dwellingsBuilt));
  if (d.unsold) row("Finished and for sale", count(d.unsold));
  if (d.held) row("Buildings kept for rent", `${count(d.held)}, worth ${money(d.heldValue)}`);
  row("Median house price in town", money(d.medianPrice));
  row("Weekly rent", `$${count(d.rentWk)}`);
  row("Visitors this month", count(d.tourists));
  row("Homes with no insurance", pct(d.protectionGap * 100, 0));
  row("Season outlook", d.enso);
  if (d.rescues) row("Times rescued by investors", String(d.rescues));
  const state = !v.ready ? "Jindabyne is still loading. You can play it in a moment."
    : v.mode === "player" ? "You are running the company."
    : "A manager is running the company. It reports to the economy every month.";
  const dis = r && r.disasters && r.disasters.length ? r.disasters.map((x) => `${x.title}: ${money(x.damage)} of damage to ${count(x.properties)} properties.`) : [];
  const news = r ? [...dis, ...r.story.news].slice(0, 3) : [];
  return [
    h("h3", { text: "The company today" }),
    h("div", { class: "kv" }, rows),
    news.length ? [h("h3", { text: `In Jindabyne in ${r.month}` }), h("ul", { class: "log" }, news.map((t) => h("li", null, h("div", { class: "why", text: t }))))] : null,
    h("h3", { text: "Play this business" }),
    h("button", { class: "primary", id: "playMountain", disabled: !v.ready, onclick: onPlay }, "Play Mountainside"),
    h("p", { class: "dim small", text: `${state} Time runs by the day there. Each time a month ends in Jindabyne, the whole country moves on a month with you. Its insurers and its Mutual stay in Jindabyne: the national economy only hears how many homes are uninsured and what disasters cost.` }),
  ];
}

/**
 * The game in a frame over the map. hooks: game() the HubGame, afterMonth(result) redraws the hub after a month
 * played in Jindabyne, changed() redraws after the game is opened or closed, toast(text).
 */
export function createMountainScreen(hooks) {
  let box = null, frame = null, info = null, slow = null, leaving = null;
  // Two 3D scenes at once is a waste: the map stops drawing while Jindabyne covers it.
  let mapRender = null;
  const restMap = (rest) => {
    const r = window.oz && window.oz.renderer; if (!r) return;
    // window.oz.paused stops the whole map loop (map/src/main.js), not just its drawing.
    window.oz.paused = !!rest;
    if (rest && !mapRender) { mapRender = r.render; r.render = () => {}; }
    else if (!rest && mapRender) { r.render = mapRender; mapRender = null; }
  };
  const post = (msg) => { try { frame.contentWindow.postMessage(msg, "*"); } catch (e) { /* the frame went away */ } };
  function setInfo() {
    if (!info) return;
    const s = hooks.game().snap, n = s.national;
    info.textContent = `${s.calendar.monthName} ${s.calendar.year} on the map · Cash rate ${pct(n.cash, 2)} · Inflation ${pct(n.cpi)} · Dollar US${(n.aud * 100).toFixed(1)}¢`;
  }
  function onMessage(e) {
    if (!frame || e.source !== frame.contentWindow) return;
    const d = e.data, game = hooks.game(); if (!d || typeof d !== "object" || !d.ms) return;
    try {
      if (d.ms === "ready") { clearTimeout(slow); box.classList.add("ready"); post({ oz: "init", state: game.mountainOpen() }); }
      else if (d.ms === "month-request") { const r = game.mountainMonthRequest(); post(r.ok ? { oz: "month", economy: r.economy } : { oz: "blocked", reason: r.reason }); }
      else if (d.ms === "month-done") { const r = game.mountainMonthDone(d.state, d.report); setInfo(); hooks.afterMonth(r); }
      else if (d.ms === "state") { if (d.state) game.mountainState(d.state); finish(); }
      else if (d.ms === "exit") close();
    } catch (err) {
      console.error(err); hooks.toast("Jindabyne and the map fell out of step, so the company was handed back to its manager. Open it again to carry on.", 6000); finish();
    }
  }
  function open() {
    if (box) return;
    const game = hooks.game(); if (!game.mountainView().ready) return;
    info = h("span", { class: "info" });
    const url = gameUrl || GAME_ONLINE;
    frame = h("iframe", { title: "Mountainside", allow: "autoplay; fullscreen", src: `${url}${url.includes("?") ? "&" : "?"}linked=1` });
    box = h("div", { id: "mountainPlay", class: "hub subPlay" },
      h("div", { class: "bar" }, h("b", { text: "Mountainside" }), info, h("button", { id: "mountainBack", onclick: close }, "Back to the map")),
      h("div", { class: "wait" }, h("div", null, h("b", { text: "Opening Jindabyne…" }), h("p", { text: "The game builds 90 km of real landscape, so the first load takes a little while." }), h("p", { id: "mountainSlow", hidden: true, text: "This is taking a long time. Mountainside needs to be in a folder called mountain beside this copy of OzBot, or to have its own public page. You can go back to the map and try again." }))),
      frame);
    document.body.append(box); setInfo();
    restMap(true);
    slow = setTimeout(() => { const p = document.getElementById("mountainSlow"); if (p) p.hidden = false; }, 45000);
    window.addEventListener("message", onMessage);
    hooks.changed();
  }
  /** Ask the page for the company as it stands (the player may be part-way through a month), then close. */
  function close() {
    if (!box || leaving) return;
    if (!box.classList.contains("ready")) return finish();
    post({ oz: "leaving" });
    const back = box.querySelector("#mountainBack"); if (back) { back.textContent = "Leaving…"; back.disabled = true; }   // the page can take a moment to answer
    leaving = setTimeout(finish, 2500); // the page did not answer: close with the last month it reported
  }
  function finish() {
    if (!box) return;
    clearTimeout(slow); clearTimeout(leaving); leaving = null; window.removeEventListener("message", onMessage);
    box.remove(); box = frame = info = null;
    restMap(false);
    hooks.game().mountainClose();
    hooks.changed();
  }
  return { open, close, finish, get isOpen() { return !!box; }, get url() { return gameUrl || GAME_ONLINE; } };
}
