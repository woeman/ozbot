import * as THREE from "three";

// Civilization-style strategy camera:
//  - left drag pans (the ground point under the cursor stays under the cursor)
//  - wheel zooms toward the cursor; tilt follows zoom (top-down when far, angled when close)
//  - right drag (or Q/E, left/right arrows) rotates, up/down arrows (or R/F) tilt; WASD pans; edge scroll optional
//  - Mac friendly: Shift / Option / Ctrl / Cmd + drag rotates and tilts; trackpad two-finger
//    scroll pans and pinch zooms; Safari two-finger rotate turns the map; touch screens get
//    one-finger pan and two-finger pinch / twist / tilt. On-screen buttons call nudge().
export class CivCamera {
  constructor(camera, dom, getS, bounds) {
    this.cam = camera; this.dom = dom; this.getS = getS; this.bounds = bounds;
    this.target = new THREE.Vector3(150, 0, 100); this.goal = this.target.clone();
    this.dist = 4200; this.goalDist = 4200;
    this.yaw = 0; this.goalYaw = 0;
    this.tiltOffset = 0; this.goalTilt = 0;
    this.keys = new Set();
    this.ray = new THREE.Raycaster();
    this.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.mouse = new THREE.Vector2(); this.mouseIn = false;
    this.drag = null;
    this.onClick = null;
    this.touches = new Map(); this.multi = null;
    this.gesture = null;
    this.hold = { yaw: 0, tilt: 0, zoom: 0 };
    // Safari (macOS) trackpad pinch / rotate gestures
    dom.addEventListener("gesturestart", (e) => { e.preventDefault(); this.gesture = { dist: this.goalDist, yaw: this.goalYaw, rot: e.rotation || 0 }; });
    dom.addEventListener("gesturechange", (e) => {
      e.preventDefault(); if (!this.gesture) return;
      const S = this.getS().camera;
      this.goalDist = THREE.MathUtils.clamp(this.gesture.dist / Math.max(0.2, e.scale), S.minDistKm, S.maxDistKm);
      if (S.trackpadRotate !== false) this.goalYaw = this.gesture.yaw + THREE.MathUtils.degToRad((e.rotation || 0) - this.gesture.rot);
    });
    dom.addEventListener("gestureend", (e) => { e.preventDefault(); this.gesture = null; });
    dom.addEventListener("contextmenu", (e) => e.preventDefault());
    dom.addEventListener("pointerdown", (e) => this._down(e));
    window.addEventListener("pointermove", (e) => this._move(e));
    window.addEventListener("pointerup", (e) => this._up(e));
    dom.addEventListener("wheel", (e) => this._wheel(e), { passive: false });
    dom.addEventListener("pointerenter", () => (this.mouseIn = true));
    dom.addEventListener("pointerleave", () => (this.mouseIn = false));
    window.addEventListener("keydown", (e) => { if (!(e.target instanceof HTMLInputElement)) this.keys.add(e.key.toLowerCase()); });
    window.addEventListener("keyup", (e) => this.keys.delete(e.key.toLowerCase()));
    window.addEventListener("blur", () => this.keys.clear());
  }
  _ndc(e) {
    const r = this.dom.getBoundingClientRect();
    return new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  }
  _ground(ndc) {
    this.ray.setFromCamera(ndc, this.cam);
    const p = new THREE.Vector3();
    return this.ray.ray.intersectPlane(this.plane, p) ? p : null;
  }
  _down(e) {
    if (e.pointerType === "touch") {
      this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.touches.size >= 2) { this.drag = null; this._startMulti(); return; }
    }
    const ndc = this._ndc(e);
    // rotate/tilt with right or middle button, or with any modifier key (Mac: Ctrl-click is a right click)
    const rot = e.button === 2 || e.button === 1 || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey;
    this.drag = { button: rot ? 2 : 0, x: e.clientX, y: e.clientY, moved: 0, start: this._ground(ndc), ndc, yaw: this.goalYaw, tilt: this.goalTilt };
    this.dom.setPointerCapture?.(e.pointerId);
  }
  _startMulti() {
    const [a, b] = [...this.touches.values()];
    this.multi = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, ang: Math.atan2(b.y - a.y, b.x - a.x), my: (a.y + b.y) / 2, mx: (a.x + b.x) / 2,
      dist: this.goalDist, yaw: this.goalYaw, tilt: this.goalTilt, start: this._ground(this._ndcXY((a.x + b.x) / 2, (a.y + b.y) / 2)) };
  }
  _ndcXY(x, y) { return this._ndc({ clientX: x, clientY: y }); }
  _moveMulti() {
    const S = this.getS().camera, m = this.multi, [a, b] = [...this.touches.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y) || 1, ang = Math.atan2(b.y - a.y, b.x - a.x), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    this.goalDist = THREE.MathUtils.clamp(m.dist * (m.d / d), S.minDistKm, S.maxDistKm);
    this.goalYaw = m.yaw + (ang - m.ang);
    // both fingers sliding up or down together tilts; otherwise the midpoint pans the map
    const dy = my - m.my;
    if (Math.abs(d - m.d) < 40 && Math.abs(dy) > 30 && Math.abs(mx - m.mx) < Math.abs(dy) * 0.5) this.goalTilt = THREE.MathUtils.clamp(m.tilt + dy * 0.003, -0.6, 0.6);
    else if (m.start) {
      const now = this._ground(this._ndcXY(mx, my));
      if (now) { const delta = m.start.clone().sub(now); delta.y = 0; this.goal.add(delta); this.target.add(delta); this._clamp(); this._place(); }
    }
  }
  _move(e) {
    if (e.pointerType === "touch" && this.touches.has(e.pointerId)) {
      this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.multi && this.touches.size >= 2) { this._moveMulti(); return; }
    }
    const ndc = this._ndc(e); this.mouse.copy(ndc);
    if (!this.drag) return;
    const d = this.drag;
    d.moved = Math.max(d.moved, Math.hypot(e.clientX - d.x, e.clientY - d.y));
    if (d.button === 0 && d.start) {
      // keep the grabbed ground point under the cursor (computed with the current camera)
      const now = this._ground(ndc);
      if (now) { const delta = d.start.clone().sub(now); delta.y = 0; this.goal.add(delta); this.target.add(delta); this._clamp(); this._place(); }
    } else if (d.button === 2 || d.button === 1) {
      this.goalYaw = d.yaw - (e.clientX - d.x) * 0.005;
      this.goalTilt = THREE.MathUtils.clamp(d.tilt + (e.clientY - d.y) * 0.003, -0.6, 0.6);
    }
  }
  _up(e) {
    if (e.pointerType === "touch") {
      this.touches.delete(e.pointerId);
      if (this.multi) { if (this.touches.size < 2) this.multi = null; this.drag = null; return; }
    }
    if (this.drag && this.drag.moved < 5 && this.drag.button === 0 && this.onClick) this.onClick(this._ndc(e));
    this.drag = null;
  }
  _isTrackpad(e) {
    // Mouse wheels report whole notches (wheelDeltaY in steps of 120, or line mode in Firefox).
    // Trackpads report pixel deltas, often with sideways movement.
    if (e.deltaMode !== 0) return false;
    if (e.deltaX !== 0) return true;
    if (typeof e.wheelDeltaY === "number" && e.wheelDeltaY !== 0) return e.wheelDeltaY !== -3 * e.deltaY ? false : Math.abs(e.wheelDeltaY) % 120 !== 0 || Math.abs(e.deltaY) < 40;
    return Math.abs(e.deltaY) < 40;
  }
  _wheel(e) {
    e.preventDefault();
    const S = this.getS().camera;
    // trackpad two-finger scroll pans (pinch arrives as ctrl+wheel and zooms)
    if (!e.ctrlKey && S.trackpadPan !== false && this._isTrackpad(e)) {
      if (e.shiftKey || e.altKey) { // Shift/Option + two-finger scroll rotates and tilts
        this.goalYaw -= e.deltaX * 0.004; this.goalTilt = THREE.MathUtils.clamp(this.goalTilt + e.deltaY * 0.002, -0.6, 0.6); return;
      }
      const k = this.dist * 0.0011 * S.panSpeed, c = Math.cos(this.yaw), s = Math.sin(this.yaw);
      this.goal.x += (e.deltaX * c + e.deltaY * s) * k; this.goal.z += (-e.deltaX * s + e.deltaY * c) * k; this._clamp();
      return;
    }
    const dy = e.ctrlKey ? e.deltaY * 4 : e.deltaY; // pinch deltas are small
    const f = Math.exp(Math.sign(dy) * Math.min(Math.abs(dy), 120) * 0.0018 * S.zoomSpeed);
    const before = this.goalDist;
    this.goalDist = THREE.MathUtils.clamp(this.goalDist * f, S.minDistKm, S.maxDistKm);
    // zoom toward the cursor
    const p = this._ground(this._ndc(e));
    if (p && this.goalDist < before) {
      const k = 1 - this.goalDist / before;
      this.goal.x += (p.x - this.goal.x) * k * 0.9; this.goal.z += (p.z - this.goal.z) * k * 0.9;
      this._clamp();
    }
  }
  _clamp() {
    const b = this.bounds, m = 100;
    this.goal.x = THREE.MathUtils.clamp(this.goal.x, b.x0 + m, b.x1 - m);
    this.goal.z = THREE.MathUtils.clamp(this.goal.z, b.z0 + m, b.z1 - m);
  }
  flyTo(x, z, dist, yaw = null) {
    this.goal.set(x, 0, z); this._clamp();
    if (dist) this.goalDist = dist;
    if (yaw !== null) this.goalYaw = yaw;
  }
  // on-screen buttons: one tap gives a step, holding repeats (see hold in update)
  nudge(kind, dir) {
    const S = this.getS().camera;
    if (kind === "yaw") this.goalYaw += dir * Math.PI / 8;
    else if (kind === "tilt") this.goalTilt = THREE.MathUtils.clamp(this.goalTilt + dir * 0.15, -0.6, 0.6);
    else if (kind === "zoom") this.goalDist = THREE.MathUtils.clamp(this.goalDist * (dir > 0 ? 0.7 : 1 / 0.7), S.minDistKm, S.maxDistKm);
    else if (kind === "north") { this.goalYaw = Math.round(this.goalYaw / (Math.PI * 2)) * Math.PI * 2; this.goalTilt = 0; }
  }
  snap() { this.target.copy(this.goal); this.dist = this.goalDist; this.yaw = this.goalYaw; this.tiltOffset = this.goalTilt; this._place(); }
  tiltFor(dist) {
    const S = this.getS().camera;
    const t = (Math.log(dist) - Math.log(S.minDistKm)) / (Math.log(S.maxDistKm) - Math.log(S.minDistKm));
    const deg = THREE.MathUtils.lerp(S.tiltNearDeg, S.tiltFarDeg, THREE.MathUtils.clamp(t, 0, 1) ** 0.8);
    return THREE.MathUtils.clamp(THREE.MathUtils.degToRad(deg) + this.tiltOffset, 0.25, 1.5);
  }
  update(dt) {
    const S = this.getS().camera;
    // keyboard pan / rotate / tilt
    const sp = this.dist * 0.9 * S.panSpeed * dt;
    let mx = 0, mz = 0;
    // OzBot camera controls (the same on every map in the game, see hub/nav/oz-nav.js): WASD move,
    // J/L turn, I tilts toward the horizon, K looks straight down (the arrows, Q/E and R/F do the same).
    if (this.keys.has("w")) mz -= 1;
    if (this.keys.has("s")) mz += 1;
    if (this.keys.has("a")) mx -= 1;
    if (this.keys.has("d")) mx += 1;
    if (S.edgeScroll && this.mouseIn && !this.drag) {
      if (this.mouse.x > 0.96) mx += 1; if (this.mouse.x < -0.96) mx -= 1;
      if (this.mouse.y > 0.94) mz -= 1; if (this.mouse.y < -0.94) mz += 1;
    }
    if (mx || mz) {
      const c = Math.cos(this.yaw), s = Math.sin(this.yaw);
      this.goal.x += (mx * c + mz * s) * sp; this.goal.z += (-mx * s + mz * c) * sp; this._clamp();
    }
    if (this.hold.yaw) this.goalYaw += this.hold.yaw * dt * 1.2;
    if (this.hold.tilt) this.goalTilt = THREE.MathUtils.clamp(this.goalTilt + this.hold.tilt * dt * 0.8, -0.6, 0.6);
    if (this.hold.zoom) this.goalDist = THREE.MathUtils.clamp(this.goalDist * (1 - this.hold.zoom * dt * 1.5), S.minDistKm, S.maxDistKm);
    if (this.keys.has("j") || this.keys.has("q") || this.keys.has("arrowleft")) this.goalYaw += dt * 1.2;
    if (this.keys.has("l") || this.keys.has("e") || this.keys.has("arrowright")) this.goalYaw -= dt * 1.2;
    if (this.keys.has("k") || this.keys.has("r") || this.keys.has("arrowdown")) this.goalTilt = Math.min(0.6, this.goalTilt + dt * 0.8);
    if (this.keys.has("i") || this.keys.has("f") || this.keys.has("arrowup")) this.goalTilt = Math.max(-0.6, this.goalTilt - dt * 0.8);
    if (this.keys.has("=") || this.keys.has("+")) this.goalDist = Math.max(S.minDistKm, this.goalDist * (1 - dt * 1.5));
    if (this.keys.has("-")) this.goalDist = Math.min(S.maxDistKm, this.goalDist * (1 + dt * 1.5));
    const k = 1 - Math.pow(S.smoothing, dt * 10);
    if (!(this.drag && this.drag.button === 0)) this.target.lerp(this.goal, k);
    this.dist += (this.goalDist - this.dist) * k;
    this.yaw += (this.goalYaw - this.yaw) * k;
    this.tiltOffset += (this.goalTilt - this.tiltOffset) * k;
    this._place();
  }
  _place() {
    const S = this.getS().camera;
    const pitch = this.tiltFor(this.dist);
    const c = this.cam;
    const h = Math.sin(pitch) * this.dist, back = Math.cos(pitch) * this.dist;
    c.position.set(this.target.x + Math.sin(this.yaw) * back, this.target.y + h, this.target.z + Math.cos(this.yaw) * back);
    c.lookAt(this.target);
    c.fov = S.fovDeg;
    c.near = Math.max(0.5, this.dist * 0.02);
    c.far = this.dist * 6 + 4000;
    c.updateProjectionMatrix();
  }
}
