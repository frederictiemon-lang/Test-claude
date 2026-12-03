"""Assemble la charte (HTML) puis l'imprime en PDF A4 via Chromium (render.js)."""
import os, sys, subprocess, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import base
MODULES = ['p01_intro', 'p02_logo', 'p03_couleurs', 'p04_typo', 'p05_declinaisons',
           'p06_regles', 'p07_univers', 'p08_institutionnel', 'p09_numerique', 'p10_livrables']
only = sys.argv[1:]  # optional subset for quick previews
for m in MODULES:
    if only and m not in only and m != 'p01_intro': continue
    importlib.import_module(m)
P = base.PAGES
# table des matières
for i, p in enumerate(P):
    if p.get('cls') == 'toc':
        rows = []
        for j, q in enumerate(P):
            if q['toc']:
                lvl, title = q['toc']
                if lvl == 1:
                    no, t = title
                    rows.append(f'<div style="display:flex;align-items:baseline;gap:5mm;padding:1.3mm 0 1.1mm;margin-top:.6mm;border-bottom:.5pt solid #E3E6EC">'
                                f'<span class="serif" style="font-size:15pt;color:#C38706;width:12mm;line-height:1.1">{no}</span>'
                                f'<span class="serif" style="font-size:12.5pt;color:#012D84;flex:1;line-height:1.15">{t}</span>'
                                f'<span style="font-weight:600;color:#012D84">{j+1:02d}</span></div>')
                else:
                    rows.append(f'<div style="display:flex;padding:.32mm 0 .32mm 17mm;font-size:7.2pt;color:#6B7280">'
                                f'<span style="flex:1">{title}</span><span>{j+1:02d}</span></div>')
        p['body'] = p['body'].replace('%%TOC%%', ''.join(rows))
html = ['<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Risklogics Consulting, charte graphique</title>',
        f'<style>{base.CSS}</style></head><body>']
for i, p in enumerate(P):
    cls = 'page' + (' dark' if p['dark'] else '') + (' ' + p['cls'] if p['cls'] else '')
    rh = rf = ''
    if not p['bare']:
        rh = f'<div class="rh"><span><b>Risklogics Consulting</b> · Charte graphique</span><span>{p["chap"]}</span></div>'
        rf = f'<div class="rf"><span>Version 1.0 · Décembre 2026 · Document de référence</span><span class="n">{i+1:02d}</span></div>'
    html.append(f'<section class="{cls}" style="background:{p["bg"]}">{rh}{p["body"]}{rf}</section>')
html.append('</body></html>')
out_html = os.path.join(HERE, 'charte.html')
open(out_html, 'w').write('\n'.join(html))
pdf = os.path.join(HERE, '..', 'Risklogics_Consulting_Charte_Graphique_v1.0.pdf') if not only else os.path.join(HERE, 'preview.pdf')
subprocess.run(['node', os.path.join(HERE, 'render.js'), out_html, pdf], check=True)
print(len(P), 'pages ->', os.path.abspath(pdf))
