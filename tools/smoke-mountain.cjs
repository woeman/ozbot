// Browser test of Mountainside inside the hub: the Jindabyne panel, opening the game in its frame, a month played
// there moving the whole country on, and handing the company back. Needs `npm run build` and a copy of the game
// in mountain/ (tools/sync-mountain.sh <folder> --web or --page). Serves the hub from a local web server.
// SHOTS=dir saves screenshots. Software graphics are slow: allow several minutes.
const { chromium } = require("playwright");
const http = require("http"), path = require("path"), fs = require("fs"), assert = require("assert");
const root = path.resolve(__dirname, "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".webp": "image/webp", ".mp3": "audio/mpeg" };

(async () => {
  assert.ok(fs.existsSync(path.join(root, "mountain", "index.html")), "mountain/index.html is missing: run tools/sync-mountain.sh <Mountainside folder> --web");
  const server = http.createServer((req, res) => {
    const file = path.join(root, decodeURIComponent(req.url.split("?")[0]).replace(/\/$/, "/index.html"));
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" }); fs.createReadStream(file).pipe(res);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const shots = process.env.SHOTS; if (shots) fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: shots ? 2 : 1 });
  const errors = []; page.on("pageerror", (e) => errors.push(e.message)); page.on("console", (m) => { if (m.type() === "error" && !/favicon|fonts\.g|ERR_|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  const shot = async (name) => { if (shots) { await page.waitForTimeout(1500); await page.screenshot({ path: path.join(shots, name + ".png"), timeout: 120000 }).catch((e) => console.log("no screenshot:", name, e.message.split("\n")[0])); } };
  const text = (sel) => page.locator(sel).innerText();
  // The game's lowest graphics setting, so software rendering can keep up.
  await page.addInitScript(() => { try { localStorage.setItem("msv2-settings", JSON.stringify({ quality: "low", sound: 0, reduced: true })); } catch (e) {} });

  await page.goto(base + "index.html?new&seed=7");
  await page.waitForFunction(() => window.hub && window.oz && window.oz.ready, null, { timeout: 120000 });
  await page.getByRole("button", { name: /^Observe/ }).click();
  // Jindabyne's engine loads in the background; the panel says so until it has
  await page.evaluate(() => window.oz.selectSite(window.oz.G.sites.find((s) => s.id === "mountainside")));
  assert.match(await text("#side"), /The company today/i);
  await page.waitForFunction(() => window.hub.game.mountainView().ready, null, { timeout: 120000 });
  for (let i = 0; i < 4; i++) await page.locator("#step").click();
  assert.match(await text("#brand .date"), /May 2027/);
  assert.match(await text("#side"), /Net worth\s*\$\d/); assert.match(await text("#side"), /Homes with no insurance\s*\d+%/);
  assert.ok(await page.locator("#playMountain").isEnabled(), "Play Mountainside is offered");
  assert.equal(await page.evaluate(() => window.hub.game.mountainView().report.date), "2027-04", "April's report is the latest"); assert.ok(await page.evaluate(() => window.hub.game.snap.sites.mountainside.lastReport), "and it reached the economy");
  await shot("10-site-jindabyne");

  // open the game in its frame
  await page.locator("#playMountain").click();
  await page.waitForSelector("#mountainPlay.ready", { timeout: 600000 });
  const frame = page.frames().find((f) => /mountain\/index\.html/.test(f.url()));
  await frame.waitForFunction(() => window.HSJ && window.HSJ.S && window.HSJ.S.link, null, { timeout: 120000 });
  assert.equal(await frame.evaluate(() => window.HSJ.S.day), 120, "the company arrives on 1 May 2027");
  assert.equal(await page.evaluate(() => window.hub.game.mountain.mode), "player");
  await shot("11-jindabyne-open");
  // play to the end of May: the frame asks the hub, the hub answers, the month closes, the country moves on
  // (a storm or fire stops the clock, as it does for a player, so keep pressing "Next month" until the month is over)
  const where = async () => JSON.stringify({ hub: await page.evaluate(() => window.hub.game.snap.date), ...(await frame.evaluate(() => ({ day: window.HSJ.S.day, dlg: !!window.HSJ.inDlg, scene: !!window.HSJ.inScene, modal: document.querySelector("#modal")?.classList.contains("on") }))) });
  const playTo = async (day) => {
    for (let i = 0; i < 120 && (await frame.evaluate(() => window.HSJ.S.day)) < day; i++) {
      await frame.evaluate((d) => { const A = window.HSJ; document.querySelector("#dlg")?.classList.remove("on"); A.inDlg = false; A.runTo(d - A.S.day); }, day);
      await page.waitForTimeout(500);
    }
    assert.equal(await frame.evaluate(() => window.HSJ.S.day), day, "played to day " + day + ": " + (await where()));
  };
  await playTo(150);
  await page.waitForFunction(() => window.hub.game.snap.date === "2027-06", null, { timeout: 60000 }).catch(async (e) => { throw new Error("the map did not move on: " + (await where())); });
  assert.equal(await frame.evaluate(() => window.HSJ.S.day), 150);
  assert.equal(await page.evaluate(() => window.hub.game.mountainView().report.date), "2027-05");
  assert.match(await text("#mountainPlay .info"), /June 2027 on the map/);
  // a linked company is saved by the hub, not by the game page
  assert.equal(await frame.evaluate(() => { window.HSJ.saveGame("1", true); return localStorage.getItem("msv2-save-1"); }), null);
  // leave part-way through June: the company comes back as it stands and the manager takes over
  await playTo(162);
  await page.locator("#mountainBack").click();
  await page.waitForFunction(() => !document.getElementById("mountainPlay"), null, { timeout: 30000 });
  assert.equal(await page.evaluate(() => window.hub.game.mountain.mode), "auto");
  assert.equal(await page.evaluate(() => window.hub.game.mountain.raw.day), 162, "handed back on 13 June");
  await page.locator("#step").click();
  assert.match(await text("#brand .date"), /July 2027/);
  assert.equal(await page.evaluate(() => window.hub.game.mountainView().status.date), "2027-07");
  await shot("12-back-on-the-map");

  assert.deepEqual(errors, [], "no errors on the page");
  await browser.close(); server.close();
  console.log("Mountainside in the hub: all checks passed.");
})().catch((e) => { console.error(e); process.exit(1); });
