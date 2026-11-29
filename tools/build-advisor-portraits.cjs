// Renders each adviser's still portrait from their 3D model and writes hub/advisors/portraits.js.
// Run after tools/build-advisors.mjs and `npm run build` (it needs dist/advisors-3d.js), then build again.
//   npm i --no-save sharp && node tools/build-advisor-portraits.cjs
const { chromium } = require("playwright"); const fs = require("fs"), path = require("path"); const sharp = require("sharp");
const root = path.resolve(__dirname, "..");
(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: 250, height: 290 }, deviceScaleFactor: 1.5 });
  page.on("pageerror", (e) => console.error(e.message));
  await page.goto("file://" + path.join(root, "tools", "advisor-portraits.html")); await page.waitForFunction(() => window.ready);
  const out = {};
  for (const id of ["smith", "keynes", "hayek", "ricardo", "malthus", "luxemburg"]) {
    await page.evaluate((who) => window.showWho(who), id);
    const webp = await sharp(await page.locator("#cv").screenshot({ omitBackground: true })).webp({ quality: 72, alphaQuality: 80 }).toBuffer();
    out[id] = "data:image/webp;base64," + webp.toString("base64"); console.log(id, (webp.length / 1024).toFixed(1) + " KB");
  }
  fs.writeFileSync(path.join(root, "hub", "advisors", "portraits.js"), "// Still portraits of the advisers (rendered from their 3D models by tools/build-advisor-portraits.cjs), shown\n// until the 3D figure has loaded and wherever a small face is needed. Generated: do not edit by hand.\nexport const PORTRAITS = " + JSON.stringify(out, null, 1) + ";\n");
  await browser.close();
})();
