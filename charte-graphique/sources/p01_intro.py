from base import *

# ------------------------------------------------------------------ couverture
cover = f'''
<div style="position:absolute;inset:0">{svg_wrap(210, 297,
    network(210, 297, n=46, seed=11, color=GOLD, op=.16, r=.7, sw=.25)
    + beam(210, 297, 0, 62, color=GOLD, op=.28, sw=.3, angles=(-14, -6, 6, 14), length=260)
    + waves(210, 297, n=5, color=GOLD, op=.35, sw=.35, amp=4, y0=262, gap=4.2))}</div>
<div style="position:absolute;left:18mm;top:22mm;font-size:6.6pt;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.7);font-weight:500">Document de référence · Identité visuelle</div>
<div style="position:absolute;left:18mm;top:70mm;width:150mm">{img('07b_logo_couleur-fond-fonce', 'width:150mm;display:block')}</div>
<div style="position:absolute;left:18mm;bottom:46mm;right:18mm">
  <div style="width:16mm;height:1.2pt;background:{GOLD};margin-bottom:6mm"></div>
  <div class="serif" style="font-size:48pt;line-height:1;color:#fff;font-weight:500">Charte graphique</div>
  <div class="serif" style="font-size:16pt;color:rgba(255,255,255,.85);margin-top:4mm;font-style:italic">Les règles d’usage de l’identité visuelle de Risklogics Consulting</div>
</div>
<div style="position:absolute;left:18mm;bottom:18mm;right:18mm;display:flex;justify-content:space-between;font-size:7pt;color:rgba(255,255,255,.75);letter-spacing:.08em">
  <span>Version 1.0 · Décembre 2026</span><span>Abidjan, Côte d’Ivoire</span></div>
'''
page(cover, bare=True, dark=True, bg=BLUE)

# ------------------------------------------------------------------ sommaire
page(f'''
<div class="kicker">Sommaire</div>
<h1 class="chap" style="margin-bottom:4mm">Contenu de la charte</h1>
%%TOC%%
''', chap='Sommaire', cls='toc')

# ------------------------------------------------------------------ avant-propos
page(f'''
<div class="kicker">Avant-propos</div>
<h1 class="chap">Formaliser l’existant, sans le réinventer</h1>
<div class="rule"></div>
<p class="lead" style="max-width:160mm">Cette charte rassemble les règles qui permettent à chacun, en interne comme chez nos prestataires, de reproduire l’identité de Risklogics Consulting avec la même exigence sur tous les supports. Elle ne crée pas une nouvelle identité : elle structure celle qui existe.</p>
<div class="g2" style="margin-top:7mm">
 <div>
  <h3>Le principe directeur</h3>
  <p>Le logo est conservé strictement à l’identique : le phare, ses rayons, sa base ondulée, le lettrage, les proportions, la disposition et les couleurs. Toutes les déclinaisons livrées avec cette charte reprennent exactement les mêmes tracés vectoriels. Seule la couleur de remplissage change lorsqu’un fond l’impose.</p>
  <h3>Les sources utilisées</h3>
  <ul class="l">
   <li><b>Le fichier SVG du logo</b>, référence technique prioritaire. Il a été obtenu par vectorisation du logo PNG transmis ; les tracés n’ont pas été redessinés.</li>
   <li><b>Le site officiel</b> {SITE}, consulté le 3 décembre 2026 : pages d’accueil, À propos, Notre équipe, Nos services, Nos références.</li>
   <li><b>Le cahier des charges</b> transmis par la direction pour cette mission.</li>
  </ul>
 </div>
 <div>
  <h3>Comment lire ce document</h3>
  <p>Chaque information est signalée selon son statut, pour distinguer clairement ce qui est établi de ce qui relève d’un choix de conception.</p>
  <div class="card soft" style="margin-bottom:3mm">{V()}<p class="small" style="margin:1.6mm 0 0">Information vérifiée : citée depuis le site officiel ou mesurée dans le fichier SVG. La source est indiquée.</p></div>
  <div class="card soft" style="margin-bottom:3mm">{PR()}<p class="small" style="margin:1.6mm 0 0">Proposition de conception : règle ou élément créé pour cette charte, applicable dès sa validation.</p></div>
  <div class="card soft">{AV()}<p class="small" style="margin:1.6mm 0 0">Point à valider par la direction avant diffusion : information manquante, incohérente ou décision qui modifierait l’existant.</p></div>
 </div>
</div>
<div class="card gold" style="margin-top:8mm">
 <h4>Un écart à connaître dès maintenant {AV()}</h4>
 <p class="small" style="margin:0">Le site officiel affiche aujourd’hui une autre version du logo : bleu plus clair (mesuré autour de #1F5B8F), or beige (autour de #CEB37C), lettrage plus fin et lanterne différente. Conformément au cahier des charges, cette charte retient le fichier SVG transmis comme seule référence. Il est recommandé de remplacer la version du site par le logo de cette charte.</p>
 <div class="src">Mesure faite sur l’image publiée : {SITE}/wp-content/uploads/2022/12/RISKLOGICS_logo_vectorise_page-0001-removebg-preview.png</div>
</div>
''', chap='Avant-propos', toc=(2, 'Avant-propos et mode de lecture'))

# ------------------------------------------------------------------ chapitre 01
CH = '01 · Présentation de l’identité'
page(f'''
{chapter_head('01', 'Présentation de l’identité', 'Ce que dit l’entreprise d’elle-même, et ce que l’identité visuelle doit exprimer.')}
<div class="g2" style="grid-template-columns:1.25fr 1fr;margin-top:6mm">
 <div>
  <h3>Qui est Risklogics Consulting {V()}</h3>
  <div class="quote">« Nous sommes une risktech, spécialisée dans le conseil en risque management, l’audit et les services d’ingénierie pour les assurances, les mutuelles, les industries et la finance. »</div>
  {src('a-propos-de-risklogics/')}
  <p style="margin-top:4mm">L’entreprise organise ses activités autour de quatre pôles d’expertise : <b>Management des risques et pilotage de performance</b>, <b>Data science et Machine Learning</b>, <b>Audit et sécurité des SI</b>, <b>Formations</b>.</p>
  {src('a-propos-de-risklogics/')}
  <h3>Signatures publiées sur le site {V()}</h3>
  <ul class="l">
   <li>« Une RiskTech spécialiste du pilotage de votre performance » <span class="tiny">(accueil)</span></li>
   <li>« Le management de risque à votre service » <span class="tiny">(accueil)</span></li>
   <li>« Maitrisons vos risques » <span class="tiny">(Nos services)</span></li>
   <li>« Un accompagnement sur-mesure efficace sur tous vos projets. » <span class="tiny">(pied de page)</span></li>
  </ul>
  <p class="tiny">Citations reproduites telles qu’elles apparaissent sur le site. Le choix d’une signature officielle unique reste {AV('à valider')}.</p>
 </div>
 <div>
  <div class="card soft">
   <h3>Repères {V()}</h3>
   <table class="t" style="font-size:7pt">
    <tr><td style="width:38%"><b>Implantation</b></td><td>Abidjan, Côte d’Ivoire. Riviera Faya, 25 BP 2305 Abidjan 25</td></tr>
    <tr><td><b>Langue du site</b></td><td>Français</td></tr>
    <tr><td><b>Partenariats cités</b></td><td>EC-Council, PECB</td></tr>
    <tr><td><b>Historique</b></td><td>Non documenté sur le site : aucune date de création ni fondateur mentionné</td></tr>
    <tr><td><b>Références clients</b></td><td>Aucun client nommé sur la page « Nos références »</td></tr>
   </table>
   <div class="src">Sources : accueil, Nos services, Nos références</div>
  </div>
  <div class="card" style="margin-top:4mm">
   <h3>Positionnement visé {V('Cahier des charges')}</h3>
   <p class="small">La direction souhaite une identité qui traduise un positionnement :</p>
   <div style="display:flex;flex-wrap:wrap;gap:1.6mm">
    {''.join(f'<span style="border:.5pt solid {BLUE};color:{BLUE};border-radius:4mm;padding:.6mm 2.6mm;font-size:6.8pt;font-weight:500">{w}</span>' for w in ['Institutionnel','Professionnel','Technologique','Élégant','Moderne','Rigoureux','Premium'])}
   </div>
  </div>
 </div>
</div>
''', chap=CH, toc=(1, ('01', 'Présentation de l’identité')))

page(f'''
<div class="kicker">01 · Présentation de l’identité</div>
<h2>Mission, vision et valeurs</h2>
<p class="muted small" style="max-width:150mm">Les formulations ci-dessous sont reprises mot pour mot de la page « À propos » du site. Elles servent de socle à tous les messages de la marque.</p>
<div class="g2" style="margin-top:5mm">
 <div class="card gold"><h3>Mission {V()}</h3><div class="quote" style="border:0;padding:0">« Offrir des services d’ingénierie de niveau international dans le domaine de la gestion des risques et de l’analyse de données. »</div></div>
 <div class="card gold"><h3>Vision {V()}</h3><div class="quote" style="border:0;padding:0">« Une risktech reconnue par les acteurs du marché financier dans la gestion des risques liés à leur activités. »</div></div>
</div>
<div class="card gold" style="margin-top:5mm"><h3>Stratégie {V()}</h3><div class="quote" style="border:0;padding:0">« Disposer d’une double casquette : “Editeur de progiciels” et “intégrateur” »</div></div>
{src('a-propos-de-risklogics/')}
<h3 style="margin-top:7mm">Valeurs fondamentales {V()}</h3>
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3mm">
 {''.join(f'<div style="background:{BLUE};color:#fff;border-radius:1.4mm;padding:5mm 3mm;text-align:center"><div class="serif" style="font-size:20pt;color:{GOLD};line-height:1">{i}</div><div class="serif" style="font-size:12.5pt;margin-top:2mm">{v}</div></div>' for i, v in enumerate(['Respect','Collaboration','Excellence','Sécurité','Orientation client'], 1))}
</div>
<p class="small" style="margin-top:3mm">Le site présente ces valeurs sur une seule ligne : « Respect-Collaboration-Excellence-Sécurité-Orientation client ». Elles sont aussi introduites ainsi : « RISKLOGICS CONSULTING mise sur un ensemble de compétences techniques et humaines nécessaires à la mise en place de solutions globales et évolutives. »</p>
{src('a-propos-de-risklogics/')}
<h3 style="margin-top:6mm">Principes de fonctionnement affichés {V()}</h3>
<p class="small">Sous le titre « Idéologie fondamentale », la page d’accueil indique : « Chez Risklogics Consulting nous mettons l’accent sur » :</p>
<div class="g3" style="gap:3mm">
 {''.join(f'<div class="card soft small" style="padding:3mm">{t}</div>' for t in ['Service de qualité par-dessus tout','Contribuer à la réussite de nos clients','People, Process, Product','Soutenir l’enfance et la femme enceinte vulnérable (RSE)','Encourager les talents et la créativité individuelle'])}
</div>
{src('')}
''', chap=CH, toc=(2, 'Mission, vision, valeurs et principes'))

SECT = [('Finance', 'Finance de marchés, finance d’entreprise, évaluation financière'),
        ('Santé', 'Conseils et stratégies e-santé, audit et hébergement de données'),
        ('Assurance et réassurance', 'Gestion actif-passif, risque opérationnel, pilotage de la performance'),
        ('Mutualité', 'Conseils actuariels, gestion actif-passif, tarification'),
        ('Formations', 'Développement des compétences individuelles et collectives'),
        ('Industries', 'Optimisation de la chaîne logistique et de la production')]
page(f'''
<div class="kicker">01 · Présentation de l’identité</div>
<h2>Domaines d’intervention</h2>
<div class="g2" style="grid-template-columns:1fr 1fr;margin-top:3mm">
 <div>
  <h3>Secteurs d’activité {V()}</h3>
  <table class="t">{''.join(f'<tr><td style="width:36%"><b>{a}</b></td><td>{b}</td></tr>' for a, b in SECT)}</table>
  <div class="src">Source : page d’accueil, rubrique « Nos Secteurs d’activités » (synthèse fidèle des intitulés)</div>
 </div>
 <div>
  <h3>Offre de services {V()}</h3>
  <table class="t">
   <tr><td style="width:36%"><b>Management des risques</b></td><td>Cartographie des processus et des risques, évaluation des risques, dispositif de maîtrise, matrice des incidents, plan de continuité d’activités</td></tr>
   <tr><td><b>Pilotage de la performance</b></td><td>BPM, entreprise et organisation, gouvernements, gestion de la décision</td></tr>
   <tr><td><b>Data science</b></td><td>Analyse de données, modélisations statistiques et actuarielles, moteur d’apprentissage et d’optimisation</td></tr>
   <tr><td><b>Audit et sécurité SI</b></td><td>Intégration, accompagnement et conseil en cybersécurité, formation</td></tr>
  </table>
  <div class="src">Source : {SITE}/nos-services/</div>
 </div>
</div>
<div class="g2" style="margin-top:7mm">
 <div class="card">
  <h3>Objectifs de l’identité visuelle {PR()}</h3>
  <ul class="l small">
   <li><b>Unifier</b> tous les supports autour d’un seul logo de référence et d’une palette stricte.</li>
   <li><b>Crédibiliser</b> la marque auprès des acteurs de la finance, de l’assurance et des mutuelles.</li>
   <li><b>Rendre visible la double compétence</b> conseil et technologie (éditeur et intégrateur).</li>
   <li><b>Simplifier la production</b> grâce à des modèles prêts à l’emploi et des fichiers maîtrisés.</li>
  </ul>
 </div>
 <div class="card">
  <h3>Principes directeurs de communication {PR()}</h3>
  <ul class="l small">
   <li><b>Clarté avant tout</b> : un message principal par support, des titres courts.</li>
   <li><b>Preuve plutôt qu’affirmation</b> : chiffres et références publiés uniquement s’ils sont vérifiés.</li>
   <li><b>Sobriété premium</b> : beaucoup de blanc, le bleu pour structurer, l’or pour souligner.</li>
   <li><b>Ton expert et accessible</b> : vocabulaire précis, phrases simples, vouvoiement.</li>
  </ul>
 </div>
</div>
''', chap=CH, toc=(2, 'Domaines d’intervention et principes de communication'))
