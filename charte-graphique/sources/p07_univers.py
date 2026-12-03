from base import *

CH = '07 · L’univers graphique'
def motif(svg_inner, bg, title, text, vb=(100, 60), h='34mm'):
    return (f'<div><div class="tile" style="height:{h};background:{bg}">{svg_wrap(vb[0], vb[1], svg_inner)}</div>'
            f'<h4 style="margin-top:2.4mm">{title}</h4><p class="tiny" style="margin:0">{text}</p></div>')
page(f'''
{chapter_head('07', 'L’univers graphique', 'Quelques éléments simples, tous dérivés du logo ou du métier de la gestion des risques, prolongent l’identité sans jamais toucher au phare.')}
<h3>Motifs graphiques {PR()}</h3>
<div class="g4" style="gap:4mm">
 {motif(beam(100, 60, -5, 30, color=GOLD, op=.9, sw=.5, angles=(-17, 17), length=140) + beam(100, 60, -5, 30, color=GOLD, op=.45, sw=.35, angles=(-34, 34, -8.5, 8.5), length=140), BLUE, 'Le faisceau', 'Lignes fines qui divergent à 17°, l’angle mesuré des rayons du phare. Couvertures, en-têtes.')}
 {motif(waves(100, 60, n=6, color=GOLD, op=.95, sw=.6, amp=5, y0=16, gap=6), '#fff', 'La vague', 'Ondulations fines reprenant la base du phare. Pieds de page, séparateurs de sections.')}
 {motif(network(100, 60, n=34, seed=21, color=GOLD, op=.85, r=1, sw=.35), BLUE, 'Le réseau', 'Nœuds et liaisons : données, interconnexions, systèmes d’information. Fonds de couverture.')}
 {motif(dotgrid(100, 60, step=4, color=BLUE, op=.35, r=.45), VOILE, 'La trame', 'Grille de points réguliers : mesure, précision, modélisation. Fonds d’encadrés.')}
</div>
<div class="g2" style="margin-top:6mm;gap:7mm">
 <div>
  <h3>Formes géométriques {PR()}</h3>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3mm">
   <div class="tile" style="height:26mm;background:#F5F7FB"><svg viewBox="0 0 40 30" style="width:70%"><rect x="4" y="9" width="32" height="12" fill="{BLUE}"/><rect x="4" y="9" width="2" height="12" fill="{GOLD}"/></svg></div>
   <div class="tile" style="height:26mm;background:#F5F7FB"><svg viewBox="0 0 40 30" style="width:70%" fill="none" stroke="{BLUE}" stroke-width="1.2"><path d="M8 11V5h6 M32 11V5h-6 M8 19v6h6 M32 19v6h-6"/><circle cx="20" cy="15" r="1.6" fill="{GOLD}" stroke="none"/></svg></div>
   <div class="tile" style="height:26mm;background:#F5F7FB"><svg viewBox="0 0 40 30" style="width:70%" fill="none" stroke="{GOLD}" stroke-width=".8"><path d="M6 26a14 14 0 0 1 28 0" /><path d="M11 26a9 9 0 0 1 18 0" opacity=".7"/><path d="M16 26a4 4 0 0 1 8 0" opacity=".5"/><path d="M4 26h32" stroke="{BLUE}"/></svg></div>
  </div>
  <p class="tiny" style="margin-top:2mm"><b style="color:{BLUE}">Le bandeau</b> : rectangle bleu à liseré or pour les titres de section. <b style="color:{BLUE}">Le cadre ouvert</b> : quatre angles pour mettre un chiffre ou une citation en avant. <b style="color:{BLUE}">La portée</b> : arcs concentriques évoquant la portée du faisceau, pour les schémas.</p>
 </div>
 <div>
  <h3>Lignes et séparateurs {PR()}</h3>
  <div class="card" style="padding:5mm">
   <div style="display:flex;align-items:center;gap:4mm;margin-bottom:4mm"><div style="width:14mm;height:1pt;background:{GOLD}"></div><span class="tiny">Filet or 1 pt × 14 mm, sous les titres</span></div>
   <div style="display:flex;align-items:center;gap:4mm;margin-bottom:4mm"><div style="width:40mm;height:.5pt;background:{LINE}"></div><span class="tiny">Filet gris 0,5 pt, séparation de blocs</span></div>
   <div style="display:flex;align-items:center;gap:4mm;margin-bottom:4mm"><div style="width:40mm;height:.75pt;background:{BLUE}"></div><span class="tiny">Filet bleu 0,75 pt, tableaux</span></div>
   <div style="display:flex;align-items:center;gap:4mm"><div style="width:40mm;display:flex;align-items:center"><div style="flex:1;height:.5pt;background:{GOLD}"></div><div style="width:1.6mm;height:1.6mm;border-radius:50%;background:{GOLD}"></div><div style="flex:1;height:.5pt;background:{GOLD}"></div></div><span class="tiny">Filet à point, fin de chapitre</span></div>
  </div>
 </div>
</div>
<p class="tiny" style="margin-top:4mm">Règle commune : un seul motif par support, à faible présence (opacité de 10 à 40 % sur les grands aplats), jamais superposé au logo ni dans sa zone de protection.</p>
''', chap=CH, toc=(1, ('07', 'L’univers graphique')))

names = list(ICONS)
page(f'''
<div class="kicker">07 · L’univers graphique</div>
<h2>Pictogrammes {PR()}</h2>
<p class="small muted" style="max-width:165mm">Douze pictogrammes dessinés pour cette charte, un par grand domaine d’intervention cité sur le site. Ils partagent la même construction pour former une famille cohérente.</p>
<div class="g4" style="gap:4mm;margin-top:4mm">
 {''.join(f'<div class="card" style="padding:5mm 4mm;text-align:center">{icon(n, "13mm", BLUE if i % 3 else GOLD)}<div class="small" style="margin-top:3mm;color:{BLUE};font-weight:500">{n}</div></div>' for i, n in enumerate(names))}
</div>
<div class="g2" style="margin-top:6mm;gap:6mm">
 <div class="card soft">
  <h3>Construction</h3>
  <ul class="l small" style="margin:0">
   <li>Grille de 24 × 24 unités, marge intérieure de 2 unités.</li>
   <li>Trait unique de 1,5 unité, extrémités et angles arrondis.</li>
   <li>Pas de remplissage, sauf un aplat à 35 % pour signaler un point clé.</li>
   <li>Bleu sur fond clair, or ou blanc sur fond bleu.</li>
  </ul>
 </div>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3mm">
  <div class="tile" style="height:30mm;background:#fff;border:.5pt solid {LINE}">{icon('Cybersécurité', '15mm', BLUE)}</div>
  <div class="tile" style="height:30mm;background:{BLUE}">{icon('Cybersécurité', '15mm', GOLD)}</div>
  <div class="tile" style="height:30mm;background:{BLUE}">{icon('Cybersécurité', '15mm', '#fff')}</div>
 </div>
</div>
<p class="tiny" style="margin-top:3mm">Les tracés sont fournis en SVG dans le dossier des sources (fichier base.py, dictionnaire ICONS) et peuvent être exportés pour PowerPoint, Word ou le web.</p>
''', chap=CH, toc=(2, 'Pictogrammes'))

def bgtile(inner, bg, label, h='52mm'):
    return f'<div><div class="tile" style="height:{h};background:{bg}">{inner}</div><div class="cap">{label}</div></div>'
chart = ('<rect width="100" height="60" fill="#fff"/>' + dotgrid(100, 60, step=5, color=BLUE, op=.18, r=.35)
         + f'<path d="M8 48 C20 46 24 30 34 32 S50 20 58 24 S74 12 92 10" fill="none" stroke="{BLUE}" stroke-width="1"/>'
         + f'<path d="M8 50 C20 49 26 40 36 41 S52 34 60 36 S76 30 92 28" fill="none" stroke="{GOLD}" stroke-width=".8" stroke-dasharray="2 1.5"/>'
         + ''.join(f'<circle cx="{x}" cy="{y}" r="1.2" fill="{BLUE}"/>' for x, y in [(34, 32), (58, 24), (92, 10)]))
page(f'''
<div class="kicker">07 · L’univers graphique</div>
<h2>Fonds graphiques, textures et illustrations {PR()}</h2>
<div class="g2" style="gap:5mm;margin-top:4mm">
 {bgtile(svg_wrap(100, 60, f'<rect width="100" height="60" fill="{BLUE}"/>' + network(100, 60, n=40, seed=8, color=GOLD, op=.35, r=.6, sw=.25)), BLUE, '<b>Bleu et réseau</b> : couvertures de rapports, diapositives de titre.')}
 {bgtile(svg_wrap(100, 60, '<defs><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#011E5A"/><stop offset="1" stop-color="#012D84"/></linearGradient></defs><rect width="100" height="60" fill="url(#gd)"/>' + beam(100, 60, -2, 22, color=GOLD, op=.55, sw=.3, angles=(-17, -8.5, 8.5, 17), length=130)), NAVY, '<b>Nuit et faisceau</b> : bannières, visuels institutionnels.')}
 {bgtile(svg_wrap(100, 60, '<rect width="100" height="60" fill="#fff"/>' + dotgrid(100, 60, step=3.2, color=BLUE, op=.16, r=.3)), '#fff', '<b>Trame claire</b> : fonds de pages intérieures, encadrés de données.')}
 {bgtile(svg_wrap(100, 60, f'<rect width="100" height="60" fill="{VOILE}"/>' + waves(100, 60, n=7, color=BLUE, op=.35, sw=.3, amp=4, y0=34, gap=3.4)), VOILE, '<b>Voile et vagues</b> : pages de séparation, documents commerciaux.')}
</div>
<div class="g3" style="gap:5mm;margin-top:6mm">
 <div>{bgtile(svg_wrap(100, 60, chart), '#fff', '<b>Illustration de données</b> : courbes fines, points de mesure, sans effet 3D.', h='34mm')}</div>
 <div>{bgtile(svg_wrap(100, 60, '<rect width="100" height="60" fill="#F5F7FB"/>' + ''.join(f'<rect x="{22+j*11.5}" y="{6+(4-i)*10}" width="10.5" height="9" rx=".8" fill="{["#2E7D5B", GOLD, "#C8551E", "#9B2226"][min(3, (i+j)//2)]}" opacity=".9"/>' for i in range(5) for j in range(5))), '#F5F7FB', '<b>Illustration de risque</b> : matrices et cartographies avec l’échelle de la charte.', h='34mm')}</div>
 <div>{bgtile(svg_wrap(100, 60, f'<rect width="100" height="60" fill="{BLUE}"/>' + '<g fill="none" stroke-width=".6">' + ''.join(f'<circle cx="50" cy="62" r="{r}" stroke="{GOLD}" opacity="{o}"/>' for r, o in [(14, .9), (26, .6), (38, .4), (50, .25)]) + '</g>' + network(100, 60, n=10, seed=2, color='#fff', op=.7, r=.9, sw=.25)), BLUE, '<b>Illustration de veille</b> : arcs de portée et points de surveillance.', h='34mm')}</div>
</div>
<p class="tiny" style="margin-top:3mm">Les illustrations restent schématiques : traits fins, aplats francs, palette de la charte. Pas de personnages en 3D, pas d’effets lumineux ni de cadenas ou de boucliers « néon » qui banalisent le discours sur la sécurité.</p>
''', chap=CH, toc=(2, 'Fonds graphiques, textures et illustrations'))

def photo_frame(label, grad, h='40mm', note=''):
    return (f'<div><div class="tile" style="height:{h};background:{grad};align-items:flex-end;justify-content:flex-start">'
            f'<div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(1,30,90,.55),rgba(1,30,90,0) 60%)"></div>'
            f'<div style="position:relative;padding:3mm;color:#fff;font-size:6.6pt;letter-spacing:.12em;text-transform:uppercase;font-weight:500">Emplacement photo · {label}</div></div>'
            f'<div class="cap">{note}</div></div>')
page(f'''
<div class="kicker">07 · L’univers graphique</div>
<h2>Style photographique et composition {PR()}</h2>
<div class="g3" style="gap:4mm;margin-top:3mm">
 {photo_frame('Équipe au travail', 'linear-gradient(135deg,#8E9BB3,#3D5585 60%,#1B2E57)', note='Des consultants en situation réelle : atelier, revue de cartographie, échange avec un client.')}
 {photo_frame('Données et outils', 'linear-gradient(135deg,#2B4A86,#0E1F45 70%)', note='Écrans, tableaux de bord et maquettes de solutions logicielles, cadrés serré.')}
 {photo_frame('Environnement', 'linear-gradient(135deg,#C7B28A,#7C8DA8 55%,#2E4372)', note='Bureaux, architecture et paysages urbains d’Abidjan, lumière naturelle.')}
</div>
<div class="g2" style="gap:6mm;margin-top:5mm">
 <div class="card"><h3>Traitement</h3><ul class="l small" style="margin:0">
  <li>Lumière naturelle, tons légèrement froids, contraste modéré.</li>
  <li>Une touche d’or bienvenue (lumière chaude, détail) sans filtre coloré artificiel.</li>
  <li>Personnes authentiques, pas de poses figées ni de poignées de main convenues.</li>
  <li>Droits d’auteur et droit à l’image vérifiés pour chaque photo.</li></ul></div>
 <div class="card"><h3>À éviter</h3><ul class="l small" style="margin:0">
  <li>Images de banques d’images trop génériques ou visiblement étrangères au contexte local.</li>
  <li>Effets « hacker », codes binaires, globes lumineux.</li>
  <li>Photos floues, pixellisées ou recadrées au point de couper les visages.</li>
  <li>Logo posé sur une zone chargée de l’image.</li></ul></div>
</div>
<h3 style="margin-top:6mm">Principes de composition</h3>
<div style="display:grid;grid-template-columns:44mm 1fr;gap:7mm;align-items:start">
 <div class="shadow" style="width:44mm;height:62.2mm;background:#fff;position:relative">
  <div style="position:absolute;left:3.8mm;right:3.8mm;top:5mm;bottom:4.6mm;display:grid;grid-template-columns:repeat(12,1fr);gap:1mm">{''.join('<div style="background:rgba(195,135,6,.16)"></div>' for _ in range(12))}</div>
  <div style="position:absolute;left:3.8mm;top:5mm;width:12mm">{img('01_logo_principal', 'width:100%')}</div>
  <div style="position:absolute;left:3.8mm;top:14mm;width:22mm;height:2.2mm;background:{BLUE}"></div>
  <div style="position:absolute;left:3.8mm;top:18mm;width:3mm;height:.4mm;background:{GOLD}"></div>
  {''.join(f'<div style="position:absolute;left:3.8mm;right:{3.8 + (i % 3) * 3}mm;top:{22 + i * 2.2}mm;height:.8mm;background:#C9CED8"></div>' for i in range(8))}
 </div>
 <div><ul class="l small">
  <li><b>Grille A4 de 12 colonnes</b>, marges de 18 mm, gouttières de 5 mm. Les blocs occupent 3, 4, 6 ou 12 colonnes.</li>
  <li><b>Hiérarchie nette</b> : un titre, un message, puis le détail. Le regard part du logo en haut à gauche.</li>
  <li><b>Blanc maîtrisé</b> : au moins 30 % de la surface sans contenu sur les pages de couverture et les visuels.</li>
  <li><b>Alignements</b> : tous les éléments s’alignent sur les colonnes et sur la ligne de base du texte.</li>
  <li><b>Un accent or par zone</b> : filet, chiffre clé ou pictogramme, jamais plusieurs en concurrence.</li>
 </ul></div>
</div>
''', chap=CH, toc=(2, 'Style photographique et composition'))
