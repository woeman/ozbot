// A showreel of every map effect at a sensible real place, for testing and for a "Show the effects" menu item.
// runDemo(fx, oz, name): name is one of DEMO_NAMES, "all", "flows" or "clear". Returns the events it placed.
const E = (key, type, lon, lat, radiusKm, more = {}) => ({ key: "demo:" + key, type, lon, lat, radiusKm, intensity: 0.9, stage: "active", ...more });

export const DEMOS = {
  fire: { events: [E("fire-blue", "fire", 150.31, -33.71, 45, { label: "Blue Mountains fire" }), E("fire-jindy", "fire", 148.62, -36.42, 35, { label: "Jindabyne fire" })], view: [149.6, -35.0, 700] },
  megafire: { events: [E("mega", "megafire", 149.4, -36.6, 190, { intensity: 1, label: "Megafire season" })], view: [149.8, -36.4, 1100] },
  flood: { events: [E("flood-lismore", "flood", 153.28, -28.81, 70, { label: "Lismore flood" }), E("flood-bris", "flood", 152.9, -27.5, 80, { label: "Brisbane River flood" })], view: [153.0, -28.2, 520] },
  cyclone: { events: [E("cyclone", "cyclone", 118.2, -19.2, 260, { heading: 135, label: "Cyclone Marlo" })], view: [118.4, -20.6, 1500] },
  drought: { events: [E("drought", "drought", 150.9, -27.6, 230, { label: "Darling Downs drought" })], view: [150.9, -27.6, 1000] },
  hail: { events: [E("hail", "hail", 151.0, -33.85, 50, { label: "Sydney hailstorm" })], view: [151.0, -33.85, 320] },
  quake: { events: [E("quake", "quake", 151.75, -32.93, 60, { label: "Newcastle earthquake" })], view: [151.75, -32.93, 380] },
  mice: { events: [E("mice", "mice", 146.5, -34.6, 160, { label: "Mouse plague" })], view: [146.5, -34.6, 700] },
  locusts: { events: [E("locusts", "locusts", 145.9, -30.1, 170, { heading: 160, label: "Locust swarms" })], view: [145.9, -30.1, 760] },
  blackout: { events: [E("blackout", "blackout", 138.6, -34.93, 70, { label: "Adelaide blackout" })], view: [138.6, -34.93, 420] },
  port: { events: [E("port", "port", 151.22, -33.97, 35, { label: "Port Botany shut" })], view: [151.3, -33.97, 260] },
  disease: { events: [E("disease", "disease", 148.79, -26.57, 150, { label: "Foot-and-mouth zone" })], view: [148.79, -26.57, 700] },
  boom: { events: [E("boom", "boom", 117.79, -22.69, 110, { label: "Iron ore boom" })], view: [117.79, -22.69, 620] },
  frost: { events: [E("frost", "frost", 140.75, -34.17, 60, { label: "Riverland frost" })], view: [140.75, -34.17, 360] },
  snow: { events: [E("snow", "snow", 148.4, -36.4, 70, { label: "Bumper snow season" })], view: [148.4, -36.4, 380] },
};
export const DEMO_NAMES = Object.keys(DEMOS);

const CAPITALS = [{ lon: 153.03, lat: -27.47 }, { lon: 144.96, lat: -37.81 }, { lon: 138.6, lat: -34.93 }, { lon: 115.86, lat: -31.95 }, { lon: 147.33, lat: -42.88 }, { lon: 130.84, lat: -12.46 }, { lon: 149.13, lat: -35.28 }];
export const FLOWS = [
  { from: { lon: 149.13, lat: -35.28 }, to: [{ lon: 153.28, lat: -28.81 }], colour: "#f2c14a", kind: "money", label: "Canberra sends flood relief", ms: 6000 },
  { from: { lon: 151.21, lat: -33.87 }, to: CAPITALS, colour: "#7fd0e0", kind: "rate", label: "Reserve Bank cuts rates", ms: 6000 },
  { from: { lon: 128, lat: -6 }, to: [{ lon: 140.75, lat: -34.17 }], colour: "#e0403a", kind: "trade", label: "China bans Australian wine", ms: 6000 },
];

export function runDemo(fx, oz, name = "all", { stage, look = true } = {}) {
  if (name === "clear") { fx.clear(); fx.sync([]); return []; }
  if (name === "flows") { FLOWS.forEach((f) => fx.flow(f)); if (look && oz && oz.lookAt) oz.lookAt(140, -27, 4200); return []; }
  const names = name === "all" ? DEMO_NAMES : [name];
  const events = names.flatMap((n) => (DEMOS[n] ? DEMOS[n].events : [])).map((e) => (stage ? { ...e, stage } : e));
  fx.sync(events);
  if (look && oz && oz.lookAt) { if (name === "all") oz.lookAt(134, -27, 4300); else if (DEMOS[name]) oz.lookAt(...DEMOS[name].view); }
  return events;
}
