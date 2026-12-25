// Bullwaddy Station on the hub's screen: the station's figures in the Tennant Creek site panel, and the
// full-screen frame that opens the station game itself. The game page (woeman/nt-station, opened with
// ?linked=1) and this file talk by postMessage; the messages are listed in that repo's js/linked/bridge.js.
// Music: the hub's radio (OzUI.radio, hub/theme/oz-ui.js) keeps playing while this frame is open, so the game page
// must not start music of its own when it is opened with ?linked=1. Its copy of oz-ui.js hands it the hub's radio
// when the two pages share a site (OzUI.framedByHub); when they do not (file://, another host) it should stay silent.
import { h, put, pct } from "../ui/dom.js";
import { money } from "../farm/screen.js";

// Where the playable station lives. A copy beside the hub (station/index.html, see tools/sync-station.sh)
// wins, so a downloaded hub works offline; otherwise the station's own public page is used.
const STATION_ONLINE = "https://woeman.github.io/nt-station/";
let stationUrl = (typeof window !== "undefined" && window.OZ_STATION_URL) || null;
if (typeof document !== "undefined" && !stationUrl) {
  // station/present.js exists only when a local copy does. A script tag is the one probe that also works from file://.
  const s = document.createElement("script");
  s.src = "station/present.js"; s.onload = () => { stationUrl = window.OZ_STATION_URL || "station/index.html"; }; s.onerror = () => { stationUrl = STATION_ONLINE; };
  document.head.append(s);
}
const url = () => stationUrl || STATION_ONLINE;
const count = (n) => Math.round(n).toLocaleString("en-AU");

/** The station section of the Tennant Creek site panel. */
export function stationPanel(game, { onPlay }) {
  const v = game.stationView(), d = v.status, r = v.report, rows = [];
  const row = (k, val) => rows.push(h("span", { text: k }), h("span", { class: "v", text: val }));
  if (!d) return [h("p", { class: "dim", text: "The station is not open yet." })];
  row("Country", `${count(d.km2)} sq km, ${d.waters} bores and waters`);
  row("Cattle", `${count(d.stock.head)} head, ${count(d.stock.breeders)} breeding cows`);
  row("Stocking", `${Math.round(d.stocking * 100)}% of what the waters carry`);
  row("Feed on hand", d.feedMonths >= 24 ? "More than two years" : `About ${Math.round(d.feedMonths)} months`);
  if (d.branding != null) row("Calves branded", `${Math.round(d.branding * 100)} for every 100 cows`);
  row("Darwin boats", d.boats === "Loading" ? `Loading at $${d.prices.boat.toFixed(2)} a kilo` : d.boats);
  row("Queensland store price", `$${d.prices.south.toFixed(2)} a kilo`);
  row("Cash at bank", money(d.cash));
  row("Bank debt", `${money(d.debt)} (the station's own loans, at ${pct(d.mortgageRate, 2)})`);
  row("Net worth", money(d.netWorth));
  row("Owned outright", pct(Math.min(1, d.equityRatio) * 100, 0));
  row("People employed", d.casual ? `${d.staff} and ${d.casual} contract musterers` : String(d.staff));
  if (r) {
    row(`Rain in ${r.month}`, `${r.weather.rain} mm (${r.weather.normal} is normal)`);
    if (r.output.volume.headSold > 0) row(`Cattle sold in ${r.month}`, count(r.output.volume.headSold));
    if (r.output.yearValue > 0) row("Output, yearly rate", money(r.output.yearValue));
  }
  if (d.drought) row("Season", "Drought declared");
  else if (!d.roadsOpen) row("Season", "The wet. Roads are cut");
  const state = v.failed ? "The station went into receivership. New owners take over next March."
    : v.waiting ? "The station year starts in March, as the wet ends. Until then you can look around, but its first month has not come."
    : v.mode === "player" ? "You are running the station."
    : "A manager is running the station. It reports to the economy every month.";
  const news = r && r.story.news.length ? [h("h3", { text: `On the station in ${r.month}` }), h("ul", { class: "log" }, r.story.news.slice(0, 3).map((t) => h("li", null, h("div", { class: "why", text: t }))))] : null;
  return [
    h("h3", { text: v.failed ? "When the receivers took over" : "The station today" }),
    v.failed ? h("p", { class: "ask", text: "The bank has put this station in the hands of receivers. Nothing is being produced. The figures below are how it stood when it failed." }) : null,
    h("div", { class: "kv" }, rows),
    news,
    h("h3", { text: "Play this business" }),
    h("button", { class: "primary", id: "playStation", disabled: v.failed, onclick: onPlay }, "Play the station"),
    h("p", { class: "dim small", text: `${state} When you finish a month on the station, the whole country moves on a month with you.` }),
  ];
}

/**
 * The station game in a frame over the map. hooks: game() the HubGame, afterMonth(result) redraws the hub
 * after a station month, changed() redraws after the station is opened or closed, toast(text).
 */
export function createStationScreen(hooks) {
  let box = null, frame = null, info = null, slow = null;
  // Two 3D scenes at once is a waste: the map stops drawing while the station covers it.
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
    // before its first month the station shows March while the map is still in January or February: say so, not two dates
    const early = hooks.game().stationView().waiting ? ` (the station opens in March: go back and run the map forward to March before finishing a month here)` : "";
    info.textContent = `${s.calendar.monthName} ${s.calendar.year} on the map${early} · Cash rate ${pct(n.cash, 2)} · Inflation ${pct(n.cpi)} · Dollar US${(n.aud * 100).toFixed(1)}¢`;
  }
  function onMessage(e) {
    if (!frame || e.source !== frame.contentWindow) return;
    const d = e.data, game = hooks.game(); if (!d || typeof d !== "object" || !d.kd) return;
    try {
      if (d.kd === "ready") { clearTimeout(slow); box.classList.add("ready"); post({ oz: "init", state: game.stationOpen() }); }
      else if (d.kd === "month-request") { const r = game.stationMonthRequest(); post(r.ok ? { oz: "month", economy: r.economy } : { oz: "blocked", reason: r.reason }); }
      else if (d.kd === "state") game.stationState(d.state);
      else if (d.kd === "month-done") { const r = game.stationMonthDone(d.state, d.report); setInfo(); hooks.afterMonth(r); }
      else if (d.kd === "exit") close();
    } catch (err) {
      console.error(err); hooks.toast("The station and the map fell out of step, so the station was handed back to its manager. Open it again to carry on.", 6000); close();
    }
  }
  function open() {
    if (box) return;
    const game = hooks.game(); game.stationOpen();
    info = h("span", { class: "info" });
    frame = h("iframe", { title: "Bullwaddy Station", allow: "autoplay; fullscreen", src: `${url()}${url().includes("?") ? "&" : "?"}linked=1` });
    box = h("div", { id: "farmPlay", class: "hub" },
      h("div", { class: "bar" }, h("b", { text: "Bullwaddy Station" }), info, h("button", { id: "stationBack", onclick: close }, "Back to the map")),
      h("div", { class: "wait" }, h("div", null, h("b", { text: "Opening the station…" }), h("p", { id: "stationSlow", hidden: true, text: "The station is taking a long time to load. It needs an internet connection unless this copy of OzBot came with the station in a folder called station. You can go back to the map and try again." }))),
      frame);
    document.body.append(box); setInfo();
    restMap(true);
    slow = setTimeout(() => { const p = document.getElementById("stationSlow"); if (p) p.hidden = false; }, 20000);
    window.addEventListener("message", onMessage);
    hooks.changed();
  }
  function close() {
    if (!box) return;
    clearTimeout(slow); window.removeEventListener("message", onMessage);
    box.remove(); box = frame = info = null;
    restMap(false);
    hooks.game().stationClose();
    hooks.changed();
  }
  return { open, close, get isOpen() { return !!box; }, get url() { return url(); } };
}
