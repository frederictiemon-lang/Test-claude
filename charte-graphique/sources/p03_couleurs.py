from base import *

CH = '03 · La palette chromatique'
ICC = 'Conversion ICC sRGB vers CMJN, profil « Artifex CMYK SWOP Profile » (Ghostscript), intention colorimétrique relative'
MAIN = [
 ('Bleu institutionnel', BLUE, '1 · 45 · 132', '100 · 90 · 18 · 24', '21,2 · 17,5 · −53,4', '#fff',
  'Couleur dominante de la marque : nom RISKLOGICS, titres, fonds de couverture, en-têtes de tableaux.'),
 ('Doré', GOLD, '195 · 135 · 6', '23 · 49 · 100 · 5', '61,2 · 17,4 · 65,2', '#fff',
  'Couleur d’accent : phare, mention CONSULTING, filets, chiffres clés, pictogrammes. Jamais en texte courant.'),
 ('Blanc', WHITE, '255 · 255 · 255', '0 · 0 · 0 · 0 (papier)', '100 · 0 · 0', BLUE,
  'Couleur d’espace : fonds des documents, respiration autour du logo, texte sur fonds bleus.'),
]
def swatch(name, hexa, rgb, cmyk, lab, fg, use):
    border = f'border:.5pt solid {LINE};' if hexa == WHITE else ''
    return f'''<div style="display:grid;grid-template-columns:62mm 1fr;gap:0;margin-bottom:5mm;border-radius:1.6mm;overflow:hidden;{border}">
 <div style="background:{hexa};color:{fg};padding:6mm;min-height:52mm;display:flex;flex-direction:column;justify-content:space-between">
  <div class="serif" style="font-size:19pt;line-height:1.05">{name}</div><div style="font-size:15pt;font-weight:500;letter-spacing:.04em">{hexa}</div></div>
 <div style="padding:4mm 5mm;background:#F5F7FB">
  <table class="t" style="font-size:7.4pt"><tr><td style="width:24%"><b>HEX</b></td><td>{hexa} {V('mesuré')}</td></tr>
  <tr><td><b>RVB</b></td><td>{rgb} {V('mesuré')}</td></tr>
  <tr><td><b>CMJN</b></td><td>{cmyk} {PR('conversion')}</td></tr>
  <tr><td><b>L*a*b* D50</b></td><td>{lab}</td></tr>
  <tr><td><b>Pantone</b></td><td>Non déterminé {AV()}</td></tr></table>
  <p class="small" style="margin:2.4mm 0 0">{use}</p></div></div>'''
page(f'''
{chapter_head('03', 'La palette chromatique', 'Deux couleurs signent la marque, le blanc leur donne de l’espace. Les valeurs écran sont celles du fichier SVG ; les valeurs d’impression en découlent.')}
<div style="margin-top:3mm">{''.join(swatch(*c) for c in MAIN)}</div>
<p class="tiny">HEX et RVB : valeurs de remplissage du fichier SVG de référence. CMJN : {ICC}. Les valeurs CMJN sont indicatives : elles doivent être recalculées avec le profil de l’imprimeur (par exemple FOGRA39 ou FOGRA51 selon le papier) et confirmées sur bon à tirer. L*a*b* : calcul depuis sRGB, illuminant D50. Aucune référence Pantone n’a pu être vérifiée ; elle est à choisir sur nuancier physique avec l’imprimeur.</p>
''', chap=CH, toc=(1, ('03', 'La palette chromatique')))

def combo(bg, fg, label, ratio, verdict, ok=True, extra=''):
    mark = '<div class="ok">✓</div>' if ok else '<div class="x">✕</div>'
    b = f'border:.5pt solid {LINE};' if bg == WHITE else ''
    return f'''<div><div class="tile" style="background:{bg};height:24mm;{b}">{mark}<span class="serif" style="color:{fg};font-size:16pt">Risklogics</span></div>
 <div class="cap"><b>{label}</b> · {ratio}<br>{verdict}{extra}</div></div>'''
page(f'''
<div class="kicker">03 · La palette chromatique</div>
<h2>Proportions, associations et contrastes</h2>
<h3>Proportions d’usage {PR()}</h3>
<div style="display:flex;height:15mm;border-radius:1.4mm;overflow:hidden;border:.5pt solid {LINE}">
 <div style="flex:60;background:#fff;display:flex;align-items:center;padding-left:4mm;color:{BLUE};font-weight:600">Blanc · 60 %</div>
 <div style="flex:30;background:{BLUE};display:flex;align-items:center;padding-left:4mm;color:#fff;font-weight:600">Bleu · 30 %</div>
 <div style="flex:10;background:{GOLD};display:flex;align-items:center;justify-content:center;color:#fff;font-weight:600">Or · 10 %</div>
</div>
<p class="small" style="margin-top:2mm">Ces proportions décrivent l’équilibre visuel moyen d’un document, pas une règle page par page : une couverture peut être entièrement bleue. L’or reste rare pour garder sa valeur d’accent.</p>
<h3 style="margin-top:5mm">Associations de couleurs</h3>
<div class="g4" style="gap:4mm">
 {combo(WHITE, BLUE, 'Bleu sur blanc', '12,28 : 1', 'Tous usages, texte courant inclus.')}
 {combo(BLUE, WHITE, 'Blanc sur bleu', '12,28 : 1', 'Tous usages, texte courant inclus.')}
 {combo(BLUE, GOLD, 'Or sur bleu', '3,97 : 1', 'Titres, chiffres clés et graphismes uniquement.')}
 {combo(WHITE, GOLD, 'Or sur blanc', '3,09 : 1', 'Grands titres et filets uniquement.')}
 {combo(BLACK, GOLD, 'Or sur noir', '6,79 : 1', 'Tous usages ; réservé aux supports noirs.')}
 {combo(GOLD, WHITE, 'Blanc sur or', '3,09 : 1', 'À éviter pour du texte.', ok=False)}
 {combo(GOLD, BLUE, 'Bleu sur or', '3,97 : 1', 'Non prévu par l’identité.', ok=False)}
 {combo('#5B6B8C', GOLD, 'Or sur gris moyen', '1,73 : 1', 'Contraste insuffisant, interdit.', ok=False)}
</div>
<h3 style="margin-top:6mm">Lisibilité : seuils de contraste {V('Norme WCAG 2.1')}</h3>
<table class="t">
 <tr><th>Usage</th><th>Seuil minimal</th><th>Bleu / blanc</th><th>Or / blanc</th><th>Or / bleu</th></tr>
 <tr><td>Texte courant</td><td>4,5 : 1</td><td>Conforme</td><td>Non conforme</td><td>Non conforme</td></tr>
 <tr><td>Grand texte (18 pt, ou 14 pt gras)</td><td>3 : 1</td><td>Conforme</td><td>Conforme</td><td>Conforme</td></tr>
 <tr><td>Éléments graphiques et pictogrammes</td><td>3 : 1</td><td>Conforme</td><td>Conforme</td><td>Conforme</td></tr>
</table>
<div class="src">Ratios calculés avec la formule de luminance relative du W3C. Seuils : WCAG 2.1, critères 1.4.3 (Contraste minimum) et 1.4.11 (Contraste du contenu non textuel), w3.org/TR/WCAG21. Le ratio « or sur gris moyen » est donné pour un gris #5B6B8C pris en exemple.</div>
''', chap=CH, toc=(2, 'Proportions, associations et contrastes'))

SEC = [('Bleu nuit', '#011E5A', '1 · 30 · 90', '95 · 80 · 30 · 66', 'Fonds profonds, dégradés de couverture, bas de page.', '#fff'),
       ('Bleu voile', VOILE, '230 · 234 · 243', '8 · 5 · 2 · 0', 'Fonds d’encadrés, lignes alternées de tableaux.', BLUE),
       ('Or sable', SABLE, '246 · 237 · 218', '2 · 5 · 15 · 0', 'Encadrés de mise en avant, citations.', '#7A5404'),
       ('Anthracite', INK, '31 · 36 · 48', '82 · 73 · 60 · 81', 'Texte courant à l’écran. À l’impression, texte en noir 100 % K.', '#fff'),
       ('Gris ardoise', GREY, '107 · 114 · 128', '64 · 53 · 39 · 12', 'Textes secondaires, légendes, notes.', '#fff'),
       ('Gris filet', LINE, '227 · 230 · 236', '9 · 7 · 4 · 0', 'Filets, séparateurs, bordures.', BLUE)]
RISK = [('Faible', '#2E7D5B', '86 · 29 · 81 · 16', '5,00'), ('Modéré', GOLD, '23 · 49 · 100 · 5', '3,09'),
        ('Élevé', '#C8551E', '16 · 83 · 100 · 6', '4,40'), ('Critique', '#9B2226', '24 · 100 · 100 · 26', '7,92')]
page(f'''
<div class="kicker">03 · La palette chromatique</div>
<h2>Couleurs complémentaires {PR()}</h2>
<p class="small muted" style="max-width:160mm">Ces teintes accompagnent la palette officielle sans jamais la remplacer. Elles ne s’appliquent pas au logo. Elles servent aux fonds, aux textes et aux graphiques des documents.</p>
<div class="g3" style="margin-top:4mm;gap:4mm">
 {''.join(f'<div style="border-radius:1.4mm;overflow:hidden;border:.5pt solid {LINE}"><div style="background:{h};color:{fg};height:22mm;padding:3mm 4mm;display:flex;flex-direction:column;justify-content:space-between"><span class="serif" style="font-size:13pt">{n}</span><span style="font-weight:500">{h}</span></div><div style="padding:2.6mm 4mm" class="small">RVB {r}<br>CMJN {c}<div class="tiny" style="margin-top:1mm">{u}</div></div></div>' for n, h, r, c, u, fg in SEC)}
</div>
<h3 style="margin-top:7mm">Échelle des niveaux de risque {PR()}</h3>
<p class="small">Une échelle propre à l’activité de cartographie des risques, pensée pour rester cohérente avec la palette : le niveau « modéré » reprend l’or de la marque.</p>
<div class="g2" style="grid-template-columns:1fr 1fr;gap:8mm;align-items:start">
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2mm">
  {''.join(f'<div><div style="background:{h};height:18mm;border-radius:1mm;display:flex;align-items:flex-end;padding:2mm;color:#fff;font-weight:600;font-size:7.4pt">{n}</div><div class="tiny" style="margin-top:1mm">{h}<br>CMJN {c}<br>blanc : {r} : 1</div></div>' for n, h, c, r in RISK)}
 </div>
 <div>
  <svg viewBox="0 0 110 80" style="width:100%;display:block;font-family:Poppins">
   {''.join(f'<rect x="{12+j*19}" y="{4+(4-i)*14.5}" width="18" height="13.5" rx="1" fill="{["#2E7D5B",GOLD,"#C8551E","#9B2226"][min(3,(i+j)//2)]}" opacity="{.92}"/>' for i in range(5) for j in range(5))}
   <text x="6" y="44" font-size="4" fill="{GREY}" transform="rotate(-90 6 44)" text-anchor="middle">Probabilité</text>
   <text x="59" y="79" font-size="4" fill="{GREY}" text-anchor="middle">Impact</text>
  </svg>
  <div class="cap">Exemple d’application : matrice 5 × 5 sans données réelles.</div>
 </div>
</div>
<p class="tiny" style="margin-top:3mm">CMJN obtenus par la même conversion ICC que la palette principale. Pour du texte blanc posé sur ces couleurs, préférer les niveaux faible et critique (contraste supérieur à 4,5 : 1) ; sur « modéré » et « élevé », réserver le blanc aux libellés en gras de 14 pt et plus.</p>
''', chap=CH, toc=(2, 'Couleurs complémentaires et échelle de risque'))
