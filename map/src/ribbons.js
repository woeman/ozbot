import * as THREE from "three";
import { toXZ } from "./geo.js";

// Flat ribbons draped over the terrain (state borders, rivers). Width is applied in the
// vertex shader so it can grow with camera distance and stay readable when zoomed out.
export class Ribbon {
  constructor(scene, terrain, lines, { stepKm = 4, lift = 0.25, order = 2 } = {}) {
    this.T = terrain; this.lines = lines; this.stepKm = stepKm; this.lift = lift;
    this.width = { value: 3 };
    this.mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    this.mat.onBeforeCompile = (sh) => {
      sh.uniforms.uWidth = this.width;
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec3 aN; uniform float uWidth;")
        .replace("#include <begin_vertex>", "vec3 transformed = position + vec3(aN.x, 0.0, aN.y) * aN.z * uWidth;");
    };
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), this.mat);
    this.mesh.renderOrder = order;
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }
  rebuild() {
    const pos = [], nrm = [], idx = [];
    for (const line of this.lines) {
      const pts = [];
      for (let i = 0; i < line.length - 1; i++) {
        const [ax, az] = toXZ(line[i][0], line[i][1]), [bx, bz] = toXZ(line[i + 1][0], line[i + 1][1]);
        const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / this.stepKm));
        for (let s = 0; s < n; s++) pts.push([ax + ((bx - ax) * s) / n, az + ((bz - az) * s) / n]);
      }
      const last = line[line.length - 1]; pts.push(toXZ(last[0], last[1]));
      if (pts.length < 2) continue;
      const base = pos.length / 3;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
        let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
        const y = Math.max(0.05, this.T.heightAt(pts[i][0], pts[i][1])) + this.lift;
        for (const side of [-1, 1]) { pos.push(pts[i][0], y, pts[i][1]); nrm.push(-dz, dx, side); }
        if (i > 0) { const p = base + (i - 1) * 2; idx.push(p, p + 1, p + 2, p + 1, p + 3, p + 2); }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aN", new THREE.Float32BufferAttribute(nrm, 3));
    g.setIndex(idx);
    this.mesh.geometry.dispose();
    this.mesh.geometry = g;
  }
  set(color, opacity, width) { this.mat.color.set(color); this.mat.opacity = opacity; this.width.value = width; }
}
