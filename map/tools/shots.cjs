// --- polish --- Screenshots of the map's seasons, weather patterns and detail textures (hub chrome hidden).
//   node map/tools/shots.cjs <out folder> [name,name,...]        (run `npm run build` first; software GL is slow)
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs");
const drought = { type: "drought", lon: 149.3, lat: -26.6, radiusKm: 420, intensity: 0.9, stage: "active", label: "Drought" };
const SHOTS = {
  // name: [month, hour, lon, lat, dist, yaw, tilt, { enso, shocks, zones }]
  "continent-01-jan": [1, 14.8, 134.0, -28.3, 6200, 0, 0, {}],
  "continent-04-apr": [4, 14.8, 134.0, -28.3, 6200, 0, 0, {}],
  "continent-07-jul": [7, 14.8, 134.0, -28.3, 6200, 0, 0, {}],
  "continent-10-oct": [10, 14.8, 134.0, -28.3, 6200, 0, 0, {}],
  "continent-elnino-nov": [11, 14.8, 134.0, -28.3, 6200, 0, 0, { enso: 1, shocks: [drought] }],
  "continent-lanina-feb": [2, 14.8, 134.0, -28.3, 6200, 0, 0, { enso: -1, shocks: [{ type: "flood", lon: 153.0, lat: -27.5, radiusKm: 260, intensity: 0.9, stage: "active", label: "Flood" }] }],
  "close-interior-gibber": [10, 14.0, 133.6, -25.6, 75, 0, 0, {}],
  "close-uluru": [5, 15.5, 131.0, -25.3, 95, 0, 0, {}],
  "close-pilbara-ironstone": [6, 14.5, 118.2, -22.5, 110, 0, 0, {}],
  "close-alps-winter": [7, 13.0, 148.35, -36.4, 120, 0, 0, {}],
  "close-alps-summer": [1, 13.0, 148.35, -36.4, 120, 0, 0, {}],
  "close-darling-downs": [3, 14.5, 151.3, -27.6, 80, 0, 0, {}],
  "close-darling-downs-spring": [9, 9.0, 151.3, -27.6, 80, 0, 0, {}],
  "close-darling-downs-drought": [3, 14.5, 151.3, -27.6, 80, 0, 0, { enso: 1, shocks: [drought] }],
  "close-darling-downs-flood": [3, 14.5, 151.3, -27.6, 80, 0, 0, { enso: -1, shocks: [{ type: "flood", lon: 151.3, lat: -27.6, radiusKm: 260, intensity: 1, stage: "active", label: "Flood" }] }],
  "crops-riverina-normal": [9, 13.0, 146.0, -34.6, 60, 0, 0, {}],
  "crops-riverina-drought": [9, 13.0, 146.0, -34.6, 60, 0, 0, { enso: 1, shocks: [{ type: "drought", lon: 146.0, lat: -34.6, radiusKm: 420, intensity: 1, stage: "active", label: "Drought" }] }],
  "storm-topdown": [1.5, 15.5, 132.4, -14.2, 620, 0, 0, { enso: -1 }],
  "storm-centre": [1.5, 15.5, 130.3, -13.4, 620, 0, 0, { enso: -1 }],
  "storm-centre-east": [1.5, 16.0, 152.9, -27.6, 700, 0, 0, { enso: -1, shocks: [{ type: "flood", lon: 153.0, lat: -27.5, radiusKm: 260, intensity: 1, stage: "active", label: "Flood" }] }],
  "storm-topdown-close": [1.5, 15.5, 132.4, -14.2, 330, 0, 0, { enso: -1 }],
  "close-beach-coast": [2, 13.0, 153.3, -28.2, 70, 0, 0, {}],
  "monsoon-top-end": [1.5, 15.5, 132.6, -13.6, 900, 0, 0, { enso: -1 }],
  "monsoon-storm-close": [1.5, 15.5, 132.4, -14.2, 380, 0, 0.4, { enso: -1 }],
  "monsoon-rain-ground": [1.5, 15.5, 131.6, -13.4, 230, 0, 0, { enso: -1 }],
  "flood-northern-rivers": [3, 14.0, 152.6, -28.4, 420, 0, 0, { enso: -1, shocks: [{ type: "flood", lon: 153.0, lat: -28.6, radiusKm: 180, intensity: 1, stage: "active", label: "Northern Rivers flood" }] }],
  "heatwave-victoria": [1, 15.0, 144.6, -36.8, 650, 0, 0, { enso: 1 }],
  "dust-elnino-centre": [11, 15.0, 134.0, -26.0, 1500, 0, 0, { enso: 1 }],
  "east-winter-fronts": [7, 13.0, 146.0, -36.0, 1900, 0, 0, {}],
};
(async () => {
  const out = process.argv[2] || "shots/map-weather", only = (process.argv[3] || "").split(",").filter(Boolean);
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  page.setDefaultTimeout(900000);
  page.on("pageerror", (e) => console.error("pageerror", e.message));
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") console.error(m.type(), m.text().slice(0, 300)); });
  await page.goto("file://" + path.resolve(__dirname, "..", "..", "index.html") + "?new&seed=7&quiet&detail=1" + (process.env.Q ? "&" + process.env.Q : ""), { waitUntil: "commit" });
  await page.waitForFunction(() => window.oz && window.oz.ready && window.ozWeather, null, { timeout: 900000 });
  await page.addStyleTag({ content: ".hub, #nav, #fps, #help, #vignette { display: none !important; } #cap { position: fixed; left: 16px; bottom: 14px; z-index: 99; font: 600 15px/1.3 system-ui, sans-serif; color: #fff; background: rgba(20,24,28,.72); padding: 7px 12px; border-radius: 6px; max-width: 70vw; }" });
  for (const [name, a] of Object.entries(SHOTS)) {
    if (only.length && !only.some((o) => name.includes(o))) continue;
    const t0 = Date.now();
    const cap = await page.evaluate(async ([m, hour, lon, lat, dist, yaw, tilt, w, frames]) => {
      const oz = window.oz, raf = () => new Promise((r) => requestAnimationFrame(r));
      oz.S.lighting.autoTime = false; oz.S.lighting.timeOfDay = hour;
      oz.paused = false;   // the title screen rests the map after a few seconds: wake it for the shot
      const s = window.ozWeather.preview({ month: m, enso: w.enso || 0, zones: w.zones || null, shocks: w.shocks || [] });
      oz.snapSeason(); oz.lookAt(lon, lat, dist, yaw, tilt);
      await oz.detailReady();
      for (let i = 0; i < frames; i++) await raf();
      let el = document.getElementById("cap"); if (!el) { el = document.createElement("div"); el.id = "cap"; document.body.appendChild(el); }
      el.textContent = `${s.season.icon} ${s.headline}`;
      await raf();
      return s.headline + " | " + s.regions.slice(0, 4).map((r) => r.name + ": " + r.label).join("; ") + " | " + JSON.stringify(oz.weatherStats()).slice(0, 160) + " | calls " + oz.renderer.info.render.calls;
    }, [...a, +(process.env.FRAMES || 10)]);
    await page.screenshot({ path: path.join(out, name + ".png") });
    console.log(name, ((Date.now() - t0) / 1000).toFixed(0) + "s", cap);
  }
  await browser.close();
})();
