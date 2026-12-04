// Runs before the map boots (it is imported first by hub/main.js). It tells the map it is inside the
// hub and replaces the prototype's site list with the six OzBot sites from the shared economy, so the
// markers sit where the economy says the businesses are.
import { SITES } from "../vendor/ozbot-economy.mjs";
import { SITE_STYLE } from "../map/src/markers.js";

export const SITE_VIEW = {
  kurrajong:    { lon: 151.26, lat: -27.18, colour: "#e0b040", icon: "🌾", short: "Kurrajong Downs", what: "Cattle and cropping on the Darling Downs", milestone: 3 },
  station:      { lon: 135.9, lat: -18.9, colour: "#c8553a", icon: "🐂", short: "Bullwaddy Station", what: "A Brahman cattle station on the Barkly Tableland", milestone: 3 },
  mountainside: { lon: 148.6236, lat: -36.4167, colour: "#8fc3e0", icon: "🏔", short: "Mountainside", what: "Property development in the Snowy Mountains", milestone: 4 },
  restaurants:  { lon: 143.975, lat: -38.542, colour: "#e0765a", icon: "🍽", short: "Kevin and Fred's", what: "Three restaurants on the Great Ocean Road", milestone: 6 },
  mine:         { lon: 117.79, lat: -22.69, colour: "#e09a3a", icon: "⛏", short: "Pilbara Mine", what: "Iron ore in the Hamersley Range", milestone: 7 },
  vineyard:     { lon: 140.75, lat: -34.17, colour: "#b04a8c", icon: "🍇", short: "Riverland Vineyard", what: "Wine grapes on the Murray", milestone: 8 },
};

if (typeof window !== "undefined") {
  window.OZ_HUB = true;
  if (window.OZ_DATA) {
    window.OZ_DATA.sites = Object.values(SITES).map((s) => ({
      id: s.id, name: s.title, state: s.state, anchor_town: s.town, region: s.area, status: "fixed",
      lon: SITE_VIEW[s.id].lon, lat: SITE_VIEW[s.id].lat,
    }));
  }
  for (const id of Object.keys(SITE_VIEW)) {
    const v = SITE_VIEW[id];
    SITE_STYLE[id] = { colour: v.colour, icon: v.icon, short: v.short, blurb: v.what };
  }
  const S = window.OZ_SETTINGS;
  if (S) {
    S.startPreset = S.presets.D ? "D" : S.startPreset;
    // The map restyles the page from its visual option (--panel, --edge, --accent, --ink). Inside the hub every
    // option wears the shared OzBot look instead (hub/theme/oz-ui.js, hub/hub.css): teal panels, gold edges.
    const HUB_UI = { panel: "rgba(17, 31, 30, 0.95)", edge: "rgba(214, 178, 98, 0.42)", accent: "#d6b262", ink: "#f4ead2" };
    for (const p of [S.defaults, ...Object.values(S.presets || {})]) if (p && p.ui) Object.assign(p.ui, HUB_UI);
    S.defaults.lighting.autoTime = false; // the hub's calendar drives the season
  }
}
