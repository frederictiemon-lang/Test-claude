import math, os, sys
from PIL import Image, ImageOps, ImageEnhance
import numpy as np
S = sys.argv[1]
T = f'{S}/web/osm/tiles'
LAT, LON = 5.371306, -3.989472
def xy(lat, lon, z):
    n = 2 ** z
    return ((lon + 180) / 360 * n * 256,
            (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n * 256)
def mosaic(z):
    fs = [f for f in os.listdir(T) if f.startswith(f'{z}_')]
    xs = sorted({int(f.split('_')[1]) for f in fs}); ys = sorted({int(f.split('_')[2].split('.')[0]) for f in fs})
    im = Image.new('RGB', (256 * len(xs), 256 * len(ys)))
    for i, x in enumerate(xs):
        for j, y in enumerate(ys):
            im.paste(Image.open(f'{T}/{z}_{x}_{y}.png').convert('RGB'), (256 * i, 256 * j))
    return im, xs[0] * 256, ys[0] * 256
def brand(im, mode):
    a = np.asarray(im).astype(float) / 255
    if mode == 'duo':
        L = 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]
        t = np.clip((L - 0.55) / 0.45, 0, 1) ** 1.6
        dark = np.array([70, 95, 149]) / 255; light = np.array([1, 1, 1])
        mid = np.array([158, 201, 227]) / 255
        out = np.where(t[..., None] < 0.5, dark + (mid - dark) * (t[..., None] * 2), mid + (light - mid) * ((t[..., None] - 0.5) * 2))
        return Image.fromarray((out * 255).astype('uint8'))
    if mode == 'soft':
        g = ImageEnhance.Color(im).enhance(0.25)
        tint = Image.new('RGB', im.size, (158, 201, 227))
        return Image.blend(g, tint, 0.18)
if __name__ == '__main__':
    im, ox, oy = mosaic(16)
    cx, cy = xy(LAT, LON, 16)
    box = (int(cx - ox - 700), int(cy - oy - 500), int(cx - ox + 700), int(cy - oy + 500))
    crop = im.crop(box)
    crop.save(f'{S}/build/img/test_raw.png')
    brand(crop, 'duo').save(f'{S}/build/img/test_duo.png')
    brand(crop, 'soft').save(f'{S}/build/img/test_soft.png')
