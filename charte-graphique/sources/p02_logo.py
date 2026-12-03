from base import *

CH = '02 · Le logo officiel'
I = LP['info']
def rel(b): return (b[0]-OX, b[1]-OY, b[2]-OX, b[3]-OY)
ph = rel(I['bbox_phare']); co = rel(I['bbox_consulting']); le = rel(I['bbox_lettres']); li = rel(I['bbox_lettre_i'])
cap_top = M['capR'][0]-OY; base_y = M['capR'][1]-OY
CONS_H = co[3]-co[1]; PH_H = ph[3]-ph[1]
inner = logo_inner('01_logo_principal')

# ------------------------------------------------------------------ présentation
page(f'''
{chapter_head('02', 'Le logo officiel', 'Un phare qui veille sur le risque et éclaire la décision : le symbole est intégré au nom, à la place du I de RISKLOGICS.')}
<div class="card" style="padding:16mm 14mm;margin-top:4mm;display:flex;justify-content:center">{img('01_logo_principal','width:150mm')}</div>
<div class="cap" style="text-align:center">Logo principal, version couleur sur fond blanc. Fichier : <b>Risklogics_01_logo_principal.svg</b></div>
<div class="g3" style="margin-top:8mm">
 <div><h3>Un logotype à symbole intégré {V('Observé')}</h3><p class="small">Le phare n’est pas posé à côté du nom : il en fait partie. Sa tour encadre la barre bleue du I, si bien que le symbole se lit aussi comme une lettre.</p></div>
 <div><h3>Deux couleurs, deux rôles {V('Mesuré')}</h3><p class="small">Le bleu porte le nom RISKLOGICS. L’or porte le phare, ses rayons, sa base ondulée et la mention CONSULTING.</p></div>
 <div><h3>Un fichier de référence unique {V()}</h3><p class="small">Toutes les versions de cette charte sont produites à partir des mêmes tracés vectoriels. Aucune version ne doit être redessinée ou retapée.</p></div>
</div>
<p class="tiny" style="margin-top:5mm">Lecture symbolique du phare (vigilance, orientation, sécurité) : {PR('interprétation proposée')}. Elle n’est pas documentée sur le site.</p>
''', chap=CH, toc=(1, ('02', 'Le logo officiel')))

# ------------------------------------------------------------------ composants
def comp_svg(names, color_map, vb):
    x0, y0, w, h = vb
    body = ''
    for n in names:
        d = re.search(rf'<path id="{n}" fill="[^"]+" d="([^"]+)"', inner).group(1)
        body += f'<path fill="{color_map.get(n, BLUE)}" d="{d}"/>'
    return f'<svg viewBox="{x0} {y0} {w} {h}" style="width:100%;height:100%;display:block">{body}</svg>'

page(f'''
<div class="kicker">02 · Le logo officiel</div>
<h2>Les composants du logo</h2>
<p class="small muted" style="max-width:155mm">Le logo réunit quatre éléments indissociables. Ils sont présentés séparément ici pour l’analyse uniquement : ils ne doivent jamais être réassemblés autrement.</p>
<div class="card" style="margin-top:4mm;padding:8mm 10mm">
 <div style="position:relative;height:56mm">{comp_svg(['phare','lettres','lettre_i','consulting'], {'phare': GOLD, 'consulting': GOLD}, (0, 0, LW, LH))}</div>
</div>
<div class="g4" style="margin-top:6mm">
 <div class="card"><div style="height:30mm">{comp_svg(['phare'], {'phare': GOLD}, (ph[0]-10, ph[1]-10, ph[2]-ph[0]+20, ph[3]-ph[1]+20))}</div>
  <h4 style="margin-top:3mm">1. Le phare</h4><p class="tiny">Lanterne et toit, quatre rayons lumineux, tour formée de deux traits courbes, base ondulée en deux vagues. Couleur or.</p></div>
 <div class="card"><div style="height:30mm">{comp_svg(['lettre_i'], {}, (li[0]-60, li[1]-30, li[2]-li[0]+120, li[3]-li[1]+60))}</div>
  <h4 style="margin-top:3mm">2. Le I</h4><p class="tiny">Barre bleue inscrite dans la tour du phare. C’est elle qui fait du phare la deuxième lettre du nom.</p></div>
 <div class="card"><div style="height:30mm;display:flex;align-items:center">{comp_svg(['lettres','lettre_i'], {}, (le[0], le[1]-10, le[2]-le[0], le[3]-le[1]+20))}</div>
  <h4 style="margin-top:3mm">3. RISKLOGICS</h4><p class="tiny">Capitales à empattements, en bleu institutionnel. Neuf lettres dessinées, plus le I du phare.</p></div>
 <div class="card"><div style="height:30mm;display:flex;align-items:center">{comp_svg(['consulting'], {'consulting': GOLD}, (co[0], co[1]-60, co[2]-co[0], co[3]-co[1]+120))}</div>
  <h4 style="margin-top:3mm">4. CONSULTING</h4><p class="tiny">Capitales à empattements en or, très espacées, placées sous le nom entre le premier et le dernier S.</p></div>
</div>
<h3 style="margin-top:7mm">Analyse de la structure {V('Mesuré dans le SVG')}</h3>
<table class="t">
 <tr><th>Repère</th><th>Valeur mesurée</th><th>Ce que cela implique</th></tr>
 <tr><td>Rapport largeur / hauteur du logo</td><td>{LW:.0f} × {LH:.0f} unités, soit {M['ratio']:.2f} : 1</td><td>Un logo très horizontal : il demande de la largeur et supporte mal les espaces étroits.</td></tr>
 <tr><td>Hauteur de capitale de RISKLOGICS (unité X)</td><td>{X:.1f} unités</td><td>Sert d’unité de mesure à toute la charte.</td></tr>
 <tr><td>Hauteur du phare</td><td>{PH_H:.0f} unités, soit {PH_H/X:.2f} X</td><td>Le phare dépasse les capitales de {(cap_top-ph[1])/X:.2f} X vers le haut.</td></tr>
 <tr><td>Hauteur des lettres de CONSULTING</td><td>{CONS_H:.1f} unités, soit {CONS_H/X:.2f} X</td><td>C’est le plus petit texte du logo : il fixe la taille minimale.</td></tr>
 <tr><td>Épaisseur des rayons lumineux</td><td>environ 3,3 unités, soit 0,02 X</td><td>Le plus fin détail du logo, sensible à l’impression et aux écrans.</td></tr>
</table>
''', chap=CH, toc=(2, 'Composants et structure'))

# ------------------------------------------------------------------ construction
gx = lambda v: f'{v:.1f}'
page(f'''
<div class="kicker">02 · Le logo officiel</div>
<h2>Proportions, alignements et construction</h2>
<p class="small muted" style="max-width:160mm">Les lignes de construction ci-dessous sont relevées sur le fichier SVG. Elles ne modifient pas le logo : elles décrivent sa géométrie pour permettre de le placer avec précision.</p>
<div class="card" style="margin-top:4mm;padding:10mm 8mm 8mm">
<svg viewBox="-120 -130 {LW+560} {LH+250}" style="width:100%;display:block;font-family:Poppins">
 <g>{inner}</g>
 <g stroke="#C0392B" stroke-width="2" fill="none" stroke-dasharray="10 7">
  <line x1="-110" y1="{gx(cap_top)}" x2="{LW+110}" y2="{gx(cap_top)}"/>
  <line x1="-110" y1="{gx(base_y)}" x2="{LW+110}" y2="{gx(base_y)}"/>
  <line x1="-110" y1="{gx(co[1])}" x2="{LW+110}" y2="{gx(co[1])}"/>
  <line x1="-110" y1="{gx(co[3])}" x2="{LW+110}" y2="{gx(co[3])}"/>
  <line x1="-110" y1="0" x2="{LW+110}" y2="0"/>
  <line x1="{gx(co[0])}" y1="-120" x2="{gx(co[0])}" y2="{LH+40}"/>
  <line x1="{gx(co[2])}" y1="-120" x2="{gx(co[2])}" y2="{LH+40}"/>
  <line x1="{gx((ph[0]+ph[2])/2)}" y1="-120" x2="{gx((ph[0]+ph[2])/2)}" y2="{LH+40}"/>
 </g>
 <g fill="#C0392B" font-size="30" font-weight="500">
  <text x="{LW+20}" y="{gx(cap_top-8)}">ligne des capitales</text>
  <text x="{LW+20}" y="{gx(base_y-8)}">ligne de base</text>
  <text x="{LW+20}" y="{gx(co[1]-8)}">CONSULTING</text>
  <text x="{LW+20}" y="-8">sommet du phare</text>
  <text x="{gx((ph[0]+ph[2])/2+10)}" y="-100">axe du phare</text>
 </g>
 <g stroke="{BLUE}" stroke-width="3"><line x1="-60" y1="{gx(cap_top)}" x2="-60" y2="{gx(base_y)}"/><line x1="-75" y1="{gx(cap_top)}" x2="-45" y2="{gx(cap_top)}"/><line x1="-75" y1="{gx(base_y)}" x2="-45" y2="{gx(base_y)}"/></g>
 <text x="-100" y="{gx((cap_top+base_y)/2+10)}" font-size="34" fill="{BLUE}" font-weight="600">X</text>
 <g stroke="{BLUE}" stroke-width="3"><line x1="0" y1="{LH+80}" x2="{LW:.1f}" y2="{LH+80}"/><line x1="0" y1="{LH+65}" x2="0" y2="{LH+95}"/><line x1="{LW:.1f}" y1="{LH+65}" x2="{LW:.1f}" y2="{LH+95}"/></g>
 <text x="{LW/2:.0f}" y="{LH+112}" text-anchor="middle" font-size="30" fill="{BLUE}" font-weight="500">largeur totale = {LW/X:.2f} X</text>
</svg></div>
<div class="g3" style="margin-top:6mm">
 <div class="card soft"><h4>Proportions</h4><p class="small" style="margin:0">Largeur : <b>{LW/X:.2f} X</b><br>Hauteur : <b>{LH/X:.2f} X</b><br>Rapport : <b>{M['ratio']:.2f} : 1</b></p></div>
 <div class="card soft"><h4>Alignements relevés</h4><p class="small" style="margin:0">CONSULTING occupe l’espace compris entre le premier S et le S final de RISKLOGICS : il commence juste après le premier et s’arrête juste avant le dernier. Sa hauteur vaut <b>{CONS_H/X:.2f} X</b>. Le phare est centré sur la barre du I.</p></div>
 <div class="card soft"><h4>Règle d’or</h4><p class="small" style="margin:0">Le logo se met à l’échelle uniquement de façon proportionnelle, en verrouillant le rapport largeur / hauteur. Aucun élément ne se déplace.</p></div>
</div>
''', chap=CH, toc=(2, 'Proportions, alignements et construction'))

# ------------------------------------------------------------------ zone de protection et taille mini
m = X/2
page(f'''
<div class="kicker">02 · Le logo officiel</div>
<h2>Zone de protection et taille minimale</h2>
<div class="g2" style="grid-template-columns:1.3fr 1fr;margin-top:3mm">
 <div>
  <div class="card" style="padding:8mm 6mm">
  <svg viewBox="{-m-60} {-m-60} {LW+2*m+120} {LH+2*m+120}" style="width:100%;display:block">
   <rect x="{-m:.1f}" y="{-m:.1f}" width="{LW+2*m:.1f}" height="{LH+2*m:.1f}" fill="{SABLE}" stroke="{GOLD}" stroke-width="3" stroke-dasharray="12 8"/>
   <rect x="0" y="0" width="{LW:.1f}" height="{LH:.1f}" fill="#fff"/>
   <g>{inner}</g>
   <g fill="{BLUE}" font-family="Poppins" font-weight="600" font-size="34" text-anchor="middle">
    <text x="{LW/2:.0f}" y="{-m/2+12:.0f}">X/2</text><text x="{LW/2:.0f}" y="{LH+m/2+12:.0f}">X/2</text>
    <text x="{-m/2:.0f}" y="{LH/2+12:.0f}">X/2</text><text x="{LW+m/2:.0f}" y="{LH/2+12:.0f}">X/2</text>
   </g>
  </svg></div>
  <div class="cap">La zone hachurée doit rester libre de tout texte, image, filet ou bord de page.</div>
 </div>
 <div>
  <h3>Zone de protection {PR()}</h3>
  <p class="small">Un espace libre égal à <b>la moitié de X</b> (X = hauteur des capitales de RISKLOGICS) est réservé sur les quatre côtés du logo. C’est un minimum : dès que la place le permet, laisser <b>X</b> entier.</p>
  <p class="small">Repère pratique : pour un logo de 50 mm de large, X mesure {50*X/LW:.1f} mm et la zone minimale {50*m/LW:.1f} mm.</p>
  <h3>Tailles minimales {PR()}</h3>
  <table class="t">
   <tr><th>Version</th><th>Impression</th><th>Écran</th></tr>
   <tr><td>Logo complet</td><td>50 mm de large</td><td>300 px de large</td></tr>
   <tr><td>Symbole du phare seul</td><td>12 mm de haut</td><td>48 px de haut</td></tr>
  </table>
  <p class="tiny" style="margin-top:2mm">Calcul : à 50 mm de large, les lettres de CONSULTING mesurent {50*CONS_H/LW:.2f} mm et les rayons environ {50*3.3/LW:.3f} mm d’épaisseur. À 300 px, CONSULTING fait {300*CONS_H/LW:.1f} px de haut. En dessous, les rayons risquent de disparaître : utiliser le symbole seul, ou valider par un bon à tirer chez l’imprimeur.</p>
 </div>
</div>
<h3 style="margin-top:6mm">Démonstration à l’échelle réelle</h3>
<div class="card" style="display:flex;align-items:flex-end;gap:12mm;padding:7mm 8mm">
 <div>{img('01_logo_principal','width:80mm;display:block')}<div class="cap">80 mm : papier en-tête, couverture</div></div>
 <div>{img('01_logo_principal','width:50mm;display:block')}<div class="cap">50 mm : minimum impression</div></div>
 <div>{img('08_symbole_phare','height:12mm;display:block')}<div class="cap">12 mm : symbole</div></div>
</div>
''', chap=CH, toc=(2, 'Zone de protection et taille minimale'))

# ------------------------------------------------------------------ positionnement
def a4(inner_html, label):
    return (f'<div><div class="shadow" style="width:100%;aspect-ratio:210/297;background:#fff;position:relative;border-radius:.6mm;overflow:hidden">{inner_html}</div>'
            f'<div class="cap">{label}</div></div>')
page(f'''
<div class="kicker">02 · Le logo officiel</div>
<h2>Règles de positionnement</h2>
<p class="small muted" style="max-width:160mm">Le logo se place toujours dans un coin ou au centre, aligné sur les marges du document. Il apparaît une seule fois par page, sauf sur les supports de très grand format.</p>
<div class="g4" style="margin-top:5mm;gap:6mm">
 {a4(f'<div style="position:absolute;left:9%;top:6%;width:42%">{img("01_logo_principal","width:100%")}</div><div style="position:absolute;left:9%;right:9%;top:18%;height:.4mm;background:{LINE}"></div>', '<b>En haut à gauche</b> : courriers, rapports, documents administratifs. Position par défaut.')}
 {a4(f'<div style="position:absolute;left:50%;top:40%;transform:translateX(-50%);width:60%">{img("01_logo_principal","width:100%")}</div>', '<b>Centré</b> : couvertures, pages de garde, cartes de visite recto.')}
 {a4(f'<div style="position:absolute;right:9%;bottom:5%;width:30%">{img("01_logo_principal","width:100%")}</div><div style="position:absolute;inset:0 0 25% 0;background:{BLUE}"></div>', '<b>En bas à droite</b> : signature de fin de document ou de visuel.')}
 {a4(f'<div style="position:absolute;inset:0;background:{BLUE}"></div><div style="position:absolute;left:9%;top:6%;width:42%">{img("07b_logo_couleur-fond-fonce","width:100%")}</div>', '<b>Sur fond bleu</b> : version à lettres blanches, mêmes positions.')}
</div>
<div class="g2" style="margin-top:8mm">
 <div class="card"><h3>Dimensions recommandées {PR()}</h3>
  <table class="t">
   <tr><th>Support</th><th>Largeur du logo</th></tr>
   <tr><td>Papier en-tête A4, rapports</td><td>55 à 60 mm</td></tr>
   <tr><td>Couverture A4</td><td>80 à 120 mm</td></tr>
   <tr><td>Carte de visite 85 × 55 mm</td><td>50 mm (minimum)</td></tr>
   <tr><td>Diapositive 16:9</td><td>environ 1/5 de la largeur</td></tr>
   <tr><td>Signature électronique</td><td>300 px (affichage), fichier 600 px</td></tr>
  </table></div>
 <div class="card"><h3>Repères de placement {PR()}</h3>
  <ul class="l small">
   <li>La distance entre le logo et le bord du support est au moins égale à la marge du document, et jamais inférieure à X.</li>
   <li>Le logo s’aligne sur la colonne de gauche de la grille ; son bord gauche est le bord gauche de la lettre R.</li>
   <li>Aucun autre logo n’est placé à moins de 2 X. En co-branding, les logos partenaires sont alignés sur la ligne de base de RISKLOGICS et ne dépassent pas sa hauteur visuelle.</li>
   <li>Le logo n’est jamais utilisé comme élément de phrase ni à l’intérieur d’un paragraphe.</li>
  </ul></div>
</div>
''', chap=CH, toc=(2, 'Règles de positionnement'))
