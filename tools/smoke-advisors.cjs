// Browser smoke test for the advisory team: opens index.html from file://, and checks the dock, the
// 3D figure, a briefing, an action and the team panel. Run `npm run build` first. SHOTS=dir saves screenshots.
// (Software rendering is slow with two WebGL canvases, so the timeouts are long.)
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs"), assert = require("assert");

(async () => {
  const shots = process.env.SHOTS; if (shots) fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: shots ? 2 : 1 });
  page.setDefaultTimeout(240000);
  const errors = []; page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/ERR_FILE_NOT_FOUND/.test(m.text())) errors.push(m.text()); }); // the farm probes farm/present.js, absent in a bare checkout
  const shot = async (name) => { if (shots) { await page.waitForTimeout(1500); await page.screenshot({ path: path.join(shots, name + ".png") }); } };
  await page.goto("file://" + path.resolve(__dirname, "..", "index.html") + "?new&seed=7");
  await page.waitForFunction(() => window.hub && window.oz && window.oz.ready && window.advisors);
  const text = (sel) => page.locator(sel).innerText();

  // the Governor is briefed by Hayek before the first meeting
  await page.getByRole("button", { name: /^Both seats/ }).click();
  await page.waitForFunction(() => !document.querySelector(".adv-bubble").hidden);
  assert.match(await text(".adv-bubble"), /Friedrich Hayek/i);
  assert.match(await text(".adv-bubble"), /The Board meets in February/i);
  assert.match(await text(".adv-plate"), /Hayek/i);

  // the 3D figure arrives after the map, from script files (no fetch, so file:// works)
  await page.waitForFunction(() => document.querySelector(".adv-figure.live") && window.advisors.stage && window.advisors.stage.current === "hayek");
  await shot("advisers-01-governor");

  // a month on: the first lesson is ticked, and an adviser's button drives the hub
  await page.locator("#confirmRate").click(); await page.locator("#step").click();
  await page.waitForFunction(() => window.advisors.lessons.done.has("clock"));
  await page.evaluate(() => window.advisors.act({ do: ["chart", "aud"] }));
  assert.match(await text("#side"), /Dollar/);
  await page.waitForFunction(() => /David Ricardo/i.test(document.querySelector(".adv-bubble").innerText));
  assert.ok(await page.evaluate(() => window.advisors.lessons.done.has("dollar")));
  await shot("advisers-02-dollar");

  // the team panel: briefings, lessons, questions, team
  await page.locator(".adv-figure").click();
  assert.match(await text(".adv-panel"), /Your advisers/i);
  await page.getByRole("tab", { name: /Lessons/ }).click();
  assert.match(await text(".adv-panel"), /Start the clock/);
  await shot("advisers-03-lessons");
  await page.getByRole("tab", { name: "Ask" }).click();
  await page.getByRole("button", { name: "What is the cash rate?" }).click();
  assert.match(await text(".adv-panel"), /set by the Reserve Bank at eight meetings a year/);
  await page.getByRole("tab", { name: "Team" }).click();
  assert.match(await text(".adv-panel"), /Rosa Luxemburg/);
  await shot("advisers-04-team");
  await page.locator(".adv-panel .x").click();

  // a shock is explained by the adviser whose desk it is
  await page.evaluate(() => { const g = window.hub.game; g.triggerEvent("drought"); if (g.gate() && g.gate().seat === "rba") g.decideRate(g.snap.national.cash); window.hub.step(); });
  await page.waitForFunction(() => window.advisors.tips.some((t) => t.key === "shock-drought"));
  await page.getByRole("button", { name: "Thomas Malthus" }).click(); // a decision owed speaks first; his face on the dock carries a dot
  await page.waitForFunction(() => /Thomas Malthus/i.test(document.querySelector(".adv-bubble").innerText));
  assert.match(await text(".adv-bubble"), /supply shock/);
  await page.waitForFunction(() => window.advisors.stage.current === "malthus");
  await shot("advisers-05-drought");

  assert.deepEqual(errors, [], "no page errors");
  await browser.close();
  console.log("advisers smoke test passed");
})().catch((e) => { console.error(e); process.exit(1); });
