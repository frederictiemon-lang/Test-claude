import os, sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
base = sys.argv[1]
out = os.path.expanduser('~/.fonts/gbo'); os.makedirs(out, exist_ok=True)
mr = f'{base}/fontsource-manrope-5.3.2/package/files'
styles = {400: 'Regular', 700: 'Bold', 800: 'ExtraBold', 600: 'SemiBold', 500: 'Medium'}
for w, st in styles.items():
    f = TTFont(f'{mr}/manrope-latin-{w}-normal.woff2'); f.flavor = None
    n = f['name']
    fam = 'Manrope' if w in (400, 700) else f'Manrope {st}'
    sub = st if w in (400, 700) else 'Regular'
    for rec in list(n.names):
        if rec.nameID in (1, 2, 4, 6, 16, 17): n.removeNames(nameID=rec.nameID)
    n.setName(fam, 1, 3, 1, 0x409); n.setName(sub, 2, 3, 1, 0x409)
    n.setName('Manrope', 16, 3, 1, 0x409); n.setName(st, 17, 3, 1, 0x409)
    n.setName(f'Manrope {st}', 4, 3, 1, 0x409); n.setName(f'Manrope-{st}', 6, 3, 1, 0x409)
    f['OS/2'].usWeightClass = w
    f['OS/2'].fsSelection = (f['OS/2'].fsSelection & ~0b1100001) | (0b100000 if w == 700 else 0b1000000)
    f['head'].macStyle = 1 if w == 700 else 0
    f.save(f'{out}/Manrope-{st}.ttf'); print('ok', fam, sub)
# Substitut de rendu pour Broaven : Archivo variable instancie (largeur 125, graisse 800)
v = TTFont(f'{base}/av/package/files/archivo-latin-standard-normal.woff2'); v.flavor = None
print('axes', [(a.axisTag, a.minValue, a.maxValue) for a in v['fvar'].axes])
inst = instancer.instantiateVariableFont(v, {'wght': 800, 'wdth': 125})
n = inst['name']
for rec in list(n.names):
    if rec.nameID in (1, 2, 4, 6, 16, 17, 25): n.removeNames(nameID=rec.nameID)
n.setName('Archivo Expanded', 1, 3, 1, 0x409); n.setName('Regular', 2, 3, 1, 0x409)
n.setName('Archivo Expanded ExtraBold', 4, 3, 1, 0x409); n.setName('ArchivoExpanded-ExtraBold', 6, 3, 1, 0x409)
inst['OS/2'].usWeightClass = 400
inst.save(f'{out}/ArchivoExpanded-ExtraBold.ttf'); print('ok archivo')
