from base import *
from mock import *

CH = '09 · Applications numériques et commerciales'
NOTE = '<div class="mock-note">Maquette · contenu fictif de démonstration</div>'
SW, SH = 338.67, 190.5   # diapositive 16:9 (13,333 × 7,5 pouces)

def slide(inner, zoom, bg='#fff'):
    return sheet(SW, SH, inner, zoom, bg=bg)
def s_head(title, kicker, n):
    return (f'<div style="position:absolute;left:22mm;top:16mm"><div style="font-size:8pt;letter-spacing:.28em;text-transform:uppercase;color:{GOLD};font-weight:600">{kicker}</div>'
            f'<div class="serif" style="font-size:30pt;color:{BLUE};margin-top:3mm;line-height:1.05">{title}</div></div>'
            f'<div style="position:absolute;left:22mm;right:22mm;bottom:10mm;display:flex;justify-content:space-between;align-items:center;font-size:7pt;color:{GREY};border-top:.5pt solid {LINE};padding-top:3mm">'
            f'<span>Risklogics Consulting · [Titre de la présentation]</span><span style="display:flex;align-items:center;gap:6mm">{img("01_logo_principal", "height:8mm")}<b style="color:{BLUE}">{n}</b></span></div>')
S_COVER = (f'<div style="position:absolute;inset:0;background:{BLUE}"></div>'
           f'<div style="position:absolute;inset:0">{svg_wrap(SW, SH, network(SW, SH, n=40, seed=12, color=GOLD, op=.22, r=.7, sw=.25) + beam(SW, SH, -10, 70, color=GOLD, op=.4, sw=.4, angles=(-17, -8.5, 8.5, 17), length=420))}</div>'
           f'<div style="position:absolute;left:24mm;top:22mm;width:90mm">{img("07b_logo_couleur-fond-fonce", "width:100%")}</div>'
           f'<div style="position:absolute;left:24mm;top:92mm;color:#fff;width:220mm"><div style="font-size:9pt;letter-spacing:.28em;text-transform:uppercase;color:{GOLD};font-weight:600">[Type de réunion]</div>'
           f'<div style="width:16mm;height:1.4pt;background:{GOLD};margin:5mm 0"></div><div class="serif" style="font-size:40pt;line-height:1.05">[Titre de la présentation]</div>'
           f'<div class="serif" style="font-size:16pt;font-style:italic;color:rgba(255,255,255,.8);margin-top:4mm">[Client] · [date]</div></div>')
S_AGENDA = (s_head('Sommaire', 'Programme', '02') + f'<div style="position:absolute;left:22mm;right:22mm;top:62mm;display:grid;grid-template-columns:repeat(4,1fr);gap:8mm">'
            + ''.join(f'<div style="border-top:1.4pt solid {GOLD};padding-top:4mm"><div class="serif" style="font-size:30pt;color:{GOLD};line-height:1">0{i}</div><div class="serif" style="font-size:15pt;color:{BLUE};margin-top:3mm">[{t}]</div></div>' for i, t in enumerate(['Contexte', 'Diagnostic', 'Recommandations', 'Feuille de route'], 1)) + '</div>')
S_SECTION = (f'<div style="position:absolute;inset:0;background:{VOILE}"></div><div style="position:absolute;inset:0">{svg_wrap(SW, SH, waves(SW, SH, n=8, color=BLUE, op=.3, sw=.5, amp=7, y0=130, gap=5))}</div>'
             f'<div style="position:absolute;left:24mm;top:52mm"><div class="serif" style="font-size:80pt;color:{GOLD};line-height:.9">02</div><div class="serif" style="font-size:34pt;color:{BLUE};margin-top:4mm">[Titre de section]</div></div>'
             f'<div style="position:absolute;right:24mm;top:20mm">{img("08b_symbole_phare_bleu", "height:28mm;opacity:.9")}</div>')
S_CONTENT = (s_head('[Titre de la diapositive]', 'Diagnostic', '07') + f'<div style="position:absolute;left:22mm;right:22mm;top:60mm;display:grid;grid-template-columns:repeat(3,1fr);gap:9mm">'
             + ''.join(f'<div style="background:#F5F7FB;padding:7mm;border-top:1.4pt solid {GOLD}">{icon(ic, "12mm", BLUE)}<div class="serif" style="font-size:16pt;color:{BLUE};margin:4mm 0 2mm">[Point clé]</div><div style="font-size:8.5pt;color:{INK};line-height:1.5;font-weight:300">[Une ou deux phrases d’explication, sans surcharge.]</div></div>' for ic in ['Cartographie des risques', 'Analyse de données', 'Cybersécurité']) + '</div>')
S_KPI = (s_head('[Chiffres clés de la mission]', 'Résultats', '12') + f'<div style="position:absolute;left:22mm;right:22mm;top:66mm;display:grid;grid-template-columns:repeat(3,1fr);gap:9mm">'
         + ''.join(f'<div style="border-left:1.4pt solid {GOLD};padding-left:6mm"><div class="serif" style="font-size:52pt;color:{BLUE};line-height:1">[ ]</div><div style="font-size:9pt;color:{INK};margin-top:3mm">[Libellé de l’indicateur, source et date]</div></div>' for _ in range(3)) + '</div>')
S_END = (f'<div style="position:absolute;inset:0;background:{BLUE}"></div><div style="position:absolute;inset:0">{svg_wrap(SW, SH, waves(SW, SH, n=6, color=GOLD, op=.45, sw=.5, amp=6, y0=150, gap=5))}</div>'
         f'<div style="position:absolute;left:0;right:0;top:40mm;text-align:center;color:#fff">{img("08_symbole_phare", "height:34mm")}<div class="serif" style="font-size:32pt;margin-top:6mm">Merci</div>'
         f'<div style="font-size:9pt;margin-top:4mm;color:rgba(255,255,255,.8)">{TEL}<br>{MAIL} · {WEB}</div></div>')

# ------------------------------------------------------------------ signature + couverture PPT
mail = f'''<div class="shadow" style="border-radius:1.6mm;overflow:hidden;background:#fff">
 <div style="background:#EEF0F4;padding:2.2mm 4mm;display:flex;gap:1.4mm">{''.join(f'<span style="width:2.4mm;height:2.4mm;border-radius:50%;background:{c};display:inline-block"></span>' for c in ['#D9DCE3', '#D9DCE3', '#D9DCE3'])}</div>
 <div style="padding:4mm 6mm 5mm;font-size:7.4pt;color:{INK}">
  <div style="color:{GREY};border-bottom:.5pt solid {LINE};padding-bottom:2mm;margin-bottom:3mm">À : [destinataire] · Objet : [objet du message]</div>
  <p>Bonjour,</p><p>[Corps du message.]</p><p>Bien cordialement,</p>
  <div style="display:flex;gap:5mm;align-items:center;margin-top:5mm;padding-top:4mm;border-top:.5pt solid {LINE}">
   <div style="width:40mm">{img('01_logo_principal', 'width:100%')}</div>
   <div style="border-left:1pt solid {GOLD};padding-left:5mm;line-height:1.5">
    <div class="serif" style="font-size:12pt;color:{BLUE}">Prénom NOM</div>
    <div style="font-size:5.8pt;letter-spacing:.18em;text-transform:uppercase;color:{GOLD};font-weight:600">Fonction</div>
    <div style="font-size:6.8pt;margin-top:1mm">+225 00 00 00 00 00 · prenom.nom@risklogicsconsult.com<br>{WEB} · linkedin.com/company/risklogics-consulting</div></div></div>
  <div style="font-size:5.4pt;color:{GREY};margin-top:3mm">[Mention de confidentialité facultative, 1 à 2 lignes.]</div>
 </div></div>'''
page(f'''
{chapter_head('09', 'Applications numériques et commerciales', 'À l’écran, la marque se lit en un coup d’œil : un logo net, un fond bleu ou blanc, un seul message.')}
<div class="g2" style="grid-template-columns:1.25fr 1fr;gap:7mm;margin-top:2mm">
 <div>{mail}<div class="cap"><b>Signature électronique</b> : modèle HTML fourni (modeles/signature_email.html).</div></div>
 <div><h3>Signature électronique {PR()}</h3><ul class="l small">
  <li>Logo principal en image PNG de 600 px affichée à 300 px, hébergée sur le site.</li>
  <li>Nom en EB Garamond, avec Georgia en repli dans les messageries.</li>
  <li>Fonction en capitales or, coordonnées en gris anthracite.</li>
  <li>Pas de citation, de bannière animée ni de pièce jointe image.</li></ul>
  <p class="tiny">Le lien LinkedIn est celui publié sur le site : linkedin.com/company/risklogics-consulting.</p></div>
</div>
<h3 style="margin-top:5mm">Modèle PowerPoint : couverture {PR()}</h3>
<div style="display:grid;grid-template-columns:auto 1fr;gap:7mm;align-items:start">
 {slide(S_COVER, .36)}
 <div><p class="small">Format 16:9. Fond bleu, réseau et faisceau, logo pour fond foncé. Le titre en EB Garamond 40 pt tient sur deux lignes au maximum.</p>
 <p class="small">Le fichier <b>modeles/Risklogics_modele_presentation.pptx</b> reprend cette couverture et les diapositives types de la page suivante.</p></div>
</div>
''', chap=CH, toc=(1, ('09', 'Applications numériques et commerciales')))

page(f'''
<div class="kicker">09 · Applications numériques et commerciales</div>
<h2>Modèle de diapositives internes {PR()}</h2>
<div class="g2" style="gap:6mm;margin-top:4mm">
 <div>{slide(S_AGENDA, .245)}<div class="cap"><b>Sommaire</b> : quatre parties au maximum, numérotées en or.</div></div>
 <div>{slide(S_SECTION, .245)}<div class="cap"><b>Intercalaire</b> : fond bleu voile, vagues, numéro de section en or.</div></div>
 <div>{slide(S_CONTENT, .245)}<div class="cap"><b>Contenu</b> : trois idées, un pictogramme par idée.</div></div>
 <div>{slide(S_KPI, .245)}<div class="cap"><b>Chiffres clés</b> : grands chiffres en EB Garamond, avec source et date.</div></div>
 <div>{slide(S_END, .245)}<div class="cap"><b>Conclusion</b> : symbole, remerciement et coordonnées.</div></div>
 <div class="card soft"><h3>Règles des diapositives</h3><ul class="l small" style="margin:0">
  <li>Titre en haut à gauche, logo et folio en pied de page.</li>
  <li>Un message par diapositive, 30 mots au maximum dans le corps.</li>
  <li>Texte courant 16 à 20 pt en Poppins ; titres 28 à 32 pt.</li>
  <li>Chiffres affichés seulement avec leur source.</li>
  <li>Pas d’animations sauf apparition simple.</li></ul></div>
</div>
''', chap=CH, toc=(2, 'Modèle de présentation PowerPoint'))

# ------------------------------------------------------------------ réseaux sociaux
def post(w, h, inner, zoom, label, net='Publication'):
    return (f'<div><div class="shadow" style="background:#fff;border-radius:1.4mm;overflow:hidden">'
            f'<div style="display:flex;align-items:center;gap:2mm;padding:2mm 2.6mm"><div style="width:6mm;height:6mm;border-radius:50%;overflow:hidden">{img("08e_avatar_fond-bleu", "width:100%;display:block")}</div>'
            f'<div style="line-height:1.2"><div style="font-size:6pt;font-weight:600;color:{INK}">Risklogics Consulting</div><div style="font-size:5pt;color:{GREY}">{net}</div></div></div>'
            f'<div style="zoom:{zoom};width:{w}px;height:{h}px;position:relative;overflow:hidden">{inner}</div>'
            f'<div style="height:5mm;border-top:.5pt solid {LINE};display:flex;gap:4mm;align-items:center;padding:0 2.6mm">{"".join(f"<span style=\'width:7mm;height:1.2mm;border-radius:1mm;background:#E3E6EC\'></span>" for _ in range(3))}</div></div>'
            f'<div class="cap">{label}</div></div>')
LI = (f'<div style="position:absolute;inset:0;background:{BLUE}"></div><div style="position:absolute;inset:0">{svg_wrap(1200, 627, beam(1200, 627, -40, 300, color=GOLD, op=.45, sw=1.6, angles=(-17, -8.5, 8.5, 17), length=1500))}</div>'
      f'<div style="position:absolute;left:80px;top:70px;width:330px">{img("07b_logo_couleur-fond-fonce", "width:100%")}</div>'
      f'<div style="position:absolute;left:80px;top:250px;width:900px;color:#fff"><div class="serif" style="font-size:72px;line-height:1.05">Le management de risque à votre service</div>'
      f'<div style="width:70px;height:4px;background:{GOLD};margin-top:34px"></div></div>')
FB = (f'<div style="position:absolute;inset:0;background:#fff"></div><div style="position:absolute;inset:0">{svg_wrap(1200, 630, dotgrid(1200, 630, step=26, color=BLUE, op=.14, r=2))}</div>'
      f'<div style="position:absolute;left:80px;top:80px">{icon("Audit des SI", "150px", BLUE, 1.3)}</div>'
      f'<div style="position:absolute;left:80px;top:270px;width:760px"><div style="font-size:26px;letter-spacing:.3em;text-transform:uppercase;color:{GOLD};font-weight:600">Nos services</div>'
      f'<div class="serif" style="font-size:76px;color:{BLUE};line-height:1.05;margin-top:16px">Audit et sécurité des SI</div></div>'
      f'<div style="position:absolute;right:70px;bottom:60px;width:300px">{img("01_logo_principal", "width:100%")}</div>')
IG1 = (f'<div style="position:absolute;inset:0;background:{BLUE}"></div><div style="position:absolute;inset:0">{svg_wrap(1080, 1080, network(1080, 1080, n=34, seed=5, color=GOLD, op=.35, r=4, sw=1.4))}</div>'
       f'<div style="position:absolute;left:90px;top:300px;width:900px;color:#fff"><div style="font-size:30px;letter-spacing:.3em;text-transform:uppercase;color:{GOLD};font-weight:600">Nos valeurs</div>'
       f'<div class="serif" style="font-size:140px;line-height:1;margin-top:30px">Excellence</div></div>'
       f'<div style="position:absolute;left:90px;bottom:90px;width:380px">{img("07b_logo_couleur-fond-fonce", "width:100%")}</div>')
IG2 = (f'<div style="position:absolute;inset:0;background:{VOILE}"></div><div style="position:absolute;inset:0">{svg_wrap(1080, 1350, waves(1080, 1350, n=9, color=BLUE, op=.3, sw=2, amp=24, y0=1000, gap=22))}</div>'
       f'<div style="position:absolute;left:90px;top:110px">{icon("Cartographie des risques", "170px", BLUE, 1.3)}</div>'
       f'<div style="position:absolute;left:90px;top:380px;width:900px"><div style="font-size:30px;letter-spacing:.3em;text-transform:uppercase;color:{GOLD};font-weight:600">Management des risques</div>'
       f'<div class="serif" style="font-size:104px;color:{BLUE};line-height:1.05;margin-top:24px">Cartographie des risques</div>'
       f'<div style="font-size:36px;color:{INK};margin-top:36px;line-height:1.4;font-weight:300">Cartographie des processus, évaluation des risques, dispositif de maîtrise.</div></div>'
       f'<div style="position:absolute;right:90px;top:110px;width:330px">{img("01_logo_principal", "width:100%")}</div>')
page(f'''
<div class="kicker">09 · Applications numériques et commerciales</div>
<h2>Réseaux sociaux {PR()}</h2>
<p class="small muted" style="max-width:165mm">Accroches et intitulés repris du site officiel. Formats de travail retenus pour cette charte ; vérifier les recommandations à jour de chaque plateforme avant publication.</p>
<div class="g2" style="gap:6mm;margin-top:4mm">
 {post(1200, 627, LI, .2646, '<b>LinkedIn</b> · 1200 × 627 px · accroche institutionnelle sur fond bleu.', 'LinkedIn')}
 {post(1200, 630, FB, .2646, '<b>Facebook</b> · 1200 × 630 px · présentation d’un service sur fond clair.', 'Facebook')}
</div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6mm;margin-top:5mm;align-items:start">
 {post(1080, 1080, IG1, .189, '<b>Instagram carré</b> · 1080 × 1080 px · une valeur, un mot.', 'Instagram')}
 {post(1080, 1350, IG2, .189, '<b>Instagram portrait</b> · 1080 × 1350 px · fiche service.', 'Instagram')}
 <div class="card soft"><h3>Règles éditoriales</h3><ul class="l small" style="margin:0">
  <li>Avatar : symbole du phare sur fond bleu (fichier 08e).</li>
  <li>Un visuel, un message : 12 mots au maximum sur l’image.</li>
  <li>Logo ou symbole sur chaque visuel, dans un coin, jamais au centre d’une photo.</li>
  <li>Alternance de fonds bleus et clairs dans le fil pour garder du rythme.</li>
  <li>Chiffres et références publiés uniquement s’ils sont vérifiés.</li></ul></div>
</div>
''', chap=CH, toc=(2, 'Publications LinkedIn, Facebook et Instagram'))

# ------------------------------------------------------------------ bannières et visuels de services
LIC = (f'<div style="position:absolute;inset:0;background:linear-gradient(90deg,{NAVY},{BLUE})"></div><div style="position:absolute;inset:0">{svg_wrap(1584, 396, network(1584, 396, n=40, seed=17, color=GOLD, op=.3, r=2.4, sw=.9))}</div>'
       f'<div style="position:absolute;left:520px;top:110px;color:#fff;width:1000px"><div class="serif" style="font-size:66px;line-height:1.08">Une RiskTech spécialiste du pilotage de votre performance</div></div>')
WEBB = (f'<div style="position:absolute;inset:0;background:#fff"></div>'
        f'<div style="position:absolute;right:0;top:0;width:760px;height:600px;background:{BLUE}"></div><div style="position:absolute;right:0;top:0;width:760px;height:600px">{svg_wrap(760, 600, beam(760, 600, -20, 300, color=GOLD, op=.5, sw=1.4, angles=(-17, -8.5, 8.5, 17), length=900))}</div>'
        f'<div style="position:absolute;left:110px;top:90px;width:420px">{img("01_logo_principal", "width:100%")}</div>'
        f'<div style="position:absolute;left:110px;top:250px;width:980px"><div class="serif" style="font-size:78px;color:{BLUE};line-height:1.05">Maîtrisons vos risques</div>'
        f'<div style="font-size:28px;color:{INK};margin-top:26px;font-weight:300">Conseil, audit et ingénierie pour la finance, l’assurance, les mutuelles et l’industrie.</div>'
        f'<div style="display:inline-block;margin-top:40px;background:{GOLD};color:#fff;font-size:24px;font-weight:600;padding:16px 34px;letter-spacing:.06em">Découvrir nos services</div></div>')
ROLL = (f'<div style="position:absolute;inset:0;background:{BLUE}"></div><div style="position:absolute;inset:0">{svg_wrap(850, 2000, network(850, 2000, n=40, seed=3, color=GOLD, op=.25, r=3, sw=1) + waves(850, 2000, n=6, color=GOLD, op=.5, sw=2, amp=20, y0=1760, gap=18))}</div>'
        f'<div style="position:absolute;left:90px;right:90px;top:130px">{img("07b_logo_couleur-fond-fonce", "width:100%")}</div>'
        f'<div style="position:absolute;left:90px;right:90px;top:560px;color:#fff"><div class="serif" style="font-size:88px;line-height:1.08">Le management de risque à votre service</div></div>'
        f'<div style="position:absolute;left:90px;right:90px;top:1080px;display:grid;grid-template-columns:1fr 1fr;gap:50px;color:#fff">'
        + ''.join(f'<div>{icon(ic, "90px", GOLD, 1.4)}<div style="font-size:30px;margin-top:16px;line-height:1.3">{t}</div></div>' for ic, t in [('Cartographie des risques', 'Management des risques'), ('Pilotage de la performance', 'Pilotage de la performance'), ('Analyse de données', 'Data science'), ('Cybersécurité', 'Audit et sécurité SI')])
        + f'</div><div style="position:absolute;left:90px;right:90px;bottom:120px;color:#fff;font-size:30px;line-height:1.6">{WEB}<br>{TEL_FIXE}</div>')
def svc(title, ic, desc):
    return (f'<div class="shadow" style="background:#fff;border-radius:1.2mm;padding:5mm 4mm;border-top:1.6pt solid {GOLD}">{icon(ic, "10mm", BLUE)}'
            f'<div class="serif" style="font-size:12.5pt;color:{BLUE};margin:3mm 0 1.4mm;line-height:1.1">{title}</div><div class="tiny" style="color:{INK}">{desc}</div></div>')
page(f'''
<div class="kicker">09 · Applications numériques et commerciales</div>
<h2>Bannières et visuels de services {PR()}</h2>
<div style="display:grid;grid-template-columns:1fr 44mm;gap:6mm;margin-top:3mm;align-items:start">
 <div>
  <div class="shadow" style="zoom:.296;width:1584px;height:396px;position:relative;overflow:hidden">{LIC}
   <div style="position:absolute;left:120px;top:150px;width:290px;height:290px;border-radius:50%;border:10px solid #fff;overflow:hidden">{img('08e_avatar_fond-bleu', 'width:100%;display:block')}</div></div>
  <div class="cap"><b>Bannière LinkedIn</b> · 1584 × 396 px · la zone basse gauche reste libre pour la photo de profil.</div>
  <div class="shadow" style="zoom:.244;width:1920px;height:600px;position:relative;overflow:hidden;margin-top:4mm">{WEBB}</div>
  <div class="cap"><b>Bandeau web</b> · 1920 × 600 px · en-tête de page d’accueil, accroche « Maitrisons vos risques » du site, corrigée en « Maîtrisons ».</div>
 </div>
 <div><div class="shadow" style="zoom:.1956;width:850px;height:2000px;position:relative;overflow:hidden">{ROLL}</div>
  <div class="cap"><b>Kakémono</b> 85 × 200 cm, à la verticale : logo horizontal en tête.</div></div>
</div>
<h3 style="margin-top:4mm">Visuels de présentation des services</h3>
<div class="g4" style="gap:4mm">
 {svc('Management des risques', 'Cartographie des risques', 'Cartographie des processus et des risques, évaluation, maîtrise, continuité d’activités.')}
 {svc('Pilotage de la performance', 'Pilotage de la performance', 'BPM, organisation, gestion de la décision.')}
 {svc('Data science', 'Analyse de données', 'Analyse de données, modélisations statistiques et actuarielles, optimisation.')}
 {svc('Audit et sécurité SI', 'Cybersécurité', 'Intégration, accompagnement et conseil en cybersécurité, formation.')}
</div>
<p class="tiny" style="margin-top:2mm">Descriptions condensées à partir de la page « Nos services » du site officiel. Le kakémono applique la recommandation du chapitre 05 : logo horizontal plutôt que version verticale non validée.</p>
''', chap=CH, toc=(2, 'Bannières et visuels de services'))
