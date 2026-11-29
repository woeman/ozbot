// --- water agent ---
// Main rivers as flowing water: one ribbon mesh (rivers + estuaries + coastal lagoons) with scrolling ripples,
// sun glints and soft banks, widening downstream and fading into the sea at the mouth. Rivers sit in a gently
// carved valley with a green riparian band (written into terrain.water, applied by terrain.js), lined with
// river red gums, weirs / locks and paddle-steamer wharves (StaticKit items).
// Data: window.OZ_WATER.rivers (tools/build_water.py, Natural Earth 10m centerlines, public domain).
import * as THREE from "three";
import { toXZ, toLonLat, mulberry, hash2 } from "./geo.js";
import { meshHeight, fieldAt } from "./waterkit.js";
import { redGumGeo, weirGeo, steamerJettyGeo } from "./watermodels.js";

const STEP = 1.2;   // km between ribbon samples
// class -> [half width at the mouth (km, close zoom), carve depth, riparian radius km, riparian weight]
const CLS = { 1: [0.62, 0.34, 10, 0.85], 2: [0.46, 0.24, 7.5, 0.65], 3: [0.32, 0.15, 5.5, 0.45] };
// estuaries, harbours and coastal lagoons the 6 km grid cannot hold: [name, half width km, flow, line]
export const ESTUARIES = [
  ["Port Jackson", 1.3, 0, [[151.0, -33.826], [151.06, -33.836], [151.12, -33.843], [151.17, -33.848], [151.2, -33.853], [151.215, -33.857], [151.235, -33.856], [151.255, -33.847], [151.272, -33.838], [151.29, -33.833], [151.31, -33.834]]],
  ["North Harbour", 0.55, 0, [[151.258, -33.846], [151.268, -33.825], [151.278, -33.807], [151.287, -33.8]]],
  ["Broken Bay", 0.9, 0, [[151.2, -33.53], [151.25, -33.55], [151.3, -33.57], [151.33, -33.575]]],
  ["Pittwater", 0.55, 0, [[151.305, -33.575], [151.31, -33.61], [151.305, -33.65]]],
  ["Derwent estuary", 1.1, 0, [[147.21, -42.76], [147.27, -42.81], [147.32, -42.86], [147.36, -42.92], [147.39, -42.98], [147.41, -43.04], [147.43, -43.1]]],
  ["Tamar estuary", 0.8, 0, [[147.13, -41.43], [147.05, -41.35], [146.96, -41.24], [146.88, -41.14], [146.82, -41.06]]],
  ["Swan estuary", 0.9, 0, [[115.89, -31.955], [115.86, -31.968], [115.83, -31.99], [115.8, -32.012], [115.77, -32.03], [115.745, -32.045]]],
  ["Peel Inlet", 1.6, 0, [[115.72, -32.55], [115.74, -32.6], [115.72, -32.66], [115.7, -32.72]]],
  ["Coorong", 0.9, 0, [[138.95, -35.55], [139.1, -35.63], [139.25, -35.74], [139.4, -35.88], [139.53, -36.0], [139.66, -36.13], [139.78, -36.26]]],
  ["Gippsland Lakes", 1.6, 0, [[147.1, -38.06], [147.25, -38.0], [147.4, -37.95], [147.6, -37.9], [147.78, -37.88], [147.95, -37.88]]],
  ["Lake Macquarie", 2.0, 0, [[151.6, -32.98], [151.62, -33.05], [151.6, -33.12], [151.57, -33.15]]],
  ["Tuggerah Lake", 1.4, 0, [[151.48, -33.27], [151.5, -33.32]]],
  ["Lake Illawarra", 1.5, 0, [[150.83, -34.51], [150.86, -34.55]]],
  ["Botany Bay", 1.6, 0, [[151.15, -33.98], [151.2, -34.0], [151.23, -34.0]]],
  ["Port Hacking", 0.5, 0, [[151.08, -34.06], [151.13, -34.07], [151.17, -34.075]]],
  ["Moreton Bay rivers", 0.45, 1, [[153.04, -27.47], [153.08, -27.44], [153.12, -27.42], [153.16, -27.39]]],
  ["Noosa River", 0.5, 1, [[153.0, -26.33], [153.06, -26.38], [153.09, -26.39]]],
  ["Hinchinbrook Channel", 0.8, 0, [[146.18, -18.25], [146.22, -18.4], [146.27, -18.53]]],
  ["Port Hedland creek", 0.5, 0, [[118.58, -20.33], [118.6, -20.31]]],
];
// weirs and locks: [name, lon, lat]
const WEIRS = [
  ["Goolwa Barrage", 138.81, -35.53], ["Lock 1 Blanchetown", 139.61, -34.35], ["Lock 2", 139.85, -34.14], ["Lock 3 Overland Corner", 140.33, -34.17],
  ["Lock 4", 140.58, -34.35], ["Lock 5 Renmark", 140.76, -34.21], ["Lock 6", 140.92, -34.0], ["Lock 7 Rufus", 141.07, -34.04], ["Lock 8", 141.3, -34.11],
  ["Lock 9 Kulnine", 141.6, -34.2], ["Lock 10 Wentworth", 141.92, -34.11], ["Lock 11 Mildura", 142.15, -34.18], ["Euston Weir", 142.74, -34.58],
  ["Torrumbarry Weir", 144.47, -35.98], ["Yarrawonga Weir", 145.99, -36.0], ["Hume Dam", 147.03, -36.11], ["Menindee", 142.42, -32.39],
  ["Bourke Weir", 145.94, -30.09], ["Maude Weir", 144.3, -34.48], ["Balranald Weir", 143.56, -34.64], ["Gogeldrie Weir", 146.28, -34.6],
  ["Burrinjuck", 148.6, -35.0], ["Lake Argyle Dam", 128.74, -16.12], ["Kununurra Diversion", 128.73, -15.79], ["Burdekin Falls Dam", 146.65, -20.65],
  ["Wivenhoe Dam", 152.62, -27.39], ["Fitzroy Barrage", 150.51, -23.37], ["Mundaring Weir", 116.16, -31.96],
];
const WHARVES = [["Echuca", 144.753, -36.122], ["Mannum", 139.305, -34.914], ["Mildura", 142.16, -34.18], ["Swan Hill", 143.56, -35.34], ["Renmark", 140.75, -34.17], ["Goolwa", 138.78, -35.5], ["Murray Bridge", 139.27, -35.12]];

export class Rivers {
  constructor(scene, terrain, ocean) {
    this.scene = scene; this.T = terrain; this.ocean = ocean;
    const W = window.OZ_WATER || { rivers: [] };
    this.rivers = W.rivers.map((r) => ({ name: r.n, cls: r.c, tint: r.t, mouth: r.m, flow: 1, pts: r.p.map(([lo, la]) => toXZ(lo, la)) }));
    for (const [name, hw, flow, line] of ESTUARIES) this.rivers.push({ name, cls: 0, tint: 0, mouth: 0, flow, hw, estuary: true, pts: line.map(([lo, la]) => toXZ(lo, la)) });
    this._field();
    // the terrain reads this in updateHeights / updateColours
    terrain.water = { carve: this.carve, tint: this.tint, col: new THREE.Color() };
    const ou = ocean.uniforms;
    this.u = {
      uTime: { value: 0 }, uWidthMul: { value: 1 }, uFlow: { value: 1 }, uGlint: { value: 1 }, uOpacity: { value: 0.95 },
      uClear: { value: new THREE.Color("#5d9fa6") }, uMurky: { value: new THREE.Color("#7f977f") }, uTrop: { value: new THREE.Color("#5f9a90") }, uBank: { value: new THREE.Color("#a8b48a") },
      uSunDir: ou.uSunDir, uSunCol: ou.uSunCol, uAmb: ou.uAmb, uSpecDir: ou.uSpecDir, uSpecCol: ou.uSpecCol, uCam: ou.uCam,
      uFogCol: ou.uFogCol, uFogNear: ou.uFogNear, uFogFar: ou.uFogFar,
    };
    this.mat = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6,
      vertexShader: /* glsl */`
        attribute vec2 aN; attribute vec4 aW; attribute vec2 aE;   // aW: side, s (km), half width, tint ; aE: alpha, flow
        uniform float uWidthMul;
        varying vec3 vW; varying float vSide, vS, vTint, vA, vFlow, vHW;
        void main(){
          vec3 p = position + vec3(aN.x, 0.0, aN.y) * aW.x * aW.z * uWidthMul;
          vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
          vSide = aW.x; vS = aW.y; vTint = aW.w; vA = aE.x; vFlow = aE.y; vHW = aW.z * uWidthMul;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */`
        uniform float uTime, uFlow, uGlint, uOpacity, uFogNear, uFogFar;
        uniform vec3 uClear, uMurky, uTrop, uBank, uSunDir, uSunCol, uAmb, uSpecDir, uSpecCol, uCam, uFogCol;
        varying vec3 vW; varying float vSide, vS, vTint, vA, vFlow, vHW;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
          return mix(mix(h(i),h(i+vec2(1,0)),u.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x), u.y); }
        void main(){
          float u = vSide, au = abs(u);
          float px = max(fwidth(vS), 1e-3);                     // km per pixel along the river
          vec3 base = vTint < 0.5 ? uClear : (vTint < 1.5 ? uMurky : uTrop);
          float deep = 1.0 - au * au;
          vec3 col = mix(mix(base, uBank, 0.3), base * 0.78, smoothstep(0.0, 0.55, deep));
          // flowing ripples: noise stretched along the flow and scrolling downstream; tidal water just drifts
          float t = uTime * uFlow * (0.15 + 0.85 * vFlow);
          float sc = 1.0 / max(vHW, 0.2);
          float a1 = 1.0 - smoothstep(0.3, 0.9, px * 1.6), a2 = 1.0 - smoothstep(0.3, 0.9, px * 4.5);
          float r1 = n2(vec2(vS * 1.6 - t * 1.1, u * 1.8 + vS * 0.21));
          float r2 = n2(vec2(vS * 4.5 - t * 2.4, u * 4.0 - 7.0 + vS * 0.5));
          float rip = (r1 - 0.5) * a1 * 0.7 + (r2 - 0.5) * a2 * 0.5;
          col *= 1.0 + rip * 0.22;
          // lighting: diffuse from the hemisphere + sun, a rippled normal for the sun / moon glint
          vec3 N = normalize(vec3(rip * 0.5 * a1, 1.0, (r2 - 0.5) * 0.4 * a2));
          vec3 V = normalize(uCam - vW);
          col *= uAmb + uSunCol * (0.4 + 0.4 * max(dot(N, normalize(uSunDir)), 0.0));
          float NV = max(dot(vec3(0.0, 1.0, 0.0), V), 0.0);
          float fres = 0.04 + 0.96 * pow(1.0 - NV, 4.0);
          col = mix(col, mix(uAmb * 1.4, uFogCol, 0.5), clamp(fres * 0.5, 0.0, 0.45));
          vec3 H = normalize(normalize(uSpecDir) + V);
          float spec = pow(max(dot(N, H), 0.0), 90.0) * 1.4;
          float gl = smoothstep(0.8, 0.95, r2 * 0.55 + r1 * 0.45) * a2 * (1.0 - au) * uGlint;
          col += uSpecCol * vec3(1.0, 0.96, 0.88) * (spec * 0.2 + gl * 0.12 * (0.4 + 0.6 * max(uSpecDir.y, 0.0)));
          // dark wet edge and a pale sandy rim at the bank
          col = mix(col, col * 0.72, smoothstep(0.7, 0.86, au) * (1.0 - smoothstep(0.86, 0.97, au)));
          float alpha = (1.0 - smoothstep(0.9, 1.0, au)) * vA * uOpacity;
          col = mix(col, uFogCol, smoothstep(uFogNear, uFogFar, length(vW - uCam)));
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), this.mat);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 2;
    scene.add(this.mesh);
    this.tris = 0; this.samples = [];
  }

  // per grid vertex: carve depth (km) and riparian tint weight from the distance to the main rivers
  _field() {
    const T = this.T, G = T.G, N = T.N, nx = G.nx;
    this.carve = new Float32Array(N); this.tint = new Float32Array(N);
    for (const r of this.rivers) {
      if (r.estuary) continue;
      const [, depth, rad, wt] = CLS[r.cls];
      const pts = r.pts; let L = 0;
      const tot = pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, az] = pts[i], [bx, bz] = pts[i + 1], l = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(l / 2));
        for (let s = 0; s < n; s++) {
          const x = ax + ((bx - ax) * s) / n, z = az + ((bz - az) * s) / n; L += l / n;
          const grow = 0.45 + 0.55 * Math.sqrt(Math.min(1, L / Math.max(tot, 1)));   // bigger downstream
          const ci = Math.round((x - T.x0) / T.dx), cj = Math.round((z - T.z0) / T.dz), rc = Math.ceil(rad / 5.5) + 1;
          for (let jj = cj - rc; jj <= cj + rc; jj++) for (let ii = ci - rc; ii <= ci + rc; ii++) {
            if (ii < 0 || jj < 0 || ii >= nx || jj >= G.ny) continue;
            const k = jj * nx + ii; if (G.mask[k] < 200) continue;
            const d = Math.hypot(T.X[k] - x, T.Z[k] - z);
            const rr = rad * grow * (0.8 + 0.4 * hash2(ii, jj));
            if (d < rr) { const q = 1 - d / rr; this.tint[k] = Math.max(this.tint[k], q * q * (3 - 2 * q) * wt); }
            if (d < 7.5) { const q = 1 - d / 7.5; this.carve[k] = Math.max(this.carve[k], q * q * depth * grow); }
          }
        }
      }
    }
  }

  // ribbon (after the terrain heights are final, since the valleys are carved into them)
  rebuild(S) {
    const T = this.T, sd = this.ocean.shore, P = S.water || {};
    const pos = [], an = [], aw = [], ae = [], idx = [];
    this.samples = [];
    const seaKm = (x, z) => fieldAt(T, sd, x, z);
    for (const r of this.rivers) {
      if (r.estuary && P.estuaries === false) continue;
      // resample
      let pts = [];
      for (let i = 0; i < r.pts.length - 1; i++) {
        const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / STEP));
        for (let s = 0; s < n; s++) pts.push([ax + ((bx - ax) * s) / n, az + ((bz - az) * s) / n]);
      }
      pts.push(r.pts[r.pts.length - 1]);
      if (pts.length < 2) continue;
      // reach the sea at the mouth: continue along the last heading until clearly offshore
      let mouthAt = -1;
      if (r.mouth || r.estuary) {
        const a = pts[pts.length - 2], b = pts[pts.length - 1]; let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
        // find the first point already at sea; trim after it
        for (let i = 0; i < pts.length; i++) if (seaKm(pts[i][0], pts[i][1]) > 0.3) { mouthAt = i; break; }
        if (mouthAt >= 0) pts = pts.slice(0, Math.min(pts.length, mouthAt + 3));
        else if (r.mouth) {
          for (let k = 1; k < 14; k++) { const q = [b[0] + dx * STEP * k, b[1] + dz * STEP * k]; pts.push(q); if (seaKm(q[0], q[1]) > 1.0) break; }
        }
      }
      const n = pts.length, cum = [0];
      for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const Ltot = cum[n - 1];
      const [hwMouth] = r.estuary ? [r.hw] : CLS[r.cls];
      const base = pos.length / 3;
      const sx = [], sz = [], sy = [], sw = [];
      for (let i = 0; i < n; i++) {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
        let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
        const nX = -dz, nZ = dx;
        const f = cum[i] / Math.max(Ltot, 1);
        let hw = r.estuary ? hwMouth * (0.75 + 0.25 * Math.sin(cum[i] * 0.7 + r.name.length)) : hwMouth * (0.32 + 0.68 * Math.sqrt(f));
        const sk = seaKm(pts[i][0], pts[i][1]);
        // flare into an estuary over the last few km before the coast
        if (r.mouth || r.estuary) hw *= 1 + 1.4 * Math.max(0, 1 - Math.abs(sk + 2) / 6);
        // height: the highest ground across the channel, so the ribbon never sinks into a bank
        let y = -1e9;
        for (const o of [-1, -0.5, 0, 0.5, 1]) y = Math.max(y, meshHeight(T, pts[i][0] + nX * hw * o * 1.4, pts[i][1] + nZ * hw * o * 1.4));
        y = Math.max(0.03, y) + 0.16;   // above the farm tiles and paddock fences' feet
        // alpha: thin in at the source, fade into the sea past the coastline
        let A = Math.min(1, cum[i] / 6 + (r.estuary ? 1 : 0.2));
        if (sk > 0) A *= 1 - Math.min(1, sk / 2.5);
        if (r.estuary) A *= Math.min(1, cum[i] / 1.5 + 0.3) * Math.min(1, (Ltot - cum[i]) / 1.5 + (sk > -1 ? 1 : 0.3));
        for (const side of [-1, 1]) { pos.push(pts[i][0], y, pts[i][1]); an.push(nX, nZ); aw.push(side, cum[i], hw, r.tint); ae.push(A, r.flow); }
        if (i > 0) { const p = base + (i - 1) * 2; idx.push(p, p + 1, p + 2, p + 1, p + 3, p + 2); }
        sx.push(pts[i][0]); sz.push(pts[i][1]); sy.push(y); sw.push(hw);
      }
      this.samples.push({ r, x: sx, z: sz, y: sy, w: sw, s: cum });
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aN", new THREE.Float32BufferAttribute(an, 2));
    g.setAttribute("aW", new THREE.Float32BufferAttribute(aw, 4));
    g.setAttribute("aE", new THREE.Float32BufferAttribute(ae, 2));
    g.setIndex(idx);
    this.mesh.geometry.dispose(); this.mesh.geometry = g;
    this.tris = idx.length / 3;
  }

  // a stretch of river (centre line) around a lon/lat, for boats: { x, z, y, L, h }
  stretch(name, lon, lat, halfKm) {
    const [px, pz] = toXZ(lon, lat);
    let best = null, bd = 1e9, bi = 0;
    for (const s of this.samples) {
      if (name && s.r.name !== name) continue;
      for (let i = 0; i < s.x.length; i++) { const d = (s.x[i] - px) ** 2 + (s.z[i] - pz) ** 2; if (d < bd) { bd = d; best = s; bi = i; } }
    }
    if (!best || bd > 30 * 30) return null;
    const s0 = best.s[bi];
    const out = { x: [], z: [], y: [], w: [] };
    for (let i = 0; i < best.x.length; i++) if (Math.abs(best.s[i] - s0) <= halfKm) { out.x.push(best.x[i]); out.z.push(best.z[i]); out.y.push(best.y[i]); out.w.push(best.w[i]); }
    return out.x.length > 2 ? out : null;
  }

  // static riverside props: red gums, weirs and locks, paddle-steamer wharves
  props(kit, S) {
    const T = this.T, G = T.G, P = S.water || {}, rnd = mulberry(5150);
    const gums = [0, 1, 2, 3].map((i) => redGumGeo(300 + i)), weir = weirGeo(), wharf = steamerJettyGeo();
    const dens = P.redGums ?? 1, fadeK = P.propFadeKm || 520;
    let nG = 0;
    const urbanAt = (x, z) => { const k = T.indexAt(x, z); return k < 0 ? 1 : T.aUrban[k]; };
    for (const s of this.samples) {
      if (s.r.estuary || dens <= 0) continue;
      const spacing = 2.6 / dens;
      let next = rnd() * spacing;
      for (let i = 1; i < s.x.length; i++) {
        if (s.s[i] < next) continue;
        next = s.s[i] + spacing * (0.6 + rnd() * 0.8);
        const dx = s.x[i] - s.x[i - 1], dz = s.z[i] - s.z[i - 1], l = Math.hypot(dx, dz) || 1, nX = -dz / l, nZ = dx / l;
        for (const side of [-1, 1]) {
          if (rnd() < 0.25) continue;
          const off = s.w[i] * 1.9 + 0.35 + rnd() * 1.6;
          const x = s.x[i] + nX * side * off + (rnd() - 0.5) * 0.6, z = s.z[i] + nZ * side * off + (rnd() - 0.5) * 0.6;
          const k = T.indexAt(x, z); if (k < 0 || G.mask[k] < 220 || T.lakeType[k] || urbanAt(x, z) > 0.3) continue;
          const y = meshHeight(T, x, z); if (y < 0.05) continue;
          const trop = s.r.tint === 2;
          kit.add({ geo: gums[Math.floor(rnd() * 4)], x, y: y - 0.02, z, rot: rnd() * 6.28, s: 0.75 + rnd() * 0.5, ref: 140, max: 1.7, fade: fadeK, color: trop ? new THREE.Color(0.85, 1.05, 0.9) : null });
          nG++;
        }
      }
    }
    let nW = 0;
    if (P.weirs !== false) {
      for (const [name, lon, lat] of WEIRS) {
        const st = this.stretch(null, lon, lat, 2); if (!st) continue;
        const m = Math.floor(st.x.length / 2), dx = st.x[m + 1] - st.x[m - 1], dz = st.z[m + 1] - st.z[m - 1];
        kit.add({ geo: weir, x: st.x[m], y: st.y[m] - 0.03, z: st.z[m], rot: Math.atan2(dx, dz), s: 1, sx: Math.max(1, st.w[m] * 2.2), ref: 140, max: 2.5, fade: fadeK * 1.1 });
        nW++;
      }
      for (const [name, lon, lat] of WHARVES) {
        const st = this.stretch("Murray", lon, lat, 2); if (!st) continue;
        const m = Math.floor(st.x.length / 2), dx = st.x[m + 1] - st.x[m - 1], dz = st.z[m + 1] - st.z[m - 1], l = Math.hypot(dx, dz) || 1;
        const off = st.w[m] * 1.2 + 0.2, x = st.x[m] - (dz / l) * off, z = st.z[m] + (dx / l) * off;
        kit.add({ geo: wharf, x, y: st.y[m] - 0.02, z, rot: Math.atan2(dx, dz) + Math.PI / 2, s: 1.4, ref: 140, max: 2.5, fade: fadeK * 1.1 });
      }
    }
    return { redGums: nG, weirs: nW };
  }

  apply(S) {
    const P = S.water || {}, u = this.u;
    u.uClear.value.set(P.riverColour || S.palette.river || "#5d9fa6"); u.uMurky.value.set(P.murkyColour || "#7f977f"); u.uTrop.value.set(P.tropicalColour || "#5f9a90");
    u.uBank.value.set(P.bankColour || "#a8b48a");
    u.uFlow.value = P.riverFlow ?? 1; u.uGlint.value = P.riverGlints ?? 1; u.uOpacity.value = P.rivers === false ? 0 : (P.riverOpacity ?? 0.95);
    this.mesh.visible = P.rivers !== false;
  }
  update(dist, S, time) {
    const P = S.water || {};
    this.u.uTime.value = time;
    this.u.uWidthMul.value = (P.riverWidth ?? 1) * THREE.MathUtils.clamp(Math.pow(dist / 120, P.riverGrowth ?? 0.85), 1.0, 7);
  }
}
