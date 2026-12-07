import sys, numpy as np
from PIL import Image
U, OUT = sys.argv[1], sys.argv[2]
GREEN = (0xC6, 0xF2, 0x02)
def save_variants(alpha, name):
    a = Image.fromarray(alpha.astype('uint8'))
    bbox = a.getbbox(); a = a.crop(bbox)
    pad = int(max(a.size) * 0.04)
    A = Image.new('L', (a.width + 2*pad, a.height + 2*pad), 0); A.paste(a, (pad, pad))
    for col, rgb in (('green', GREEN), ('black', (0, 0, 0)), ('white', (255, 255, 255))):
        im = Image.new('RGBA', A.size, rgb + (0,)); im.putalpha(A)
        im.save(f'{OUT}/{name}_{col}.png'); print(name, col, im.size)
# Logotype : silhouette issue du logotype vert sur fond noir (94691918)
g = np.asarray(Image.open(f'{U}/94691918-image.jpg').convert('RGB')).astype(float)
alpha = np.clip((g[:, :, 1] - 20) / (242 - 20), 0, 1) * 255
save_variants(alpha, 'logotype')
# Icone : silhouette issue de l'icone noire sur fond blanc (cf3e7fcf)
l = np.asarray(Image.open(f'{U}/cf3e7fcf-image.jpg').convert('L')).astype(float)
alpha = np.clip((235 - l) / (235 - 20), 0, 1) * 255
save_variants(alpha, 'icon')
