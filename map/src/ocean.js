import * as THREE from "three";
import { KX, KZ, LONC, LATC } from "./geo.js";

// Stylised animated sea, one draw call.
// Data texture: R = sqrt(depth / 6000 m) (blurred), G = seaKm / 2, B = land mask, A = signed shore distance
// (fine, sqrt-encoded, +-SHORE_KM; 0.5 = coastline) used for lapping foam lines.
// Anti-aliasing: every high-frequency term is faded by its own phase change per pixel (fwidth), and the
// slope variance of faded wave octaves is folded into the specular roughness, so the sun / moon path turns
// into a soft sheen at distance instead of sparkle noise.
const SHORE_KM = 60;

export function shoreField(G) {   // --- water agent --- exported (coast.js snaps props to the coastline)
  // signed distance (km) to the coast: + at sea, - on land, zero crossing half way between land and sea cells
  const { nx, ny } = G, N = nx * ny;
  const cx = G.step * KX, cz = G.step * KZ;
  const out = new Float32Array(N);
  for (const landSide of [false, true]) {
    // seeds: cells on the other side of the coast. Propagate nearest-seed offsets (dead reckoning, 2 passes)
    const sx = new Int16Array(N).fill(-1), sz = new Int16Array(N).fill(-1);
    const d = new Float32Array(N).fill(1e9);
    for (let k = 0; k < N; k++) {
      const land = G.mask[k] >= 128;
      if (land !== landSide) { d[k] = 0; sx[k] = k % nx; sz[k] = (k / nx) | 0; }
    }
    const relax = (i, j, k, q) => {
      if (sx[q] < 0) return;
      const ddx = (i - sx[q]) * cx, ddz = (j - sz[q]) * cz, dd = ddx * ddx + ddz * ddz;
      if (dd < d[k]) { d[k] = dd; sx[k] = sx[q]; sz[k] = sz[q]; }
    };
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) { const k = j * nx + i;
        if (i > 0) relax(i, j, k, k - 1); if (j > 0) { relax(i, j, k, k - nx); if (i > 0) relax(i, j, k, k - nx - 1); if (i < nx - 1) relax(i, j, k, k - nx + 1); } }
      for (let i = nx - 2; i >= 0; i--) relax(i, j, j * nx + i, j * nx + i + 1);
    }
    for (let j = ny - 1; j >= 0; j--) {
      for (let i = nx - 1; i >= 0; i--) { const k = j * nx + i;
        if (i < nx - 1) relax(i, j, k, k + 1); if (j < ny - 1) { relax(i, j, k, k + nx); if (i < nx - 1) relax(i, j, k, k + nx + 1); if (i > 0) relax(i, j, k, k + nx - 1); } }
      for (let i = 1; i < nx; i++) relax(i, j, j * nx + i, j * nx + i - 1);
    }
    for (let k = 0; k < N; k++) {
      const land = G.mask[k] >= 128;
      if (land !== landSide) continue;
      const v = Math.max(0, Math.sqrt(d[k]) - 0.5 * (cx + cz) * 0.5);
      out[k] = landSide ? -v : v;
    }
  }
  return out;
}

export class Ocean {
  constructor(scene, terrain) {
    const G = terrain.G, N = terrain.N;
    const tex = new Uint8Array(N * 4);
    const sd = shoreField(G);
    this.shore = sd;   // --- water agent --- signed km to the coast per grid vertex (+ sea, - land)
    for (let k = 0; k < N; k++) {
      const land = G.mask[k] >= 128;
      const depth = land ? 0 : Math.max(1, -G.elev[k]);
      tex[k * 4] = Math.round(Math.sqrt(Math.min(depth, 6000) / 6000) * 255);
      tex[k * 4 + 1] = land ? 0 : G.seaKm[k];
      tex[k * 4 + 2] = G.mask[k];
      const s = Math.max(-1, Math.min(1, sd[k] / SHORE_KM));
      tex[k * 4 + 3] = Math.round(127.5 + Math.sign(s) * Math.sqrt(Math.abs(s)) * 127.5);
    }
    // soften the depth channel so shelf contours are smooth curves, not texel stair-steps
    for (let pass = 0; pass < 3; pass++) {
      const src = tex.slice();
      for (let j = 1; j < G.ny - 1; j++) for (let i = 1; i < G.nx - 1; i++) {
        const k = j * G.nx + i;
        if (G.mask[k] >= 128) continue;
        let acc = 0, n = 0, accA = 0;
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
          const q = k + dj * G.nx + di; accA += src[q * 4 + 3]; if (G.mask[q] >= 128) continue; acc += src[q * 4]; n++;
        }
        tex[k * 4] = Math.round(acc / n);
        // one light blur of the shore field offshore (keeps the zero crossing, rounds off the cell facets)
        if (pass === 0 && sd[k] > 4) tex[k * 4 + 3] = Math.round(accA / 9);
      }
    }
    const dt = new THREE.DataTexture(tex, G.nx, G.ny, THREE.RGBAFormat);
    dt.magFilter = THREE.LinearFilter; dt.minFilter = THREE.LinearFilter;
    dt.wrapS = dt.wrapT = THREE.ClampToEdgeWrapping;
    dt.needsUpdate = true;
    const b = terrain.bounds;
    this.uniforms = {
      uDepth: { value: dt },
      uMin: { value: new THREE.Vector2(b.x0, b.z0) },
      uSize: { value: new THREE.Vector2(b.x1 - b.x0, b.z1 - b.z0) },
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunCol: { value: new THREE.Color(1, 1, 1) },
      uAmb: { value: new THREE.Color(0.4, 0.45, 0.5) },
      uSpecDir: { value: new THREE.Vector3(0, 1, 0) },
      uSpecCol: { value: new THREE.Color(0, 0, 0) },
      uShallow: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uDeep: { value: new THREE.Color() },
      uReefCol: { value: new THREE.Color() }, uFoamCol: { value: new THREE.Color() },
      uFalloff: { value: 1800 }, uCaustic: { value: 0 }, uGlitter: { value: 0 }, uFoamW: { value: 10 }, uWave: { value: 0.5 }, uSpeed: { value: 1 }, uShine: { value: 0.7 }, uReef: { value: 0.8 },
      uFoamLines: { value: 0.6 }, uWhitecap: { value: 0.3 }, uCurrents: { value: 0.5 }, uReflect: { value: 0.6 }, uReefShim: { value: 0.5 },
      uShelfLine: { value: 0.4 }, uEdgeKm: { value: 400 },
      uCam: { value: new THREE.Vector3() },
      uFogCol: { value: new THREE.Color() }, uFogNear: { value: 1e5 }, uFogFar: { value: 2e5 },
      // --- water agent --- coast types (R beach, G cliff, B mangrove, A rock platform) and the reef layer (R halo, G outer reef)
      uCoastTex: { value: null }, uReefTex: { value: null }, uCoastOn: { value: 0 }, uReefOn: { value: 0 },
      uPlatform: { value: 0.8 }, uPlatformCol: { value: new THREE.Color("#a89a84") }, uTurbid: { value: 0.5 }, uTurbidCol: { value: new THREE.Color("#7f9a7a") }, uReefHalo: { value: 1 }, uN: { value: new THREE.Vector2(G.nx, G.ny) },
      // --- end water agent ---
    };
    this.moonPath = 0.8;
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: /* glsl */`
        varying vec3 vW;
        void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */`
        uniform sampler2D uDepth; uniform vec2 uMin, uSize; uniform float uTime;
        uniform vec3 uSunDir, uSunCol, uAmb, uSpecDir, uSpecCol, uShallow, uMid, uDeep, uReefCol, uFoamCol, uCam, uFogCol;
        uniform float uFalloff, uCaustic, uGlitter, uFoamW, uWave, uSpeed, uShine, uReef, uFogNear, uFogFar;
        uniform float uFoamLines, uWhitecap, uCurrents, uReflect, uReefShim, uShelfLine, uEdgeKm;
        uniform sampler2D uCoastTex, uReefTex; uniform float uCoastOn, uReefOn, uPlatform, uTurbid, uReefHalo; uniform vec3 uPlatformCol, uTurbidCol; uniform vec2 uN;   // --- water agent ---
        varying vec3 vW;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
          return mix(mix(h(i),h(i+vec2(1,0)),u.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x), u.y); }
        // fade for a pattern whose phase changes by 'r' radians per pixel (1 = fine, 0 = would alias)
        float aa(float r){ return 1.0 - smoothstep(0.25, 0.8, r); }
        void main(){
          vec2 xz = vW.xz;
          float px = max(length(fwidth(xz)), 1e-3);          // km per pixel
          float tt = uTime * uSpeed;
          float fdw = length(vW - uCam);
          vec2 uv = (xz - uMin) / uSize;
          bool inside = all(greaterThan(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)));
          // --- water agent --- sample at texel centres: grid vertex i sits at uv i/(n-1), texel i is centred at (i+0.5)/n
          // (without this the shore field drifted up to half a cell, ~3 km, from the mesh coastline near the grid edges)
          vec2 tuv = (clamp(uv, 0.0, 1.0) * (uN - 1.0) + 0.5) / uN;
          vec4 t = texture2D(uDepth, tuv);
          // fade the data out towards the grid edge (noise-warped so the fade has no straight line)
          vec2 e2 = min(uv, 1.0 - uv) * uSize;
          float ew = ((n2(xz * 0.004) - 0.5) * 0.5 + (n2(xz * 0.0113 + 3.7) - 0.5) * 0.35) * uEdgeKm;
          float edgeKm = min(e2.x, e2.y) + ew;
          // never fade within ~100 km of the coast (Sydney / Brisbane are close to the east edge); a narrow fade always applies
          float eNear = inside ? smoothstep(0.0, 40.0, min(e2.x, e2.y)) : 0.0;
          // (except along the north edge, where Torres Strait / PNG shelf would otherwise end in a straight line)
          float keep = (1.0 - smoothstep(80.0, 280.0, t.g * 510.0)) * smoothstep(30.0, 150.0, uv.y * uSize.y + ew * 0.3);
          float ef = eNear * max(smoothstep(0.1 * uEdgeKm, uEdgeKm + 1.0, edgeKm), keep);
          float depthM = mix(6000.0, t.r * t.r * 6000.0, ef);
          float seaKm = mix(600.0, t.g * 510.0, ef);
          float mask = t.b * eNear;
          float sa = t.a * 2.0 - 1.0;
          float shoreD = mix(${SHORE_KM}.0, sign(sa) * sa * sa * ${SHORE_KM}.0, ef);   // km from the coast (signed)
          float d01 = clamp(depthM / uFalloff, 0.0, 1.0);
          vec3 col = mix(uShallow, uMid, smoothstep(0.0, 0.12, d01));
          col = mix(col, uDeep, smoothstep(0.12, 1.0, d01));
          // faint drawn contour along the shelf break (board-map look)
          float sl = abs(d01 - 0.16) / max(fwidth(d01) * 1.5, 0.012);
          col = mix(col, mix(uShallow, vec3(1.0), 0.25), (1.0 - smoothstep(0.0, 1.0, sl)) * 0.18 * uShelfLine * ef);
          // slow large-scale currents: drifting tonal variation in deep water
          float dd = smoothstep(0.2, 0.9, d01);
          float cn = n2(xz * 0.0025 + vec2(tt * 0.0035, tt * 0.0015)) * 0.65 + n2(xz * 0.0071 - vec2(tt * 0.0022, -tt * 0.003)) * 0.35;
          col = mix(col, uMid, clamp((cn - 0.5) * 0.5, 0.0, 1.0) * uCurrents * dd);
          col *= 1.0 + (cn - 0.5) * 0.14 * uCurrents * dd;
          // Great Barrier Reef: stylised patches on the shallow shelf off Queensland
          float lon = vW.x / ${KX.toFixed(4)} + ${LONC.toFixed(4)};
          float lat = ${LATC.toFixed(4)} - vW.z / ${KZ.toFixed(4)};
          float zone = smoothstep(142.0, 143.5, lon) * smoothstep(-25.0, -23.5, lat) * (1.0 - smoothstep(-11.5, -10.0, lat));
          zone *= smoothstep(10.0, 30.0, seaKm) * (1.0 - smoothstep(110.0, 220.0, seaKm)) * (1.0 - smoothstep(90.0, 260.0, depthM));
          // --- water agent --- the reef layer (real outer reef line, reef complexes, Ningaloo) replaces the inshore noise zone
          vec4 rt = vec4(0.0);
          if (uReefOn > 0.5) { rt = texture2D(uReefTex, tuv); zone = smoothstep(0.04, 0.5, rt.r) * uReefHalo * ef; }
          // --- end water agent ---
          float rp = n2(xz * 0.06) * 0.65 + n2(xz * 0.21) * 0.35;
          float rfw = fwidth(rp);
          float reefM = zone * smoothstep(0.52, 0.62, rp) * uReef;
          col = mix(col, uReefCol, reefM);
          // ---- waves: 6 travelling directional swells, each faded by its own pixel footprint ----
          float wa = uWave;
          float warp = n2(xz * 0.012) * 5.0 + n2(xz * 0.05) * 1.6;
          float warp2 = n2(xz * 0.031 + 7.3) * 4.0;
          float grp = n2(xz * 0.022 + vec2(tt * 0.012, -tt * 0.008));     // wave groups: octaves swell and fade in patches
          vec2 grad = vec2(0.0); float hgt = 0.0, hw = 0.0, lost = 0.0;
          vec2 dirs[6]; dirs[0] = vec2(0.8, 0.6); dirs[1] = vec2(0.6, 0.8); dirs[2] = vec2(0.96, -0.28); dirs[3] = vec2(-0.5, 0.866); dirs[4] = vec2(0.28, 0.96); dirs[5] = vec2(0.94, 0.34);
          float fr[6]; fr[0] = 0.06; fr[1] = 0.14; fr[2] = 0.36; fr[3] = 0.85; fr[4] = 1.8; fr[5] = 3.6;
          float st[6]; st[0] = 0.028; st[1] = 0.055; st[2] = 0.11; st[3] = 0.12; st[4] = 0.11; st[5] = 0.09;
          for (int i = 0; i < 6; i++) {
            float w = aa(fr[i] * px);
            float s = st[i] * wa;
            lost += (1.0 - w) * s * s * 0.5;
            if (w <= 0.0) continue;
            bool odd = mod(float(i), 2.0) > 0.5;
            float ph = dot(dirs[i], xz) * fr[i] + tt * 1.1 * sqrt(fr[i]) + (odd ? warp2 * (1.0 + float(i) * 0.3) : warp * (1.0 + float(i) * 0.15));
            float gm = i >= 2 ? (odd ? mix(1.35, 0.45, grp) : mix(0.45, 1.35, grp)) : 1.0;
            if (i >= 2 && i <= 4) {   // short-crested: warp + amplitude noise at the octave's own scale breaks up straight crests
              float wn = n2(xz * fr[i] * 0.16 + float(i) * 13.1 + vec2(tt * 0.03, 0.0));
              ph += wn * 4.0; gm *= 0.65 + 0.7 * wn;
            }
            grad += dirs[i] * cos(ph) * s * w * gm;
            if (i >= 1 && i <= 3) { hgt += sin(ph) * w; hw += w; }
          }
          hgt = hw > 0.0 ? hgt / 3.0 : 0.0;
          float hf = max(fwidth(hgt), 0.02);
          vec3 N = normalize(vec3(-grad.x, 1.0, -grad.y));
          vec3 V = normalize(uCam - vW);
          vec3 L = normalize(uSunDir);
          float diff = max(dot(N, L), 0.0);
          col *= uAmb + uSunCol * (0.35 + 0.45 * diff);
          col *= 1.0 + hgt * 0.06 * wa;                       // gentle light crests / darker troughs
          // ---- sky reflection with Fresnel (zenith from the hemisphere light, horizon from the fog / sunset haze) ----
          float NV = max(dot(N, V), 0.0);
          float fres = 0.04 + 0.96 * pow(1.0 - NV, 4.0);
          vec3 sky = mix(uAmb * 1.5, uFogCol, smoothstep(0.0, 0.7, 1.0 - NV));
          col = mix(col, sky, clamp(fres * uReflect, 0.0, 0.6));
          // ---- sun / moon path: normalised Blinn-Phong, roughness grows with the octaves we could not draw ----
          vec3 Ls = normalize(uSpecDir);
          vec3 H = normalize(Ls + V);
          float var = 0.0016 + lost + px * px * 0.00002 + 0.006 * smoothstep(150.0, 900.0, fdw);   // softer sheen at mid zoom
          float ex = clamp(1.0 / var - 2.0, 6.0, 1100.0);
          float NH = max(dot(N, H), 0.0);
          float spec = pow(NH, ex) * (ex + 8.0) / 25.0;
          float Fs = 0.02 + 0.98 * pow(1.0 - max(dot(H, V), 0.0), 5.0);
          spec *= (0.15 + 2.5 * Fs) * step(0.0, Ls.y);
          if (uGlitter > 0.0 && spec > 0.003) {
            // twinkling glints inside the path: two crossing drifting noise layers; fine layer close up, coarse at mid zoom
            float gA = aa(2.6 * px * 3.0), gB = aa(0.4 * px * 3.0);
            float sA = n2(xz * 2.6 + vec2(tt * 0.9, tt * 0.4)) * n2(xz * 4.1 - vec2(tt * 0.5, -tt * 0.8));
            float sB = n2(xz * 0.4 + vec2(tt * 0.12, -tt * 0.05)) * n2(xz * 0.63 - vec2(-tt * 0.07, tt * 0.1));
            float g = mix(1.0, 0.3 + 3.2 * smoothstep(0.2, 0.6, sA), gA * 0.8) * mix(1.0, 0.55 + 1.6 * smoothstep(0.2, 0.55, sB), gB * 0.6);
            spec *= mix(1.0, g, min(uGlitter, 1.0)) * (1.0 + max(uGlitter - 1.0, 0.0) * 0.5);
          }
          spec *= uShine * (1.0 - 0.6 * smoothstep(2000.0, 6500.0, fdw));
          col += uSpecCol * vec3(1.0, 0.95, 0.86) * (spec / (1.0 + spec * 0.9)) * 0.34;   // soft shoulder: no clipped white
          // soft warm halo hugging a low sun's path (sunset haze on the water)
          float glow = pow(max(dot(reflect(-V, N), Ls), 0.0), 40.0) * (1.0 - smoothstep(0.1, 0.35, Ls.y));
          col += uSpecCol * vec3(1.0, 0.8, 0.55) * glow * 0.12 * uReflect;
          // ---- caustics: soft shifting light web in the shallows, sunlit only ----
          if (uCaustic > 0.0) {
            vec2 cp = xz * 0.9;
            float ca = sin(cp.x * 1.3 + sin(cp.y * 1.1 + tt * 0.9) * 1.4 + tt * 0.6), cb = sin(cp.y * 1.45 + sin(cp.x * 0.95 - tt * 0.7) * 1.3 - tt * 0.5);
            float cs = pow(1.0 - abs(ca * cb), 5.0) * (1.0 - smoothstep(10.0, 90.0, depthM)) * aa(px * 2.4);
            col += uSunCol * mix(uShallow, vec3(1.0), 0.5) * cs * 0.16 * uCaustic * ef;
          }
          // ---- reef shimmer: rippling light over the coral and a lapping surf rim on the reef edges ----
          if (reefM > 0.001 || zone > 0.001) {
            float shim = 0.5 + 0.5 * sin(tt * 0.9 + rp * 38.0 + xz.x * 0.05);
            col += uSunCol * mix(uReefCol, vec3(1.0), 0.4) * reefM * shim * 0.2 * uReefShim;
            float rim = (smoothstep(0.50, 0.525, rp) - smoothstep(0.535, 0.58, rp)) * zone * uReef;
            rim *= (0.55 + 0.45 * sin(tt * 1.6 - rp * 70.0)) * (1.0 - smoothstep(0.02, 0.06, rfw));
            col = mix(col, uFoamCol * (uAmb + uSunCol * 0.6), rim * 0.35 * uReefShim);
          }
          // ---- offshore whitecaps on the swell crests, mid zoom only ----
          if (uWhitecap > 0.0) {
            float win = smoothstep(120.0, 380.0, fdw) * (1.0 - smoothstep(2200.0, 4200.0, fdw)) * smoothstep(40.0, 120.0, seaKm) * smoothstep(200.0, 800.0, depthM);
            if (win > 0.0) {
              float cap = smoothstep(0.5 - hf, 0.75 + hf, hgt) * smoothstep(0.62, 0.9, n2(xz * 0.06 + vec2(tt * 0.04, -tt * 0.03)));
              col = mix(col, uFoamCol * (uAmb + uSunCol * 0.6), cap * win * 0.16 * uWhitecap);
            }
          }
          // --- water agent --- turbid mangrove water in the tropics, and rock platforms off the sea cliffs
          if (uCoastOn > 0.5) {
            vec4 ct = texture2D(uCoastTex, tuv);
            float sdk = max(shoreD, 0.0);
            float tb = ct.b * (1.0 - smoothstep(2.0, 26.0, sdk + (n2(xz * 0.05) - 0.5) * 10.0)) * uTurbid * ef;
            col = mix(col, uTurbidCol * (uAmb + uSunCol * 0.55), tb * 0.55);
            float pw2 = max(0.5, px * 1.2);
            float pl = ct.a * (1.0 - smoothstep(0.35 * pw2, 1.1 * pw2 + 0.5, sdk + (n2(xz * 0.9) - 0.5) * 0.7)) * uPlatform * ef;
            float ptex = 0.85 + 0.3 * n2(xz * 2.3);
            col = mix(col, uPlatformCol * ptex * (uAmb + uSunCol * 0.7), pl * 0.85);
            float prim = pl * (1.0 - pl) * 4.0 * (0.6 + 0.4 * sin(tt * 1.7 - sdk * 9.0));
            col = mix(col, uFoamCol * (uAmb + uSunCol * 0.6), prim * 0.35);
          }
          // --- end water agent ---
          // ---- foam: crisp line on the coast, soft surf band, and lines of foam lapping towards the shore ----
          float nz = n2(xz * 0.5 + tt * 0.2);
          float shore = smoothstep(0.18 - uFoamW * 0.008, 0.42, mask + (nz - 0.5) * 0.12);
          float sd = max(shoreD, 0.0);
          float surf = (1.0 - smoothstep(0.0, uFoamW * 0.6, sd)) * smoothstep(0.45, 0.85, n2(xz * 0.25 - tt * 0.15)) * 0.3;
          float lines = 0.0;
          float spacing = max(uFoamW * 0.3, 0.8);
          float ph = sd / spacing + tt * 0.16 + (n2(xz * 0.35) - 0.5) * 0.6;
          float pw = fwidth(ph);
          if (uFoamLines > 0.0 && sd < uFoamW * 1.4) {
            float g = fract(ph + 0.1);
            float wl = 0.05 + pw;
            float band = smoothstep(0.1 - wl, 0.1, g) * (1.0 - smoothstep(0.1, 0.1 + 3.0 * wl, g));
            float env = (1.0 - smoothstep(uFoamW * 0.3, uFoamW * 1.3, sd)) * smoothstep(0.0, 0.25, sd);
            float brk = smoothstep(0.3, 0.7, n2(xz * 0.8 + vec2(tt * 0.1, 0.0)) * 0.7 + n2(xz * 2.2) * 0.3 + env * 0.25);
            lines = band * env * brk * (1.0 - smoothstep(0.25, 0.6, pw)) * 0.4 * uFoamLines;
          }
          float foam = clamp(max(max(shore, surf), lines), 0.0, 1.0) * ef;
          col = mix(col, uFoamCol * (uAmb + uSunCol * 0.6), foam * 0.82);
          col = mix(col, uFogCol, smoothstep(uFogNear, uFogFar, fdw));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    const geo = new THREE.PlaneGeometry(40000, 34000, 1, 1).rotateX(-Math.PI / 2);
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.receiveShadow = false;
    scene.add(this.mesh);
    this._f = new THREE.Vector3();
  }
  apply(S) {
    const u = this.uniforms, P = S.palette, O = S.ocean;
    const v = (k, d) => (O[k] === undefined ? d : O[k]);
    u.uShallow.value.set(P.oceanShallow); u.uMid.value.set(P.oceanMid); u.uDeep.value.set(P.oceanDeep);
    u.uReefCol.value.set(P.reef); u.uFoamCol.value.set(P.foam);
    u.uFalloff.value = O.depthFalloffM; u.uFoamW.value = O.foamWidthKm; u.uWave.value = O.waveStrength;
    u.uSpeed.value = O.waveSpeed; u.uCaustic.value = O.caustics || 0; u.uGlitter.value = O.glitter || 0; u.uShine.value = O.shine; u.uReef.value = O.reefs;
    u.uFoamLines.value = v("foamLines", 0.6); u.uWhitecap.value = v("whitecaps", 0.3); u.uCurrents.value = v("currents", 0.5);
    u.uReflect.value = v("reflection", 0.6); u.uReefShim.value = v("reefShimmer", 0.5); u.uShelfLine.value = v("shelfLine", 0.4);
    u.uEdgeKm.value = Math.max(1, v("edgeFadeKm", 400)); this.moonPath = v("moonPath", 0.8);
  }
  // Per frame, after sky.update: picks the light the water mirrors (sun by day, a low moon ahead of the camera by night).
  update(env, camPos, target) {
    const u = this.uniforms;
    const day = env.day, moon = 1 - THREE.MathUtils.smoothstep(day, 0.0, 0.06);
    if (moon <= 0) {
      u.uSpecDir.value.copy(env.dir);
      u.uSpecCol.value.copy(u.uSunCol.value).multiplyScalar(THREE.MathUtils.smoothstep(env.dir.y, -0.02, 0.05) * 1.6);
    } else {
      // stylised moon: ~20 deg above the horizon, a little to the right of where the camera looks, so its path is on screen
      const f = this._f.copy(target).sub(camPos); f.y = 0;
      if (f.lengthSq() < 1e-6) f.set(0, 0, -1);
      f.normalize();
      const a = 0.35, c = Math.cos(a), s = Math.sin(a), e = THREE.MathUtils.degToRad(14);
      const fx = f.x * c - f.z * s, fz = f.x * s + f.z * c;
      u.uSpecDir.value.set(fx * Math.cos(e), Math.sin(e), fz * Math.cos(e));
      u.uSpecCol.value.setRGB(0.55, 0.65, 0.92).multiplyScalar(0.45 * this.moonPath * moon);
    }
  }
}
