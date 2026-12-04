// --- polish --- Map draw-cost probe: opens the hub page from file://, visits a few views and prints, for each one,
// draw calls, triangles, texture / geometry counts and the average frame time. Run `npm run build` first.
//   node map/tools/perf.cjs [out.json] [frames per view]        (M=7 sets the month, Q=detail=1 adds URL options, QUALITY=low sets the quality level)
// The cloud only has software GL, so the frame times are only good for before / after comparisons on one machine.
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs");
const VIEWS = [
  ["continent", 134.0, -28.3, 6200], ["east coast", 149.5, -31.0, 1300], ["interior (Uluru)", 131.0, -25.3, 95],
  ["Pilbara", 117.9, -22.6, 160], ["Alps", 148.45, -36.35, 150], ["Darling Downs", 151.2, -27.5, 120], ["Top End", 132.6, -13.2, 300],
];
(async () => {
  const out = process.argv[2], N = +(process.argv[3] || 12);
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  page.setDefaultTimeout(600000);
  page.on("pageerror", (e) => console.error("pageerror", e.message));
  await page.goto("file://" + path.resolve(__dirname, "..", "..", "index.html") + "?new&seed=7&quiet" + (process.env.Q ? "&" + process.env.Q : ""), { waitUntil: "commit" });
  await page.waitForFunction(() => window.oz && window.oz.ready, null, { timeout: 600000 });
  if (process.env.QUALITY) await page.evaluate((q) => window.oz.setQuality(q), process.env.QUALITY);   // low | medium | high
  const rows = [];
  for (const [name, lon, lat, dist] of VIEWS) {
    const r = await page.evaluate(async ([lon, lat, dist, N, m]) => {
      const oz = window.oz; oz.S.lighting.autoTime = false; if (m) oz.S.lighting.month = m; oz.lookAt(lon, lat, dist);
      const raf = () => new Promise((r) => requestAnimationFrame(r));
      for (let i = 0; i < 6; i++) await raf();            // settle (chunks, clusters, lazy textures)
      if (oz.detailReady) await oz.detailReady();
      for (let i = 0; i < 3; i++) await raf();
      const t0 = performance.now(); for (let i = 0; i < N; i++) await raf(); const ms = (performance.now() - t0) / N;
      const I = oz.renderer.info;
      return { ms: +ms.toFixed(1), calls: I.render.calls, tris: I.render.triangles, textures: I.memory.textures, geometries: I.memory.geometries, programs: I.programs.length, textureMB: oz.textureMB ? oz.textureMB() : null };
    }, [lon, lat, dist, N, +(process.env.M || 0)]);
    rows.push({ view: name, dist, ...r }); console.log(name.padEnd(18), JSON.stringify(r));
  }
  const cpu = await page.evaluate(() => {
    const t = (f, n = 3) => { const t0 = performance.now(); for (let i = 0; i < n; i++) f(); return +((performance.now() - t0) / n).toFixed(1); };
    return { recolourMs: t(() => window.oz.recolour()), weatherMs: window.oz.weatherStats().ms };
  });
  rows.push(cpu); console.log("cpu".padEnd(18), JSON.stringify(cpu));
  if (out) fs.writeFileSync(out, JSON.stringify(rows, null, 1));
  await browser.close();
})();
