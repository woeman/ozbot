// Counter-based random numbers for the shock roller: a pure function of (seed, key, month), so a game
// replays exactly, a save needs no generator state, and adding a new roll never disturbs the others.
function hashStr(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mix(a) {
  a |= 0; a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
/** Uniform in [0, 1). */
export function u(seed, key, m = 0) {
  return mix((seed >>> 0) ^ Math.imul(hashStr(key), 2654435761) ^ Math.imul((m + 1013) | 0, 40503));
}
/** One item of a list. */
export const pick = (list, seed, key, m = 0) => list[Math.floor(u(seed, key, m) * list.length) % list.length];
/** A key from { key: weight }. */
export function weighted(weights, seed, key, m = 0) {
  const ks = Object.keys(weights).filter((k) => weights[k] > 0);
  let tot = 0; for (const k of ks) tot += weights[k];
  let r = u(seed, key, m) * tot;
  for (const k of ks) { r -= weights[k]; if (r <= 0) return k; }
  return ks[ks.length - 1];
}
/** A value between a and b. */
export const between = (a, b, seed, key, m = 0) => a + (b - a) * u(seed, key, m);
