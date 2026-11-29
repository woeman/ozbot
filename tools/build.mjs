// Bundles the hub (map + shared economy + panels) into dist/hub.js. index.html loads it as a plain
// script, so the game runs by double-clicking index.html with no server.
import { build, context } from "esbuild";

const opts = {
  entryPoints: ["hub/main.js"], bundle: true, format: "iife", outfile: "dist/hub.js",
  minify: !process.argv.includes("--dev"), sourcemap: false, logLevel: "info", target: "es2022",
};
if (process.argv.includes("--watch")) { const ctx = await context({ ...opts, minify: false }); await ctx.watch(); }
else await build(opts);
