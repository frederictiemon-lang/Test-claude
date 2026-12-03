from base import *
from mock import *

CH = '08 · Applications institutionnelles'
NOTE = '<div class="mock-note">Maquette · contenu fictif de démonstration</div>'

# ------------------------------------------------------------------ cartes de visite
page(f'''
{chapter_head('08', 'Applications institutionnelles', 'Les supports du quotidien, ceux que les clients tiennent en main. Coordonnées reprises du site officiel ; noms et fonctions laissés en champs à compléter.')}
<div class="desk" style="height:138mm;margin-top:2mm">
 <div style="position:absolute;left:10mm;top:14mm;transform:rotate(-4deg)">{sheet(85, 55, card_recto(), 1.3, extra='border-radius:.8mm')}</div>
 <div style="position:absolute;right:9mm;top:44mm;transform:rotate(3deg)">{sheet(85, 55, card_verso(), 1.3, extra='border-radius:.8mm')}</div>
 {NOTE}
</div>
<div class="g3" style="margin-top:6mm;gap:5mm">
 <div class="card"><h3>Format et papier {PR()}</h3><p class="small" style="margin:0">85 × 55 mm, recto verso. Papier de création blanc mat 350 g/m² ou plus. Option : dorure à chaud du phare au recto, sous réserve d’essai.</p></div>
 <div class="card"><h3>Recto</h3><p class="small" style="margin:0">Fond bleu institutionnel, motif réseau à 22 % d’opacité, logo pour fond foncé centré, 58 mm de large.</p></div>
 <div class="card"><h3>Verso</h3><p class="small" style="margin:0">Logo principal 50 mm, nom en EB Garamond 12 pt, fonction en Poppins capitales or, coordonnées en Poppins 5,4 pt, filigrane du phare à 18 %.</p></div>
</div>
''', chap=CH, toc=(1, ('08', 'Applications institutionnelles')))

# ------------------------------------------------------------------ papier en-tête
page(f'''
<div class="kicker">08 · Applications institutionnelles</div>
<h2>Papier en-tête</h2>
<div style="display:grid;grid-template-columns:auto 1fr;gap:9mm;margin-top:4mm;align-items:start">
 <div style="position:relative">{sheet(210, 297, letterhead(), .5)}</div>
 <div>
  <h3>Gabarit A4 {PR()}</h3>
  <table class="t">
   <tr><td style="width:44%"><b>Logo</b></td><td>56 mm de large, à 20 mm du bord gauche et 16 mm du haut</td></tr>
   <tr><td><b>Coordonnées</b></td><td>Poppins 6,6 pt gris ardoise, alignées à droite</td></tr>
   <tr><td><b>Filet de titre</b></td><td>Or, 1 pt × 14 mm, à 40 mm du haut</td></tr>
   <tr><td><b>Zone de texte</b></td><td>Marges de 25 mm à gauche et 20 mm à droite</td></tr>
   <tr><td><b>Corps</b></td><td>Poppins Light 9,5 pt, interligne 1,5</td></tr>
   <tr><td><b>Pied de page</b></td><td>Mentions légales 5,8 pt, bande bleue 2,4 mm et liseré or</td></tr>
  </table>
  <h3>Mentions à compléter {AV()}</h3>
  <p class="small">Le site ne publie ni forme juridique, ni capital, ni numéros RCCM et NCC. Ces champs sont laissés entre crochets et doivent être renseignés avant impression.</p>
  <h3>Coordonnées utilisées {V()}</h3>
  <p class="small" style="margin-bottom:1mm">{ADR}<br>{TEL}<br>{MAIL} · {WEB}</p>
  <p class="tiny">Le site affiche trois adresses électroniques différentes (Contact@risklogics.com, contact@risklogicsconsult.com et contact@rislogicsconsult.com). La maquette retient celle du domaine du site, {AV('à confirmer')}.</p>
  <h3>Pages suivantes</h3>
  <p class="small" style="margin:0">Pour un courrier de plusieurs pages, la deuxième page ne garde que le symbole en haut à gauche (12 mm) et la numérotation en pied de page.</p>
 </div>
</div>
''', chap=CH, toc=(2, 'Cartes de visite et papier en-tête'))

# ------------------------------------------------------------------ enveloppes et documents administratifs
dl = (f'<div style="position:absolute;left:12mm;top:10mm;width:46mm">{img("01_logo_principal", "width:100%;display:block")}</div>'
      f'<div style="position:absolute;left:12mm;top:24mm;font-size:6pt;color:{GREY};line-height:1.5">{ADR.replace(" · ", "<br>", 1)}</div>'
      f'<div style="position:absolute;left:110mm;top:50mm;width:90mm;height:45mm;border:.5pt solid #C9CED8;border-radius:1mm;background:rgba(230,234,243,.45)"></div>'
      f'<div style="position:absolute;left:0;right:0;bottom:0;height:2mm;background:{BLUE}"></div>')
c4 = (f'<div style="position:absolute;inset:0;background:{BLUE}"></div>'
      f'<div style="position:absolute;inset:0">{svg_wrap(229, 324, beam(229, 324, -10, 110, color=GOLD, op=.35, sw=.4, angles=(-17, -8.5, 8.5, 17), length=420))}</div>'
      f'<div style="position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:120mm">{img("07b_logo_couleur-fond-fonce", "width:100%")}</div>'
      f'<div style="position:absolute;left:0;right:0;bottom:22mm;text-align:center;color:rgba(255,255,255,.75);font-size:8pt;letter-spacing:.2em">{WEB.upper()}</div>')
facture = (doc_header('Facture', 'N° [0000] · [date]')
   + f'''<div style="position:absolute;left:18mm;top:44mm;font-size:7.6pt;line-height:1.5;color:{INK}"><b>Émetteur</b><br>Risklogics Consulting<br>{ADR.split(" · ")[0]}<br>{MAIL}</div>
<div style="position:absolute;left:115mm;top:44mm;width:77mm;background:{VOILE};padding:4mm;font-size:7.6pt;line-height:1.5"><b>Client</b><br>[Raison sociale]<br>[Adresse]<br>[Référence client]</div>
<table style="position:absolute;left:18mm;right:18mm;top:84mm;width:174mm;border-collapse:collapse;font-size:7.4pt">
<tr style="background:{BLUE};color:#fff"><td style="padding:2mm 2.4mm">Désignation</td><td style="padding:2mm">Qté</td><td style="padding:2mm">Prix unitaire</td><td style="padding:2mm;text-align:right">Montant</td></tr>
{''.join(f'<tr><td style="padding:2.6mm 2.4mm;border-bottom:.5pt solid {LINE}">[{t}]</td><td style="border-bottom:.5pt solid {LINE}">[ ]</td><td style="border-bottom:.5pt solid {LINE}">[ ]</td><td style="border-bottom:.5pt solid {LINE};text-align:right">[ ]</td></tr>' for t in ["Prestation de conseil", "Mission d’audit", "Formation", "Frais"])}
</table>
<div style="position:absolute;right:18mm;top:132mm;width:70mm;font-size:7.6pt">
 <div style="display:flex;justify-content:space-between;padding:1.6mm 0;border-bottom:.5pt solid {LINE}"><span>Total HT</span><span>[ ]</span></div>
 <div style="display:flex;justify-content:space-between;padding:1.6mm 0;border-bottom:.5pt solid {LINE}"><span>Taxes</span><span>[ ]</span></div>
 <div style="display:flex;justify-content:space-between;padding:2.4mm 2mm;background:{BLUE};color:#fff;font-weight:600;margin-top:1.6mm"><span>Total TTC</span><span>[ ]</span></div></div>
<div style="position:absolute;left:18mm;top:170mm;width:90mm;font-size:6.6pt;color:{GREY};line-height:1.5"><b style="color:{BLUE}">Conditions de règlement</b><br>[Délai, moyen de paiement, coordonnées bancaires]</div>
''' + doc_footer())
cr = (doc_header('Compte rendu', 'Réunion du [date] · [projet]')
   + f'''<div style="position:absolute;left:18mm;right:18mm;top:44mm;display:grid;grid-template-columns:1fr 1fr 1fr;gap:3mm;font-size:7pt">
{''.join(f'<div style="background:{VOILE};padding:3mm"><div style="font-size:5.6pt;letter-spacing:.16em;text-transform:uppercase;color:{GOLD};font-weight:600">{a}</div>[{b}]</div>' for a, b in [("Participants", "noms"), ("Lieu", "lieu"), ("Rédacteur", "nom")])}</div>
<div style="position:absolute;left:18mm;right:18mm;top:68mm;font-size:7.6pt;line-height:1.55;color:{INK}">
{''.join(f'<div class="serif" style="font-size:12.5pt;color:{BLUE};margin:4mm 0 1.6mm">{i}. {t}</div><div>[Synthèse des échanges sur ce point.]</div>' for i, t in enumerate(["Points examinés", "Décisions prises", "Risques et points d’attention"], 1))}
<div class="serif" style="font-size:12.5pt;color:{BLUE};margin:5mm 0 2mm">4. Plan d’actions</div>
<table style="width:100%;border-collapse:collapse;font-size:7pt"><tr style="background:{BLUE};color:#fff"><td style="padding:1.6mm 2mm">Action</td><td>Responsable</td><td>Échéance</td></tr>
{''.join(f'<tr><td style="padding:2mm;border-bottom:.5pt solid {LINE}">[action]</td><td style="border-bottom:.5pt solid {LINE}">[nom]</td><td style="border-bottom:.5pt solid {LINE}">[date]</td></tr>' for _ in range(3))}</table></div>
''' + doc_footer())
page(f'''
<div class="kicker">08 · Applications institutionnelles</div>
<h2>Enveloppes et documents administratifs</h2>
<div class="desk" style="height:86mm;margin-top:3mm">
 <div style="position:absolute;left:9mm;top:12mm;transform:rotate(-2deg)">{sheet(220, 110, dl, .48)}</div>
 <div style="position:absolute;left:12mm;top:52mm;transform:rotate(1.5deg)">{sheet(220, 110, dl, .48)}</div>
 <div style="position:absolute;right:12mm;top:6mm;transform:rotate(3deg)">{sheet(229, 324, c4, .23)}</div>
 {NOTE}
</div>
<div class="cap"><b>Enveloppe DL</b> 220 × 110 mm, à fenêtre, logo 46 mm et adresse d’expédition. <b>Pochette C4</b> 229 × 324 mm pour les rapports, fond bleu et faisceau.</div>
<div style="display:grid;grid-template-columns:auto auto 1fr;gap:6mm;margin-top:6mm;align-items:start">
 {sheet(210, 297, facture, .29)}
 {sheet(210, 297, cr, .29)}
 <div><h3>Documents administratifs {PR()}</h3>
  <ul class="l small"><li>En-tête commun : logo 48 mm, titre du document en EB Garamond, référence et date à droite.</li>
  <li>Double filet bleu et or sous l’en-tête.</li><li>Tableaux à en-tête bleu, lignes séparées par des filets gris.</li>
  <li>Encadrés d’information sur fond bleu voile.</li><li>Pied de page avec mentions légales sur tous les documents.</li></ul>
  <p class="tiny">Même structure pour les devis, bons de commande, ordres de mission, attestations et procès-verbaux.</p></div>
</div>
''', chap=CH, toc=(2, 'Enveloppes et documents administratifs'))

# ------------------------------------------------------------------ rapports
cover = (f'<div style="position:absolute;inset:0;background:{BLUE}"></div>'
         f'<div style="position:absolute;inset:0">{svg_wrap(210, 297, network(210, 297, n=40, seed=31, color=GOLD, op=.2, r=.6, sw=.22) + beam(210, 297, -10, 80, color=GOLD, op=.35, sw=.35, angles=(-17, -8.5, 8.5, 17), length=300))}</div>'
         f'<div style="position:absolute;left:20mm;top:20mm;width:70mm">{img("07b_logo_couleur-fond-fonce", "width:100%")}</div>'
         f'<div style="position:absolute;left:20mm;right:20mm;top:150mm;color:#fff">'
         f'<div style="font-size:8pt;letter-spacing:.28em;text-transform:uppercase;color:{GOLD};font-weight:600">Rapport de mission</div>'
         f'<div style="width:16mm;height:1.2pt;background:{GOLD};margin:6mm 0"></div>'
         f'<div class="serif" style="font-size:34pt;line-height:1.05">Cartographie des risques opérationnels</div>'
         f'<div class="serif" style="font-size:15pt;font-style:italic;color:rgba(255,255,255,.8);margin-top:5mm">[Nom du client] · [Période]</div></div>'
         f'<div style="position:absolute;left:20mm;right:20mm;bottom:16mm;display:flex;justify-content:space-between;color:rgba(255,255,255,.7);font-size:7.5pt"><span>Version [x] · [date]</span><span>Confidentiel</span></div>')
inside = (f'<div style="position:absolute;left:20mm;right:20mm;top:12mm;display:flex;justify-content:space-between;font-size:6pt;letter-spacing:.2em;text-transform:uppercase;color:{GREY}"><span style="color:{BLUE};font-weight:600">Risklogics Consulting</span><span>Cartographie des risques</span></div>'
          f'<div style="position:absolute;left:20mm;right:20mm;top:26mm">'
          f'<div class="serif" style="font-size:44pt;color:{GOLD};line-height:.9">02</div>'
          f'<div class="serif" style="font-size:22pt;color:{BLUE};margin-top:2mm">Évaluation des risques</div>'
          f'<div style="width:14mm;height:1pt;background:{GOLD};margin:4mm 0 5mm"></div>'
          f'<div style="font-size:8.6pt;line-height:1.55;color:{INK};font-weight:300;columns:2;column-gap:7mm">[Texte d’analyse. Chaque risque est évalué selon sa probabilité et son impact, sur une échelle de 1 à 5. Le texte courant est composé en Poppins Light 9 pt, sur deux colonnes, avec des intertitres en EB Garamond.] [Suite du texte d’analyse, conclusions intermédiaires et renvois aux annexes.]</div></div>'
          f'<div style="position:absolute;left:20mm;top:118mm;width:86mm">'
          f'<svg viewBox="0 0 110 86" style="width:100%">{"".join(f"<rect x='{14+j*19}' y='{2+(4-i)*16}' width='18' height='15' rx='1' fill='{c}'/>" for i in range(5) for j in range(5) for c in [["#2E7D5B", GOLD, "#C8551E", "#9B2226"][min(3, (i+j)//2)]])}'
          f'<text x="5" y="42" font-size="4.5" fill="{GREY}" transform="rotate(-90 5 42)" text-anchor="middle" font-family="Poppins">Probabilité</text><text x="62" y="85" font-size="4.5" fill="{GREY}" text-anchor="middle" font-family="Poppins">Impact</text></svg>'
          f'<div style="font-size:6.4pt;color:{GREY}">Figure 2.1 · Matrice des risques [données du client]</div></div>'
          f'<div style="position:absolute;left:114mm;right:20mm;top:120mm;background:{SABLE};padding:5mm;border-left:1.4pt solid {GOLD}">'
          f'<div style="font-size:6pt;letter-spacing:.2em;text-transform:uppercase;color:{GOLD};font-weight:600">À retenir</div>'
          f'<div class="serif" style="font-size:13pt;color:{BLUE};line-height:1.25;margin-top:2mm">[Message clé de la section, en une ou deux phrases.]</div></div>'
          f'<table style="position:absolute;left:20mm;right:20mm;top:210mm;width:170mm;border-collapse:collapse;font-size:7.2pt">'
          f'<tr style="background:{BLUE};color:#fff"><td style="padding:2mm">Risque</td><td>Processus</td><td>Niveau</td><td>Mesure de maîtrise</td></tr>'
          + ''.join(f'<tr><td style="padding:2mm;border-bottom:.5pt solid {LINE}">[Risque {k}]</td><td style="border-bottom:.5pt solid {LINE}">[processus]</td><td style="border-bottom:.5pt solid {LINE}"><span style="display:inline-block;width:2.4mm;height:2.4mm;border-radius:50%;background:{c};vertical-align:middle;margin-right:1.4mm"></span>{n}</td><td style="border-bottom:.5pt solid {LINE}">[mesure]</td></tr>' for k, (n, c) in enumerate([("Critique", "#9B2226"), ("Élevé", "#C8551E"), ("Modéré", GOLD), ("Faible", "#2E7D5B")], 1))
          + '</table>'
          f'<div style="position:absolute;left:20mm;right:20mm;bottom:12mm;display:flex;justify-content:space-between;font-size:6.4pt;color:{GREY};border-top:.5pt solid {LINE};padding-top:2mm"><span>Confidentiel · [Nom du client]</span><span style="color:{BLUE};font-weight:600">14</span></div>')
def mini_cover(kind, title, sub):
    if kind == 'navy':
        bg = f'<div style="position:absolute;inset:0;background:{NAVY}"></div><div style="position:absolute;inset:0">{svg_wrap(210, 297, network(210, 297, n=30, seed=41, color=GOLD, op=.3, r=.8, sw=.3))}</div>'; fg = '#fff'; lg = '07b_logo_couleur-fond-fonce'
    elif kind == 'white':
        bg = f'<div style="position:absolute;left:0;right:0;top:0;height:120mm;background:{BLUE}"></div><div style="position:absolute;inset:0">{svg_wrap(210, 297, dotgrid(210, 297, step=6, color=BLUE, op=.12, r=.5))}</div>'; fg = BLUE; lg = '07b_logo_couleur-fond-fonce'
    elif kind == 'voile':
        bg = f'<div style="position:absolute;inset:0;background:{VOILE}"></div><div style="position:absolute;inset:0">{svg_wrap(210, 297, waves(210, 297, n=8, color=BLUE, op=.35, sw=.5, amp=8, y0=210, gap=6))}</div>'; fg = BLUE; lg = '01_logo_principal'
    else:
        bg = f'<div style="position:absolute;inset:0;background:{BLUE}"></div><div style="position:absolute;inset:0">{svg_wrap(210, 297, beam(210, 297, -10, 150, color=GOLD, op=.5, sw=.5, angles=(-17, -8.5, 8.5, 17), length=320))}</div>'; fg = '#fff'; lg = '07b_logo_couleur-fond-fonce'
    top = '150mm' if kind == 'white' else '160mm'
    inner = (bg + f'<div style="position:absolute;left:20mm;top:20mm;width:70mm">{img(lg, "width:100%")}</div>'
             f'<div style="position:absolute;left:20mm;right:20mm;top:{top};color:{fg}"><div style="font-size:9pt;letter-spacing:.28em;text-transform:uppercase;color:{GOLD};font-weight:600">{sub}</div>'
             f'<div style="width:16mm;height:1.4pt;background:{GOLD};margin:6mm 0"></div><div class="serif" style="font-size:30pt;line-height:1.05">{title}</div></div>')
    return f'<div>{sheet(210, 297, inner, .17)}</div>'
RANGE = ''.join(mini_cover(k, t, s_) for k, t, s_ in [('navy', 'Audit de sécurité des SI', 'Rapport d’audit'), ('white', 'Synthèse des travaux', 'Note de synthèse'), ('voile', 'Proposition d’accompagnement', 'Proposition commerciale'), ('beam', 'Gestion des risques', 'Support de formation')])
page(f'''
<div class="kicker">08 · Applications institutionnelles</div>
<h2>Rapports professionnels</h2>
<div style="display:flex;gap:6mm;margin-top:3mm;justify-content:center">
 {sheet(210, 297, cover, .39)}
 {sheet(210, 297, inside, .39)}
</div>
<div class="cap" style="text-align:center">Couverture et page intérieure d’un rapport A4. Titre et contenus fictifs, donnés à titre d’exemple.</div>
<h3 style="margin-top:5mm">Une gamme de couvertures {PR()}</h3>
<div style="display:flex;gap:6mm;justify-content:space-between">{RANGE}</div>
<div class="g3" style="margin-top:5mm;gap:5mm">
 <div class="card"><h3>Couverture {PR()}</h3><p class="small" style="margin:0">Fond bleu, motifs réseau et faisceau, logo pour fond foncé de 70 mm. Type de document en surtitre or, titre en EB Garamond 34 pt, client et période en italique.</p></div>
 <div class="card"><h3>Pages intérieures</h3><p class="small" style="margin:0">Folio courant en haut, numéro de chapitre en or, texte sur deux colonnes, encadré « À retenir » sur fond or sable, tableaux avec l’échelle des niveaux de risque.</p></div>
 <div class="card"><h3>Confidentialité</h3><p class="small" style="margin:0">Mention « Confidentiel » et nom du client sur chaque page. Les données de matrice ne sont jamais inventées : elles proviennent de la mission.</p></div>
</div>
''', chap=CH, toc=(2, 'Rapports et couvertures de rapports'))

# ------------------------------------------------------------------ document commercial
POLES = [('Management des risques', 'Cartographie des risques', 'Cartographie des processus et des risques, évaluation, dispositif de maîtrise, matrice des incidents, plan de continuité d’activités.'),
         ('Pilotage de la performance', 'Pilotage de la performance', 'BPM, entreprise et organisation, gouvernements, gestion de la décision.'),
         ('Data science', 'Analyse de données', 'Analyse de données, modélisations statistiques et actuarielles, moteur d’apprentissage et d’optimisation.'),
         ('Audit et sécurité SI', 'Cybersécurité', 'Intégration, accompagnement et conseil en cybersécurité, formation.')]
fiche = (f'<div style="position:absolute;left:0;right:0;top:0;height:92mm;background:{BLUE}"></div>'
         f'<div style="position:absolute;left:0;right:0;top:0;height:92mm">{svg_wrap(210, 92, beam(210, 92, -10, 40, color=GOLD, op=.4, sw=.35, angles=(-17, -8.5, 8.5, 17), length=260))}</div>'
         f'<div style="position:absolute;left:18mm;top:14mm;width:60mm">{img("07b_logo_couleur-fond-fonce", "width:100%")}</div>'
         f'<div style="position:absolute;left:18mm;right:18mm;top:44mm;color:#fff"><div style="font-size:7pt;letter-spacing:.28em;text-transform:uppercase;color:{GOLD};font-weight:600">Nos expertises</div>'
         f'<div class="serif" style="font-size:27pt;line-height:1.08;margin-top:3mm">Une RiskTech spécialiste du pilotage de votre performance</div></div>'
         f'<div style="position:absolute;left:18mm;right:18mm;top:102mm;display:grid;grid-template-columns:1fr 1fr;gap:6mm">'
         + ''.join(f'<div style="border-top:1.2pt solid {GOLD};padding-top:3mm">{icon(ic, "9mm", BLUE)}<div class="serif" style="font-size:13.5pt;color:{BLUE};margin:2mm 0 1mm">{t}</div><div style="font-size:7.6pt;line-height:1.5;color:{INK};font-weight:300">{d}</div></div>' for t, ic, d in POLES)
         + '</div>'
         f'<div style="position:absolute;left:18mm;right:18mm;top:208mm;background:{VOILE};padding:5mm 6mm;display:grid;grid-template-columns:1fr 1fr;gap:6mm;font-size:7.4pt;line-height:1.5">'
         f'<div><div style="font-size:6pt;letter-spacing:.2em;text-transform:uppercase;color:{GOLD};font-weight:600">Secteurs</div>Finance · Santé · Assurance et réassurance · Mutualité · Formations · Industries</div>'
         f'<div><div style="font-size:6pt;letter-spacing:.2em;text-transform:uppercase;color:{GOLD};font-weight:600">Valeurs</div>Respect · Collaboration · Excellence · Sécurité · Orientation client</div></div>'
         f'<div style="position:absolute;left:18mm;right:18mm;bottom:14mm;display:flex;justify-content:space-between;align-items:flex-end;font-size:7pt;color:{INK}">'
         f'<div><div class="serif" style="font-size:13pt;color:{BLUE}">Parlons de vos enjeux</div>{TEL}<br>{MAIL} · {WEB}</div>{img("08_symbole_phare", "height:20mm")}</div>')
TRI = (f'<div style="position:absolute;left:0;top:0;width:99mm;height:210mm;background:{VOILE}"></div>'
       f'<div style="position:absolute;left:12mm;top:20mm;width:75mm;color:{BLUE}"><div class="serif" style="font-size:18pt">Nos secteurs</div><div style="width:12mm;height:1pt;background:{GOLD};margin:4mm 0"></div>'
       f'<div style="font-size:9pt;line-height:1.9;color:{INK}">Finance<br>Santé<br>Assurance et réassurance<br>Mutualité<br>Formations<br>Industries</div></div>'
       f'<div style="position:absolute;left:99mm;top:0;width:99mm;height:210mm;background:#fff;border-left:.3mm solid {LINE};border-right:.3mm solid {LINE}"></div>'
       f'<div style="position:absolute;left:114mm;top:70mm;width:70mm;text-align:center">{img("08_symbole_phare", "height:36mm")}<div class="serif" style="font-size:14pt;color:{BLUE};margin-top:5mm">Parlons de vos enjeux</div>'
       f'<div style="font-size:7.5pt;color:{INK};margin-top:3mm;line-height:1.6">{TEL}<br>{MAIL}<br>{WEB}</div></div>'
       f'<div style="position:absolute;left:198mm;top:0;width:99mm;height:210mm;background:{BLUE}"></div>'
       f'<div style="position:absolute;left:198mm;top:0;width:99mm;height:210mm">{svg_wrap(99, 210, beam(99, 210, -5, 70, color=GOLD, op=.45, sw=.4, angles=(-17, -8.5, 8.5, 17), length=200))}</div>'
       f'<div style="position:absolute;left:210mm;top:22mm;width:75mm">{img("07b_logo_couleur-fond-fonce", "width:100%")}</div>'
       f'<div style="position:absolute;left:210mm;top:130mm;width:75mm;color:#fff"><div class="serif" style="font-size:20pt;line-height:1.1">Le management de risque à votre service</div></div>')
page(f'''
<div class="kicker">08 · Applications institutionnelles</div>
<h2>Documents commerciaux</h2>
<div style="display:grid;grid-template-columns:auto minmax(0,1fr);gap:7mm;margin-top:4mm;align-items:start">
 {sheet(210, 297, fiche, .46)}
 <div>
  <h3>Fiche de présentation A4 {PR()}</h3>
  <p class="small">Un recto pour présenter l’offre lors d’un premier rendez-vous ou en pièce jointe d’une proposition. Tout le contenu de cette maquette provient du site officiel : signature, quatre domaines de services, secteurs et valeurs.</p>
  <h3>Structure</h3>
  <ul class="l small"><li>Bandeau bleu avec faisceau : logo, surtitre, accroche en EB Garamond.</li>
   <li>Grille de quatre expertises, chacune avec son pictogramme et un filet or.</li>
   <li>Encadré bleu voile pour les secteurs et les valeurs.</li>
   <li>Appel à l’action et coordonnées en pied de page, symbole du phare à droite.</li></ul>
  <h3>Autres documents commerciaux</h3>
  <ul class="l small"><li><b>Proposition commerciale</b> : couverture et pages intérieures du gabarit rapport.</li>
   <li><b>Plaquette trois volets</b> : mêmes blocs, une expertise par volet.</li>
   <li><b>Références clients</b> : à publier seulement avec l’accord écrit des clients concernés.</li></ul>
  <div style="margin:4mm 0 2mm">{sheet(297, 210, TRI, .232)}</div>
  <div class="cap" style="margin-bottom:3mm">Plaquette trois volets, face extérieure : dos, rabat et couverture.</div>
  <p class="tiny">Le site affiche des compteurs en anglais (« 467 + Completed Cases », « 389 + Happy Customers », « 52 + Expert Consultant ») ; plusieurs images du site sont chargées depuis le site de démonstration d’un thème WordPress (keenitsolutions.com). Ces chiffres ne sont pas repris ici : {AV('à vérifier avant tout usage')}.</p>
 </div>
</div>
''', chap=CH, toc=(2, 'Documents commerciaux'))
