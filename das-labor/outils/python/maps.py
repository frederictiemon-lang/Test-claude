import json, glob, math, os, sys
import numpy as np
from PIL import Image
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import font_manager, patheffects as pe
sys.path.insert(0, os.path.dirname(__file__))
from basemap import mosaic, xy
S = sys.argv[1]
OUT = f'{S}/build/img'
for f in glob.glob(os.path.expanduser('~/.fonts/Cabin-*.ttf')):
    font_manager.fontManager.addfont(f)
plt.rcParams['font.family'] = 'Cabin'
BLUE = '#465F95'; LIGHT = '#9EC9E3'; DARK = '#2E3F66'; MID = '#7A93C4'; GREY = '#5B6474'
LAT, LON = 5.371306, -3.989472
Z = 16
MPP = 156543.03392 * math.cos(math.radians(LAT)) / 2 ** Z

def light_duo(im):
    a = np.asarray(im).astype(float) / 255
    L = 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]
    t = np.clip((L - 0.45) / 0.55, 0, 1) ** 1.25
    c0 = np.array([110, 132, 178]) / 255   # dark end (tint of #465F95)
    c1 = np.array([196, 222, 238]) / 255   # mid (tint of #9EC9E3)
    c2 = np.array([250, 252, 254]) / 255
    t3 = t[..., None]
    out = np.where(t3 < 0.6, c0 + (c1 - c0) * (t3 / 0.6), c1 + (c2 - c1) * ((t3 - 0.6) / 0.4))
    return Image.fromarray((out * 255).astype('uint8'))

big, ox, oy = mosaic(Z)
cx, cy = xy(LAT, LON, Z); cx -= ox; cy -= oy
def P(lat, lon):
    x, y = xy(lat, lon, Z); return x - ox, y - oy

def base(hw, hh, dpi=200, scale=1.0):
    crop = light_duo(big.crop((int(cx - hw), int(cy - hh), int(cx + hw), int(cy + hh))))
    W, H = crop.size
    fig = plt.figure(figsize=(W / dpi * scale, H / dpi * scale), dpi=dpi)
    ax = fig.add_axes([0, 0, 1, 1]); ax.imshow(crop, extent=(cx - hw, cx + hw, cy + hh, cy - hh), interpolation='lanczos')
    ax.set_xlim(cx - hw, cx + hw); ax.set_ylim(cy + hh, cy - hh); ax.axis('off')
    return fig, ax

halo = lambda w=3, c='white': [pe.withStroke(linewidth=w, foreground=c)]

def rings(ax, radii, labels=True):
    for r in radii:
        rp = r / MPP
        ax.add_patch(plt.Circle((cx, cy), rp, fill=False, ec=BLUE, lw=1.6, ls=(0, (5, 4)), alpha=0.9))
        if labels:
            ax.text(cx + rp * math.cos(math.radians(-60)), cy + rp * math.sin(math.radians(-60)), f'{r:,} m'.replace(',', ' ') if r < 1000 else f'{r/1000:g} km',
                    fontsize=9, color=BLUE, weight='bold', ha='center', va='center', path_effects=halo(3))

def lab(ax, label=True):
    ax.scatter([cx], [cy], s=520, c=BLUE, edgecolors='white', linewidths=3, zorder=20)
    ax.scatter([cx], [cy], s=60, c='white', zorder=21)
    if label:
        ax.annotate('Das Labor. · LBIA\nRue J107, II Plateaux Vallon', (cx, cy), xytext=(cx + 40, cy - 70), fontsize=10.5, weight='bold', color=DARK,
                    ha='left', va='bottom', zorder=22,
                    bbox=dict(boxstyle='round,pad=0.45', fc='white', ec=BLUE, lw=1.2),
                    arrowprops=dict(arrowstyle='-', color=BLUE, lw=1.4))

POS = {'Boulevard André Latrille': 0.3, 'Rue des Jardins': 0.12, 'Rue J107': 0.6}
MANUAL = {'Boulevard André Latrille': (-385, -300, 50), 'Rue des Jardins': (-205, -268, 0)}
roads = {
 'Boulevard André Latrille': 'Bd André Latrille', 'Rue des Jardins': 'Rue des Jardins', 'Avenue Émile Boga Doudou': 'Av. Émile Boga Doudou',
 'Avenue Bangali Koné': 'Av. Bangali Koné', 'Boulevard Mitterrand': 'Bd Mitterrand', 'Rue J107': 'Rue J107'}
def draw_roads(ax, hw, hh, labels=True):
    for name, short in roads.items():
        d = json.load(open(f'{S}/web/osm/road_' + name.replace(' ', '_') + '.json'))
        best = None
        for seg in d:
            g = seg['geojson']
            if g['type'] != 'LineString': continue
            pts = np.array([P(la, lo) for lo, la in g['coordinates']])
            if name == 'Rue J107':
                ax.plot(pts[:, 0], pts[:, 1], color=DARK, lw=3.4, alpha=0.9, solid_capstyle='round', zorder=5)
            inside = pts[(abs(pts[:, 0] - cx) < hw * 0.85) & (abs(pts[:, 1] - cy) < hh * 0.85)]
            if len(inside) >= 2 and (best is None or len(inside) > len(best)):
                best = inside
        if labels and name in MANUAL:
            dx, dy, ang = MANUAL[name]
            ax.text(cx + dx, cy + dy, short, rotation=ang, fontsize=9.5, weight='bold', color=DARK, ha='center', va='center', rotation_mode='anchor', path_effects=halo(3.5), zorder=12)
        elif labels and best is not None:
            i = int(len(best) * POS.get(name, 0.5)); a, b = best[max(i - 1, 0)], best[min(i + 1, len(best) - 1)]
            ang = -math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
            if ang > 90: ang -= 180
            if ang < -90: ang += 180
            ax.text(best[i][0], best[i][1], short, rotation=ang, fontsize=9.5, weight='bold', color=DARK, ha='center', va='center',
                    rotation_mode='anchor', path_effects=halo(3.5), zorder=12)

def pois():
    seen = {}
    for f in sorted(glob.glob(f'{S}/web/osm/poi_*.json')):
        for x in json.load(open(f)):
            seen[(x['osm_type'], x['osm_id'])] = x
    return list(seen.values())
def dist(x):
    la, lo = float(x['lat']), float(x['lon'])
    return 6371000 * math.hypot(math.radians(la - LAT), math.radians(lo - LON) * math.cos(math.radians(LAT)))
ZONE = {}
for t in ['pharmacy','restaurant','fast_food','cafe','supermarket','bakery','marketplace','mall','fuel','convenience']: ZONE[t] = 'B'
for t in ['bank','diplomatic','clinic','doctors','dentist','hospital']: ZONE[t] = 'C'
for t in ['school','kindergarten','college','university']: ZONE[t] = 'D'
for t in ['sports_centre','hairdresser','beauty','place_of_worship','hotel','hostel']: ZONE[t] = 'E'
STY = {'B': dict(marker='o', c=LIGHT, ec=DARK), 'C': dict(marker='s', c=BLUE, ec='white'),
       'D': dict(marker='^', c='#F2F5F8', ec=BLUE), 'E': dict(marker='D', c=DARK, ec='white')}

# ---------- MAP 1 : localisation ----------
hw, hh = 600, 420
fig, ax = base(hw, hh)
draw_roads(ax, hw, hh)
rings(ax, [500, 1000])
LAND = [('Carrefour Market', 1), ('Pharmacie Saint Joseph Vallon', 2), ('Groupe Scolaire Les Dauphins', 3), ('Sococé Supermarché', 4),
        ("Université de l'Atlantique", 5), ('Vallon Sport Center', 6), ('Clinique Médicale Cœur Sacré', 7), ('Société générale Côte d’Ivoire', 8)]
allp = pois(); lm = []
OFF = {1: (-38, -12), 8: (-34, 26), 2: (26, -6), 3: (-26, 10)}
for name, n in LAND:
    m = [x for x in allp if x['name'] == name]
    m.sort(key=dist)
    if not m: print('MISSING', name); continue
    x, y = P(float(m[0]['lat']), float(m[0]['lon']))
    dx, dy = OFF.get(n, (0, 0))
    ax.scatter([x], [y], s=28, c=BLUE, edgecolors='white', linewidths=1, zorder=14)
    if dx or dy: ax.plot([x, x + dx], [y, y + dy], color=BLUE, lw=1.2, zorder=13)
    x, y = x + dx, y + dy
    ax.scatter([x], [y], s=210, c='white', edgecolors=BLUE, linewidths=2, zorder=15)
    ax.text(x, y, str(n), fontsize=9, weight='bold', color=BLUE, ha='center', va='center', zorder=16)
    lm.append((n, name, round(dist(m[0]), -1), m[0]['type']))
lab(ax)
ax.text(cx - hw + 12, cy + hh - 12, '© OpenStreetMap contributors (ODbL) · point Das Labor : carte du site daslabor.com', fontsize=7.5, color=DARK, ha='left', va='bottom', zorder=30, bbox=dict(boxstyle='square,pad=0.35', fc='white', ec='none', alpha=0.92))
fig.savefig(f'{OUT}/map_localisation.png', dpi=200); plt.close(fig)
json.dump(lm, open(f'{OUT}/map_landmarks.json', 'w'), ensure_ascii=False)
print('landmarks', lm)

# ---------- inset : Abidjan context (z13) ----------
bz, bx0, by0 = mosaic(13)
ix, iy = xy(LAT, LON, 13); ix -= bx0; iy -= by0
hw2, hh2 = 330, 250
c2 = light_duo(bz.crop((int(ix - hw2), int(iy - hh2), int(ix + hw2), int(iy + hh2))))
fig = plt.figure(figsize=(c2.size[0] / 150, c2.size[1] / 150), dpi=150)
ax = fig.add_axes([0, 0, 1, 1]); ax.imshow(c2); ax.axis('off')
k = 2 ** (13 - 16)
ax.add_patch(plt.Rectangle((hw2 - hw * k, hh2 - hh * k), 2 * hw * k, 2 * hh * k, fill=False, ec=DARK, lw=2))
ax.scatter([hw2], [hh2], s=60, c=BLUE, edgecolors='white', linewidths=1.5, zorder=5)
ax.text(8, 2 * hh2 - 8, '© OpenStreetMap contributors', fontsize=6.5, color=DARK, va='bottom', path_effects=halo(2.5))
fig.savefig(f'{OUT}/map_inset.png', dpi=150); plt.close(fig)

# ---------- MAP 2 : segmentation ----------
hw, hh = 690, 470
fig, ax = base(hw, hh)
draw_roads(ax, hw, hh, labels=False)
from matplotlib.patches import Rectangle, Circle
yy, xx = np.mgrid[0:2*hh, 0:2*hw]
veil = np.zeros((2*hh, 2*hw, 4)); outside = np.hypot(xx - hw, yy - hh) > 1500 / MPP
veil[outside] = [1, 1, 1, 0.55]
ax.imshow(veil, extent=(cx - hw, cx + hw, cy + hh, cy - hh), zorder=6)
rings(ax, [500, 1000, 1500])
counts = {z: {500: 0, 1000: 0, 1500: 0} for z in 'BCDE'}
for x in allp:
    z = ZONE.get(x['type'])
    if not z: continue
    d = dist(x)
    for r in (500, 1000, 1500):
        if d <= r: counts[z][r] += 1
    px, py = P(float(x['lat']), float(x['lon']))
    if d > 1500 or abs(px - cx) > hw or abs(py - cy) > hh: continue
    st = STY[z]
    ax.scatter([px], [py], s=40 if z != 'D' else 54, marker=st['marker'], c=st['c'], edgecolors=st['ec'], linewidths=1.1, zorder=9 if z != 'C' else 10)
# zone A : residential neighbourhood names from Nominatim reverse grid
from collections import defaultdict
acc = defaultdict(list)
for f in glob.glob(f'{S}/web/osm/rev_*.json'):
    r = json.load(open(f)); a = r.get('address', {})
    nm = a.get('neighbourhood') or a.get('residential') or a.get('suburb')
    i, j = [int(v) for v in os.path.basename(f)[4:-5].split('_')]
    acc[nm].append((LAT + i * 0.0045, LON + j * 0.0045))
alabels = []
for nm, pts in acc.items():
    la = np.mean([p[0] for p in pts]); lo = np.mean([p[1] for p in pts])
    px, py = P(la, lo)
    if abs(px - cx) < hw * 0.9 and abs(py - cy) < hh * 0.9 and nm:
        alabels.append((nm, len(pts)))
        ax.text(px, py, nm, fontsize=10 if len(pts) > 3 else 8.5, style='italic', weight='bold', color=DARK, ha='center', va='center', alpha=0.95, path_effects=halo(3.5), zorder=11)
lab(ax, label=False)
ax.text(cx - hw + 12, cy + hh - 12, '© OpenStreetMap contributors (ODbL) · POI extraits via Nominatim le 30/11/2026 · recensement non exhaustif', fontsize=7.5, color=DARK, ha='left', va='bottom', zorder=30, bbox=dict(boxstyle='square,pad=0.35', fc='white', ec='none', alpha=0.92))
fig.savefig(f'{OUT}/map_segmentation.png', dpi=200); plt.close(fig)
json.dump({'counts': counts, 'alabels': alabels}, open(f'{OUT}/map_counts.json', 'w'), ensure_ascii=False)
print(counts); print(alabels)
