// The market strip's numbers. Pure and DOM-free.
//
// Every month-end value is the shared economy's own (the dollar, the bond yield, commodity prices), with
// one exception: the economy has no share market, so the share index here is an ILLUSTRATIVE PROXY built
// from variables the economy does model (commodity prices, business confidence, bond yields, financial
// stress). It starts at 1000 in January 2027 and feeds nothing back into the economy.
//
// Between month-ends the strip shows a daily path. That path is illustrative too: seeded noise that
// starts at last month's value and lands exactly on this month's, with a jump on the day of a rate
// decision, Budget or shock. Same seed, same path.

export const TRADING_DAYS = 21;

/** What the strip shows. `get` reads the month-end value from a hub snapshot plus the market state. */
export const TICKERS = [
  { key: "aud", label: "AUD/USD", dp: 4, vol: 0.0045, title: "Australian dollar in US dollars", get: (s) => s.national.aud },
  { key: "shares", label: "Shares", dp: 0, vol: 0.008, title: "Share index (illustrative; January 2027 = 1000)", get: (s, m) => m.shares },
  { key: "bond", label: "10-yr bond", dp: 2, unit: "%", vol: 0.006, abs: true, title: "10-year government bond yield", get: (s) => s.national.bondYield },
  { key: "ironOre", label: "Iron ore", dp: 1, vol: 0.013, title: "Iron ore price index (100 is the long-run normal)", get: (s) => s.commodity.ironOre },
  { key: "gold", label: "Gold", dp: 1, vol: 0.008, title: "Gold price index (100 is the long-run normal)", get: (s) => s.commodity.gold },
  { key: "oil", label: "Oil", dp: 1, vol: 0.014, title: "Oil price index (100 is the long-run normal)", get: (s) => s.commodity.oil },
  { key: "lng", label: "LNG", dp: 1, vol: 0.011, title: "LNG price index (100 is the long-run normal)", get: (s) => s.commodity.lng },
  { key: "wheat", label: "Wheat", dp: 1, vol: 0.011, title: "Wheat price index (100 is the long-run normal)", get: (s) => s.commodity.wheat },
  { key: "beef", label: "Beef", dp: 1, vol: 0.008, title: "Beef price index (100 is the long-run normal)", get: (s) => s.commodity.beef },
  { key: "wineBulk", label: "Bulk wine", dp: 1, vol: 0.006, title: "Bulk wine price index (100 is the long-run normal)", get: (s) => s.commodity.wineBulk },
];

// a small seeded generator (mulberry32), so paths repeat for the same game
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const hash = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const gauss = (r) => Math.sqrt(-2 * Math.log(1 - r() * 0.999999)) * Math.cos(2 * Math.PI * r());
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

const inputs = (s) => ({ comm: s.world.commodityPrices, conf: s.national.businessConfidence, bond: s.national.bondYield, fsi: s.national.fsi });

export function newMarket(snap) { return { shares: 1000, last: inputs(snap), prev: null, values: null }; }

/**
 * Move the market state on one month. Returns the new state (plain data, saved with the game).
 * The share index return is a labelled illustration (cal): trend growth, plus the month's change in
 * commodity prices, business confidence, bond yields and financial stress, plus seeded noise.
 */
export function stepMarket(market, snap, seed) {
  const now = inputs(snap), was = market.last;
  const r = rng(hash(`${seed}:shares:${snap.month}`));
  const ret = 0.45
    + 0.3 * ((now.comm / was.comm - 1) * 100)
    + 0.12 * (now.conf - was.conf)
    - 3.0 * (now.bond - was.bond)
    - 0.2 * (now.fsi - was.fsi)
    + 1.6 * gauss(r);
  const shares = market.shares * (1 + clamp(ret, -18, 12) / 100);
  const next = { shares, last: now, prev: market.values, values: null };
  next.values = valuesOf(snap, next);
  return next;
}
export function valuesOf(snap, market) { return Object.fromEntries(TICKERS.map((t) => [t.key, t.get(snap, market)])); }

/**
 * A daily path for one ticker across one month: n values, the last exactly `to`.
 * jumpDay (0-based) puts most of the month's move on one day, for a month with a rate decision or shock.
 */
export function tickPath(from, to, { n = TRADING_DAYS, vol = 0.01, abs = false, seed = 1, jumpDay = null } = {}) {
  const r = rng(seed), out = [];
  const scale = abs ? vol * 10 : vol * Math.abs(from || 1); // daily wobble, in the ticker's own units
  let w = 0; const walk = [];
  for (let i = 0; i < n; i++) { w += gauss(r) * scale; walk.push(w); }
  for (let i = 0; i < n; i++) {
    const t = (i + 1) / n;
    const base = jumpDay == null ? from + (to - from) * t
      : from + (to - from) * (0.25 * t + 0.75 * (i >= jumpDay ? 1 : 0)); // 75% of the move on the day
    out.push(base + walk[i] - walk[n - 1] * t); // a bridge: the wobble is pinned to zero at the end
  }
  out[n - 1] = to;
  return out;
}

/** The day of the month's big event, if any: the RBA decides early in the month, shocks land mid-month. */
export function jumpDayFor(news) {
  if (news.some((x) => x.kind === "rba" && x.major)) return 2;
  if (news.some((x) => x.kind === "shock")) return 9;
  if (news.some((x) => x.kind === "treasury" && x.major)) return 6;
  return null;
}

export const pathSeed = (seed, key, month) => hash(`${seed}:${key}:${month}`);
