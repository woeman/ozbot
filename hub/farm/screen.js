// Kurrajong Downs on the hub's screen: the farm's figures in the Dalby site panel, and the full-screen
// frame that opens the farm game itself. The game page (woeman/kurrajong-downs, opened with ?linked=1)
// and this file talk by postMessage; the messages are listed in that repo's js/linked/bridge.js.
// Music: the hub's radio (OzUI.radio, hub/theme/oz-ui.js) keeps playing while this frame is open, so the game page
// must not start music of its own when it is opened with ?linked=1. Its copy of oz-ui.js hands it the hub's radio
// when the two pages share a site (OzUI.framedByHub); when they do not (file://, another host) it should stay silent.
import { h, put, pct } from "../ui/dom.js";

// Where the playable farm lives. A copy beside the hub (farm/index.html, see tools/sync-farm.sh) wins,
// so a downloaded hub works offline; otherwise the farm's own public page is used.
const FARM_ONLINE = "https://woeman.github.io/kurrajong-downs/";
let farmUrl = (typeof window !== "undefined" && window.OZ_FARM_URL) || null;
if (typeof document !== "undefined" && !farmUrl) {
  // farm/present.js exists only when a local copy does. A script tag is the one probe that also works from file://.
  const s = document.createElement("script");
  s.src = "farm/present.js"; s.onload = () => { farmUrl = window.OZ_FARM_URL || "farm/index.html"; }; s.onerror = () => { farmUrl = FARM_ONLINE; };
  document.head.append(s);
}

const MINUS = "−";
export const money = (n) => {
  const a = Math.abs(n), s = n < -0.5 ? MINUS : "";
  if (a >= 1e6) return `${s}$${(a / 1e6).toFixed(2)}M`;
  if (a >= 1e4) return `${s}$${Math.round(a / 1e3)}k`;
  return `${s}$${Math.round(a).toLocaleString("en-AU")}`;
};
const count = (n) => Math.round(n).toLocaleString("en-AU");

/** The farm section of the Dalby site panel. */
export function farmPanel(game, { onPlay }) {
  const v = game.farmView(), d = v.status, r = v.report, rows = [];
  const row = (k, val) => rows.push(h("span", { text: k }), h("span", { class: "v", text: val }));
  if (!d) return [h("p", { class: "dim", text: "The farm is not open yet." })];
  row("Cash at bank", money(d.cash));
  row("Bank debt", `${money(d.debt)} (the farm's own loans, at ${pct(d.mortgageRate, 2)})`);
  row("Net worth", money(d.netWorth));
  row("Owned outright", pct(d.equityRatio * 100, 0));
  row(d.stock.breederName, count(d.stock.breeders));
  if (d.stock.young) row(d.stock.youngName, count(d.stock.young));
  row("In the ground", d.inGround.length ? d.inGround.map((c) => `${c.crop} ${count(c.ha)} ha`).join(", ") : "Nothing sown");
  if (d.grainStored > 0) row("Grain in the silos", `${count(d.grainStored)} t`);
  if (d.prices && d.prices.cottonBale) row("Cotton at the gin", `$${count(d.prices.cottonBale)} a bale`);
  if (d.prices && d.prices.weaner) row("Weaners at the saleyards", `$${count(d.prices.weaner)} a head`);
  row("People employed", String(d.staff));
  if (r) {
    row(`Rain in ${r.month}`, `${r.weather.rain} mm (${r.weather.normal} is normal)`);
    if (r.output.yearValue > 0) row("Output, yearly rate", money(r.output.yearValue));
  }
  if (d.drought) row("Season", "Drought declared");
  const state = v.failed ? "The farm went into receivership. New owners take over next March."
    : v.waiting ? "The farm's year starts in March. Until then you can look around, but its first month has not come."
    : v.mode === "player" ? "You are running the farm."
    : "A manager is running the farm. It reports to the economy every month.";
  const news = r && r.story.news.length ? [h("h3", { text: `On the farm in ${r.month}` }), h("ul", { class: "log" }, r.story.news.slice(0, 3).map((t) => h("li", null, h("div", { class: "why", text: t }))))] : null;
  return [
    h("h3", { text: v.failed ? "When the receivers took over" : "The farm today" }),
    v.failed ? h("p", { class: "ask", text: "The bank has put this farm in the hands of receivers. Nothing is being produced. The figures below are how it stood when it failed." }) : null,
    h("div", { class: "kv" }, rows),
    news,
    h("h3", { text: "Play this business" }),
    h("button", { class: "primary", id: "playFarm", disabled: v.failed, onclick: onPlay }, "Play the farm"),
    h("p", { class: "dim small", text: `${state} When you finish a month on the farm, the whole country moves on a month with you.` }),
  ];
}

/**
 * The farm game in a frame over the map. hooks: game() the HubGame, afterMonth(result) redraws the hub
 * after a farm month, changed() redraws after the farm is opened or closed, toast(text).
 */
export function createFarmScreen(hooks) {
  let box = null, frame = null, info = null, slow = null;
  // Two 3D scenes at once is a waste: the map stops drawing while the farm covers it.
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
    // before its first month the farm shows March while the map is still in January or February: say so, not two dates
    const early = hooks.game().farmView().waiting ? ` (the farm opens in March: go back and run the map forward to March before finishing a month here)` : "";
    info.textContent = `${s.calendar.monthName} ${s.calendar.year} on the map${early} · Cash rate ${pct(n.cash, 2)} · Inflation ${pct(n.cpi)} · Dollar US${(n.aud * 100).toFixed(1)}¢`;
  }
  function onMessage(e) {
    if (!frame || e.source !== frame.contentWindow) return;
    const d = e.data, game = hooks.game(); if (!d || typeof d !== "object" || !d.kd) return;
    try {
      if (d.kd === "ready") { clearTimeout(slow); box.classList.add("ready"); post({ oz: "init", state: game.farmOpen() }); }
      else if (d.kd === "month-request") { const r = game.farmMonthRequest(); post(r.ok ? { oz: "month", economy: r.economy } : { oz: "blocked", reason: r.reason, economy: r.economy }); }
      else if (d.kd === "state") game.farmState(d.state);
      else if (d.kd === "month-done") { const r = game.farmMonthDone(d.state, d.report); setInfo(); hooks.afterMonth(r); }
      else if (d.kd === "exit") close();
    } catch (err) {
      console.error(err); hooks.toast("The farm and the map fell out of step, so the farm was handed back to its manager. Open it again to carry on.", 6000); close();
    }
  }
  function open() {
    if (box) return;
    const game = hooks.game(); game.farmOpen();
    info = h("span", { class: "info" });
    frame = h("iframe", { title: "Kurrajong Downs", allow: "autoplay; fullscreen", src: `${farmUrl || FARM_ONLINE}${(farmUrl || FARM_ONLINE).includes("?") ? "&" : "?"}linked=1` });
    box = h("div", { id: "farmPlay", class: "hub" },
      h("div", { class: "bar" }, h("b", { text: "Kurrajong Downs" }), info, h("button", { id: "farmBack", onclick: close }, "Back to the map")),
      h("div", { class: "wait" }, h("div", null, h("b", { text: "Opening the farm…" }), h("p", { id: "farmSlow", hidden: true, text: "The farm is taking a long time to load. It needs an internet connection unless this copy of OzBot came with the farm in a folder called farm. You can go back to the map and try again." }))),
      frame);
    document.body.append(box); setInfo();
    restMap(true);
    slow = setTimeout(() => { const p = document.getElementById("farmSlow"); if (p) p.hidden = false; }, 20000);
    window.addEventListener("message", onMessage);
    hooks.changed();
  }
  function close() {
    if (!box) return;
    clearTimeout(slow); window.removeEventListener("message", onMessage);
    box.remove(); box = frame = info = null;
    restMap(false);
    hooks.game().farmClose();
    hooks.changed();
  }
  return { open, close, get isOpen() { return !!box; }, get url() { return farmUrl || FARM_ONLINE; } };
}
