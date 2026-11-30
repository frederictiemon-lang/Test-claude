import json, math, os, sys, time, urllib.request, urllib.parse
OUT = sys.argv[1]
os.makedirs(OUT + '/tiles', exist_ok=True)
UA = {'User-Agent': 'KCS-advisory-map-study/1.0 (one-off territorial study)'}
LAT, LON = 5.371306, -3.989472   # pin from official daslabor.com contact page (5°22'16.7"N 3°59'22.1"W)
def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()
def tile_xy(lat, lon, z):
    n = 2 ** z
    x = (lon + 180) / 360 * n
    y = (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n
    return x, y
# tiles
plan = {16: (4, 4), 13: (2, 2)}  # half-width in tiles
for z, (hx, hy) in plan.items():
    cx, cy = tile_xy(LAT, LON, z)
    for tx in range(int(cx) - hx, int(cx) + hx + 1):
        for ty in range(int(cy) - hy, int(cy) + hy + 1):
            fn = f'{OUT}/tiles/{z}_{tx}_{ty}.png'
            if os.path.exists(fn):
                continue
            open(fn, 'wb').write(get(f'https://tile.openstreetmap.org/{z}/{tx}/{ty}.png'))
            time.sleep(0.25)
print('tiles done', len(os.listdir(OUT + '/tiles')))
# POIs (radius ~1.6 km box)
dlat = 0.0145; dlon = 0.0146
VB = f'{LON-dlon},{LAT+dlat},{LON+dlon},{LAT-dlat}'
cats = ['pharmacy','restaurant','fast_food','cafe','supermarket','convenience','bakery','marketplace','bank','office','company','clinic','doctors','hospital','dentist','laboratory','school','kindergarten','college','university','fitness_centre','gym','sports_centre','beauty','hairdresser','place_of_worship','swimming_pool','hotel','embassy','fuel','mall']
pois = {}
for c in cats:
    fn = f'{OUT}/poi_{c}.json'
    if not os.path.exists(fn):
        data = get('https://nominatim.openstreetmap.org/search?' + urllib.parse.urlencode({'amenity': c, 'viewbox': VB, 'bounded': 1, 'format': 'jsonv2', 'limit': 50}))
        open(fn, 'wb').write(data)
        time.sleep(1.2)
    pois[c] = json.load(open(fn))
    print(c, len(pois[c]))
# reverse grid for neighbourhood names
grid = []
for i in range(-3, 4):
    for j in range(-3, 4):
        lat = LAT + i * 0.0045; lon = LON + j * 0.0045
        fn = f'{OUT}/rev_{i}_{j}.json'
        if not os.path.exists(fn):
            open(fn, 'wb').write(get('https://nominatim.openstreetmap.org/reverse?' + urllib.parse.urlencode({'lat': lat, 'lon': lon, 'format': 'jsonv2', 'zoom': 17, 'addressdetails': 1})))
            time.sleep(1.2)
        grid.append(json.load(open(fn)))
print('grid', len(grid))
