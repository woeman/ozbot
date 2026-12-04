import * as THREE from "three";
import GUI from "lil-gui";
import { decodeData, toXZ } from "./geo.js";
import { Terrain } from "./terrain.js";
import { Ocean } from "./ocean.js";
import { Props } from "./props.js";
import { Cities, Landmarks } from "./cities.js";
import { Ribbon } from "./ribbons.js";
import { Markers, Labels, SITE_STYLE } from "./markers.js";
import { CivCamera } from "./camera.js";
import { Sky, monthName, seasonName } from "./sky.js";
import { camUniform, nightUniform } from "./fade.js";
import { RANGES } from "./ranges.js";
// --- landmarks agent ---
import { Rural } from "./rural.js";
import { Outback } from "./outback.js";   // round 2: lakes, desert ornaments
// --- end landmarks agent ---
import { Transport } from "./transport.js"; // --- transport agent ---
import { Water } from "./water.js"; // --- water agent ---
import { Weather } from "./weather.js"; // --- weather agent ---
// --- flora agent ---
import { Flora } from "./flora.js";
import { Vineyards } from "./vineyards.js";
// --- end flora agent ---
import { Crops, cropDebug } from "./crops.js"; // --- crops agent ---

const clone = (o) => JSON.parse(JSON.stringify(o));
function deepAssign(dst, src) {
  for (const k of Object.keys(src)) {
    if (src[k] && typeof src[k] === "object" && !Array.isArray(src[k])) { if (!dst[k] || typeof dst[k] !== "object") dst[k] = {}; deepAssign(dst[k], src[k]); }
    else dst[k] = src[k];
  }
  return dst;
}

const VIEWS = {
  continent: { lon: 134.0, lat: -28.3, dist: 6200 },
  east:      { lon: 149.5, lat: -31.0, dist: 1300 },
  sydney:    { lon: 151.12, lat: -33.80, dist: 120 },
  melbourne: { lon: 144.95, lat: -37.85, dist: 150 },
  uluru:     { lon: 131.0, lat: -25.30, dist: 95 },
  pilbara:   { lon: 117.9, lat: -22.6, dist: 420 },
  snowy:     { lon: 148.45, lat: -36.35, dist: 230 },
  reef:      { lon: 147.5, lat: -18.6, dist: 750 },
  tasmania:  { lon: 146.6, lat: -42.1, dist: 650 },
  barossa:   { lon: 138.9, lat: -34.6, dist: 220 },
  topend:    { lon: 132.6, lat: -13.2, dist: 650 },
};

function main() {
  const RAW = window.OZ_SETTINGS;
  const params = new URLSearchParams(location.search);
  const presetName = params.get("preset") || RAW.startPreset || "A";
  const S = clone(RAW.defaults);
  if (RAW.presets[presetName]) deepAssign(S, RAW.presets[presetName]);
  if (params.has("t")) S.lighting.timeOfDay = +params.get("t");
  if (params.has("m")) S.lighting.month = +params.get("m");
  let currentPreset = presetName;

  const G = decodeData(window.OZ_DATA);
  const canvas = document.getElementById("c");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: S.quality.antialias, powerPreference: "high-performance", preserveDrawingBuffer: params.has("shot") });
  // OzBot perf: perfCap lowers the resolution a step at a time if the map runs slowly (see the frame loop).
  let perfCap = Infinity, perfT = 0, perfN = 0, perfSlow = 0;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, S.quality.maxPixelRatio));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // OzBot perf: PCFSoft cost about 5 ms a frame on a MacBook for no visible gain at map scale
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 1, 20000);

  const terrain = new Terrain(G);
  scene.add(terrain.mesh);
  const ocean = new Ocean(scene, terrain);
  const water = new Water(scene, terrain, ocean); // --- water agent --- (before the first heights(): it carves the river valleys)
  const sky = new Sky(scene, renderer);
  sky.sun.shadow.mapSize.set(S.quality.shadowMapSize, S.quality.shadowMapSize);
  const weather = new Weather(scene, terrain, ocean, sky); // --- weather agent ---
  terrain.wx = weather; // --- polish --- the terrain's seasonal paint reads the weather patterns (drought, flood rain, snow)
  const props = new Props(scene, terrain);
  const cities = new Cities(scene, terrain);
  const landmarks = new Landmarks(scene, terrain);
  // --- landmarks agent ---
  const rural = new Rural(scene, terrain);
  const outback = new Outback(scene, terrain);
  landmarks.props = props;   // summit flags perch on the stylised peaks
  // --- end landmarks agent ---
  // --- flora agent ---
  const flora = new Flora(scene, terrain);
  const vineyards = new Vineyards(scene, terrain);
  // --- end flora agent ---
  const crops = new Crops(scene, terrain); // --- crops agent ---
  const borders = new Ribbon(scene, terrain, G.borders, { stepKm: 4, lift: 0.3, order: 3 });
  const riverLines = () => G.rivers.filter((r) => (r.rank ?? 99) <= S.borders.riverMaxRank).map((r) => r.line);
  const rivers = new Ribbon(scene, terrain, riverLines(), { stepKm: 5, lift: 0.15, order: 2 });
  // country roads: a worn track from each town to its two nearest land neighbours (Vassalia look)
  function roadLines() {
    const P = G.places || [], out = [], seen = new Set();
    const xz = P.map((p) => toXZ(p.lon, p.lat));
    const onLand = (x, z) => { const k = terrain.indexAt(x, z); return k >= 0 && G.mask[k] > 120; };
    P.forEach((p, i) => {
      const near = P.map((q, j) => [j, Math.hypot(xz[i][0] - xz[j][0], xz[i][1] - xz[j][1])]).filter(([j, d]) => j !== i && d < 520).sort((a, b) => a[1] - b[1]).slice(0, 2);
      for (const [j, d] of near) {
        const key = Math.min(i, j) + "-" + Math.max(i, j); if (seen.has(key)) continue; seen.add(key);
        const n = Math.max(2, Math.ceil(d / 25)), line = [];
        let ok = true;
        for (let s = 0; s <= n; s++) {
          const t = s / n, w = Math.sin(t * Math.PI) * (Math.sin(i * 7.1 + j * 3.3 + t * 9) * 0.06);
          const lon = p.lon + (P[j].lon - p.lon) * t - (P[j].lat - p.lat) * w, lat = p.lat + (P[j].lat - p.lat) * t + (P[j].lon - p.lon) * w;
          const [x, z] = toXZ(lon, lat); if (!onLand(x, z)) { ok = false; break; }
          line.push([lon, lat]);
        }
        if (ok) out.push(line);
      }
    });
    return out;
  }
  // --- transport agent --- real highways + railways + traffic; generated tracks along a highway are dropped
  const transport = new Transport(scene, terrain);
  const trackLines = () => transport.filterTracks(roadLines(), S.transport?.hideTracksNearHighways !== false);
  const roads = new Ribbon(scene, terrain, trackLines(), { stepKm: 4, lift: 0.12, order: 2 });
  // --- end transport agent ---

  // ----- build everything -----
  let lastMonth = S.lighting.month;
  function heights() {
    terrain.updateHeights(S);
    borders.rebuild(); rivers.lines = riverLines(); rivers.rebuild(); roads.rebuild();
    transport.rebuildHeights(); // --- transport agent ---
    water.rebuildHeights(S); // --- water agent ---
    if (markers) for (const it of markers.items) { it.base.y = Math.max(0, terrain.heightAt(it.base.x, it.base.z)); it.group.position.y = it.base.y; }
  }
  // --- polish --- a month ticking over (or the weather patterns changing) cross-fades the ground paint instead of popping
  let lastPat = 0, shownMonth = null, perfNoDetail = false;
  const forceDetail = params.get("detail") === "1";
  function colours() {
    const m = S.lighting.month, d = Math.abs(((m - lastMonth + 18) % 12) - 6), pv = weather.patVersion;   // d = months apart, the short way round
    const fade = !S.lighting.autoTime && shownMonth !== null && d < 1.6 && (d > 0.4 || pv !== lastPat);
    terrain.updateColours(S, m, fade, fade); lastMonth = m; lastPat = pv;   // a fade is worked out a slice a frame (terrain.colourStep below)
  }
  // --- end polish ---
  function biomes() { terrain.updateBiomes(S); colours(); }
  function buildProps() {
    props.rebuild(S, S.lighting.month);
    // --- landmarks agent ---
    rural.rebuild(S); outback.rebuild(S); landmarks.rebuild(S);   // all follow the colour zones / peaks / heights
    // --- end landmarks agent ---
    flora.rebuild(S, props); vineyards.rebuild(S);   // --- flora agent ---
    water.rebuild(S); // --- water agent ---
    crops.rebuild(S); // --- crops agent ---
  }
  function buildCities() { cities.rebuild(S); landmarks.rebuild(S); }
  function applyLive() {
    ocean.apply(S);
    borders.set(S.palette.border, S.borders.opacity, S.borders.width);
    rivers.set(S.palette.river, S.borders.rivers ? 0.85 : 0, S.borders.riverWidth);
    roads.set(S.palette.road || "#e8d9b0", S.borders.roads ? 0.75 : 0, S.borders.roadWidth || 1);
    transport.apply(S); // --- transport agent ---
    water.apply(S); // --- water agent ---
    weather.apply(S); // --- weather agent ---
    applyUI();
    terrain.material.flatShading = !!S.terrain.flatShading; terrain.material.roughness = S.terrain.roughness; terrain.material.needsUpdate = true;
    props.treeMat.flatShading = true;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, S.quality.maxPixelRatio, perfCap));
    props.treeFade.value.set(S.trees.fadeStartKm, S.trees.fadeEndKm);
    props.rockFade.value.set(S.trees.fadeStartKm * 0.8, S.trees.fadeEndKm * 0.8);
    cities.fade.value.set(S.cities.fadeStartKm, S.cities.fadeEndKm);
    cities.glow.value = S.cities.windowGlow;
  }
  // interface theme (panels, labels, fonts) follows the visual option
  function applyUI() {
    const U = S.ui || {}, r = document.documentElement.style;
    if (U.panel) r.setProperty("--panel", U.panel);
    if (U.edge) r.setProperty("--edge", U.edge);
    if (U.accent) r.setProperty("--accent", U.accent);
    if (U.ink) r.setProperty("--ink", U.ink);
    r.setProperty("--display", U.displayFont || "Georgia, serif");
    r.setProperty("--body", U.bodyFont || '"Segoe UI", system-ui, sans-serif');
    document.body.classList.toggle("lbl-pills", U.labelStyle === "pills");
  }
  let markers = null;
  heights(); biomes(); buildProps(); buildCities(); applyLive();
  markers = new Markers(scene, terrain, G.sites);

  // ----- camera -----
  const ctl = new CivCamera(camera, canvas, () => S, terrain.bounds);
  // on-screen camera buttons (for Macs and trackpads without a right button): tap = one step, hold = keep going
  for (const b of document.querySelectorAll("#nav button")) {
    const k = b.dataset.k, d = +b.dataset.d;
    let t = null;
    const stop = () => { clearTimeout(t); t = null; if (k in ctl.hold) ctl.hold[k] = 0; };
    b.addEventListener("pointerdown", (e) => {
      e.preventDefault(); e.stopPropagation();
      if (k === "home") return setView("continent");
      if (k === "help") { const h = document.getElementById("help"); h.style.display = h.style.display === "none" ? "" : "none"; return; }
      ctl.nudge(k, d);
      if (k in ctl.hold) t = setTimeout(() => (ctl.hold[k] = d), 350);
    });
    b.addEventListener("pointerup", stop); b.addEventListener("pointerleave", stop); b.addEventListener("pointercancel", stop);
  }
  function setView(name, snap = false) {
    const v = VIEWS[name]; if (!v) return;
    const [x, z] = toXZ(v.lon, v.lat);
    ctl.flyTo(x, z, v.dist, 0); ctl.goalTilt = 0;
    if (snap) ctl.snap();
  }
  setView(params.get("view") || "continent", true);

  // ----- HUD / labels / site panel -----
  const labelRoot = document.getElementById("labels");
  const labels = new Labels(labelRoot, terrain, G);
  const panel = document.getElementById("site");
  function selectSite(site) {
    markers.selected = site.id;
    const st = SITE_STYLE[site.id] || {};
    const [x, z] = toXZ(site.lon, site.lat);
    ctl.flyTo(x, z, 170); ctl.goalTilt = 0;
    window.dispatchEvent(new CustomEvent("oz:site", { detail: site }));
    if (window.OZ_HUB) return; // the hub draws its own site panel
    panel.innerHTML = `<div class="site-h" style="border-color:${st.colour}">${st.icon || ""} ${site.name}</div>
      <div class="site-r">${site.anchor_town || ""}, ${site.region || ""} (${site.state})</div>
      <p>${st.blurb || ""}</p>
      <div class="site-s">Site status: ${site.status || "proposed"}</div>
      <button id="enter">Enter sub-game</button> <button id="closeSite">Back to map</button>
      <div id="enterMsg" class="hint"></div>`;
    panel.style.display = "block";
    panel.querySelector("#enter").onclick = () => (panel.querySelector("#enterMsg").textContent = "Placeholder: in Phase 2 this launches the sub-game and passes the shared economy in and out.");
    panel.querySelector("#closeSite").onclick = () => { panel.style.display = "none"; markers.selected = null; setView("continent"); window.dispatchEvent(new CustomEvent("oz:site", { detail: null })); };
  }
  for (const it of markers.items) labels.addSite(it, selectSite);
  const ray = new THREE.Raycaster();
  ctl.onClick = (ndc) => {
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(markers.pickables, false)[0];
    if (hit) selectSite(hit.object.userData.site);
  };

  // ----- GUI -----
  const gui = new GUI({ title: "Map style settings (H to hide)", width: 320 });
  const handlers = {
    palette: () => { colours(); terrain.applyLines(S); terrain.applyTexture(S); applyLive(); schedule("props", buildProps); },
    biomes: () => { schedule("biomes", () => { biomes(); buildProps(); }); },
    terrain: (k) => {
      if (["elevationExaggeration", "landLift", "seabedScale", "grooveKm", "grooveDepth", "regions", "regionSource", "regionSpacingKm", "coastCliff", "lineStyle", "detailHeight"].includes(k)) schedule("heights", () => { heights(); buildProps(); buildCities(); });
      else if (["stateWash", "borderTint", "borderBandKm", "grooveDark"].includes(k)) colours();
      else if (["territoryLinePx", "territoryLineDark", "stateLinePx", "stateLineAlpha", "stateLineHalo"].includes(k)) terrain.applyLines(S);
      else if (["reliefShade", "reliefFar", "rockTexture", "mottle", "bump"].includes(k)) terrain.applyTexture(S);
      else applyLive();
    },
    borders: (k) => { if (k === "riverMaxRank") { rivers.lines = riverLines(); rivers.rebuild(); } applyLive(); },
    trees: (k) => { if (k.startsWith("fade")) applyLive(); else schedule("props", buildProps); },
    rocks: () => schedule("props", buildProps),
    cities: (k) => { if (k.startsWith("fade") || k === "windowGlow") applyLive(); else schedule("cities", buildCities); },
    landmarks: () => schedule("cities", buildCities),
    // --- landmarks agent ---
    rural: (k) => { if (k.startsWith("fade")) rural.fade.value.set(S.rural.fadeStartKm, S.rural.fadeEndKm); else schedule("rural", () => rural.rebuild(S)); },
    outback: (k) => { if (k !== "lakeShimmer") schedule("outback", () => outback.rebuild(S)); },
    // --- end landmarks agent ---
    ocean: () => applyLive(),
    weather: () => weather.apply(S), // --- weather agent ---
    lighting: (k) => { if (k === "month" || k === "seasonTint" /* polish */) colours(); },
    ui: () => applyUI(),
    // --- transport agent ---
    transport: (k) => { if (k === "hideTracksNearHighways") { roads.lines = trackLines(); roads.rebuild(); } applyLive(); },
    // --- end transport agent ---
    // --- flora agent ---
    flora: (k) => { if (k !== "followSeason" && k !== "showMonth") schedule("props", buildProps); },
    vineyards: () => schedule("props", buildProps),
    // --- end flora agent ---
    // --- water agent ---
    water: (k) => {
      if (["valleys"].includes(k)) schedule("heights", () => { heights(); buildProps(); buildCities(); });
      else if (["riparian", "riparianColour"].includes(k)) { colours(); }
      else if (["estuaries", "rivers"].includes(k)) { water.rebuildHeights(S); schedule("water", () => water.rebuild(S)); applyLive(); }
      else if (["redGums", "weirs", "lighthouses", "surfClubs", "jetties", "marinas", "seals", "cays", "islands", "mangrovesProps"].includes(k)) schedule("water", () => water.rebuild(S));
      else if (k === "mangroves") { applyLive(); schedule("water", () => water.rebuild(S)); }
      else applyLive();
    },
    wildlife: (k) => { if (["scale", "growth", "fadeKm", "kangaroos", "emus", "koalas", "crocodiles", "pelicans", "brolgas", "seals", "enabled"].includes(k)) schedule("water", () => water.rebuild(S)); else applyLive(); },
    // --- end water agent ---
    // --- crops agent --- live keys update in place; the rest rebuild the districts (and the trees / paddocks that keep clear)
    crops: (k) => { if (!["trainSpeed", "trainScale", "trainFadeStartKm", "trainFadeEndKm", "pivotSpin", "waterShine", "rowDetail", "caneHeight", "buildingFadeStartKm", "buildingFadeEndKm", "machineFadeStartKm", "machineFadeEndKm"].includes(k)) schedule("props", buildProps); else crops.live(S); },
    // --- end crops agent ---
    quality: (k) => {
      if (k === "shadowMapSize") { sky.sun.shadow.mapSize.set(S.quality.shadowMapSize, S.quality.shadowMapSize); sky.sun.shadow.map?.dispose(); sky.sun.shadow.map = null; }
      applyLive();
    },
  };
  const timers = {};
  function schedule(key, fn) { clearTimeout(timers[key]); timers[key] = setTimeout(fn, 180); }

  const top = {
    preset: currentPreset,
    view: "continent",
    copy: () => { navigator.clipboard?.writeText(JSON.stringify(S, null, 2)); toast("Current settings copied as JSON"); },
    download: () => downloadSettings(),
    reset: () => applyPreset(currentPreset),
  };
  const presetNames = Object.keys(RAW.presets);
  gui.add(top, "preset", Object.fromEntries(presetNames.map((n) => [RAW.presets[n].label || n, n]))).name("Visual option").onChange(applyPreset);
  gui.add(top, "view", Object.keys(VIEWS)).name("Go to").onChange((v) => setView(v));
  gui.add(top, "reset").name("Reset to option");
  gui.add(top, "copy").name("Copy settings (JSON)");
  gui.add(top, "download").name("Download settings.js");
  const NAMES = { palette: "Colours", biomes: "Colour zones", terrain: "Terrain & elevation", borders: "Borders & rivers", trees: "Trees", rocks: "Rocks", cities: "Cities", landmarks: "Landmarks", /* landmarks agent */ rural: "Pastures & stations", outback: "Lakes & outback", markers: "Sub-game markers", ocean: "Ocean", lighting: "Time, season & light", camera: "Camera", labels: "Labels", quality: "Performance" };
  NAMES.transport = "Roads, rail & traffic"; // --- transport agent ---
  NAMES.weather = "Weather, clouds & birds"; // --- weather agent ---
  NAMES.flora = "Flowers & seasonal colour"; NAMES.vineyards = "Vineyards"; // --- flora agent ---
  NAMES.water = "Rivers, coast & shipping"; NAMES.wildlife = "Wildlife"; // --- water agent ---
  NAMES.crops = "Crops & irrigation"; // --- crops agent ---
  const timeCtrls = [];
  for (const cat of Object.keys(S)) {
    if (cat === "label") continue;
    const f = gui.addFolder(NAMES[cat] || cat);
    if (cat !== "lighting") f.close();
    const add = (folder, obj, key, path) => {
      const v = obj[key];
      if (v && typeof v === "object") { const sub = folder.addFolder(key); sub.close(); for (const k2 of Object.keys(v)) add(sub, v, k2, path + "." + k2); return; }
      let c;
      if (path === "terrain.lineStyle") c = folder.add(obj, key, { "Soft thin lines": "soft", "Carved grooves (Vassalia)": "carved" });
      else if (path === "terrain.regionSource") c = folder.add(obj, key, { "ABS SA3 (fine, ~170)": "sa3", "ABS SA4 (coarse, 50)": "abs", "Generated around towns": "towns" });
      else if (typeof v === "string" && v.startsWith("#")) c = folder.addColor(obj, key);
      else if (typeof v === "boolean") c = folder.add(obj, key);
      else if (typeof v === "number") { const r = RANGES[path] || [0, v * 3 || 1, (v * 3 || 1) / 100]; c = folder.add(obj, key, r[0], r[1], r[2]); }
      else return;
      c.onChange(() => handlers[cat]?.(key));
      if (path === "lighting.timeOfDay" || path === "lighting.month") timeCtrls.push(c);
    };
    for (const k of Object.keys(S[cat])) add(f, S[cat], k, cat + "." + k);
  }
  if (params.get("gui") === "0") gui.hide();

  function applyPreset(name) {
    currentPreset = name; top.preset = name;
    const fresh = clone(RAW.defaults);
    if (RAW.presets[name]) deepAssign(fresh, RAW.presets[name]);
    deepAssign(S, fresh);
    sky.sun.shadow.mapSize.set(S.quality.shadowMapSize, S.quality.shadowMapSize);
    heights(); biomes(); buildProps(); buildCities(); applyLive();
    gui.controllersRecursive().forEach((c) => c.updateDisplay());
    document.getElementById("preset").textContent = RAW.presets[name]?.label || name;
    document.querySelectorAll("#presetBtns button").forEach((b) => b.classList.toggle("on", b.dataset.p === name));
  }
  function downloadSettings() {
    const custom = clone(S);
    const out = clone(RAW);
    out.presets.Custom = Object.assign({ label: "Custom (saved from sliders)" }, custom);
    out.startPreset = "Custom";
    const txt = "/* OzBot map style settings - saved from the on-screen sliders. See README.md. */\nwindow.OZ_SETTINGS = " + JSON.stringify(out, null, 2) + ";\n";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], { type: "text/javascript" }));
    a.download = "settings.js"; a.click();
    toast("settings.js downloaded. Replace the one in the map folder to keep this look.");
  }
  function toast(msg) {
    const t = document.getElementById("toast"); t.textContent = msg; t.style.opacity = 1;
    clearTimeout(toast._t); toast._t = setTimeout(() => (t.style.opacity = 0), 3000);
  }
  // preset buttons in the HUD
  const pb = document.getElementById("presetBtns");
  for (const n of presetNames) {
    const b = document.createElement("button"); b.textContent = RAW.presets[n].label || n; b.dataset.p = n;
    b.onclick = () => applyPreset(n); pb.appendChild(b);
  }
  document.querySelectorAll("#presetBtns button").forEach((b) => b.classList.toggle("on", b.dataset.p === currentPreset));
  document.getElementById("preset").textContent = RAW.presets[currentPreset]?.label || currentPreset;
  window.addEventListener("keydown", (e) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === "h" || e.key === "H") { gui._hidden ? gui.show() : gui.hide(); document.body.classList.toggle("clean"); }
    if (e.key === "t" || e.key === "T") { S.lighting.autoTime = !S.lighting.autoTime; gui.controllersRecursive().forEach((c) => c.updateDisplay()); }
    if (e.key === "Home") setView("continent");
  });
  if (params.get("ui") === "0") document.body.classList.add("clean");

  // ----- resize -----
  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize); resize();

  // ----- loop -----
  const clock = new THREE.Clock();
  let time = 0, fpsT = 0, fpsN = 0, uiT = 0;
  const hudDate = document.getElementById("date"), hudFps = document.getElementById("fps");
  function frame() {
    // OzBot perf: while a business game covers the map (window.oz.paused), the map does no work at all.
    if (window.oz && window.oz.paused) { clock.getDelta(); requestAnimationFrame(frame); return; }
    const dt = Math.min(clock.getDelta(), 0.1);
    time += dt;
    const L = S.lighting;
    if (L.autoTime) {
      L.timeOfDay = (L.timeOfDay + L.hoursPerSecond * dt) % 24;
      L.month = ((L.month - 1 + (L.monthsPerMinute * dt) / 60) % 12) + 1;
      if (Math.abs(L.month - lastMonth) > 0.12) colours();
    }
    // --- polish --- the month the map SHOWS eases toward the month the game is in (about a second per month), so
    // crops, flowers, snow and the sky change smoothly when the hub steps a month; the ground paint cross-fades with it
    const realMonth = L.month;
    {
      const d = shownMonth === null ? 0 : ((realMonth - shownMonth + 18) % 12) - 6;
      if (L.autoTime || shownMonth === null || Math.abs(d) < 0.01 || Math.abs(d) > 1.6) shownMonth = realMonth;
      else shownMonth = ((shownMonth + Math.sign(d) * Math.min(Math.abs(d), dt / 1.2) - 1 + 12) % 12) + 1;
      L.month = shownMonth;
      terrain.colourStep(4);   // a pending month recolour: about 4 ms of it a frame
      const sm = terrain.uniforms.uSeasonMix; if (sm.value < 1) sm.value = Math.min(1, sm.value + dt / 1.2);
      // close-zoom detail textures: loaded once when first wanted, faded in by camera distance, off on Low quality
      const detOn = S.quality.detailTextures !== false && (!perfNoDetail || forceDetail);
      if (detOn && terrain.detail.state === "off" && (ctl.dist < 1200 || time > 4)) terrain.detail.load(renderer);
      terrain.uniforms.uDetail.value = detOn && terrain.detail.ready ? (S.terrain.detailTextures ?? 1) * (1 - THREE.MathUtils.smoothstep(ctl.dist, 280, 560)) : 0;
    }
    // --- end polish ---
    ctl.update(dt);
    camUniform.value.copy(camera.position);
    const env = sky.update(S, ocean, ctl.target, ctl.dist);
    nightUniform.value = env.night;
    ocean.uniforms.uTime.value = time;
    terrain.uniforms.uCamDist.value = ctl.dist; terrain.uniforms.uNight.value = env.night;
    ocean.uniforms.uCam.value.copy(camera.position);
    ocean.update(env, camera.position, ctl.target); // --- ocean agent ---
    props.update(camera.position); cities.update(camera.position);
    // --- landmarks agent ---
    landmarks.update(ctl.dist); rural.update(camera.position); outback.update(camera.position, dt, S);
    // --- end landmarks agent ---
    flora.update(camera.position, S); vineyards.update(camera.position);   // --- flora agent ---
    crops.update(camera.position, dt, S, ctl.dist); // --- crops agent ---
    borders.width.value = S.borders.width * THREE.MathUtils.clamp(ctl.dist / 1300, 0.12, 4);
    rivers.width.value = S.borders.riverWidth * THREE.MathUtils.clamp(ctl.dist / 900, 0.12, 3);
    roads.width.value = (S.borders.roadWidth || 1) * THREE.MathUtils.clamp(ctl.dist / 900, 0.15, 2.5);
    markers.update(S, camera, ctl.dist, time);
    transport.update(dt, ctl.dist); // --- transport agent ---
    water.update(dt, camera.position, ctl.dist, S, time, env); // --- water agent ---
    weather.update(dt, time, S, env, camera, ctl.target, ctl.dist); // --- weather agent ---
    renderer.render(scene, camera);
    L.month = realMonth; // --- polish --- (see shownMonth above)
    labels.update(S, camera, ctl.dist, window.innerWidth, window.innerHeight);
    fpsT += dt; fpsN++; uiT += dt;
    // OzBot perf: if the last two seconds averaged slower than about 40 frames a second (twice in a row), step the
    // resolution down by a quarter, to no less than 1 pixel per screen point. Hidden tabs run slowly anyway: skip them.
    if (!document.hidden) { perfT += dt; perfN++; }
    if (perfT > 2) {
      const avg = perfT / perfN, pr = renderer.getPixelRatio();
      perfSlow = avg > 0.025 ? perfSlow + 1 : 0;
      if (perfSlow >= 2 && pr > 1) { perfCap = Math.max(1, pr - 0.25); renderer.setPixelRatio(perfCap); resize(); perfSlow = 0; }
      // --- polish --- still slow at 1 pixel per point with the detail textures showing: drop them for this session
      else if (perfSlow >= 3 && pr <= 1 && !perfNoDetail && terrain.uniforms.uDetail.value > 0) { perfNoDetail = true; perfSlow = 0; }
      perfT = 0; perfN = 0;
    }
    if (fpsT > 0.5) {
      const tri = renderer.info.render.triangles;
      hudFps.textContent = `${Math.round(fpsN / fpsT)} fps · ${(tri / 1e6).toFixed(2)}M tris · ${renderer.info.render.calls} draws`;
      fpsT = 0; fpsN = 0;
    }
    if (uiT > 0.25) {
      uiT = 0;
      const hh = Math.floor(L.timeOfDay), mm = Math.floor((L.timeOfDay - hh) * 60);
      hudDate.textContent = `${monthName(L.month)} · ${seasonName(L.month)} · ${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
      if (L.autoTime) timeCtrls.forEach((c) => c.updateDisplay());
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.oz = {
    S, setView, applyPreset, camera: ctl, renderer,
    markers, labels, terrain, G, selectSite, recolour: () => colours(), // hooks for the hub (map/ in the ozbot repo)
    stats: () => ({ trees: props.counts, buildings: cities.count, /* landmarks agent */ ornaments: { heroIcons: landmarks.icons.length, heroTris: landmarks.tris, ridgePeaks: props.ridgeCount || 0, ...rural.counts, ruralTris: Math.round(rural.tris), outback: outback.counts, outbackTris: Math.round(outback.tris) }, tris: renderer.info.render.triangles, calls: renderer.info.render.calls }),
    lookAt: (lon, lat, dist, yaw = 0, tilt = 0) => { const [x, z] = toXZ(lon, lat); ctl.flyTo(x, z, dist, yaw); ctl.goalTilt = tilt; ctl.snap(); },
    set: (path, value) => { const ks = path.split("."); let o = S; while (ks.length > 1) o = o[ks.shift()]; o[ks[0]] = value; handlers[path.split(".")[0]]?.(ks[0]); },
    ready: true,
  };
  // --- polish --- hooks for the hub's weather driver (hub/weather/) and quality menu
  Object.assign(window.oz, {
    // "low" | "medium" | "high": resolution, shadows and the detail textures together
    setQuality(level) {
      const base = RAW.defaults.quality, Q = S.quality;
      const q = level === "low" ? { maxPixelRatio: 1, shadowMapSize: 1024, detailTextures: false } : level === "medium" ? { maxPixelRatio: 1.25, shadowMapSize: 2048, detailTextures: true } : { maxPixelRatio: base.maxPixelRatio, shadowMapSize: base.shadowMapSize, detailTextures: true };
      Object.assign(Q, q); perfCap = Infinity; perfNoDetail = false; handlers.quality("shadowMapSize"); resize();
      gui.controllersRecursive().forEach((c) => c.updateDisplay());
      return { ...Q };
    },
    detail: terrain.detail,
    detailReady: () => (S.quality.detailTextures !== false ? terrain.detail.load(renderer) : Promise.resolve(false)),
    snapSeason: () => { terrain.colourFlush(); shownMonth = S.lighting.month; terrain.uniforms.uSeasonMix.value = 1; },
    viewCentre: () => ({ x: ctl.target.x, z: ctl.target.z, dist: ctl.dist }),
    // megabytes of texture the map holds on the graphics card (every texture a material or uniform points at, plus the shadow map)
    textureMB() {
      const seen = new Set(); let bytes = 0;
      const add = (t) => {
        if (!t || !t.isTexture || seen.has(t.uuid)) return; seen.add(t.uuid);
        const im = t.image || {}, w = im.width || im.videoWidth || 0, h = im.height || 0, d = im.depth || 1;
        bytes += w * h * d * 4 * (t.generateMipmaps && t.minFilter !== THREE.LinearFilter && t.minFilter !== THREE.NearestFilter ? 4 / 3 : 1);
      };
      scene.traverse((o) => { for (const m of [].concat(o.material || [])) { for (const k of Object.keys(m)) add(m[k]); for (const u of Object.values(m.uniforms || {})) add(u && u.value); } });
      for (const u of Object.values(terrain.uniforms)) add(u.value); for (const u of Object.values(weather.uniforms)) add(u.value); for (const u of Object.values(ocean.uniforms || {})) add(u && u.value);
      const sm = sky.sun.shadow.mapSize; bytes += sm.x * sm.y * 4;
      return +(bytes / 1048576).toFixed(1);
    },
  });
  // --- end polish ---
  // --- transport agent ---
  window.oz.cities = cities; // --- cities agent --- (perf probes)
  window.oz.transport = transport;
  window.oz.weather = weather; window.oz.weatherStats = () => weather.stats(); // --- weather agent ---
  window.oz.triBreak = () => { // per-material visible triangle / mesh breakdown (debug)
    const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)), out = {};
    scene.traverseVisible((o) => {
      if (!o.isMesh || !o.geometry) return;
      if (o.frustumCulled && o.geometry.boundingSphere !== undefined) { const bs = (o.isInstancedMesh ? o.boundingSphere : o.geometry.boundingSphere); if (bs && !fr.intersectsSphere(bs.clone().applyMatrix4(o.matrixWorld))) return; }
      const g = o.geometry, t = (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1);
      const key = (o.material.customProgramCacheKey && o.material.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey ? o.material.customProgramCacheKey() : o.material.type) + ":" + g.attributes.position.count;
      out[key] = out[key] || [0, 0]; out[key][0] += Math.round(t); out[key][1]++;
    });
    return Object.fromEntries(Object.entries(out).sort((a, b) => b[1][0] - a[1][0]).slice(0, 14));
  };
  window.oz.crops = crops; window.oz.cropDebug = (n) => cropDebug(terrain, S, n); window.oz.cropStats = () => ({ ...crops.counts, fieldTris: Math.round(crops.tris), kitMeshes: crops.sets.length, trains: crops.trains.length }); // --- crops agent ---
  window.oz.floraStats = () => ({ flora: flora.counts, floraTris: Math.round(flora.tris), vines: vineyards.counts, vineTris: Math.round(vineyards.tris), canopy: props.counts.canopy, tufts: props.counts.tufts, farmTiles: rural.counts.farmTiles }); // --- flora agent ---
  window.oz.transportStats = () => ({ ...transport.stats, updateMs: +transport.ms.toFixed(3), hwyTris: transport.hwy.tris, railTris: transport.rail.tris });
  // --- end transport agent ---
  window.oz.water = water; window.oz.waterStats = () => water.stats(); // --- water agent ---
  document.getElementById("loading").style.display = "none";
}

try { main(); } catch (e) { console.error(e); document.getElementById("loading").textContent = "Error: " + e.message; }
