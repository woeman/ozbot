// Map projection + decoded data grids.
// World units are kilometres. x = east, -z = north, y = up. Simple equirectangular
// projection scaled for latitude 26.65 S, which is accurate enough for a stylised board.

export const LONC = 133.35, LATC = -26.65;
export const KX = 111.32 * Math.cos((LATC * Math.PI) / 180);
export const KZ = 110.9;

export function toXZ(lon, lat) {
  return [(lon - LONC) * KX, -(lat - LATC) * KZ];
}
export function toLonLat(x, z) {
  return [x / KX + LONC, LATC - z / KZ];
}

function b64(str, Type) {
  const bin = atob(str);
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return new Type(u8.buffer);
}

export function decodeData(D) {
  const g = D.grid;
  const out = {
    ...g,
    lon1: g.lon0 + g.step * (g.nx - 1),
    lat1: g.lat0 - g.step * (g.ny - 1),
    elev: b64(D.elev, Int16Array),
    mask: b64(D.mask, Uint8Array),
    state: b64(D.state, Uint8Array),
    rain: b64(D.rain, Uint8Array),
    coastKm: b64(D.coastKm, Uint8Array),
    seaKm: b64(D.seaKm, Uint8Array),
    states: D.states,
    borders: D.borders,
    places: D.places,
    sites: D.sites,
    landmarks: D.landmarks,
    lakes: D.lakes,
    rivers: D.rivers,
    sources: D.sources,
  };
  return out;
}

// --- small deterministic noise helpers ---
export function hash2(x, y) {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, y, oct = 4) {
  let s = 0, a = 0.5, f = 1, n = 0;
  for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, y * f); n += a; a *= 0.5; f *= 2.03; }
  return s / n * 2 - 1;  // -1..1
}
export function mulberry(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export function pointInRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
