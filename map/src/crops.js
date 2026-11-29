// --- crops agent ---
// Australia's crop districts, each laid out on its own surveyed grid and filled with fields whose look follows the
// month (S.lighting.month through the shared monthUniform):
//   cotton (black-soil beds, green rows in summer, white bolls Mar-May, pickers, round modules, gins, head ditches,
//   ring tanks), sugarcane (raised cane blocks that are crushed Jun-Nov and regrow, mills with steam, cane tramlines
//   and little trains), Riverina rice (flooded bays with contour banks), broadacre grain (wheat, barley, canola,
//   pulses, sorghum, headers on the harvest front), orchards and plantations (citrus, apples, pears, cherries,
//   stone fruit, almonds, mangoes, macadamias, avocados, bananas in blue bags, pineapples, strawberries, tea, coffee,
//   hops, sandalwood), market gardens and glasshouses, centre pivots, dairy pastures with herds and rotary dairies,
//   and Tasmania's poppies and potatoes.
// Draws: one merged field mesh (+ its shadow), building / machine / herd kits in large chunks, one cane-train mesh.
import * as THREE from "three";
import { B } from "./terrain.js";
import { mulberry, fbm, toXZ, hash2 } from "./geo.js";
import { agRegion } from "./season.js";
import { vineyardWeight } from "./vineyards.js";
import { FT, FP, fieldMaterial, kitMaterial, cropTime, cropParams, grainHarvest, cottonHarvest } from "./cropshader.js";
import { buildingKit, machineKit, herdKit, trainKit } from "./cropkit.js";

// kinds: block size along / across (km), field (cell) size, field type
const KIND = {
  grain: { s: [5.4, 5.4], cell: 2.7, t: FT.GRAIN },
  cotton: { s: [3.2, 3.2], cell: 1.6, t: FT.COTTON },
  cane: { s: [1.3, 0.8], cell: 9, t: FT.CANE },
  rice: { s: [2.8, 2.8], cell: 1.4, t: FT.RICE },
  orch: { s: [1.6, 1.2], cell: 9, t: FT.ORCH },
  pivot: { s: [1.6, 1.6], cell: 9, t: FT.PIVOT },
  dairy: { s: [2.6, 2.6], cell: 1.3, t: FT.DAIRY },
  poppy: { s: [2.4, 2.4], cell: 1.2, t: FT.POPPY },
  veg: { s: [1.4, 1.4], cell: 0.7, t: FT.VEG },
  glass: { s: [0.7, 0.5], cell: 0.35, t: FT.VEG },
  tank: { s: [3.0, 2.6], cell: 9, t: FT.TANK },
};
// orchard subtypes: row spacing (km), hedge width share, hedge height (km; 0 = drawn flat by the shader)
export const ORCH = { citrus: 0, apple: 1, stone: 2, pear: 3, mango: 4, macadamia: 5, avocado: 6, banana: 7, pineapple: 8, tea: 9, coffee: 10, hops: 11, almond: 12, sandalwood: 13, strawberry: 14 };
const ORS = [[.16, .72, .08], [.13, .58, .085], [.15, .62, .075], [.13, .58, .09], [.22, .74, .11], [.2, .76, .12], [.2, .74, .11], [.15, .8, .12],
  [.07, .6, 0], [.09, .82, 0], [.12, .7, .06], [.2, .22, .17], [.17, .66, .085], [.2, .6, .1], [.08, .55, 0]];
const O = ORCH;
const BLD = { mill: 0, gin: 1, oast: 2, dairy: 3, pack: 4, silo: 5 };

// n, lon, lat, semi-axes a (along) b (across) km, bearing of the long axis (deg), fill density, group, grid pitch km,
// mix [kind, weight, sub], buildings [kind, lon, lat], supply channels
const COT = (extra = []) => [["cotton", 0.56], ["grain", 0.24, 1], ["tank", 0.07], ["pivot", 0.04], ...extra];
const RICE = (extra = []) => [["rice", 0.5], ["grain", 0.27], ["tank", 0.03], ["pivot", 0.04], ...extra];
const CANE = (extra = []) => [["cane", 0.9], ...extra];
export const CROP_REGIONS = [
  // ---- cotton (Darling Downs, Border Rivers, Gwydir, Namoi, Macquarie, Murrumbidgee, Lachlan, St George, Emerald ...)
  { n: "Darling Downs", lon: 151.15, lat: -27.45, a: 50, b: 24, ang: 25, d: 0.85, g: "cotton", P: 3.4, mix: COT(), bld: [["gin", 151.2, -27.53], ["gin", 151.33, -27.25], ["silo", 151.08, -27.38]], ch: 1 },
  { n: "Macintyre", lon: 150.2, lat: -28.58, a: 35, b: 12, ang: 95, d: 0.7, g: "cotton", P: 3.4, mix: COT(), bld: [["gin", 150.38, -28.5]], ch: 1 },
  { n: "Gwydir", lon: 149.72, lat: -29.45, a: 55, b: 22, ang: 95, d: 0.85, g: "cotton", P: 3.4, mix: COT(), bld: [["gin", 149.95, -29.5], ["gin", 149.5, -29.38]], ch: 2 },
  { n: "Namoi", lon: 149.55, lat: -30.26, a: 50, b: 18, ang: 100, d: 0.85, g: "cotton", P: 3.4, mix: COT(), bld: [["gin", 149.4, -30.18], ["gin", 149.78, -30.36]], ch: 2 },
  { n: "Macquarie", lon: 147.85, lat: -31.65, a: 38, b: 15, ang: 150, d: 0.75, g: "cotton", P: 3.4, mix: COT(), bld: [["gin", 147.92, -31.75]], ch: 1 },
  { n: "Murrumbidgee", lon: 145.0, lat: -34.45, a: 45, b: 14, ang: 95, d: 0.65, g: "cotton", P: 3.4, mix: COT([["rice", 0.08]]), bld: [["gin", 145.3, -34.4]], ch: 2 },
  { n: "Lachlan", lon: 145.55, lat: -33.45, a: 25, b: 12, ang: 140, d: 0.55, g: "cotton", P: 3.4, mix: COT([["pivot", 0.12], ["orch", 0.12, O.almond]]), bld: [["gin", 145.6, -33.52]] },
  { n: "St George", lon: 148.6, lat: -28.05, a: 30, b: 13, ang: 60, d: 0.75, g: "cotton", P: 3.4, mix: COT(), bld: [["gin", 148.5, -28.02]], ch: 1 },
  { n: "Emerald", lon: 148.2, lat: -23.5, a: 32, b: 16, ang: 20, d: 0.75, g: "cotton", P: 3.4, mix: COT([["orch", 0.08, O.citrus]]), bld: [["gin", 148.1, -23.58]], ch: 1 },
  { n: "Bourke", lon: 145.95, lat: -30.12, a: 15, b: 8, ang: 120, d: 0.55, g: "cotton", P: 3.4, mix: COT([["orch", 0.05, O.citrus]]) },
  { n: "Dawson", lon: 150.08, lat: -24.95, a: 18, b: 6, ang: 170, d: 0.6, g: "cotton", P: 3.4, mix: COT() },
  // ---- rice (Murrumbidgee and Coleambally irrigation areas, Murray Valley)
  { n: "Leeton MIA", lon: 146.45, lat: -34.6, a: 26, b: 14, ang: 70, d: 0.85, g: "rice", P: 3.0, mix: RICE([["orch", 0.08, O.citrus]]), bld: [["silo", 146.36, -34.58], ["pack", 146.3, -34.49]], ch: 2 },
  { n: "Griffith MIA", lon: 146.1, lat: -34.38, a: 18, b: 10, ang: 30, d: 0.7, g: "rice", P: 3.0, mix: RICE([["orch", 0.14, O.citrus], ["orch", 0.05, O.stone]]) },
  { n: "Coleambally", lon: 145.88, lat: -34.82, a: 25, b: 15, ang: 0, d: 0.85, g: "rice", P: 3.0, mix: RICE([["cotton", 0.1]]), ch: 2 },
  { n: "Murray Valley", lon: 144.85, lat: -35.45, a: 40, b: 16, ang: 95, d: 0.7, g: "rice", P: 3.0, mix: RICE(), bld: [["silo", 144.9, -35.55]], ch: 1 },
  // ---- sugarcane (Mossman to the Northern Rivers)
  { n: "Mossman", lon: 145.36, lat: -16.5, a: 10, b: 4, ang: 160, d: 0.8, g: "cane", P: 2.8, mix: CANE(), bld: [["mill", 145.375, -16.455]] },
  { n: "Mulgrave", lon: 145.78, lat: -17.12, a: 16, b: 5, ang: 165, d: 0.8, g: "cane", P: 2.8, mix: CANE(), bld: [["mill", 145.79, -17.09]] },
  { n: "Babinda-Innisfail", lon: 145.98, lat: -17.5, a: 28, b: 10, ang: 165, d: 0.8, g: "cane", P: 2.8, mix: CANE([["orch", 0.22, O.banana]]), bld: [["mill", 145.93, -17.35], ["mill", 145.99, -17.6]] },
  { n: "Tully", lon: 145.95, lat: -17.97, a: 22, b: 12, ang: 165, d: 0.85, g: "cane", P: 2.8, mix: CANE([["orch", 0.4, O.banana]]), bld: [["mill", 145.92, -17.92], ["pack", 145.98, -18.02]] },
  { n: "Herbert", lon: 146.15, lat: -18.6, a: 28, b: 11, ang: 140, d: 0.85, g: "cane", P: 2.8, mix: CANE(), bld: [["mill", 146.15, -18.66], ["mill", 146.26, -18.53]] },
  { n: "Burdekin", lon: 147.35, lat: -19.62, a: 32, b: 18, ang: 125, d: 0.85, g: "cane", P: 2.8, mix: CANE([["veg", 0.05], ["pivot", 0.03]]), bld: [["mill", 147.36, -19.6], ["mill", 147.22, -19.5], ["mill", 147.45, -19.72]] },
  { n: "Proserpine", lon: 148.58, lat: -20.42, a: 15, b: 7, ang: 150, d: 0.8, g: "cane", P: 2.8, mix: CANE(), bld: [["mill", 148.6, -20.39]] },
  { n: "Mackay", lon: 149.05, lat: -21.18, a: 45, b: 16, ang: 160, d: 0.9, g: "cane", P: 2.8, mix: CANE(), bld: [["mill", 149.1, -21.04], ["mill", 149.08, -21.2], ["mill", 148.93, -21.15], ["mill", 149.25, -21.42]] },
  { n: "Bundaberg", lon: 152.3, lat: -24.85, a: 28, b: 14, ang: 135, d: 0.8, g: "cane", P: 2.8, mix: [["cane", 0.6], ["orch", 0.16, O.macadamia], ["veg", 0.1], ["orch", 0.05, O.avocado], ["tank", 0.03], ["pivot", 0.04]], bld: [["mill", 152.25, -24.88], ["mill", 152.38, -24.92]] },
  { n: "Childers", lon: 152.27, lat: -25.25, a: 12, b: 9, ang: 135, d: 0.7, g: "cane", P: 2.8, mix: [["cane", 0.5], ["orch", 0.25, O.avocado], ["orch", 0.15, O.macadamia], ["veg", 0.1]], bld: [["mill", 152.33, -25.18], ["pack", 152.24, -25.27]] },
  { n: "Maryborough", lon: 152.68, lat: -25.55, a: 12, b: 6, ang: 150, d: 0.7, g: "cane", P: 2.8, mix: CANE(), bld: [["mill", 152.66, -25.5]] },
  { n: "Tweed", lon: 153.48, lat: -28.33, a: 11, b: 5, ang: 160, d: 0.75, g: "cane", P: 2.8, mix: CANE(), bld: [["mill", 153.5, -28.3]] },
  { n: "Richmond", lon: 153.4, lat: -29.0, a: 16, b: 7, ang: 160, d: 0.75, g: "cane", P: 2.8, mix: CANE(), bld: [["mill", 153.43, -29.04]] },
  { n: "Clarence", lon: 153.23, lat: -29.45, a: 14, b: 7, ang: 130, d: 0.75, g: "cane", P: 2.8, mix: CANE(), bld: [["mill", 153.25, -29.42]] },
  // ---- horticulture
  { n: "Coffs Harbour", lon: 153.08, lat: -30.22, a: 10, b: 4, ang: 15, d: 0.55, g: "hort", P: 1.8, slope: 0.61, mix: [["orch", 0.7, O.banana], ["glass", 0.25]], bld: [["pack", 153.1, -30.27]] },
  { n: "Carnarvon", lon: 113.72, lat: -24.85, a: 9, b: 4, ang: 60, d: 0.75, g: "hort", P: 1.8, mix: [["orch", 0.45, O.banana], ["veg", 0.35], ["orch", 0.12, O.mango]], bld: [["pack", 113.75, -24.83]] },
  { n: "Atherton", lon: 145.47, lat: -17.28, a: 18, b: 10, ang: 170, d: 0.65, g: "hort", P: 2.2, slope: 0.54, mix: [["orch", 0.25, O.avocado], ["orch", 0.15, O.banana], ["pivot", 0.1], ["orch", 0.1, O.tea], ["orch", 0.08, O.coffee], ["dairy", 0.2], ["veg", 0.1]], bld: [["pack", 145.48, -17.25], ["dairy", 145.6, -17.35]] },
  { n: "Mareeba", lon: 145.42, lat: -17.0, a: 16, b: 9, ang: 20, d: 0.6, g: "hort", P: 2.2, mix: [["orch", 0.45, O.mango], ["orch", 0.1, O.coffee], ["orch", 0.1, O.avocado], ["cane", 0.12], ["orch", 0.1, O.banana], ["pivot", 0.1]], bld: [["pack", 145.38, -17.03]], ch: 1 },
  { n: "Katherine", lon: 132.32, lat: -14.42, a: 14, b: 7, ang: 120, d: 0.8, g: "hort", P: 2.2, mix: [["orch", 0.65, O.mango], ["pivot", 0.15], ["veg", 0.1]], bld: [["pack", 132.35, -14.45]] },
  { n: "Darwin rural", lon: 131.2, lat: -12.65, a: 16, b: 9, ang: 30, d: 0.5, g: "hort", P: 2.2, mix: [["orch", 0.6, O.mango], ["orch", 0.1, O.banana], ["veg", 0.1], ["pivot", 0.1]], bld: [["pack", 131.15, -12.62]] },
  { n: "Ord River", lon: 128.72, lat: -15.62, a: 24, b: 10, ang: 160, d: 0.8, g: "hort", P: 2.6, mix: [["orch", 0.25, O.sandalwood], ["orch", 0.2, O.mango], ["pivot", 0.2, 2], ["cotton", 0.1], ["veg", 0.15]], bld: [["pack", 128.72, -15.68]], ch: 2 },
  { n: "Bowen", lon: 148.2, lat: -20.05, a: 14, b: 6, ang: 120, d: 0.6, g: "hort", P: 1.8, mix: [["orch", 0.4, O.mango], ["veg", 0.5]], bld: [["pack", 148.22, -20.05]] },
  { n: "Northern Rivers", lon: 153.42, lat: -28.82, a: 16, b: 9, ang: 20, d: 0.55, g: "hort", P: 2.0, slope: 0.54, mix: [["orch", 0.55, O.macadamia], ["orch", 0.2, O.avocado], ["dairy", 0.15], ["orch", 0.05, O.banana]], bld: [["pack", 153.45, -28.85]] },
  { n: "Sunshine Coast", lon: 152.88, lat: -26.98, a: 10, b: 6, ang: 0, d: 0.6, g: "hort", P: 1.8, mix: [["orch", 0.4, O.pineapple], ["orch", 0.25, O.strawberry], ["orch", 0.1, O.macadamia], ["veg", 0.15], ["glass", 0.05]], bld: [["pack", 152.9, -27.0]] },
  { n: "Yeppoon", lon: 150.72, lat: -23.1, a: 8, b: 5, ang: 160, d: 0.5, g: "hort", P: 1.8, mix: [["orch", 0.8, O.pineapple], ["veg", 0.2]] },
  { n: "Riverland", lon: 140.35, lat: -34.3, a: 35, b: 12, ang: 80, d: 0.8, g: "hort", P: 2.2, mix: [["orch", 0.55, O.citrus], ["orch", 0.3, O.almond], ["veg", 0.05], ["tank", 0.03], ["pivot", 0.07]], bld: [["pack", 140.25, -34.32], ["pack", 140.5, -34.4]], ch: 1 },
  { n: "Sunraysia", lon: 142.15, lat: -34.25, a: 26, b: 14, ang: 50, d: 0.75, g: "hort", P: 2.2, mix: [["orch", 0.35, O.citrus], ["orch", 0.4, O.almond], ["veg", 0.1], ["pivot", 0.05], ["tank", 0.05]], bld: [["pack", 142.3, -34.35]], ch: 1 },
  { n: "Robinvale", lon: 142.78, lat: -34.62, a: 20, b: 9, ang: 100, d: 0.8, g: "hort", P: 2.2, mix: [["orch", 0.8, O.almond], ["orch", 0.05, O.citrus], ["pivot", 0.1], ["tank", 0.05]], bld: [["pack", 142.8, -34.58]] },
  { n: "Goulburn Valley", lon: 145.4, lat: -36.38, a: 24, b: 14, ang: 0, d: 0.75, g: "hort", P: 2.2, mix: [["orch", 0.25, O.pear], ["orch", 0.15, O.apple], ["orch", 0.2, O.stone], ["dairy", 0.25, 1], ["veg", 0.05], ["tank", 0.02], ["pivot", 0.03]], bld: [["pack", 145.33, -36.3], ["pack", 145.5, -36.47]], ch: 1 },
  { n: "Batlow", lon: 148.15, lat: -35.5, a: 8, b: 5, ang: 0, d: 0.8, g: "hort", P: 1.8, slope: 0.8, mix: [["orch", 0.85, O.apple], ["orch", 0.15, O.stone]], bld: [["pack", 148.14, -35.52]] },
  { n: "Orange", lon: 149.05, lat: -33.3, a: 12, b: 7, ang: 0, d: 0.5, g: "hort", P: 1.8, slope: 0.54, mix: [["orch", 0.55, O.apple], ["orch", 0.35, O.stone], ["grain", 0.1]] },
  { n: "Young", lon: 148.3, lat: -34.3, a: 12, b: 7, ang: 20, d: 0.5, g: "hort", P: 2.0, slope: 0.54, mix: [["orch", 0.6, O.stone], ["orch", 0.1, O.apple], ["grain", 0.3]] },
  { n: "Stanthorpe", lon: 151.93, lat: -28.62, a: 12, b: 7, ang: 10, d: 0.55, g: "hort", P: 1.8, slope: 0.54, mix: [["orch", 0.55, O.apple], ["orch", 0.3, O.stone], ["veg", 0.15]] },
  { n: "Manjimup", lon: 116.15, lat: -34.25, a: 14, b: 8, ang: 10, d: 0.5, g: "hort", P: 2.0, slope: 0.54, mix: [["orch", 0.3, O.avocado], ["orch", 0.3, O.apple], ["veg", 0.2], ["dairy", 0.2]] },
  { n: "Virginia", lon: 138.56, lat: -34.66, a: 7, b: 5, ang: 0, d: 0.7, g: "hort", P: 1.6, mix: [["veg", 0.45], ["glass", 0.45], ["orch", 0.1, O.almond]] },
  { n: "Bacchus Marsh", lon: 144.44, lat: -37.68, a: 6, b: 4, ang: 0, d: 0.7, g: "hort", P: 1.6, mix: [["veg", 0.6], ["orch", 0.4, O.apple]] },
  { n: "Lindenow", lon: 147.45, lat: -37.79, a: 8, b: 3, ang: 80, d: 0.7, g: "hort", P: 1.6, mix: [["veg", 0.8], ["pivot", 0.2, 1]] },
  // ---- centre-pivot districts
  { n: "Lockyer Valley", lon: 152.28, lat: -27.56, a: 24, b: 9, ang: 100, d: 0.8, g: "pivot", P: 2.0, mix: [["veg", 0.45], ["pivot", 0.4], ["grain", 0.15]], bld: [["pack", 152.27, -27.55]] },
  { n: "Fassifern", lon: 152.6, lat: -27.95, a: 10, b: 6, ang: 0, d: 0.6, g: "pivot", P: 2.0, mix: [["veg", 0.6], ["pivot", 0.3], ["dairy", 0.1]] },
  { n: "Gingin", lon: 115.85, lat: -31.3, a: 16, b: 9, ang: 0, d: 0.55, g: "pivot", P: 2.0, mix: [["pivot", 0.55], ["veg", 0.2], ["orch", 0.1, O.citrus], ["orch", 0.15, O.avocado]] },
  { n: "Pinnaroo", lon: 140.9, lat: -35.27, a: 16, b: 9, ang: 0, d: 0.5, g: "pivot", P: 3.2, mix: [["pivot", 0.65], ["grain", 0.35]] },
  { n: "Mount Gambier", lon: 140.75, lat: -37.75, a: 20, b: 10, ang: 0, d: 0.5, g: "pivot", P: 2.6, mix: [["dairy", 0.6], ["pivot", 0.3, 1], ["veg", 0.1]], bld: [["dairy", 140.8, -37.7]] },
  // ---- dairy
  { n: "West Gippsland", lon: 145.95, lat: -38.45, a: 25, b: 12, ang: 80, d: 0.65, g: "dairy", P: 2.8, slope: 0.54, mix: [["dairy", 0.9], ["veg", 0.05], ["pivot", 0.05, 1]] },
  { n: "Macalister", lon: 147.0, lat: -37.95, a: 18, b: 9, ang: 70, d: 0.8, g: "dairy", P: 2.8, mix: [["dairy", 0.65, 1], ["pivot", 0.2, 1], ["veg", 0.1], ["tank", 0.05]], ch: 1 },
  { n: "Western District", lon: 142.9, lat: -38.3, a: 38, b: 14, ang: 75, d: 0.65, g: "dairy", P: 2.8, slope: 0.47, mix: [["dairy", 0.85], ["grain", 0.15]] },
  { n: "Northern Victoria", lon: 144.95, lat: -36.25, a: 25, b: 14, ang: 0, d: 0.75, g: "dairy", P: 2.8, mix: [["dairy", 0.75, 1], ["tank", 0.05], ["veg", 0.05], ["orch", 0.1, O.stone]], ch: 2 },
  // ---- Tasmania
  { n: "Circular Head", lon: 145.12, lat: -40.88, a: 22, b: 10, ang: 90, d: 0.7, g: "tas", P: 2.6, slope: 0.47, mix: [["dairy", 0.85], ["poppy", 0.15]] },
  { n: "North West Coast", lon: 146.15, lat: -41.26, a: 35, b: 15, ang: 95, d: 0.75, g: "tas", P: 2.4, slope: 0.54, mix: [["poppy", 0.66], ["dairy", 0.2], ["veg", 0.1], ["orch", 0.06, O.hops]], bld: [["oast", 146.03, -41.3], ["dairy", 146.3, -41.25]] },
  { n: "Northern Midlands", lon: 147.1, lat: -41.65, a: 24, b: 12, ang: 160, d: 0.75, g: "tas", P: 2.4, mix: [["poppy", 0.45], ["pivot", 0.4, 1], ["grain", 0.15]], bld: [["dairy", 147.0, -41.6]] },
  { n: "Derwent Valley", lon: 146.92, lat: -42.72, a: 12, b: 5, ang: 110, d: 0.95, g: "tas", P: 1.8, slope: 0.7, mix: [["orch", 0.6, O.hops], ["orch", 0.2, O.apple], ["poppy", 0.2]], bld: [["oast", 146.9, -42.705], ["oast", 146.99, -42.745]] },
  { n: "Huon Valley", lon: 147.0, lat: -43.05, a: 13, b: 5, ang: 40, d: 0.65, g: "tas", P: 1.8, slope: 0.61, mix: [["orch", 0.7, O.apple], ["orch", 0.2, O.stone], ["dairy", 0.1]], bld: [["pack", 147.03, -43.03]] },
  { n: "Scottsdale", lon: 147.5, lat: -41.17, a: 14, b: 7, ang: 90, d: 0.55, g: "tas", P: 2.2, slope: 0.54, mix: [["poppy", 0.5], ["dairy", 0.3], ["orch", 0.2, O.hops]], bld: [["oast", 147.52, -41.16]] },
];
const REG = CROP_REGIONS.map((r, idx) => { const [x, z] = toXZ(r.lon, r.lat), t = (r.ang * Math.PI) / 180; return { ...r, idx, x, z, ux: Math.sin(t), uz: -Math.cos(t) }; });
const GROUP_KEY = { cotton: "cotton", rice: "rice", cane: "cane", hort: "horticulture", pivot: "pivots", dairy: "dairy", tas: "tasmania" };
const groupOn = (S, g) => S?.crops?.enabled !== false && S?.crops?.[GROUP_KEY[g]] !== false;

// 0 outside .. 1 in the heart of a crop district (trees, paddocks and farm tiles keep clear of it)
export function cropWeight(x, z, S, pad = 1.05) {
  if (S && S.crops && S.crops.enabled === false) return 0;
  let w = 0;
  for (const r of REG) {
    const dx = x - r.x, dz = z - r.z; if (Math.abs(dx) > r.a * 1.3 || Math.abs(dz) > r.a * 1.3) continue;
    if (S && !groupOn(S, r.g)) continue;
    const u = (dx * r.ux + dz * r.uz) / (r.a * pad), v = (-dx * r.uz + dz * r.ux) / (r.b * pad);
    const e = u * u + v * v; if (e < 1) w = Math.max(w, 1 - e * e);
  }
  return w;
}

// ---------- which survey cells are planted (deterministic, shared with the tree clearing in props.js) ----------
const TOWN_R = { metropolis: 30, capital: 20, city: 7, town: 3.5, village: 2 };
let CTX = null;   // per-settings cache
function ctx(T, S) {
  const key = JSON.stringify(S.crops || {}) + "|" + (S.cities?.scale ?? 1) + "|" + JSON.stringify(S.vineyards || {});
  if (CTX && CTX.T === T && CTX.key === key) return CTX;
  const G = T.G, W = T.weights, csc = S.cities?.scale ?? 1;
  const towns = (G.places || []).map((p) => { const [x, z] = toXZ(p.lon, p.lat); return [x, z, (TOWN_R[p.tier] || 3) * csc, p]; });
  const nearTown = (x, z, f = 1) => towns.some(([tx, tz, r]) => (x - tx) ** 2 + (z - tz) ** 2 < r * r * f * f);
  const landOK = (x, z, minMask = 200) => { const k = T.indexAt(x, z); return k >= 0 && G.mask[k] >= minMask && !T.lakeType[k] && W[k * 8 + B.urban] < 0.3 && T.heightAt(x, z) > 0.05; };
  CTX = { T, key, towns, nearTown, landOK, cells: new Map() };
  return CTX;
}
const W2 = (u, v, cx, cz, ux, uz) => [cx + u * ux - v * uz, cz + u * uz + v * ux];
function cellAccept(T, S, r, i, j) {
  const c = ctx(T, S), key = r.idx * 1e6 + (i + 500) * 1000 + (j + 500);
  let ok = c.cells.get(key);
  if (ok !== undefined) return ok;
  const P = r.P * (S.crops.scale ?? 1), u = i * P, v = j * P, e = (u / r.a) ** 2 + (v / r.b) ** 2;
  ok = false;
  if (e <= 1) {
    const [x, z] = W2(u, v, r.x, r.z, r.ux, r.uz), maxSlope = r.slope ?? (r.g === "cane" ? 0.42 : 0.3);
    if (c.landOK(x, z) && !c.nearTown(x, z) && !(S.vineyards?.enabled !== false && vineyardWeight(x, z, 1.2) > 0) && T.slopeAt(x, z) <= maxSlope) {
      const nz = fbm(x * 0.07 + r.x * 0.01, z * 0.07, 2);
      ok = hash2(i * 7 + r.idx * 131, j * 13 + 7) <= r.d * (S.crops.density ?? 1) * (1 - e * e * 0.7) + nz * 0.25 + 0.08;
    }
  }
  c.cells.set(key, ok);
  return ok;
}
// true where a planted crop cell is (forest is cleared only there, so the bush keeps its hedgerows between)
export function cropCover(T, S, x, z, margin = 1.6) {
  if (!S?.crops || S.crops.enabled === false) return false;
  const sc = S.crops.scale ?? 1;
  for (const r of REG) {
    const dx = x - r.x, dz = z - r.z; if (Math.abs(dx) > r.a + 4 || Math.abs(dz) > r.a + 4) continue;
    if (!groupOn(S, r.g)) continue;
    const P = r.P * sc, u = (dx * r.ux + dz * r.uz) / P, v = (-dx * r.uz + dz * r.ux) / P, m = margin / P;
    // the cell under the point, and any neighbour within the margin (big tree crowns must not overhang the fields)
    for (const a of [-m, m]) for (const b of [-m, m]) if (cellAccept(T, S, r, Math.round(u + a), Math.round(v + b))) return true;
  }
  return false;
}

// ---------- merged field geometry ----------
class FieldBuilder {
  constructor() { this.P = []; this.UV = []; this.A = []; this.Bv = []; this.I = []; this.n = 0; }
  v(x, y, z, u, w, a, b) { this.P.push(x, y, z); this.UV.push(u, w); this.A.push(a[0], a[1], a[2], a[3]); this.Bv.push(b[0], b[1], b[2], b[3]); return this.n++; }
  // triangle with winding fixed so it faces the hint direction
  tri(i, j, k, hint) {
    const P = this.P, ax = P[j * 3] - P[i * 3], ay = P[j * 3 + 1] - P[i * 3 + 1], az = P[j * 3 + 2] - P[i * 3 + 2];
    const bx = P[k * 3] - P[i * 3], by = P[k * 3 + 1] - P[i * 3 + 1], bz = P[k * 3 + 2] - P[i * 3 + 2];
    const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
    if (nx * hint[0] + ny * hint[1] + nz * hint[2] < 0) this.I.push(i, k, j); else this.I.push(i, j, k);
  }
  quad(a, b, c, d, hint) { this.tri(a, b, c, hint); this.tri(a, c, d, hint); }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.P, 3));
    g.setAttribute("aUV", new THREE.Float32BufferAttribute(this.UV, 2));
    g.setAttribute("aA", new THREE.Float32BufferAttribute(this.A, 4));
    g.setAttribute("aB", new THREE.Float32BufferAttribute(this.Bv, 4));
    g.setIndex(this.n > 65535 ? new THREE.Uint32BufferAttribute(this.I, 1) : new THREE.Uint16BufferAttribute(this.I, 1));
    g.computeVertexNormals(); g.computeBoundingSphere();
    return g;
  }
}
const UP = [0, 1, 0];

export class Crops {
  constructor(scene, terrain) {
    this.T = terrain; this.scene = scene;
    this.group = new THREE.Group(); scene.add(this.group);
    const f = fieldMaterial(); this.fieldMat = f.mat; this.fieldDepth = f.depth;
    this.bFade = { value: new THREE.Vector2(420, 700) };
    this.mFade = { value: new THREE.Vector2(220, 380) };
    this.tFade = { value: new THREE.Vector2(260, 420) };
    const kb = kitMaterial(this.bFade, "bld"), km = kitMaterial(this.mFade, "mach"), kh = kitMaterial(this.mFade, "herd"), kt = kitMaterial(this.tFade, "train");
    this.kmat = { bld: kb, mach: km, herd: kh, train: kt };
    this.kgeo = null;
    this.sets = []; this.meshes = []; this.trains = []; this.counts = {}; this.tris = 0;
  }
  // terrain height exactly as the terrain mesh triangulates it (heightAt is bilinear, the mesh is two triangles a cell)
  meshH(x, z) {
    const T = this.T, { nx, ny } = T.G;
    const fi = (x - T.x0) / T.dx, fj = (z - T.z0) / T.dz, i = Math.floor(fi), j = Math.floor(fj);
    if (i < 0 || j < 0 || i >= nx - 1 || j >= ny - 1) return -1;
    const u = fi - i, v = fj - j, k = j * nx + i, Y = T.Y;
    const a = Y[k], b = Y[k + 1], c = Y[k + nx], d = Y[k + nx + 1];
    if ((i + j) & 1) return u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
    return v > u ? a + (d - c) * u + (c - a) * v : a + (b - a) * u + (d - b) * v;
  }
  rebuild(S) {
    this.dispose();
    const C = S.crops; if (!C || !C.enabled) return;
    const T = this.T, G = T.G, W = T.weights, rnd = mulberry(20251), sc = C.scale ?? 1;
    cropParams.value.set(C.caneHeight ?? 0.14, C.waterShine ?? 1, C.rowDetail ?? 1, C.pivotSpin ?? 1);
    this.bFade.value.set(C.buildingFadeStartKm ?? 420, C.buildingFadeEndKm ?? 700);
    this.mFade.value.set(C.machineFadeStartKm ?? 220, C.machineFadeEndKm ?? 380);
    const { towns, nearTown, landOK } = ctx(T, S);
    const fb = new FieldBuilder(), rb = new FieldBuilder();   // flat fields (no shadow) / raised cane, hedges, banks (cast shadows)
    const lift = 0.025;
    // a flat block: grid of vertices following the terrain mesh
    const flat = (cx, cz, ux, uz, hu, hv, type, sub, seed, cell, ly = lift, part = FP.GROUND) => {
      const sl = T.slopeAt(cx, cz), st = sl > 0.15 ? 1.0 : 2.4;   // finer on hillsides so the block hugs the ground
      ly += Math.min(0.12, sl * 0.18);
      const nu = Math.max(1, Math.ceil((2 * hu) / st)), nv = Math.max(1, Math.ceil((2 * hv) / st)), base = fb.n;
      const A = [type + 32 * sub, seed, cell, 0], Bb = [hu, hv, part, 0];
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
        const u = -hu + (2 * hu * i) / nu, v = -hv + (2 * hv * j) / nv, x = cx + u * ux - v * uz, z = cz + u * uz + v * ux;
        fb.v(x, this.meshH(x, z) + ly, z, u, v, A, Bb);
      }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = base + j * (nu + 1) + i; fb.quad(a, a + 1, a + nu + 2, a + nu + 1, UP); }
      return 2 * nu * nv;
    };
    // a cane block: a raised box whose top the shader lifts with the crop's growth
    const cane = (cx, cz, ux, uz, hu, hv, sub, seed) => {
      const cs = [[-hu, -hv], [hu, -hv], [hu, hv], [-hu, hv]].map(([u, v]) => W2(u, v, cx, cz, ux, uz));
      const hs = cs.map(([x, z]) => this.meshH(x, z)), top = Math.max(...hs) + 0.01, bot = Math.min(...hs) - 0.03;
      const A = [FT.CANE + 32 * sub, seed, 9, 0];
      const t = cs.map(([x, z], i) => rb.v(x, top, z, [-hu, hu, hu, -hu][i], [-hv, -hv, hv, hv][i], A, [hu, hv, FP.CANETOP, 1]));
      rb.quad(t[0], t[1], t[2], t[3], UP);
      for (let e = 0; e < 4; e++) {
        const [x0, z0] = cs[e], [x1, z1] = cs[(e + 1) % 4], L = Math.hypot(x1 - x0, z1 - z0);
        const out = [((z1 - z0) / L), 0, -((x1 - x0) / L)];
        const mx = (x0 + x1) / 2 - cx, mz = (z0 + z1) / 2 - cz; if (out[0] * mx + out[2] * mz < 0) { out[0] *= -1; out[2] *= -1; }
        const a = rb.v(x0, bot, z0, 0, 0, A, [hu, hv, FP.CANESIDE, 0]), b = rb.v(x1, bot, z1, L, 0, A, [hu, hv, FP.CANESIDE, 0]);
        const c = rb.v(x1, top, z1, L, 0.999, A, [hu, hv, FP.CANESIDE, 1]), d = rb.v(x0, top, z0, 0, 0.999, A, [hu, hv, FP.CANESIDE, 1]);
        rb.quad(a, b, c, d, out);
      }
      return 10;
    };
    // orchard block: ground plus a hedge prism per row (low crops are drawn flat by the shader)
    const orch = (cx, cz, ux, uz, hu, hv, sub, seed) => {
      const [sp, wf, h] = ORS[sub];
      let n = flat(cx, cz, ux, uz, hu, hv, FT.ORCH, sub, seed, sp);
      if (h <= 0) return n;
      const rows = Math.max(1, Math.floor((2 * hv) / sp)), off = -hv + (2 * hv - rows * sp) / 2 + sp / 2, hw = (sp * wf) / 2, hh = h * (C.treeHeight ?? 1);
      const A = [FT.ORCH + 32 * sub, seed, sp, 0], Bb = [hu, hv, FP.ROW, 0];
      const u0 = -hu + 0.04, u1 = hu - 0.04;
      for (let r = 0; r < rows; r++) {
        const v = off + r * sp;
        const pts = [[u0, v - hw], [u1, v - hw], [u1, v + hw], [u0, v + hw], [u0, v], [u1, v]].map(([u, w]) => W2(u, w, cx, cz, ux, uz));
        const y0 = this.meshH(...W2(u0, v, cx, cz, ux, uz)) + lift - 0.004, y1 = this.meshH(...W2(u1, v, cx, cz, ux, uz)) + lift - 0.004;
        const ys = [y0, y1, y1, y0, y0 + hh, y1 + hh], U = [u0, u1, u1, u0, u0, u1];
        const id = pts.map(([x, z], i) => rb.v(x, ys[i], z, U[i], v, A, Bb));
        const side = [-uz, 0, ux];   // across-row direction (+v)
        rb.quad(id[0], id[1], id[5], id[4], [-side[0], 0.5, -side[2]]);
        rb.quad(id[3], id[2], id[5], id[4], [side[0], 0.5, side[2]]);
        n += 4;
      }
      return n;
    };
    // ring tank: water inside a raised earth bank
    const tank = (cx, cz, ux, uz, hu, hv, seed) => {
      const bh = 0.045, ins = 0.12, A = [FT.TANK, seed, 9, 0];
      const ring = (du, dv) => [[-du, -dv], [du, -dv], [du, dv], [-du, dv]].map(([u, v]) => W2(u, v, cx, cz, ux, uz));
      const outer = ring(hu, hv), inner = ring(hu - ins, hv - ins), water = ring(hu - ins * 1.3, hv - ins * 1.3);
      const g0 = Math.max(...outer.map(([x, z]) => this.meshH(x, z)));
      const o = outer.map(([x, z]) => rb.v(x, this.meshH(x, z) + lift - 0.01, z, 0, 0, A, [hu, hv, FP.BANK, 0]));
      const i = inner.map(([x, z]) => rb.v(x, g0 + bh, z, 0, 0, A, [hu, hv, FP.BANK, 0]));
      const w = water.map(([x, z]) => rb.v(x, g0 + bh * 0.55, z, 0, 0, A, [hu, hv, FP.BANK, 0]));
      const ww = water.map(([x, z]) => rb.v(x, g0 + bh * 0.6, z, 0, 0, A, [hu, hv, FP.WATER, 0]));
      for (let e = 0; e < 4; e++) { const f = (e + 1) % 4; rb.quad(o[e], o[f], i[f], i[e], UP); rb.quad(i[e], i[f], w[f], w[e], UP); }
      rb.quad(ww[0], ww[1], ww[2], ww[3], UP);
      return 18;
    };
    // strip along a polyline (channels, tramlines): pts [[x, z], ...]
    const strip = (pts, hw, type, ly) => {
      let s = 0, prev = null; const A = [type, 0, 9, 0], Bb = [hw, hw, type === FT.RAIL ? FP.RAIL : FP.WATER, 0];
      for (let i = 0; i < pts.length; i++) {
        const [x, z] = pts[i], [xa, za] = pts[Math.max(0, i - 1)], [xb, zb] = pts[Math.min(pts.length - 1, i + 1)];
        let dx = xb - xa, dz = zb - za; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
        if (i > 0) s += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
        const y = this.meshH(x, z) + ly;
        const a = fb.v(x + dz * hw, y, z - dx * hw, s, -hw, A, Bb), b = fb.v(x - dz * hw, y, z + dx * hw, s, hw, A, Bb);
        if (prev) fb.quad(prev[0], prev[1], b, a, UP);
        prev = [a, b];
      }
    };

    const counts = { grainBlocks: 0, cotton: 0, cane: 0, rice: 0, orchards: 0, pivots: 0, dairy: 0, poppy: 0, veg: 0, tanks: 0, buildings: 0, machines: 0, herds: 0, trains: 0 };
    const bld = [], mach = [], herd = [], rails = [], caneAt = new Set();
    const nearCane = (x, z) => { const i = Math.round(x / 2), j = Math.round(z / 2); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (caneAt.has(i + a + "," + (j + b))) return true; return false; };
    const kitRot = (ux, uz) => Math.atan2(-uz, ux);
    const dens = C.density ?? 1;
    // ---- the districts
    for (const r of REG) {
      if (!groupOn(S, r.g)) continue;
      const P = r.P * sc, nA = Math.ceil(r.a / P), nB = Math.ceil(r.b / P);
      const wsum = r.mix.reduce((s, m) => s + m[1], 0);
      const pick = () => { let q = rnd() * wsum; for (const m of r.mix) { q -= m[1]; if (q <= 0) return m; } return r.mix[0]; };
      const cellMix = new Map();
      for (let i = -nA; i <= nA; i++) for (let j = -nB; j <= nB; j++) {
        if (!cellAccept(T, S, r, i, j)) continue;
        const u = i * P, v = j * P;
        const m = pick(), K = KIND[m[0]], sub = m[2] ?? 0;
        if ((m[0] === "orch" || m[0] === "glass" || m[0] === "veg") && !groupOn(S, "hort") && r.g !== "hort") continue;
        cellMix.set(i + "," + j, m[0]);
        const nu = Math.max(1, Math.round(P / K.s[0])), nv = Math.max(1, Math.round(P / K.s[1]));
        const gap = m[0] === "cane" ? 0.2 : m[0] === "grain" ? 0.16 : 0.14;
        const bu = P / nu, bv = P / nv;
        for (let a = 0; a < nu; a++) for (let b = 0; b < nv; b++) {
          const lu = u - P / 2 + bu * (a + 0.5), lv = v - P / 2 + bv * (b + 0.5);
          const [bx, bz] = W2(lu, lv, r.x, r.z, r.ux, r.uz);
          if (!landOK(bx, bz, 170)) continue;
          const hu = (bu - gap) / 2 * (m[0] === "tank" ? 0.6 + rnd() * 0.4 : 1), hv = (bv - gap) / 2 * (m[0] === "tank" ? 0.6 + rnd() * 0.4 : 1);
          const seed = rnd();
          if (m[0] === "cane") { cane(bx, bz, r.ux, r.uz, hu, hv, rnd() < 0.1 ? 1 : 0, seed); counts.cane++; caneAt.add(Math.round(bx / 2) + "," + Math.round(bz / 2)); }
          else if (m[0] === "orch") { orch(bx, bz, r.ux, r.uz, hu, hv, sub, seed); counts.orchards++; if (rnd() < 0.05 * (C.buildings ?? 1)) bld.push({ x: bx + hu * 0.6 * r.ux, z: bz + hu * 0.6 * r.uz, rot: kitRot(r.ux, r.uz), s: 1.1, flags: 1 << BLD.pack }); }
          else if (m[0] === "tank") { tank(bx, bz, r.ux, r.uz, hu, hv, seed); counts.tanks++; }
          else {
            const ty = K.t, sb = m[0] === "glass" ? 1 : sub;
            flat(bx, bz, r.ux, r.uz, hu, hv, ty, sb, seed, K.cell);
            const ck = { grain: "grainBlocks", cotton: "cotton", rice: "rice", pivot: "pivots", dairy: "dairy", poppy: "poppy", veg: "veg", glass: "veg" }[m[0]]; counts[ck]++;
            const rot = kitRot(r.ux, r.uz);
            if (C.machinery !== false) {
              if (m[0] === "cotton" && rnd() < 0.55) {
                const [hs, hl] = cottonHarvest(seed), vv = (rnd() - 0.5) * hv * 1.4, [mx, mz] = W2(0, vv, bx, bz, r.ux, r.uz);
                const ms = 2.4 * sc;
                mach.push({ x: mx, z: mz, rot, s: ms, flags: 1 << 1, win: [hs, hl], k2: [(2 * hu - 0.4) / ms, 0, 0, 0] });
                const [ex, ez] = W2(-hu + 0.12, (rnd() - 0.5) * hv * 1.6, bx, bz, r.ux, r.uz);
                mach.push({ x: ex, z: ez, rot: rot + Math.PI / 2, s: ms, flags: 1 << 0, win: [0, 0], k2: [0, hs + 0.25, 2.6, 0] });
              }
              if (m[0] === "grain" && rnd() < 0.2) {
                const [hs, hl] = grainHarvest(seed), [mx, mz] = W2(0, (rnd() - 0.5) * hv * 1.4, bx, bz, r.ux, r.uz), ms = 2.4 * sc;
                mach.push({ x: mx, z: mz, rot, s: ms, flags: 1 << 2, win: [hs % 12, hl], k2: [(2 * hu - 0.4) / ms, 0, 0, 0] });
              }
              if (m[0] === "rice" && rnd() < 0.35) {
                const [ex, ez] = W2(hu * 0.7, (rnd() - 0.5) * hv, bx, bz, r.ux, r.uz);
                mach.push({ x: ex, z: ez, rot, s: 2.2 * sc, flags: 1 << 3, win: [0, 0], k2: [0, 4.2, 3.0, 0] });
              }
            }
            if (m[0] === "dairy") {
              if (rnd() < 0.6) { const [ex, ez] = W2((rnd() - 0.5) * hu, (rnd() - 0.5) * hv, bx, bz, r.ux, r.uz); herd.push({ x: ex, z: ez, rot: rnd() * 6.28, s: 2.0 * sc, flags: 1 }); }
              if (rnd() < 0.22 * (C.buildings ?? 1)) { const [ex, ez] = W2(hu * 0.55, hv - 0.25, bx, bz, r.ux, r.uz); bld.push({ x: ex, z: ez, rot, s: 1.3, flags: 1 << BLD.dairy }); }
            }
          }
        }
      }
      // named buildings (mills, gins, kilns ...)
      if ((C.buildings ?? 1) > 0) for (const [kind, lon, lat] of r.bld || []) {
        const [x, z] = toXZ(lon, lat); if (!landOK(x, z, 120)) continue;
        const s = { mill: 2.6, gin: 2.4, oast: 2.8, dairy: 1.6, pack: 1.7, silo: 2.0 }[kind] * (C.buildingScale ?? 1);
        bld.push({ x, z, rot: kitRot(r.ux, r.uz), s, flags: 1 << BLD[kind], win: kind === "mill" ? [5.3, 6.2] : kind === "gin" ? [3.4, 5.0] : kind === "silo" ? [10.6, 5.0] : [0, 12], mill: kind === "mill", reg: r });
      }
      // supply channels along the district (irrigation areas)
      if (C.channels !== false && r.ch) for (let c = 0; c < r.ch; c++) {
        const v = (Math.round((rnd() - 0.5) * r.b * 1.1 / P) + 0.5) * P, pts = [];
        for (let u = -r.a; u <= r.a; u += 1.0) {
          if ((u / r.a) ** 2 + (v / r.b) ** 2 > 0.92) { if (pts.length > 4) break; pts.length = 0; continue; }
          const [x, z] = W2(u, v, r.x, r.z, r.ux, r.uz);
          if (!landOK(x, z, 150) || nearTown(x, z, 0.6)) { if (pts.length > 4) break; pts.length = 0; continue; }
          pts.push([x, z]);
        }
        if (pts.length > 4) strip(pts, 0.09, FT.CHANNEL, lift + 0.012);
      }
      // cane tramlines: from each mill along the gaps between the cane blocks, out into the district
      if (r.g === "cane" || r.mix.some((m) => m[0] === "cane")) for (const b of bld.filter((q) => q.mill && q.reg === r)) {
        const dx = b.x - r.x, dz = b.z - r.z, um = dx * r.ux + dz * r.uz, vm = -dx * r.uz + dz * r.ux;
        const lines = [];
        const vg0 = (Math.round(vm / P - 0.5) + 0.5) * P;
        for (const [dir, dv] of [[1, 0], [-1, 0], [1, 2], [-1, -2], [1, -3]]) {
          const vg = vg0 + dv * P, pts = [];
          // spur from the mill across to the line, then along it
          const ug = (Math.round(um / P - 0.5) + 0.5) * P;
          const steps = [];
          for (let t = 0; t <= 1.0001; t += 0.1) steps.push([um + (ug - um) * t * 0, vm + (vg - vm) * t]);
          for (let u = um; Math.abs(u - um) < r.a * 1.6; u += dir * 0.3) steps.push([u, vg]);
          let miss = 0;
          for (const [u, v] of steps) {
            if ((u / r.a) ** 2 + (v / r.b) ** 2 > 1.0) break;
            const [x, z] = W2(u, v, r.x, r.z, r.ux, r.uz);
            if (!landOK(x, z, 150)) break;
            miss = nearCane(x, z) ? 0 : miss + 1; if (miss > 8 && pts.length > 10) break;   // the line ends where the cane does
            pts.push([x, z]);
          }
          while (pts.length > 10 && !nearCane(...pts[pts.length - 1])) pts.pop();
          if (pts.length > 12) lines.push(pts);
        }
        lines.sort((p, q) => q.length - p.length).forEach((pts, rank) => { strip(pts, 0.05, FT.RAIL, lift + 0.03); rails.push({ pts, rank }); });
      }
    }
    // ---- broadacre grain blocks across the wheat-sheep belt (seen from far away; farm tiles sit on top close in)
    if ((C.grainBlocks ?? 0) > 0) {
      const N = T.N, prob = new Float32Array(N); let sum = 0;
      for (let k = 0; k < N; k++) {
        if (G.mask[k] < 215 || T.lakeType[k]) continue;
        const ag = agRegion(T.lon[k], T.lat[k]); if (ag < 0.3) continue;
        const o = k * 8, f = (W[o + B.farm] + W[o + B.scrub] * 0.8 + W[o + B.bush] * 0.4) * ag - W[o + B.urban] * 3 - W[o + B.alpine] * 2;
        if (f < 0.2) continue;
        prob[k] = f; sum += f;
      }
      const per = Math.min(1, C.grainBlocks / Math.max(1, sum));
      const used = new Set();
      for (let k = 0; k < N; k++) {
        if (!prob[k] || rnd() > prob[k] * per) continue;
        const x = T.X[k] + (rnd() - 0.5) * 0.4, z = T.Z[k] + (rnd() - 0.5) * 0.4;
        if (nearTown(x, z) || vineyardWeight(x, z, 1.25) > 0 || cropWeight(x, z, S, 1.1) > 0 || T.slopeAt(x, z) > 0.16) continue;
        const key = Math.round(x / 5.7) + "," + Math.round(z / 5.7); if (used.has(key)) continue; used.add(key);
        const lon = T.lon[k], lat = T.lat[k], summer = lat > -31.8 && lon > 147 ? 1 : 0;
        const hs = 2.65 * (C.grainBlockScale ?? 1), seed = rnd();
        flat(x, z, 1, 0, hs * (0.9 + rnd() * 0.1), hs * (0.9 + rnd() * 0.1), FT.GRAIN, summer, seed, 2.7 * (C.grainBlockScale ?? 1), 0.018);
        counts.grainBlocks++;
        if (C.machinery !== false && rnd() < 0.12) {
          const [h0, hl] = grainHarvest(seed), ms = 2.4 * sc;
          mach.push({ x, z: z + (rnd() - 0.5) * 3, rot: 0, s: ms, flags: 1 << 2, win: [h0 % 12, hl], k2: [(2 * hs - 0.4) / ms, 0, 0, 0] });
        }
      }
      // grain receival sites on the edge of the wheatbelt towns
      if ((C.buildings ?? 1) > 0) for (const [tx, tz, , p] of towns) {
        if (p.tier !== "town" && p.tier !== "city") continue;
        if (agRegion(p.lon, p.lat) < 0.6) continue;
        const a = rnd() * 6.28, d = 5 + rnd() * 2, x = tx + Math.cos(a) * d, z = tz + Math.sin(a) * d;
        if (!landOK(x, z, 150)) continue;
        bld.push({ x, z, rot: rnd() * 6.28, s: 2.0, flags: 1 << BLD.silo, win: [10.6, 5.0] });
      }
    }
    // ---- meshes
    this.fieldGeos = []; this.tris = 0;
    for (const [b, shadow] of [[fb, false], [rb, C.shadows !== false]]) {
      if (!b.n) continue;
      const geo = b.build(), mesh = new THREE.Mesh(geo, this.fieldMat);
      mesh.customDepthMaterial = this.fieldDepth; mesh.receiveShadow = true; mesh.castShadow = shadow; mesh.frustumCulled = false;
      this.group.add(mesh); this.meshes.push(mesh); this.fieldGeos.push(geo); this.tris += geo.index.count / 3;
    }
    if (!this.kgeo) this.kgeo = { bld: buildingKit(), mach: machineKit(), herd: herdKit(), train: trainKit() };
    const place = (arr) => arr.map((it) => { const y = this.meshH(it.x, it.z) + 0.02; return { ...it, y }; });
    // buildings: a shadow-casting set near the camera and a cheaper shadowless set further out
    const pb = place(bld); this._kit("bld", pb, true, [0, 170]); this._kit("bld", pb, false, [170, 1e9]);
    this._kit("mach", place(mach), false);
    this._kit("herd", place(herd), false);
    counts.buildings = bld.length; counts.machines = mach.length; counts.herds = herd.length;
    this._trains(S, rails);
    counts.trains = this.trains.length;
    this.counts = counts;
  }
  // one instanced mesh per kit; update() packs only the instances near the camera into the draw (cheap CPU cull)
  _kit(key, items, shadows, band = [0, 1e9]) {
    if (!items.length) return;
    const geo = this.kgeo[key], { mat, depth } = this.kmat[key], n = items.length;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    const g = new THREE.BufferGeometry();
    for (const a of Object.keys(geo.attributes)) g.setAttribute(a, geo.attributes[a]);
    const M = new Float32Array(n * 16), K = new Float32Array(n * 4), K2 = new Float32Array(n * 4), X = new Float32Array(n * 2);
    items.forEach((it, i) => {
      q.setFromAxisAngle(up, it.rot || 0); s.setScalar(it.s); p.set(it.x, it.y, it.z); m4.compose(p, q, s); m4.toArray(M, i * 16);
      const w = it.win || [0, 12];
      K.set([it.flags, w[0], w[1], (Math.abs(it.x * 0.013 + it.z * 0.007)) % 1], i * 4); K2.set(it.k2 || [0, 0, 0, 0], i * 4);
      X[i * 2] = it.x; X[i * 2 + 1] = it.z;
    });
    const aK = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), aK2 = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4);
    g.setAttribute("aKit", aK); g.setAttribute("aKit2", aK2);
    const im = new THREE.InstancedMesh(g, mat, n);
    im.count = 0; im.frustumCulled = false; im.castShadow = shadows; im.receiveShadow = true; im.customDepthMaterial = depth;
    im.userData = { M, K, K2, X, n, aK, aK2, fade: key === "bld" ? this.bFade : this.mFade, last: null, band, seasonal: key === "mach" };
    this.group.add(im); this.sets.push(im);
  }
  _cull(im, camPos, month) {
    const u = im.userData, last = u.last, d0 = camPos.y;
    const mo = ((month - 1) % 12 + 12) % 12;
    if (last && Math.hypot(camPos.x - last.x, camPos.z - last.z) < Math.max(4, d0 * 0.05) && Math.abs(camPos.y - last.y) < Math.max(4, last.y * 0.05) && (!u.seasonal || Math.abs(mo - u.mo) < 0.05)) return;
    u.last = camPos.clone(); u.mo = mo;
    // machines only while one of their windows is open (pickers / headers in harvest, modules and bales after it)
    const open = (st, len) => len >= 12 || (len > 0 && (((mo - st) % 12) + 12) % 12 < len + 0.05);
    const R = Math.min(u.band[1], u.fade.value.y * 1.05), R2 = R * R, L2 = u.band[0] * u.band[0], A = im.instanceMatrix.array, K = u.aK.array, K2 = u.aK2.array;
    let j = 0;
    for (let i = 0; i < u.n; i++) {
      const dx = u.X[i * 2] - camPos.x, dz = u.X[i * 2 + 1] - camPos.z, d2 = dx * dx + dz * dz + camPos.y * camPos.y;
      if (d2 > R2 || d2 <= L2) continue;
      if (u.seasonal && !open(u.K[i * 4 + 1], u.K[i * 4 + 2]) && !open(u.K2[i * 4 + 1], u.K2[i * 4 + 2])) continue;
      A.set(u.M.subarray(i * 16, i * 16 + 16), j * 16); K.set(u.K.subarray(i * 4, i * 4 + 4), j * 4); K2.set(u.K2.subarray(i * 4, i * 4 + 4), j * 4); j++;
    }
    im.count = j; im.visible = j > 0;
    im.instanceMatrix.needsUpdate = true; u.aK.needsUpdate = true; u.aK2.needsUpdate = true;
  }
  _trains(S, rails) {
    const C = S.crops, want = C.caneTrains ?? 24; this.trains = [];
    if (!rails.length || want <= 0) return;
    // every mill gets a train on its longest line first, then its second line, and so on
    rails = rails.slice().sort((a, b) => a.rank - b.rank);
    const step = 0.25, lines = rails.map(({ pts }) => {
      // resample to even spacing with heights
      const out = []; let carry = 0;
      for (let i = 1; i < pts.length; i++) {
        const [x0, z0] = pts[i - 1], [x1, z1] = pts[i], L = Math.hypot(x1 - x0, z1 - z0);
        for (let d = carry; d < L; d += step) { const t = d / L, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; out.push([x, this.meshH(x, z) + 0.055, z]); }
        carry = (carry - L) % step; if (carry < 0) carry += step;
      }
      return out;
    }).filter((l) => l.length > 16);
    const rnd = mulberry(77);
    for (let i = 0; i < want && lines.length; i++) {
      const line = lines[i % lines.length];
      this.trains.push({ line, L: (line.length - 1) * step, s: rnd() * (line.length - 1) * step, dir: rnd() < 0.5 ? 1 : -1, bins: 8 + Math.floor(rnd() * 8), v: 0.25 + rnd() * 0.15, idle: i >= lines.length });
    }
    const n = this.trains.reduce((s, t) => s + 1 + t.bins, 0);
    const g = new THREE.BufferGeometry(), geo = this.kgeo.train;
    for (const a of Object.keys(geo.attributes)) g.setAttribute(a, geo.attributes[a]);
    const K = new Float32Array(n * 4), K2 = new Float32Array(n * 4);
    let j = 0; for (const t of this.trains) { K.set([1, 0, 12, 0], j * 4); j++; for (let b = 0; b < t.bins; b++) { K.set([2, 0, 12, 0], j * 4); j++; } }
    g.setAttribute("aKit", new THREE.InstancedBufferAttribute(K, 4)); g.setAttribute("aKit2", new THREE.InstancedBufferAttribute(K2, 4));
    const im = new THREE.InstancedMesh(g, this.kmat.train.mat, n);
    im.frustumCulled = false; im.castShadow = false; im.receiveShadow = true;
    this.group.add(im); this.trainMesh = im; this.trainStep = step;
    this._placeTrains(0);
  }
  _placeTrains(dt) {
    const im = this.trainMesh; if (!im) return;
    const step = this.trainStep, sc = this.trainScale ?? 3.2, m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(sc, sc, sc), up = new THREE.Vector3(0, 1, 0);
    const mo = ((this.month ?? 3) - 1) % 12, crush = mo > 5.3 && mo < 11.3;
    const at = (line, d) => {
      const f = Math.max(0, Math.min(line.length - 1.001, d / step)), i = Math.floor(f), t = f - i, a = line[i], b = line[i + 1];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, Math.atan2(-(b[2] - a[2]), b[0] - a[0])];
    };
    let j = 0;
    for (const t of this.trains) {
      const run = crush ? 1 : t.idle ? 0 : 0.35;
      // ping-pong along the line; pause briefly at each end (siding / mill yard)
      t.s += t.dir * t.v * (this.speed ?? 1) * dt * run;
      const len = 0.15 * sc + t.bins * 0.115 * sc;
      if (t.s > t.L) { t.s = t.L; t.dir = -1; } if (t.s < len) { t.s = len; t.dir = 1; }
      const lead = t.s, back = -t.dir;
      for (let k = 0; k <= t.bins; k++) {
        const d = lead + back * (k === 0 ? 0 : 0.15 * sc + (k - 0.5) * 0.115 * sc);
        const [x, y, z, h] = at(t.line, Math.max(0, Math.min(t.L, d)));
        q.setFromAxisAngle(up, h); p.set(x, y, z); m4.compose(p, q, s); im.setMatrixAt(j++, m4);
      }
    }
    im.instanceMatrix.needsUpdate = true;
  }
  live(S) {
    const C = S.crops || {};
    cropParams.value.set(C.caneHeight ?? 0.14, C.waterShine ?? 1, C.rowDetail ?? 1, C.pivotSpin ?? 1);
    this.bFade.value.set(C.buildingFadeStartKm ?? 300, C.buildingFadeEndKm ?? 480);
    this.mFade.value.set(C.machineFadeStartKm ?? 170, C.machineFadeEndKm ?? 300);
    for (const m of this.sets) m.userData.last = null;   // re-cull with the new distances
  }
  update(camPos, dt, S, dist) {
    cropTime.value += dt || 0;
    const C = S?.crops;
    for (const m of this.sets) this._cull(m, camPos, S?.lighting?.month ?? 3);
    if (this.trainMesh) {
      const vis = (dist ?? 0) < (C?.trainFadeEndKm ?? 420);
      this.trainMesh.visible = vis;
      this.tFade.value.set(C?.trainFadeStartKm ?? 260, C?.trainFadeEndKm ?? 420);
      this.speed = C?.trainSpeed ?? 1; this.trainScale = C?.trainScale ?? 3.2; this.month = S.lighting.month;
      if (vis) this._placeTrains(dt || 0);
    }
  }
  dispose() {
    for (const m of [...this.meshes, ...this.sets]) { this.group.remove(m); if (m.isInstancedMesh) m.dispose(); }
    for (const g of this.fieldGeos || []) g.dispose(); this.fieldGeos = [];
    if (this.trainMesh) { this.group.remove(this.trainMesh); this.trainMesh.dispose(); this.trainMesh = null; }
    this.meshes = []; this.sets = []; this.trains = []; this.counts = {}; this.tris = 0;
  }
}
// --- end crops agent ---
// --- crops agent --- debug: why cells in a district are not planted
export function cropDebug(T, S, name) {
  const r = REG.find((q) => q.n === name); if (!r) return null;
  const c = ctx(T, S), P = r.P * (S.crops.scale ?? 1), out = { cells: 0, land: 0, town: 0, vine: 0, slope: 0, dens: 0, ok: 0 }, sl = [];
  for (let i = -Math.ceil(r.a / P); i <= Math.ceil(r.a / P); i++) for (let j = -Math.ceil(r.b / P); j <= Math.ceil(r.b / P); j++) {
    const u = i * P, v = j * P, e = (u / r.a) ** 2 + (v / r.b) ** 2; if (e > 1) continue; out.cells++;
    const [x, z] = W2(u, v, r.x, r.z, r.ux, r.uz);
    if (!c.landOK(x, z)) { out.land++; continue; } if (c.nearTown(x, z)) { out.town++; continue; }
    if (vineyardWeight(x, z, 1.2) > 0) { out.vine++; continue; }
    const s = T.slopeAt(x, z); sl.push(s); if (s > (r.slope ?? (r.g === "cane" ? 0.42 : 0.3))) { out.slope++; continue; }
    if (cellAccept(T, S, r, i, j)) out.ok++; else out.dens++;
  }
  sl.sort((a, b) => a - b); out.slopeMedian = sl[sl.length >> 1];
  return out;
}
