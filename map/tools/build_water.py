"""Build data/ozwater.js (window.OZ_WATER): main rivers, minor islands and Great Barrier Reef / Ningaloo
reef patches for the water layer (src/water.js, src/rivers.js, src/coast.js).

Sources (public domain):
  Natural Earth 1:10m Physical Vectors v5 (via github.com/nvkelso/natural-earth-vector, geojson/):
    ne_10m_rivers_lake_centerlines.geojson   Murray, Darling, Lachlan, Macquarie, Burdekin, Fitzroy x2, Ord ...
    ne_10m_rivers_australia.geojson          Australia supplement: Murrumbidgee, Yarra, Hawkesbury, Brisbane ...
    ne_10m_minor_islands.geojson             islands too small for the 6 km grid (Whitsundays, Kimberley ...)
    ne_10m_reefs.geojson                     the few reef lines NE has off Queensland / WA (kept as extra patches)
  The outer Great Barrier Reef line, the reef complexes and Ningaloo are hand-placed waypoints from public maps
  (GBRMPA zoning maps); the individual reef patches between them are generated (seeded, deterministic).

Usage:
  python3 -I tools/build_water.py <folder with the four NE geojsons> data/ozwater.js
  (also writes the Australian subset to data/sources/au_water_ne10m.geojson)
"""
import json, math, sys, os, random, base64, re

SRC, OUT = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
SUBSET = os.path.join(HERE, "..", "data", "sources", "au_water_ne10m.geojson")

# ---------- grid (mask / elevation) from data/ozdata.js ----------
txt = open(os.path.join(HERE, "..", "data", "ozdata.js")).read()
D = json.loads(txt[txt.index("{"): txt.rindex("}") + 1])
G = D["grid"]; NX, NY, STEP, LON0, LAT0 = G["nx"], G["ny"], G["step"], G["lon0"], G["lat0"]
MASK = base64.b64decode(D["mask"])
import array
ELEV = array.array("h"); ELEV.frombytes(base64.b64decode(D["elev"]))
def cell(lon, lat):
    i, j = round((lon - LON0) / STEP), round((LAT0 - lat) / STEP)
    if i < 0 or j < 0 or i >= NX or j >= NY: return -1
    return j * NX + i
def mask(lon, lat):
    k = cell(lon, lat); return MASK[k] if k >= 0 else 0
def elev(lon, lat):
    k = cell(lon, lat); return ELEV[k] if k >= 0 else -1000
# grid distance (cells) to the nearest sea cell, for finding which end of a river is the mouth
from collections import deque
SEAD = [10**6] * (NX * NY); dq = deque()
for k in range(NX * NY):
    if MASK[k] < 128: SEAD[k] = 0; dq.append(k)
while dq:
    k = dq.popleft(); i, j = k % NX, k // NX
    for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        a, b = i + di, j + dj
        if 0 <= a < NX and 0 <= b < NY and SEAD[b * NX + a] > SEAD[k] + 1: SEAD[b * NX + a] = SEAD[k] + 1; dq.append(b * NX + a)
def sead(lon, lat):
    k = cell(lon, lat); return SEAD[k] if k >= 0 else 0

def flat(c):
    if not c: return
    if isinstance(c[0], (int, float)): yield c
    else:
        for x in c: yield from flat(x)
def lines_of(g):
    if not g: return []
    if g["type"] == "MultiLineString": return g["coordinates"]
    if g["type"] == "LineString": return [g["coordinates"]]
    return []
def in_box(pts, x0=112, x1=154.3, y0=-44.2, y1=-9.0):
    return any(x0 < p[0] < x1 and y0 < p[1] < y1 for p in pts)

subset = []
# ---------- rivers ----------
# name -> (class 1 big .. 3 small, tint 0 clear coastal, 1 murky inland, 2 tropical, bbox filter or None)
RIVERS = {
    "Murray": (1, 1), "Darling": (1, 1), "Barwon": (2, 1), "Murrumbidgee": (2, 1), "Lachlan": (2, 1), "Macquarie": (3, 1),
    "Goulburn": (3, 1), "Loddon": (3, 1), "Mitta Mitta": (3, 0), "Namoi": (3, 1), "Gwydir": (3, 1), "Macintyre": (3, 1), "Condamine": (3, 1),
    "Burdekin": (1, 0), "Fitzroy": (1, 2), "Mackenzie": (2, 0), "Dawson": (3, 0), "Burnett": (2, 0), "Mary": (3, 2),
    "Ord": (1, 2), "Victoria": (1, 2), "Daly": (1, 2), "Katherine": (2, 2), "Roper": (2, 2), "Mitchell": (1, 2),
    "Adelaide": (2, 2), "South Alligator": (2, 2), "East Alligator": (3, 2), "East Alligator River": (3, 2), "Gilbert": (2, 2), "Flinders": (2, 2),
    "Normanby": (3, 2), "Herbert": (2, 0), "Drysdale": (3, 2), "Fitzmaurice": (3, 2),
    "Swan": (2, 0), "Blackwood": (2, 0), "Murchison": (3, 1), "Gascoyne": (3, 1), "Fortescue": (3, 1), "Ashburton": (3, 1), "De Grey": (3, 1),
    "Derwent": (2, 0), "Tamar": (2, 0), "South Esk": (3, 0), "Gordon": (3, 0),
    "Yarra": (2, 0), "Glenelg": (3, 0), "Hopkins": (3, 0), "Snowy": (2, 0),
    "Hawkesbury": (2, 0), "Nepean": (3, 0), "Brisbane": (2, 0), "Clarence": (2, 0), "Hunter": (2, 0), "Shoalhaven": (3, 0),
    "Macleay": (3, 0), "Manning": (3, 0),
}
segs = {}
for fn in ["ne_10m_rivers_lake_centerlines.geojson", "ne_10m_rivers_australia.geojson"]:
    d = json.load(open(os.path.join(SRC, fn)))
    for f in d["features"]:
        n = f["properties"].get("name")
        for c in lines_of(f["geometry"]):
            if len(c) < 2 or not in_box(c): continue
            if n in RIVERS:
                segs.setdefault(n, []).append([(round(x, 4), round(y, 4)) for x, y in c])
                subset.append({"type": "Feature", "properties": {"name": n, "src": fn}, "geometry": {"type": "LineString", "coordinates": c}})

def dist(a, b): return math.hypot((a[0] - b[0]) * 0.9, a[1] - b[1])
def chain(lines, tol=0.08):
    """greedily join segments end to end; returns a list of chains"""
    lines = [list(l) for l in lines]
    lines.sort(key=len, reverse=True)
    out = []
    while lines:
        cur = lines.pop(0)
        grown = True
        while grown:
            grown = False
            for i, l in enumerate(lines):
                for flipL in (False, True):
                    L = l[::-1] if flipL else l
                    if dist(cur[-1], L[0]) < tol: cur = cur + L[1:]; grown = True
                    elif dist(cur[0], L[-1]) < tol: cur = L[:-1] + cur; grown = True
                    if grown: break
                if grown: lines.pop(i); break
        out.append(cur)
    return out
def length_km(l): return sum(math.hypot((l[i][0] - l[i - 1][0]) * 100, (l[i][1] - l[i - 1][1]) * 111) for i in range(1, len(l)))

rivers = []
for n, ls in segs.items():
    cls, tint = RIVERS[n]
    for c in chain(ls):
        if length_km(c) < 25: continue
        # downstream = the end that is lower / nearer the sea
        a, b = c[0], c[-1]
        da, db = sead(*a), sead(*b)
        if min(da, db) < 6 and abs(da - db) > 2: flip = da < db          # coastal river: the end nearest the sea is the mouth
        else: flip = elev(*a) < elev(*b)                                   # inland: downhill
        if flip: c = c[::-1]
        # clip after the first sea point (the mouth) so ribbons stop at the coast
        cut = None
        for i, p in enumerate(c):
            if mask(*p) < 110 and i > 2: cut = i; break
        if cut is not None: c = c[: cut + 1]
        mouth = 1 if (cut is not None or sead(*c[-1]) <= 2) else 0
        # Douglas-Peucker light simplification (~0.6 km)
        def dp(pts, eps=0.006):
            if len(pts) < 3: return pts
            ax, ay = pts[0]; bx, by = pts[-1]; dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy) or 1e-9
            best, bi = 0, 0
            for i in range(1, len(pts) - 1):
                d = abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / L
                if d > best: best, bi = d, i
            if best < eps: return [pts[0], pts[-1]]
            return dp(pts[: bi + 1], eps)[:-1] + dp(pts[bi:], eps)
        c = dp(c)
        rivers.append({"n": n, "c": cls, "t": tint, "m": mouth, "p": [[round(x, 3), round(y, 3)] for x, y in c]})
# the Darling reaches the Murray at Wentworth and the Murrumbidgee / Lachlan join upstream: lower ones get wider ends
print("rivers", len(rivers), sorted(set(r["n"] for r in rivers)))

# ---------- minor islands ----------
islands = []
d = json.load(open(os.path.join(SRC, "ne_10m_minor_islands.geojson")))
for f in d["features"]:
    g = f["geometry"]
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    for poly in polys:
        ring = poly[0]
        cx = sum(p[0] for p in ring) / len(ring); cy = sum(p[1] for p in ring) / len(ring)
        if not (112 < cx < 154.2 and -44 < cy < -9.25): continue
        if cy > -11.5 and cx < 130: continue                      # Timor / Nusa Tenggara
        if cy > -12.2 and cx > 147.5: continue                    # PNG (Louisiade)
        if cy > -10.0 and cx > 144.5: continue                    # PNG south coast
        if mask(cx, cy) > 170: continue                           # already land in the grid
        subset.append({"type": "Feature", "properties": {"kind": "minor island"}, "geometry": {"type": "Polygon", "coordinates": [ring]}})
        islands.append([[round(x, 4), round(y, 4)] for x, y in ring[:-1]])
print("islands", len(islands))

# ---------- reefs ----------
rnd = random.Random(1770)
reefs = []   # [lon, lat, lengthKm, widthKm, angleDeg, kind]  kind 0 outer ribbon, 1 platform / patch, 2 fringing
OUTER = [(143.85, -9.65), (143.95, -10.3), (144.05, -11.0), (144.05, -11.6), (144.15, -12.2), (144.2, -12.8), (144.35, -13.4), (144.75, -13.9),
         (145.2, -14.3), (145.55, -14.75), (145.75, -15.3), (145.85, -15.9), (146.05, -16.3), (146.3, -16.7), (146.55, -17.2), (146.95, -17.7),
         (147.35, -18.2), (147.75, -18.6), (148.25, -19.0), (148.8, -19.35), (149.4, -19.7), (150.0, -20.0), (150.6, -20.4), (151.2, -20.75),
         (151.8, -21.0), (152.4, -21.3), (152.8, -21.9), (152.7, -22.5)]
def resample(pl, step_km):
    out = []
    for i in range(len(pl) - 1):
        a, b = pl[i], pl[i + 1]; L = math.hypot((b[0] - a[0]) * 104, (b[1] - a[1]) * 111)
        n = max(1, int(L / step_km))
        for s in range(n): t = s / n; out.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, math.atan2(-(b[1] - a[1]) * 111, (b[0] - a[0]) * 104)))
    return out
def sea(lon, lat): return mask(lon, lat) < 60
def add(lon, lat, L, W, ang, kind):
    if not sea(lon, lat): return
    reefs.append([round(lon, 3), round(lat, 3), round(L, 1), round(W, 1), round(math.degrees(ang)) % 180, kind])
# 1) outer ribbon reefs along the shelf edge, with passages between them
s = 0
for lon, lat, ang in resample(OUTER, 1.0):
    s += 1
    if s % 11: continue
    north = lat > -16.5
    L = (7 + rnd.random() * 9) if north else (4 + rnd.random() * 7)
    if rnd.random() < 0.12: continue                    # a wider passage
    off = (rnd.random() - 0.3) * 0.05
    add(lon + off - math.sin(ang) * 0.0, lat + (rnd.random() - 0.5) * 0.02, L, 0.9 + rnd.random() * 0.9 if north else 1.5 + rnd.random() * 2, ang, 0)
# 2) mid-shelf patch and platform reefs between the coast lagoon and the outer edge
for lon0, lat0, ang in resample(OUTER, 4.0):
    # walk west towards the coast
    nx_, ny_ = math.sin(ang), math.cos(ang)          # approx inshore direction (perp. to the edge, pointing west)
    for step in range(1, 70):
        lon = lon0 - abs(nx_) * 0 - step * 0.035 * (1 if True else 0)
        lat = lat0 + (rnd.random() - 0.5) * 0.04
        if mask(lon, lat) > 40: break
        # distance from coast: count sea cells further west
        coast = 0
        for q in range(1, 6):
            if mask(lon - q * 0.04, lat) > 100: coast = q; break
        if coast and coast < 3: continue                # keep a clear inshore lagoon
        wide = -22.6 < lat < -19.8                       # Pompey / Swain complexes: wide reef matrix
        p = (0.26 if wide else 0.17) * math.exp(-step / (30 if wide else 14))
        if rnd.random() < p:
            big = rnd.random() < (0.35 if wide else 0.2)
            L = (3 + rnd.random() * 9) if big else (1 + rnd.random() * 3)
            add(lon + (rnd.random() - 0.5) * 0.03, lat, L, L * (0.28 + rnd.random() * 0.4), rnd.random() * math.pi, 1)
# 3) reef groups: Capricorn-Bunker, Swains, Pompey, Torres Strait, Coral Sea atolls, NW shelf atolls
GROUPS = [  # lon, lat, radius deg, count, size min, size max
    (151.95, -23.55, 0.35, 26, 1.5, 6), (152.55, -23.95, 0.22, 8, 1.5, 4), (152.05, -21.7, 0.45, 70, 1.5, 7), (150.6, -20.8, 0.45, 55, 1.5, 6),
    (143.3, -10.0, 0.35, 30, 1.5, 6), (142.6, -10.3, 0.25, 12, 1, 4), (149.45, -19.8, 0.2, 12, 2, 6),
    (146.7, -16.4, 0.18, 6, 1, 4), (148.4, -17.4, 0.2, 9, 2, 6), (149.95, -16.4, 0.25, 9, 2, 7),     # Coral Sea: Holmes, Flinders, Willis
    (146.6, -13.9, 0.1, 3, 6, 12), (147.95, -16.95, 0.15, 6, 2, 5),                                   # Osprey, Herald
    (119.33, -17.3, 0.12, 4, 4, 9), (119.6, -17.6, 0.1, 3, 4, 8), (119.05, -17.12, 0.1, 3, 3, 7),     # Rowley Shoals
    (121.8, -14.0, 0.2, 7, 4, 12), (123.0, -12.25, 0.15, 6, 4, 12), (123.6, -12.1, 0.1, 3, 3, 8),    # Scott Reef, Ashmore, Cartier
    (113.8, -28.75, 0.35, 22, 1.5, 6), (113.95, -28.45, 0.15, 8, 1, 4),                               # Houtman Abrolhos
    (124.2, -15.7, 0.3, 14, 1.5, 5), (123.6, -16.25, 0.25, 10, 1, 3),                                 # Kimberley: Montgomery Reef + Buccaneer
]
for lon, lat, r, n, a, b in GROUPS:
    for i in range(n * 3):
        if i >= n * 3 or len([1]) == 0: break
        t = rnd.random() * math.tau; d = math.sqrt(rnd.random()) * r
        x, y = lon + math.cos(t) * d * 1.05, lat + math.sin(t) * d
        if not sea(x, y): continue
        L = a + rnd.random() * (b - a)
        add(x, y, L, L * (0.4 + rnd.random() * 0.5), rnd.random() * math.pi, 1)
        n -= 1
        if n <= 0: break
# 4) Natural Earth reef lines off QLD / WA: a patch along every line
d = json.load(open(os.path.join(SRC, "ne_10m_reefs.geojson")))
for f in d["features"]:
    for c in lines_of(f["geometry"]):
        cx = sum(p[0] for p in c) / len(c); cy = sum(p[1] for p in c) / len(c)
        if not (112 < cx < 154.2 and -44 < cy < -9.6): continue
        if cy > -12.2 and cx > 147.5: continue
        subset.append({"type": "Feature", "properties": {"kind": "reef"}, "geometry": {"type": "LineString", "coordinates": c}})
        for i in range(len(c) - 1):
            a, b = c[i], c[i + 1]; L = math.hypot((b[0] - a[0]) * 104, (b[1] - a[1]) * 111)
            if L < 0.8: continue
            add((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, L + 0.8, 0.9, math.atan2(-(b[1] - a[1]) * 111, (b[0] - a[0]) * 104), 0)
# 5) Ningaloo: a fringing reef 2-6 km off the North West Cape / Coral Bay coast, with gaps
lat = -21.78
while lat > -23.62:
    j = round((LAT0 - lat) / STEP); x = None
    for i in range(round((112.9 - LON0) / STEP), round((114.6 - LON0) / STEP)):
        if MASK[j * NX + i] >= 128: x = LON0 + i * STEP; break
    if x is not None and rnd.random() > 0.1:
        off = 0.035 + 0.02 * rnd.random() + 0.5 * STEP
        add(x - off, lat, 3.5 + rnd.random() * 2.5, 0.7 + rnd.random() * 0.4, math.radians(90 + (rnd.random() - 0.5) * 20), 2)
    lat -= 0.045
# named coral cays (sand + green tops), and a share of the platform reefs get one
CAYS = [("Green Island", 145.973, -16.757), ("Michaelmas Cay", 145.983, -16.604), ("Low Isles", 145.559, -16.383), ("Heron Island", 151.914, -23.443),
        ("Lady Elliot Island", 152.715, -24.113), ("Lady Musgrave Island", 152.392, -23.906), ("Wilson Island", 151.915, -23.302), ("North West Island", 151.70, -23.30),
        ("Masthead Island", 151.727, -23.539), ("Raine Island", 144.035, -11.59), ("Lizard Island", 145.455, -14.668), ("Upolu Cay", 145.90, -16.67),
        ("Fitzroy Island", 145.99, -16.93), ("Bushy Island", 150.0, -20.95), ("Willis Island", 149.965, -16.288), ("Arlington Cay", 146.05, -16.75),
        ("Tryon Island", 151.93, -23.25), ("One Tree Island", 152.09, -23.51), ("Erskine Island", 151.77, -23.50), ("Fairfax Islands", 152.36, -23.86)]
cays = [[n, x, y] for n, x, y in CAYS]
plat = [r for r in reefs if r[5] == 1 and r[2] > 3]
for r in rnd.sample(plat, min(45, len(plat))): cays.append([None, r[0], r[1]])
print("reefs", len(reefs), "cays", len(cays))

out = {"rivers": rivers, "islands": islands, "reefs": [v for r in reefs for v in r], "cays": cays,
       "sources": ["Natural Earth 1:10m rivers_lake_centerlines, rivers_australia, minor_islands, reefs (public domain)",
                   "Outer Great Barrier Reef line, reef groups and Ningaloo: hand-placed waypoints; patches generated"]}
js = "/* generated by tools/build_water.py - do not edit */\nwindow.OZ_WATER = " + json.dumps(out, separators=(",", ":")) + ";\n"
open(OUT, "w").write(js)
json.dump({"type": "FeatureCollection", "features": subset}, open(SUBSET, "w"), separators=(",", ":"))
print("wrote", OUT, len(js) // 1024, "KB")
