"""Visuels du modèle Word : fond de couverture, logos et double filet, en SVG avec PNG de secours.

Usage, depuis le dossier sources : python3 tools/build_docx_assets.py
Le fond reprend la couverture de rapport du chapitre 08 de la charte (réseau et faisceau or sur bleu).
"""
import os, sys, re
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, HERE)
import cairosvg
from base import BLUE, GOLD, network, beam

OUT = os.path.join(HERE, 'docx_assets')
LOGOS = os.path.join(HERE, '..', 'logos', 'svg')
os.makedirs(OUT, exist_ok=True)

def save(name, svg, png_width):
    open(os.path.join(OUT, name + '.svg'), 'w', encoding='utf-8').write(svg)
    cairosvg.svg2png(bytestring=svg.encode('utf-8'), write_to=os.path.join(OUT, name + '.png'), output_width=png_width)

# Fond de couverture A4 (210 × 297 mm), identique à la maquette de rapport de la charte.
bg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">'
      f'<rect width="210" height="297" fill="{BLUE}"/>'
      + network(210, 297, n=40, seed=31, color=GOLD, op=.2, r=.6, sw=.22)
      + beam(210, 297, -10, 80, color=GOLD, op=.35, sw=.35, angles=(-17, -8.5, 8.5, 17), length=300)
      + '</svg>')
save('couverture_fond', bg, 1654)  # 200 dpi

# Logos : copies des fichiers officiels, sans modification des tracés.
for src, name in [('Risklogics_07b_logo_couleur-fond-fonce', 'logo_fond_fonce'), ('Risklogics_01_logo_principal', 'logo_principal')]:
    svg = open(os.path.join(LOGOS, src + '.svg'), encoding='utf-8').read()
    save(name, svg, 1400)

# Double filet d'en-tête : filet bleu 0,6 pt sur toute la largeur utile (165 mm), segment or 14 mm × 1,6 pt.
W = 165.0
filet = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} 0.6" width="{W}mm" height="0.6mm">'
         f'<rect x="0" y="0" width="{W}" height="0.212" fill="{BLUE}"/>'
         f'<rect x="0" y="0" width="14" height="0.564" fill="{GOLD}"/></svg>')
save('filet_entete', filet, 1949)  # 300 dpi

for f in sorted(os.listdir(OUT)):
    print(f, os.path.getsize(os.path.join(OUT, f)))
