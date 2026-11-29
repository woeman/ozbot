// Entry for dist/advisors.js: the advisory team. Loaded after dist/hub.js; waits for the hub, adds its
// own styles, and starts. The 3D stage is a second file (dist/advisors-3d.js) fetched afterwards.
import css from "./advisors.css";
import { startAdvisors } from "./panel.js";

const base = (document.currentScript && document.currentScript.src) || new URL("dist/advisors.js", document.baseURI).href;
function boot(tries = 0) {
  if (window.hub && window.oz && window.oz.ready) {
    document.head.append(Object.assign(document.createElement("style"), { id: "advisers-css", textContent: css }));
    try { startAdvisors({ hub: window.hub, oz: window.oz, base }); } catch (e) { console.error("The advisers could not start:", e); }
  } else if (tries < 600) setTimeout(() => boot(tries + 1), 200);
}
boot();
