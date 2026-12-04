import * as THREE from "three";
import { toXZ, fbm, hash2, smooth, pointInRing } from "./geo.js";
// --- polish ---
import { DetailTextures, DETAIL_GLSL_DECL, DETAIL_GLSL } from "./detail.js";
import { agRegion } from "./season.js";
// --- end polish ---

// OzBot perf: a tiling random texture for the terrain shader's value noise (see tn() below).
function noiseTexture() {
  const N = 256, d = new Uint8Array(N * N * 4); let s = 12345;
  for (let i = 0; i < N * N; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; const v = (s >> 8) & 255; d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

// Biome channel order
export const B = { desert: 0, scrub: 1, farm: 2, bush: 3, tropical: 4, alpine: 5, coast: 6, urban: 7 };
const NB = 8;

const URBAN_R = { metropolis: 34, capital: 20, city: 9, town: 4, village: 2 };

function b64bytes(b) { const bin = atob(b), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return u8; }
// the baked ABS region set for a regionSource value, or null for the generated territories
export function absRegions(src) {
  if (typeof window === "undefined") return null;
  if (src === "sa3") return window.OZ_REGIONS_SA3 || window.OZ_REGIONS || null;
  if (src === "abs") return window.OZ_REGIONS || null;
  return null;
}
export function regionIdArray(RG) {
  const u8 = b64bytes(RG.region);
  return RG.idBytes === 2 ? new Uint16Array(u8.buffer) : u8;
}
// Mitchell grass downs: soft ellipses [lon, lat, rLon, rLat]
const DOWNS = [[136.0, -18.9, 2.6, 1.7], [134.4, -17.6, 1.0, 0.8], [143.0, -21.6, 2.2, 2.2], [141.6, -19.9, 1.3, 1.0], [144.6, -23.9, 1.2, 1.0]];
function downsAt(lon, lat, n) {
  let w = 0;
  for (const [x, y, rx, ry] of DOWNS) { const d = Math.hypot((lon - x) / rx, (lat - y) / ry) + n * 0.25; w = Math.max(w, 1 - smooth(0.7, 1.05, d)); }
  return w;
}

export class Terrain {
  constructor(G) {
    this.G = G;
    const { nx, ny } = G;
    this.N = nx * ny;
    this.lon = new Float32Array(this.N);
    this.lat = new Float32Array(this.N);
    this.X = new Float32Array(this.N);
    this.Z = new Float32Array(this.N);
    this.Y = new Float32Array(this.N);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i;
      const lon = G.lon0 + i * G.step, lat = G.lat0 - j * G.step;
      this.lon[k] = lon; this.lat[k] = lat;
      const [x, z] = toXZ(lon, lat);
      this.X[k] = x; this.Z[k] = z;
    }
    const [x0, z0] = toXZ(G.lon0, G.lat0), [x1, z1] = toXZ(G.lon1, G.lat1);
    this.x0 = x0; this.z0 = z0; this.dx = (x1 - x0) / (nx - 1); this.dz = (z1 - z0) / (ny - 1);
    this.bounds = { x0, z0, x1, z1 };
    this.weights = new Float32Array(this.N * NB);
    this.lakeType = new Uint8Array(this.N);   // 0 none, 1 salt, 2 fresh
    this.noise = new Float32Array(this.N);
    this.noise2 = new Float32Array(this.N);
    for (let k = 0; k < this.N; k++) {
      this.noise[k] = fbm(this.lon[k] * 0.9, this.lat[k] * 0.9, 4);
      this.noise2[k] = fbm(this.lon[k] * 7.3 + 50, this.lat[k] * 7.3, 2);
    }
    this._lakes();
    this._borderDistance();
    this._buildGeometry();
  }

  _lakes() {
    const G = this.G, { nx } = G;
    for (const L of G.lakes || []) {
      const ring = L.ring; let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
      for (const [x, y] of ring) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); }
      const i0 = Math.max(0, Math.floor((a - G.lon0) / G.step)), i1 = Math.min(nx - 1, Math.ceil((b - G.lon0) / G.step));
      const j0 = Math.max(0, Math.floor((G.lat0 - d) / G.step)), j1 = Math.min(G.ny - 1, Math.ceil((G.lat0 - c) / G.step));
      let salt = false;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const k = j * nx + i;
        if (pointInRing(this.lon[k], this.lat[k], ring)) { this.lakeType[k] = 9; if (G.rain[k] < 70) salt = true; }
      }
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const k = j * nx + i; if (this.lakeType[k] === 9) this.lakeType[k] = salt ? 1 : 2;
      }
    }
  }

  _borderDistance(ids = null) {
    // chamfer distance (km) from each land vertex to the nearest internal border between different ids (states by default)
    const G = this.G, { nx, ny } = G, N = this.N;
    const d = new Float32Array(N).fill(1e6);
    const st = ids || G.state, m = G.mask;
    for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const k = j * nx + i; if (m[k] < 128) continue;
      const s = st[k];
      if ((m[k + 1] >= 128 && st[k + 1] !== s) || (m[k - 1] >= 128 && st[k - 1] !== s) ||
          (m[k + nx] >= 128 && st[k + nx] !== s) || (m[k - nx] >= 128 && st[k - nx] !== s)) d[k] = 0;
    }
    const a = Math.abs(this.dx), b = Math.abs(this.dz), c = Math.hypot(a, b);
    for (let j = 1; j < ny; j++) for (let i = 1; i < nx - 1; i++) {
      const k = j * nx + i;
      d[k] = Math.min(d[k], d[k - 1] + a, d[k - nx] + b, d[k - nx - 1] + c, d[k - nx + 1] + c);
    }
    for (let j = ny - 2; j >= 0; j--) for (let i = nx - 2; i > 0; i--) {
      const k = j * nx + i;
      d[k] = Math.min(d[k], d[k + 1] + a, d[k + nx] + b, d[k + nx + 1] + c, d[k + nx - 1] + c);
    }
    if (ids) return d;
    this.borderKm = d;
  }

  // Province-style regions (Vassalia look): each state is split into territories around its towns,
  // with filler seeds in the empty outback, borders wobbled by noise. Purely visual.
  _regions(S) {
    const G = this.G, T = S.terrain, key = [T.regions, T.regionSpacingKm, T.regionSource].join();
    if (this._regKey === key) return;
    this._regKey = key;
    if (!T.regions) { this.regionKm = new Float32Array(this.N).fill(1e6); return; }
    // real ABS territories (baked by tools/build_regions.py): signed distance to the nearest internal edge, in 0.1 km.
    // "sa3" = ABS SA3 (~170 territories), "abs" = ABS SA4 (50 territories); capitals merged in both.
    const RG = absRegions(T.regionSource);
    if (RG) {
      this._absCache = this._absCache || {};
      if (!this._absCache[T.regionSource]) {
        const km = new Float32Array(this.N), f16 = new Int16Array(b64bytes(RG.field).buffer);
        for (let k = 0; k < this.N; k++) km[k] = f16[k] / 10;
        this._absCache[T.regionSource] = { km, rid: regionIdArray(RG), names: RG.names };
      }
      const A = this._absCache[T.regionSource];
      this.regionKm = A.km; this.regionIds = A.rid; this.regionNames = A.names;
      this.regionCount = RG.names.length;
      return;
    }
    this.regionIds = null;
    const seeds = [];
    for (const p of G.places || []) {
      const [x, z] = toXZ(p.lon, p.lat); const k = this.indexAt(x, z);
      if (k >= 0 && G.mask[k] > 100) seeds.push({ x, z, s: G.state[k] });
    }
    // filler seeds on a jittered grid wherever no town is near
    const sp = T.regionSpacingKm, b = this.bounds;
    for (let z = b.z0; z < b.z1; z += sp) for (let x = b.x0; x < b.x1; x += sp) {
      const jx = x + (hash2(Math.round(x), Math.round(z)) - 0.5) * sp * 0.7, jz = z + (hash2(Math.round(z), Math.round(x) + 3) - 0.5) * sp * 0.7;
      const k = this.indexAt(jx, jz); if (k < 0 || G.mask[k] < 200) continue;
      if (seeds.some((q) => Math.hypot(q.x - jx, q.z - jz) < sp * 0.75)) continue;
      seeds.push({ x: jx, z: jz, s: G.state[k] });
    }
    if (!this.noiseB) {
      this.noiseB = new Float32Array(this.N); this.wob = new Float32Array(this.N * 2);
      for (let k = 0; k < this.N; k++) {
        this.noiseB[k] = fbm(this.lon[k] * 0.9 + 31, this.lat[k] * 0.9 - 7, 3);
        this.wob[k * 2] = fbm(this.lon[k] * 3.1 + 11, this.lat[k] * 3.1, 2); this.wob[k * 2 + 1] = fbm(this.lon[k] * 3.1, this.lat[k] * 3.1 + 19, 2);
      }
    }
    // analytic distance to the Voronoi edge between the two nearest same-state seeds: smooth, so grooves draw as clean curves
    const rk = new Float32Array(this.N).fill(1e6);
    for (let k = 0; k < this.N; k++) {
      if (G.mask[k] < 40) continue;
      const st = G.state[k];
      const wx = this.X[k] + this.noise[k] * sp * 0.09 + this.wob[k * 2] * 4, wz = this.Z[k] + this.noiseB[k] * sp * 0.09 + this.wob[k * 2 + 1] * 4;
      let d1 = 1e12, d2 = 1e12, i1 = -1, i2 = -1;
      for (let i = 0; i < seeds.length; i++) {
        const q = seeds[i]; if (q.s !== st) continue;
        const d = (q.x - wx) ** 2 + (q.z - wz) ** 2;
        if (d < d1) { d2 = d1; i2 = i1; d1 = d; i1 = i; } else if (d < d2) { d2 = d; i2 = i; }
      }
      if (i2 >= 0) { const a = seeds[i1], c = seeds[i2]; rk[k] = ((d2 - d1) / (2 * Math.hypot(a.x - c.x, a.z - c.z))) * (i1 < i2 ? 1 : -1); }  // signed, so the zero line interpolates exactly
    }
    this.regionCount = seeds.length;
    this.regionKm = rk;
  }

  // exact distance (km) to the state border polylines, refined only near the borders
  _stateKm() {
    if (this.stateKm) return this.stateKm;
    const segs = [];
    for (const line of this.G.borders || []) for (let i = 0; i < line.length - 1; i++) {
      const [ax, az] = toXZ(line[i][0], line[i][1]), [bx, bz] = toXZ(line[i + 1][0], line[i + 1][1]);
      segs.push([ax, az, bx, bz, Math.min(ax, bx), Math.max(ax, bx), Math.min(az, bz), Math.max(az, bz)]);
    }
    const out = new Float32Array(this.N);
    for (let k = 0; k < this.N; k++) {
      const c = this.borderKm[k];
      if (c > 45 || this.G.mask[k] < 40) { out[k] = c; continue; }
      const x = this.X[k], z = this.Z[k]; let best = 1e9;
      for (const g of segs) {
        if (x < g[4] - 50 || x > g[5] + 50 || z < g[6] - 50 || z > g[7] + 50) continue;
        const dx = g[2] - g[0], dz = g[3] - g[1], L = dx * dx + dz * dz || 1;
        const t = Math.max(0, Math.min(1, ((x - g[0]) * dx + (z - g[1]) * dz) / L));
        const d = Math.hypot(x - g[0] - dx * t, z - g[1] - dz * t); if (d < best) best = d;
      }
      out[k] = Math.min(best, c + 6);
    }
    this.stateKm = out;
    return out;
  }

  _buildGeometry() {
    const { nx, ny } = this.G;
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(this.N * 3);
    this.col = new Float32Array(this.N * 3);
    for (let k = 0; k < this.N; k++) { this.pos[k * 3] = this.X[k]; this.pos[k * 3 + 2] = this.Z[k]; }
    const idx = new Uint32Array((nx - 1) * (ny - 1) * 6);
    let p = 0;
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
      // alternate diagonals gives a less "stripey" low-poly look
      if ((i + j) & 1) { idx[p++] = a; idx[p++] = c; idx[p++] = b; idx[p++] = b; idx[p++] = c; idx[p++] = d; }
      else { idx[p++] = a; idx[p++] = c; idx[p++] = d; idx[p++] = a; idx[p++] = d; idx[p++] = b; }
    }
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(this.col, 3));
    // --- polish --- the colours being faded TO (the season cross-fade mixes color -> aColB by uSeasonMix), and the
    // detail texture weights per vertex: x forest, y alpine, z claypan / salt / drought-cracked, w Pilbara ironstone
    this.colB = new Float32Array(this.N * 3);
    geo.setAttribute("aColB", new THREE.BufferAttribute(this.colB, 3));
    this.aTex = new Uint8Array(this.N * 4);
    geo.setAttribute("aTex", new THREE.BufferAttribute(this.aTex, 4, true));
    this.detail = new DetailTextures();
    // --- end polish ---
    this.geometry = geo;
    this.aFarm = new Float32Array(this.N); this.aDesert = new Float32Array(this.N); this.aUrban = new Float32Array(this.N);
    geo.setAttribute("aUrban", new THREE.BufferAttribute(this.aUrban, 1));
    this.aGroove = new Float32Array(this.N).fill(1e4); this.aStateD = new Float32Array(this.N).fill(1e4);
    geo.setAttribute("aGroove", new THREE.BufferAttribute(this.aGroove, 1));
    geo.setAttribute("aStateD", new THREE.BufferAttribute(this.aStateD, 1));
    geo.setAttribute("aFarm", new THREE.BufferAttribute(this.aFarm, 1));
    geo.setAttribute("aDesert", new THREE.BufferAttribute(this.aDesert, 1));
    this.aRelief = this._relief();
    geo.setAttribute("aRelief", new THREE.BufferAttribute(this.aRelief, 1));
    this.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 });
    this.uniforms = { uNoiseTex: { value: noiseTexture() }, uPatch: { value: 0.5 }, uPatchKm: { value: 20 }, uDune: { value: 0.5 }, uCamDist: { value: 1000 }, uNight: { value: 0 }, uGrain: { value: 0 }, uGW: { value: 0 }, uGDark: { value: 0 }, uEarth: { value: new THREE.Color("#4a3a28") },
      uLinePx: { value: 0 }, uStatePx: { value: 0 }, uLineDark: { value: 0.3 }, uStateCol: { value: new THREE.Color("#5a4a3a") }, uStateAlpha: { value: 0.8 }, uStateHalo: { value: 0.1 },
      uRelief: { value: 0 }, uReliefFar: { value: 0 }, uRock: { value: 0 }, uMottle: { value: 0 }, uBump: { value: 0 }, uRockCol: { value: new THREE.Color("#8a5a40") }, uSunDir: { value: new THREE.Vector3(-0.6, 0.55, -0.6).normalize() } };
    // --- polish --- season cross-fade and close-zoom detail textures (see detail.js). uDetail is set every frame by main.js.
    Object.assign(this.uniforms, { uSeasonMix: { value: 1 }, uDetTex: this.detail.uniform, uDetail: { value: 0 }, uDetSeason: { value: new THREE.Vector4(0.5, 0, 0, 0) } });
    // --- water agent --- coast shading (beaches, sea cliffs, mangroves) from coast.js: shore distance (ocean data texture, A) + coast types
    Object.assign(this.uniforms, { uShoreTex: { value: null }, uCoastTex: { value: null }, uCoastOn: { value: 0 }, uCMin: { value: new THREE.Vector2() }, uCSize: { value: new THREE.Vector2(1, 1) }, uCN: { value: new THREE.Vector2(1, 1) },
      uBeachKm: { value: 0.8 }, uBeach: { value: 1 }, uCliff: { value: 1 }, uMangrove: { value: 1 }, uSandCol: { value: new THREE.Color("#efe2bc") }, uWetSandCol: { value: new THREE.Color("#c9b48a") },
      uCliffCol: { value: new THREE.Color("#9c7d5e") }, uMangroveCol: { value: new THREE.Color("#4d6a45") } });
    // --- end water agent ---
    this.material.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.uniforms);
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nattribute float aFarm; attribute float aDesert; attribute float aUrban; attribute float aGroove; attribute float aStateD; attribute float aRelief; varying float vRelief; varying vec3 vN; varying float vGroove; varying float vStateD; varying float vFarm; varying float vDesert; varying float vUrban; varying vec3 vWP;\nattribute vec3 aColB; attribute vec4 aTex; uniform float uSeasonMix; varying vec4 vTex; /* polish */")
        .replace("#include <color_vertex>", "#include <color_vertex>\nvColor.rgb = mix(vColor.rgb, aColB, uSeasonMix); vTex = aTex; /* polish: season cross-fade */")
        .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvFarm = aFarm; vDesert = aDesert; vUrban = aUrban; vGroove = aGroove; vStateD = aStateD; vRelief = aRelief; vN = objectNormal; vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", `#include <common>
          uniform float uPatch, uPatchKm, uDune, uCamDist, uNight, uGrain, uGW, uGDark; uniform vec3 uEarth;
          uniform float uLinePx, uStatePx, uLineDark, uStateAlpha, uStateHalo; uniform vec3 uStateCol;
          uniform float uRelief, uReliefFar, uRock, uMottle, uBump; uniform vec3 uRockCol, uSunDir;
          uniform sampler2D uShoreTex, uCoastTex; uniform float uCoastOn, uBeachKm, uBeach, uCliff, uMangrove; uniform vec2 uCMin, uCSize, uCN; uniform vec3 uSandCol, uWetSandCol, uCliffCol, uMangroveCol; /* water agent */
          varying float vRelief; varying vec3 vN; varying float vGroove; varying float vStateD; varying float vFarm; varying float vDesert; varying float vUrban; varying vec3 vWP;
          float th(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          // OzBot perf: value noise from a 256 x 256 random texture, one lookup instead of four hashes. The terrain calls
          // it about thirty times a pixel; this took a third off the whole map's drawing time on a MacBook.
          uniform sampler2D uNoiseTex;
          float tn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return texture2D(uNoiseTex, (i+f+0.5)/256.0).r; }
          ${DETAIL_GLSL_DECL}`)
        .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
          // micro relief: bump the shading normal with noise sized to the zoom, strongest on rugged ground,
          // so hills and ridges read as crinkled, eroded country at every zoom
          if (uBump > 0.0) {
            float sc = max(3.0, uCamDist * 0.012);
            vec2 p = vWP.xz / sc; float e = 0.35;
            float gx = (tn(p + vec2(e, 0.0)) - tn(p - vec2(e, 0.0))) + 0.5 * (tn(p * 2.3 + vec2(e, 0.0)) - tn(p * 2.3 - vec2(e, 0.0)));
            float gz = (tn(p + vec2(0.0, e)) - tn(p - vec2(0.0, e))) + 0.5 * (tn(p * 2.3 + vec2(0.0, e)) - tn(p * 2.3 - vec2(0.0, e)));
            float amt = uBump * (0.25 + 1.5 * vRelief) * (1.0 - vUrban);
            normal = normalize(normal - mat3(viewMatrix) * vec3(gx, 0.0, gz) * amt);
          }`)
        .replace("#include <color_fragment>", `#include <color_fragment>
          {
            float far = 1.0 - smoothstep(900.0, 2600.0, uCamDist);
            float nMot = -1.0;   // --- polish --- the mottle's 55 km noise, kept for the detail textures (one lookup, two uses)
            // paddock patchwork: rotated field grid, a new angle every ~150 km
            vec2 big = floor(vWP.xz / 150.0);
            float ang = th(big) * 1.2 - 0.6;
            mat2 R = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
            vec2 q = R * vWP.xz / uPatchKm;
            q.x += floor(q.y) * 0.37;
            vec2 cell = floor(q), f = fract(q);
            float h = th(cell + big * 7.0);
            vec3 tint = mix(vec3(1.13, 1.06, 0.80), vec3(0.80, 1.02, 0.78), h);
            if (h > 0.8) tint = vec3(0.95, 0.85, 0.7);
            float edge = smoothstep(0.0, 0.05, min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)));
            float pk = vFarm * uPatch * (1.0 - smoothstep(350.0, 1100.0, uCamDist));
            diffuseColor.rgb *= mix(vec3(1.0), tint * mix(0.86, 1.0, edge), pk);
            // painted-ground grain: golden grass and green swales at two scales (Vassalia look)
            if (uGrain > 0.0) {
              float g1 = tn(vWP.xz * 0.35), g2 = tn(vWP.xz * 1.9 + 17.0), sw = smoothstep(0.55, 0.8, tn(vWP.xz * 0.08 + 5.0));
              float nearF = 1.0 - smoothstep(300.0, 1400.0, uCamDist);
              diffuseColor.rgb *= 1.0 + ((g1 - 0.5) * 0.7 + (g2 - 0.5) * 0.5) * uGrain * (0.4 + 0.6 * nearF);
              diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 1.04, 0.8), sw * uGrain * 2.2 * (1.0 - vDesert));
            }
            // terrain texture that stays readable from far away (it scales with zoom instead of fading):
            //  - relief shading from the slope, exaggerated more the further out you are, so ranges and canyons show
            //  - rugged ground (real local relief) gets a crag / rock texture whose size follows the camera distance
            //  - a broad mottle so big flat areas are not one flat colour
            {
              float zf = smoothstep(300.0, 4500.0, uCamDist);
              if (uRelief > 0.0) {
                float k = 1.0 + uReliefFar * zf;
                vec3 n = normalize(vec3(vN.x * k, vN.y, vN.z * k));
                float sh = dot(n, uSunDir) - uSunDir.y;               // 0 on flat ground
                diffuseColor.rgb *= clamp(1.0 + sh * uRelief * (0.8 + 0.8 * zf), 0.55, 1.45);
              }
              if (uRock > 0.0 && vRelief > 0.02) {
                float sc = max(6.0, uCamDist * 0.006);                 // pattern size in km, about constant on screen
                vec2 rp = vWP.xz / sc;
                float c1 = tn(rp), c2 = tn(rp * 2.7 + 9.1), c3 = tn(rp * 6.3 + 3.7);
                float crag = c1 * 0.55 + c2 * 0.3 + c3 * 0.15;
                float rk = smoothstep(0.05, 0.5, vRelief) * uRock * (0.35 + 0.65 * clamp(vDesert * 1.6, 0.0, 1.0));
                float strata = 0.5 + 0.5 * sin(vWP.y * 2.2 + c1 * 4.0);   // banded rock on high rugged ground
                vec3 rc = mix(diffuseColor.rgb, uRockCol * (0.85 + 0.3 * strata), 0.55);
                diffuseColor.rgb = mix(diffuseColor.rgb, rc * (0.75 + 0.5 * crag), rk * smoothstep(0.35, 0.6, crag + vRelief * 0.4));
              }
              if (uMottle > 0.0) {
                nMot = tn(vWP.xz / 55.0 + 4.0);
                float m = tn(vWP.xz / 160.0) * 0.6 + nMot * 0.4;
                diffuseColor.rgb *= 1.0 + (m - 0.5) * uMottle * (0.5 + zf);
              }
            }
            // carved grooves between territories: a dark earthen core with a light bevelled lip (Vassalia look)
            if (uLinePx > 0.0 || uStatePx > 0.0) {
              // soft style: thin, even-width lines (about the same on screen at every zoom),
              // territories as a gentle darkening of the ground, states as a fine coloured line with a faint halo
              float kmPx = uCamDist * 0.00068;
              float gv = abs(vGroove), aa = max(fwidth(gv), kmPx * 0.6);
              float hw = uLinePx * kmPx * 0.5;
              float tl = (1.0 - smoothstep(hw - aa, hw + aa, gv)) * step(0.001, uLinePx);
              diffuseColor.rgb *= 1.0 - tl * uLineDark;
              float aS = max(fwidth(vStateD), kmPx * 0.6), hs = uStatePx * kmPx * 0.5;
              float sl = (1.0 - smoothstep(hs - aS, hs + aS, vStateD)) * step(0.001, uStatePx);
              float halo = 1.0 - smoothstep(hs, hs * 5.0 + aS, vStateD);
              diffuseColor.rgb *= 1.0 - halo * uStateHalo;
              diffuseColor.rgb = mix(diffuseColor.rgb, uStateCol, sl * uStateAlpha);
            } else if (uGDark > 0.0) {
              float w = uGW * clamp(uCamDist / 1500.0, 0.5, 3.5), gv = abs(vGroove), aa = max(fwidth(gv), 0.01);
              float core = 1.0 - smoothstep(w * 0.26 - aa, w * 0.26 + aa, gv);
              float awS = max(fwidth(vStateD), 0.01);
              float coreS = 1.0 - smoothstep(w * 0.45 - awS, w * 0.45 + awS, vStateD);
              float md = min(gv, vStateD); float lip = smoothstep(w * 0.28, w * 0.38, md) * (1.0 - smoothstep(w * 0.38, w * 0.8, md));
              diffuseColor.rgb = mix(diffuseColor.rgb, uEarth, max(core, coreS) * uGDark);
              diffuseColor.rgb *= 1.0 + lip * 0.12 * uGDark;
            }
            // --- water agent --- beaches with wet sand at the waterline, banded sea cliffs, dark mangrove fringes.
            // Widths grow with zoom so the coastline still reads from far out.
            float dBeach = 0.0, dShore = 0.0;   // --- polish --- kept for the detail textures below
            if (uCoastOn > 0.5) {
              vec2 cuv = (clamp((vWP.xz - uCMin) / uCSize, 0.0, 1.0) * (uCN - 1.0) + 0.5) / uCN;
              float sa = texture2D(uShoreTex, cuv).a * 2.0 - 1.0;
              float inl = -sign(sa) * sa * sa * 60.0;                       // km inland of the grid coastline
              vec4 ct = texture2D(uCoastTex, cuv);
              float zw = clamp(uCamDist / 220.0, 1.0, 7.0);
              float wob = (tn(vWP.xz * 0.6) - 0.5) * 0.5 + (tn(vWP.xz * 0.13 + 3.0) - 0.5) * 0.8;
              float bw = uBeachKm * zw;
              float beach = (1.0 - smoothstep(bw * 0.7, bw * 1.25, inl + wob * bw * 0.5)) * ct.r * uBeach;
              float wet = (1.0 - smoothstep(bw * 0.05, bw * 0.35, inl + wob * 0.2)) * beach;
              vec3 sand = mix(uSandCol, uWetSandCol, wet * 0.8) * (0.94 + 0.12 * tn(vWP.xz * 3.1));
              diffuseColor.rgb = mix(diffuseColor.rgb, sand, beach * (1.0 - vUrban * 0.5));
              float mw = 1.6 * zw;
              float mang = (1.0 - smoothstep(mw * 0.5, mw * 1.3, inl + wob * mw * 0.6)) * ct.b * uMangrove;
              vec3 mc = uMangroveCol * (0.82 + 0.36 * tn(vWP.xz * 1.7)) * (0.9 + 0.2 * tn(vWP.xz * 0.21));
              diffuseColor.rgb = mix(diffuseColor.rgb, mc, mang * 0.9);
              // cliffs: the slab face and a narrow lip, pale limestone / sandstone with dark strata bands
              float cw = 1.1 * zw;
              float cl = (1.0 - smoothstep(cw * 0.6, cw * 1.2, inl + wob * 0.4)) * ct.g * uCliff;
              float steep = 1.0 - smoothstep(0.55, 0.9, normalize(vN).y);
              float strata = 0.5 + 0.5 * sin(vWP.y * 26.0 + tn(vWP.xz * 0.8) * 3.0);
              vec3 cc = uCliffCol * (0.62 + 0.5 * strata) * (0.88 + 0.24 * tn(vWP.xz * 2.0));
              diffuseColor.rgb = mix(diffuseColor.rgb, cc, min(1.0, cl * max(steep * 1.2, 0.55)));
              dBeach = clamp(beach * (1.0 - vUrban * 0.5), 0.0, 1.0); dShore = clamp(cl, 0.0, 1.0);   // --- polish ---
            }
            // --- end water agent ---
            // --- polish --- close-zoom detail textures (detail.js): multiply the painted colour, only when the camera is near
            float nDune = tn(vWP.xz / 25.0);   // the dune streaks' noise (below), which the detail textures use too
            ${DETAIL_GLSL}
            // --- end polish ---
            // desert dune streaks (NW-SE), warped by noise
            vec2 dd = vWP.xz;
            float ph = dot(dd, normalize(vec2(0.8, 0.6))) / 1.3 + nDune * 8.0;
            float dune = smoothstep(0.55, 1.0, sin(ph) * 0.5 + 0.5);
            diffuseColor.rgb *= 1.0 + (dune - 0.4) * 0.3 * uDune * vDesert * (1.0 - smoothstep(180.0, 550.0, uCamDist));
          }`)
        .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
          {
            float sp = tn(vWP.xz * 1.7) * tn(vWP.xz * 0.31);
            totalEmissiveRadiance += vec3(1.0, 0.68, 0.32) * smoothstep(0.05, 0.6, vUrban) * uNight * (0.25 + 1.4 * sp) * (1.0 + uCamDist / 900.0);
          }`);
    };
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
  }

  // ---------- heights ----------
  // local relief (0..1): how rugged the ground is around each vertex, from the real elevation data
  _relief() {
    const G = this.G, nx = G.nx, ny = G.ny, out = new Float32Array(this.N), e = G.elev;
    const R = 2;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i; if (G.mask[k] < 128) continue;
      let lo = 1e9, hi = -1e9;
      for (let dj = -R; dj <= R; dj++) { const jj = j + dj; if (jj < 0 || jj >= ny) continue;
        for (let di = -R; di <= R; di++) { const ii = i + di; if (ii < 0 || ii >= nx) continue; const v = e[jj * nx + ii]; if (v < lo) lo = v; if (v > hi) hi = v; } }
      out[k] = Math.min(1, Math.max(0, (hi - lo - 60) / 500));
    }
    return out;
  }
  // ridged multi-octave noise (-0.5..0.5), wavelengths ~25-150 km: ridges with gullies between
  _detail() {
    if (this._dt) return this._dt;
    const d = new Float32Array(this.N);
    for (let k = 0; k < this.N; k++) {
      const x = this.lon[k], z = this.lat[k];
      const r1 = 1 - Math.abs(fbm(x * 0.8 + 11, z * 0.8 - 3, 2)), r2 = 1 - Math.abs(fbm(x * 2.1 - 5, z * 2.1 + 8, 2));
      d[k] = r1 * r1 * 0.6 + r2 * r2 * 0.4 - 0.45;
    }
    return (this._dt = d);
  }
  applyTexture(S) {
    const T = S.terrain, U = this.uniforms;
    U.uRelief.value = T.reliefShade ?? 0; U.uReliefFar.value = T.reliefFar ?? 0; U.uRock.value = T.rockTexture ?? 0; U.uMottle.value = T.mottle ?? 0; U.uBump.value = T.bump ?? 0;
    U.uRockCol.value.set(S.palette.rockFace || S.rocks.colour || "#8a5a40");
  }
  // border line style (live: no rebuild needed). lineStyle "soft" = thin lines, "carved" = Vassalia grooves
  applyLines(S) {
    const T = S.terrain, U = this.uniforms, soft = T.lineStyle === "soft";
    U.uLinePx.value = soft && T.regions ? T.territoryLinePx : 0;
    U.uStatePx.value = soft ? T.stateLinePx : 0;
    U.uLineDark.value = T.territoryLineDark; U.uStateAlpha.value = T.stateLineAlpha; U.uStateHalo.value = T.stateLineHalo;
    U.uStateCol.value.set(S.palette.stateLine || "#5a4a3a");
  }
  updateHeights(S) {
    const G = this.G, T = S.terrain, ex = T.elevationExaggeration;
    this._regions(S);
    const gw = T.grooveKm || 0, gd = T.grooveDepth || 0, rk = this.regionKm, bk = this._stateKm();
    const cliff = T.coastCliff ? 3.2 : 1.6;
    for (let k = 0; k < this.N; k++) {
      const m = G.mask[k] / 255, e = G.elev[k];
      const t = (m - 0.5) * 2;
      let y;
      if (t >= 0) {
        const s = Math.min(1, t * cliff);
        const hl = (Math.max(e, 0) / 1000) * ex;
        y = s * (T.landLift + hl);
        // procedural ridges and gullies on top of the real elevation, strongest on rugged ground
        if (T.detailHeight > 0 && !this.lakeType[k]) {
          const dt = this._detail(), rel = this.aRelief[k];
          y += T.detailHeight * dt[k] * (0.2 + 0.8 * Math.min(1, rel * 1.5 + Math.max(e, 0) / 1500)) * s;
        }
        if (this.lakeType[k]) y = Math.min(y, T.landLift * 0.6 + hl * 0.9);
        if (this.water && this.water.carve[k] > 0 && !this.lakeType[k]) y = Math.max(0.06, y - this.water.carve[k] * (S.water?.valleys ?? 1) * s);   // --- water agent --- river valleys
        if (gw > 0 && gd > 0 && T.lineStyle !== "soft") {
          // carved grooves between territories (deeper on state lines), with a bevelled lip
          const gr = 1 - smooth(0, gw * 0.7, Math.abs(rk[k])), gs = 1 - smooth(0, gw * 0.9, bk[k]);
          y -= gd * Math.max(gr, gs * 1.3) * s;
          y = Math.max(y, 0.04);
        }
      } else {
        const s = Math.min(1, -t * cliff);
        const ys = Math.min(-0.5, (Math.min(e, 0) / 1000) * ex * 0.05 * T.seabedScale);
        y = s * ys;
      }
      this.Y[k] = y;
      this.pos[k * 3 + 1] = y;
      this.aGroove[k] = Math.max(-1e4, Math.min(rk[k], 1e4)); this.aStateD[k] = Math.min(bk[k], 1e4);
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aGroove.needsUpdate = true; this.geometry.attributes.aStateD.needsUpdate = true;
    this.uniforms.uGW.value = gw; this.uniforms.uGDark.value = gw > 0 ? T.grooveDark : 0;
    this.uniforms.uEarth.value.set(S.palette.earth || "#4a3a28");
    this.applyLines(S); this.applyTexture(S);
    this.geometry.computeVertexNormals();
    this.geometry.computeBoundingSphere();
    this.material.flatShading = !!T.flatShading;
    this.material.roughness = T.roughness;
    this.material.needsUpdate = true;
  }

  // ---------- biome weights ----------
  updateBiomes(S) {
    const G = this.G, Bs = S.biomes, W = this.weights;
    const soft = Math.max(0.005, Bs.softness);
    const st = (a, x) => smooth(a - soft, a + soft, x);
    const urban = this._urbanField();
    const gd = Bs.grassDowns ?? 1;
    for (let k = 0; k < this.N; k++) {
      const o = k * NB;
      for (let c = 0; c < NB; c++) W[o + c] = 0;
      if (G.mask[k] < 40) continue;
      const lat = this.lat[k], e = G.elev[k];
      const r = Math.sqrt(G.rain[k] / 255) + this.noise[k] * Bs.zoneNoise;  // sqrt spreads the very skewed wetness proxy
      const tN = smooth(Bs.tropicLatitude - 2.5, Bs.tropicLatitude + 2.5, lat + this.noise[k] * 1.5);
      const wDesert = 1 - st(Bs.desertMaxRain, r);
      const wScrub = st(Bs.desertMaxRain, r) * (1 - st(Bs.scrubMaxRain, r));
      const wMid = st(Bs.scrubMaxRain, r) * (1 - st(Bs.bushMinRain, r));
      const wWet = st(Bs.bushMinRain, r);
      const hi = smooth(700, 1000, e);              // high ground is not cropped
      W[o + B.desert] = wDesert;
      W[o + B.scrub] = wScrub;
      W[o + B.farm] = wMid * (1 - tN) * (1 - hi);
      W[o + B.bush] = wWet * (1 - tN) + wMid * (1 - tN) * hi;
      W[o + B.tropical] = (wMid + wWet) * tN;
      const alpineStart = Bs.alpineStartM - (lat < -40 ? 250 : 0);
      const a = smooth(alpineStart - 150, alpineStart + 150, e + this.noise2[k] * 120);
      const cst = (1 - smooth(Bs.coastWidthKm * 0.5, Bs.coastWidthKm, G.coastKm[k] * 2 + this.noise2[k] * 4)) * (1 - smooth(30, 120, e));
      const u = urban[k];
      const rest = (1 - a) * (1 - cst) * (1 - u);
      for (let c = 0; c < 5; c++) W[o + c] *= rest;
      W[o + B.alpine] = a * (1 - u);
      W[o + B.coast] = cst * (1 - a) * (1 - u);
      W[o + B.urban] = u;
      // Mitchell grass downs (Barkly Tableland, central-west QLD): open, near-treeless gold-grey grassland
      const dn = gd > 0 ? downsAt(this.lon[k], lat, this.noise2[k]) * gd : 0;
      if (dn > 0) {
        const mv = (W[o + B.bush] + W[o + B.tropical] + W[o + B.farm]) * dn;
        W[o + B.bush] *= 1 - dn; W[o + B.tropical] *= 1 - dn; W[o + B.farm] *= 1 - dn; W[o + B.scrub] += mv;
      }
    }
  }

  _urbanField() {
    const G = this.G, f = new Float32Array(this.N);
    for (const p of G.places || []) {
      const R = URBAN_R[p.tier] || 3;
      const i = Math.round((p.lon - G.lon0) / G.step), j = Math.round((G.lat0 - p.lat) / G.step);
      const rc = Math.ceil(R / 5.5) + 1;
      const [px, pz] = toXZ(p.lon, p.lat);
      for (let jj = j - rc; jj <= j + rc; jj++) for (let ii = i - rc; ii <= i + rc; ii++) {
        if (ii < 0 || jj < 0 || ii >= G.nx || jj >= G.ny) continue;
        const k = jj * G.nx + ii;
        const d = Math.hypot(this.X[k] - px, this.Z[k] - pz) + this.noise2[k] * R * 0.3;
        f[k] = Math.max(f[k], (1 - smooth(R * 0.35, R, d)) * 0.85);
      }
    }
    return f;
  }

  // ---------- colours (palette + season) ----------
  // --- polish --- `fade`: keep what is on screen now as the "from" colours and cross-fade to the new ones
  // (main.js runs uSeasonMix from 0 to 1 over about a second), so a month ticking over never pops.
  // `spread` (with fade): do the work a slice at a time from colourStep(), which main.js calls every frame, instead of
  // all at once. The new colours are worked out into a spare array while the map carries on drawing (and fading) what
  // it has; when the last slice is in they go to the graphics card over three frames (the hidden "from" set first) and
  // the fade starts. A month ticking over used to be one long frame (~100 ms on a slow machine, 400,000 cells); now no
  // frame carries more than a few ms of it. A second request while one is running waits its turn (latest wins), so at
  // 4x speed the paint keeps moving instead of restarting for ever.
  updateColours(S, month, fade = false, spread = false) {
    if (spread && fade && this._coloured) {
      if (this._job) this._next = [S, month]; else this._job = this._colourGen(S, month, true, true);
      this.colourBusy = true; return;
    }
    this._job = null; this._next = null; this.colourBusy = false;
    const gen = this._colourGen(S, month, fade, false);
    while (!gen.next().done) { /* all of it now */ }
  }
  /** Run the pending recolour for about `budgetMs` (twice that when another one is already waiting). Returns true while there is more to do. */
  colourStep(budgetMs = 4) {
    if (!this._job) return false;
    const t0 = performance.now(), budget = this._next ? budgetMs * 2 : budgetMs;
    for (;;) {
      const r = this._job.next();
      if (r.done) {
        this._job = this._next ? this._colourGen(this._next[0], this._next[1], true, true) : null; this._next = null;
        this.colourBusy = !!this._job; return this.colourBusy;
      }
      if (r.value === 1 || performance.now() - t0 >= budget) return true;   // 1 = "the rest waits for the next frame"
    }
  }
  /** Finish a pending recolour now (screenshots, tests, snapSeason). */
  colourFlush() { while (this._job) { const j = this._job; this._job = null; while (!j.next().done) { /* */ } if (this._next) { this._job = this._colourGen(this._next[0], this._next[1], true, true); this._next = null; } } this.colourBusy = false; }
  *_colourGen(S, month, fade, spread) {
    if (!spread && fade && this._coloured) {
      const A = this.col, Bc = this.colB, mx = this.uniforms.uSeasonMix.value;
      if (mx >= 0.999) A.set(Bc); else if (mx > 0.001) for (let i = 0; i < A.length; i++) A[i] += (Bc[i] - A[i]) * mx;
      this.uniforms.uSeasonMix.value = 0;
    }
    if (spread && !this.colC) this.colC = new Float32Array(this.N * 3);
    const G = this.G, P = S.palette, T = S.terrain, Bs = S.biomes, W = this.weights;
    const C = (h) => new THREE.Color(h);
    const col = {
      desert: C(P.desert), scrub: C(P.scrub), farm: C(P.farmland), farmWet: C(P.farmlandWet), farmAlt: C(P.farmlandAlt),
      bush: C(P.bush), trop: C(P.tropical), tropDry: C(P.tropicalDry), alpine: C(P.alpine), snow: C(P.snow),
      coast: C(P.coast), urban: C(P.urban), salt: C(P.saltLake), fresh: C(P.freshLake),
    };
    const ph = (peak) => 0.5 + 0.5 * Math.cos((2 * Math.PI * (month - peak)) / 12);
    const snowAmt = smooth(0.45, 0.95, ph(7.5));
    const farmWet = ph(8.5);
    const tropWet = ph(2);
    const farmA = col.farm.clone().lerp(col.farmWet, farmWet);
    const farmB = col.farmAlt.clone().lerp(col.farmWet.clone().multiplyScalar(0.85), farmWet * 0.8);
    const trop = col.tropDry.clone().lerp(col.trop, 0.35 + 0.65 * tropWet);
    const stateCols = G.states.map((s) => C(P.stateColours[s.code] || "#ffffff"));
    const patch = Bs.patchSizeKm, pw = Bs.patchwork;
    const tmp = new THREE.Color();
    const c = spread ? this.colC : this.colB;   // --- polish --- (was this.col) painted into the fade target (or, spread, into the spare array)
    // --- polish --- seasons you can see from the whole-continent view, and the hub's weather patterns (drought, flood rain)
    const ST = S.lighting.seasonTint ?? 1;
    const bumpM = (mid, half, soft = 0.7) => { const d = Math.abs(((month - mid + 18) % 12) - 6); return 1 - smooth(half - soft, half + soft, d); };
    const sSummer = smooth(0.25, 0.9, ph(1.6)), sGreen = smooth(0.3, 0.9, ph(8.3)), sAutumn = bumpM(4.7, 1.0), sSpring = bumpM(9.4, 1.2), sFrost = bumpM(7.2, 1.3);
    const wetN = smooth(0.2, 0.85, ph(2.0));
    const K = { straw: C("#cdb47a"), lush: C("#7c9c5e"), russet: C("#b9673a"), frost: C("#dde6e6"), canola: C("#d9c53c"), savGreen: C("#8ea862"), savGold: C("#c8a765"),
      parched: C("#b89a6c"), desertGreen: C("#a7a672"), wild: [C("#b58ac6"), C("#e2c84e"), C("#e48cab")] };
    const wx = this.wx && this.wx.pT ? this.wx : null;
    if (!this.agW) { this.agW = new Float32Array(this.N); for (let k = 0; k < this.N; k++) if (G.mask[k] >= 40) this.agW[k] = agRegion(this.lon[k], this.lat[k]); }
    const aTex = this.aTex;
    const detSeason = Math.max(0.12, bumpM(2.3, 2.3, 0.9), 0.7 * bumpM(11.6, 0.9, 0.6));   // stubble (and ripe crop) share of the paddocks
    // --- end polish ---
    const deep = C(P.oceanDeep), shallow = C(P.oceanShallow);
    const sat = Bs.landSat ?? 1, dim = Bs.landDim ?? 1, gDark = (T.grooveKm > 0 ? T.grooveDark : 0) || 0, earth = C(P.earth || "#4a3a28");
    if (!this.regionKm) this._regions(S);
    const cells = (k0, k1) => { for (let k = k0; k < k1; k++) {
      const o = k * NB;
      let r = 0, g = 0, b = 0;
      if (G.mask[k] < 40) {
        // seabed (only visible right at the shoreline through the water edge)
        tmp.copy(shallow).lerp(deep, Math.min(1, -G.elev[k] / 400));
        c[k * 3] = tmp.r * 0.8; c[k * 3 + 1] = tmp.g * 0.8; c[k * 3 + 2] = tmp.b * 0.8;
        continue;
      }
      // farm patchwork: hash per paddock cell
      // (paddock patchwork is drawn per-pixel in the shader so edges stay crisp)
      tmp.copy(farmA).lerp(farmB, 0.5 + 0.5 * this.noise2[k] * pw);
      const wf = W[o + B.farm];
      r += W[o] * col.desert.r + W[o + 1] * col.scrub.r + wf * tmp.r + W[o + 3] * col.bush.r + W[o + 4] * trop.r;
      g += W[o] * col.desert.g + W[o + 1] * col.scrub.g + wf * tmp.g + W[o + 3] * col.bush.g + W[o + 4] * trop.g;
      b += W[o] * col.desert.b + W[o + 1] * col.scrub.b + wf * tmp.b + W[o + 3] * col.bush.b + W[o + 4] * trop.b;
      // alpine with seasonal snow (snow line drops in winter)
      const wa = W[o + B.alpine];
      if (wa > 0) {
        let s = snowAmt * smooth(Bs.alpineStartM + 50 - (this.lat[k] < -40 ? 250 : 0), Bs.alpineStartM + 550, G.elev[k] + this.noise2[k] * 150);
        if (wx) s = Math.min(1, s * (0.55 + 0.65 * wx.patAt(this.X[k], this.Z[k], "snow")));   // --- polish --- a thin or a bumper snow season
        tmp.copy(col.alpine).lerp(col.snow, s);
        r += wa * tmp.r; g += wa * tmp.g; b += wa * tmp.b;
      }
      const wc = W[o + B.coast], wu = W[o + B.urban];
      r += wc * col.coast.r + wu * col.urban.r;
      g += wc * col.coast.g + wu * col.urban.g;
      b += wc * col.coast.b + wu * col.urban.b;
      const sum = W[o] + W[o + 1] + wf + W[o + 3] + W[o + 4] + wa + wc + wu || 1;
      this.aFarm[k] = this.lakeType[k] ? 0 : wf / sum;
      this.aDesert[k] = this.lakeType[k] ? 0 : (W[o] + W[o + 1] * 0.5) / sum;
      this.aUrban[k] = wu / sum;
      r /= sum; g /= sum; b /= sum;
      // --- polish --- season tints and weather patterns
      {
        const lat = this.lat[k], lon = this.lon[k], e = G.elev[k], n2 = this.noise2[k], X = this.X[k], Z = this.Z[k];
        const wDes = W[o] / sum, wScr = W[o + 1] / sum, wFm = wf / sum, wBu = W[o + 3] / sum, wTr = W[o + 4] / sum, wAl = wa / sum;
        const dry = wx ? wx.patAt(X, Z, "dry") : 0, wet = wx ? wx.patAt(X, Z, "wet") : 0;
        if (ST > 0 && !this.lakeType[k]) {
          const mixTo = (col, q) => { if (q > 0.002) { r += (col.r - r) * q; g += (col.g - g) * q; b += (col.b - b) * q; } };
          const south = smooth(-27.5, -32, lat), north = smooth(-22.5, -17.5, lat);
          // the southern year: pastures brown off over summer, green up with the winter rain
          const open = wFm + wScr * 0.7 + wBu * 0.3;
          mixTo(K.straw, south * open * sSummer * 0.5 * ST);
          mixTo(K.lush, south * (open + wBu * 0.3) * sGreen * 0.3 * ST);
          // the northern year: green in the wet, gold in the dry
          const sav = north * (wTr + wScr + wDes * 0.25);
          mixTo(K.savGreen, sav * wetN * 0.45 * ST);
          mixTo(K.savGold, sav * (1 - wetN) * 0.38 * ST);
          // autumn colour: exotic trees in the cool southern tablelands and towns
          if (sAutumn > 0.01) {
            const cool = south * smooth(380, 760, e + (lat < -36.3 ? 260 : 0) + (lat < -40.5 ? 300 : 0)) * (wBu + wFm) + south * (wu / sum) * 0.9;
            mixTo(K.russet, Math.min(1, cool) * sAutumn * (0.25 + 0.75 * smooth(-0.15, 0.3, n2)) * 0.42 * ST);
          }
          // winter frost on the southern tablelands
          if (sFrost > 0.01) mixTo(K.frost, sFrost * south * smooth(520, 950, e) * (1 - wAl) * (0.6 + 0.4 * hash2(k, 3)) * 0.26 * ST);
          // spring: canola in the cropping belts, wildflower carpets in the west
          if (sSpring > 0.01) {
            mixTo(K.canola, sSpring * this.agW[k] * (wFm + wScr * 0.5) * smooth(0.02, 0.22, n2) * 0.5 * ST);
            const waBox = Math.min(1, Math.max(0, Math.min(123.5 - lon, lon - 113.5, -25.2 - lat, lat + 34.6) / 0.8));
            if (waBox > 0) { const hsh = hash2(k, 21); mixTo(K.wild[k % 3], sSpring * waBox * (wScr + wFm * 0.6 + wDes * 0.5) * smooth(0.45, 0.8, hsh) * 0.42 * ST); }
          }
          // weather patterns from the hub: drought parches, flood rain greens (and the desert flushes green)
          if (dry > 0.01) mixTo(K.parched, dry * (wFm + wBu * 0.55 + wScr * 0.6 + wTr * 0.5) * 0.6);
          if (wet > 0.01) { mixTo(K.lush, wet * (wFm + wScr * 0.6 + wTr * 0.4 + wBu * 0.2) * 0.3); mixTo(K.desertGreen, wet * wDes * 0.4); }
        }
        // detail texture weights
        const q4 = k * 4, pil = Math.min(1, Math.max(0, (Math.min(lon - 115.2, 121.4 - lon, -20.5 - lat, lat + 24.4) + 0.3) / 0.8));
        const pan = this.lakeType[k] === 1 ? 1 : this.lakeType[k] === 2 ? 0 : Math.min(1, wDes * smooth(0.16, 0.38, this.noise[k]) * (1 - Math.min(1, this.aRelief[k] * 5)) * 0.9 + dry * 0.75 * (wFm + wScr + wDes * 0.5));
        aTex[q4] = Math.round(255 * Math.min(1, wBu + wTr)); aTex[q4 + 1] = Math.round(255 * wAl); aTex[q4 + 2] = Math.round(255 * pan); aTex[q4 + 3] = Math.round(255 * pil);
      }
      // --- end polish ---
      // lakes
      if (this.lakeType[k] === 1) {
        // salt pans: cream crust with pink and grey-brown patches, not one flat white
        const n1 = this.noise2[k], h = hash2(k, 13);
        const pink = Math.max(0, n1) * 0.55, mud = Math.max(0, -n1) * 0.4 + h * 0.08;
        r = col.salt.r * (1 - mud * 0.25) + (0.86 - col.salt.r) * pink;
        g = col.salt.g * (1 - mud * 0.3) + (0.66 - col.salt.g) * pink;
        b = col.salt.b * (1 - mud * 0.35) + (0.64 - col.salt.b) * pink;
      }
      else if (this.lakeType[k] === 2) { r = col.fresh.r; g = col.fresh.g; b = col.fresh.b; }
      // --- water agent --- green riparian band along the main rivers (river red gum flats)
      if (this.water && this.water.tint[k] > 0 && !this.lakeType[k]) {
        const q = Math.min(1, this.water.tint[k] * (S.water?.riparian ?? 0.6)), rc = this.water.col.set(S.water?.riparianColour || "#6f8a55");
        r += (rc.r - r) * q; g += (rc.g - g) * q; b += (rc.b - b) * q;
      }
      // --- end water agent ---
      // state tint: whole-state wash + band along borders
      const sc = stateCols[G.state[k] - 1];
      if (sc) {
        const band = T.borderTint * (1 - smooth(0, T.borderBandKm, this.borderKm[k]));
        const t = Math.min(1, T.stateWash + band);
        r += (sc.r - r) * t; g += (sc.g - g) * t; b += (sc.b - b) * t;
      }
      // land tone: keep `landSat` of the colour and `landDim` of the brightness (Vassalia-style muting)
      if (sat !== 1 || dim !== 1) {
        const l = 0.3 * r + 0.59 * g + 0.11 * b;
        r = (l + (r - l) * sat) * dim; g = (l + (g - l) * sat) * dim; b = (l + (b - l) * sat) * dim;
      }
      // carved grooves and the slab edge at the coast read as dark earth
      if (gDark > 0) {
        const edge = T.coastCliff ? 1 - smooth(0.55, 0.85, G.mask[k] / 255) : 0;
        const q = Math.min(1, edge * gDark);
        r += (earth.r - r) * q; g += (earth.g - g) * q; b += (earth.b - b) * q;
      }
      const v = 1 + this.noise2[k] * Bs.colourVariation + (hash2(k, 7) - 0.5) * Bs.colourVariation * 0.6;
      c[k * 3] = r * v; c[k * 3 + 1] = g * v; c[k * 3 + 2] = b * v;
    } };
    if (!spread) cells(0, this.N);
    else for (let k0 = 0; k0 < this.N; k0 += 3000) { cells(k0, Math.min(this.N, k0 + 3000)); yield 0; }
    const at = this.geometry.attributes, sm = this.uniforms.uSeasonMix;
    if (spread) {
      // what is on screen now becomes the "from" set. While the mix is 1 that set is hidden: send it first, then swap.
      const A = this.col, Bc = this.colB, mx = sm.value;
      if (mx >= 0.999) { A.set(Bc); at.color.needsUpdate = true; yield 1; Bc.set(this.colC); at.aColB.needsUpdate = true; sm.value = 0; yield 1; }
      else {
        if (mx > 0.001) for (let i = 0; i < A.length; i++) A[i] += (Bc[i] - A[i]) * mx;
        Bc.set(this.colC); at.color.needsUpdate = true; at.aColB.needsUpdate = true; sm.value = 0; yield 1;
      }
    } else {
      // no fade: show the new colours at once
      if (!fade || !this._coloured) { this.col.set(this.colB); sm.value = 1; } else sm.value = 0;
      at.aColB.needsUpdate = true; at.color.needsUpdate = true;
    }
    this._coloured = true;
    at.aTex.needsUpdate = true; at.aFarm.needsUpdate = true; at.aDesert.needsUpdate = true; at.aUrban.needsUpdate = true;
    this.uniforms.uDetSeason.value.x = detSeason;
    // --- end polish ---
    this.uniforms.uPatch.value = pw;
    this.uniforms.uPatchKm.value = patch;
    this.uniforms.uDune.value = Bs.duneStreaks ?? 0.5;
    this.uniforms.uGrain.value = Bs.grain ?? 0;
  }

  // ---------- sampling ----------
  _cell(x, z) {
    const fi = (x - this.x0) / this.dx, fj = (z - this.z0) / this.dz;
    return [fi, fj];
  }
  heightAt(x, z) {
    const { nx, ny } = this.G;
    const [fi, fj] = this._cell(x, z);
    const i = Math.floor(fi), j = Math.floor(fj);
    if (i < 0 || j < 0 || i >= nx - 1 || j >= ny - 1) return -1;
    const u = fi - i, v = fj - j, k = j * nx + i, Y = this.Y;
    return (Y[k] * (1 - u) + Y[k + 1] * u) * (1 - v) + (Y[k + nx] * (1 - u) + Y[k + nx + 1] * u) * v;
  }
  indexAt(x, z) {
    const { nx, ny } = this.G;
    const [fi, fj] = this._cell(x, z);
    const i = Math.round(fi), j = Math.round(fj);
    if (i < 0 || j < 0 || i >= nx || j >= ny) return -1;
    return j * nx + i;
  }
  slopeAt(x, z) {
    const e = 3;
    return Math.hypot(this.heightAt(x + e, z) - this.heightAt(x - e, z), this.heightAt(x, z + e) - this.heightAt(x, z - e)) / (2 * e);
  }
}
