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
  }
  update(S, ocean, target, dist) {
    const L = S.lighting;
    const dir = sunVector(L.month, L.timeOfDay);
    const up = dir.y;
    const day = smooth(-0.08, 0.18, up);
    this.night = (1 - smooth(-0.12, 0.08, up)) * L.nightDarkness / 0.75;
    // sun colour: warm near the horizon
    const low = 1 - smooth(0.0, 0.5, up);
    const sunCol = new THREE.Color(1, 1, 1).lerp(new THREE.Color(1.0, 0.62, 0.35), low * L.sunWarmth + 0.1 * L.sunWarmth);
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
    const amb = L.ambient * (0.5 + 0.5 * day) * (1 - 0.5 * nightMix * L.nightDarkness);
    this.hemi.color.copy(skyDay).lerp(skyNight, nightMix);
    this.hemi.groundColor.set(S.palette.hemiGround || "#8a6a4a").lerp(new THREE.Color(0x101018), nightMix);
    this.hemi.intensity = amb;
    // fog / background
    const fogDay = new THREE.Color(S.palette.oceanDeep).lerp(new THREE.Color(0xbfd8ef), 0.55).lerp(new THREE.Color(S.palette.fog || "#bfd8ef"), L.fogTint || 0);
    const fogCol = fogDay.lerp(new THREE.Color(0x070d1e), nightMix * 0.9);
    if (low > 0.4 && day > 0.1) fogCol.lerp(new THREE.Color(0xe0a070), (low - 0.4) * 0.35 * L.sunWarmth);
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
    return { day, night: this.night, dir };
  }
}
