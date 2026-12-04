// --- flora agent ---
// Shared helpers for the seasonal flora, farm and vineyard ornaments.
//  - One material recipe ("season material") that shrinks instances with camera distance (fade out, optional fade
//    in for far LODs, optional growth with distance) and colours parts of a model by the month:
//      aSlot (per vertex):  -1 fixed vertex colour, -2 vertex colour x instance colour, -3, -4, ... optional parts
//                           (shown when bit 1, 2, 4 ... of aSeason.z is set; crop models only),
//                           10 bloom part: instance colour (leaf) -> aBloom (flower) during the aSeason window,
//                           0..3 crop part: crop type = aSeason[slot], coloured by the crop calendar below.
//      aSeason (per instance): bloom start month, bloom length (months), size kept out of season, shrink flag (0/1)
//                              (or, for crop models: x = type0 + 8 * type1, y = type2 + 8 * type3, z = w = 0).
//  - A chunked instancer that adds those per-instance attributes and culls chunks by distance.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { camUniform, PAT_GLSL, patUniforms } from "./fade.js";

export const monthUniform = { value: 3 };

// paint a geometry part: flat vertex colour + slot id
export function sp(geo, hex, slot = -1) {
  geo = geo.index ? geo.toNonIndexed() : geo;
  for (const a of Object.keys(geo.attributes)) if (a !== "position" && a !== "normal") geo.deleteAttribute(a);
  if (!geo.attributes.normal) geo.computeVertexNormals();
  const n = geo.attributes.position.count, c = new THREE.Color(hex);
  const col = new Float32Array(n * 3), s = new Float32Array(n).fill(slot);
  for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  geo.setAttribute("aSlot", new THREE.BufferAttribute(s, 1));
  return geo;
}
export const smerge = (parts) => mergeGeometries(parts);
export const tris = (g) => g.attributes.position.count / 3;

// crop calendar for the southern wheat-sheep belt (month 1 = Jan). Muted, board-game colours.
// 0 wheat/barley, 1 canola, 2 pasture, 3 fallow / ploughed, 4 irrigated (lucerne, rice, orchards),
// 5 vine canopy, 6 vineyard inter-row grass
const CROP_GLSL = `
vec3 _k(int t, int m) {
  // m = 0..11 (Jan..Dec)
  if (t == 0) { // wheat
    if (m <= 3) return vec3(0.74, 0.67, 0.47);           // stubble
    if (m == 4) return vec3(0.50, 0.40, 0.29);           // ploughed, sowing
    if (m == 5) return vec3(0.50, 0.49, 0.32);           // just up
    if (m <= 8) return vec3(0.52, 0.58, 0.36);           // green crop
    if (m == 9) return vec3(0.66, 0.64, 0.36);           // turning
    return vec3(0.78, 0.65, 0.36);                       // gold, harvest
  }
  if (t == 1) { // canola
    if (m <= 3) return vec3(0.70, 0.64, 0.46);
    if (m == 4) return vec3(0.50, 0.40, 0.29);
    if (m <= 6) return vec3(0.50, 0.57, 0.35);
    if (m <= 8) return vec3(0.82, 0.74, 0.38);           // flowering yellow
    if (m == 9) return vec3(0.56, 0.58, 0.33);
    if (m == 10) return vec3(0.68, 0.58, 0.36);
    return vec3(0.72, 0.64, 0.45);
  }
  if (t == 2) { // dryland pasture
    if (m <= 2) return vec3(0.68, 0.61, 0.41);
    if (m <= 4) return vec3(0.62, 0.60, 0.40);
    if (m <= 9) return vec3(0.55, 0.60, 0.39);
    return vec3(0.66, 0.60, 0.39);
  }
  if (t == 3) { // fallow / ploughed
    if (m >= 5 && m <= 8) return vec3(0.47, 0.43, 0.30);
    return vec3(0.53, 0.41, 0.29);
  }
  if (t == 4) { // irrigated
    if (m <= 3 || m >= 10) return vec3(0.46, 0.56, 0.34);
    return vec3(0.50, 0.57, 0.38);
  }
  if (t == 5) { // vine canopy
    if (m <= 1) return vec3(0.36, 0.50, 0.25);           // dense summer green
    if (m == 2) return vec3(0.42, 0.52, 0.26);           // harvest
    if (m == 3) return vec3(0.72, 0.60, 0.28);           // autumn gold
    if (m == 4) return vec3(0.64, 0.36, 0.22);           // autumn red
    if (m <= 7) return vec3(0.46, 0.38, 0.30);           // bare, pruned canes
    if (m == 8) return vec3(0.60, 0.68, 0.38);           // budburst
    return vec3(0.42, 0.58, 0.29);
  }
  // 6 inter-row grass
  if (m >= 5 && m <= 9) return vec3(0.50, 0.59, 0.36);
  if (m == 4 || m == 10) return vec3(0.58, 0.57, 0.39);
  return vec3(0.62, 0.55, 0.39);
}
vec3 cropCol(float t, float month, vec2 pat) {
  float mm = mod(month - 1.0, 12.0);
  int a = int(floor(mm)), b = int(mod(floor(mm) + 1.0, 12.0));
  int ti = int(t + 0.5);
  vec3 c = mix(_k(ti, a), _k(ti, b), smoothstep(0.55, 1.0, fract(mm)));
  if (pat.x + pat.y > 0.02) c = wPatTint(c, pat, ti == 4 ? 0.5 : 1.0);   // polish: drought browns, rain greens (irrigated holds on)
  return pow(c, vec3(2.2));   // the calendar is written in sRGB; vertex colours are linear
}`;

const COMMON = `
uniform vec3 uCamPos; uniform vec4 uFade; uniform vec2 uGrow; uniform float uMonth;
attribute float aSlot; attribute vec4 aSeason; attribute vec3 aBloom;
float seasonWin(float start, float len) {
  if (len >= 12.0) return 1.0;
  if (len <= 0.0) return 0.0;
  float ph = mod(uMonth - start + 24.0, 12.0);
  return smoothstep(0.0, 0.5, ph) * (1.0 - smoothstep(len - 0.5, len, ph));
}
float floraScale(out float bl) {
  vec4 io = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  float d = distance(io.xyz, uCamPos);
  float f = 1.0 - smoothstep(uFade.x, uFade.y, d);
  if (uFade.w > 0.0) f *= smoothstep(uFade.z, uFade.w, d);
  if (uGrow.x > 0.0) f *= clamp(d / uGrow.x, 1.0, uGrow.y);
  bl = (aSlot > 9.5 || aSeason.w > 0.5) ? seasonWin(aSeason.x, aSeason.y) : 0.0;
  if (aSeason.w > 0.5) f *= mix(aSeason.z, 1.0, bl);   // out of season: shrinks to aSeason.z of full size
  // optional parts (slot -3, -4, ... = flag bit 1, 2, 4 ... of aSeason.z): collapsed unless the instance has the bit
  else if (aSlot < -2.5) { float bit = exp2(-aSlot - 3.0); f *= step(0.5, mod(floor(aSeason.z / bit + 0.01), 2.0)); }
  return f;
}`;

// fade: { value: Vector4(outStart, outEnd, inStart, inEnd) }, grow: { value: Vector2(refKm, max) }
// `crops: true` for the materials that really have crop parts (farm tiles, vineyards): only those read the weather
// patterns (one texture lookup per crop vertex). Trees and flowers, millions of vertices, are left exactly as they were.
export function seasonMaterial(fade, grow, key, { polygonOffset = 0, roughness = 0.9, crops = false } = {}) {
  const uniforms = (sh) => { sh.uniforms.uCamPos = camUniform; sh.uniforms.uFade = fade; sh.uniforms.uGrow = grow; sh.uniforms.uMonth = monthUniform; };
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness, flatShading: true });
  if (polygonOffset) { mat.polygonOffset = true; mat.polygonOffsetFactor = -polygonOffset; mat.polygonOffsetUnits = -polygonOffset * 2; }
  mat.onBeforeCompile = (sh) => {
    uniforms(sh); if (crops) patUniforms(sh);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\n" + COMMON + (crops ? PAT_GLSL : "vec3 wPatTint(vec3 c, vec2 pt, float amt) { return c; }\n") + CROP_GLSL)
      .replace("#include <color_vertex>", `
        float _bl; float _fs = floraScale(_bl);
        vColor = color;
        if (aSlot > 9.5) vColor *= mix(instanceColor, aBloom, _bl);
        else if (aSlot > -0.5) {
          float pk = aSlot < 1.5 ? aSeason.x : aSeason.y;
          float ct = mod(aSlot, 2.0) < 0.5 ? mod(pk, 8.0) : floor(pk / 8.0);
          vColor *= cropCol(ct, uMonth, ${crops ? "wPat((modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xz)" : "vec2(0.0)"}) * instanceColor;
        }
        else if (aSlot > -1.5) {}
        else vColor *= instanceColor;`)
      .replace("#include <begin_vertex>", "vec3 transformed = position * _fs;");
  };
  mat.customProgramCacheKey = () => "flora-season-" + key;
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depth.onBeforeCompile = (sh) => {
    uniforms(sh);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\n" + COMMON)
      .replace("#include <begin_vertex>", "float _bl; vec3 transformed = position * floraScale(_bl);");
  };
  depth.customProgramCacheKey = () => "flora-season-depth-" + key;
  return { mat, depth };
}

// items: { x, y, z, s | (sx, sy, sz), q (Quaternion) | rot, color (Color), season: [4], bloom: Color }
// thin (0..1): far chunks draw only this share of their instances (a random subset: instances are shuffled), easing
// in between the fade-out distances, which cuts the vertex work where the instances are shrinking away anyway.
export function seasonChunks(group, geometry, mat, depth, items, fade, chunkKm = 600, shadows = true, thin = 1) {
  const buckets = new Map();
  let seed = items.length * 7 + 13;
  const rr = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (const it of items) { const k = Math.floor(it.x / chunkKm) + "," + Math.floor(it.z / chunkKm); if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(it); }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const meshes = [], geos = [];
  for (const [, arr] of buckets) {
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rr() * (i + 1)); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    const g = new THREE.BufferGeometry();
    for (const a of Object.keys(geometry.attributes)) g.setAttribute(a, geometry.attributes[a]);
    const n = arr.length, se = new Float32Array(n * 4), bl = new Float32Array(n * 3);
    const im = new THREE.InstancedMesh(g, mat, n);
    let cx = 0, cz = 0;
    arr.forEach((it, i) => {
      if (it.q) q.copy(it.q); else q.setFromAxisAngle(up, it.rot || 0);
      if (it.s !== undefined) s.setScalar(it.s); else s.set(it.sx, it.sy, it.sz);
      p.set(it.x, it.y, it.z); m4.compose(p, q, s); im.setMatrixAt(i, m4); im.setColorAt(i, it.color);
      const sv = it.season || [0, 0, 0, 0]; se[i * 4] = sv[0]; se[i * 4 + 1] = sv[1]; se[i * 4 + 2] = sv[2]; se[i * 4 + 3] = sv[3];
      const b = it.bloom || it.color; bl[i * 3] = b.r; bl[i * 3 + 1] = b.g; bl[i * 3 + 2] = b.b;
      cx += it.x; cz += it.z;
    });
    g.setAttribute("aSeason", new THREE.InstancedBufferAttribute(se, 4));
    g.setAttribute("aBloom", new THREE.InstancedBufferAttribute(bl, 3));
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.computeBoundingSphere(); im.castShadow = shadows; im.receiveShadow = true; im.customDepthMaterial = depth;
    im.userData.center = new THREE.Vector3(cx / n, 0, cz / n); im.userData.radius = im.boundingSphere.radius; im.userData.n = n;
    group.add(im); meshes.push(im); geos.push(g);
  }
  const tri = tris(geometry) * items.length;
  return {
    meshes, tris: tri,
    update(camPos) {
      const f = fade.value;
      for (const m of meshes) {
        const d = m.userData.center.distanceTo(camPos), r = m.userData.radius;
        m.visible = d - r < f.y && (f.w <= 0 || d + r > f.z);
        if (thin < 1 && m.visible) {
          const t = Math.min(1, Math.max(0, (d - r - f.x) / Math.max(1, f.y - f.x)));
          m.count = Math.max(1, Math.ceil(m.userData.n * (1 - (1 - thin) * t * t * (3 - 2 * t))));
        }
      }
    },
    dispose() { for (const m of meshes) { group.remove(m); m.dispose(); } for (const g of geos) g.dispose(); },
  };
}

// The wheat-sheep belt and other cropping districts (lon0, lon1, lat0 (north), lat1 (south)), whatever colour zone
// the rainfall puts them in: 0 outside .. 1 well inside (soft 0.35 degree edges).
const AG = [
  [115.9, 119.6, -28.6, -33.9], [117.2, 120.0, -32.3, -33.9], [120.9, 123.6, -33.1, -34.0],   // WA wheatbelt, Esperance
  [134.8, 137.0, -32.3, -34.6], [137.3, 139.0, -32.6, -35.0], [139.3, 141.0, -34.0, -36.0], [140.2, 141.0, -36.0, -37.8],   // SA
  [141.0, 143.8, -34.8, -37.2], [141.5, 144.3, -37.2, -38.4], [143.8, 146.5, -35.8, -36.9],   // VIC: Wimmera / Mallee, Western District, north
  [144.0, 148.0, -34.0, -35.9], [146.5, 149.5, -31.5, -34.0], [149.0, 151.0, -29.0, -31.8],   // NSW: Riverina, Central West, Liverpool Plains
  [150.3, 152.0, -26.8, -28.6], [147.8, 149.5, -22.8, -24.6],                                 // QLD: Darling Downs, Central Highlands
];
export function agRegion(lon, lat) {
  let w = 0;
  for (const [a, b, n, s] of AG) {
    const e = Math.min(lon - a, b - lon, n - lat, lat - s);
    if (e > -0.35) w = Math.max(w, Math.min(1, (e + 0.35) / 0.7));
  }
  return w;
}

// a ground-hugging frame: quaternion that tilts +Y to the terrain normal and spins by rot. null if too steep.
export function groundFrame(T, x, z, rot, maxSlope = 1, e = 1.5) {
  const hx = (T.heightAt(x + e, z) - T.heightAt(x - e, z)) / (2 * e), hz = (T.heightAt(x, z + e) - T.heightAt(x, z - e)) / (2 * e);
  if (Math.hypot(hx, hz) > maxSlope) return null;
  const n = new THREE.Vector3(-hx, 1, -hz).normalize();
  return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot));
}
// base height for a flat tile (half sizes hx along rot, hz across) tilted to the local slope, lifted so no part of the
// footprint sinks into the terrain (the terrain is bilinear between 6 km cells, so a plane cuts into hillsides)
export function tileLift(T, x, z, rot, ax, az, e = 1.5) {
  const y0 = T.heightAt(x, z), gx = (T.heightAt(x + e, z) - T.heightAt(x - e, z)) / (2 * e), gz = (T.heightAt(x, z + e) - T.heightAt(x, z - e)) / (2 * e);
  const c = Math.cos(rot), s = Math.sin(rot);
  let lift = 0;
  for (const [u, v] of [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const dx = u * ax * c + v * az * s, dz = -u * ax * s + v * az * c;
    lift = Math.max(lift, T.heightAt(x + dx, z + dz) - (y0 + gx * dx + gz * dz));
  }
  return y0 + Math.min(lift, 1.5);
}
// --- end flora agent ---
