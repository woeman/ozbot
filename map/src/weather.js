import * as THREE from "three";
import { toLonLat, toXZ, hash2, mulberry, smooth } from "./geo.js";
import { patUniform } from "./fade.js";   // --- polish ---

// Weather and atmosphere (weather agent).
//
// One cloud field drives everything, so clouds, their shadows, rain and dust agree:
//   density(x, z) = cover(noise(x - windOffset), climate(x, z))
// - noise: a tileable, histogram-equalised fbm texture (R = clouds, G = dust / fog), drifting with the wind.
// - climate: a small RGBA texture over the map rebuilt a few times a second from month, hour and time
//   (R = cloud cover, G = storminess, B = dust, A = coastal fog): monsoon build-ups in the north in the wet season,
//   cold fronts sweeping the south in winter, clear desert, morning sea fog, dust in the dry interior.
// The terrain and ocean shaders sample the same two textures (a handful of fetches) for cloud shadows, dust haze and
// valley mist: no extra shadow map. Clouds are instanced puff clusters on a jittered grid in the wind frame; the CPU
// picks the clusters that are cloudy and in view and the GPU moves them with the wind.
// Draw calls: clouds 1, rain shafts 1, dust devils 1, snow 1, birds 1 (+ the sky dome in sky.js) - each only when in use.

const PAD = 700;              // km of cloud domain beyond the data grid
const TILES = 4;              // noise tiles across the domain (domain must be a whole number of tiles)
const NOISE_N = 256;
const CW = 112, CH = 104;     // climate texture
const SPACING = 92;           // km between coarse cloud clusters; two finer lattice levels (46, 23 km) grow in as you zoom in
const MAXC = 6000, MAXR = 700;
const TAU = Math.PI * 2;
const PAT_KEYS = ["cloud", "clear", "storm", "dust", "haze", "wet", "dry", "frost", "snow"];   // --- polish ---

// ---------- shared GLSL (terrain / ocean) ----------
export const WEATHER_GLSL = /* glsl */`
  uniform sampler2D uWNoise; uniform sampler2D uWClim; uniform sampler2D uWValley;
  uniform vec2 uWOff; uniform vec2 uWTile; uniform vec2 uWSunOff;
  uniform vec4 uWDom; uniform vec4 uWBnd; uniform vec4 uWCyc;
  uniform float uWOn, uWCover, uWShadow, uWCycRot, uWMist, uWDust, uWCamDist;
  uniform vec3 uWDustCol, uWMistCol;
  // --- polish --- weather patterns from the hub (hub/weather/patterns.js): R heat haze, G rain-soaked ground, B frost, A snow
  uniform sampler2D uWClim2; uniform float uWTime, uWHaze, uWSnowY, uWRain; uniform vec3 uWHazeCol;
  vec4 wClim2(vec2 xz){ return texture2D(uWClim2, (xz - uWDom.xy) / uWDom.zw); }
  float wCov(float n, float c){ float t = 1.0 - c; return smoothstep(t, t + 0.15, n); }
  float wCyclone(vec2 xz){
    if (uWCyc.w <= 0.0) return 0.0;
    vec2 d = xz - uWCyc.xy; float r = length(d) / uWCyc.z;
    if (r > 1.0) return 0.0;
    float a = atan(d.y, d.x);
    float arm = 0.5 + 0.5 * cos(2.0 * a + 4.5 * log(max(r, 0.02)) - uWCycRot);
    float dens = smoothstep(0.4, 0.85, arm) * (1.0 - smoothstep(0.55, 1.0, r));
    dens = max(dens, 1.0 - smoothstep(0.17, 0.3, r));
    return dens * smoothstep(0.035, 0.075, r) * uWCyc.w;
  }
  vec4 wClim(vec2 xz){ return texture2D(uWClim, (xz - uWDom.xy) / uWDom.zw); }
  float wCloudD(vec2 xz){
    vec4 cl = wClim(xz);
    float n = texture2D(uWNoise, (xz - uWOff) / uWTile).r;
    return max(wCov(n, clamp(cl.r * uWCover, 0.0, 1.0)) * (1.0 + 0.35 * cl.g), wCyclone(xz));
  }
  float wCloudShadow(vec2 xz){
    if (uWShadow <= 0.0) return 1.0;
    vec2 p = xz + uWSunOff;
    float d = wCloudD(p);
    float f = texture2D(uWNoise, (p - uWOff) / uWTile * 7.0 + 0.37).r;
    d = clamp(d * (0.75 + 0.5 * f), 0.0, 1.0);
    return 1.0 - smoothstep(0.12, 0.6, d) * uWShadow;
  }`;

// ---------- noise ----------
function tileNoise(N, seed, periods, amps) {
  const out = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    let s = 0;
    for (let o = 0; o < periods.length; o++) {
      const P = periods[o], x = (i / N) * P, y = (j / N) * P;
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      const h = (a, b) => hash2(((a % P) + P) % P + seed * 1013, ((b % P) + P) % P + o * 7919 + seed * 31);
      const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
      s += amps[o] * (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v);
    }
    out[j * N + i] = s;
  }
  // histogram-equalise: values become uniform on 0..1, so "cover c" means about c of the sky is cloudy
  const idx = Array.from(out.keys()).sort((p, q) => out[p] - out[q]);
  const eq = new Float32Array(N * N);
  idx.forEach((k, r) => (eq[k] = r / (N * N - 1)));
  return eq;
}

export class Weather {
  constructor(scene, terrain, ocean, sky) {
    this.scene = scene; this.terrain = terrain; this.ocean = ocean; this.sky = sky;
    const b = terrain.bounds;
    this.dom = { x0: b.x0 - PAD, z0: b.z0 - PAD, w: b.x1 - b.x0 + 2 * PAD, h: b.z1 - b.z0 + 2 * PAD };
    this.tile = new THREE.Vector2(this.dom.w / TILES, this.dom.h / TILES);
    this.off = new THREE.Vector2();
    this.time = 0; this._climT = -1; this._clusterT = -1; this._frame = 0;
    this._buildNoise(); this._buildClimateStatic(); this._buildValley();
    const U = (this.uniforms = {
      uWNoise: { value: this.noiseTex }, uWClim: { value: this.climTex }, uWValley: { value: this.valleyTex },
      uWOff: { value: this.off }, uWTile: { value: this.tile }, uWSunOff: { value: new THREE.Vector2() },
      uWDom: { value: new THREE.Vector4(this.dom.x0, this.dom.z0, this.dom.w, this.dom.h) },
      uWBnd: { value: new THREE.Vector4(b.x0, b.z0, b.x1 - b.x0, b.z1 - b.z0) },
      uWCyc: { value: new THREE.Vector4(0, 0, 500, 0) }, uWCycRot: { value: 0 },
      uWOn: { value: 1 }, uWCover: { value: 1 }, uWShadow: { value: 0.5 }, uWMist: { value: 0 }, uWDust: { value: 0 }, uWCamDist: { value: 1000 },
      uWDustCol: { value: new THREE.Color(0.7, 0.45, 0.3) }, uWMistCol: { value: new THREE.Color(0.9, 0.92, 0.95) },
      // --- polish ---
      uWClim2: { value: this.clim2Tex }, uWRain: { value: 1 }, uWTime: { value: 0 }, uWHaze: { value: 1 }, uWSnowY: { value: 20 }, uWHazeCol: { value: new THREE.Color(1, 0.86, 0.66) },
    });
    this._hookTerrain(); this._hookOcean();
    this._buildClouds(); this._buildRain(); this._buildDevils(); this._buildSnow(); this._buildBirds();
    this.stats = () => ({ clusters: this.cloudGeo.instanceCount, cyclone: this.nCyc, rainShafts: this.rainGeo.instanceCount, devils: this.devilMesh.visible ? this.devilMesh.count : 0,
      snow: this.snow.visible, birds: this.birdMesh.visible ? this.birdMesh.count : 0, cloudTris: this.cloudMesh.visible ? this.cloudGeo.instanceCount * this.cloudMesh.geometry.index.count / 3 : 0, ms: +this.ms.toFixed(2), msClimate: +(this.msClim || 0).toFixed(2), msClusters: +(this.msClust || 0).toFixed(2) });
    this.ms = 0;
  }

  // ---------- static data ----------
  _buildNoise() {
    const N = NOISE_N;
    this.nR = tileNoise(N, 1, [4, 8, 16, 32], [0.5, 0.27, 0.15, 0.08]);
    this.nG = tileNoise(N, 2, [3, 6, 12, 24], [0.55, 0.25, 0.13, 0.07]);
    const d = new Uint8Array(N * N * 4);
    for (let k = 0; k < N * N; k++) { d[k * 4] = Math.round(this.nR[k] * 255); d[k * 4 + 1] = Math.round(this.nG[k] * 255); d[k * 4 + 3] = 255; }
    // CPU copies quantised the same way as the GPU sees them
    for (let k = 0; k < N * N; k++) { this.nR[k] = d[k * 4] / 255; this.nG[k] = d[k * 4 + 1] / 255; }
    const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
    this.noiseTex = t;
  }
  // bilinear sample of a repeating N x N field at uv (in tiles), matching GL_LINEAR + REPEAT
  _sN(arr, u, v) {
    const N = NOISE_N, x = u * N - 0.5, y = v * N - 0.5;
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
    const i0 = ((xi % N) + N) % N, j0 = ((yi % N) + N) % N, i1 = (i0 + 1) % N, j1 = (j0 + 1) % N;
    const a = arr[j0 * N + i0], b = arr[j0 * N + i1], c = arr[j1 * N + i0], d = arr[j1 * N + i1];
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
  }
  _sC(x, z, ch) {
    const u = (x - this.dom.x0) / this.dom.w, v = (z - this.dom.z0) / this.dom.h;
    const fx = Math.min(CW - 1, Math.max(0, u * CW - 0.5)), fy = Math.min(CH - 1, Math.max(0, v * CH - 0.5));
    const i = Math.min(CW - 2, Math.floor(fx)), j = Math.min(CH - 2, Math.floor(fy)), ax = fx - i, ay = fy - j, C = this.clim, k = (j * CW + i) * 4 + ch;
    return ((C[k] * (1 - ax) + C[k + 4] * ax) * (1 - ay) + (C[k + CW * 4] * (1 - ax) + C[k + CW * 4 + 4] * ax) * ay) / 255;
  }
  _buildClimateStatic() {
    const G = this.terrain.G, n = CW * CH;
    this.cs = { lon: new Float32Array(n), lat: new Float32Array(n), land: new Float32Array(n), rain: new Float32Array(n), coast: new Float32Array(n), high: new Float32Array(n) };
    const cs = this.cs;
    for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) {
      const k = j * CW + i;
      const x = this.dom.x0 + (i + 0.5) / CW * this.dom.w, z = this.dom.z0 + (j + 0.5) / CH * this.dom.h;
      const [lon, lat] = toLonLat(x, z); cs.lon[k] = lon; cs.lat[k] = lat;
      // average over the ~50 km texel so coasts are soft
      let land = 0, rain = 0, coast = 0, hi = 0, cnt = 0;
      for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
        const gi = Math.round((lon + di * 0.09 - G.lon0) / G.step), gj = Math.round((G.lat0 - lat - dj * 0.09) / G.step);
        cnt++;
        if (gi < 0 || gj < 0 || gi >= G.nx || gj >= G.ny) continue;
        const q = gj * G.nx + gi, L = G.mask[q] >= 128;
        land += L ? 1 : 0; rain += L ? G.rain[q] / 255 : 0;
        coast += L ? 1 - smooth(8, 70, G.coastKm[q]) : 1 - smooth(4, 90, G.seaKm[q]);
        hi = Math.max(hi, G.elev[q]);
      }
      cs.land[k] = land / cnt; cs.rain[k] = land > 0 ? rain / land : 0.6; cs.coast[k] = coast / cnt; cs.high[k] = hi;
    }
    this.clim = new Uint8Array(n * 4);
    const t = new THREE.DataTexture(this.clim, CW, CH, THREE.RGBAFormat);
    t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true;
    this.climTex = t;
    // --- polish --- second climate texture, written only by the hub's weather patterns (see setPatterns)
    this.clim2 = new Uint8Array(n * 4);
    const t2 = new THREE.DataTexture(this.clim2, CW, CH, THREE.RGBAFormat);
    t2.magFilter = t2.minFilter = THREE.LinearFilter; t2.wrapS = t2.wrapT = THREE.ClampToEdgeWrapping; t2.needsUpdate = true;
    this.clim2Tex = t2;
    // third one, for crops and farm tiles (fade.js patUniform): R drought, G rain-soaked ground
    this.clim3 = new Uint8Array(n * 4);
    const t3 = new THREE.DataTexture(this.clim3, CW, CH, THREE.RGBAFormat);
    t3.magFilter = t3.minFilter = THREE.LinearFilter; t3.wrapS = t3.wrapT = THREE.ClampToEdgeWrapping; t3.needsUpdate = true;
    this.clim3Tex = t3; patUniform.tex.value = t3; patUniform.dom.value.set(this.dom.x0, this.dom.z0, this.dom.w, this.dom.h);
    this.pT = null; this.pC = null; this.patCyclone = undefined; this.patVersion = 0;
  }

  // --- polish --- Weather patterns from the hub (hub/weather/patterns.js). `p.cells` is a list of soft ellipses
  // { lon, lat, rLon, rLat (degrees), cloud, clear, storm, dust, haze, wet, dry, frost, snow } (each 0..1): named regimes
  // (monsoon, heatwave, drought ...) and the shocks the engine is running. They are laid over the built-in climate, so a
  // drought clears the sky and raises dust, a flood piles up storm cloud, a heatwave shimmers. The fields ease in over a
  // couple of seconds. `p.offshoreCyclone === false` hides the map's own cyclone at sea. Pass null to clear.
  setPatterns(p) {
    const n = CW * CH, cs = this.cs;
    if (!p || !p.cells) { this.pT = null; this.patCyclone = undefined; this.patVersion++; return; }
    const T = {}; for (const key of PAT_KEYS) T[key] = new Float32Array(n);
    for (const c of p.cells) {
      const irx = 1 / Math.max(0.2, c.rLon), irz = 1 / Math.max(0.2, c.rLat);
      for (let k = 0; k < n; k++) {
        const dx = (cs.lon[k] - c.lon) * irx; if (dx > 1.25 || dx < -1.25) continue;
        const dz = (cs.lat[k] - c.lat) * irz; if (dz > 1.25 || dz < -1.25) continue;
        const w = 1 - smooth(0.55, 1.25, Math.hypot(dx, dz)); if (w <= 0) continue;
        for (const key of PAT_KEYS) { const v = (c[key] || 0) * w; if (v > T[key][k]) T[key][k] = v; }
      }
    }
    const first = !this.pC;
    this.pT = T; this.patCyclone = p.offshoreCyclone; this.patVersion++;
    if (first) { this.pC = {}; for (const key of PAT_KEYS) this.pC[key] = new Float32Array(n); this._climT = -1; }   // first time: build at once; afterwards ease
  }
  // the pattern fields at a map position (target values, not eased): used by the terrain's seasonal paint
  patAt(x, z, key) {
    if (!this.pT) return 0;
    const u = (x - this.dom.x0) / this.dom.w, v = (z - this.dom.z0) / this.dom.h;
    const fx = Math.min(CW - 1, Math.max(0, u * CW - 0.5)), fy = Math.min(CH - 1, Math.max(0, v * CH - 0.5));
    const i = Math.min(CW - 2, Math.floor(fx)), j = Math.min(CH - 2, Math.floor(fy)), ax = fx - i, ay = fy - j, A = this.pT[key], k = j * CW + i;
    return (A[k] * (1 - ax) + A[k + 1] * ax) * (1 - ay) + (A[k + CW] * (1 - ax) + A[k + CW + 1] * ax) * ay;
  }
  // what the sky is doing over a map position right now (0..1 each), for the hub's sound bed and badge
  sampleAt(x, z) {
    const o = { cloud: this._sC(x, z, 0), storm: this._sC(x, z, 1), dust: this._sC(x, z, 2), fog: this._sC(x, z, 3), haze: 0, wet: 0, frost: 0, snow: 0 };
    if (this.pC) { const C = this.clim; this.clim = this.clim2; o.haze = this._sC(x, z, 0); o.wet = this._sC(x, z, 1); o.frost = this._sC(x, z, 2); o.snow = this._sC(x, z, 3); this.clim = C; }
    return o;
  }
  // valleys: how far each spot sits below its ~40 km neighbourhood, in wet hill country (morning mist pools there)
  _buildValley() {
    const G = this.terrain.G, nx = Math.floor(G.nx / 2), ny = Math.floor(G.ny / 2);
    const E = new Float32Array(nx * ny), M = new Float32Array(nx * ny), Rn = new Float32Array(nx * ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const q = (j * 2) * G.nx + i * 2, L = G.mask[q] >= 128;
      E[j * nx + i] = L ? Math.max(0, G.elev[q]) : 0; M[j * nx + i] = L ? 1 : 0; Rn[j * nx + i] = G.rain[q] / 255;
    }
    const blur = (src, r) => {
      let a = src.slice(), t = new Float32Array(a.length);
      for (let pass = 0; pass < 2; pass++) {
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let s = 0, c = 0; for (let d = -r; d <= r; d++) { const ii = i + d; if (ii < 0 || ii >= nx) continue; s += a[j * nx + ii]; c++; } t[j * nx + i] = s / c; }
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let s = 0, c = 0; for (let d = -r; d <= r; d++) { const jj = j + d; if (jj < 0 || jj >= ny) continue; s += t[jj * nx + i]; c++; } a[j * nx + i] = s / c; }
      }
      return a;
    };
    const B = blur(E, 3);
    const d = new Uint8Array(nx * ny * 4);
    for (let k = 0; k < nx * ny; k++) {
      const v = M[k] ? Math.max(0, Math.min(1, (B[k] - E[k] - 25) / 260)) * smooth(0.35, 0.8, Rn[k]) * smooth(150, 400, B[k]) : 0;
      d[k * 4] = Math.round(v * 255); d[k * 4 + 3] = 255;
    }
    const t = new THREE.DataTexture(d, nx, ny, THREE.RGBAFormat);
    t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
    this.valleyTex = t;
  }

  // ---------- climate (a few times a second) ----------
  _climate(S, j0 = 0, j1 = CH) {
    const W = S.weather, L = S.lighting, m = L.month, h = L.timeOfDay, t = this.time;
    const cyc = (peak) => 0.5 + 0.5 * Math.cos(((m - peak) / 12) * TAU);
    const wet = smooth(0.25, 0.85, cyc(1.6)), winter = smooth(0.3, 0.9, cyc(7.3)), cool = smooth(0.2, 0.8, cyc(6.3));
    const dustSeason = 0.35 + 0.65 * smooth(0.2, 0.8, cyc(11.5));
    const aft = smooth(10.5, 14, h) * (1 - smooth(19.5, 23.5, h));
    const morn = smooth(3.5, 5.5, h) * (1 - smooth(8.5, 11, h));
    this.season = { wet, winter, aft, morn, dustSeason };
    const fronts = [];
    const fsp = 0.0065 * (W.windSpeed ?? 1);
    for (let i = 0; i < 2; i++) { const p = (t * fsp + i * 0.5) % 1; fronts.push({ lon: 98 + p * 82, s: smooth(0, 0.12, p) * (1 - smooth(0.85, 1, p)) }); }
    const fr = W.fronts * (0.25 + 0.75 * winter);
    const cs = this.cs, C = this.clim;
    // --- polish --- pattern fields ease toward their targets (about two seconds), or snap on the first full build
    const PT = this.pT, PC = this.pC, C2 = this.clim2, C3 = this.clim3, ease = j1 - j0 >= CH ? 1 : 0.22;
    const hot = smooth(8, 11.5, h) * (1 - smooth(18, 21, h)), frosty = Math.max(0.35, 1 - smooth(8.5, 11, h), smooth(19.5, 23, h));
    for (let k = j0 * CW; k < j1 * CW; k++) {
      const lon = cs.lon[k], lat = cs.lat[k], land = cs.land[k], rain = cs.rain[k];
      const desert = land * (1 - smooth(0.12, 0.42, rain));
      let c = land * (0.03 + 0.3 * Math.pow(rain, 1.3)) + (1 - land) * 0.15;
      c *= 1 - 0.8 * desert;
      let st = 0;
      // tropical north: monsoon build-ups in the wet season, clear skies in the dry
      const trop = smooth(-22, -14, lat);
      c += trop * wet * (0.2 + 0.14 * aft) * (land > 0.5 ? 1 : 0.8);
      c *= 1 - trop * (1 - wet) * (0.55 + 0.25 * land);
      st += trop * wet * (0.15 + 0.6 * aft);
      // trade-wind cumulus on the Queensland coast in the dry season
      c += smooth(144.5, 146.5, lon) * smooth(-26, -22, lat) * (1 - smooth(-13, -11, lat)) * cs.coast[k] * (1 - wet) * 0.3;
      // summer afternoon storms on the east coast ranges (SE Queensland, NSW)
      st += smooth(148, 151, lon) * smooth(-35, -32, lat) * (1 - smooth(-26, -23, lat)) * (1 - winter) * aft * 0.55 * land;
      c += smooth(148, 151, lon) * smooth(-35, -32, lat) * (1 - smooth(-26, -23, lat)) * (1 - winter) * aft * 0.18 * land;
      // subtropical high: clearer south in summer
      c *= 1 - smooth(-30, -35, lat) * (1 - winter) * 0.35;
      // cold fronts sweep the south in winter: a NW-SE cloud band with showery cumulus behind it
      const reach = smooth(-25, -33, lat);
      for (const F of fronts) {
        const line = F.lon - (lat + 40) * 0.9, dx = lon - line;
        const band = Math.exp(-((dx / 2.4) ** 2)), post = dx < 0 ? smooth(0, 2.5, -dx) * (1 - smooth(4, 14, -dx)) : 0;
        c += fr * F.s * reach * (band * 0.7 + post * 0.25);
        st += fr * F.s * reach * band * 0.3;
      }
      // southern ocean and Tasmania: often cloudy
      c += smooth(-39, -44, lat) * 0.2 * (0.5 + 0.5 * cool);
      // morning low cloud / sea fog on the coasts, more in the cool months
      const fogZone = Math.max(smooth(-26, -30, lat) * smooth(147, 150, lon), smooth(118, 116, lon) * smooth(-30, -33, lat), smooth(-40, -42, lat));
      const fog = 0.55 * W.seaFog * morn * cs.coast[k] * (0.3 + 0.7 * cool) * (0.25 + 0.75 * fogZone);
      let dust = 0.32 * W.dust * desert * dustSeason * (0.45 + 0.55 * aft) * Math.min(1.5, 0.6 + 0.4 * (W.windSpeed ?? 1));
      // --- polish --- the hub's weather patterns on top of the climate
      if (PC) {
        for (let q = 0; q < PAT_KEYS.length; q++) { const A = PC[PAT_KEYS[q]], tv = PT ? PT[PAT_KEYS[q]][k] : 0; A[k] += (tv - A[k]) * ease; }
        c = c * (1 - 0.85 * PC.clear[k]) + PC.cloud[k] * 0.9;
        st += PC.storm[k] * (0.5 + 0.5 * aft) * 1.25;
        dust = Math.max(dust, PC.dust[k] * 0.62 * Math.max(0.4, W.dust) * (0.6 + 0.4 * aft));
        C2[k * 4] = Math.round(Math.min(1, PC.haze[k] * hot) * 255);
        C2[k * 4 + 1] = Math.round(Math.min(1, PC.wet[k]) * 255);
        C2[k * 4 + 2] = Math.round(Math.min(1, PC.frost[k] * frosty * (W.frost ?? 1)) * 255);
        C2[k * 4 + 3] = Math.round(Math.min(1, PC.snow[k]) * 255);
        C3[k * 4] = Math.round(Math.min(1, PC.dry[k]) * 255); C3[k * 4 + 1] = C2[k * 4 + 1];
      }
      C[k * 4] = Math.round(Math.min(1, Math.max(0, c)) * 255);
      C[k * 4 + 1] = Math.round(Math.min(1, st * W.storms) * 255);
      C[k * 4 + 2] = Math.round(Math.min(1, dust) * 255);
      C[k * 4 + 3] = Math.round(Math.min(1, fog) * 255);
    }
    if (j1 >= CH) { this.climTex.needsUpdate = true; if (PC) { this.clim2Tex.needsUpdate = true; this.clim3Tex.needsUpdate = true; } }
  }

  // ---------- hooks into the terrain and ocean shaders ----------
  _hookTerrain() {
    const mat = this.terrain.material, prev = mat.onBeforeCompile, U = this.uniforms;
    mat.onBeforeCompile = (sh, r) => {
      prev.call(mat, sh, r);
      Object.assign(sh.uniforms, U);
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\n" + WEATHER_GLSL)
        .replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
          { float wSh = uWOn > 0.5 ? wCloudShadow(vWP.xz) : 1.0; reflectedLight.directDiffuse *= wSh; reflectedLight.directSpecular *= wSh; }`)
        .replace("#include <opaque_fragment>", `#include <opaque_fragment>
          if (uWOn > 0.5) {
            vec4 wcl = wClim(vWP.xz);
            if (wcl.g > 0.06 && uWRain > 0.0) {   // --- polish --- rain falling under the storm cells: a streaky blue-grey veil on the ground
              float rn = smoothstep(0.08, 0.6, wCloudD(vWP.xz)) * smoothstep(0.06, 0.35, wcl.g) * uWRain;
              if (rn > 0.01) {
                float rs = 0.6 + uWCamDist * 0.012;
                vec2 rq = vec2(vWP.x - vWP.z, vWP.x + vWP.z);
                float streak = texture2D(uWNoise, vec2(rq.x / (rs * 6.0), rq.y / (rs * 90.0) - uWTime * 0.25)).r;
                gl_FragColor.rgb = mix(gl_FragColor.rgb, uWMistCol * vec3(0.5, 0.58, 0.7), clamp(rn * (0.24 + 0.4 * streak), 0.0, 0.62));
              }
            }
            if (uWDust > 0.0 && wcl.b > 0.004) {
              float nd = texture2D(uWNoise, (vWP.xz - uWOff) / (uWTile * 2.0)).g;
              float dz = wCov(nd, wcl.b) * uWDust * (0.45 + 0.55 * smoothstep(150.0, 1200.0, uWCamDist));
              gl_FragColor.rgb = mix(gl_FragColor.rgb, uWDustCol, clamp(dz * 0.5, 0.0, 0.6));
            }
            if (wcl.a > 0.004) {      // morning sea fog / low cloud hugging the coast
              float nf = texture2D(uWNoise, (vWP.xz - uWOff * 0.5) / uWTile * 3.0 + 0.5).g;
              gl_FragColor.rgb = mix(gl_FragColor.rgb, uWMistCol, wCov(nf, wcl.a) * 0.5);
            }
            // --- polish --- weather patterns: soaked ground under flood rain, snow on high ground, frost, heat haze
            vec4 wc2 = wClim2(vWP.xz);
            if (wc2.g + wc2.a + wc2.b + wc2.r > 0.012) {
              if (wc2.g > 0.01) {
                float wn = texture2D(uWNoise, (vWP.xz - uWOff * 0.6) / (uWTile * 1.5)).r;
                gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.72, 0.79, 0.84), wc2.g * (0.45 + 0.55 * wn));
              }
              if (wc2.a > 0.01) {
                float sn = texture2D(uWNoise, vWP.xz / 90.0).g;
                float sw = wc2.a * smoothstep(uWSnowY * 0.78, uWSnowY * 1.22, vWP.y + (sn - 0.5) * uWSnowY * 0.3);
                gl_FragColor.rgb = mix(gl_FragColor.rgb, uWMistCol * 1.06, clamp(sw * 0.85, 0.0, 0.9));
              }
              if (wc2.b > 0.01) {
                float fn = texture2D(uWNoise, vWP.xz / 60.0 + 0.21).r;
                gl_FragColor.rgb = mix(gl_FragColor.rgb, uWMistCol * vec3(0.93, 0.98, 1.05), wc2.b * (0.18 + 0.4 * fn));
              }
              if (wc2.r > 0.01 && uWHaze > 0.0) {
                float nearH = 1.0 - smoothstep(250.0, 1200.0, uWCamDist);
                float hn = texture2D(uWNoise, vWP.xz / (uWTile * 0.6) + vec2(uWTime * 0.02, 0.0)).g;
                float rip = sin(vWP.z / (0.4 + uWCamDist * 0.004) + uWTime * 2.6 + hn * 12.0) * 0.5 + 0.5;
                float hz = wc2.r * uWHaze * (0.5 + 0.5 * hn);
                gl_FragColor.rgb = mix(gl_FragColor.rgb, uWHazeCol, clamp(hz * (0.3 + 0.18 * rip * nearH), 0.0, 0.5));
              }
            }
            if (uWMist > 0.0) {
              float v = texture2D(uWValley, (vWP.xz - uWBnd.xy) / uWBnd.zw).r;
              if (v > 0.01) {
                float mn = texture2D(uWNoise, (vWP.xz - uWOff * 0.3) / uWTile * 3.0).r;
                float mist = smoothstep(0.05, 0.5, v) * (0.45 + 0.55 * mn) * uWMist * (1.0 - smoothstep(900.0, 2600.0, uWCamDist));
                gl_FragColor.rgb = mix(gl_FragColor.rgb, uWMistCol, clamp(mist, 0.0, 0.75));
              }
            }
          }`);
    };
    mat.needsUpdate = true;
  }
  _hookOcean() {
    const o = this.ocean, mat = o.material; let fs = mat.fragmentShader;
    const a1 = "col *= uAmb + uSunCol * (0.35 + 0.45 * diff);", a2 = "spec *= uShine *";
    if (!fs.includes(a1) || !fs.includes(a2) || !fs.includes("varying vec3 vW;")) { console.warn("weather: ocean shader anchors not found, no cloud shadows on the sea"); return; }
    const i = fs.indexOf("varying vec3 vW;") + "varying vec3 vW;".length;
    fs = fs.slice(0, i) + "\n" + WEATHER_GLSL + "\n" + fs.slice(i);
    const a3 = "col = mix(col, uFogCol, smoothstep(uFogNear, uFogFar, fdw));";
    if (fs.includes(a3)) fs = fs.replace(a3, `if (uWOn > 0.5) { vec4 wcl = wClim(xz);
        if (wcl.a > 0.004) col = mix(col, uWMistCol, wCov(texture2D(uWNoise, (xz - uWOff * 0.5) / uWTile * 3.0 + 0.5).g, wcl.a) * 0.5);
        if (wcl.b > 0.004) col = mix(col, uWDustCol, clamp(wCov(texture2D(uWNoise, (xz - uWOff) / (uWTile * 2.0)).g, wcl.b) * uWDust * 0.5, 0.0, 0.6)); }\n` + a3);
    fs = fs.replace(a1, "float wSh = uWOn > 0.5 ? wCloudShadow(xz) : 1.0;\n" + a1.replace("diff);", "diff) * wSh;")).replace(a2, "spec *= wSh * uShine *");
    mat.fragmentShader = fs;
    Object.assign(o.uniforms, this.uniforms);
    mat.needsUpdate = true;
  }

  // ---------- clouds ----------
  _clusterGeo() {
    // 13 puffs per cluster, each a camera-facing quad shaded as a sphere (impostor): round soft puffs for 2 triangles.
    // role: 0 base ring, 1 core, 2 top, 3 storm tower (only grows in storms), 4 anvil (strong storms)
    const puffs = [[0, 0.38, 0, 0.55, 1],
      [0.62, 0.2, 0.1, 0.42, 0], [-0.55, 0.22, 0.25, 0.44, 0], [0.15, 0.18, -0.62, 0.4, 0], [-0.25, 0.16, 0.66, 0.38, 0], [0.42, 0.14, 0.55, 0.34, 0], [-0.5, 0.15, -0.45, 0.36, 0],
      [0.08, 0.78, 0.06, 0.4, 2], [-0.3, 0.62, -0.2, 0.34, 2],
      [0.05, 1.3, 0, 0.46, 3], [-0.08, 1.85, 0.05, 0.43, 3],
      [0.6, 2.3, 0.15, 0.56, 4], [-0.5, 2.35, -0.1, 0.56, 4]];
    const P = [], C = [], A = [], R = [], I = [];
    puffs.forEach((p, n) => {
      for (const [cx, cy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(0, 0, 0); C.push(cx, cy); A.push(p[0], p[1], p[2], p[3]); R.push(p[4]); }
      I.push(n * 4, n * 4 + 1, n * 4 + 2, n * 4, n * 4 + 2, n * 4 + 3);
    });
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute("aCorner", new THREE.Float32BufferAttribute(C, 2));
    g.setAttribute("aPuff", new THREE.Float32BufferAttribute(A, 4));
    g.setAttribute("aRole", new THREE.Float32BufferAttribute(R, 1));
    g.setIndex(I);
    g.setAttribute("iA", this.iA); g.setAttribute("iB", this.iB); g.setAttribute("iC", this.iC);
    g.instanceCount = 0;
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    return g;
  }
  _buildClouds() {
    // cluster lattice in the wind frame: fine cells of ~23 km; every 4th cell is a coarse (level 0) cluster, every 2nd a level 1
    this.NX = 4 * Math.round(this.dom.w / SPACING); this.NZ = 4 * Math.round(this.dom.h / SPACING);
    this.sx = this.dom.w / this.NX; this.sz = this.dom.h / this.NZ;
    { // per-cell jitter, seed and storm variation, precomputed
      const N = this.NX * this.NZ; this.latAX = new Float32Array(N); this.latAZ = new Float32Array(N); this.latSeed = new Float32Array(N); this.latStorm = new Float32Array(N);
      for (let j = 0; j < this.NZ; j++) for (let i = 0; i < this.NX; i++) {
        const k = j * this.NX + i, ls = i % 4 === 0 && j % 4 === 0 ? 4 : i % 2 === 0 && j % 2 === 0 ? 2 : 1;
        this.latAX[k] = this.dom.x0 + (i + ls * 0.5 + (hash2(i * 3 + 1, j * 7 + 3) - 0.5) * 0.75 * ls) * this.sx;
        this.latAZ[k] = this.dom.z0 + (j + ls * 0.5 + (hash2(i * 5 + 11, j * 3 + 7) - 0.5) * 0.75 * ls) * this.sz;
        this.latSeed[k] = hash2(i + 101, j + 57); this.latStorm[k] = 0.35 + 0.65 * hash2(i + 7, j + 991);
      }
    }
    this.iAarr = new Float32Array(MAXC * 4); this.iBarr = new Float32Array(MAXC * 4); this.iCarr = new Float32Array(MAXC);
    this.iA = new THREE.InstancedBufferAttribute(this.iAarr, 4).setUsage(THREE.DynamicDrawUsage);
    this.iB = new THREE.InstancedBufferAttribute(this.iBarr, 4).setUsage(THREE.DynamicDrawUsage);
    this.iC = new THREE.InstancedBufferAttribute(this.iCarr, 1).setUsage(THREE.DynamicDrawUsage);
    this.geoHi = this.geoLo = this._clusterGeo();
    this.cloudGeo = this.geoHi;
    this.cU = {
      uWOff: this.uniforms.uWOff, uWDom: this.uniforms.uWDom,
      uSize: { value: 40 }, uZS: { value: 1 }, uAlt: { value: 45 }, uTime: { value: 0 }, uWind: { value: new THREE.Vector2(1, 0) },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() }, uAmbSky: { value: new THREE.Color() }, uAmbGround: { value: new THREE.Color() },
      uFogCol: { value: new THREE.Color() }, uFogNear: { value: 1e5 }, uFogFar: { value: 2e5 }, uCamPos: { value: new THREE.Vector3() },
      uOpacity: { value: 0.9 }, uPart: { value: 0.5 }, uNear0: { value: 0 }, uNear1: { value: 1 }, uFlash: { value: 1 }, uRes: { value: new THREE.Vector2(1600, 900) },
      uDustCol: { value: new THREE.Color(0.8, 0.55, 0.38) }, uPartR: { value: new THREE.Vector2(0.1, 0.4) }, uAspect: { value: 1.7 },
      uGlowCol: { value: new THREE.Color() }, uGlow: { value: 0 }, uNightDim: { value: 1 },
      uStormSize: { value: 0.25 },   // --- polish --- how much a storm cell swells (weather.stormSize)
    };
    // shared by clouds and rain: where a cluster is, and how much it shrinks near the camera / the screen centre
    const PLACE = /* glsl */`
      uniform vec2 uWOff; uniform vec4 uWDom; uniform float uSize, uAlt, uTime, uNear0, uNear1, uPart, uAspect, uStormSize; uniform vec2 uWind, uPartR; uniform vec3 uCamPos;
      vec2 wPlace(vec4 a, float kind){ return kind > 0.5 ? a.xy : uWDom.xy + mod(a.xy - uWDom.xy + uWOff, uWDom.zw); }
      float wShrink(vec3 p){
        vec4 cc = projectionMatrix * viewMatrix * vec4(p, 1.0);
        vec2 sp = cc.xy / max(cc.w, 1e-3) * 0.5; sp.x *= uAspect;
        float part = cc.w > 0.0 ? mix(1.0, smoothstep(uPartR.x, uPartR.y, length(sp)), uPart) : 0.0;
        return part * smoothstep(uNear0, uNear1, distance(p, uCamPos));
      }
      // --- polish --- the same two factors apart: x = parting at the centre of the screen, y = thinning near the camera
      vec2 wShrink2(vec3 p){
        vec4 cc = projectionMatrix * viewMatrix * vec4(p, 1.0);
        vec2 sp = cc.xy / max(cc.w, 1e-3) * 0.5; sp.x *= uAspect;
        float part = cc.w > 0.0 ? mix(1.0, smoothstep(uPartR.x, uPartR.y, length(sp)), uPart) : 0.0;
        return vec2(part, smoothstep(uNear0, uNear1, distance(p, uCamPos)));
      }`;
    this.PLACE = PLACE;
    const vs = /* glsl */`
      attribute vec2 aCorner; attribute vec4 aPuff; attribute float aRole; attribute vec4 iA; attribute vec4 iB; attribute float iC;
      ${PLACE}
      varying vec2 vCorner; varying vec3 vCW; varying vec3 vMv; varying float vPr; varying float vBase; varying float vR;
      varying vec4 vDat; varying float vSeed; varying float vD;
      void main(){
        float D = iA.w, storm = iB.x, low = iB.y, kind = iB.w, seed = iA.z;
        vec2 w = wPlace(iA, kind);
        float R = uSize * iC * (0.45 + 0.7 * D) * (1.0 + uStormSize * storm);
        vec3 c = aPuff.xyz; float pr = aPuff.w * 1.2 * (0.8 + 0.4 * fract(seed * 7.13 + aPuff.x * 3.1 + aPuff.z * 1.7));
        if (aRole > 0.5 && aRole < 1.5) { c.y *= 1.0 + 0.6 * storm; pr *= 1.0 + 0.25 * storm; }
        else if (aRole > 1.5 && aRole < 2.5) { c.y *= 1.0 + 1.5 * storm; }
        else if (aRole > 2.5 && aRole < 3.5) { pr *= smoothstep(0.22, 0.55, storm); c.y *= 0.6 + 0.6 * storm; }
        else if (aRole > 3.5) { pr *= smoothstep(0.45, 0.8, storm); c.xz *= 1.0 + 1.2 * storm; c.y *= 0.7 + 0.5 * storm; }
        pr *= aRole < 0.5 ? smoothstep(0.08, 0.3, D + fract(seed * 3.7 + aPuff.x) * 0.2) : 1.0;   // small clusters: core and inner ring
        if (pr < 0.12) pr = 0.0;
        float ang = seed * 6.2831;
        mat2 rot = mat2(cos(ang), sin(ang), -sin(ang), cos(ang));
        c.xz = rot * c.xz;
        if (kind > 1.5) { vec2 wd = normalize(uWind + 1e-5); c.xz += wd * dot(c.xz, wd) * 0.9; c.y *= 1.5; }   // smoke: stretched downwind
        float alt = uAlt * (kind > 1.5 ? mix(0.25, 1.0, 1.0 - low) : 1.0);
        // the whole cluster shrinks away, so it keeps its shape. --- polish --- A storm cell does not part at the centre
        // of the screen (that hid the storm you had flown to see): it stays whole and turns translucent instead.
        vec2 sh2 = wShrink2(vec3(w.x, alt + R * 0.5, w.y));
        float sF = kind < 1.5 ? max(storm, iB.z * 0.85) : 0.0;        // this cluster's own tower, or the storm field it sits in
        float sK = smoothstep(0.16, 0.42, sF);
        R *= mix(sh2.x, max(sh2.x, 0.85), sK) * sh2.y;
        float fadeC = mix(1.0, 0.34 + 0.66 * sh2.x, sK);
        vec3 cw = vec3(w.x, alt, w.y) + c * R;
        float prw = pr * R;
        vec4 mv = viewMatrix * vec4(cw, 1.0);
        vMv = mv.xyz;
        mv.xy += aCorner * prw * 1.03;
        gl_Position = projectionMatrix * mv;
        vCorner = aCorner * 1.03; vCW = cw; vPr = prw; vBase = alt + R * 0.05; vR = max(R, 1e-3);
        vDat = vec4(storm, sF, fadeC, kind); vSeed = seed; vD = D;
      }`;
    const fs = /* glsl */`
      uniform vec3 uSunDir, uSunCol, uAmbSky, uAmbGround, uFogCol, uCamPos, uGlowCol; uniform float uFogNear, uFogFar, uOpacity, uFlash, uTime, uGlow, uNightDim;
      uniform mat4 projectionMatrix;
      varying vec2 vCorner; varying vec3 vCW; varying vec3 vMv; varying float vPr; varying float vBase; varying float vR;
      varying vec4 vDat; varying float vSeed; varying float vD;
      void main(){
        float d2 = dot(vCorner, vCorner);
        if (d2 > 1.0 || vPr <= 0.0) discard;
        vec3 nv = vec3(vCorner, sqrt(1.0 - d2));
        vec3 P = vCW + normalize((vec4(nv, 0.0) * viewMatrix).xyz) * vPr;
        if (P.y < vBase) discard;                                        // flat cloud base
        vec4 cp = projectionMatrix * vec4(vMv + nv * vPr, 1.0);
        gl_FragDepth = clamp(cp.z / cp.w * 0.5 + 0.5, 0.0, 1.0);
        // soft shading normal (a slightly flattened sphere reads as a soft puff, not a ball)
        vec3 n = normalize((vec4(normalize(vec3(vCorner * 0.8, nv.z + 0.25)), 0.0) * viewMatrix).xyz);
        n = normalize(n + vec3(0.0, 0.45, 0.0));                         // soften: light wraps over the tops like a big cloud mass
        float storm = vDat.x, kind = vDat.w;
        float h = clamp((P.y - vBase) / (vR * (1.0 + 2.0 * storm)), 0.0, 1.0);
        vec3 alb = vec3(0.93, 0.93, 0.95) * (0.96 + 0.08 * fract(vSeed * 17.3 + vCW.y * 0.37));
        alb = mix(alb, vec3(0.6, 0.64, 0.74), storm * (1.0 - smoothstep(0.0, 0.3, h)) * 0.85);
        // --- polish --- storm cells are slate grey right through, seen from above as well: dark bases, bruised flanks,
        // and tops that are grey-white instead of plain white (the towers and anvils are what a map view looks down on)
        float stK = smoothstep(0.08, 0.6, vDat.y), topH = smoothstep(0.5, 1.0, h);
        alb = mix(alb, vec3(0.31, 0.34, 0.43), stK * (0.92 - 0.36 * topH));
        if (kind > 1.5) alb = vec3(0.56, 0.52, 0.5);
        float ndl = dot(n, uSunDir);
        float diff = smoothstep(-0.35, 1.0, ndl);
        float occ = mix(0.62, 1.0, smoothstep(0.0, 0.55, h)) * mix(0.78, 1.0, smoothstep(-0.7, 0.4, n.y));
        vec3 amb = mix(uAmbGround, uAmbSky * vec3(0.92, 0.96, 1.08), 0.5 + 0.5 * n.y) * occ;
        vec3 col = alb * (amb * 1.15 + uSunCol * diff * mix(0.8, 1.0, occ)) * 0.3183;
        col += alb * uGlowCol * uGlow * (0.25 + 0.45 * smoothstep(-0.3, 0.6, ndl)) * 0.3183;   // sunset scatter: pink-gold clouds
        col += uSunCol * pow(1.0 - nv.z, 2.5) * 0.05 * smoothstep(-0.2, 0.4, ndl);
        if (kind < 1.5) col *= 1.0 - stK * (0.42 - 0.2 * topH);   // thick cloud lets less light through
        col = mix(vec3(dot(col, vec3(0.3, 0.5, 0.2))), col, mix(0.55, 1.0, uNightDim)) * mix(0.55, 1.0, uNightDim);   // moonlit: dimmer, greyer
        if (storm > 0.35 && uFlash > 0.0) {   // lightning: brief rate-limited flicker inside some storm cells
          float r = 0.06 + 0.05 * fract(vSeed * 5.7), cyc = uTime * r + vSeed * 13.7, ph = fract(cyc);
          float on = step(0.6, fract(vSeed * 3.3 + floor(cyc) * 0.618));
          float fl = (1.0 - smoothstep(0.0, 0.012, ph)) * (0.55 + 0.45 * sin(uTime * 70.0 + vSeed * 40.0)) * on;
          col += vec3(0.75, 0.82, 1.0) * fl * uFlash * smoothstep(0.35, 0.8, storm) * (1.2 - 0.6 * h);
        }
        col = mix(col, uFogCol, smoothstep(uFogNear, uFogFar, length(P - uCamPos)) * 0.85);
        float rim = 1.0 - smoothstep(1.0 - 2.5 * fwidth(d2), 1.0, d2);
        float a = uOpacity * smoothstep(0.1, 0.22, vD) * rim * (kind > 1.5 ? 0.75 : 1.0) * vDat.z;
        if (a < 0.02) discard;
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`;
    this.cloudMat = new THREE.ShaderMaterial({ uniforms: this.cU, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: true });
    this.cloudMesh = new THREE.Mesh(this.geoHi, this.cloudMat);
    this.cloudMesh.frustumCulled = false; this.cloudMesh.renderOrder = 10;
    this.scene.add(this.cloudMesh);
    this.frustum = new THREE.Frustum(); this._pm = new THREE.Matrix4();
    this.nCyc = 0;
  }

  // ---------- rain shafts ----------
  _buildRain() {
    this.rAarr = new Float32Array(MAXR * 4); this.rBarr = new Float32Array(MAXR * 4);
    this.rA = new THREE.InstancedBufferAttribute(this.rAarr, 4).setUsage(THREE.DynamicDrawUsage);
    this.rB = new THREE.InstancedBufferAttribute(this.rBarr, 4).setUsage(THREE.DynamicDrawUsage);
    const cyl = new THREE.CylinderGeometry(1, 0.72, 1, 14, 3, true).translate(0, 0.5, 0);
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", cyl.attributes.position); g.setAttribute("normal", cyl.attributes.normal); g.setAttribute("uv", cyl.attributes.uv); g.setIndex(cyl.index);
    g.setAttribute("rA", this.rA); g.setAttribute("rB", this.rB); g.instanceCount = 0;
    this.rainGeo = g;
    const U = this.cU;
    this.rainMat = new THREE.ShaderMaterial({
      uniforms: { ...U, uRain: { value: 1 } },
      vertexShader: /* glsl */`
        attribute vec4 rA; attribute vec4 rB;
        ${this.PLACE}
        varying vec2 vUv; varying vec3 vWP; varying float vI; varying float vSeed;
        void main(){
          float D = rA.w, storm = rB.x;
          vec2 w = wPlace(rA, rB.w);
          float R = uSize * rB.y * (0.45 + 0.7 * D) * (1.0 + uStormSize * storm) * 0.5 * wShrink(vec3(w.x, uAlt * 0.6, w.y));
          vec3 p = position; p.xz *= R; p.y *= uAlt * 1.02;
          vec2 wd = normalize(uWind + 1e-5);
          p.xz -= wd * (1.0 - position.y) * uAlt * 0.3;      // rain trails behind the cloud
          vec3 wp = vec3(w.x, 0.0, w.y) + p;
          vUv = uv; vWP = wp; vI = storm * smoothstep(0.3, 0.6, D); vSeed = rA.z;
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uAmbSky, uSunCol, uCamPos, uFogCol; uniform float uFogNear, uFogFar, uTime, uOpacity, uFlash, uRain, uNightDim;
        varying vec2 vUv; varying vec3 vWP; varying float vI; varying float vSeed;
        float hh(float x){ return fract(sin(x * 12.9898) * 43758.5453); }
        void main(){
          float s = hh(floor(vUv.x * 70.0) + vSeed * 91.0);
          float streak = step(0.45, s) * (0.5 + 0.5 * sin(vUv.y * 26.0 + uTime * (7.0 + s * 4.0) + s * 30.0));
          float a = (0.14 + 0.2 * streak) * vI * uRain;
          a *= smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.82, 1.0, vUv.y));
          a *= 0.35 + 0.65 * (0.5 + 0.5 * sin(vUv.x * 6.2831 * 2.0 + vSeed * 20.0));
          if (a < 0.004) discard;
          vec3 col = vec3(0.5, 0.55, 0.64) * (uAmbSky + uSunCol * 0.5) * 0.3183 * mix(0.6, 1.0, uNightDim);
          float r = 0.06 + 0.05 * fract(vSeed * 5.7), cyc = uTime * r + vSeed * 13.7, ph = fract(cyc);
          col += vec3(0.6, 0.7, 0.9) * (1.0 - smoothstep(0.0, 0.012, ph)) * step(0.6, fract(vSeed * 3.3 + floor(cyc) * 0.618)) * uFlash * 0.6;
          col = mix(col, uFogCol, smoothstep(uFogNear, uFogFar, length(vWP - uCamPos)) * 0.85);
          gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    this.rainMesh = new THREE.Mesh(g, this.rainMat);
    this.rainMesh.frustumCulled = false; this.rainMesh.renderOrder = 9;
    this.scene.add(this.rainMesh);
  }

  // ---------- dust devils ----------
  _buildDevils() {
    const N = 20;
    const g = new THREE.CylinderGeometry(1, 0.12, 1, 16, 8, true).translate(0, 0.5, 0);
    this.devLife = new Float32Array(N * 2);
    this.devAttr = new THREE.InstancedBufferAttribute(this.devLife, 2).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute("aDev", this.devAttr);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: this.cU.uTime, uDustCol: this.cU.uDustCol, uAmbSky: this.cU.uAmbSky, uSunCol: this.cU.uSunCol, uSunDir: this.cU.uSunDir },
      vertexShader: /* glsl */`
        attribute vec2 aDev; uniform float uTime; varying vec2 vUv; varying float vA; varying vec3 vN;
        void main(){
          vec3 p = position; float y = position.y;
          float tw = y * 2.5 + uTime * (3.0 + aDev.x * 2.0);
          float c = cos(tw), s = sin(tw); p.xz = mat2(c, s, -s, c) * p.xz;
          p.x += sin(y * 3.0 + uTime * 1.7 + aDev.x * 9.0) * 0.35 * y; p.z += cos(y * 2.3 + uTime * 1.3 + aDev.x * 5.0) * 0.3 * y;
          vUv = uv; vA = aDev.y; vN = normal;
          gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: /* glsl */`
        uniform float uTime; uniform vec3 uDustCol, uAmbSky, uSunCol; varying vec2 vUv; varying float vA; varying vec3 vN;
        void main(){
          float bands = 0.5 + 0.5 * sin(vUv.x * 6.2831 * 3.0 + vUv.y * 9.0 - uTime * 7.0);
          float a = (0.5 + 0.4 * bands) * smoothstep(0.0, 0.06, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y)) * vA * 0.85;
          if (a < 0.004) discard;
          vec3 col = uDustCol * vec3(0.78, 0.6, 0.48) * (uAmbSky * 0.55 + uSunCol * (0.3 + 0.3 * bands)) * 0.3183 * mix(0.75, 1.1, vUv.y);
          gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    this.devilMesh = new THREE.InstancedMesh(g, mat, N);
    this.devilMesh.frustumCulled = false; this.devilMesh.count = 0; this.devilMesh.visible = false;
    this.scene.add(this.devilMesh);
    this.devils = Array.from({ length: N }, (_, i) => ({ alive: false, x: 0, z: 0, age: 0, life: 1, seed: i * 0.137 % 1 }));
    this._rnd = mulberry(4242); this._m4 = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._v = new THREE.Vector3(); this._s = new THREE.Vector3();
  }

  // ---------- falling snow (close zoom over the Alps in winter) ----------
  _buildSnow() {
    const N = 5000, rnd = mulberry(99), p = new Float32Array(N * 3), sd = new Float32Array(N);
    for (let i = 0; i < N; i++) { p[i * 3] = rnd(); p[i * 3 + 1] = rnd(); p[i * 3 + 2] = rnd(); sd[i] = rnd(); }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("aSeed", new THREE.BufferAttribute(sd, 1));
    this.snowU = { uBoxMin: { value: new THREE.Vector3() }, uBox: { value: new THREE.Vector3(100, 40, 100) }, uMove: { value: new THREE.Vector3() }, uTime: this.cU.uTime,
      uFlake: { value: 1 }, uProj: { value: 1400 }, uAlpha: { value: 0 }, uLight: { value: new THREE.Color(1, 1, 1) } };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.snowU,
      vertexShader: /* glsl */`
        attribute float aSeed; uniform vec3 uBoxMin, uBox, uMove; uniform float uTime, uFlake, uProj; varying float vS;
        void main(){
          vec3 p = position * uBox + uMove * (0.7 + 0.6 * aSeed);
          p.x += sin(uTime * (0.8 + aSeed) + aSeed * 30.0) * uBox.x * 0.006;
          p = uBoxMin + mod(p - uBoxMin, uBox);
          vec4 mv = viewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(uFlake * (0.6 + 0.8 * aSeed) * uProj / max(-mv.z, 1.0), 1.0, 10.0);
          vS = aSeed;
        }`,
      fragmentShader: /* glsl */`
        uniform float uAlpha; uniform vec3 uLight; varying float vS;
        void main(){ float r = length(gl_PointCoord - 0.5); float a = (1.0 - smoothstep(0.2, 0.5, r)) * uAlpha * (0.6 + 0.4 * vS); if (a < 0.01) discard;
          gl_FragColor = vec4(uLight, a);
          #include <colorspace_fragment>
        }`,
      transparent: true, depthWrite: false,
    });
    this.snow = new THREE.Points(g, mat); this.snow.frustumCulled = false; this.snow.visible = false; this.snow.renderOrder = 11;
    this.scene.add(this.snow);
    this.snowMove = new THREE.Vector3();
  }

  // ---------- birds ----------
  _buildBirds() {
    // a swept-wing V: body plus two wings; wing tips flap in the vertex shader
    const P = [0, 0, 0.4, -0.12, 0, -0.1, 0.12, 0, -0.1,   0, 0, 0.25, -1, 0.0, -0.45, -0.1, 0, -0.15,   0, 0, 0.25, 0.1, 0, -0.15, 1, 0.0, -0.45,   0, 0, -0.1, -0.16, 0, -0.42, 0.16, 0, -0.42];
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    const N = 160;
    this.flap = new Float32Array(N * 2);
    this.flapAttr = new THREE.InstancedBufferAttribute(this.flap, 2).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute("aFlap", this.flapAttr);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: this.cU.uTime, uCol: { value: new THREE.Color(0.1, 0.09, 0.08) }, uFogCol: this.cU.uFogCol, uFogNear: this.cU.uFogNear, uFogFar: this.cU.uFogFar, uCamPos: this.cU.uCamPos },
      vertexShader: /* glsl */`
        attribute vec2 aFlap; uniform float uTime; varying vec3 vWP;
        void main(){
          vec3 p = position;
          p.y += sin(uTime * (7.0 + aFlap.x * 3.0) + aFlap.x * 40.0) * 0.38 * abs(p.x) * aFlap.y;
          vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.0); vWP = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uCol, uFogCol, uCamPos; uniform float uFogNear, uFogFar; varying vec3 vWP;
        void main(){ vec3 c = mix(uCol, uFogCol, smoothstep(uFogNear, uFogFar, length(vWP - uCamPos)));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,
      side: THREE.DoubleSide,
    });
    this.birdMesh = new THREE.InstancedMesh(g, mat, N);
    this.birdMesh.frustumCulled = false; this.birdMesh.count = 0; this.birdMesh.visible = false;
    this.scene.add(this.birdMesh);
    this.birdAnchor = null;
  }

  apply(S) { this._climT = -1; this._clusterT = -1; }

  // ---------- per frame ----------
  update(dt, time, S, env, camera, target, dist) {
    const t0 = performance.now();
    const W = S.weather || {}, on = W.enabled !== false;
    this.sky.frame(camera, time);
    const U = this.uniforms;
    U.uWOn.value = on ? 1 : 0;
    const vis = (m, v) => (m.visible = v);
    if (!on) { [this.cloudMesh, this.rainMesh, this.devilMesh, this.snow, this.birdMesh].forEach((m) => vis(m, false)); U.uWShadow.value = 0; U.uWDust.value = 0; U.uWMist.value = 0; return; }
    this.time += dt;
    const sky = this.sky, se = sky.env || {};
    // wind: a bearing the wind comes FROM (270 = westerly, pushing clouds east). Drift is stylised: it scales
    // with the zoom so motion reads the same on screen at every distance.
    const br = THREE.MathUtils.degToRad((W.windFromDeg ?? 260) + 180);
    const wx = Math.sin(br), wz = -Math.cos(br);
    const zm = THREE.MathUtils.clamp(dist / 1500, 0.25, 3.5);
    const spd = (W.windSpeed ?? 1) * 5 * zm;
    this.off.x = (this.off.x + wx * spd * dt) % this.dom.w; this.off.y = (this.off.y + wz * spd * dt) % this.dom.h;
    if (this.off.x < 0) this.off.x += this.dom.w; if (this.off.y < 0) this.off.y += this.dom.h;
    this.cU.uWind.value.set(wx, wz);
    // climate
    // (rebuilt in eight slices over eight frames, so there is no spike; the whole texture on the first frame and on changes)
    const c0 = performance.now();
    if (this._climT < 0) { this._climT = this.time; this._climate(S); this._climRow = CH; }
    else if (this._climRow < CH) { const r1 = Math.min(CH, this._climRow + CH / 8); this._climate(S, this._climRow, r1); this._climRow = r1; }
    else if (this.time - this._climT > 0.3) { this._climT = this.time; this._climRow = 0; }
    this.msClim = performance.now() - c0;
    const ssn = this.season;
    // light for clouds
    const ld = this._v.copy(sky.sun.position).sub(sky.sun.target.position).normalize();
    const cu = this.cU;
    cu.uSunDir.value.copy(ld); cu.uSunCol.value.copy(sky.sun.color).multiplyScalar(sky.sun.intensity);
    cu.uAmbSky.value.copy(sky.hemi.color).multiplyScalar(sky.hemi.intensity); cu.uAmbGround.value.copy(sky.hemi.groundColor).multiplyScalar(sky.hemi.intensity);
    cu.uFogCol.value.copy(this.scene.fog.color); cu.uFogNear.value = this.scene.fog.near; cu.uFogFar.value = this.scene.fog.far;
    cu.uCamPos.value.copy(camera.position); cu.uTime.value = this.time;
    // level of detail: finer cluster lattices grow in as you zoom in, so cloud size follows the zoom smoothly
    // (and still matches the shadow field); coarse clusters grow a little when zoomed right out so they read
    const w1 = 1 - smooth(1500, 2600, dist), w2 = 1 - smooth(560, 950, dist), lr = 1 / (1 + w1 + 2 * w2);
    const zsFar = THREE.MathUtils.clamp(Math.pow(Math.max(1, dist / 1800), 0.5 * (W.cloudGrowth ?? 1)), 1, 1.75);
    const R0 = 58 * (W.cloudSize ?? 1) * zsFar;
    this.lod = { w1, w2, lr, R0, zsFar };
    cu.uSize.value = R0 * lr;
    const alt = (W.cloudHeightKm ?? 45) * Math.max(1, zsFar * 0.9);
    cu.uAlt.value = alt;
    // never block the view: clusters shrink away near the camera and part around the centre of the screen
    const close = 1 - smooth(150, 1400, dist);
    const nf = W.closeFade ?? 1;
    cu.uNear0.value = dist * 0.35 * nf; cu.uNear1.value = dist * 0.8 * nf + 1;
    const hk = W.hideBelowKm ?? 320; this._zoomFade = hk > 0 ? smooth(hk * 0.55, hk, dist) : 1;   // clouds clear away at close zoom (shadows stay)
    cu.uOpacity.value = (W.cloudOpacity ?? 1) * this._zoomFade;
    cu.uPart.value = (W.cloudParting ?? 0.7) * (0.3 + 0.7 * (1 - smooth(1500, 6000, dist)));
    cu.uPartR.value.set(0.05, 0.26 + 0.14 * close);
    cu.uFlash.value = (W.lightning ?? 1) * (0.5 + 0.5 * (1 - (env.day ?? 1)));
    const rs = this._rs || (this._rs = new THREE.Vector2());
    sky.renderer.getDrawingBufferSize(rs); this._pr = sky.renderer.getPixelRatio();
    cu.uRes.value.copy(rs); cu.uAspect.value = rs.x / Math.max(1, rs.y);
    cu.uGlow.value = se.golden || 0; cu.uGlowCol.value.copy(sky.domeU.uGlowCol.value);
    cu.uNightDim.value = smooth(0, 0.5, env.day ?? 1);
    cu.uStormSize.value = W.stormSize ?? 0.25;   // --- polish ---
    const dustCol = this._dc || (this._dc = new THREE.Color());
    dustCol.set(S.palette.desert || "#c8643a").lerp(new THREE.Color(0.85, 0.65, 0.45), 0.4);
    cu.uDustCol.value.copy(dustCol);
    // lit colour of a white surface (linear): ambient + some sun, for dust haze, mist and snow
    this._s2 = (this._s2 || new THREE.Color()).copy(cu.uSunCol.value).multiplyScalar(0.55);
    this._lit = (this._lit || new THREE.Color()).copy(cu.uAmbSky.value).multiplyScalar(0.55).add(this._s2).multiplyScalar(0.3183);
    // terrain / ocean uniforms
    U.uWCover.value = W.cloudCover ?? 1;
    U.uWShadow.value = W.clouds !== false ? (W.cloudShadows ?? 0.5) * ((env.day ?? 1) > 0.05 ? 1 : 0.35) : 0;
    const ly = Math.max(ld.y, 0.3);
    U.uWSunOff.value.set(ld.x / ly * alt * 1.1, ld.z / ly * alt * 1.1);
    U.uWCamDist.value = dist;
    U.uWDust.value = W.dust ?? 0;
    U.uWDustCol.value.copy(dustCol).multiply(this._lit);
    U.uWMist.value = (W.valleyMist ?? 0) * ssn.morn * (0.6 + 0.4 * ssn.winter);
    U.uWMistCol.value.setRGB(0.95, 0.96, 0.98).multiply(this._lit).multiplyScalar(1.15);
    // --- polish ---
    U.uWTime.value = this.time; U.uWHaze.value = W.heatHaze ?? 1; U.uWRain.value = W.rainShafts ?? 1;
    U.uWHazeCol.value.setRGB(1.0, 0.88, 0.7).multiply(this._lit).multiplyScalar(1.2);
    U.uWSnowY.value = (S.terrain.landLift ?? 0.35) + (S.terrain.elevationExaggeration ?? 20) * 1.0;
    // cyclone (wet season, offshore QLD / WA)
    this._cyclone(S, ssn);
    // clusters
    const moved = !this._lastT || this._lastT.distanceTo(target) > dist * 0.04 || Math.abs(this._lastD - dist) > dist * 0.04;
    if (W.clouds !== false && ((moved && this.time - this._clusterT > 0.033) || this.time - this._clusterT > 0.1 || this._clusterT < 0)) {
      this._clusterT = this.time; (this._lastT = this._lastT || new THREE.Vector3()).copy(target); this._lastD = dist;
      const c0 = performance.now(); this._clusters(S, camera, target, dist, alt); this.msClust = performance.now() - c0;
    } else if (this.nCyc) this._writeCyclone();
    this.cloudGeo.instanceCount = this._nInst || 0;
    vis(this.cloudMesh, W.clouds !== false && (this._nInst || 0) > 0 && this._zoomFade > 0.01);
    this.rainMat.uniforms.uRain.value = W.rainShafts ?? 1;
    vis(this.rainMesh, W.clouds !== false && (W.rainShafts ?? 1) > 0 && this.rainGeo.instanceCount > 0);
    this._devils(S, dt, target, dist, env, ssn);
    this._snow(S, dt, target, dist, camera);
    this._birds(S, dt, target, dist);
    this.ms = this.ms * 0.9 + (performance.now() - t0) * 0.1;
  }
  setPixelRatio(pr) { this._pr = pr; }

  _cyclone(S, ssn) {
    const W = S.weather, U = this.uniforms;
    const active = W.cyclone && ssn.wet > 0.35 && this.patCyclone !== false;   // --- polish --- the hub can hide it
    if (!active) { U.uWCyc.value.w = 0; this.cyc = null; return; }
    const period = 160 / Math.max(0.2, W.windSpeed ?? 1);
    const k = Math.floor(this.time / period + 0.3), p = (this.time / period + 0.3) % 1;
    const tr = k % 2 === 0 ? [[156.5, -12.8], [151.2, -19.6]] : [[121.5, -12.5], [115.2, -18.2]];
    const lon = tr[0][0] + (tr[1][0] - tr[0][0]) * p, lat = tr[0][1] + (tr[1][1] - tr[0][1]) * p;
    const [x, z] = toXZ(lon, lat);
    const str = smooth(0, 0.12, p) * (1 - smooth(0.86, 1, p)) * smooth(0.35, 0.7, ssn.wet);
    const R = 430 * (W.cycloneSize ?? 1);
    U.uWCyc.value.set(x, z, R, str);
    U.uWCycRot.value = -this.time * 0.35;   // southern hemisphere: clockwise from above
    this.cyc = { x, z, R, str, rot: U.uWCycRot.value };
  }
  // cyclone puffs along the spiral arms (world space, rewritten every frame since they turn)
  _writeCyclone() {
    const c = this.cyc, A = this.iAarr, B = this.iBarr;
    let n = 0;
    if (!c || c.str <= 0.02) { this.nCyc = 0; return 0; }
    const put = (r, a, D, st) => {
      if (n >= 140) return;
      A[n * 4] = c.x + Math.cos(a) * r * c.R; A[n * 4 + 1] = c.z + Math.sin(a) * r * c.R; A[n * 4 + 2] = (n * 0.618) % 1; A[n * 4 + 3] = D * c.str;
      B[n * 4] = st; B[n * 4 + 1] = 0; B[n * 4 + 2] = 0.55; B[n * 4 + 3] = 1; this.iCarr[n] = ic; n++;   // B.z: the storm it belongs to (polish)
    };
    const ic = (52 * this.lod.zsFar) / Math.max(1, this.cU.uSize.value);
    for (let m = 0; m < 2; m++) for (let s = 0; s < 30; s++) {
      const r = 0.16 + 0.86 * Math.pow(s / 29, 1.15);
      const a = (c.rot - 4.5 * Math.log(r) + TAU * m) / 2;
      put(r, a, 0.95 * (1 - smooth(0.6, 1.02, r)) + 0.15, 0.3 * (1 - r));
    }
    for (let s = 0; s < 14; s++) put(0.13 + 0.06 * ((s * 0.37) % 1), (s / 14) * TAU + c.rot * 0.5, 1, 0.75);
    this.nCyc = n;
    this.iA.addUpdateRange(0, n * 4); this.iB.addUpdateRange(0, n * 4); this.iC.addUpdateRange(0, n);
    this.iA.needsUpdate = true; this.iB.needsUpdate = true; this.iC.needsUpdate = true;
    return n;
  }
  _clusters(S, camera, target, dist, alt) {
    const W = S.weather, A = this.iAarr, B = this.iBarr, IC = this.iCarr, dom = this.dom, tile = this.tile, L = this.lod;
    camera.updateMatrixWorld();
    this._pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this._pm);
    const planes = this.frustum.planes;
    const cover = W.cloudCover ?? 1, Rmax = L.R0 * 1.8 + alt * 0.5;
    const offx = this.off.x, offz = this.off.y;
    // ground footprint of the view (screen corners onto y = 0, capped), as a box of lattice cells
    const v = this._v2 || (this._v2 = new THREE.Vector3()), cp = camera.position;
    let bx0 = 1e9, bx1 = -1e9, bz0 = 1e9, bz1 = -1e9;
    for (const [ux, uy] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 1], [0, -1]]) {
      v.set(ux, uy, 0.5).unproject(camera).sub(cp).normalize();
      let t = v.y < -1e-3 ? -cp.y / v.y : dist * 6; t = Math.min(t, dist * 6);
      const x = cp.x + v.x * t, z = cp.z + v.z * t;
      bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); bz0 = Math.min(bz0, z); bz1 = Math.max(bz1, z);
    }
    const mg = Rmax * 1.5 + alt;
    bx0 = Math.max(dom.x0, bx0 - mg); bx1 = Math.min(dom.x0 + dom.w - 1e-3, bx1 + mg); bz0 = Math.max(dom.z0, bz0 - mg); bz1 = Math.min(dom.z0 + dom.h - 1e-3, bz1 + mg);
    const NX = this.NX, NZ = this.NZ, sx = this.sx, sz = this.sz;
    const step = L.w2 > 0.01 ? 1 : L.w1 > 0.01 ? 2 : 4;
    const ofsI = Math.floor(offx / sx), ofsJ = Math.floor(offz / sz);
    const I0 = Math.floor((bx0 - dom.x0) / sx) - 2, I1 = Math.min(I0 + NX - 1, Math.ceil((bx1 - dom.x0) / sx) + 2);
    const J0 = Math.floor((bz0 - dom.z0) / sz) - 2, J1 = Math.min(J0 + NZ - 1, Math.ceil((bz1 - dom.z0) / sz) + 2);
    let n = this._writeCyclone(), nr = 0;
    const R = this.rAarr, RB = this.rBarr;
    if (this.cyc && this.cyc.str > 0.02) for (let q = 0; q < n && nr < MAXR; q++) if (B[q * 4] > 0.5 || q % 4 === 0) {   // rain under the cyclone
      R[nr * 4] = A[q * 4]; R[nr * 4 + 1] = A[q * 4 + 1]; R[nr * 4 + 2] = A[q * 4 + 2]; R[nr * 4 + 3] = A[q * 4 + 3];
      RB[nr * 4] = Math.max(0.5, B[q * 4]); RB[nr * 4 + 1] = IC[q]; RB[nr * 4 + 2] = 0; RB[nr * 4 + 3] = 1; nr++;
    }
    const storms = W.storms ?? 1, wl = [1, L.w1, L.w2];
    for (let J = J0; J <= J1 && n < MAXC; J++) {
      const j = (((J - ofsJ) % NZ) + NZ) % NZ;
      if (j % step) continue;
      for (let I = I0; I <= I1 && n < MAXC; I++) {
        const i = (((I - ofsI) % NX) + NX) % NX;
        if (i % step) continue;
        const lev = i % 4 === 0 && j % 4 === 0 ? 0 : i % 2 === 0 && j % 2 === 0 ? 1 : 2;
        const wgt = wl[lev];
        if (wgt < 0.02) continue;
        const lk = j * NX + i, ax = this.latAX[lk], az = this.latAZ[lk];
        let x = ax - dom.x0 + offx; x = dom.x0 + (x - Math.floor(x / dom.w) * dom.w);
        let z = az - dom.z0 + offz; z = dom.z0 + (z - Math.floor(z / dom.h) * dom.h);
        let inside = true;
        for (let p = 0; p < 6; p++) { const pl = planes[p]; if (pl.normal.x * x + pl.normal.y * alt + pl.normal.z * z + pl.constant < -Rmax * 1.6) { inside = false; break; } }
        if (!inside) continue;
        const c = Math.min(1, this._sC(x, z, 0) * cover);
        if (c < 0.015) continue;
        const st = this._sC(x, z, 1), tc = 1 - c;
        const D = smooth(tc, tc + 0.15, this._sN(this.nR, (ax - dom.x0) / tile.x, (az - dom.z0) / tile.y)) * (1 + 0.35 * st);
        if (D < 0.1) continue;
        const seed = this.latSeed[lk];
        const sto = st * smooth(0.55, 1.0, D) * this.latStorm[lk];
        A[n * 4] = ax; A[n * 4 + 1] = az; A[n * 4 + 2] = seed; A[n * 4 + 3] = Math.min(1, D);
        B[n * 4] = sto; B[n * 4 + 1] = 0; B[n * 4 + 2] = Math.min(1, st); B[n * 4 + 3] = 0; IC[n] = wgt;   // B.z: how stormy the sky is here, whatever this one cluster's tower does (polish)
        n++;
        if (sto > 0.3 && seed < 0.7 && nr < MAXR && storms > 0) {
          R[nr * 4] = ax; R[nr * 4 + 1] = az; R[nr * 4 + 2] = seed; R[nr * 4 + 3] = Math.min(1, D);
          RB[nr * 4] = sto; RB[nr * 4 + 1] = wgt; RB[nr * 4 + 2] = 0; RB[nr * 4 + 3] = 0; nr++;
        }
      }
    }
    // bushfire smoke plumes (optional, summer)
    if (W.bushfireSmoke && this.season.winter < 0.5) {
      const sites = [[150.3, -33.65], [148.4, -37.55], [138.75, -35.05], [116.1, -34.35], [146.4, -41.7], [152.3, -28.5]];
      const wd = this.cU.uWind.value, Ls = Math.max(12, dist * 0.02), ic = Ls * 1.2 / Math.max(1, this.cU.uSize.value);
      for (let si = 0; si < Math.min(sites.length, W.smokePlumes ?? 4) && n < MAXC - 8; si++) {
        const [sx2, sz2] = toXZ(sites[si][0], sites[si][1]);
        for (let k = 0; k < 7; k++) {
          A[n * 4] = sx2 + wd.x * k * Ls * 1.6 + Math.sin(k * 1.7 + si) * Ls * 0.3; A[n * 4 + 1] = sz2 + wd.y * k * Ls * 1.6 + Math.cos(k * 1.3 + si) * Ls * 0.3;
          A[n * 4 + 2] = (si * 0.31 + k * 0.17) % 1; A[n * 4 + 3] = 0.25 + 0.35 * (1 - k / 7);
          B[n * 4] = 0; B[n * 4 + 1] = 1 - k / 6; B[n * 4 + 2] = 0; B[n * 4 + 3] = 2; IC[n] = ic * (0.6 + 0.6 * k / 7); n++;
        }
      }
    }
    this._nInst = n;
    for (const at of [this.iA, this.iB]) { at.clearUpdateRanges(); at.addUpdateRange(0, n * 4); at.needsUpdate = true; }
    this.iC.clearUpdateRanges(); this.iC.addUpdateRange(0, n); this.iC.needsUpdate = true;
    this.rainGeo.instanceCount = nr;
    for (const at of [this.rA, this.rB]) { at.clearUpdateRanges(); at.addUpdateRange(0, nr * 4); at.needsUpdate = true; }
  }

  _isDesert(x, z) {
    const k = this.terrain.indexAt(x, z);
    if (k < 0 || this.terrain.G.mask[k] < 200) return false;
    return this.terrain.G.rain[k] < 45;
  }
  _devils(S, dt, target, dist, env, ssn) {
    const W = S.weather, max = Math.min(this.devils.length, Math.round(W.dustDevils ?? 0));
    const act = max > 0 && dist < 1400 && (env.day ?? 1) > 0.5 ? (1 - smooth(900, 1400, dist)) * (0.35 + 0.65 * (1 - ssn.winter)) : 0;
    if (act <= 0) { this.devilMesh.visible = false; for (const d of this.devils) d.alive = false; return; }
    const H = Math.max(3.0, dist * 0.075), m4 = this._m4, q = this._q.identity(), p = this._v, s = this._s, rnd = this._rnd;
    const wd = this.cU.uWind.value;
    let n = 0;
    for (let i = 0; i < max; i++) {
      const d = this.devils[i];
      if (!d.alive) {
        if (rnd() < dt * 2.5) {
          const a = rnd() * TAU, r = Math.sqrt(rnd()) * dist * 0.45;
          const x = target.x + Math.cos(a) * r, z = target.z + Math.sin(a) * r;
          if (this._isDesert(x, z)) Object.assign(d, { alive: true, x, z, life: 9 + rnd() * 12, age: rnd() * 6, h: 0.7 + rnd() * 0.6, vx: (rnd() - 0.5), vz: (rnd() - 0.5) });
        }
        if (!d.alive) continue;
      }
      d.age += dt; if (d.age > d.life || Math.hypot(d.x - target.x, d.z - target.z) > dist * 1.5) { d.alive = false; continue; }
      d.x += (wd.x * 0.6 + d.vx) * H * 0.08 * dt; d.z += (wd.y * 0.6 + d.vz) * H * 0.08 * dt;
      const a = Math.sin(Math.PI * d.age / d.life) * act, h = H * d.h;
      p.set(d.x, Math.max(0, this.terrain.heightAt(d.x, d.z)) - 0.1, d.z); s.set(h * 0.3, h, h * 0.3);
      m4.compose(p, q, s); this.devilMesh.setMatrixAt(n, m4);
      this.devLife[n * 2] = d.seed; this.devLife[n * 2 + 1] = Math.min(1, a * 1.4);
      n++;
    }
    this.devilMesh.count = n; this.devilMesh.visible = n > 0;
    this.devilMesh.instanceMatrix.needsUpdate = true; this.devAttr.needsUpdate = true;
  }
  _snow(S, dt, target, dist, camera) {
    const W = S.weather, m = S.lighting.month;
    const winter = smooth(5.2, 6.2, m) * (1 - smooth(9.3, 10.3, m));
    let act = 0;
    if ((W.snowfall ?? 0) > 0 && winter > 0 && dist < 700) {
      // highest ground near the target (Alps, Tasmanian highlands)
      const G = this.terrain.G; let hi = 0;
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const k = this.terrain.indexAt(target.x + dx * dist * 0.3, target.z + dz * dist * 0.3); if (k >= 0) hi = Math.max(hi, G.elev[k]); }
      act = winter * smooth(950, 1400, hi) * (1 - smooth(380, 700, dist)) * W.snowfall;
    }
    if ((W.snowfall ?? 0) > 0 && this.pT && dist < 700) {   // --- polish --- a snow event from the hub's patterns, wherever it is
      const ps = this.patAt(target.x, target.z, "snow");
      if (ps > 0.05) { const k = this.terrain.indexAt(target.x, target.z), e = k >= 0 ? this.terrain.G.elev[k] : 0; act = Math.max(act * (0.5 + 0.5 * Math.min(1, ps * 1.3)), ps * smooth(700, 1200, e) * (1 - smooth(380, 700, dist)) * W.snowfall); }
    }
    this.snow.visible = act > 0.01;
    if (!this.snow.visible) return;
    const u = this.snowU, box = dist * 1.3, hgt = dist * 0.45;
    u.uBox.value.set(box, hgt, box);
    const gy = Math.max(0, this.terrain.heightAt(target.x, target.z));
    u.uBoxMin.value.set(target.x - box / 2, gy - hgt * 0.15, target.z - box / 2);
    const wd = this.cU.uWind.value, sp = (S.weather.windSpeed ?? 1);
    this.snowMove.x += wd.x * sp * dist * 0.012 * dt; this.snowMove.z += wd.y * sp * dist * 0.012 * dt; this.snowMove.y -= hgt * 0.06 * dt;
    u.uMove.value.copy(this.snowMove);
    u.uAlpha.value = Math.min(1, act) * 0.85; u.uFlake.value = dist * 0.005; u.uProj.value = this._rs.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
    u.uLight.value.copy(this.cU.uAmbSky.value).multiplyScalar(0.45).add(this._s2).multiplyScalar(0.3183 * 1.6);
  }
  _birds(S, dt, target, dist) {
    const W = S.weather, amt = W.birds ?? 0;
    const act = amt > 0 ? 1 - smooth(650, 1100, dist) : 0;
    if (act <= 0) { this.birdMesh.visible = false; this.birdAnchor = null; return; }
    if (!this.birdAnchor) this.birdAnchor = target.clone();
    this.birdAnchor.lerp(target, Math.min(1, dt * 0.25));
    if (this.birdAnchor.distanceTo(target) > dist * 2) this.birdAnchor.copy(target);
    const A = this.birdAnchor, t = this.time, size = Math.max(0.5, dist * 0.009) * act;
    const m4 = this._m4, q = this._q, p = this._v, s = this._s, up = new THREE.Vector3(0, 1, 0);
    let n = 0;
    const put = (x, z, yawA, sc, ph, amp, yOff) => {
      if (n >= 160) return;
      const gy = Math.max(0, this.terrain.heightAt(x, z));
      p.set(x, gy + dist * 0.05 + 1.5 + yOff, z); q.setFromAxisAngle(up, yawA); s.set(sc, sc, sc);
      m4.compose(p, q, s); this.birdMesh.setMatrixAt(n, m4); this.flap[n * 2] = ph; this.flap[n * 2 + 1] = amp; n++;
    };
    const flocks = Math.round(3 * amt);
    for (let f = 0; f < flocks; f++) {
      const hd = f * 2.1 + 0.6 + Math.sin(t * 0.05 + f) * 0.3, dx = Math.sin(hd), dz = Math.cos(hd);
      const L = dist * 1.6, sp = dist * 0.03 * (0.8 + 0.2 * f), along = ((t * sp + f * L * 0.37) % L) - L / 2;
      const lat = (f - 1) * dist * 0.22;
      const cx = A.x + dx * along - dz * lat, cz = A.z + dz * along + dx * lat;
      const fade = 1 - smooth(L * 0.38, L * 0.5, Math.abs(along));
      const yaw = Math.atan2(dx, dz), sc = size * fade;
      if (sc <= 0.01) continue;
      const nb = 9 + f * 2;
      if (f % 2 === 0) {        // V formation
        for (let b = 0; b < nb; b++) { const row = Math.ceil(b / 2), side = b % 2 ? 1 : -1; put(cx - dx * row * size * 1.4 + dz * side * row * size * 1.2, cz - dz * row * size * 1.4 - dx * side * row * size * 1.2, yaw, sc, b * 0.13, 0.6, 0); }
      } else {                  // loose murmuration
        for (let b = 0; b < nb * 2; b++) {
          const ph = b * 2.399, r = size * (2 + 4 * ((b * 0.618) % 1));
          const ox = Math.cos(ph + t * 0.6) * r + Math.sin(t * 0.9 + b) * size, oz = Math.sin(ph + t * 0.5) * r * 0.6;
          put(cx + dz * ox + dx * oz, cz - dx * ox + dz * oz, yaw + Math.sin(t + b) * 0.3, sc * 0.8, b * 0.21, 1, Math.sin(t * 0.7 + b) * size);
        }
      }
    }
    // a wedge-tailed eagle circling over the outback
    const ka = this.terrain.indexAt(A.x, A.z);
    if (W.eagle !== false && ka >= 0 && (this._isDesert(A.x, A.z) || this.terrain.G.rain[ka] < 90)) {
      const r = dist * 0.06, a = t * 0.3, ex = A.x + dist * 0.12 + Math.cos(a) * r, ez = A.z - dist * 0.08 + Math.sin(a) * r;
      put(ex, ez, -a, size * 2.2, 0.5, 0.08, dist * 0.02);
    }
    this.birdMesh.count = n; this.birdMesh.visible = n > 0;
    this.birdMesh.instanceMatrix.needsUpdate = true; this.flapAttr.needsUpdate = true;
  }
}
