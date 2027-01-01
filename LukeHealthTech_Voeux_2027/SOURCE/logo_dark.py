"""Version du logo pour fond sombre : le symbole garde ses couleurs d'origine, le nom passe en blanc et « TECH » en cyan clair.
Usage : python3 logo_dark.py logo_lukehealthtech_x2.png logo_lukehealthtech_fond_sombre.png"""
import sys
from PIL import Image

im = Image.open(sys.argv[1]).convert("RGBA")
w, h = im.size
px = im.load()
cols = [sum(1 for y in range(h) if px[x, y][3] > 40) for x in range(w)]
# Premier espace vide après le symbole : début du nom
split = next(x for x in range(20, w) if cols[x] == 0)
# Ligne vide au-dessus de « TECH », dans la partie droite du logo
right = range(int(w * 0.8), w)
rows = [sum(1 for x in right if px[x, y][3] > 40) for y in range(h)]
tech_top = next(y for y in range(int(h * 0.55), h) if rows[y] == 0)
for y in range(h):
    for x in range(split, w):
        r, g, b, a = px[x, y]
        if a:
            px[x, y] = (127, 227, 234, a) if (y > tech_top and x >= right.start) else (255, 255, 255, a)
im.save(sys.argv[2])
print("symbole jusqu'à x =", split, "; TECH sous y =", tech_top)
