// Watch me play: OzBot plays itself. index.html?watch=1 starts it instead of the hub, so none of the hub's panels,
// saves or settings are ever created: everything here lives in memory and is gone when the page closes.
//
//   ?watch=1            start with no clicks, a different style each time
//   &style=<id>         decade | disasters | roadtrip | seasons (see STYLES)
//   &chapter=<n>        start at chapter n (1 is the first) and play on from there
//   &tv=1               inside the TV channel page: ignore keys and taps
//
// Messages to the page around it: { app: "watch", event: "ready" | "chapter" | "ended" | "failed", ... };
// from it: { app: "watch", do: "play" | "pause" }. Any key, tap, wheel or stick outside tv mode opens the normal game.
import { Director } from "./director.js";
import roadtrip from "./roadtrip.js";
import disasters from "./disasters.js";
import decade from "./decade.js";
import seasons from "./seasons.js";

const params = new URLSearchParams(typeof location === "undefined" ? "" : location.search);
export const watching = params.get("watch") === "1";
export const STYLES = { roadtrip, disasters, decade, seasons };
const CHANNEL = "https://woeman.github.io";

const CSS = `
.hub, #nav, #help, #fps, #toast, #hubToast, #fxLabels, #loading, .lil-gui { display: none !important; }
#vignette { opacity: .4; }
#labels { opacity: 0; transition: opacity .8s; }
#labels.on { opacity: 1; }
#labels .lbl:not(.lbl-state) { display: none !important; }
#labels .lbl-state { font-size: clamp(12px, 1.2vw, 26px); }
#labels .lbl-val { font-size: clamp(12px, 1.15vw, 25px); padding: .25em .7em; }
html, body { background: #000; cursor: none; }
#watchShade { position: fixed; inset: 0; background: #000; z-index: 40; pointer-events: auto; touch-action: none; }
#watchCap { position: fixed; left: 4.2vw; bottom: 6.5vh; z-index: 41; pointer-events: none; opacity: 0; max-width: min(80vw, 34em);
  font: 600 clamp(15px, 1.75vw, 34px)/1.25 "Cinzel", Georgia, serif; letter-spacing: .07em; color: #fbf3df; text-shadow: 0 1px 2px rgba(0,0,0,.75), 0 0 18px rgba(0,0,0,.6); }
`;

export function startWatch(oz) {
  const tv = params.get("tv") === "1", own = location.origin;
  let target = own;
  if (window.parent !== window) { try { void window.parent.location.href; } catch (e) { target = CHANNEL; } }   // a page we cannot read is another site: only the channel's is spoken to
  const say = (event, more = {}) => { try { window.parent.postMessage({ app: "watch", event, ...more }, target); } catch (e) { /* opened from disk: nobody to tell */ } };
  const fail = (reason) => { if (!fail.done) { fail.done = true; say("failed", { reason: String(reason) }); } };
  if (!oz || !oz.ready) { fail((document.getElementById("loading") || {}).textContent || "The map could not start"); return; }

  document.head.append(Object.assign(document.createElement("style"), { textContent: CSS }));
  const shade = Object.assign(document.createElement("div"), { id: "watchShade" });
  const cap = Object.assign(document.createElement("div"), { id: "watchCap" });
  document.body.append(shade, cap);

  const ids = Object.keys(STYLES), wanted = params.get("style");
  const style = STYLES[wanted] || STYLES[ids[Math.floor(Math.random() * ids.length)]];
  const first = Math.max(0, Math.min(style.chapters.length - 1, (parseInt(params.get("chapter"), 10) || 1) - 1));
  const seconds = Math.round(style.chapters.slice(first).reduce((a, c) => a + c.seconds, 0));

  let director;
  try {
    director = new Director(oz, { shade, cap, style, first,
      onReady: () => say("ready", { game: "ozbot", style: style.id, seconds }),
      onChapter: (title) => say("chapter", { title }),
      onEnded: () => say("ended") });
  } catch (e) { console.error(e); fail(e.message); return; }
  window.ozWatch = director;
  oz.renderer.domElement.addEventListener("webglcontextlost", () => fail("The 3D picture was lost"));
  director.onError = (e) => { console.error(e); fail(e.message); };

  window.addEventListener("message", (e) => {
    if ((e.origin !== CHANNEL && e.origin !== own) || !e.data || e.data.app !== "watch") return;
    if (e.data.do === "pause") director.pause(true);
    else if (e.data.do === "play") director.pause(false);
  });

  // Anything a player does opens the normal game (the channel handles its own keys and taps).
  const swallow = (e) => { e.stopImmediatePropagation(); if (e.cancelable && e.type !== "keydown") e.preventDefault(); };
  const leave = (e) => {
    if (e && e.type === "keydown" && (e.metaKey || e.ctrlKey || e.altKey || /^(Shift|Control|Alt|Meta|F\d+|CapsLock|Audio.*)$/.test(e.key))) return;   // full screen, volume and browser shortcuts
    if (leave.done) return; leave.done = true;
    const u = new URL(location.href); for (const k of ["watch", "style", "chapter", "tv"]) u.searchParams.delete(k);
    location.replace(u);
  };
  for (const type of ["keydown", "pointerdown", "wheel", "touchstart"]) window.addEventListener(type, (e) => { swallow(e); if (!tv) leave(e); }, { capture: true, passive: false });
  for (const type of ["pointermove", "keyup", "click", "gesturestart", "gesturechange"]) window.addEventListener(type, swallow, { capture: true, passive: false });
  if (!tv && navigator.getGamepads) director.onTick = () => { for (const g of navigator.getGamepads()) if (g && (g.buttons.some((b) => b.pressed) || g.axes.some((a) => Math.abs(a) > 0.6))) leave(); };

  director.start();
}
