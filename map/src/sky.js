import * as THREE from "three";
import { smooth } from "./geo.js";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function seasonName(m) {
  const i = ((Math.floor(m) - 1) % 12 + 12) % 12;
  return ["Summer", "Summer", "Autumn", "Autumn", "Autumn", "Winter", "Winter", "Winter", "Spring", "Spring", "Spring", "Summer"][i];
}
export function monthName(m) { return MONTHS[((Math.floor(m) - 1) % 12 + 12) % 12]; }

// Real sun position for latitude ~27 S given month and hour. World axes: +x east, -z north, +y up.
export function sunVector(month, hour, latDeg = -27) {
  const doy = (month - 1) * 30.44 + 15;
  const decl = THREE.MathUtils.degToRad(-23.44 * Math.cos((2 * Math.PI * (doy + 10)) / 365));
  const phi = THREE.MathUtils.degToRad(latDeg);
  const H = THREE.MathUtils.degToRad((hour - 12) * 15);
  const east = -Math.cos(decl) * Math.sin(H);
  const north = Math.sin(decl) * Math.cos(phi) - Math.cos(decl) * Math.sin(phi) * Math.cos(H);
  const up = Math.sin(decl) * Math.sin(phi) + Math.cos(decl) * Math.cos(phi) * Math.cos(H);
  return new THREE.Vector3(east, up, -north).normalize();
}

// --- weather agent --- sky dome: gradient from the fog colour at the horizon to a zenith colour, a sunset band on the
// sun's side, sun glow and disc, moon disc and stars at night. Drawn first as the background (shows when the camera tilts).
const DOME_VS = /* glsl */`
  varying vec3 vDir;
  void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = vec4(p.xy, p.w * 0.9999, p.w); }`;
const DOME_FS = /* glsl */`
  uniform vec3 uZen, uHor, uSunDir, uSunCol, uGlowCol, uMoonDir; uniform float uGlow, uStars, uDisc, uMoon, uTime;
  varying vec3 vDir;
  float hs(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  void main(){
    vec3 d = normalize(vDir); float e = d.y;
    vec3 col = mix(uHor, uZen, pow(smoothstep(-0.02, 0.42, e), 0.6));
    vec3 sh = normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + 1e-5), dh = normalize(vec3(d.x, 0.0, d.z) + 1e-5);
    float az = 0.5 + 0.5 * dot(dh, sh);
    float band = (1.0 - smoothstep(0.0, 0.3, abs(e - 0.02))) * mix(0.25, 1.0, az * az * az);
    col = mix(col, uGlowCol, clamp(band * uGlow, 0.0, 1.0));
    float cs = max(dot(d, uSunDir), 0.0);
    col += uSunCol * (pow(cs, 10.0) * 0.22 + pow(cs, 60.0) * 0.25 + smoothstep(0.9993, 0.9996, cs) * 2.0 * uDisc);
    float cm = max(dot(d, uMoonDir), 0.0);
    col += vec3(0.85, 0.9, 1.0) * (smoothstep(0.99955, 0.99975, cm) * 1.2 + pow(cm, 300.0) * 0.15) * uMoon;
    if (uStars > 0.0 && e > 0.0) {
      vec3 q = d * 220.0, i = floor(q);
      float r = hs(i), tw = 0.6 + 0.4 * sin(uTime * (1.5 + r * 3.0) + r * 40.0);
      float s = step(0.988, r) * (1.0 - smoothstep(0.08, 0.32, length(fract(q) - 0.5))) * tw;
      col += vec3(0.9, 0.93, 1.0) * s * smoothstep(0.03, 0.25, e) * uStars * (0.5 + 1.5 * fract(r * 91.0));
    }
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;
// --- end weather agent ---

export class Sky {
  constructor(scene, renderer) {
    this.scene = scene; this.renderer = renderer;
    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.6;
    scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xbfd8ff, 0x8a6a4a, 1);
    scene.add(this.hemi);
    this.fill = new THREE.DirectionalLight(0x9fb6d8, 0);   // cool fill from the opposite side (Vassalia uses one)
    scene.add(this.fill, this.fill.target);
    scene.fog = new THREE.Fog(0x9cc8e8, 5000, 12000);
    scene.background = new THREE.Color(0x0e2a52);
    this.night = 0;
    // --- weather agent --- sky dome (1 draw call, background)
    this.domeU = {
      uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunCol: { value: new THREE.Color() }, uGlowCol: { value: new THREE.Color() }, uMoonDir: { value: new THREE.Vector3(0, 1, 0) },
      uGlow: { value: 0 }, uStars: { value: 0 }, uDisc: { value: 1 }, uMoon: { value: 0 }, uTime: { value: 0 },
    };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24),
      new THREE.ShaderMaterial({ uniforms: this.domeU, vertexShader: DOME_VS, fragmentShader: DOME_FS, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false }));
    this.dome.renderOrder = -1000; this.dome.frustumCulled = false; this.dome.scale.setScalar(15000);
    scene.add(this.dome);
    this.env = { golden: 0, blue: 0 };
    // --- end weather agent ---
  }
  update(S, ocean, target, dist) {
    const L = S.lighting;
    const dir = sunVector(L.month, L.timeOfDay);
    const up = dir.y;
    const day = smooth(-0.08, 0.18, up);
    this.night = (1 - smooth(-0.12, 0.08, up)) * L.nightDarkness / 0.75;
    // --- weather agent --- golden hour (sun 0-12 deg up) and blue hour (sun 0-8 deg below the horizon)
    const elev = THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(up, -1, 1)));
    const gh = L.goldenHour ?? 0, bh = L.blueHour ?? 0;
    const golden = smooth(-2.5, 1.5, elev) * (1 - smooth(8, 22, elev)) * gh;
    const blue = smooth(-10, -4.5, elev) * (1 - smooth(-2.5, 1.0, elev)) * bh;
    // --- end weather agent ---
    // sun colour: warm near the horizon
    const low = 1 - smooth(0.0, 0.5, up);
    const sunCol = new THREE.Color(1, 1, 1).lerp(new THREE.Color(1.0, 0.62, 0.35), low * L.sunWarmth + 0.1 * L.sunWarmth);
    sunCol.lerp(new THREE.Color(1.0, 0.52, 0.28), golden * 0.62);   // --- weather agent --- deeper amber at golden hour
    const moonCol = new THREE.Color(0.45, 0.55, 0.85);
    let lightDir = dir.clone();
    let intensity = L.sunIntensity * day;
    let col = sunCol;
    if (day < 0.05) { lightDir = new THREE.Vector3(-0.3, 0.8, 0.4).normalize(); intensity = 0.9 * (1 - L.nightDarkness * 0.6); col = moonCol; }
    this.sun.color.copy(col);
    this.sun.intensity = intensity;
    const R = Math.max(dist * 2.0, 1500);
    this.sun.position.copy(target).addScaledVector(lightDir, R);
    this.sun.target.position.copy(target);
    // shadow box follows the camera target
    const sh = this.sun.shadow.camera, half = Math.min(dist * 1.1, 1400);
    sh.left = -half; sh.right = half; sh.top = half; sh.bottom = -half; sh.near = 1; sh.far = R * 2.5;
    sh.updateProjectionMatrix();
    const nightMix = 1 - day;
    const skyDay = new THREE.Color(S.palette.hemiSky || "#cfe6ff"), skyNight = new THREE.Color(0x1a2850);
    let amb = L.ambient * (0.5 + 0.5 * day) * (1 - 0.5 * nightMix * L.nightDarkness);
    this.hemi.color.copy(skyDay).lerp(skyNight, nightMix);
    this.hemi.groundColor.set(S.palette.hemiGround || "#8a6a4a").lerp(new THREE.Color(0x101018), nightMix);
    // --- weather agent --- peach-pink sky light at golden hour, deep blue twilight at blue hour
    this.hemi.color.lerp(new THREE.Color(1.0, 0.72, 0.6), golden * 0.55).lerp(new THREE.Color(0.42, 0.5, 0.95), blue * 0.6);
    this.hemi.groundColor.lerp(new THREE.Color(0.55, 0.36, 0.3), golden * 0.3);
    amb *= 1 + blue * 0.35;
    // --- end weather agent ---
    this.hemi.intensity = amb;
    // fog / background
    const fogDay = new THREE.Color(S.palette.oceanDeep).lerp(new THREE.Color(0xbfd8ef), 0.55).lerp(new THREE.Color(S.palette.fog || "#bfd8ef"), L.fogTint || 0);
    const fogCol = fogDay.lerp(new THREE.Color(0x070d1e), nightMix * 0.9);
    if (low > 0.4 && day > 0.1) fogCol.lerp(new THREE.Color(0xe0a070), (low - 0.4) * 0.35 * L.sunWarmth);
    fogCol.lerp(new THREE.Color(0.95, 0.64, 0.5), golden * 0.5).lerp(new THREE.Color(0.2, 0.25, 0.48), blue * 0.55);   // --- weather agent ---
    this.scene.fog.color.copy(fogCol);
    const fd = L.fogDensity;
    this.scene.fog.near = dist * (2.2 - fd * 1.2);
    this.scene.fog.far = dist * (5.5 - fd * 2.5) + 800;
    this.scene.background.copy(fogCol);
    this.renderer.toneMappingExposure = L.exposure;
    this.fill.intensity = (L.fill || 0) * day;
    this.fill.position.copy(target).add(new THREE.Vector3(-lightDir.x, 0.6, -lightDir.z).multiplyScalar(R));
    this.fill.target.position.copy(target);
    // ocean lighting
    const u = ocean.uniforms;
    u.uSunDir.value.copy(lightDir);
    u.uSunCol.value.copy(col).multiplyScalar(intensity / 3);
    u.uAmb.value.copy(this.hemi.color).multiplyScalar(amb * 0.55);
    u.uFogCol.value.copy(fogCol); u.uFogNear.value = this.scene.fog.near; u.uFogFar.value = this.scene.fog.far;
    this.renderer.shadowMap.enabled = L.shadows;
    this.sun.castShadow = L.shadows && day > 0.05;
    // --- weather agent --- sky dome colours
    const D = this.domeU, on = L.skyDome !== false;
    this.dome.visible = on;
    if (on) {
      const sg = L.skyGlow ?? 1;
      D.uHor.value.copy(fogCol);
      const zen = fogCol.clone().lerp(new THREE.Color(0.30, 0.50, 0.78), 0.6 * smooth(-0.1, 0.06, up))
        .lerp(new THREE.Color(0.34, 0.4, 0.7), golden * 0.45).lerp(new THREE.Color(0.06, 0.09, 0.26), blue * 0.7)
        .lerp(new THREE.Color(0.006, 0.012, 0.035), (1 - smooth(-0.16, -0.04, up)));
      D.uZen.value.copy(zen);
      D.uSunDir.value.copy(dir);
      D.uSunCol.value.copy(sunCol).multiplyScalar(smooth(-0.05, 0.03, up) * sg);
      D.uGlowCol.value.setRGB(1.0, 0.56, 0.38).lerp(new THREE.Color(0.62, 0.4, 0.62), blue);
      D.uGlow.value = Math.max(golden * 0.75, blue * 0.45) * sg;
      D.uStars.value = (L.stars ?? 0) * (1 - smooth(-0.2, -0.06, up));
      D.uMoon.value = 1 - smooth(-0.1, 0.02, up);
      D.uMoonDir.value.copy(ocean.uniforms.uSpecDir?.value || lightDir);
    }
    this.env = { day, night: this.night, dir, lightDir, golden, blue, fogCol, elev };
    // --- end weather agent ---
    return { day, night: this.night, dir, golden, blue, lightDir };
  }
  // --- weather agent --- per frame, after the camera moved: keep the dome centred on the camera
  frame(camera, time) {
    this.dome.position.copy(camera.position);
    this.dome.scale.setScalar(camera.far * 0.7);
    this.domeU.uTime.value = time;
    this.dome.updateMatrixWorld();
  }
  // --- end weather agent ---
}
