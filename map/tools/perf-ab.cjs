// --- polish --- Back-to-back draw-cost comparison of two builds of the hub page, on one machine in one browser, so
// other load on the machine cancels out:   node map/tools/perf-ab.cjs <folder of the OLD build> [frames] [rounds]
// (the old build's folder needs index.html, dist/hub.js, map/data/*.js, map/settings.js, hub/hub.css). The new build is
// this checkout. For each view it times, in turn: the old build, the new build with detail textures off, and with them on.
// CAUTION: wall-clock times here swing a lot on a busy machine, and an old folder with only those files draws
// differently from a full checkout. For numbers to quote, use perf-cpu.cjs with complete checkouts (git worktree).
const { chromium } = require("playwright");
const path = require("path");
const VIEWS = [
  ["continent", 134.0, -28.3, 6200], ["east coast", 149.5, -31.0, 1300], ["interior (Uluru)", 131.0, -25.3, 95],
  ["Pilbara", 117.9, -22.6, 160], ["Alps", 148.45, -36.35, 150], ["Darling Downs", 151.2, -27.5, 120], ["Top End", 132.6, -13.2, 300],
];
(async () => {
  const oldRoot = path.resolve(process.argv[2]), N = +(process.argv[3] || 6), ROUNDS = +(process.argv[4] || 2);
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const open = async (root, q) => {
    const [vw, vh] = (process.env.SIZE || "1440x900").split("x").map(Number);   // SIZE=960x600 for a quicker run on a busy machine
    const page = await browser.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: 1 });
    page.setDefaultTimeout(900000); page.on("pageerror", (e) => console.error("pageerror", e.message));
    await page.goto("file://" + path.join(root, "index.html") + "?new&seed=7&quiet" + q, { waitUntil: "commit" });
    await page.waitForFunction(() => window.oz && window.oz.ready, null, { timeout: 900000 });
    await page.evaluate(() => { window.oz.paused = true; });
    return page;
  };
  const OLDQ = process.env.OLDQ || "";   // OLDQ="&detail=1": the old build is a round-1 polish build, time it with ITS detail textures on
  const A = await open(oldRoot, OLDQ), B = await open(path.resolve(__dirname, "..", ".."), "&detail=1");
  for (const pg of OLDQ ? [A, B] : [B]) await pg.evaluate(async () => { window.oz.paused = false; await window.oz.detailReady(); window.oz.paused = true; });
  const time = (page, [lon, lat, dist], N, detail) => page.evaluate(async ([lon, lat, dist, N, detail]) => {
    const oz = window.oz, raf = () => new Promise((r) => requestAnimationFrame(r));
    oz.paused = false; oz.S.lighting.autoTime = false; if (detail !== null) oz.S.quality.detailTextures = detail;
    oz.lookAt(lon, lat, dist);
    for (let i = 0; i < 5; i++) await raf();
    const t0 = performance.now(); for (let i = 0; i < N; i++) await raf(); const ms = (performance.now() - t0) / N;
    const I = oz.renderer.info, r = { ms, calls: I.render.calls, tris: I.render.triangles, textures: I.memory.textures, texMB: oz.textureMB ? oz.textureMB() : null };
    oz.paused = true;
    return r;
  }, [lon, lat, dist, N, detail]);
  for (const [name, ...v] of VIEWS) {
    if (process.env.CLOSE && v[2] > 400) continue;   // CLOSE=1: only the views where the detail textures show
    const acc = { old: [], off: [], on: [] }; let last = {};
    for (let r = 0; r < ROUNDS; r++) {
      const a = await time(A, v, N, OLDQ ? true : null), b = await time(B, v, N, false), c = await time(B, v, N, true);
      acc.old.push(a.ms); acc.off.push(b.ms); acc.on.push(c.ms); last = { a, b, c };
    }
    const med = (x) => x.slice().sort((p, q) => p - q)[Math.floor((x.length - 1) / 2)];
    const o = med(acc.old), f = med(acc.off), n = med(acc.on);
    console.log(name.padEnd(18), `old ${o.toFixed(0)} ms | new, detail off ${f.toFixed(0)} ms (${((f / o - 1) * 100).toFixed(0)}%) | new, detail on ${n.toFixed(0)} ms (${((n / o - 1) * 100).toFixed(0)}%)`,
      `| calls ${last.a.calls} -> ${last.b.calls} -> ${last.c.calls} | tris ${last.a.tris} -> ${last.c.tris} | textures ${last.a.textures} -> ${last.c.textures} (${last.c.texMB} MB tracked)`);
  }
  await browser.close();
})();
