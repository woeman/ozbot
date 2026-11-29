// GLSL for the hub's map effects. Colours are written in display (sRGB) space and the shaders skip three's
// tone mapping and colour conversion on purpose, so an effect looks the same at noon and at dusk.

export const T = { fire: 0, megafire: 0, flood: 2, drought: 3, quake: 4, blackout: 5, disease: 6, boom: 7, frost: 8, snow: 9, hail: 10, cyclone: 11, mice: 12, locusts: 13, port: 14, pulse: 15 };
export const P = { fire: 0, cyclone: 1, hail: 2, drought: 3, mice: 4, locusts: 5, boom: 6, snow: 7, frost: 7, quake: 8 };
export const C = { cyclone: 0, hail: 1, pall: 2 };

const NOISE = /* glsl */ `
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.; a *= .5; } return s; }
`;
const FRONT = /* glsl */ `
uniform float uFront[16];
float frontR(vec2 d){ float x = (atan(d.y, d.x) / 6.2831853 + .5) * 16.; int i = int(floor(x)); float f = fract(x);
  int i0 = i - (i / 16) * 16; int j = i + 1; int i1 = j - (j / 16) * 16; return mix(uFront[i0], uFront[i1], f); }
`;

// ------------------------------------------------------------------ ground decal (a disc draped on the terrain)
export const decalVert = /* glsl */ `
attribute vec2 aUv; attribute float aH;
uniform float uScale, uLift, uSeaY, uMask;
varying vec2 vUv; varying float vH;
void main(){
  vec3 p = position; p.xz *= uScale;
  p.y = max(position.y, uSeaY) + uLift;
  vUv = aUv; vH = aH;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
}`;

export const decalFrag = /* glsl */ `
precision highp float;
uniform int uType;
uniform float uTime, uSeed, uAlpha, uInt, uWarn, uAct, uRec, uR, uFar, uSeaY, uMask, uGrow, uLevel, uPeak, uProg;
uniform vec3 uColor;
varying vec2 vUv; varying float vH;
${NOISE}${FRONT}
float voro(vec2 p){ vec2 i = floor(p), f = fract(p); float d1 = 9., d2 = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)); vec2 o = vec2(hash(i + g), hash(i + g + 7.7));
    float d = length(g + o - f); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
  return d2 - d1; }
void main(){
  float r = length(vUv); if (r > 1.) discard;
  float ang = atan(vUv.y, vUv.x);
  vec2 km = vUv * uR;                       // kilometres from the centre
  float land = mix(1., smoothstep(uSeaY + .05, uSeaY + .45, vH), uMask);
  float edge = smoothstep(1., .8, r);
  float lw = .035 + uFar * .03;              // line weight grows when the camera is far away
  vec3 col = uColor; float a = 0.;
  float act = uAct, rec = uRec;

  if (uType == 0) {                          // fire: a burnt patch behind an irregular creeping front
    float fr = frontR(vUv) * uGrow;
    float rr = r / max(fr, .001);
    float n = noise(km * .7 + uSeed), fl = noise(km * 1.3 + vec2(uTime * 2.5, -uTime * 1.7));
    float burnt = 1. - smoothstep(.93, 1.02, rr + (n - .5) * .12);
    vec3 char = mix(vec3(.07, .055, .05), vec3(.20, .17, .15), n * .7 + rec * .35);
    float ember = pow(noise(km * 2.1 + uSeed * 3.), 5.) * (0.4 + fl) * smoothstep(.2, 1., rr) * act;
    char += vec3(1., .42, .08) * ember * 2.2;
    float front = exp(-pow((rr - 1.) / (lw * 2.2), 2.)) * act;
    vec3 flame = mix(vec3(1., .22, .03), vec3(1., .86, .32), fl * front);
    float glow = exp(-max(rr - 1., 0.) * 4.5) * step(1., rr) * act * (.7 + .3 * fl);
    col = mix(char, flame, clamp(front * 1.4, 0., 1.));
    col = mix(col, vec3(1., .5, .12), glow * (1. - burnt));
    a = max(burnt * (.9 * act + .7 * rec), max(front, glow * .75));
    a *= land;
  } else if (uType == 2) {                   // flood: water lying on the low ground
    float n = fbm(km * .12 + uSeed);
    float lvl = uLevel + (n - .5) * 1.2;
    float wet = smoothstep(lvl + .25, lvl - .25, vH) * edge;
    float mud = smoothstep(uPeak + .5, uPeak - .3, vH) * edge;
    float rip = noise(km * .9 + vec2(uTime * .6, uTime * .35)) * .5 + noise(km * 2.3 - vec2(uTime * .4, 0.)) * .5;
    vec3 water = mix(vec3(.52, .40, .25), vec3(.30, .43, .46), smoothstep(.0, 1., (lvl - vH) * .4 + rip * .3));
    water = mix(water, vec3(.40, .33, .22), fbm(km * .35 - vec2(uTime * .15, 0.)) * .45);
    water += vec3(.95, .97, 1.) * smoothstep(.72, .95, rip) * .35;
    float shore = smoothstep(.35, 0., abs(vH - lvl)) * wet;
    water = mix(water, vec3(.85, .8, .68), shore * .45);
    vec3 mudc = mix(vec3(.30, .22, .13), vec3(.42, .32, .20), n);
    float wa = wet * .93 * (act + rec * .25);
    col = mix(mudc, water, clamp(wa * 1.6, 0., 1.));
    a = max(wa, mud * (.62 * rec + .3 * act)) * land;
  } else if (uType == 3) {                   // drought: parched ground, cracked like a dry dam
    float s = 13. / uR;
    vec2 wk = km + (vec2(fbm(km * .03 + uSeed), fbm(km * .03 + uSeed + 9.)) - .5) * uR * .12;
    float c1 = voro(wk * s + uSeed), c2 = voro(wk * s * 3.1 + uSeed * 2.);
    float nn = fbm(km * .045 + uSeed);
    float crack = smoothstep(.05, .0, c1) * smoothstep(.25, .55, nn + .15) * .85 + smoothstep(.04, .0, c2) * .3;
    vec3 dry = mix(vec3(.86, .66, .40), vec3(.70, .44, .24), nn);
    dry = mix(dry, vec3(.93, .80, .58), smoothstep(.6, .9, noise(km * .25 + uSeed)) * .5);
    col = mix(dry, vec3(.30, .17, .09), crack);
    float soft = smoothstep(1., .45, r + (nn - .5) * .35);
    a = soft * (.62 + .18 * nn + crack * .25) * (act * (.6 + .4 * uInt) + rec * .3) * land;
  } else if (uType == 4) {                   // earthquake: rings running out from the epicentre, ground split
    float w = fract(r * 4. - uTime * .8);
    float ring = smoothstep(.0, .18, w) * smoothstep(.5, .18, w) * smoothstep(1., .7, r);
    float wob = noise(vec2(r * 7., uSeed)) * .6;
    float jag = smoothstep(.09, .0, abs(fract((ang + wob) * .9549) - .5) * (.4 + r * 2.5)) * smoothstep(.85, .3, r);
    col = mix(vec3(.96, .86, .66), vec3(.72, .16, .10), ring);
    col = mix(col, vec3(.10, .06, .05), jag);
    a = max(ring * (.95 - r * .45) * act, jag * .9 * (act + rec * .8)) + smoothstep(.5, 0., r) * .3 * act;
    a *= mix(1., land, .6);
  } else if (uType == 5) {                   // blackout: the lights go out
    float n = noise(km * 1.4 + uSeed);
    vec2 cell = floor(km * 1.1); float lamp = step(.82, hash(cell + uSeed));
    float blink = step(.93, hash(cell + floor(uTime * 6.)));
    vec2 f = fract(km * 1.1) - .5; float dot_ = smoothstep(.28, .05, length(f));
    col = mix(vec3(.03, .04, .09), vec3(.08, .09, .16), n);
    col += vec3(1., .85, .45) * lamp * blink * dot_ * 1.5 * act;
    a = smoothstep(1., .55, r) * (.78 * act + .25 * rec) + lamp * blink * dot_ * act * .6;
  } else if (uType == 6) {                   // disease: quarantine rings
    float w = fract(r * 3. - uTime * .35);
    float ring = smoothstep(.0, .08, w) * smoothstep(.22, .08, w);
    float outer = smoothstep(lw, 0., abs(r - .92)) * step(.5, fract(ang * 3.8197 + uTime * .25));
    float cross_ = 0.;
    col = mix(vec3(.96, .70, .16), vec3(.82, .16, .10), ring * .6 + outer * .2);
    a = (ring * (1. - r * .6) * .7 + outer * .95 + (1. - r) * .16) * (act + rec * .35) + cross_;
    a *= mix(1., land, .5);
  } else if (uType == 7) {                   // boom: a warm glow and slow rays of gold
    float rays = pow(.5 + .5 * sin(ang * 9. + uTime * .5 + noise(vec2(ang * 2., uSeed)) * 2.), 3.);
    float glow = pow(1. - r, 1.6);
    col = mix(vec3(1., .78, .28), vec3(1., .95, .7), glow);
    a = (glow * .55 + rays * glow * .45 + smoothstep(lw, 0., abs(r - .9)) * .5) * (act + rec * .3);
  } else if (uType == 8 || uType == 9) {     // frost and snow: a pale sheen that glitters
    float n = fbm(km * (uType == 8 ? .16 : .18) + uSeed);
    float fine = fbm(km * 1.1 + uSeed * 3.);
    float high = uType == 9 ? smoothstep(uLevel - 1.5, uLevel + 2.5, vH) : 1.;
    float spark = step(.985, hash(floor(km * 3.) + floor(uTime * 3.)));
    col = uType == 8 ? mix(vec3(.74, .88, .97), vec3(.96, .99, 1.), fine) : mix(vec3(.90, .94, .98), vec3(1.), n);
    col += spark * .3;
    float soft = smoothstep(1., .35, r + (n - .5) * .5);
    float patchy = smoothstep(.3, .62, n * .6 + fine * .5);
    a = (uType == 8 ? soft * (.2 + .5 * patchy) : edge * (.35 + .6 * high) * (.6 + .4 * n)) * (act * (.6 + .4 * uInt) + rec * .25) * land;
  } else if (uType == 10) {                  // hail: storm shadow and white stones piling up
    float n = fbm(km * .2 + uSeed);
    float stones = step(.72 - .25 * uInt, noise(km * 3.3 + uSeed)) * smoothstep(.9, .2, r);
    col = mix(vec3(.10, .12, .18), vec3(.96, .97, 1.), stones * (act * .8 + rec));
    a = (smoothstep(1., .35, r) * (.5 + .2 * n) * act + stones * .75 * (act + rec * .6)) ;
  } else if (uType == 11) {                  // cyclone: churned sea and rain shadow under the storm
    float sw = fbm(vec2(ang * 2.5 + log(r + .05) * 4. + uTime * .6, r * 6.));
    col = mix(vec3(.10, .22, .30), vec3(.80, .90, .92), smoothstep(.55, .8, sw));
    a = smoothstep(1., .45, r) * (.42 + .3 * sw) * (act + rec * .2);
  } else if (uType == 12 || uType == 13) {   // mice and locusts: chewed, patchy ground
    float n = fbm(km * (uType == 12 ? .35 : .16) + uSeed + (uType == 13 ? uTime * .02 : 0.));
    float eat = smoothstep(.45, .62, n);
    col = uType == 12 ? mix(vec3(.45, .33, .20), vec3(.30, .21, .13), n) : mix(vec3(.62, .55, .25), vec3(.42, .36, .16), n);
    a = edge * eat * .62 * (act * (.6 + .4 * uInt) + rec * .35) * land;
  } else if (uType == 14) {                  // port: a red closed-harbour ring with hazard stripes
    float ring = smoothstep(lw * 1.3, 0., abs(r - .88));
    float stripe = step(.5, fract(ang * 5.093 - uTime * .15));
    float inner = smoothstep(lw, 0., abs(r - .6)) * (.5 + .5 * sin(uTime * 3.));
    col = mix(vec3(.86, .14, .12), vec3(.98, .88, .62), stripe * ring);
    a = (ring + inner * .5 + (1. - r) * .14) * (act + rec * .3);
  } else {                                   // pulse: one ring running outward
    float ring = smoothstep(.09 + lw, 0., abs(r - uProg * .95));
    a = ring * (1. - uProg) + (1. - r) * .15 * (1. - uProg);
  }

  // warning stage, and a thin tell-tale outline that keeps every event readable from far away
  float dash = step(.45, fract(ang * 4.456 + uTime * .12));
  float outl = smoothstep(lw, 0., abs(r - .95));
  float wring = smoothstep(lw * 2.2, lw * .6, abs(r - .9));
  float pulse = .6 + .4 * sin(uTime * 2.4);
  vec3 wc = mix(uColor, vec3(1.), .25);
  float wa = (wring * dash * pulse + smoothstep(1., .2, r) * .16 * pulse + smoothstep(lw * 1.5, 0., abs(r - fract(uTime * .25) * .85)) * .35) * uWarn;
  float fa = outl * uFar * .55 * act * (uType == 15 || uType == 0 ? 0. : 1.);
  col = mix(col, wc, clamp((wa + fa) / max(a + wa + fa, .001), 0., 1.));
  a = max(a, max(wa, fa));
  gl_FragColor = vec4(col, clamp(a, 0., 1.) * uAlpha);
}`;

// ------------------------------------------------------------------ weather sheet (a flat disc in the air)
export const cloudVert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;

export const cloudFrag = /* glsl */ `
precision highp float;
uniform int uType; uniform float uTime, uSeed, uAlpha, uInt;
varying vec2 vUv;
${NOISE}
void main(){
  vec2 p = vUv; float r = length(p);
  vec3 col; float a;
  if (uType == 0) {                          // cyclone, turning clockwise as southern storms do
    if (r > 1.) discard;
    float ang = atan(-p.y, p.x);
    float sp = ang + uTime * .55 + log(r + .04) * 2.6;         // arms trail behind the turn
    float arms = .5 + .5 * sin(sp * 2.);
    float n = fbm(vec2(cos(sp) , sin(sp)) * (1.5 + r * 2.) + vec2(r * 5., uSeed));
    float n2 = fbm(p * 7. + vec2(uTime * .1, uSeed));
    float body = smoothstep(1., .55, r);
    float band = smoothstep(.25, .75, arms * .65 + n * .55) ;
    float core = smoothstep(.42, .16, r);
    float d = max(band * body, core) * (.75 + .35 * n2);
    float eye = smoothstep(.035, .075, r);
    float wall = smoothstep(.16, .075, r) * eye;
    d *= eye;
    float shade = fbm(vec2(cos(sp + .35), sin(sp + .35)) * (1.5 + r * 2.) + vec2(r * 5., uSeed));
    col = mix(vec3(.50, .56, .66), vec3(1., 1., 1.), clamp(.35 + d * .8 + (n - shade) * 2.2, 0., 1.));
    col = mix(col, vec3(1.), wall * .7);
    a = clamp(d * 1.25, 0., 1.) * (.55 + .45 * uInt);
  } else if (uType == 1) {                   // thunderstorm cell with lightning
    float n = fbm(p * 2.6 + vec2(uTime * .05, uSeed));
    float puff = fbm(p * 7. + vec2(-uTime * .08, uSeed * 2.));
    float d = smoothstep(.32, .62, n * .7 + puff * .25 + (1. - r) * .8 - .28) * smoothstep(1., .85, r);
    float t = floor(uTime * 3.); float flash = step(.72, hash(vec2(t, uSeed))) * (1. - fract(uTime * 3.));
    vec2 fp = vec2(hash(vec2(t, 1.3)), hash(vec2(t, 4.7))) * 1.0 - .5;
    float fl = flash * exp(-length(p - fp) * 3.);
    float top = smoothstep(.35, .75, puff + n * .4);
    col = mix(vec3(.10, .11, .17), vec3(.40, .42, .54), top);
    col = mix(col, vec3(.80, .82, .90), smoothstep(.7, 1., d) * smoothstep(.55, .85, top) * .6);
    col += vec3(1., .97, .85) * fl * 2.5;
    a = clamp(d * .96 + fl * .4, 0., 1.);
  } else {                                   // smoke pall, streaming east from the fires
    vec2 q = vec2(p.x * .5 + .5, p.y);       // 0 at the fire, 1 far downwind
    float along = q.x;
    float width = .22 + along * .62;
    float n = fbm(vec2(p.x * 2.2 - uTime * .22, p.y * 3.2) + uSeed);
    float n2 = fbm(vec2(p.x * 5. - uTime * .4, p.y * 6.) + uSeed * 2.);
    float d = smoothstep(width, width * .25, abs(p.y + (n - .5) * .35)) * smoothstep(0., .1, along) * smoothstep(1., .5, along);
    d *= .55 + .7 * n;
    col = mix(vec3(.26, .20, .16), vec3(.72, .64, .55), n2 * .8 + along * .25);
    col = mix(col, vec3(.95, .45, .15), smoothstep(.18, 0., along) * .35);
    a = clamp(d * 1.15, 0., 1.) * (.5 + .4 * uInt);
  }
  gl_FragColor = vec4(col, a * uAlpha);
}`;

// ------------------------------------------------------------------ particles (stateless: all motion is in the shader)
export const pointVert = /* glsl */ `
attribute vec4 aSeed;
uniform int uType; uniform float uTime, uR, uInt, uAct, uRec, uAlpha, uPx, uGrow, uMinPx, uHead;
varying vec4 vCol; varying float vKind, vAdd;
void main(){
  vec3 p = position; float size = 1.; vec3 col = vec3(1.); float a = 1.; float kind = 0.; float add = 0.;
  float t;
  if (uType == 0) {                          // fire: flames along the front, smoke from the burnt ground
    if (aSeed.w < .58) {
      t = fract(uTime * (.5 + aSeed.y * .5) + aSeed.z);
      p.xz *= uGrow * (.97 + .06 * aSeed.x);
      p.y += t * uR * (.14 + .16 * aSeed.x);
      p.x += sin(uTime * 3. + aSeed.z * 40.) * uR * .012;
      size = uR * .22 * (1. - t * .6);
      col = mix(vec3(1., .88, .35), vec3(1., .25, .04), t);
      a = (1. - t) * uAct; kind = 1.; add = 1.;
    } else {
      t = fract(uTime * (.10 + aSeed.y * .06) + aSeed.z);
      p.xz *= uGrow * sqrt(aSeed.x);
      p.y += t * uR * .75 + uR * .04;
      p.x += t * t * uR * .9;
      size = uR * (.16 + t * .5);
      col = mix(vec3(.13, .10, .09), vec3(.52, .47, .42), t);
      a = sin(3.14159 * sqrt(t)) * (.62 * uAct + .14 * uRec);
    }
  } else if (uType == 1 || uType == 2) {     // rain and hail
    float sp = uType == 1 ? 1.4 : 2.2;
    t = fract(uTime * sp * (.8 + .4 * aSeed.y) + aSeed.z);
    float H = uR * (uType == 1 ? .30 : .26);
    p.y += H * (1. - t); p.x += H * .25 * t;
    size = uR * (uType == 1 ? .055 : .05);
    col = uType == 1 ? vec3(.80, .90, 1.) : vec3(1.);
    a = (uType == 1 ? .55 : .9) * uAct * smoothstep(0., .1, t); kind = 2.;
  } else if (uType == 3) {                   // dust devils
    t = fract(uTime * (.22 + .1 * aSeed.y) + aSeed.z);
    float ang = t * 16. + aSeed.y * 6.28 + uTime;
    float rad = uR * (.008 + .055 * t * t);
    p.x += cos(ang) * rad + sin(uTime * .25 + aSeed.x * 30.) * uR * .05; p.z += sin(ang) * rad;
    p.y += t * uR * .32;
    size = uR * (.035 + .05 * t);
    col = mix(vec3(.80, .62, .40), vec3(.93, .82, .64), t);
    a = .55 * (1. - t * t) * uAct;
  } else if (uType == 4) {                   // mice: specks scurrying on the ground
    p.x += uR * .035 * sin(uTime * 2.6 + aSeed.z * 50.) + uR * .02 * sin(uTime * 7. + aSeed.y * 30.);
    p.z += uR * .035 * cos(uTime * 2.1 + aSeed.y * 50.);
    p.y += uR * .006;
    size = uR * .016; col = mix(vec3(.20, .14, .10), vec3(.42, .34, .28), aSeed.x); a = uAct; kind = 3.;
  } else if (uType == 5) {                   // locusts: a shimmering cloud on the wing
    float c = cos(uHead), s = sin(uHead);
    float d = sin(uTime * .15 + aSeed.w * 1.5) * uR * .25;
    p.x += s * d + uR * .10 * sin(uTime * .9 + aSeed.z * 6.28);
    p.z += -c * d + uR * .10 * cos(uTime * 1.2 + aSeed.y * 6.28);
    p.y += uR * (.03 + .16 * aSeed.w) + uR * .03 * sin(uTime * 2. + aSeed.x * 20.);
    size = uR * .017; col = mix(vec3(.35, .32, .10), vec3(.86, .78, .30), step(.5, fract(uTime * 4. + aSeed.z * 9.)));
    a = uAct; kind = 3.;
  } else if (uType == 6) {                   // boom: gold glints rising
    t = fract(uTime * (.25 + .2 * aSeed.y) + aSeed.z);
    p.y += t * uR * .6;
    size = uR * .09 * sin(3.14159 * t); col = mix(vec3(1., .80, .30), vec3(1., .97, .75), aSeed.x);
    a = sin(3.14159 * t) * uAct; kind = 4.; add = 1.;
  } else if (uType == 7) {                   // snow and frost: glitter
    float tw = pow(max(0., sin(uTime * 1.8 + aSeed.z * 60.)), 10.);
    p.y += uR * .01; size = uR * .07 * tw; col = vec3(1.); a = tw * uAct; kind = 4.; add = 1.;
  } else {                                   // quake: dust shaken loose
    t = fract(uTime * (.35 + .2 * aSeed.y) + aSeed.z);
    p.y += t * uR * .16; size = uR * (.05 + .10 * t); col = vec3(.78, .68, .54); a = .38 * (1. - t) * uAct;
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  float px = size * uPx * length(modelMatrix[0].xyz) / max(-mv.z, 1.);
  gl_PointSize = clamp(max(px, a > .01 ? uMinPx * (kind == 3. ? .75 : 1.) : 0.), 0., 96.);
  vCol = vec4(col, a * uAlpha); vKind = kind; vAdd = add;
}`;

export const pointFrag = /* glsl */ `
precision highp float;
varying vec4 vCol; varying float vKind, vAdd;
void main(){
  vec2 p = gl_PointCoord * 2. - 1.; float d = length(p); float m;
  if (vKind < .5) m = smoothstep(1., .1, d);                                                 // soft puff
  else if (vKind < 1.5) { vec2 q = vec2(p.x * (1.6 + p.y * .9), p.y); m = smoothstep(1., .25, length(q)); }  // flame, pointed at the top
  else if (vKind < 2.5) m = smoothstep(.22, 0., abs(p.x + p.y * .25)) * smoothstep(1., .6, abs(p.y));         // streak
  else if (vKind < 3.5) m = smoothstep(1., .55, d);                                          // speck
  else m = max(smoothstep(.16, 0., abs(p.x)) * smoothstep(1., 0., abs(p.y)), smoothstep(.16, 0., abs(p.y)) * smoothstep(1., 0., abs(p.x))) + smoothstep(.45, 0., d) * .8;  // star
  float a = vCol.a * m; if (a < .004) discard;
  gl_FragColor = vec4(vCol.rgb * a, a * (1. - vAdd));     // premultiplied, so flames add light and smoke hides it
}`;

// ------------------------------------------------------------------ flow arcs (screen-space ribbons)
export const arcVert = /* glsl */ `
attribute float aT, aSide;
uniform vec3 uA, uB; uniform float uH, uWidth, uProg; uniform vec2 uRes;
varying float vT, vSide;
vec3 curve(float t){ vec3 p = mix(uA, uB, t); p.y += uH * 4. * t * (1. - t); return p; }
void main(){
  float t = aT * uProg;
  vec4 c0 = projectionMatrix * viewMatrix * vec4(curve(t), 1.);
  vec4 c1 = projectionMatrix * viewMatrix * vec4(curve(t + .012), 1.);
  vec2 s0 = c0.xy / c0.w * uRes, s1 = c1.xy / c1.w * uRes;
  vec2 dir = normalize(s1 - s0 + vec2(1e-4, 0.)); vec2 nrm = vec2(-dir.y, dir.x);
  // the ribbon swells into an arrowhead over its last stretch
  float head = smoothstep(.86, .90, aT);
  float w = uWidth * mix(1., 3.4 * (1. - (aT - .90) / .10), head);
  c0.xy += nrm * aSide * w / uRes * c0.w;
  gl_Position = c0; vT = aT; vSide = aSide;
}`;

export const arcFrag = /* glsl */ `
precision highp float;
uniform vec3 uColor; uniform float uTime, uAlpha, uDash, uProg;
varying float vT, vSide;
void main(){
  float head = step(.90, vT);
  float e = 1. - abs(vSide);
  float body = smoothstep(0., .35, e);
  float run = fract(vT * uDash - uTime * 1.3);
  float pulse = smoothstep(.0, .25, run) * smoothstep(.8, .45, run);
  vec3 col = mix(uColor, vec3(1., .98, .9), pulse * .7 * (1. - head) + smoothstep(.5, 1., e) * .25);
  float a = mix(.55 + .45 * pulse, 1., head) * body * smoothstep(0., .04, vT);
  col = mix(vec3(.16, .10, .06), col, smoothstep(.0, .5, e));   // a dark edge, like ink on the board
  gl_FragColor = vec4(col, a * uAlpha);
}`;
