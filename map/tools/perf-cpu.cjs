// --- polish --- Draw cost of one or more builds as CPU TIME per frame, which other work on the machine does not distort
// the way wall-clock frame times are (perf-ab.cjs swung by 2x from run to run on a busy machine). Under software GL the
// browser's GPU process does the drawing on the CPU, so its CPU time IS the drawing cost; the page's own JavaScript is
// counted too (every process of the browser, read from /proc: Linux only).
//   node map/tools/perf-cpu.cjs label=<folder> [label=<folder> ...]
// Each folder must be a COMPLETE checkout with dist/ built (for an older build: `git worktree add <folder> <commit>`).
// A folder with only some of the files draws differently and is not a fair comparison. The hub's panels and title
// are hidden, so this is the map alone. Env: VIEWS=uluru,alps,tilt,continent  N=6 (frames)  ROUNDS=3  SIZE=720x450.
// Each view is timed with the detail textures off and on (builds without them: once).
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs"), cp = require("child_process");
const VIEWS = { continent: [134.0, -28.3, 6200], uluru: [131.0, -25.3, 95], downs: [151.2, -27.5, 120], alps: [148.45, -36.35, 150], pilbara: [117.9, -22.6, 160], topend: [132.6, -13.2, 300], tilt: [149.0, -33.0, 220, 0, 0.5] };
const N = +(process.env.N || 5), ROUNDS = +(process.env.ROUNDS || 2), only = (process.env.VIEWS || "uluru,downs,alps").split(",");
const [vw, vh] = (process.env.SIZE || "720x450").split("x").map(Number);
function tree(tag) {   // pids of the browser launched with --ozperf=<tag> and all its descendants
  const rows = cp.execSync("ps -eo pid,ppid,args --no-headers").toString().split("\n").map((l) => l.trim().match(/^(\d+)\s+(\d+)\s+(.*)$/)).filter(Boolean).map((m) => ({ pid: +m[1], ppid: +m[2], args: m[3] }));
  const root = rows.find((r) => r.args.includes("--ozperf=" + tag) && !r.args.includes("--type="));
  if (!root) return [];
  const out = [root.pid]; for (let i = 0; i < out.length; i++) for (const r of rows) if (r.ppid === out[i]) out.push(r.pid);
  return out;
}
function cpuMs(pids) { let t = 0; for (const p of pids) { try { const s = fs.readFileSync(`/proc/${p}/stat`, "utf8"); const f = s.slice(s.lastIndexOf(")") + 2).split(" "); t += +f[11] + +f[12]; } catch (e) {} } return t * 10; }
(async () => {
  const res = {};
  for (const arg of process.argv.slice(2)) {
    const [label, root] = arg.split("=");
    const tag = label + Date.now();
    const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--ozperf=" + tag] });
    const page = await browser.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: 1 });
    page.setDefaultTimeout(900000); page.on("pageerror", (e) => console.error("pageerror", e.message));
    await page.goto("file://" + path.join(path.resolve(root), "index.html") + "?new&seed=7&quiet&detail=1", { waitUntil: "commit" });
    await page.waitForFunction(() => window.oz && window.oz.ready, null, { timeout: 900000 });
    await page.addStyleTag({ content: ".hub, #nav, #fps, #help, #vignette, #labels, #title, #welcome { display: none !important; }" });   // the map alone: no title painting or panels to composite
    const hasDetail = await page.evaluate(async () => { window.oz.paused = false; const r = window.oz.detailReady ? await window.oz.detailReady() : null; window.oz.paused = true; return r; });
    const pids = tree(tag);
    const run = async (v, detail, frames) => { await page.evaluate(async ([v, detail, frames]) => {
      const oz = window.oz, raf = () => new Promise((r) => requestAnimationFrame(r));
      oz.paused = false; oz.S.lighting.autoTime = false; if (detail !== null) oz.S.quality.detailTextures = detail;
      oz.lookAt(...v); for (let i = 0; i < frames; i++) await raf(); oz.paused = true;
    }, [v, detail, frames]); };
    res[label] = {};
    for (const name of only) {
      const v = VIEWS[name], acc = { off: [], on: [], idle: [] };
      for (let r = 0; r < ROUNDS; r++) for (const mode of hasDetail === null ? ["off"] : ["off", "on"]) {
        await run(v, hasDetail === null ? null : mode === "on", 3);                 // settle
        const c0 = cpuMs(pids); await run(v, hasDetail === null ? null : mode === "on", N); acc[mode].push((cpuMs(pids) - c0) / N);
      }
      const med = (x) => x.slice().sort((a, b) => a - b)[Math.floor((x.length - 1) / 2)];
      res[label][name] = { off: Math.round(med(acc.off)), on: acc.on.length ? Math.round(med(acc.on)) : null, raw: acc };
      console.log(label.padEnd(8), name.padEnd(10), `CPU ms/frame: detail off ${res[label][name].off}` + (acc.on.length ? `, on ${res[label][name].on} (+${((res[label][name].on / res[label][name].off - 1) * 100).toFixed(0)}%)` : ""), JSON.stringify(acc, (k, x) => typeof x === "number" ? Math.round(x) : x), "pids", pids.length);
    }
    await browser.close();
  }
})();
