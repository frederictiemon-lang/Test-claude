import json, re, os, sys
import cairosvg
from reportlab.pdfgen import canvas
from reportlab.lib.colors import CMYKColor
J=json.load(open(sys.argv[1])); OUT=sys.argv[2]
P=J['paths']; I=J['info']
ox,oy,x1,y1=I['bbox_all']; W=x1-ox; H=y1-oy
BLUE='#012D84'; GOLD='#C38706'; WHITE='#FFFFFF'; BLACK='#000000'
num=re.compile(r'[MLCZ]|-?\d*\.?\d+')
def shift(d,dx,dy):
    out=[]; xy=0
    for t in num.findall(d):
        if t in 'MLCZ': out.append(t); xy=0; continue
        v=float(t)+(dx if xy==0 else dy); xy^=1; out.append(f'{v:.2f}')
    s=' '.join(out); return re.sub(r'([MLCZ]) ',r'\1',s)
# letter metrics (cap height X measured on R: lettres points with x<370)
pts=[]  # recompute from path numbers of lettres with x<370
t=num.findall(P['lettres']); vals=[float(v) for v in t if v not in 'MLCZ']
xy=list(zip(vals[0::2],vals[1::2])); R=[p for p in xy if p[0]<370]
capR=(min(p[1] for p in R),max(p[1] for p in R)); X=capR[1]-capR[0]
meta={'W':W,'H':H,'X':X,'capR':capR,'ratio':W/H}
def comp(name,fill,dx=0,dy=0):
    return f'<path id="{name}" fill="{fill}" d="{shift(P[name],-ox+dx,-oy+dy)}"/>'
def svg(w,h,body,title,bg=None):
    b=f'<rect width="{w:.2f}" height="{h:.2f}" fill="{bg}"/>' if bg else ''
    return (f'<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" width="{w:.2f}" height="{h:.2f}">\n'
            f'<title>{title}</title>\n{b}{body}\n</svg>\n')
def logo(letters,phare,consult,dx=0,dy=0):
    return ''.join([comp('phare',phare,dx,dy),comp('lettres',letters,dx,dy),comp('lettre_i',letters,dx,dy),comp('consulting',consult,dx,dy)])
m=X/2  # clear space
V={}
V['01_logo_principal']=svg(W,H,logo(BLUE,GOLD,GOLD),'Risklogics Consulting, logo principal')
V['02_logo_sur-fond-bleu']=svg(W+2*m,H+2*m,logo(WHITE,GOLD,GOLD,m,m),'Risklogics Consulting, logo sur fond bleu',BLUE)
V['03_logo_sur-fond-noir']=svg(W+2*m,H+2*m,logo(WHITE,GOLD,GOLD,m,m),'Risklogics Consulting, logo sur fond noir',BLACK)
V['04_logo_mono-bleu']=svg(W,H,logo(BLUE,BLUE,BLUE),'Risklogics Consulting, monochrome bleu')
V['05_logo_mono-dore']=svg(W,H,logo(GOLD,GOLD,GOLD),'Risklogics Consulting, monochrome dore')
V['06_logo_noir']=svg(W,H,logo(BLACK,BLACK,BLACK),'Risklogics Consulting, noir et blanc')
V['07_logo_blanc-inverse']=svg(W,H,logo(WHITE,WHITE,WHITE),'Risklogics Consulting, version inversee blanche')
V['07b_logo_couleur-fond-fonce']=svg(W,H,logo(WHITE,GOLD,GOLD),'Risklogics Consulting, couleur pour fond fonce')
px0,py0,px1,py1=I['bbox_phare']; pw,ph=px1-px0,py1-py0
def sym(fill,bg=None,title='Symbole phare'):
    return svg(pw,ph,f'<path fill="{fill}" d="{shift(P["phare"],-px0,-py0)}"/>',title,bg)
V['08_symbole_phare']=sym(GOLD,title='Risklogics Consulting, symbole phare')
V['08b_symbole_phare_bleu']=sym(BLUE,title='Risklogics Consulting, symbole phare bleu')
V['08c_symbole_phare_blanc']=sym(WHITE,title='Risklogics Consulting, symbole phare blanc')
V['08d_symbole_phare_noir']=sym(BLACK,title='Risklogics Consulting, symbole phare noir')
# avatar squares
side=max(pw,ph)*1.55
def avatar(fill,bg):
    dx=(side-pw)/2; dy=(side-ph)/2
    return svg(side,side,f'<path fill="{fill}" d="{shift(P["phare"],-px0+dx,-py0+dy)}"/>','Risklogics Consulting, avatar',bg)
V['08e_avatar_fond-bleu']=avatar(GOLD,BLUE)
V['08f_avatar_fond-blanc']=avatar(GOLD,WHITE)
# vertical (proposition): phare centered above the block (letters + consulting), same scale
bx0=I['bbox_lettres'][0]; bx1=I['bbox_lettres'][2]; btop=I['bbox_lettres'][1]
gap=X/2
cx_block=(bx0+bx1)/2; cx_ph=(px0+px1)/2
vh=ph+gap+(y1-btop); vw=bx1-bx0
def vertical(letters,ph_fill,cons,bg=None,pad=0):
    body=(f'<path fill="{ph_fill}" d="{shift(P["phare"],-px0+(vw-pw)/2+pad,-py0+pad)}"/>'
          f'<path fill="{letters}" d="{shift(P["lettres"],-bx0+pad,-btop+ph+gap+pad)}"/>'
          f'<path fill="{letters}" d="{shift(P["lettre_i"],-bx0+pad,-btop+ph+gap+pad)}"/>'
          f'<path fill="{cons}" d="{shift(P["consulting"],-bx0+pad,-btop+ph+gap+pad)}"/>')
    return svg(vw+2*pad,vh+2*pad,body,'Risklogics Consulting, version verticale (proposition)',bg)
V['10_logo_vertical_PROPOSITION']=vertical(BLUE,GOLD,GOLD)
V['10b_logo_vertical_fond-fonce_PROPOSITION']=vertical(WHITE,GOLD,GOLD)
for d in ('svg','png','pdf'): os.makedirs(f'{OUT}/{d}',exist_ok=True)
for k,s in V.items():
    fn=f'Risklogics_{k}'
    open(f'{OUT}/svg/{fn}.svg','w').write(s)
    vb=[float(v) for v in re.search(r'viewBox="([^"]+)"',s).group(1).split()]
    if k.startswith('08e') or k.startswith('08f'):
        sizes=[1024]
    elif k.startswith('08'):
        sizes=[512,2048]
    else:
        sizes=[800,4000]
    for w in sizes:
        cairosvg.svg2png(bytestring=s.encode(),write_to=f'{OUT}/png/{fn}_{w}px.png',output_width=w)
    cairosvg.svg2pdf(bytestring=s.encode(),write_to=f'{OUT}/pdf/{fn}_RVB.pdf')
# CMYK print PDFs with explicit values (ICC Artifex SWOP, relative colorimetric)
CB=CMYKColor(1.00,0.90,0.18,0.24); CG=CMYKColor(0.23,0.49,1.00,0.05); CK=CMYKColor(0,0,0,1)
def rl_path(c,d,dx,dy,Ht):
    p=c.beginPath(); t=num.findall(d); i=0; cmd=None
    def g(k): return float(t[i+k])
    while i<len(t):
        if t[i] in 'MLCZ': cmd=t[i]; i+=1
        if cmd=='Z': p.close(); continue
        if cmd=='M': p.moveTo(g(0)+dx,Ht-(g(1)+dy)); i+=2; cmd='L'; continue
        if cmd=='L': p.lineTo(g(0)+dx,Ht-(g(1)+dy)); i+=2; continue
        if cmd=='C': p.curveTo(g(0)+dx,Ht-(g(1)+dy),g(2)+dx,Ht-(g(3)+dy),g(4)+dx,Ht-(g(5)+dy)); i+=6; continue
    return p
def cmyk_pdf(name,cols):
    c=canvas.Canvas(f'{OUT}/pdf/Risklogics_{name}_CMJN.pdf',pagesize=(W,H))
    c.setTitle('Risklogics Consulting '+name); c.setAuthor('Risklogics Consulting')
    for part,col in zip(('phare','lettres','lettre_i','consulting'),cols):
        c.setFillColor(col); c.drawPath(rl_path(c,P[part],-ox,-oy,H),stroke=0,fill=1,fillMode=1)
    c.showPage(); c.save()
cmyk_pdf('01_logo_principal',(CG,CB,CB,CG))
cmyk_pdf('04_logo_mono-bleu',(CB,CB,CB,CB))
cmyk_pdf('05_logo_mono-dore',(CG,CG,CG,CG))
cmyk_pdf('06_logo_noir',(CK,CK,CK,CK))
json.dump(meta,open(f'{OUT}/../logo_metrics.json','w'),indent=1)
print(meta)
