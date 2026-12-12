"""Assemble les images des diapositives en une planche de contact numérotée."""
import glob
import os
import sys

from PIL import Image, ImageDraw

src, out = sys.argv[1], sys.argv[2]
files = sorted(glob.glob(os.path.join(src, "diapo-*.jpg")))
cols, tw = 5, 520
th = int(tw * 7.5 / 13.333)
pad, lab = 16, 26
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * (tw + pad) + pad, rows * (th + pad + lab) + pad), (232, 238, 243))
draw = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB").resize((tw, th))
    x = pad + (i % cols) * (tw + pad)
    y = pad + (i // cols) * (th + pad + lab)
    draw.text((x, y + 4), f"{i + 1}", fill=(10, 43, 71))
    sheet.paste(im, (x, y + lab))
sheet.save(out, quality=88)
print(out, len(files))
