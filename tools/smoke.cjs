// Browser smoke test: opens index.html from file://, plays both seats, and checks the screen.
// Run `npm run build` first. SHOTS=dir saves screenshots.
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs"), assert = require("assert");

(async () => {
  const shots = process.env.SHOTS; if (shots) fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: shots ? 2 : 1 });
  const errors = []; page.on("pageerror", (e) => errors.push(e.message)); page.on("console", (m) => { if (m.type() === "error" && !/ERR_FILE_NOT_FOUND/.test(m.text())) errors.push(m.text()); }); // a missing farm/ or station/ copy is expected
  const shot = async (name) => { if (shots) { await page.waitForTimeout(1500); await page.screenshot({ path: path.join(shots, name + ".png") }); } };
  await page.goto("file://" + path.resolve(__dirname, "..", "index.html") + "?new&seed=7");
  await page.waitForFunction(() => window.hub && window.oz && window.oz.ready, null, { timeout: 120000 });
  const text = (sel) => page.locator(sel).innerText();

  // welcome card, then take both seats
  assert.ok(await page.locator("#welcome .card").isVisible(), "welcome card shows");
  await shot("01-welcome");
  await page.getByRole("button", { name: /^Both seats/ }).click();
  assert.match(await text("#brand .date"), /January 2027/);
  assert.match(await text("#inds"), /4\.85%/);

  // the Governor is asked before the February meeting
  assert.match(await text("#drawer"), /The Board meets in February/);
  assert.match(await text("#play"), /Decide/);
  await page.getByRole("button", { name: "−0.25" }).click();
  assert.match(await text("#draftRate"), /4\.60%/);
  await shot("02-governor");
  await page.locator("#confirmRate").click();
  await page.locator("#step").click();
  assert.match(await text("#brand .date"), /February 2027/);
  assert.match(await text("#inds"), /4\.60%/);
  assert.match(await text("#ticker"), /Reserve Bank/);
  assert.match(await text("#markets"), /AUD\/USD\s*0\.\d{4}/);
  assert.match(await text("#markets"), /shares/i);

  // run to the Budget: lodge "hold" at each meeting on the way
  for (let i = 0; i < 6 && !/Budget time/.test(await text("#drawer").catch(() => "")); i++) {
    if (await page.locator("#confirmRate").isVisible().catch(() => false) && /Decide/.test(await text("#play"))) await page.locator("#confirmRate").click();
    await page.locator("#step").click();
  }
  assert.match(await text("#drawer"), /Budget time/);
  assert.match(await text("#brand .date"), /April 2027/);
  await page.locator("#lv-purchasesAdj").fill("0.01");
  await shot("03-budget");
  await page.locator("#fiscalBudget").click();
  assert.match(await text("#seats"), /start on 1 July/);

  // a site panel from the map, the news, a chart and a lens
  await page.evaluate(() => window.oz.selectSite(window.oz.G.sites.find((s) => s.id === "mine")));
  assert.match(await text("#side"), /Tom Price/);
  assert.match(await text("#side"), /Iron ore price/);
  await shot("04-site-mine");
  // the farm is connected: its own figures, and a way in
  await page.evaluate(() => window.oz.selectSite(window.oz.G.sites.find((s) => s.id === "kurrajong")));
  assert.match(await text("#side"), /The farm today/i);
  assert.match(await text("#side"), /Net worth\s*\$\d/);
  assert.ok(await page.locator("#playFarm").isEnabled(), "Play the farm is offered");
  await shot("07-site-farm");
  // the cattle station in the Northern Territory is connected the same way
  await page.evaluate(() => window.oz.selectSite(window.oz.G.sites.find((s) => s.id === "station")));
  assert.match(await text("#side"), /Tennant Creek/);
  assert.match(await text("#side"), /The station today/i);
  assert.match(await text("#side"), /Live export out of Darwin/);
  assert.ok(await page.locator("#playStation").isEnabled(), "Play the station is offered");
  await shot("08-site-station");
  await page.locator("#ticker").click();
  assert.match(await text("#side"), /Budget: government spending up 1\.0% of GDP/);
  await page.locator(".ind", { hasText: "Inflation" }).click();
  assert.ok(await page.locator("canvas.chart").isVisible());
  await page.evaluate(() => window.oz.setView("continent", true));
  await page.locator("#drawer .x").click();
  await page.getByRole("button", { name: "Jobs", exact: true }).click();
  assert.match(await text("#labels"), /% unemployed/);
  await shot("05-lens-jobs");
  await page.getByRole("button", { name: "Map", exact: true }).click();

  // hand both seats back and let it play; then reload and resume from the autosave
  await page.evaluate(() => { window.hub.game.setSeat("rba", "auto"); window.hub.game.setSeat("treasurer", "auto"); window.hub.st.speed = 2; window.hub.setPlaying(true); });
  await page.waitForFunction(() => window.hub.game.month >= 9, null, { timeout: 60000 });
  await page.evaluate(() => window.hub.setPlaying(false));
  const date = await text("#brand .date");
  await shot("06-observe");
  await page.goto("file://" + path.resolve(__dirname, "..", "index.html"));
  await page.waitForFunction(() => window.hub && window.oz && window.oz.ready, null, { timeout: 120000 });
  assert.equal(await text("#brand .date"), date, "autosave resumes on the same month");
  assert.ok(await page.locator("#welcome").isHidden());

  assert.deepEqual(errors, [], "no page errors");
  await browser.close();
  console.log("browser smoke test passed");
})().catch((e) => { console.error(e); process.exit(1); });
