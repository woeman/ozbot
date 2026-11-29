// --- water agent ---
// Coastline detail:
//  - a coast-type texture (R beach, G sea cliff, B mangrove, A rock platform) read by terrain.js (sand with wet
//    sand at the waterline, banded cliffs, dark mangrove fringe) and ocean.js (rock platforms, turbid tropical water)
//  - a reef layer: ~2,800 individual reef patches along the real outer Great Barrier Reef, the reef complexes,
//    Ningaloo and the NW shelf atolls (one instanced mesh, crisp at every zoom) plus a halo texture for the ocean
//  - islands too small for the 6 km grid (Natural Earth minor islands), coral cays, lighthouses, surf clubs,
//    jetties (Busselton!), marinas, mangrove clumps and seal colonies, as StaticKit items
import * as THREE from "three";
import { toXZ, toLonLat, mulberry, fbm, hash2 } from "./geo.js";
import { meshHeight, fieldAt, paint, mergeAll, ico, cyl } from "./waterkit.js";
import { lighthouseGeo, surfClubGeo, jettyGeo, jettyEndGeo, marinaGeo, mangroveGeo, cayGeo, sealsGeo } from "./watermodels.js";

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// sea-cliff coasts: [lon0, lat0, lon1, lat1, cliff weight, rock platform weight]
const CLIFFS = [
  [142.9, -38.9, 143.95, -38.55, 1, 0.8],     // Great Ocean Road: Port Campbell, Twelve Apostles, Cape Otway
  [143.9, -38.65, 144.35, -38.3, 0.7, 0.9],   // Lorne - Torquay - Bells Beach
  [141.3, -38.45, 141.7, -38.25, 0.8, 0.5],   // Cape Bridgewater / Cape Nelson
  [125.8, -32.4, 131.3, -31.4, 1, 0.2],       // Nullarbor: Bunda Cliffs
  [123.6, -33.95, 125.8, -32.2, 0.7, 0.2],    // Baxter Cliffs
  [145.2, -43.7, 146.9, -42.8, 0.9, 0.5],     // SW Tasmania
  [147.6, -43.35, 148.05, -42.85, 1, 0.6],    // Tasman Peninsula: Cape Pillar, Cape Raoul
  [147.1, -43.6, 147.45, -43.1, 0.8, 0.5],    // Bruny Island
  [148.2, -42.3, 148.4, -41.9, 0.7, 0.6],     // Freycinet granite
  [144.6, -41.8, 145.3, -40.6, 0.6, 0.6],     // Tasmania NW / west coast
  [151.0, -34.25, 151.2, -34.03, 1, 1],       // Royal National Park
  [151.2, -34.0, 151.35, -33.7, 0.7, 1],      // Sydney sandstone headlands
  [151.3, -33.7, 151.45, -33.4, 0.5, 0.8],    // Northern beaches / Central Coast headlands
  [150.2, -36.6, 150.6, -35.1, 0.4, 0.7],     // NSW South Coast headlands
  [136.5, -36.15, 137.7, -35.85, 0.9, 0.5],   // Kangaroo Island south coast
  [136.5, -35.95, 136.8, -35.6, 0.9, 0.4],    // KI west end (Remarkable Rocks)
  [138.1, -35.75, 138.65, -35.5, 0.7, 0.6],   // Fleurieu: Victor Harbor, Waitpinga
  [134.0, -34.8, 135.4, -32.6, 0.6, 0.4],     // Eyre Peninsula west coast
  [114.95, -34.45, 115.2, -33.5, 0.7, 0.8],   // Cape Leeuwin - Cape Naturaliste
  [116.5, -35.2, 118.5, -34.8, 0.6, 0.7],     // Albany / Torndirrup granite
  [113.9, -28.3, 114.3, -27.4, 0.9, 0.4],     // Kalbarri sea cliffs
  [113.2, -27.4, 114.0, -26.2, 1, 0.4],       // Zuytdorp Cliffs, Steep Point
  [146.15, -39.25, 146.55, -38.85, 0.7, 0.8], // Wilsons Promontory granite
  [144.6, -38.55, 145.05, -38.3, 0.5, 0.8],   // Mornington Peninsula back beaches
  [113.5, -22.5, 114.0, -21.75, 0.3, 0.3],    // Cape Range
  [124.0, -16.5, 126.5, -13.8, 0.7, 0.3],     // Kimberley sandstone coast
];
// sandy beaches that should be kept bright even in the tropics: [lon0, lat0, lon1, lat1]
const BEACHES = [[152.8, -29.0, 153.7, -24.5], [148.6, -20.5, 149.2, -20.0], [145.3, -17.0, 145.8, -16.2], [113.4, -24.0, 114.4, -21.7], [122.0, -18.2, 122.4, -17.8], [153.0, -26.9, 153.3, -24.6]];

const LIGHTHOUSES = [
  ["Cape Otway", 143.511, -38.857], ["Point Hicks", 149.275, -37.801], ["Cape Leeuwin", 115.136, -34.374], ["Macquarie", 151.29, -33.855, "#f6f3ec"],
  ["Montague Island", 150.227, -36.251, "#a8a49a"], ["Cape Naturaliste", 115.019, -33.537], ["Cape Bruny", 147.237, -43.49], ["Smoky Cape", 153.087, -30.924],
  ["Cape Moreton", 153.465, -27.032, null, "#b03a2a"], ["Sugarloaf Point", 152.54, -32.44], ["Norah Head", 151.575, -33.282], ["Green Cape", 150.05, -37.26],
  ["Wilsons Promontory", 146.42, -39.13], ["Point Lonsdale", 144.613, -38.293], ["Split Point", 144.106, -38.468, null, "#b03a2a"], ["Cape Nelson", 141.545, -38.43],
  ["Cape Willoughby", 138.13, -35.84], ["Cape Borda", 136.59, -35.75], ["Cape du Couedic", 136.71, -36.06, "#b8ab94"], ["Wadjemup (Rottnest)", 115.5, -32.007],
  ["Vlamingh Head", 114.11, -21.8], ["Cape Don", 131.76, -11.31], ["Bustard Head", 151.76, -24.02], ["Sandy Cape", 153.21, -24.69], ["Point Danger", 153.55, -28.165],
  ["Low Head", 146.79, -41.06, null, "#b03a2a"], ["Table Cape", 145.73, -40.95], ["Eddystone Point", 148.35, -40.99, "#c8b89a"], ["Tasman Island", 148.0, -43.24],
  ["Cape Spencer", 136.88, -35.29], ["Point Perpendicular", 150.8, -35.09], ["Barrenjoey", 151.33, -33.58, "#c8b89a"], ["Hornby", 151.287, -33.834, null, "#c83a2a"],
  ["Nobbys Head", 151.79, -32.92], ["Point Cartwright", 153.14, -26.68], ["Dent Island", 148.97, -20.37], ["Cape Bowling Green", 147.4, -19.3], ["Cape Inscription", 112.97, -25.48],
  ["Point Moore", 114.57, -28.78, null, "#c83a2a"], ["Cape Jaffa", 139.67, -36.95], ["Point Lowly", 137.78, -33.0], ["Iron Pot", 147.42, -42.96],
];
const SURF_CLUBS = [
  ["Bondi", 151.2745, -33.891], ["Manly", 151.288, -33.797], ["Coogee", 151.259, -33.92], ["Cronulla", 151.155, -34.05], ["Bronte", 151.268, -33.903], ["Dee Why", 151.298, -33.752],
  ["Surfers Paradise", 153.432, -28.0], ["Main Beach", 153.43, -27.97], ["Broadbeach", 153.435, -28.03], ["Burleigh Heads", 153.45, -28.09], ["Currumbin", 153.485, -28.13],
  ["Coolangatta", 153.54, -28.165], ["Kirra", 153.52, -28.168], ["Mooloolaba", 153.12, -26.68], ["Noosa", 153.09, -26.385], ["Caloundra", 153.13, -26.8], ["Byron Bay", 153.61, -28.64],
  ["Newcastle", 151.79, -32.93], ["Terrigal", 151.45, -33.45], ["Avoca", 151.435, -33.465], ["Port Macquarie", 152.92, -31.43], ["Coffs Harbour", 153.14, -30.3],
  ["North Wollongong", 150.9, -34.42], ["Kiama", 150.86, -34.67], ["Torquay", 144.33, -38.34], ["Lorne", 143.98, -38.54], ["Cottesloe", 115.75, -31.995],
  ["Scarborough", 115.75, -31.89], ["Glenelg", 138.51, -34.98], ["Henley Beach", 138.49, -34.92], ["Yamba", 153.36, -29.43], ["Mission Beach", 146.11, -17.87],
];
// jetties: [name, lon, lat, length km (toy), heading override deg or null]
const JETTIES = [
  ["Busselton Jetty", 115.345, -33.643, 6.0, 8], ["St Kilda Pier", 144.97, -37.865, 1.5, null], ["Glenelg Jetty", 138.51, -34.98, 1.4, null], ["Port Noarlunga", 138.465, -35.15, 1.2, null],
  ["Brighton Jetty", 138.52, -35.017, 1.3, null], ["Semaphore Jetty", 138.475, -34.84, 1.4, null], ["Henley Jetty", 138.49, -34.92, 1.0, null], ["Esperance Tanker Jetty", 121.89, -33.865, 2.0, null],
  ["Port Germein", 138.0, -33.02, 3.5, null], ["Rapid Bay", 138.18, -35.52, 1.4, null], ["Rye Pier", 144.82, -38.37, 1.2, null], ["Frankston Pier", 145.12, -38.14, 1.0, null],
  ["Coffs Harbour Jetty", 153.147, -30.305, 1.2, null], ["Tathra Wharf", 149.99, -36.73, 0.8, null], ["Urangan Pier", 152.91, -25.29, 2.6, null], ["Carnarvon One Mile Jetty", 113.64, -24.89, 2.2, null],
  ["Point Lonsdale Pier", 144.61, -38.29, 0.8, null], ["Jurien Bay Jetty", 115.03, -30.3, 1.0, null], ["Port Pirie", 138.0, -33.18, 1.0, null], ["Kingscote", 137.64, -35.65, 1.0, null],
];
const MARINAS = [
  ["Rushcutters Bay", 151.232, -33.872], ["Pittwater", 151.31, -33.63], ["Southport", 153.42, -27.96], ["Abell Point (Airlie Beach)", 148.71, -20.26], ["Hamilton Island", 148.955, -20.35],
  ["Mooloolaba", 153.12, -26.69], ["Cullen Bay", 130.82, -12.45], ["Fremantle", 115.745, -32.065], ["Hillarys", 115.735, -31.825], ["Sandringham", 145.0, -37.95],
  ["Constitution Dock", 147.335, -42.885], ["Port Lincoln", 135.87, -34.73], ["Cairns", 145.78, -16.92], ["Nelson Bay", 152.14, -32.71], ["Manly (Moreton Bay)", 153.19, -27.45],
  ["Port Douglas", 145.46, -16.48], ["Holdfast Shores", 138.51, -34.975], ["Williamstown", 144.9, -37.865], ["Royal Perth Yacht Club", 115.82, -31.98], ["Geelong", 144.37, -38.14],
];
const SEALS = [["Seal Rocks (Phillip Island)", 145.1, -38.52], ["Seal Bay (Kangaroo Island)", 137.33, -36.0], ["Montague Island", 150.24, -36.25], ["Cape Bridgewater", 141.37, -38.38],
  ["Kanowna Island", 146.3, -39.15], ["Lady Julia Percy Island", 142.0, -38.42], ["Tasman Island", 148.0, -43.24], ["Recherche Archipelago", 122.0, -34.1], ["Michaelmas Island", 118.06, -35.05],
  ["Jurien Bay sea lions", 114.98, -30.3], ["Neptune Islands", 136.05, -35.33], ["The Skerries", 149.53, -37.75]];

export class Coast {
  constructor(scene, terrain, ocean) {
    this.scene = scene; this.T = terrain; this.ocean = ocean; this.sd = ocean.shore;
    const G = terrain.G, N = terrain.N;
    this.W = window.OZ_WATER || { reefs: [], islands: [], cays: [] };
    // ---------- coast-type texture ----------
    this.coastData = new Uint8Array(N * 4);
    this._coastTypes();
    this.coastTex = new THREE.DataTexture(this.coastData, G.nx, G.ny, THREE.RGBAFormat);
    this.coastTex.magFilter = this.coastTex.minFilter = THREE.LinearFilter; this.coastTex.needsUpdate = true;
    // ---------- reef halo texture ----------
    this.reefData = new Uint8Array(N * 4);
    this._reefHalo();
    this.reefTex = new THREE.DataTexture(this.reefData, G.nx, G.ny, THREE.RGBAFormat);
    this.reefTex.magFilter = this.reefTex.minFilter = THREE.LinearFilter; this.reefTex.needsUpdate = true;
    // hook up terrain + ocean shaders
    const tu = terrain.uniforms, b = terrain.bounds;
    tu.uShoreTex.value = ocean.uniforms.uDepth.value; tu.uCoastTex.value = this.coastTex;
    tu.uCMin.value.set(b.x0, b.z0); tu.uCSize.value.set(b.x1 - b.x0, b.z1 - b.z0); tu.uCN.value.set(G.nx, G.ny);
    const ou = ocean.uniforms;
    ou.uCoastTex.value = this.coastTex; ou.uReefTex.value = this.reefTex;
    this._reefMesh();
  }

  // signed km to the coast (+ sea) at a world point
  seaKm(x, z) { return fieldAt(this.T, this.sd, x, z); }
  // nearest point to (x, z) whose shore distance is about `target` km (negative = inland), and the seaward normal there
  snap(x, z, target, R = 24, stepKm = 0.75) {
    let best = null, bd = 1e9;
    for (let dz = -R; dz <= R; dz += stepKm) for (let dx = -R; dx <= R; dx += stepKm) {
      const q = this.seaKm(x + dx, z + dz), e = Math.abs(q - target) * 6 + Math.hypot(dx, dz) * 0.15;
      if (e < bd) { bd = e; best = [x + dx, z + dz]; }
    }
    if (!best) return null;
    const e = 1.2, gx = this.seaKm(best[0] + e, best[1]) - this.seaKm(best[0] - e, best[1]), gz = this.seaKm(best[0], best[1] + e) - this.seaKm(best[0], best[1] - e), l = Math.hypot(gx, gz) || 1;
    return { x: best[0], z: best[1], nx: gx / l, nz: gz / l, err: bd };
  }
  // push a sea point offshore until it is at least `minKm` from the coast (used for ship routes and anchorages)
  toSea(x, z, minKm = 2) {
    if (this.seaKm(x, z) >= minKm) return [x, z];
    const s = this.snap(x, z, minKm + 1, 40, 1.5);
    return s ? [s.x, s.z] : [x, z];
  }

  _coastTypes() {
    const T = this.T, G = T.G, N = T.N, D = this.coastData, sd = this.sd;
    const b = new Float32Array(N), c = new Float32Array(N), m = new Float32Array(N), a = new Float32Array(N);
    for (let k = 0; k < N; k++) {
      if (Math.abs(sd[k]) > 30) continue;
      const lon = T.lon[k], lat = T.lat[k];
      const n1 = fbm(lon * 3.1 + 7, lat * 3.1, 2), n2 = fbm(lon * 9 - 3, lat * 9 + 1, 2);
      // mangroves: the tropical north (Kimberley, Top End, Gulf, Cape York) and Queensland estuaries
      let mg = smooth(-21.5, -16.5, lat) * (lon > 114 ? 1 : 0) + (lon > 145.5 ? smooth(-25.8, -21.5, lat) * 0.6 : 0);
      mg = Math.min(1, mg) * smooth(-0.35, 0.35, n1 + 0.15);
      let cf = 0, pf = 0;
      for (const [x0, y0, x1, y1, w, p] of CLIFFS) if (lon >= x0 && lon <= x1 && lat >= y0 && lat <= y1) {
        const edge = Math.min(lon - x0, x1 - lon, lat - y0, y1 - lat), f = smooth(0, 0.08, edge);
        cf = Math.max(cf, w * f * smooth(-0.5, 0.2, n2 + 0.25)); pf = Math.max(pf, p * f * smooth(-0.4, 0.3, n2 + 0.1));
      }
      let sandy = 0;
      for (const [x0, y0, x1, y1] of BEACHES) if (lon >= x0 && lon <= x1 && lat >= y0 && lat <= y1) sandy = 1;
      mg *= 1 - sandy * 0.85; mg *= 1 - cf;
      m[k] = mg; c[k] = cf; a[k] = pf;
      b[k] = Math.max(0, 1 - mg * 1.2 - cf * 0.9) * (0.75 + 0.25 * smooth(-0.5, 0.5, n2));
    }
    // soften
    const blur = (F) => { const nx = G.nx, src = F.slice(); for (let j = 1; j < G.ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const k = j * nx + i; F[k] = (src[k] * 4 + src[k - 1] + src[k + 1] + src[k - nx] + src[k + nx]) / 8; } };
    for (const F of [b, c, m, a]) blur(F);
    for (let k = 0; k < N; k++) {
      D[k * 4] = Math.round(Math.min(1, b[k]) * 255); D[k * 4 + 1] = Math.round(Math.min(1, c[k]) * 255);
      D[k * 4 + 2] = Math.round(Math.min(1, m[k]) * 255); D[k * 4 + 3] = Math.round(Math.min(1, a[k]) * 255);
    }
    this.mangroveW = m;
  }

  _reefHalo() {
    const T = this.T, G = T.G, R = this.W.reefs, nx = G.nx, f = new Float32Array(T.N);
    for (let i = 0; i < R.length; i += 6) {
      const [x, z] = toXZ(R[i], R[i + 1]), L = R[i + 2], rad = Math.max(5, L * 0.5 + 5);
      const ci = Math.round((x - T.x0) / T.dx), cj = Math.round((z - T.z0) / T.dz), rc = Math.ceil(rad / 5.5) + 1;
      for (let jj = cj - rc; jj <= cj + rc; jj++) for (let ii = ci - rc; ii <= ci + rc; ii++) {
        if (ii < 0 || jj < 0 || ii >= nx || jj >= G.ny) continue;
        const k = jj * nx + ii, d = Math.hypot(T.X[k] - x, T.Z[k] - z);
        if (d < rad) f[k] += (1 - d / rad) * (R[i + 5] === 0 ? 0.55 : 0.4);
      }
    }
    for (let k = 0; k < T.N; k++) if (G.mask[k] < 128) this.reefData[k * 4] = Math.round(Math.min(1, f[k]) * 255);
  }

  // ---------- reef patches: one instanced mesh, coloured lagoon / coral flat / surf rim in the shader ----------
  _reefMesh() {
    const SEG = 14, pos = [], rr = [], ang = [], idx = [];
    pos.push(0, 0, 0); rr.push(0); ang.push(0);
    for (const ring of [0.55, 0.85, 1.0]) for (let s = 0; s < SEG; s++) { const a = (s / SEG) * Math.PI * 2; pos.push(Math.cos(a) * 0.5 * ring, 0, Math.sin(a) * 0.5 * ring); rr.push(ring); ang.push(a); }
    for (let s = 0; s < SEG; s++) idx.push(0, 1 + ((s + 1) % SEG), 1 + s);
    for (let r = 0; r < 2; r++) for (let s = 0; s < SEG; s++) {
      const a = 1 + r * SEG + s, b2 = 1 + r * SEG + ((s + 1) % SEG), c = a + SEG, d = b2 + SEG;
      idx.push(a, b2, c, b2, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aR", new THREE.Float32BufferAttribute(rr, 1)); g.setAttribute("aAng", new THREE.Float32BufferAttribute(ang, 1));
    g.setIndex(idx);
    const R = this.W.reefs, n = R.length / 6;
    const seed = new Float32Array(n * 4);
    const ou = this.ocean.uniforms;
    this.reefU = {
      uTime: ou.uTime, uSunDir: ou.uSunDir, uSunCol: ou.uSunCol, uAmb: ou.uAmb, uCam: ou.uCam, uFogCol: ou.uFogCol, uFogNear: ou.uFogNear, uFogFar: ou.uFogFar, uSpecDir: ou.uSpecDir, uSpecCol: ou.uSpecCol,
      uLagoon: { value: new THREE.Color("#6fc2b5") }, uFlat: { value: new THREE.Color("#7f8a6a") }, uCoral: { value: new THREE.Color("#8a6a5e") }, uFoam: { value: new THREE.Color("#f6ead0") },
      uOpacity: { value: 0.9 }, uGrow: { value: 1 }, uSurf: { value: 1 },
    };
    this.reefMat = new THREE.ShaderMaterial({
      uniforms: this.reefU, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
      vertexShader: /* glsl */`
        attribute float aR, aAng; attribute vec4 aSeed;   // seed, kind, length, width
        uniform float uGrow;
        varying float vR, vKind, vSeed, vL2; varying vec3 vW; varying vec2 vL;
        float hh(float x){ return fract(sin(x * 91.17) * 43758.5); }
        void main(){
          // irregular outline: per-reef wobble of the rim
          float wob = 1.0 + (sin(aAng * 2.0 + aSeed.x * 7.0) * 0.2 + sin(aAng * 3.0 + aSeed.x * 4.1) * 0.14 + sin(aAng * 5.0 + aSeed.x * 3.0) * 0.08) * aR;
          vec3 p = vec3(position.x * wob, 0.0, position.z * wob);
          vec4 o = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float d = distance(o.xyz, cameraPosition);
          float g = clamp(d / 900.0, 1.0, 2.2) * uGrow;
          vec4 w = modelMatrix * instanceMatrix * vec4(p * vec3(g, 1.0, g), 1.0);
          vW = w.xyz; vR = aR * wob; vKind = aSeed.y; vSeed = aSeed.x; vL = position.xz * wob; vL2 = aSeed.z;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */`
        uniform float uTime, uFogNear, uFogFar, uOpacity, uSurf;
        uniform vec3 uSunDir, uSunCol, uAmb, uCam, uFogCol, uLagoon, uFlat, uCoral, uFoam, uSpecDir, uSpecCol;
        varying float vR, vKind, vSeed, vL2; varying vec3 vW; varying vec2 vL;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
          return mix(mix(h(i),h(i+vec2(1,0)),u.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x), u.y); }
        void main(){
          float r = vR;
          float px = max(length(fwidth(vW.xz)), 1e-3);
          float nn = n2(vW.xz * 1.3 + vSeed) * 0.6 + n2(vW.xz * 4.1) * 0.4;
          vec3 coral = mix(uFlat, uCoral, smoothstep(0.45, 0.75, n2(vW.xz * 2.2 + vSeed * 3.0)));
          float big = smoothstep(2.5, 7.0, vL2);
          float lag = (vKind > 1.5) ? 0.0 : (1.0 - smoothstep(0.2, 0.55, r + (nn - 0.5) * 0.35)) * big;
          vec3 col = mix(mix(uLagoon, coral, 0.55) * (0.88 + 0.25 * nn), uLagoon * 1.04, lag * (vKind < 0.5 ? 0.4 : 0.85));
          col = mix(col, coral * (0.9 + 0.2 * nn), smoothstep(0.55, 0.8, r) * (1.0 - smoothstep(0.85, 0.98, r)) * 0.6);
          // ribbon reefs: a dark seaward spur-and-groove edge
          col = mix(col, coral * 0.72, smoothstep(0.6, 0.9, r) * step(vKind, 0.5) * 0.5);
          col *= uAmb * 0.9 + uSunCol * 0.48;
          // breaking surf on the crest (windward = east for the GBR; west for Ningaloo), lapping in time
          float wind = vKind > 1.5 ? -vL.x : vL.x;
          float crest = smoothstep(0.78, 0.88, r) * (1.0 - smoothstep(0.9, 0.98, r)) * smoothstep(-0.2, 0.25, wind / max(length(vL), 1e-3));
          float lap = 0.55 + 0.45 * sin(uTime * 1.8 - r * 14.0 + vSeed * 6.0 + vW.z * 0.3);
          col = mix(col, uFoam * (uAmb + uSunCol * 0.65), crest * lap * 0.65 * uSurf * (1.0 - smoothstep(0.5, 3.0, px)));
          // a glint
          vec3 V = normalize(uCam - vW), H = normalize(normalize(uSpecDir) + V);
          col += uSpecCol * pow(max(H.y, 0.0), 120.0) * 0.12;
          float alpha = (1.0 - smoothstep(0.86, 1.0, r)) * uOpacity;
          alpha = max(alpha, crest * lap * 0.45 * uSurf);
          col = mix(col, uFogCol, smoothstep(uFogNear, uFogFar, length(vW - uCam)));
          gl_FragColor = vec4(col, alpha * (0.75 + 0.25 * smoothstep(0.0, 0.3, 1.0 - r)));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    // two meshes (east, west) so the frustum can drop one
    this.reefMeshes = [];
    for (const west of [false, true]) {
      const list = []; for (let i = 0; i < n; i++) if ((R[i * 6] < 135) === west) list.push(i);
      if (!list.length) continue;
      const gg = g.clone();
      const att = new Float32Array(list.length * 4);
      const im = new THREE.InstancedMesh(gg, this.reefMat, list.length);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), s = new THREE.Vector3(), p = new THREE.Vector3();
      list.forEach((i, j) => {
        const [x, z] = toXZ(R[i * 6], R[i * 6 + 1]), L = R[i * 6 + 2], Wd = Math.max(0.5, R[i * 6 + 3]), a = (R[i * 6 + 4] * Math.PI) / 180;
        q.setFromAxisAngle(up, a); s.set(L, 1, Wd); p.set(x, 0.018, z); m4.compose(p, q, s); im.setMatrixAt(j, m4);
        att[j * 4] = hash2(i, 17) * 10; att[j * 4 + 1] = R[i * 6 + 5]; att[j * 4 + 2] = L; att[j * 4 + 3] = Wd;
      });
      gg.setAttribute("aSeed", new THREE.InstancedBufferAttribute(att, 4));
      im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.boundingSphere.radius += 30;
      im.renderOrder = 1; im.castShadow = false; im.receiveShadow = false;
      this.scene.add(im); this.reefMeshes.push(im);
    }
    this.reefTris = (idx.length / 3) * n;
  }

  // ---------- static coastal props ----------
  props(kit, S, far = kit) {
    const T = this.T, P = S.water || {}, rnd = mulberry(8080), counts = {};
    const fadeK = P.propFadeKm || 520;
    const groundY = (x, z) => Math.max(0.02, meshHeight(T, x, z));
    // lighthouses on the headland, a little inland of the grid coast
    if (P.lighthouses !== false) {
      counts.lighthouses = 0;
      const geos = {};
      for (const [name, lon, lat, col, band] of LIGHTHOUSES) {
        const [x0, z0] = toXZ(lon, lat), s = this.snap(x0, z0, -0.9, 14);
        if (!s || s.err > 40) continue;
        const key = (col || "") + (band || ""); geos[key] = geos[key] || lighthouseGeo(col || "#f6f3ec", band);
        far.add({ geo: geos[key], x: s.x, y: groundY(s.x, s.z) - 0.02, z: s.z, rot: Math.atan2(s.nx, s.nz), s: 1.6, ref: 90, max: 4.5, fade: Math.max(fadeK * 2.2, 900) });
        counts.lighthouses++;
      }
    }
    if (P.surfClubs !== false) {
      counts.surfClubs = 0; const g = surfClubGeo();
      for (const [name, lon, lat] of SURF_CLUBS) {
        const [x0, z0] = toXZ(lon, lat), s = this.snap(x0, z0, -0.35, 10); if (!s) continue;
        kit.add({ geo: g, x: s.x, y: groundY(s.x, s.z) - 0.01, z: s.z, rot: Math.atan2(s.nx, s.nz), s: 1.8, ref: 90, max: 3, fade: fadeK });
        counts.surfClubs++;
      }
    }
    if (P.jetties !== false) {
      counts.jetties = 0; const g = jettyGeo(), end = jettyEndGeo();
      for (const [name, lon, lat, len, hd] of JETTIES) {
        const [x0, z0] = toXZ(lon, lat), s = this.snap(x0, z0, -0.2, 10); if (!s) continue;
        const rot = hd !== null ? Math.PI - (hd * Math.PI) / 180 : Math.atan2(s.nx, s.nz);   // compass heading -> world (+z is south)
        // the jetty runs from the beach out over the water: anchor at the root, deck at sea level + a little
        const y = 0.05;
        kit.add({ geo: g, x: s.x, y, z: s.z, rot, s: 1.6, sz: len / 1.6, sx: 1.2, ref: 90, max: 2.5, fade: fadeK });
        const ex = s.x + Math.sin(rot) * len, ez = s.z + Math.cos(rot) * len;
        if (len > 2) kit.add({ geo: end, x: ex, y, z: ez, rot, s: 1.6, ref: 90, max: 2.5, fade: fadeK });
        counts.jetties++;
      }
    }
    if (P.marinas !== false) {
      counts.marinas = 0; const g = marinaGeo();
      for (const [name, lon, lat] of MARINAS) {
        const [x0, z0] = toXZ(lon, lat), s = this.snap(x0, z0, 0.9, 10); if (!s) continue;
        kit.add({ geo: g, x: s.x, y: 0.0, z: s.z, rot: Math.atan2(s.nx, s.nz), s: 1.8, ref: 90, max: 2.5, fade: fadeK, bob: 0.004 });
        counts.marinas++;
      }
    }
    if (P.seals !== false && (S.wildlife?.enabled !== false)) {
      counts.sealColonies = 0; const g = sealsGeo(), k = S.wildlife?.seals ?? 1;
      if (k > 0) for (const [name, lon, lat] of SEALS) {
        const [x0, z0] = toXZ(lon, lat), s = this.snap(x0, z0, 0.6, 12); if (!s) continue;
        kit.add({ geo: g, x: s.x, y: 0.0, z: s.z, rot: rnd() * 6.28, s: 1.6 * (S.wildlife?.scale ?? 1), ref: 80, max: 3, fade: fadeK * 0.9 });
        counts.sealColonies++;
      }
    }
    // mangrove clumps along the tropical coast, on the grid coastline
    const mk = P.mangroves ?? 1;
    if (mk > 0) {
      const geos = [0, 1, 2].map((i) => mangroveGeo(60 + i)); let nM = 0;
      const G = T.G, nx = G.nx, sd = this.sd;
      for (let j = 0; j < G.ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
        const k = j * nx + i, w = this.mangroveW[k]; if (w < 0.35) continue;
        // coast crossings on this cell's right and down edges
        for (const q of [k + 1, k + nx]) {
          if ((sd[k] > 0) === (sd[q] > 0)) continue;
          for (let t = 0; t < 2; t++) {
            if (rnd() > w * 0.9 * mk) continue;
            const f = sd[k] / (sd[k] - sd[q]) + (rnd() - 0.5) * 0.5;
            const x = T.X[k] + (T.X[q] - T.X[k]) * f + (rnd() - 0.5) * 3, z = T.Z[k] + (T.Z[q] - T.Z[k]) * f + (rnd() - 0.5) * 3;
            const s = this.seaKm(x, z); if (s > 0.6 || s < -1.6) continue;
            kit.add({ geo: geos[Math.floor(rnd() * 3)], x, y: Math.max(0.0, meshHeight(T, x, z)) - 0.03, z, rot: rnd() * 6.28, s: 0.9 + rnd() * 0.6, ref: 140, max: 1.8, fade: fadeK * 0.85 });
            nM++;
          }
        }
      }
      counts.mangroves = nM;
    }
    // coral cays
    if (P.cays !== false) {
      counts.cays = 0;
      const geos = [0, 1, 2, 3].map((i) => cayGeo(70 + i));
      for (const [name, lon, lat] of this.W.cays || []) {
        const [x, z] = toXZ(lon, lat); if (this.seaKm(x, z) < 0.5) continue;
        far.add({ geo: geos[Math.floor(rnd() * 4)], x, y: 0.0, z, rot: rnd() * 6.28, s: name ? 2.2 : 1.5, ref: 120, max: 4, fade: 1600 });
        counts.cays++;
      }
    }
    // small islands (Natural Earth minor islands): a green / scrub top with a sand rim and rocky skirt
    if (P.islands !== false) {
      counts.islands = 0;
      for (const ring of this.W.islands || []) {
        const geo = this._islandGeo(ring); if (!geo) continue;
        far.add({ geo: geo.g, x: geo.cx, y: 0, z: geo.cz, rot: 0, s: 1, ref: 1e6, max: 1, fade: 3500 });
        counts.islands++;
      }
    }
    return counts;
  }

  _islandGeo(ring) {
    const pts = ring.map(([lo, la]) => toXZ(lo, la));
    let cx = 0, cz = 0; for (const p of pts) { cx += p[0]; cz += p[1]; } cx /= pts.length; cz /= pts.length;
    let area = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }
    area = Math.abs(area) / 2; if (area < 0.05) return null;
    const v2 = pts.map(([x, z]) => new THREE.Vector2(x - cx, z - cz));
    if (THREE.ShapeUtils.isClockWise(v2)) v2.reverse();
    const tris = THREE.ShapeUtils.triangulateShape(v2, []);
    const lat = toLonLat(cx, cz)[1];
    const h = Math.min(1.1, 0.25 + Math.sqrt(area) * 0.18);
    const top = lat > -24 ? "#7f9a62" : lat > -34 ? "#a3a070" : "#8f9a6a", sand = "#ece0bc", rock = "#9a8a74";
    const pos = [];
    // top: slightly inset so the sand rim slopes down to the water
    const inset = v2.map((p) => p.clone().multiplyScalar(0.86));
    for (const [a, b, c] of tris) for (const i of [a, c, b]) pos.push(inset[i].x, h, inset[i].y);
    const nTop = pos.length / 3;
    const n = v2.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, A = inset[i], B = inset[j], C = v2[i], D = v2[j];
      // sand slope (inset top edge -> waterline)
      pos.push(A.x, h, A.y, C.x, 0.03, C.y, B.x, h, B.y, B.x, h, B.y, C.x, 0.03, C.y, D.x, 0.03, D.y);
      // rocky skirt below the waterline
      pos.push(C.x, 0.03, C.y, C.x * 1.05, -0.4, C.y * 1.05, D.x, 0.03, D.y, D.x, 0.03, D.y, C.x * 1.05, -0.4, C.y * 1.05, D.x * 1.05, -0.4, D.y * 1.05);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    paint(g, (x, y) => (y > h - 0.01 ? top : y > 0 ? sand : rock));
    // flip faces whose normals point down (winding of the triangulation)
    const parts = [g];
    if (area > 3) { const rnd = mulberry(Math.round(cx * 13 + cz * 7)); for (let i = 0; i < Math.min(6, area / 3); i++) { const p = inset[Math.floor(rnd() * n)].clone().multiplyScalar(0.5); parts.push(paint(ico(0.35 + rnd() * 0.3, p.x, h + 0.2, p.y, 1.2, 0.7, 1.2), lat > -24 ? "#4f7a45" : "#6f8058")); } }
    const out = mergeAll(parts);
    // move into world space around the centroid (StaticKit adds the anchor)
    return { g: out, cx, cz };
  }

  apply(S) {
    const P = S.water || {}, tu = this.T.uniforms, ou = this.ocean.uniforms;
    tu.uCoastOn.value = P.coastDetail === false ? 0 : 1;
    tu.uBeach.value = P.beaches ?? 1; tu.uBeachKm.value = P.beachKm ?? 0.8; tu.uCliff.value = P.cliffs ?? 1; tu.uMangrove.value = P.mangroves ?? 1;
    tu.uSandCol.value.set(P.sandColour || "#efe2bc"); tu.uWetSandCol.value.set(P.wetSandColour || "#c9b48a");
    tu.uCliffCol.value.set(P.cliffColour || "#9c7d5e"); tu.uMangroveCol.value.set(P.mangroveColour || "#4d6a45");
    ou.uCoastOn.value = P.coastDetail === false ? 0 : 1; ou.uReefOn.value = P.reefLayer === false ? 0 : 1;
    ou.uPlatform.value = P.rockPlatforms ?? 0.8; ou.uTurbid.value = P.turbidWater ?? 0.5; ou.uReefHalo.value = P.reefHalo ?? 1;
    ou.uPlatformCol.value.set(P.platformColour || "#a89a84"); ou.uTurbidCol.value.set(P.turbidColour || "#7f9a7a");
    const ru = this.reefU;
    ru.uOpacity.value = P.reefPatches ?? 0.9; ru.uSurf.value = P.reefSurf ?? 1;
    ru.uLagoon.value.set(P.reefLagoonColour || "#6fc2b5"); ru.uFlat.value.set(P.reefFlatColour || "#7f8a6a"); ru.uCoral.value.set(P.reefCoralColour || "#8a6a5e"); ru.uFoam.value.set(S.palette.foam || "#f6ead0");
    for (const m of this.reefMeshes) m.visible = (P.reefPatches ?? 0.9) > 0 && P.reefLayer !== false;
  }
}
