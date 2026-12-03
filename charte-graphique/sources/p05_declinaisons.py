from base import *

CH = '05 · Les déclinaisons du logo'
def variant(no, title, file_logo, bg, usage, files, h='46mm', w='72%', badge='', border=False, extra_bg=''):
    b = f'border:.5pt solid {LINE};' if border else ''
    return f'''<div style="display:grid;grid-template-columns:1.5fr 1fr;gap:6mm;margin-bottom:6mm;align-items:center">
 <div class="tile" style="background:{bg};height:{h};{b}{extra_bg}">{img(file_logo, f"width:{w}")}</div>
 <div><div class="serif" style="font-size:22pt;color:{GOLD};line-height:1">{no:02d}</div>
  <h4 style="font-size:10pt;margin:1mm 0 1.6mm">{title} {badge}</h4>
  <p class="small" style="margin-bottom:1.6mm">{usage}</p>
  <div class="tiny"><b style="color:{BLUE}">Fichiers :</b> {files}</div></div></div>'''

page(f'''
{chapter_head('05', 'Les déclinaisons du logo', 'Dix versions couvrent tous les cas d’usage. Toutes partagent exactement les mêmes tracés ; seules changent les couleurs de remplissage, quand le fond l’exige.')}
{variant(1, 'Logo principal sur fond blanc', '01_logo_principal', WHITE, 'La version de référence, à utiliser en priorité dès que le fond est blanc ou très clair : courriers, rapports, site web, signature électronique.', 'Risklogics_01_logo_principal (SVG, PNG, PDF RVB et CMJN)', border=True, badge=V('Original'))}
{variant(2, 'Logo sur fond bleu institutionnel', '07b_logo_couleur-fond-fonce', BLUE, 'Couvertures, diapositives de titre, bannières. Le nom passe en blanc pour rester lisible ; le phare et CONSULTING gardent leur or.', 'Risklogics_02_logo_sur-fond-bleu (avec fond) et Risklogics_07b_logo_couleur-fond-fonce (fond transparent)', badge=PR('Couleur adaptée'))}
{variant(3, 'Logo sur fond noir', '07b_logo_couleur-fond-fonce', BLACK, 'Supports événementiels, vidéos, objets publicitaires sur fond noir. Même répartition que sur fond bleu.', 'Risklogics_03_logo_sur-fond-noir (avec fond) et Risklogics_07b (transparent)', badge=PR('Couleur adaptée'))}
<p class="tiny">Sur fond bleu ou noir, le bleu du nom n’offre pas assez de contraste (1,71 : 1 sur noir) : le passage au blanc est la seule adaptation de couleur, et il est appliqué de façon identique à toutes les lettres.</p>
''', chap=CH, toc=(1, ('05', 'Les déclinaisons du logo')))

page(f'''
<div class="kicker">05 · Les déclinaisons du logo</div>
<h2>Versions monochromes</h2>
<p class="small muted" style="max-width:160mm">Quand une seule couleur est disponible : marquage, broderie, gravure, tampon, fax ou impression économique. La forme reste strictement identique ; tout le logo prend une seule teinte.</p>
<div style="margin-top:5mm">
{variant(4, 'Monochrome bleue', '04_logo_mono-bleu', WHITE, 'Impression en une couleur (ton direct bleu), objets publicitaires, documents internes sans or.', 'Risklogics_04_logo_mono-bleu (SVG, PNG, PDF RVB et CMJN)', border=True, badge=PR())}
{variant(5, 'Monochrome dorée', '05_logo_mono-dore', WHITE, 'Marquage à chaud ou dorure sur papier de création, cartons d’invitation. À n’utiliser qu’en grand format sur fond blanc (contraste 3,09 : 1).', 'Risklogics_05_logo_mono-dore (SVG, PNG, PDF RVB et CMJN)', border=True, badge=PR())}
{variant(6, 'Noir et blanc', '06_logo_noir', WHITE, 'Photocopies, télécopies, annonces légales et journaux en noir. Le logo s’imprime en noir 100 % K.', 'Risklogics_06_logo_noir (SVG, PNG, PDF RVB et CMJN)', border=True, badge=PR())}
</div>
''', chap=CH, toc=(2, 'Versions monochromes'))

page(f'''
<div class="kicker">05 · Les déclinaisons du logo</div>
<h2>Version inversée et symbole</h2>
{variant(7, 'Version inversée blanche', '07_logo_blanc-inverse', BLUE, 'Logo entièrement blanc, pour les fonds foncés ou les photographies sombres lorsque l’or ne ressort pas. Également adaptée à la sérigraphie sur textile foncé.', 'Risklogics_07_logo_blanc-inverse (SVG, PNG, PDF)', h='40mm', badge=PR())}
<div style="display:grid;grid-template-columns:1.5fr 1fr;gap:6mm;align-items:start">
 <div>
  <div style="display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:3mm">
   <div class="tile" style="height:52mm;border:.5pt solid {LINE}">{img('08_symbole_phare','height:40mm')}</div>
   <div style="display:grid;gap:3mm">
    <div class="tile" style="height:24.5mm;border:.5pt solid {LINE}">{img('08b_symbole_phare_bleu','height:18mm')}</div>
    <div class="tile" style="height:24.5mm;background:{BLUE}">{img('08c_symbole_phare_blanc','height:18mm')}</div></div>
   <div style="display:grid;gap:3mm">
    <div class="tile" style="height:24.5mm;border:.5pt solid {LINE}">{img('08d_symbole_phare_noir','height:18mm')}</div>
    <div class="tile" style="height:24.5mm;background:{LINE}">{img('08e_avatar_fond-bleu','height:20mm;border-radius:50%')}</div></div>
  </div>
 </div>
 <div><div class="serif" style="font-size:22pt;color:{GOLD};line-height:1">08</div>
  <h4 style="font-size:10pt;margin:1mm 0 1.6mm">Symbole du phare seul {PR()}</h4>
  <p class="small">Le phare complet, avec ses rayons et sa base ondulée, sans le nom. Le site officiel utilise déjà un symbole de ce type (fichier « symbole.png »). Usages : avatar des réseaux sociaux, icône d’application, favicon, filigrane, tampon, petits espaces où le logo complet passerait sous sa taille minimale.</p>
  <p class="small">Le symbole ne remplace jamais le logo sur un document officiel : le nom doit apparaître ailleurs sur le support.</p>
  <div class="tiny"><b style="color:{BLUE}">Fichiers :</b> Risklogics_08 (or), 08b (bleu), 08c (blanc), 08d (noir), 08e et 08f (avatars carrés)</div></div>
</div>
<p class="tiny" style="margin-top:3mm">Symbole publié sur le site : {SITE}/wp-content/uploads/2023/03/symbole.png (consulté le 3 décembre 2026). La version de cette charte reprend le phare du fichier SVG de référence.</p>
''', chap=CH, toc=(2, 'Version inversée et symbole du phare'))

page(f'''
<div class="kicker">05 · Les déclinaisons du logo</div>
<h2>Versions horizontale et verticale</h2>
{variant(9, 'Version horizontale', '01_logo_principal', WHITE, 'Le logo officiel est horizontal par construction : c’est donc lui, sans aucune modification, qui sert de version horizontale. Il n’existe pas d’autre version horizontale.', 'identiques à la version 01', h='40mm', border=True, badge=V('Original'))}
<div style="display:grid;grid-template-columns:1.5fr 1fr;gap:6mm;align-items:start">
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm">
  <div class="tile" style="height:62mm;border:.5pt solid {LINE}">{img('10_logo_vertical_PROPOSITION','width:86%')}</div>
  <div class="tile" style="height:62mm;background:{BLUE}">{img('10b_logo_vertical_fond-fonce_PROPOSITION','width:86%')}</div>
 </div>
 <div><div class="serif" style="font-size:22pt;color:{GOLD};line-height:1">10</div>
  <h4 style="font-size:10pt;margin:1mm 0 1.6mm">Version verticale {AV('Proposition à valider')}</h4>
  <p class="small">Pour les formats hauts (kakémono, avatar large, couverture étroite), le phare est placé au-dessus du nom, à la même échelle. Le nom et CONSULTING gardent exactement leurs positions relatives.</p>
  <p class="small"><b>Réserve importante.</b> Dans le logo officiel, le phare est le I. Une fois le phare placé au-dessus, le I redevient une simple barre et l’espace prévu pour la tour reste visible entre I et S. Corriger cet espacement modifierait le lettrage, ce que le cahier des charges interdit.</p>
  <p class="small">Recommandation : ne pas diffuser cette version avant décision de la direction. En attendant, sur les formats hauts, utiliser le logo horizontal centré, ou le symbole seul avec le nom écrit ailleurs.</p>
  <div class="tiny"><b style="color:{BLUE}">Fichiers :</b> Risklogics_10_logo_vertical_PROPOSITION et 10b (fond foncé)</div></div>
</div>
''', chap=CH, toc=(2, 'Versions horizontale et verticale'))
