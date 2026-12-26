// Browser smoke test: opens index.html from file://, plays both seats, and checks the screen.
// Run `npm run build` first. SHOTS=dir saves screenshots.
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs"), assert = require("assert");

(async () => {
  const shots = process.env.SHOTS; if (shots) fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: shots ? 2 : 1 });
  page.setDefaultTimeout(120000);                 // software rendering is slow
  const errors = []; page.on("pageerror", (e) => errors.push(e.message)); page.on("console", (m) => {
    // The hub probes for a local copy of each business game (farm/present.js and the like); a miss is expected when there is none.
    if (m.type() === "error" && !/\/present\.js$/.test(m.location().url || "")) errors.push(m.text());
  });
  const shot = async (name) => { if (shots) { await page.waitForTimeout(1500); await page.screenshot({ path: path.join(shots, name + ".png") }); } };
  await page.goto("file://" + path.resolve(__dirname, "..", "index.html") + "?new&seed=7");
  await page.waitForFunction(() => window.hub && window.oz && window.oz.ready, null, { timeout: 120000 });
  const text = (sel) => page.locator(sel).innerText();

  // welcome card, then take both seats
  assert.ok(await page.locator("#welcome .card").isVisible(), "welcome card shows");
  await shot("01-welcome");
  await page.locator("#welcome .setup .seg").first().getByRole("button", { name: "Off" }).click();   // a quiet world for the scripted part
  await page.getByRole("button", { name: /^Both seats/ }).click();
  assert.match(await text("#brand .date"), /January 2027/);
  assert.match(await text("#inds"), /4\.85%/);
  assert.equal(await page.evaluate(() => window.hub.game.seed), 7, "?seed=7 names the world that the welcome card starts");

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
  assert.match(await text("#drawer .bud-preview"), /about \$\d+bn a year more into the economy/, "the Budget screen adds the draft up in dollars");
  await shot("03-budget");
  await page.locator("#fiscalBudget").click();
  assert.match(await text("#budgetNote"), /Budget delivered/);
  assert.match(await text("#budgetNote"), /What to watch/i);
  // Budget night: how each group of voters took it, and the Opposition's reply
  assert.match(await text("#election"), /Budget night/i);
  assert.match(await text("#election"), /mortgage belt/i);
  await shot("03b-budget-night");
  await page.locator("#budgetOk").click();
  assert.ok(!(await page.locator("#election").isVisible()), "the Budget night card closes");
  assert.match(await text("#pollChip"), /\d/, "the poll chip is in the top bar");
  // later Budget nights and election nights are part of the game now; the rest of this script is about other things
  await page.addLocatorHandler(page.locator("#election #budgetOk, #election #electionOk"), async (b) => { await b.first().click(); });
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
  await page.locator("#drawer > .head .x").click();
  await page.getByRole("button", { name: "Jobs", exact: true }).click();
  assert.match(await text("#labels"), /% unemployed/);
  assert.match(await text("#lensKey"), /Unemployment by state/i, "a lens says what its colours mean");
  await shot("05-lens-jobs");
  await page.getByRole("button", { name: "Map", exact: true }).click();

  // hand both seats back and let it play; then reload and resume from the autosave
  await page.evaluate(() => { window.hub.game.setSeat("rba", "auto"); window.hub.game.setSeat("treasurer", "auto"); window.hub.st.speed = 2; window.hub.setPlaying(true); });
  await page.waitForFunction(() => window.hub.game.month >= 9, null, { timeout: 60000 });
  await page.evaluate(() => window.hub.setPlaying(false));
  const date = await text("#brand .date");
  await shot("06-observe");
  const reopen = async () => {
    await page.goto("file://" + path.resolve(__dirname, "..", "index.html"));
    await page.waitForFunction(() => window.hub && window.oz && window.oz.ready, null, { timeout: 120000 });
    return page.evaluate(() => window.hub.loaded);
  };
  const keys = () => page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("ozbot.hub.autosave")).sort());
  const inDb = () => page.evaluate(() => new Promise((ok) => { const r = indexedDB.open("ozbot", 1); r.onsuccess = () => { const q = r.result.transaction("saves").objectStore("saves").get("hub.autosave"); q.onsuccess = () => ok(q.result ? q.result.save.savedAt : null); }; }));
  assert.equal(await reopen(), true, "the autosave was found");
  assert.equal(await text("#brand .date"), date, "autosave resumes on the same month");
  assert.ok(await page.locator("#welcome").isHidden());

  // ---- saves: the autosave lives in IndexedDB, an old localStorage autosave still loads and is moved, and a lost closing write is covered
  await page.evaluate(() => window.hub.store.write(window.hub.game.serialize()));
  assert.deepEqual(await keys(), [], "nothing of the autosave is left in localStorage once it is in IndexedDB");
  assert.equal(await inDb(), await page.evaluate(() => window.hub.game.snap.date));
  // an old-style autosave, as every game saved before this change has: plain JSON under the v1 key, nothing in IndexedDB
  const old = await page.evaluate(async () => {
    const g = window.hub.game; for (let i = 0; i < 4; i++) { const gt = g.gate(); if (gt && gt.seat === "rba") g.decideRate(g.snap.national.cash); if (g.step().blocked) break; }
    const save = g.serialize(), date = g.snap.date;
    window.hub.st.game = null;                                          // so leaving the page writes nothing over it
    await new Promise((ok) => { const r = indexedDB.deleteDatabase("ozbot"); r.onsuccess = r.onerror = r.onblocked = ok; });
    localStorage.setItem("ozbot.hub.autosave.v1", JSON.stringify(save));
    return date;
  });
  assert.equal(await reopen(), true, "the old autosave was found");
  assert.equal(await page.evaluate(() => window.hub.game.snap.date), old, "an autosave from before this change resumes on its month");
  await page.evaluate(() => window.hub.store.write(window.hub.game.serialize()));
  assert.deepEqual(await keys(), [], "the old autosave has been moved out of localStorage");
  assert.equal(await inDb(), old);
  // closing the page: the save reaches IndexedDB or, failing that, the spare copy; either way the next visit resumes there
  const closed = await page.evaluate(() => { window.hub.step(); return window.hub.game.snap.date; });
  assert.equal(await reopen(), true);
  assert.equal(await page.evaluate(() => window.hub.game.snap.date), closed, "a month played just before closing the page is kept");
  // a 60-year game is stored whole
  const long = await page.evaluate(async () => {
    const g = window.hub.game; g.setSeat("rba", "auto"); g.setSeat("treasurer", "auto"); g.shocks.on = false;
    let stuck = null; while (g.month < 720) { const m = g.month, r = g.step(); if (r.blocked || g.month === m) { stuck = JSON.stringify(r).slice(0, 300); break; } }
    const r = await window.hub.store.write(g.serialize());
    return { date: g.snap.date, month: g.month, r, stuck, plain: JSON.stringify(g.serialize()).length };
  });
  assert.ok(long.month >= 720, "played to " + long.date + (long.stuck ? ", then stopped on " + long.stuck : "")); assert.deepEqual(long.r, { ok: true, where: "indexedDB" });
  assert.equal(await reopen(), true);
  assert.equal(await page.evaluate(() => window.hub.game.snap.date), long.date, `a 60-year game (${long.plain} characters as plain JSON) resumes`);

  // opening a "?new" address and leaving again without starting a game leaves the saved game alone
  await page.goto("file://" + path.resolve(__dirname, "..", "index.html") + "?new");
  await page.waitForFunction(() => window.hub && window.oz && window.oz.ready, null, { timeout: 120000 });
  assert.equal(await page.evaluate(() => window.hub.loaded), false);
  assert.equal(await reopen(), true, "the saved game is still there after a visit to ?new");
  assert.equal(await page.evaluate(() => window.hub.game.snap.date), long.date);

  // ---- milestone 5: shocks, response cards, map effects, Observe mode
  await page.goto("file://" + path.resolve(__dirname, "..", "index.html") + "?new&seed=7");
  await page.waitForFunction(() => window.hub && window.oz && window.oz.ready, null, { timeout: 120000 });
  await page.locator("#welcome .setup .seg").first().getByRole("button", { name: "Off" }).click();
  await page.getByRole("button", { name: /^Treasurer/ }).click();
  await page.locator("#eventsBtn").click();
  assert.match(await text("#events"), /Rare and severe/i);
  await shot("08-shock-console");
  await page.locator("#events .ev-row", { hasText: "Cyclone" }).getByRole("button", { name: "Sev" }).click();
  assert.ok(await page.locator("#decision .card").isVisible(), "the Treasurer is asked to respond");
  assert.match(await text("#decision"), /Cyclone \w+/i);
  assert.match(await text("#decision"), /Treasury advice/i);
  assert.match(await text("#play"), /Decide/);
  await shot("09-response-card");
  // Enter and Space play the month; they must not answer a response card, and a disaster card is not Budget night
  await page.mouse.move(540, 560);
  await page.keyboard.press("Enter"); await page.keyboard.press("Space");
  assert.ok(await page.locator("#decision .card").isVisible(), "Enter and Space leave the card unanswered");
  assert.ok(await page.evaluate(() => { const g = window.hub.game.gate(); return !!(g && g.shock); }), "the response is still owed");
  await page.evaluate(() => window.hub.openDrawer("treasurer"));
  assert.doesNotMatch(await text("#drawer"), /Budget time|Deliver the Budget/, "a disaster card does not bring out the Budget prompts");
  await page.evaluate(() => window.hub.sx.ask());
  await page.locator("#decision .dc-card.advised").click();
  assert.ok(await page.locator("#decision").isHidden());
  await page.locator("#step").click(); await page.locator("#step").click();
  assert.match(await text("#seats .rail"), /Cyclone/i);
  assert.ok(await page.evaluate(() => window.hubFx.ready && window.hub.game.visuals().some((v) => v.type === "cyclone")), "the cyclone is on the map");
  assert.ok(await page.locator("#explain").isVisible(), "the explainer card shows the story");
  await page.locator("#seats .rail-ev").first().click();
  assert.match(await text("#side"), /Why it matters/i);
  await shot("10-cyclone-on-map");
  // the stand-in manager shut the mine
  await page.evaluate(() => window.oz.selectSite(window.oz.G.sites.find((s) => s.id === "mine")));
  assert.match(await text("#side"), /The manager.s report/i);
  await page.locator("#side .x").click();
  // a megafire and a great flood for the gallery, then Observe mode
  await page.evaluate(() => { const g = window.hub.game; g.setSeat("treasurer", "auto"); g.triggerEvent("megafire", "severe"); g.triggerEvent("centuryFlood", "major"); window.hub.step(); window.hub.step(); });
  await page.evaluate(() => { const v = window.hub.game.visuals().find((x) => x.type === "megafire"); window.hub.sx.lookAt(v.lon, v.lat, 900); });
  await page.waitForTimeout(shots ? 4000 : 200);
  await shot("11-megafire");
  await page.evaluate(() => { const v = window.hub.game.visuals().find((x) => x.type === "flood"); if (v) window.hub.sx.lookAt(v.lon, v.lat, 700); });
  await page.waitForTimeout(shots ? 4000 : 200);
  await shot("12-flood");
  await page.evaluate(() => { window.hub.game.shocks.on = true; });
  await page.locator("#observeBtn").click();
  assert.match(await text("#observeBtn"), /Observing/i);
  await page.waitForFunction((m) => window.hub.game.month >= m, await page.evaluate(() => window.hub.game.month + 2), { timeout: 60000 });
  assert.ok(await page.locator("#ticker .tape").isVisible(), "the news tape scrolls in Observe mode");
  await page.locator("#explain").waitFor({ state: "visible", timeout: 90000 });   // the card hides between stories and in a quiet month
  await shot("13-observe");
  await page.evaluate(() => window.hub.setPlaying(false));

  assert.deepEqual(errors, [], "no page errors: " + errors.join(" | "));
  await browser.close();
  console.log("browser smoke test passed");
})().catch((e) => { console.error(e); process.exit(1); });
