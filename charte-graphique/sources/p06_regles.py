from base import *

CH = '06 · Les règles d’utilisation'
inner = logo_inner('01_logo_principal')
def part(n):
    return re.search(rf'<path id="{n}" fill="[^"]+" d="([^"]+)"', inner).group(1)
I = LP['info']
phx = I['bbox_phare'][2] - OX
recompose = (f'<svg viewBox="-20 -20 {LW+420} {LH+40}" style="width:86%">'
             f'<path fill="{BLUE}" d="{part("lettres")}"/><path fill="{BLUE}" d="{part("lettre_i")}"/>'
             f'<path fill="{GOLD}" d="{part("consulting")}"/><g transform="translate({LW-phx+120},0)"><path fill="{GOLD}" d="{part("phare")}"/></g></svg>')
retype = (f'<div style="position:relative;width:86%"><svg viewBox="0 0 {LW} {LH}" style="width:100%;display:block">'
          f'<path fill="{GOLD}" d="{part("phare")}"/><path fill="{BLUE}" d="{part("lettres")}"/><path fill="{BLUE}" d="{part("lettre_i")}"/></svg>'
          f'<div style="position:absolute;left:30%;bottom:-1%;font-family:Poppins;font-weight:700;font-size:8.5pt;color:{GOLD};letter-spacing:.05em">Consulting</div></div>')
busy = svg_wrap(100, 60, '<rect width="100" height="60" fill="#7A8AA8"/>' + network(100, 60, n=60, seed=4, color='#fff', op=.7, r=1.2, k=3, sw=.6) + waves(100, 60, n=8, color=GOLD, op=.9, sw=1.2, amp=5, y0=10, gap=6))
def dont(content, label, bg='#fff', border=True):
    b = f'border:.5pt solid {LINE};' if border else ''
    return f'<div><div class="tile" style="height:30mm;background:{bg};{b}"><div class="x">✕</div>{content}</div><div class="cap">{label}</div></div>'
L = lambda st='', name='01_logo_principal', w='80%': img(name, f'width:{w};{st}')
page(f'''
{chapter_head('06', 'Les règles d’utilisation', 'Le logo est un dessin fini. Toute intervention, même légère, l’affaiblit. Voici les erreurs les plus fréquentes, à ne jamais reproduire.')}
<h3>Interdits sur le logo</h3>
<div class="g4" style="gap:4mm">
 {dont(L('transform:scaleX(1.25)', w='70%'), '<b>Déformer</b> : étirer ou écraser le logo.')}
 {dont(L('transform:rotate(-12deg)', w='72%'), '<b>Pivoter</b> ou incliner le logo.')}
 {dont(L('filter:hue-rotate(150deg) saturate(1.4)'), '<b>Changer les couleurs</b> hors des versions prévues.')}
 {dont(L('filter:drop-shadow(1.2mm 1.2mm 1mm rgba(0,0,0,.55))'), '<b>Ajouter des effets</b> : ombre, relief, lueur, dégradé.')}
 {dont(recompose, '<b>Recomposer</b> : déplacer, isoler ou réassembler les éléments.')}
 {dont(retype, '<b>Retaper</b> une partie du logo dans une autre police.')}
 {dont(L(), '<b>Bleu sur fond bleu</b> : utiliser la version prévue pour fond foncé.', bg=BLUE, border=False)}
 {dont(L('opacity:.35'), '<b>Rendre transparent</b> ou délaver le logo.')}
 {dont(f'<div style="position:absolute;inset:0">{busy}</div><div style="position:relative;width:80%">{L(w="100%")}</div>', '<b>Fond chargé</b> : motif ou image qui concurrence le logo.', border=False)}
 {dont(f'<div style="position:absolute;left:-28%;width:95%">{L(w="100%")}</div>', '<b>Recadrer</b> ou faire sortir le logo du support.')}
 {dont(f'<div style="width:78%;position:relative">{L(w="100%")}<div style="position:absolute;right:-2mm;top:-3.6mm;font-size:6pt;color:{INK};font-weight:600">Expertise depuis toujours</div></div>', '<b>Coller un texte</b> dans la zone de protection.')}
 {dont(f'<div style="border:1.2pt solid {GOLD};border-radius:3mm;padding:2.5mm 3mm;width:84%">{L(w="100%")}</div>', '<b>Encadrer</b> le logo d’un filet ou d’une forme.')}
</div>
''', chap=CH, toc=(1, ('06', 'Les règles d’utilisation')))

def photo(kind):
    if kind == 'dark':
        return ('<div style="position:absolute;inset:0;background:radial-gradient(circle at 75% 30%,#3A5FA8 0,#0B1E44 45%,#050C1C 100%)"></div>'
                f'<div style="position:absolute;inset:0;opacity:.55">{svg_wrap(100, 60, network(100, 60, n=26, seed=9, color="#9DB4E6", op=.6, r=.8, sw=.3))}</div>')
    if kind == 'light':
        return ('<div style="position:absolute;inset:0;background:linear-gradient(120deg,#F4F5F7 0,#E7EAF0 55%,#C9CFDA 100%)"></div>'
                '<div style="position:absolute;right:-8%;top:-20%;width:55%;height:140%;background:radial-gradient(ellipse at center,#AFB8C8 0,rgba(175,184,200,0) 70%)"></div>')
    return ('<div style="position:absolute;inset:0;background:linear-gradient(90deg,#8C6A3B,#5F7790 30%,#B98C4A 55%,#46607E 80%,#9AA6B4)"></div>'
            f'<div style="position:absolute;inset:0;opacity:.8">{svg_wrap(100, 60, network(100, 60, n=50, seed=5, color="#fff", op=.6, r=1, k=3, sw=.5))}</div>')
def ph(kind, logo, ok, label, place='left:8%;bottom:12%;width:52%', extra=''):
    mark = '<div class="ok">✓</div>' if ok else '<div class="x">✕</div>'
    return (f'<div><div class="tile" style="height:46mm;justify-content:flex-start;align-items:flex-start">{photo(kind)}{extra}'
            f'<div style="position:absolute;{place}">{img(logo, "width:100%")}</div>{mark}</div><div class="cap">{label}</div></div>')
page(f'''
<div class="kicker">06 · Les règles d’utilisation</div>
<h2>Fonds, photographies et lisibilité</h2>
<p class="small muted" style="max-width:160mm">Le logo se pose sur une zone calme et contrastée de l’image. Si aucune zone ne convient, on utilise un cartouche blanc ou bleu plutôt que de forcer la lecture.</p>
<div class="g2" style="gap:5mm;margin-top:4mm">
 {ph('dark', '07b_logo_couleur-fond-fonce', True, '<b>Photo sombre</b> : version pour fond foncé (lettres blanches) sur une zone peu chargée.')}
 {ph('light', '01_logo_principal', True, '<b>Photo claire</b> : logo principal sur la partie la plus claire et la plus unie.')}
 {ph('busy', '01_logo_principal', False, '<b>Photo contrastée et chargée</b> : le nom et les rayons se perdent dans l’image.')}
 {ph('busy', '01_logo_principal', True, '<b>Cartouche blanc</b> : solution de repli sur une image chargée. Marges du cartouche au moins égales à X/2.', place='left:6%;bottom:10%;width:46%', extra=f'<div style="position:absolute;left:3%;bottom:4%;width:52%;height:34%;background:#fff;border-radius:.6mm"></div>')}
</div>
<p class="tiny" style="margin-top:2mm">Visuels simulés pour la démonstration : aucune photographie de l’entreprise n’a été fournie.</p>
<div class="g3" style="margin-top:5mm;gap:5mm">
 <div class="card"><h3>Respect des proportions</h3><p class="small" style="margin:0">Toujours redimensionner en gardant le rapport {M['ratio']:.2f} : 1. Dans les logiciels, maintenir la touche Maj enfoncée ou verrouiller les proportions.</p></div>
 <div class="card"><h3>Gestion des marges</h3><p class="small" style="margin:0">Zone de protection de X/2 au minimum, distance au bord du support au moins égale à la marge du document.</p></div>
 <div class="card"><h3>Lisibilité</h3><p class="small" style="margin:0">Contraste suffisant entre le logo et son fond (3 : 1 au minimum pour un élément graphique) et respect des tailles minimales.</p></div>
</div>
''', chap=CH, toc=(2, 'Fonds, photographies et lisibilité'))

page(f'''
<div class="kicker">06 · Les règles d’utilisation</div>
<h2>Règles pour l’impression {PR()}</h2>
<p class="small muted" style="max-width:165mm">Ces recommandations sont des bonnes pratiques de fabrication. Les valeurs techniques (profil colorimétrique, fonds perdus, format de fichier) sont à confirmer avec chaque imprimeur avant production.</p>
<table class="t" style="margin-top:4mm">
 <tr><th style="width:26%">Sujet</th><th>Règle</th></tr>
 <tr><td><b>Fichier du logo</b></td><td>Toujours le fichier vectoriel fourni (PDF CMJN ou SVG), jamais une image copiée depuis un site ou un document Word.</td></tr>
 <tr><td><b>Couleurs</b></td><td>Quadrichromie avec les valeurs CMJN de la charte, recalculées si besoin avec le profil de l’imprimeur. En ton direct, choisir les références Pantone sur nuancier physique puis les inscrire dans la charte.</td></tr>
 <tr><td><b>Bon à tirer</b></td><td>Un BAT contractuel pour chaque nouveau papier ou procédé : l’or et le bleu changent sensiblement entre papier couché et papier non couché.</td></tr>
 <tr><td><b>Textes</b></td><td>Texte courant en noir 100 % K ou en bleu institutionnel. Pas de texte courant en or ni en blanc sur or.</td></tr>
 <tr><td><b>Petits formats</b></td><td>Logo complet à 50 mm de large au minimum ; en dessous, symbole seul (12 mm de haut minimum) ou essai préalable. Les rayons sont le détail le plus fragile.</td></tr>
 <tr><td><b>Images</b></td><td>Photographies à 300 ppp à la taille d’impression, converties en CMJN par l’imprimeur ou avec son profil.</td></tr>
 <tr><td><b>Fichiers d’impression</b></td><td>PDF haute définition avec polices incorporées, traits de coupe et fonds perdus (3 mm sont couramment demandés). Format PDF/X à confirmer avec l’imprimeur.</td></tr>
 <tr><td><b>Dorure et marquage</b></td><td>La dorure à chaud utilise la version monochrome dorée ; la gravure et le tampon la version noire. Faire un essai, la finesse des rayons limitant la réduction.</td></tr>
 <tr><td><b>Textile et objets</b></td><td>Broderie et sérigraphie : version monochrome ou blanche, taille validée sur échantillon. Le symbole seul est souvent plus adapté aux petites surfaces.</td></tr>
</table>
<div class="card gold" style="margin-top:6mm">
 <h3>Avant chaque impression, vérifier</h3>
 <div class="g2" style="gap:4mm"><ul class="l small" style="margin:0">
  <li>La bonne version du logo pour le fond utilisé.</li><li>Les proportions intactes et la zone de protection libre.</li>
  <li>La taille minimale respectée.</li><li>Les couleurs en CMJN, sans RVB résiduel.</li></ul>
 <ul class="l small" style="margin:0">
  <li>Les polices incorporées dans le PDF.</li><li>Les fonds perdus et traits de coupe présents.</li>
  <li>Les coordonnées à jour et identiques sur tous les supports.</li><li>Le BAT validé par écrit.</li></ul></div>
</div>
''', chap=CH, toc=(2, 'Règles pour l’impression'))
