// Bundles the hub (map + shared economy + panels) into dist/hub.js. index.html loads it as a plain
// script, so the game runs by double-clicking index.html with no server.
import { build, context } from "esbuild";

const opts = {
  entryPoints: ["hub/main.js"], bundle: true, format: "iife", outfile: "dist/hub.js",
  minify: !process.argv.includes("--dev"), sourcemap: false, logLevel: "info", target: "es2022",
};
// The advisory team is two more files, so the map never waits for it and dist/hub.js is untouched by it:
// dist/advisors.js (briefings, lessons, the dock) and dist/advisors-3d.js (three.js stage, loaded last).
const extra = [
  { ...opts, entryPoints: ["hub/advisors/main.js"], outfile: "dist/advisors.js", loader: { ".css": "text" } },
  { ...opts, entryPoints: ["hub/advisors/stage.js"], outfile: "dist/advisors-3d.js",
    // its own copy of three.js, beside the map's: keep three's "multiple instances" warning out of the console
    banner: { js: "var __ozThree=window.__THREE__;delete window.__THREE__;" }, footer: { js: "window.__THREE__=__ozThree;" } },
];
if (process.argv.includes("--watch")) { for (const o of [opts, ...extra]) { const ctx = await context({ ...o, minify: false }); await ctx.watch(); } }
else for (const o of [opts, ...extra]) await build(o);
