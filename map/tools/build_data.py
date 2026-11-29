"""Build the compact map data file (data/ozdata.js) from public sources.

Inputs (downloaded by tools/fetch_sources.sh):
  - Natural Earth 1:10m Admin-1 states/provinces (public domain)  -> coastline + state outlines
  - AWS Terrain Tiles / Mapzen "terrarium" zoom 5 (open data; SRTM, GMTED2010, ETOPO1) -> elevation + bathymetry

Outputs: a single classic <script> file that sets window.OZ_DATA with base64 grids so the
prototype runs by double-clicking index.html (no web server needed).
"""
import json, math, base64, sys, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

SRC = sys.argv[1]          # folder with aus.geojson and tiles/
OUT = sys.argv[2]          # output .js path

# ---- grid definition (lon/lat, equirectangular) ----
LON0, LON1 = 112.5, 154.2
LAT0, LAT1 = -9.3, -44.0          # north, south
STEP = 0.06
NX = int(round((LON1 - LON0) / STEP)) + 1
NY = int(round((LAT0 - LAT1) / STEP)) + 1
SS = 5                            # supersample factor for mask rasterising
print("grid", NX, NY, NX * NY)

lons = LON0 + np.arange(NX) * STEP
lats = LAT0 - np.arange(NY) * STEP
LON, LAT = np.meshgrid(lons, lats)

# ---- elevation from terrarium tiles (web mercator z5, x25-29, y16-20) ----
Z, X0, Y0, TN = 5, 25, 16, 5
mosaic = np.zeros((TN * 256, TN * 256), np.float32)
for ix in range(TN):
    for iy in range(TN):
        im = np.asarray(Image.open(f"{SRC}/tiles/t_{X0+ix}_{Y0+iy}.png").convert("RGB")).astype(np.float32)
        e = im[..., 0] * 256 + im[..., 1] + im[..., 2] / 256 - 32768
        mosaic[iy*256:(iy+1)*256, ix*256:(ix+1)*256] = e
n = 2 ** Z
px = ((LON + 180) / 360 * n - X0) * 256 - 0.5
py = ((1 - np.arcsinh(np.tan(np.radians(LAT))) / math.pi) / 2 * n - Y0) * 256 - 0.5
elev = ndimage.map_coordinates(mosaic, [py, px], order=1, mode="nearest")

# ---- rasterise states (supersampled) ----
gj = json.load(open(f"{SRC}/aus.geojson"))
STATES = [  # (code, name in NE, display name)
    ("WA", "Western Australia", "Western Australia"),
    ("NT", "Northern Territory", "Northern Territory"),
    ("SA", "South Australia", "South Australia"),
    ("QLD", "Queensland", "Queensland"),
    ("NSW", "New South Wales", "New South Wales"),
    ("VIC", "Victoria", "Victoria"),
    ("TAS", "Tasmania", "Tasmania"),
    ("ACT", "Australian Capital Territory", "Australian Capital Territory"),
]
alias = {"Jervis Bay Territory": "New South Wales"}
W, H = NX * SS, NY * SS
def to_px(lon, lat):
    return ((lon - LON0) / STEP * SS + SS / 2, (LAT0 - lat) / STEP * SS + SS / 2)

state_img = Image.new("L", (W, H), 0)
draw = ImageDraw.Draw(state_img)
rings_by_state = {}
order = [s[1] for s in STATES]
# draw ACT last so it sits on top of NSW
feats = sorted(gj["features"], key=lambda f: 1 if f["properties"]["name"] == "Australian Capital Territory" else 0)
for f in feats:
    nm = alias.get(f["properties"]["name"], f["properties"]["name"])
    if nm not in order:
        continue
    sid = order.index(nm) + 1
    g = f["geometry"]
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    for poly in polys:
        for ri, ring in enumerate(poly):
            pts = [to_px(x, y) for x, y in ring]
            draw.polygon(pts, fill=(sid if ri == 0 else 0))
            if ri == 0:
                rings_by_state.setdefault(nm, []).append(ring)

S = np.asarray(state_img)
land_hi = (S > 0).astype(np.float32)
# coverage per grid cell centred on the vertex
cov = land_hi.reshape(NY, SS, NX, SS).mean(axis=(1, 3))
# state id: majority of supersamples (ignoring 0); fill ocean with nearest land state
state = np.zeros((NY, NX), np.uint8)
blk = S.reshape(NY, SS, NX, SS).transpose(0, 2, 1, 3).reshape(NY, NX, SS * SS)
for sid in range(1, len(STATES) + 1):
    cnt = (blk == sid).sum(axis=2)
    if sid == 1:
        best = cnt.copy(); state[:] = np.where(cnt > 0, 1, 0)
    else:
        m = cnt > best; state[m] = sid; best = np.maximum(best, cnt)
idx = ndimage.distance_transform_edt(state == 0, return_distances=False, return_indices=True)
state_filled = state[idx[0], idx[1]]

# ---- distances ----
km_per_cell = STEP * 105.0
land = cov >= 0.5
d_land = ndimage.distance_transform_edt(land) * km_per_cell      # inside land: distance to coast
d_sea = ndimage.distance_transform_edt(~land) * km_per_cell      # in sea: distance to land

# ---- rainfall proxy (stylised, not data): nearest-coast "wetness" decaying inland ----
coast = land & (ndimage.binary_dilation(~land))
cy, cx = np.nonzero(coast)
clon, clat = lons[cx], lats[cy]
def coast_wet(lon, lat):
    w = np.full(lon.shape, 0.25)
    w = np.where((lon > 145.5) & (lat > -38.5), 1.0, w)                      # east coast
    w = np.where((lon > 141) & (lon <= 145.5) & (lat > -20), 0.95, w)        # gulf / cape
    w = np.where(lat > -17.5, np.maximum(w, 0.95), w)                         # monsoon north
    w = np.where((lat > -22) & (lat <= -17.5) & (lon < 141), np.maximum(w, 0.45), w)
    w = np.where((lon < 119.5) & (lat < -30.5), 0.8, w)                       # SW WA
    w = np.where((lon >= 119.5) & (lon < 135.5) & (lat < -30.5), 0.12, w)    # Bight / Nullarbor
    w = np.where((lon < 116.5) & (lat >= -30.5) & (lat < -20), 0.15, w)      # Gascoyne / Pilbara coast
    w = np.where((lon >= 135.5) & (lon < 141) & (lat < -33), 0.62, w)        # SA gulfs
    w = np.where((lon >= 141) & (lat < -36.5), 0.85, w)                       # Victoria
    w = np.where(lat < -39.5, 1.0, w)                                          # Tasmania
    return w
cw = coast_wet(clon, clat)
seed = np.zeros((NY, NX), np.float32); seed[cy, cx] = 1
wet = np.zeros((NY, NX), np.float32); wet[cy, cx] = cw
sig = 300 / km_per_cell                    # smooth weighted average of nearby coast wetness (no Voronoi wedges)
w_near = ndimage.gaussian_filter(wet, sig) / np.maximum(ndimage.gaussian_filter(seed, sig), 1e-6)
L = 70 + 300 * w_near ** 2                 # wetter coasts push rain further inland
rain = w_near * np.exp(-d_land / L)
# monsoon reach into the north, orographic boost on high eastern ground
rain += 0.30 * np.clip((LAT + 19) / 7, 0, 1) * np.exp(-d_land / 450)
rain += 0.20 * np.clip((elev - 300) / 700, 0, 1) * (LON > 142)
rain = ndimage.gaussian_filter(rain, 3)
rain = np.clip(rain, 0, 1)

# ---- internal state border polylines (simplified) ----
def rdp(pts, eps):
    if len(pts) < 3: return pts
    a, b = np.array(pts[0]), np.array(pts[-1])
    ab = b - a; nrm = np.hypot(*ab) or 1e-9
    q = np.array(pts) - a; d = np.abs(ab[0]*q[:,1] - ab[1]*q[:,0]) / nrm
    i = int(np.argmax(d))
    if d[i] > eps:
        return rdp(pts[:i+1], eps)[:-1] + rdp(pts[i:], eps)
    return [pts[0], pts[-1]]

def is_land(lon, lat):
    x, y = to_px(lon, lat)
    x, y = int(x), int(y)
    if 0 <= x < W and 0 <= y < H: return S[y, x] > 0
    return False

borders = []
for nm, rings in rings_by_state.items():
    for ring in rings:
        if len(ring) < 50 and nm != "Australian Capital Territory": continue
        run = []
        for (x1, y1), (x2, y2) in zip(ring[:-1], ring[1:]):
            mx, my = (x1 + x2) / 2, (y1 + y2) / 2
            dx, dy = y2 - y1, -(x2 - x1); l = math.hypot(dx, dy) or 1
            o = 0.03
            internal = is_land(mx + dx / l * o, my + dy / l * o) and is_land(mx - dx / l * o, my - dy / l * o)
            if internal:
                if not run: run = [(x1, y1)]
                run.append((x2, y2))
            elif run:
                if len(run) > 3: borders.append(run)
                run = []
        if len(run) > 3: borders.append(run)
# de-duplicate shared borders: keep segments whose midpoint not already near a kept line (coarse hash)
seen = set(); uniq = []
for b in borders:
    b = rdp(b, 0.01)
    key = tuple(sorted([(round(b[0][0], 1), round(b[0][1], 1)), (round(b[-1][0], 1), round(b[-1][1], 1))]))
    mid = b[len(b)//2]; key2 = (round(mid[0], 1), round(mid[1], 1))
    if key2 in seen: continue
    seen.add(key2); uniq.append([[round(x, 4), round(y, 4)] for x, y in b])
print("border polylines", len(uniq), sum(len(b) for b in uniq))

# ---- shared reference layers from the project's data workstream (reference-data/geo) ----
REFDIR = os.environ.get("OZ_REF", "/mnt/project-files/reference-data/geo")
def feats(fn):
    d = json.load(open(f"{REFDIR}/{fn}"));
    return d.get("features") or [{"geometry": g, "properties": {}} for g in d.get("geometries", [])]
REF_BORDERS = []
for f in feats("au-state-borders-high.geojson"):
    g = f["geometry"]; lines = g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]
    REF_BORDERS += [[[round(x, 4), round(y, 4)] for x, y in ln] for ln in lines]
def pts(fn, keys):
    out = []
    for f in feats(fn):
        if (f.get("geometry") or {}).get("type") != "Point": continue
        x, y = f["geometry"]["coordinates"][:2]
        out.append(dict({k: f["properties"].get(k) for k in keys}, lon=x, lat=y))
    return out
REF = {
    "places": pts("au-places.geojson", ["name", "state", "tier"]),
    "sites": pts("subgame-sites.geojson", ["id", "name", "state", "anchor_town", "region", "status"]),
    "landmarks": pts("landmarks.geojson", ["name", "kind", "height_m"]),
    "lakes": [{"name": f["properties"].get("name"), "ring": [[round(x, 3), round(y, 3)] for x, y in f["geometry"]["coordinates"][0]]} for f in feats("au-lakes.geojson") if (f.get("geometry") or {}).get("type") == "Polygon"],
    "rivers": [{"name": f["properties"].get("name"), "rank": f["properties"].get("scalerank"), "line": [[round(x, 3), round(y, 3)] for x, y in f["geometry"]["coordinates"]]} for f in feats("au-rivers.geojson") if (f.get("geometry") or {}).get("type") == "LineString"],
}
print("ref", {k: len(v) for k, v in REF.items()}, "borders", len(REF_BORDERS))

# ---- pack ----
def b64(a): return base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
elev = np.where((~land) & (elev > -5), np.minimum(elev, -5), elev)
elev = np.where((~land) & (d_sea > 25) & (elev > -150), -300, elev)
elev_i16 = np.clip(np.round(elev), -8000, 3000).astype(np.int16)
data = {
    "grid": {"lon0": LON0, "lat0": LAT0, "step": STEP, "nx": NX, "ny": NY},
    "states": [{"code": c, "name": d} for c, _, d in STATES],
    "elev": b64(elev_i16),                                              # metres, int16
    "mask": b64(np.round(cov * 255).astype(np.uint8)),                  # land coverage 0..255
    "state": b64(state_filled.astype(np.uint8)),                        # 1..8 (nearest for sea)
    "rain": b64(np.round(rain * 255).astype(np.uint8)),                 # stylised wetness 0..255
    "coastKm": b64(np.clip(np.round(d_land / 2), 0, 255).astype(np.uint8)),   # inland distance /2 km
    "seaKm": b64(np.clip(np.round(d_sea / 2), 0, 255).astype(np.uint8)),      # offshore distance /2 km
    "borders": REF_BORDERS or uniq,
    "places": REF["places"], "sites": REF["sites"], "landmarks": REF["landmarks"], "lakes": REF["lakes"], "rivers": REF["rivers"],
    "sources": [
        "Natural Earth 1:10m Cultural Vectors, Admin 1 States/Provinces v5 (public domain) https://www.naturalearthdata.com/ via https://github.com/nvkelso/natural-earth-vector",
        "Places, sub-game sites, landmarks, lakes, internal borders: project reference-data/geo (Natural Earth 10m derived)",
        "AWS Terrain Tiles (Mapzen terrarium), zoom 5 - SRTM, GMTED2010, ETOPO1; open data https://registry.opendata.aws/terrain-tiles/",
    ],
}
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w") as f:
    f.write("/* Generated by tools/build_data.py - do not edit by hand. */\nwindow.OZ_DATA = ")
    json.dump(data, f, separators=(",", ":"))
    f.write(";\n")
print("wrote", OUT, os.path.getsize(OUT) // 1024, "KB")

# debug previews
if len(sys.argv) > 3:
    dbg = sys.argv[3]; os.makedirs(dbg, exist_ok=True)
    Image.fromarray((np.clip(elev / 1500, 0, 1) * 255 * land).astype(np.uint8)).save(f"{dbg}/elev.png")
    Image.fromarray((rain * 255 * land).astype(np.uint8)).save(f"{dbg}/rain.png")
    Image.fromarray((state_filled * 30 * land).astype(np.uint8)).save(f"{dbg}/state.png")
