import * as THREE from "three";
import { KX, KZ, LONC, LATC } from "./geo.js";

export class Ocean {
  constructor(scene, terrain) {
    const G = terrain.G, N = terrain.N;
    const tex = new Uint8Array(N * 4);
    for (let k = 0; k < N; k++) {
      const land = G.mask[k] >= 128;
      const depth = land ? 0 : Math.max(1, -G.elev[k]);
      tex[k * 4] = Math.round(Math.sqrt(Math.min(depth, 6000) / 6000) * 255);
      tex[k * 4 + 1] = land ? 0 : G.seaKm[k];
      tex[k * 4 + 2] = G.mask[k];
      tex[k * 4 + 3] = 255;
    }
    // soften the depth channel so shelf contours are smooth curves, not texel stair-steps
    for (let pass = 0; pass < 3; pass++) {
      const src = tex.slice();
      for (let j = 1; j < G.ny - 1; j++) for (let i = 1; i < G.nx - 1; i++) {
        const k = j * G.nx + i;
        if (G.mask[k] >= 128) continue;
        let acc = 0, n = 0;
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
          const q = k + dj * G.nx + di; if (G.mask[q] >= 128) continue; acc += src[q * 4]; n++;
        }
        tex[k * 4] = Math.round(acc / n);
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
      uShallow: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uDeep: { value: new THREE.Color() },
      uReefCol: { value: new THREE.Color() }, uFoamCol: { value: new THREE.Color() },
      uFalloff: { value: 1800 }, uCaustic: { value: 0 }, uGlitter: { value: 0 }, uFoamW: { value: 10 }, uWave: { value: 0.5 }, uSpeed: { value: 1 }, uShine: { value: 0.7 }, uReef: { value: 0.8 },
      uCam: { value: new THREE.Vector3() },
      uFogCol: { value: new THREE.Color() }, uFogNear: { value: 1e5 }, uFogFar: { value: 2e5 },
    };
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: /* glsl */`
        varying vec3 vW;
        void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */`
        uniform sampler2D uDepth; uniform vec2 uMin, uSize; uniform float uTime;
        uniform vec3 uSunDir, uSunCol, uAmb, uShallow, uMid, uDeep, uReefCol, uFoamCol, uCam, uFogCol;
        uniform float uFalloff, uCaustic, uGlitter, uFoamW, uWave, uSpeed, uShine, uReef, uFogNear, uFogFar;
        varying vec3 vW;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
          return mix(mix(h(i),h(i+vec2(1,0)),u.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x), u.y); }
        void main(){
          vec2 uv = (vW.xz - uMin) / uSize;
          bool inside = all(greaterThan(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)));
          vec4 t = inside ? texture2D(uDepth, uv) : vec4(1.0, 1.0, 0.0, 1.0);
          float depthM = t.r * t.r * 6000.0;
          float seaKm = t.g * 510.0;
          if (!inside) seaKm = 600.0;
          float d01 = clamp(depthM / uFalloff, 0.0, 1.0);
          vec3 col = mix(uShallow, uMid, smoothstep(0.0, 0.12, d01));
          col = mix(col, uDeep, smoothstep(0.12, 1.0, d01));
          // Great Barrier Reef: stylised patches on the shallow shelf off Queensland
          float lon = vW.x / ${KX.toFixed(4)} + ${LONC.toFixed(4)};
          float lat = ${LATC.toFixed(4)} - vW.z / ${KZ.toFixed(4)};
          float zone = smoothstep(142.0, 143.5, lon) * smoothstep(-25.0, -23.5, lat) * (1.0 - smoothstep(-11.5, -10.0, lat));
          zone *= smoothstep(10.0, 30.0, seaKm) * (1.0 - smoothstep(90.0, 200.0, seaKm)) * (1.0 - smoothstep(60.0, 150.0, depthM));
          float rp = n2(vW.xz * 0.06) * 0.65 + n2(vW.xz * 0.21) * 0.35;
          col = mix(col, uReefCol, zone * smoothstep(0.52, 0.62, rp) * uReef);
          // stylised waves: a few directional sine swells with noise-warped phase (smooth analytic normals)
          float tt = uTime * uSpeed;
          float fdw = length(vW - uCam);
          float wa = uWave * (1.0 - smoothstep(120.0, 520.0, fdw));
          vec2 grad = vec2(0.0);
          vec2 dirs[4]; dirs[0] = vec2(0.8, 0.6); dirs[1] = vec2(-0.6, 0.8); dirs[2] = vec2(0.96, -0.28); dirs[3] = vec2(0.2, 0.98);
          float fr[4]; fr[0] = 0.9; fr[1] = 1.45; fr[2] = 2.3; fr[3] = 3.4;
          float warp = n2(vW.xz * 0.02) * 6.0;
          for (int i = 0; i < 4; i++) {
            float ph = dot(dirs[i], vW.xz) * fr[i] + tt * (0.9 + float(i) * 0.35) + warp;
            grad += dirs[i] * cos(ph) * (0.13 / (1.0 + float(i) * 0.8));
          }
          vec3 N = normalize(vec3(-grad.x * wa, 1.0, -grad.y * wa));
          vec3 V = normalize(uCam - vW);
          vec3 L = normalize(uSunDir);
          float diff = max(dot(N, L), 0.0);
          col *= uAmb + uSunCol * (0.35 + 0.45 * diff);
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 120.0) * uShine * (1.0 - smoothstep(800.0, 4000.0, fdw) * 0.9);
          col += uSunCol * spec * 0.3 * step(0.0, L.y);
          // stylised crest lines in shallow water
          float crest = smoothstep(0.92, 1.0, sin(dot(vW.xz, dirs[0]) * 1.1 + tt * 1.3 + warp * 2.0)) * (1.0 - smoothstep(20.0, 120.0, depthM));
          col += vec3(0.08) * crest * wa;
          // sunlight through the shallows: a soft shifting web of caustics (Vassalia look)
          if (uCaustic > 0.0) {
            vec2 cp = vW.xz * 0.9;
            float ca = sin(cp.x * 1.3 + sin(cp.y * 1.1 + tt * 0.9) * 1.4 + tt * 0.6), cb = sin(cp.y * 1.45 + sin(cp.x * 0.95 - tt * 0.7) * 1.3 - tt * 0.5);
            float cs = pow(1.0 - abs(ca * cb), 5.0) * (1.0 - smoothstep(10.0, 90.0, depthM)) * (1.0 - smoothstep(150.0, 500.0, fdw));
            col += mix(uShallow, vec3(1.0), 0.5) * cs * 0.18 * uCaustic;
          }
          // glitter twinkling on the ripples
          if (uGlitter > 0.0) {
            vec2 gq = vW.xz * 0.9 + vec2(tt * 0.05, 0.0), gc = floor(gq); float gh = h(gc), tw = max(0.0, sin(tt * 2.6 + gh * 63.0));
            float gl = step(0.9, gh) * pow(tw, 10.0) * (1.0 - smoothstep(0.12, 0.3, length(fract(gq) - 0.5))) * (1.0 - smoothstep(150.0, 450.0, fdw)) * step(0.0, L.y);
            col += vec3(1.0, 0.95, 0.85) * gl * 0.5 * uGlitter;
          }
          float fres = pow(1.0 - max(dot(V, vec3(0,1,0)), 0.0), 4.0);
          col = mix(col, col * 1.2 + vec3(0.02, 0.04, 0.06), fres * 0.4);
          // foam: crisp line where the land mask meets the sea, plus a soft surf band
          float mask = t.b;
          float nz = n2(vW.xz * 0.5 + tt * 0.2);
          float shore = smoothstep(0.18 - uFoamW * 0.008, 0.42, mask + (nz - 0.5) * 0.12);
          float surf = (1.0 - smoothstep(0.0, uFoamW, seaKm)) * smoothstep(0.55, 0.9, n2(vW.xz * 0.25 - tt * 0.15)) * 0.35;
          float foam = clamp(max(shore, surf), 0.0, 1.0);
          col = mix(col, uFoamCol * (uAmb + uSunCol * 0.6), foam * 0.85);
          float fd = length(vW - uCam);
          col = mix(col, uFogCol, smoothstep(uFogNear, uFogFar, fd));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    const geo = new THREE.PlaneGeometry(40000, 34000, 1, 1).rotateX(-Math.PI / 2);
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.receiveShadow = false;
    scene.add(this.mesh);
  }
  apply(S) {
    const u = this.uniforms, P = S.palette, O = S.ocean;
    u.uShallow.value.set(P.oceanShallow); u.uMid.value.set(P.oceanMid); u.uDeep.value.set(P.oceanDeep);
    u.uReefCol.value.set(P.reef); u.uFoamCol.value.set(P.foam);
    u.uFalloff.value = O.depthFalloffM; u.uFoamW.value = O.foamWidthKm; u.uWave.value = O.waveStrength;
    u.uSpeed.value = O.waveSpeed; u.uCaustic.value = O.caustics || 0; u.uGlitter.value = O.glitter || 0; u.uShine.value = O.shine; u.uReef.value = O.reefs;
  }
}
