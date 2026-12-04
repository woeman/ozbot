// The hub's weather driver: reads the game (month, the Pacific, the economy's weather zones, the shocks under way),
// turns it into named regional patterns (patterns.js) and feeds them to the map's weather layer, so what the engine
// says is happening is what the map shows: a drought clears the sky, raises dust and parches the paint; flood rain
// piles up storm cloud; a heatwave shimmers; a thin snow season leaves the Alps half bare.
//
//   startWeather(oz)                    called once from hub/main.js after the hub has started
//   window.ozWeatherSummary()           -> { month, season: { key, name, icon }, headline, regions: [{ name, regime, label, icon, note, lon, lat, rLon, rLat }] }
//                                          (regions sorted most newsworthy first; the hub's badge renders it)
//   window "oz:weather" event           fired with that summary whenever it changes
//   window.OzUI?.radio?.ambience(k, l)  set about twice a second from the weather under the camera when zoomed in:
//                                          "storm" / "rain" under wet weather, "fire" near an active bushfire, else null
// It needs no hook in the hub's screen code: it wraps oz.recolour(), which the hub already calls after every month,
// and looks again twice a second for anything that changed in between (a test event, a loaded game).
import { weatherPatterns, summarise, ambienceAt, REGIMES } from "./patterns.js";
import { toLonLat } from "../../map/src/geo.js";

const smoothstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function startWeather(oz, getGame = () => (window.hub ? window.hub.game : null)) {
  if (!oz || !oz.weather || !oz.weather.setPatterns) return null;
  let p = null, key = null, shocks = [], sent = "", summary = null, pinned = null;

  function read() {
    let month = Math.floor(oz.S.lighting.month) || 1, enso = 0, zones = null, id = "map:" + month; shocks = [];
    const g = getGame();
    if (g && g.snap) {
      try {
        month = +String(g.snap.date).slice(5) || month;
        enso = g.shocks.s.enso.phase || 0;
        zones = g.eco.ms.weather.zones;
        shocks = g.visuals() || [];
        id = g.seed + ":" + g.snap.month + ":" + enso + ":" + shocks.map((s) => s.key + s.stage + Math.round(s.lon * 10) + Math.round(s.lat * 10)).join(",");
      } catch (e) { /* a game mid-load: fall back to the calendar */ }
    }
    return { id, input: { month, enso, zones, shocks } };
  }
  /** Recompute the patterns if the game has moved on. Returns true when the map was given new ones. */
  function refresh() {
    const r = pinned ? { id: "pin:" + JSON.stringify(pinned), input: pinned } : read();
    if (pinned) shocks = pinned.shocks || [];
    if (r.id === key) return false;
    key = r.id;
    p = weatherPatterns(r.input);
    oz.weather.setPatterns(p);
    const s = summarise(p);
    s.regions.sort((a, b) => REGIMES[b.regime].rank - REGIMES[a.regime].rank);
    summary = s;
    try { window.dispatchEvent(new CustomEvent("oz:weather", { detail: s })); } catch (e) { /* no DOM events: nothing listens */ }
    return true;
  }
  // the hub repaints the map after each month: make sure the patterns are the new month's before it does
  const paint = oz.recolour;
  oz.recolour = () => { try { refresh(); } catch (e) { console.warn("weather", e); } paint(); };

  function ambience() {
    const radio = window.OzUI && window.OzUI.radio;
    if (!radio || typeof radio.ambience !== "function") return;
    if (oz.paused) { sent = ""; return; }                       // a business game is on screen: its own sound bed rules
    let kind = null, level = 0;
    const v = oz.viewCentre ? oz.viewCentre() : null;
    if (v && p && v.dist < 1500) {
      const near = 1 - smoothstep(450, 1500, v.dist), [lon, lat] = toLonLat(v.x, v.z);
      const fire = ambienceAt(p, lon, lat, shocks);
      if (fire.kind === "fire") { kind = "fire"; level = fire.level * (0.4 + 0.6 * near); }
      else {
        const sky = oz.weather.sampleAt(v.x, v.z);                // what the map is actually drawing overhead
        if (sky.storm > 0.4 && sky.cloud > 0.2) { kind = "storm"; level = Math.min(1, sky.storm * 1.1) * near; }
        else if (sky.wet > 0.2 || (sky.cloud > 0.55 && sky.storm > 0.15)) { kind = "rain"; level = Math.min(1, 0.35 + Math.max(sky.wet, sky.storm) * 0.7) * near; }
      }
      if (level < 0.06) { kind = null; level = 0; }
    }
    const tag = kind + ":" + Math.round(level * 12);
    if (tag === sent) return;
    sent = tag;
    try { radio.ambience(kind, +level.toFixed(2)); } catch (e) { /* the radio is cosmetic */ }
  }

  refresh(); paint();
  const timer = setInterval(() => {
    try { if (refresh()) paint(); ambience(); } catch (e) { console.warn("weather", e); }
  }, 500);

  window.ozWeatherSummary = () => { if (!summary) refresh(); return summary; };
  // preview({ month, enso, zones, shocks }) pins a made-up situation on the map (demos, screenshots); preview(null) returns to the game
  const preview = (input) => { pinned = input || null; if (pinned && pinned.month) oz.S.lighting.month = pinned.month; refresh(); oz.weather.apply(oz.S); paint(); return summary; };
  const api = { refresh, preview, patterns: () => p, summary: () => summary, stop: () => { clearInterval(timer); oz.recolour = paint; } };
  window.ozWeather = api;
  return api;
}
