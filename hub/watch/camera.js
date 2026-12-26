// The watch camera. Shots are lists of poses [lon, lat, distance km, yaw degrees, pitch degrees, weight]; the camera
// glides through them on a smooth curve. It drives the map's own camera, inside the limits a player has.
import { toXZ } from "../../map/src/geo.js";

const RAD = Math.PI / 180;
export const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
export const smoother = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * t * (t * (6 * t - 15) + 10); };
export const lerp = (a, b, t) => a + (b - a) * t;

/** A pose in map terms: { x, z, ld (log distance), yaw, pitch } in km and radians. */
export function pose([lon, lat, dist, yaw = 0, pitch = 30]) {
  const [x, z] = toXZ(lon, lat);
  return { x, z, ld: Math.log(dist), yaw: yaw * RAD, pitch: pitch * RAD };
}
const KEYS = ["x", "z", "ld", "yaw", "pitch"];

/** A smooth path through poses, u from 0 to 1. The sixth number of a pose is how long the leg after it takes, relative to the others. */
export class Path {
  constructor(keys) {
    this.p = keys.map(pose);
    if (this.p.length === 1) this.p.push({ ...this.p[0] });
    const w = keys.length > 1 ? keys.slice(0, -1).map((k) => k[5] || 1) : [1], sum = w.reduce((a, b) => a + b, 0);
    this.t = [0]; for (const x of w) this.t.push(this.t[this.t.length - 1] + x / sum);
    const n = this.p.length;
    this.m = this.p.map((p, i) => Object.fromEntries(KEYS.map((k) => {
      const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
      return [k, (this.p[b][k] - this.p[a][k]) / (this.t[b] - this.t[a])];
    })));
  }
  at(u, o = {}) {
    u = Math.max(0, Math.min(1, u));
    let i = 0; while (i < this.p.length - 2 && u > this.t[i + 1]) i++;
    const h = this.t[i + 1] - this.t[i], s = (u - this.t[i]) / h, s2 = s * s, s3 = s2 * s;
    for (const k of KEYS) o[k] = (2 * s3 - 3 * s2 + 1) * this.p[i][k] + (s3 - 2 * s2 + s) * h * this.m[i][k] + (3 * s2 - 2 * s3) * this.p[i + 1][k] + (s3 - s2) * h * this.m[i + 1][k];
    return o;
  }
}

/** A flight from one pose to another that rises over long hops, then lingers with a slow turn. */
export class Flight {
  constructor(from, to, seconds, { turn = 0.6, lift = 0.75, push = 0 } = {}) {
    this.a = { ...from }; this.b = { ...to }; this.T = seconds; this.turn = turn * RAD; this.push = push;
    while (this.b.yaw - this.a.yaw > Math.PI) this.b.yaw -= 2 * Math.PI;
    while (this.b.yaw - this.a.yaw < -Math.PI) this.b.yaw += 2 * Math.PI;
    const hop = Math.hypot(to.x - from.x, to.z - from.z);
    this.up = Math.max(0, Math.log(Math.max(1, hop * lift)) - Math.max(from.ld, to.ld));
  }
  at(t, o = {}) {
    const u = t / this.T, s = smoother(u), after = Math.max(0, t - this.T * 0.72), bump = Math.sin(Math.PI * Math.min(1, Math.max(0, u))) ** 2;
    for (const k of KEYS) o[k] = lerp(this.a[k], this.b[k], s);
    o.ld += this.up * bump; o.pitch = lerp(o.pitch, 60 * RAD, bump * Math.min(1, this.up));
    const drift = (after * after) / (after + 2.5);      // eases in as the flight ends, so the camera never stops dead
    o.yaw += this.turn * drift; o.ld -= this.push * drift;
    return o;
  }
}

/** Puts a pose on the map's camera, keeping it above the hills. */
export class Rig {
  constructor(oz) { this.oz = oz; this.ctl = oz.camera; this.y = null; this.lift = 0; this.o = {}; }
  ground(x, z) { return Math.max(0, this.oz.terrain.heightAt(x, z) || 0); }
  /** How much the pitch must rise for the camera to clear the land under and in front of it. */
  need(p, y) {
    const d = Math.exp(p.ld), sy = Math.sin(p.yaw), cy = Math.cos(p.yaw), back = Math.cos(p.pitch) * d, h = y + Math.sin(p.pitch) * d;
    let worst = 0;
    for (const f of [1.12, 1, 0.85, 0.7, 0.55]) {
      const g = this.ground(p.x + sy * back * f, p.z + cy * back * f) + 7, line = y + (h - y) * f;
      if (g > line) worst = Math.max(worst, (g - line) / (f * d));
    }
    return worst;
  }
  place(p, dt, ahead = null, snap = false) {
    const ctl = this.ctl, k = snap ? 1 : 1 - Math.exp(-dt * 1.6), gy = this.ground(p.x, p.z);
    this.y = this.y === null || snap ? gy : lerp(this.y, gy, k);
    const want = Math.max(this.need(p, this.y), ahead ? this.need(ahead, this.y) : 0);
    this.lift = snap ? want : lerp(this.lift, want, 1 - Math.exp(-dt * (want > this.lift ? 2.4 : 0.7)));
    const dist = Math.exp(p.ld) * (this.ctl.cam.aspect < 1 ? 1.35 : 1);      // stand back on an upright phone
    ctl.goal.set(p.x, this.y, p.z); ctl.target.copy(ctl.goal);
    ctl.dist = ctl.goalDist = dist; ctl.yaw = ctl.goalYaw = p.yaw;
    ctl.tiltOffset = 0; ctl.tiltOffset = ctl.goalTilt = p.pitch + this.lift - ctl.tiltFor(dist);
    ctl._place();
  }
}
