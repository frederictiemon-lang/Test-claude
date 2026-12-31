"""Affiche de voeux KCS 2027. Usage : python3 build.py <logo source>"""
import sys, math, subprocess, os
from PIL import Image, ImageChops
here=os.path.dirname(os.path.abspath(__file__))
if len(sys.argv)>1:
    im=Image.open(sys.argv[1]).convert('RGB')
    im=im.point(lambda v:255 if v>246 else v)
    box=ImageChops.difference(im,Image.new('RGB',im.size,(255,)*3)).point(lambda v:255 if v>40 else 0).getbbox()
    im.crop(box).save(here+'/logo.png')
PW,PH=297,420
BLUE,ORANGE,NAVY='#2261FE','#FD6236','#0B1A3B'
M=16; T=37.0; G=T*40/146          # interstice du logo
W=(PW-2*M-G)/2; H=133; Y1=17; Y2=Y1+H+G; HOR=Y2+H
R=T*113/146                       # rayon median du coude du logo
def two(x,y,c):
    # ruban : barre haute, coude du logo, diagonale, base
    cx=W-R-T/2; cy=T/2+R; ri=R-T/2
    lo,hi=math.radians(95),math.radians(170)
    def foot(a): # x du bord gauche de la diagonale a y=H
        px,py=cx+ri*math.sin(a),cy-ri*math.cos(a)
        return px+(H-py)*math.cos(a)/math.sin(a)
    for _ in range(60):
        m=(lo+hi)/2
        if foot(m)>0: lo=m
        else: hi=m
    a=lo; s,k=math.sin(a),math.cos(a); ro=R+T/2
    ox,oy=cx+ro*s,cy-ro*k; ix,iy=cx+ri*s,cy-ri*k
    cot=k/s
    bx=ox+(H-T-oy)*cot
    lx=ix+(H-iy)*cot
    d=f'M0 0H{cx}A{ro} {ro} 0 0 1 {ox} {oy}L{bx} {H-T}H{W}V{H}H{lx}L{ix} {iy}A{ri} {ri} 0 0 0 {cx} {T}H0Z'
    return f'<path transform="translate({x} {y})" d="{d}" fill="{c}"/>'
def zero(x,y):
    # deux demi-anneaux, bleu et orange, separes par l'interstice du K
    ro=R+T/2+9; ri=ro-T; h=(H-G)/2
    up=f'M0 {h}V{ro}A{ro} {ro} 0 0 1 {ro} 0H{W-ro}A{ro} {ro} 0 0 1 {W} {ro}V{h}H{W-T}V{ro}A{ri} {ri} 0 0 0 {W-ro} {T}H{ro}A{ri} {ri} 0 0 0 {T} {ro}V{h}Z'
    return (f'<path transform="translate({x} {y})" d="{up}" fill="{BLUE}"/>'
            f'<path transform="translate({x} {y+H}) scale(1 -1)" d="{up}" fill="{ORANGE}"/>')
def seven(x,y,c):
    # la jambe suit la pente 2:1 du logo et sort de la page
    L=PH+4-y; w=T*math.sqrt(5)/2
    d=f'M0 0H{W}L{W-L/2} {L}H{W-L/2-w}L{W-w-T/2} {T}H0Z'
    return f'<path transform="translate({x} {y})" d="{d}" fill="{c}"/>'
X2=M+W+G
svg=f'''<svg viewBox="0 0 {PW} {PH}" width="{PW}mm" height="{PH}mm" role="img" aria-label="2027">
<rect width="{PW}" height="{HOR}" fill="{NAVY}"/>
{two(M,Y1,'#fff')}{zero(X2,Y1)}{two(M,Y2,BLUE)}{seven(X2,Y2,ORANGE)}</svg>'''
html=open(here+'/gabarit.html',encoding='utf8').read().replace('{{SVG}}',svg).replace('{{HOR}}',f'{HOR:.2f}mm')
open(here+'/affiche.html','w',encoding='utf8').write(html)
js='''const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1123,height:1588},deviceScaleFactor:4});
await p.goto('file://'+process.argv[1]+'/affiche.html');await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:process.argv[1]+'/../KCS_Voeux_2027_A3.pdf',width:'297mm',height:'420mm',printBackground:true,pageRanges:'1'});
await p.screenshot({path:process.argv[1]+'/../KCS_Voeux_2027.png',clip:{x:0,y:0,width:1122,height:1587}});await b.close()})()'''
subprocess.run(['node','-e',js,here],check=True)
