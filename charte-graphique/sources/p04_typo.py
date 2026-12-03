from base import *

CH = '04 · Le système typographique'
inner = logo_inner('01_logo_principal')
def zoom(vb, h='38mm'):
    return f'<svg viewBox="{vb}" style="width:100%;height:100%;display:block">{inner}</svg>'
page(f'''
{chapter_head('04', 'Le système typographique', 'Le lettrage du logo reste intouchable. Autour de lui, deux familles de caractères suffisent à composer tous les documents.')}
<h3>Analyse du lettrage du logo {V('Observé')}</h3>
<div class="g3" style="gap:4mm">
 <div class="card" style="padding:4mm"><div style="height:38mm">{zoom('-10 130 170 180')}</div><div class="cap"><b>Empattements</b> : fins et évasés, raccordés en douceur au fût de la lettre.</div></div>
 <div class="card" style="padding:4mm"><div style="height:38mm">{zoom('875 130 400 180')}</div><div class="cap"><b>Contraste</b> : différence marquée entre pleins et déliés, axe des rondes légèrement incliné.</div></div>
 <div class="card" style="padding:4mm"><div style="height:38mm">{zoom('460 340 700 75')}</div><div class="cap"><b>CONSULTING</b> : mêmes formes à empattements, interlettrage très large.</div></div>
</div>
<div class="g2" style="margin-top:6mm">
 <div class="card gold">
  <h3>Identification de la police d’origine {AV('Non identifiée')}</h3>
  <p class="small">La police utilisée pour dessiner le logo n’a pas pu être identifiée avec certitude, et aucune information sur ce point ne figure sur le site. Elle appartient à la famille des capitales romaines à empattements, mais aucun nom ne peut être avancé sans preuve.</p>
  <p class="small" style="margin:0">Démarche conseillée : interroger le graphiste ou l’agence à l’origine du logo, ou soumettre le fichier haute définition à un service d’identification de polices. En attendant, <b>le lettrage du logo n’est jamais retapé</b> : on utilise uniquement les fichiers fournis.</p>
 </div>
 <div class="card">
  <h3>Polices déjà utilisées par le site {V()}</h3>
  <p class="small">Le code source de la page d’accueil charge les familles <b>EB Garamond</b> et <b>Poppins</b> depuis Google Fonts, ainsi que Roboto pour certains modules.</p>
  <p class="small" style="margin:0">Le système proposé reprend EB Garamond et Poppins. L’identité évolue ainsi dans la continuité de ce que les clients voient déjà en ligne.</p>
  {src('')}
 </div>
</div>
''', chap=CH, toc=(1, ('04', 'Le système typographique')))

ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 € % &amp; ( ) « » ’ ? !'
page(f'''
<div class="kicker">04 · Le système typographique</div>
<h2>Deux familles, deux rôles {PR()}</h2>
<div class="g2" style="gap:8mm;margin-top:4mm">
 <div>
  <div style="background:{BLUE};color:#fff;border-radius:1.6mm;padding:7mm 7mm 6mm;height:78mm;display:flex;flex-direction:column;justify-content:space-between">
   <div class="kicker" style="color:{GOLD}">Typographie principale · Titres</div>
   <div class="serif" style="font-size:58pt;line-height:.9">Aa</div>
   <div class="serif" style="font-size:22pt;line-height:1.1">EB Garamond</div>
  </div>
  <p class="serif" style="font-size:12pt;line-height:1.35;margin-top:4mm">{ALPHA}</p>
  <div style="display:flex;gap:5mm;margin-top:2mm" class="serif">
   <span style="font-size:13pt;font-weight:400">Regular</span><span style="font-size:13pt;font-weight:500">Medium</span><span style="font-size:13pt;font-weight:600">SemiBold</span><span style="font-size:13pt;font-style:italic">Italique</span></div>
  <ul class="l small" style="margin-top:4mm">
   <li>Titres, intertitres, citations, chiffres clés.</li>
   <li>Écho naturel aux empattements du logo, sans l’imiter.</li>
   <li>Licence SIL Open Font License 1.1 : usage commercial libre, intégration possible dans les PDF et sites.</li>
  </ul>
 </div>
 <div>
  <div style="background:#F5F7FB;color:{BLUE};border-radius:1.6mm;padding:7mm 7mm 6mm;height:78mm;display:flex;flex-direction:column;justify-content:space-between">
   <div class="kicker">Typographie secondaire · Textes</div>
   <div style="font-size:52pt;line-height:.9;font-weight:500">Aa</div>
   <div style="font-size:19pt;line-height:1.1;font-weight:500">Poppins</div>
  </div>
  <p style="font-size:9.6pt;line-height:1.5;margin-top:4mm">{ALPHA}</p>
  <div style="display:flex;gap:5mm;margin-top:2mm">
   <span style="font-size:10pt;font-weight:300">Light</span><span style="font-size:10pt;font-weight:400">Regular</span><span style="font-size:10pt;font-weight:500">Medium</span><span style="font-size:10pt;font-weight:600">SemiBold</span></div>
  <ul class="l small" style="margin-top:4mm">
   <li>Textes courants, tableaux, légendes, interfaces, réseaux sociaux.</li>
   <li>Lettres géométriques et nettes : l’aspect technologique de la marque.</li>
   <li>Licence SIL Open Font License 1.1.</li>
  </ul>
 </div>
</div>
<div class="card soft" style="margin-top:5mm;display:grid;grid-template-columns:1fr 1.2fr;gap:6mm;align-items:center">
 <div class="serif" style="font-size:22pt;line-height:1.15;color:{BLUE}">Maîtriser le risque, piloter la performance.</div>
 <div><p style="font-size:8.6pt;margin:0">L’association d’un titre en EB Garamond et d’un texte en Poppins donne le ton de la marque : la rigueur et l’élégance du conseil, la précision de la technologie. Exemple de composition, titre 22 pt, texte 8,6 pt.</p></div>
</div>
<div class="src">Licences : fichiers de polices distribués par Fontsource, licence « OFL-1.1 » déclarée dans les paquets @fontsource/eb-garamond et @fontsource/poppins (copie des licences jointe aux fichiers sources).</div>
''', chap=CH, toc=(2, 'Typographies principale et secondaire'))

H = [('Titre de couverture', 'EB Garamond Medium', '40 à 48 pt', '44 à 56 px', '1,0', 'serif', '24pt', 500),
     ('Titre de chapitre', 'EB Garamond Medium', '28 à 32 pt', '36 à 40 px', '1,1', 'serif', '19pt', 500),
     ('Intertitre', 'EB Garamond SemiBold', '16 à 18 pt', '24 px', '1,15', 'serif', '15pt', 600),
     ('Surtitre', 'Poppins SemiBold, capitales, interlettrage 25 %', '7 pt', '12 px', '1,3', 'sans', '7pt', 600),
     ('Texte courant', 'Poppins Light ou Regular', '9 à 10 pt', '16 px', '1,5', 'sans', '9pt', 300),
     ('Chiffre clé', 'EB Garamond Regular, or', '36 à 60 pt', '48 px', '1,0', 'serif', '24pt', 400),
     ('Légende, note', 'Poppins Regular, gris ardoise', '7 pt', '12 à 13 px', '1,45', 'sans', '7pt', 400)]
def sample(lbl, fam, size, w):
    f = "'EB Garamond'" if fam == 'serif' else 'Poppins'
    extra = 'text-transform:uppercase;letter-spacing:.25em;color:#C38706;' if lbl == 'Surtitre' else ''
    if lbl == 'Chiffre clé': extra = f'color:{GOLD};'
    txt = {'Surtitre': 'Gestion des risques', 'Chiffre clé': '4 pôles'}.get(lbl, lbl)
    return f'<span style="font-family:{f};font-size:{size};font-weight:{w};{extra}color:{"" if extra else BLUE}">{txt}</span>'
page(f'''
<div class="kicker">04 · Le système typographique</div>
<h2>Hiérarchie et applications {PR()}</h2>
<table class="t" style="margin-top:3mm">
 <tr><th style="width:34%">Aperçu</th><th>Police et graisse</th><th>Imprimé</th><th>Écran</th><th>Interligne</th></tr>
 {''.join(f'<tr><td style="padding:2.4mm 2mm">{sample(l, fam, s, w)}</td><td>{p}</td><td>{pr}</td><td>{sc}</td><td>{lh}</td></tr>' for l, p, pr, sc, lh, fam, s, w in H)}
</table>
<div class="g3" style="margin-top:6mm;gap:5mm">
 <div class="card"><h3>Règles de composition</h3><ul class="l small">
  <li>Texte aligné à gauche, jamais centré sur plus de trois lignes.</li>
  <li>Capitales réservées aux surtitres courts ; pas de titres entiers en capitales.</li>
  <li>Deux graisses au maximum par page en plus des titres.</li>
  <li>Le soulignement est remplacé par un filet or ou par la graisse.</li></ul></div>
 <div class="card"><h3>Documents imprimés</h3><ul class="l small">
  <li>Texte courant 9 à 10 pt, colonnes de 60 à 75 caractères.</li>
  <li>Texte en noir 100 % K ou en bleu institutionnel, jamais en or.</li>
  <li>Polices toujours incorporées dans les PDF transmis à l’imprimeur.</li></ul></div>
 <div class="card"><h3>Supports numériques</h3><ul class="l small">
  <li>Web : EB Garamond et Poppins via Google Fonts, comme sur le site actuel.</li>
  <li>Texte courant 16 px minimum, contraste conforme aux seuils WCAG.</li>
  <li>Réseaux sociaux : titres courts en EB Garamond, mentions en Poppins.</li></ul></div>
</div>
<div class="card gold" style="margin-top:5mm">
 <h3>Polices de substitution en bureautique {PR()}</h3>
 <p class="small" style="margin:0">Lorsqu’EB Garamond et Poppins ne peuvent pas être installées (poste partagé, document modifiable envoyé à un client), utiliser <span class="serif" style="font-family:Georgia;font-size:10pt;color:{BLUE}">Georgia</span> pour les titres et <span style="font-family:Arial;font-size:9pt;color:{BLUE}">Arial</span> pour les textes, deux polices présentes en standard sous Windows et macOS. Les modèles Word et PowerPoint indiquent les polices principales ; la substitution reste une solution de repli.</p>
</div>
''', chap=CH, toc=(2, 'Hiérarchie typographique et applications'))
