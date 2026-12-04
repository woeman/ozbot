import * as THREE from "three";

// Shared uniforms for distance-based level-of-detail fading. Instances shrink to nothing
// between fadeStart and fadeEnd (km from the camera), which is cheap (no transparency) and
// reads as "the forest grows in as you zoom".
export const camUniform = { value: new THREE.Vector3() };
export const nightUniform = { value: 0 };
// --- polish --- The hub's weather patterns, for anything that grows: a small texture over the cloud domain written by
// weather.js (R = drought, G = rain-soaked; both ease in). Crop fields and farm tiles read it once per VERTEX (a field
// is two triangles), so drought and flood show in the paddocks for no per-pixel cost.
function blankTex() { const t = new THREE.DataTexture(new Uint8Array(4), 1, 1, THREE.RGBAFormat); t.needsUpdate = true; return t; }
export const patUniform = { tex: { value: blankTex() }, dom: { value: new THREE.Vector4(0, 0, 1, 1) } };
export const PAT_GLSL = `
uniform sampler2D uWPat; uniform vec4 uWPatDom;
vec2 wPat(vec2 xz) { return texture2D(uWPat, (xz - uWPatDom.xy) / uWPatDom.zw).rg; }
// c is a calendar colour (sRGB); pt = (drought, soaked); amt = how exposed this crop is (irrigated ones less)
vec3 wPatTint(vec3 c, vec2 pt, float amt) {
  float l = dot(c, vec3(0.3, 0.59, 0.11));
  vec3 parched = mix(vec3(l * 1.04), vec3(0.74, 0.60, 0.42), 0.62);                 // bleached straw and bare brown ground
  c = mix(c, parched, clamp(pt.x * amt * 0.8, 0.0, 0.8));
  vec3 lush = c * vec3(0.76, 0.97, 0.72);                                            // deeper and greener, never brighter
  c = mix(c, lush, clamp(pt.y * 0.7, 0.0, 0.7));
  return c * mix(vec3(1.0), vec3(0.86, 0.90, 0.92), clamp(pt.y * 0.6, 0.0, 0.6));    // and soaked, like the ground around it
}`;
export function patUniforms(sh) { sh.uniforms.uWPat = patUniform.tex; sh.uniforms.uWPatDom = patUniform.dom; }
// --- end polish ---

export function makeFading(mat, fade, { tint = false, windows = null } = {}) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uCamPos = camUniform;
    sh.uniforms.uFade = fade; // vec2(start, end)
    let vs = sh.vertexShader;
    vs = vs.replace("#include <common>", `#include <common>
      uniform vec3 uCamPos; uniform vec2 uFade;
      ${tint ? "attribute float aTint;" : ""}
      ${windows ? "varying vec3 vWPos; varying vec3 vWNrm;" : ""}`);
    vs = vs.replace("#include <begin_vertex>", `
      vec4 _io = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      float _d = distance(_io.xyz, uCamPos);
      float _f = 1.0 - smoothstep(uFade.x, uFade.y, _d);
      vec3 transformed = position * _f;`);
    if (tint) {
      vs = vs.replace("#include <color_vertex>", `
        vColor = vec3(1.0);
        #ifdef USE_COLOR
          vColor *= color;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vColor *= mix(vec3(1.0), instanceColor.xyz, aTint);
        #endif`);
    }
    if (windows) {
      vs = vs.replace("#include <worldpos_vertex>", `#include <worldpos_vertex>
        vec4 _wp = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
        vWPos = _wp.xyz;
        vWNrm = normalize(mat3(modelMatrix * instanceMatrix) * normal);`);
      sh.uniforms.uNight = nightUniform;
      sh.uniforms.uGlow = windows.glow;
      let fs = sh.fragmentShader;
      fs = fs.replace("#include <common>", `#include <common>
        uniform float uNight; uniform float uGlow; varying vec3 vWPos; varying vec3 vWNrm;
        float _h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`);
      fs = fs.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        {
          float side = 1.0 - smoothstep(0.3, 0.6, abs(vWNrm.y));
          vec2 g = vec2((vWPos.x + vWPos.z) / 0.22, vWPos.y / 0.3);
          vec2 f = fract(g);
          float win = step(0.25, f.x) * step(0.35, f.y) * step(0.45, _h(floor(g)));
          totalEmissiveRadiance += vec3(1.0, 0.66, 0.3) * win * side * uNight * uGlow * 1.3;
        }`);
      sh.fragmentShader = fs;
    }
    sh.vertexShader = vs;
  };
  return mat;
}

export function makeFadingDepth(fade) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCamPos = camUniform;
    sh.uniforms.uFade = fade;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uCamPos; uniform vec2 uFade;")
      .replace("#include <begin_vertex>", `
        vec4 _io = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float _f = 1.0 - smoothstep(uFade.x, uFade.y, distance(_io.xyz, uCamPos));
        vec3 transformed = position * _f;`);
  };
  return m;
}

// Split a set of instances into spatial chunks so far-away chunks can be skipped entirely.
export function chunkedInstances(group, geometry, material, depthMat, items, fade, chunkKm = 600) {
  const buckets = new Map();
  for (const it of items) {
    const key = Math.floor(it.x / chunkKm) + "," + Math.floor(it.z / chunkKm);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(it);
  }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  const meshes = [];
  for (const [, arr] of buckets) {
    const im = new THREE.InstancedMesh(geometry, material, arr.length);
    let cx = 0, cz = 0;
    arr.forEach((it, i) => {
      q.setFromAxisAngle(up, it.rot || 0);
      s.set(it.sx, it.sy, it.sz);
      p.set(it.x, it.y, it.z);
      m4.compose(p, q, s);
      im.setMatrixAt(i, m4);
      c.copy(it.color);
      im.setColorAt(i, c);
      cx += it.x; cz += it.z;
    });
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.computeBoundingSphere();
    im.castShadow = true; im.receiveShadow = true;
    im.customDepthMaterial = depthMat;
    im.userData.center = new THREE.Vector3(cx / arr.length, 0, cz / arr.length);
    im.userData.radius = im.boundingSphere.radius;
    group.add(im);
    meshes.push(im);
  }
  return {
    meshes,
    update(camPos) {
      for (const m of meshes) {
        const d = m.userData.center.distanceTo(camPos) - m.userData.radius;
        m.visible = d < fade.value.y;
      }
    },
    dispose() { for (const m of meshes) { group.remove(m); m.dispose(); } },
  };
}
