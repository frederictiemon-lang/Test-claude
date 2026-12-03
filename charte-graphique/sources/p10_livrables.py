from base import *
from mock import ADR, TEL, TEL_FIXE, MAIL, WEB
import glob

CH = '10 · Livrables et annexes'
LOGOS = os.path.join(HERE, '..', 'logos')
n_svg = len(glob.glob(os.path.join(LOGOS, 'svg', '*.svg')))
n_png = len(glob.glob(os.path.join(LOGOS, 'png', '*.png')))
n_pdf_rvb = len(glob.glob(os.path.join(LOGOS, 'pdf', '*_RVB.pdf')))
n_pdf_cmjn = len(glob.glob(os.path.join(LOGOS, 'pdf', '*_CMJN.pdf')))
ROWS = [
 ('Logo de référence', 'logo/Risklogics_Consulting_logo.svg et .ai', 'Fichier SVG vectorisé transmis en début de mission, et sa version .ai (PDF vectoriel).'),
 ('Déclinaisons SVG', f'logos/svg/ ({n_svg} fichiers)', 'Versions 01 à 10 du chapitre 05, symboles et avatars. Fichiers maîtres pour le web et la retouche.'),
 ('PNG transparents', f'logos/png/ ({n_png} fichiers)', 'Logos en 800 et 4000 px de large, symboles en 512 et 2048 px, avatars en 1024 px.'),
 ('PDF pour l’impression', f'logos/pdf/ ({n_pdf_cmjn} CMJN, {n_pdf_rvb} RVB)', 'PDF CMJN aux valeurs de la charte pour les versions 01, 04, 05 et 06 ; PDF RVB vectoriels pour toutes les versions.'),
 ('Modèle PowerPoint', 'modeles/Risklogics_modele_presentation.pptx', 'Couverture, sommaire, intercalaire, contenu, chiffres clés et conclusion, au format 16:9.'),
 ('Modèle Word', 'modeles/Risklogics_modele_document.dotx et .docx', 'Page de garde et page intérieure vierge ; styles de titres, listes, encadré et tableau ; polices intégrées au fichier.'),
 ('Signature électronique', 'modeles/signature_email.html', 'Modèle HTML à copier dans la messagerie, avec champs à compléter.'),
 ('Polices', 'sources/fonts/', 'EB Garamond et Poppins (WOFF2) avec leurs licences SIL Open Font License 1.1.'),
 ('Sources de la charte', 'sources/', 'Code de mise en page de ce PDF, tracés du logo (logo_paths.json), scripts de génération des déclinaisons.'),
]
page(f'''
{chapter_head('10', 'Livrables et annexes', 'Les fichiers livrés avec cette charte, leurs usages, et les décisions qui restent à prendre pour la rendre définitive.')}
<h3>Fichiers livrés {V('Inventaire du dossier')}</h3>
<table class="t">
 <tr><th style="width:22%">Élément</th><th style="width:34%">Emplacement</th><th>Contenu et usage</th></tr>
 {''.join(f'<tr><td><b>{a}</b></td><td style="font-size:6.8pt">{b}</td><td>{c}</td></tr>' for a, b, c in ROWS)}
</table>
<p class="tiny" style="margin-top:1.6mm">Emplacements donnés depuis la racine du dossier « charte-graphique », sauf le logo de référence (dossier « logo » à la racine du dépôt).</p>
<div class="g2" style="margin-top:5mm;gap:6mm">
 <div class="card"><h3>Référentiel des couleurs</h3>
  <table class="t"><tr><th>Couleur</th><th>HEX</th><th>RVB</th><th>CMJN</th></tr>
   <tr><td><span style="display:inline-block;width:3mm;height:3mm;background:{BLUE};vertical-align:middle;margin-right:1.6mm"></span>Bleu</td><td>#012D84</td><td>1 · 45 · 132</td><td>100 · 90 · 18 · 24</td></tr>
   <tr><td><span style="display:inline-block;width:3mm;height:3mm;background:{GOLD};vertical-align:middle;margin-right:1.6mm"></span>Doré</td><td>#C38706</td><td>195 · 135 · 6</td><td>23 · 49 · 100 · 5</td></tr>
   <tr><td><span style="display:inline-block;width:3mm;height:3mm;background:#fff;border:.5pt solid {LINE};vertical-align:middle;margin-right:1.6mm"></span>Blanc</td><td>#FFFFFF</td><td>255 · 255 · 255</td><td>0 · 0 · 0 · 0</td></tr></table>
  <p class="tiny" style="margin-top:1.6mm">CMJN indicatifs, à confirmer sur bon à tirer (voir chapitre 03).</p></div>
 <div class="card"><h3>Référentiel typographique</h3>
  <table class="t"><tr><th>Rôle</th><th>Police</th><th>Repli bureautique</th></tr>
   <tr><td>Titres</td><td class="serif" style="font-size:9pt">EB Garamond</td><td>Georgia</td></tr>
   <tr><td>Textes</td><td>Poppins</td><td>Arial</td></tr>
   <tr><td>Logo</td><td colspan="2">Lettrage non retapable, fichiers fournis uniquement</td></tr></table></div>
</div>
''', chap=CH, toc=(1, ('10', 'Livrables et annexes')))

TODO = [
 ('Logo officiel', 'Adopter le fichier SVG comme seule référence et remplacer la version affichée sur le site (couleurs et lettrage différents).'),
 ('Police du logo', 'Identifier la police d’origine auprès du concepteur du logo, ou acter qu’elle reste inconnue.'),
 ('Couleurs d’impression', 'Faire valider les valeurs CMJN par l’imprimeur et choisir les références Pantone sur nuancier.'),
 ('Version verticale', 'Accepter ou écarter la proposition du chapitre 05, compte tenu de la réserve sur l’espacement du I.'),
 ('Signature de marque', 'Choisir une signature officielle parmi les formulations du site.'),
 ('Coordonnées', 'Unifier l’adresse électronique (trois variantes sur le site) et les horaires (08:00-18:00 et 8H-17H).'),
 ('Mentions légales', 'Fournir forme juridique, capital, numéros RCCM et NCC pour les papiers et factures.'),
 ('Contenus du site', 'Vérifier les compteurs en anglais (467, 389, 52) et les images chargées depuis le site de démonstration du thème.'),
 ('Corrections de texte', 'Vision : « liés à leur activités » devient « liés à leurs activités » ; « Maitrisons » devient « Maîtrisons ».'),
 ('Propositions de la charte', 'Valider typographies, couleurs complémentaires, échelle de risque, motifs, pictogrammes et gabarits.'),
 ('Gouvernance', 'Désigner un responsable de la charte, qui valide les nouveaux supports et tient les fichiers à jour.'),
]
page(f'''
<div class="kicker">10 · Livrables et annexes</div>
<h2>Recommandations et points à valider</h2>
<div class="g2" style="gap:6mm;margin-top:3mm">
 <div class="card"><h3>Pour l’impression {PR()}</h3><ul class="l small" style="margin:0">
  <li>Utiliser les PDF CMJN du dossier logos/pdf.</li><li>Exiger un bon à tirer pour chaque papier et chaque procédé.</li>
  <li>Respecter 50 mm de large au minimum pour le logo complet.</li><li>Texte courant en noir 100 % K ou en bleu, jamais en or.</li>
  <li>Transmettre des PDF avec polices incorporées, traits de coupe et fonds perdus.</li></ul></div>
 <div class="card"><h3>Pour le numérique {PR()}</h3><ul class="l small" style="margin:0">
  <li>Utiliser le SVG sur le web, le PNG 800 px dans les outils bureautiques.</li><li>Logo complet à 300 px de large au minimum ; symbole en dessous.</li>
  <li>Avatar des réseaux sociaux : fichier 08e, identique sur toutes les plateformes.</li><li>Charger EB Garamond et Poppins depuis Google Fonts ou en local.</li>
  <li>Vérifier les contrastes (seuils WCAG 2.1) avant toute mise en ligne.</li></ul></div>
</div>
<h3 style="margin-top:6mm">Décisions attendues de la direction {AV()}</h3>
<table class="t">
 <tr><th style="width:6%">N°</th><th style="width:22%">Sujet</th><th>Décision ou information attendue</th><th style="width:12%">Statut</th></tr>
 {''.join(f'<tr><td><b>{i:02d}</b></td><td><b>{a}</b></td><td>{b}</td><td><span style="display:inline-block;width:3mm;height:3mm;border:.8pt solid {GOLD};vertical-align:middle;margin-right:1.4mm"></span>À traiter</td></tr>' for i, (a, b) in enumerate(TODO, 1))}
</table>
<div class="card gold" style="margin-top:5mm"><h3>Faire vivre la charte</h3><p class="small" style="margin:0">Chaque mise à jour porte un numéro de version et une date. Les fichiers du dossier « logos » sont les seuls à diffuser : toute autre version (capture d’écran, image extraite d’un document, ancienne version du site) doit être retirée des usages.</p></div>
''', chap=CH, toc=(2, 'Recommandations et points à valider'))

page(f'''
<div style="position:absolute;inset:0">{svg_wrap(210, 297, network(210, 297, n=40, seed=19, color=GOLD, op=.16, r=.7, sw=.25) + waves(210, 297, n=5, color=GOLD, op=.35, sw=.35, amp=4, y0=250, gap=4.2))}</div>
<div style="position:absolute;left:0;right:0;top:78mm;text-align:center">{img('08_symbole_phare', 'height:46mm')}</div>
<div style="position:absolute;left:0;right:0;top:136mm;text-align:center;color:#fff">
 <div style="width:96mm;margin:0 auto">{img('07b_logo_couleur-fond-fonce', 'width:100%')}</div>
 <div class="serif" style="font-size:15pt;font-style:italic;color:rgba(255,255,255,.85);margin-top:10mm">Une RiskTech spécialiste du pilotage de votre performance</div>
</div>
<div style="position:absolute;left:18mm;right:18mm;bottom:22mm;text-align:center;color:rgba(255,255,255,.8);font-size:7.4pt;line-height:1.8">
 {ADR}<br>{TEL} · {TEL_FIXE}<br>{MAIL} · {WEB}</div>
''', bare=True, dark=True, bg=BLUE)
