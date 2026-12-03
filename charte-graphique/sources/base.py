"""Socle commun de la charte : styles, composants, motifs et icônes."""
import json, math, random, re, os

HERE = os.path.dirname(os.path.abspath(__file__))
LOGO = '../logos/svg/'
BLUE, GOLD, WHITE, BLACK = '#012D84', '#C38706', '#FFFFFF', '#000000'
NAVY = '#011E5A'      # bleu nuit (proposition)
VOILE = '#E6EAF3'     # bleu voile, 10 % du bleu (proposition)
SABLE = '#F6EDDA'     # or clair, 15 % de l'or (proposition)
INK = '#1F2430'       # texte courant (proposition)
GREY = '#6B7280'      # texte secondaire (proposition)
LINE = '#E3E6EC'      # filets (proposition)

M = json.load(open(os.path.join(HERE, 'logo_metrics.json')))
LP = json.load(open(os.path.join(HERE, 'logo_paths.json')))
X = M['X']; LW = M['W']; LH = M['H']
OX, OY = LP['info']['bbox_all'][:2]

def logo_inner(name):
    s = open(os.path.join(HERE, LOGO, f'Risklogics_{name}.svg')).read()
    return re.search(r'<svg[^>]*>(.*)</svg>', s, re.S).group(1)

def img(name, style='', cls=''):
    return f'<img class="{cls}" src="{LOGO}Risklogics_{name}.svg" style="{style}" alt="">'

FONTS = ''.join(
    f"@font-face{{font-family:'{fam}';src:url('fonts/{file}') format('woff2');font-weight:{w};font-style:{st}}}"
    for fam, file, w, st in [
        ('EB Garamond', 'eb-garamond-latin-400-normal.woff2', 400, 'normal'),
        ('EB Garamond', 'eb-garamond-latin-400-italic.woff2', 400, 'italic'),
        ('EB Garamond', 'eb-garamond-latin-500-normal.woff2', 500, 'normal'),
        ('EB Garamond', 'eb-garamond-latin-500-italic.woff2', 500, 'italic'),
        ('EB Garamond', 'eb-garamond-latin-600-normal.woff2', 600, 'normal'),
        ('EB Garamond', 'eb-garamond-latin-600-italic.woff2', 600, 'italic'),
        ('EB Garamond', 'eb-garamond-latin-700-normal.woff2', 700, 'normal'),
        ('Poppins', 'poppins-latin-300-normal.woff2', 300, 'normal'),
        ('Poppins', 'poppins-latin-400-normal.woff2', 400, 'normal'),
        ('Poppins', 'poppins-latin-500-normal.woff2', 500, 'normal'),
        ('Poppins', 'poppins-latin-600-normal.woff2', 600, 'normal'),
        ('Poppins', 'poppins-latin-700-normal.woff2', 700, 'normal'),
    ])

CSS = FONTS + """
@page{size:210mm 297mm;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:'Poppins',sans-serif;font-weight:300;color:#1F2430;font-size:8.6pt;line-height:1.55;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;break-after:page;padding:24mm 18mm 22mm;background:#fff}
.page:last-child{page-break-after:auto}
.rh{position:absolute;top:10mm;left:18mm;right:18mm;display:flex;justify-content:space-between;font-size:6.2pt;letter-spacing:.2em;text-transform:uppercase;color:#6B7280;font-weight:500}
.rh b{color:#012D84;font-weight:600}
.rf{position:absolute;bottom:9mm;left:18mm;right:18mm;display:flex;justify-content:space-between;align-items:center;font-size:6.6pt;color:#6B7280;border-top:.5pt solid #E3E6EC;padding-top:2.6mm}
.rf .n{color:#012D84;font-weight:600;font-size:8pt}
.rf .n:before{content:'';display:inline-block;width:6mm;height:.8pt;background:#C38706;vertical-align:middle;margin-right:2.5mm}
.dark .rh,.dark .rf{color:rgba(255,255,255,.65);border-color:rgba(255,255,255,.18)}
.dark .rh b,.dark .rf .n{color:#fff}
h1,h2,h3,h4{margin:0}
.kicker{font-size:6.8pt;letter-spacing:.28em;text-transform:uppercase;color:#C38706;font-weight:600;margin-bottom:2mm}
.chapno{font-family:'EB Garamond';font-weight:400;font-size:64pt;line-height:.9;color:#C38706}
h1.chap{font-family:'EB Garamond';font-weight:500;font-size:29pt;line-height:1.08;color:#012D84;margin:1mm 0 4mm}
h2{font-family:'EB Garamond';font-weight:600;font-size:16.5pt;line-height:1.15;color:#012D84;margin:0 0 3mm}
h3{font-size:7.2pt;letter-spacing:.16em;text-transform:uppercase;color:#012D84;font-weight:600;margin:5mm 0 2mm}
h3:first-child{margin-top:0}
h4{font-size:8.4pt;color:#012D84;font-weight:600;margin:0 0 1mm}
p{margin:0 0 2.4mm}
b,strong{font-weight:500;color:#011E5A}
.lead{font-family:'EB Garamond';font-size:12.5pt;line-height:1.42;color:#1F2430;font-weight:400}
.rule{width:14mm;height:1pt;background:#C38706;margin:3mm 0 5mm}
.muted{color:#6B7280}
.small{font-size:7.2pt;line-height:1.5}
.tiny{font-size:6.4pt;line-height:1.45;color:#6B7280}
.quote{border-left:1.6pt solid #C38706;padding:1mm 0 1mm 4mm;font-family:'EB Garamond';font-size:12pt;line-height:1.4;color:#011E5A;margin:0 0 2mm}
.src{font-size:6.2pt;color:#6B7280;margin-top:1mm;letter-spacing:.02em}
.badge{display:inline-block;font-size:5.6pt;letter-spacing:.14em;text-transform:uppercase;padding:.5mm 1.8mm;border-radius:.8mm;font-weight:600;vertical-align:middle;line-height:1.5}
.bv{background:#E6EAF3;color:#012D84}
.bp{background:#F6EDDA;color:#7A5404}
.ba{background:#F9E3E3;color:#9B2226}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:7mm}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}
.card{border:.5pt solid #E3E6EC;border-radius:1.6mm;padding:4mm 4.2mm;background:#fff}
.card.soft{background:#F5F7FB;border-color:#F5F7FB}
.card.gold{border-top:1.4pt solid #C38706}
table.t{width:100%;border-collapse:collapse;font-size:7.2pt;line-height:1.4}
table.t th{text-align:left;background:#012D84;color:#fff;font-weight:500;padding:1.6mm 2mm;font-size:6.6pt;letter-spacing:.06em}
table.t td{border-bottom:.5pt solid #E3E6EC;padding:1.5mm 2mm;vertical-align:top}
table.t tr:nth-child(even) td{background:#FAFBFD}
ul.l{margin:0 0 2mm;padding:0;list-style:none}
ul.l li{position:relative;padding-left:4mm;margin-bottom:1.1mm}
ul.l li:before{content:'';position:absolute;left:0;top:1.9mm;width:1.6mm;height:.7pt;background:#C38706}
.tile{border-radius:1.4mm;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.cap{font-size:6.6pt;color:#6B7280;margin-top:1.6mm;line-height:1.45}
.cap b{color:#012D84}
.desk{background:linear-gradient(160deg,#EEF0F4,#DADDE4);border-radius:1.6mm;position:relative;overflow:hidden}
.shadow{box-shadow:0 1.2mm 3mm rgba(10,20,50,.18),0 .2mm .6mm rgba(10,20,50,.12)}
.mock-note{position:absolute;right:2.5mm;bottom:2mm;font-size:5.4pt;letter-spacing:.12em;text-transform:uppercase;color:rgba(31,36,48,.45)}
.dark .mock-note{color:rgba(255,255,255,.5)}
.x{position:absolute;top:2mm;right:2mm;width:5mm;height:5mm;border-radius:50%;background:#9B2226;color:#fff;font-size:7pt;font-weight:600;display:flex;align-items:center;justify-content:center}
.ok{position:absolute;top:2mm;right:2mm;width:5mm;height:5mm;border-radius:50%;background:#1E7A55;color:#fff;font-size:7pt;font-weight:600;display:flex;align-items:center;justify-content:center}
.serif{font-family:'EB Garamond'}
"""

PAGES = []          # (title_for_toc or None, chapter_label, html, opts)

def page(body, chap='', toc=None, dark=False, bg='#fff', bare=False, cls=''):
    PAGES.append(dict(body=body, chap=chap, toc=toc, dark=dark, bg=bg, bare=bare, cls=cls))

def chapter_head(no, title, intro=''):
    return (f'<div class="chapno">{no}</div><h1 class="chap">{title}</h1><div class="rule"></div>'
            + (f'<p class="lead" style="max-width:150mm">{intro}</p>' if intro else ''))

V = lambda s='Vérifié': f'<span class="badge bv">{s}</span>'
PR = lambda s='Proposition': f'<span class="badge bp">{s}</span>'
AV = lambda s='À valider': f'<span class="badge ba">{s}</span>'
SITE = 'risklogicsconsult.com'
def src(path):
    return f'<div class="src">Source : {SITE}/{path} (consulté le 3 décembre 2026)</div>'

# ---------------------------------------------------------------- motifs
def svg_wrap(w, h, inner, style=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" preserveAspectRatio="xMidYMid slice" style="display:block;width:100%;height:100%;{style}">{inner}</svg>'

def network(w, h, n=40, seed=3, color=GOLD, op=.55, r=1.6, k=2, sw=.5):
    rnd = random.Random(seed)
    pts = [(rnd.uniform(0, w), rnd.uniform(0, h)) for _ in range(n)]
    out = []
    seen = set()
    for i, p in enumerate(pts):
        d = sorted(((math.dist(p, q), j) for j, q in enumerate(pts) if j != i))[:k]
        for _, j in d:
            key = tuple(sorted((i, j)))
            if key in seen: continue
            seen.add(key)
            q = pts[j]
            out.append(f'<line x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{q[0]:.1f}" y2="{q[1]:.1f}" stroke="{color}" stroke-width="{sw}" opacity="{op*.7:.2f}"/>')
    for p in pts:
        out.append(f'<circle cx="{p[0]:.1f}" cy="{p[1]:.1f}" r="{r}" fill="{color}" opacity="{op:.2f}"/>')
    return ''.join(out)

def beam(w, h, ox, oy, color=GOLD, op=.5, sw=.6, angles=(-17, -8, 8, 17), length=None):
    L = length or (w + h) * 1.2
    out = []
    for a in angles:
        t = math.radians(a)
        out.append(f'<line x1="{ox}" y1="{oy}" x2="{ox + L*math.cos(t):.1f}" y2="{oy + L*math.sin(t):.1f}" stroke="{color}" stroke-width="{sw}" opacity="{op}"/>')
    return ''.join(out)

def waves(w, h, n=6, color=GOLD, op=.5, sw=.6, amp=6, y0=None, gap=7, phase=0):
    out = []
    y0 = h * .6 if y0 is None else y0
    for i in range(n):
        y = y0 + i * gap
        d = f'M0 {y:.1f}'
        seg = w / 4
        for s in range(4):
            x = s * seg
            sgn = 1 if (s + i + phase) % 2 == 0 else -1
            d += f' C{x+seg*.35:.1f} {y-amp*sgn:.1f} {x+seg*.65:.1f} {y-amp*sgn:.1f} {x+seg:.1f} {y:.1f}'
        out.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{sw}" opacity="{op*(1-i/(n+2)):.2f}"/>')
    return ''.join(out)

def dotgrid(w, h, step=6, color=BLUE, op=.18, r=.5):
    out = []
    y = step / 2
    while y < h:
        x = step / 2
        while x < w:
            out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{color}" opacity="{op}"/>')
            x += step
        y += step
    return ''.join(out)

# ---------------------------------------------------------------- icônes (grille 24, trait 1,5)
ICONS = {
 'Cartographie des risques': '<path d="M3 3h18v18H3z M9 3v18 M15 3v18 M3 9h18 M3 15h18"/><path d="M15 3h6v6h-6z" fill="currentColor" stroke="none" opacity=".35"/>',
 'Évaluation des risques': '<path d="M4 17a8 8 0 0 1 16 0"/><path d="M12 17l4.5-5.5"/><circle cx="12" cy="17" r="1.3"/><path d="M6.3 11.3l1.2 1 M12 9v1.5 M17.7 11.3l-1.2 1"/>',
 'Maîtrise des risques': '<path d="M12 3l7 3v5.2c0 4.4-3 7.8-7 9.8-4-2-7-5.4-7-9.8V6z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>',
 'Continuité d’activité': '<path d="M19.5 13a7.5 7.5 0 0 1-13.4 4.1 M4.5 11a7.5 7.5 0 0 1 13.4-4.1"/><path d="M18.3 3.2v3.9h-3.9 M5.7 20.8v-3.9h3.9"/>',
 'Pilotage de la performance': '<path d="M4 4v16h16"/><path d="M7.5 15.5l3.8-3.8 3 3 5-5.7"/><path d="M15.8 9h3.5v3.5"/>',
 'Processus métier': '<path d="M3 5h6v4H3z M15 5h6v4h-6z M9 15h6v4H9z"/><path d="M9 7h6 M6 9v3h12V9 M12 12v3"/>',
 'Analyse de données': '<path d="M3 20h18"/><path d="M6 20v-6 M10.5 20V8 M15 20v-9 M19.5 20V5"/>',
 'Modélisation statistique': '<path d="M3 19h18"/><path d="M3.5 18.5c3 0 4.5-12 8.5-12s5.5 12 8.5 12"/><path d="M12 7v12" stroke-dasharray="1.5 1.5"/>',
 'Intelligence artificielle': '<circle cx="5" cy="6" r="1.8"/><circle cx="5" cy="18" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="6" r="1.8"/><circle cx="19" cy="18" r="1.8"/><path d="M6.5 7l4 4 M6.5 17l4-4 M13.5 11l4-4 M13.5 13l4 4 M5 7.8v8.4 M19 7.8v8.4"/>',
 'Audit des SI': '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.4 15.4L21 21"/><path d="M7.8 10.6l1.9 1.9 3.3-3.4"/>',
 'Cybersécurité': '<path d="M6 11h12v9.5H6z"/><path d="M8.6 11V8a3.4 3.4 0 0 1 6.8 0v3"/><path d="M12 14.6v2.6"/>',
 'Formation': '<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.6v4.4c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3v-4.4 M21.5 9.5v5"/>',
}
def icon(name, size='9mm', color=BLUE, sw=1.5):
    return (f'<svg viewBox="0 0 24 24" style="width:{size};height:{size};color:{color};display:block" fill="none" '
            f'stroke="currentColor" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{ICONS[name]}</svg>')
