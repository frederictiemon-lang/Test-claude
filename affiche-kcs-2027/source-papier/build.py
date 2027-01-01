"""Affiche KCS 2027, version papier decoupe. python3 build.py"""
import os,subprocess,numpy as np
from PIL import Image
here=os.path.dirname(os.path.abspath(__file__))
TWO="M0 128C0 48 50 0 128 0C206 0 252 46 252 118C252 166 232 198 200 231L128 302H256V388H0V322L138 184C156 166 164 150 164 121C164 92 151 77 127 77C100 77 84 95 84 128Z"
FOLD="M128 302H256V388H0C52 374 92 340 128 302Z"
ZERO="M0 122C0 45 42 0 116 0S232 45 232 122V266C232 343 190 388 116 388S0 343 0 266ZM84 120V268C84 297 95 311 116 311S148 297 148 268V120C148 91 137 77 116 77S84 91 84 120Z"
BAR="M9 9H258V94H0Z"
LEG="M258 78V94C196 186 146 276 116 388H-6C28 272 84 176 150 94L160 78Z"
E=["M421 520C388 720 379 860 381 1200","M634 520C603 720 593 860 594 1200","M856 520C834 720 826 860 827 1200"]
def left(e): return e+"H-100V520Z"
def right(e): return e+"H1400V520Z"
clips=''.join(f'<clipPath id="l{i}"><path d="{left(e)}"/></clipPath><clipPath id="r{i}"><path d="{right(e)}"/></clipPath>' for i,e in enumerate(E))
def shadow(i):
    e=E[i]
    return f'''<g clip-path="url(#l{i})"><g mask="url(#fade)">
<path d="{e}" transform="translate(14 0)" stroke="#0A1B52" stroke-width="120" fill="none" opacity=".36" filter="url(#b38)"/>
<path d="{e}" transform="translate(6 0)" stroke="#071340" stroke-width="42" fill="none" opacity=".46" filter="url(#b16)"/>
<path d="{e}" stroke="#040B28" stroke-width="9" fill="none" opacity=".5" filter="url(#b4)"/></g></g>
<g mask="url(#fade)"><path d="{e}" stroke="#fff" stroke-width="1.6" fill="none" opacity=".95"/></g>'''
def two(x): return f'<g transform="translate({x} 636)"><path d="{TWO}" fill="url(#bl)"/><path d="{FOLD}" fill="url(#bd)"/></g>'
svg=f'''<svg viewBox="0 0 1254 1254" width="1024" height="1024"><defs>{clips}
<filter color-interpolation-filters="sRGB" id="b38" filterUnits="userSpaceOnUse" x="-200" y="400" width="1700" height="950"><feGaussianBlur stdDeviation="30"/></filter>
<filter color-interpolation-filters="sRGB" id="b16" filterUnits="userSpaceOnUse" x="-200" y="400" width="1700" height="950"><feGaussianBlur stdDeviation="13"/></filter>
<filter color-interpolation-filters="sRGB" id="b4" filterUnits="userSpaceOnUse" x="-200" y="400" width="1700" height="950"><feGaussianBlur stdDeviation="4"/></filter>
<filter color-interpolation-filters="sRGB" id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>
<filter color-interpolation-filters="sRGB" id="soft2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
<linearGradient id="fg" x1="0" x2="0" y1="560" y2="1135" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#000"/><stop offset=".2" stop-color="#fff"/><stop offset=".78" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="fade" maskUnits="userSpaceOnUse" x="-100" y="500" width="1500" height="720"><rect x="-100" y="500" width="1500" height="720" fill="url(#fg)"/></mask>
<linearGradient id="bl" x1="0" y1="0" x2=".75" y2="1"><stop offset="0" stop-color="#3F7BFF"/><stop offset=".4" stop-color="#2261FE"/><stop offset="1" stop-color="#1648DC"/></linearGradient>
<linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1B52EA"/><stop offset=".3" stop-color="#0E35B4"/><stop offset="1" stop-color="#1443CC"/></linearGradient>
<linearGradient id="ob" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#F4481A"/><stop offset="1" stop-color="#FF7444"/></linearGradient>
<linearGradient id="ol" x1="210" y1="94" x2="50" y2="388" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#DB3A0E"/><stop offset=".3" stop-color="#FD6236"/><stop offset="1" stop-color="#FF8A55"/></linearGradient>
<linearGradient id="cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0F3FD6"/><stop offset=".6" stop-color="#2261FE"/></linearGradient>
<linearGradient id="co" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F4481A"/><stop offset=".6" stop-color="#FD6236"/><stop offset="1" stop-color="#FF8A5C"/></linearGradient>
<radialGradient id="bg" cx=".5" cy=".52" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#FBFCFF"/><stop offset="1" stop-color="#EAEFFB"/></radialGradient>
<linearGradient id="wv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#EEF2FC"/></linearGradient>
<linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#FD6236" stop-opacity="0"/><stop offset="1" stop-color="#FD6236"/></linearGradient></defs>
<rect width="1254" height="1254" fill="url(#bg)"/>
'''
def sheet(d,fill,op=.20):   # feuille de papier avec ombre portee
    return f'<path d="{d}" fill="#1C3A8C" opacity="{op}" filter="url(#soft)"/><path d="{d}" fill="#1C3A8C" opacity="{op*.8}" filter="url(#soft2)"/><path d="{d}" fill="{fill}"/>'
svg+=sheet("M-60 -60H560C330 30 120 200 -60 520Z","url(#wv)",.13)+sheet("M-60 -60H400C240 30 70 170 -60 385Z","#fff",.15)+sheet("M-60 -60H300C190 20 70 110 -60 290Z","url(#cb)",.26)
svg+=sheet("M1314 1314H690C920 1225 1135 1055 1314 735Z","url(#wv)",.13)+sheet("M1314 1314H850C1010 1225 1180 1085 1314 870Z","#fff",.15)+sheet("M1314 1314H955C1065 1235 1185 1145 1314 965Z","url(#co)",.26)
svg+=f'<g clip-path="url(#l0)">{two(160)}</g>'+shadow(0)+f'<g clip-path="url(#l1)"><g clip-path="url(#r0)"><path transform="translate(385 636)" d="{ZERO}" fill="url(#bl)" fill-rule="evenodd"/></g></g>'+shadow(1)+f'<g clip-path="url(#l2)"><g clip-path="url(#r1)">{two(603)}</g></g>'+shadow(2)
svg+=f'''<g clip-path="url(#r2)"><g transform="translate(838 636)"><path d="{LEG}{BAR}" fill="#1C3A8C" opacity=".28" filter="url(#soft2)" transform="translate(10 14)"/><path d="{LEG}" fill="url(#ol)"/><path d="{BAR}" fill="url(#ob)"/></g></g>
<rect x="252" y="518.5" width="150" height="3.4" rx="1.7" fill="url(#lg)"/><rect x="852" y="518.5" width="150" height="3.4" rx="1.7" fill="url(#lg)" transform="rotate(180 927 520.2)"/>
<g font-family="Host" text-anchor="middle"><text x="632" y="446" font-size="60" font-weight="500" letter-spacing="15" fill="#0B0F1C">BONNE ET HEUREUSE</text>
<text x="634" y="551" font-size="96" font-weight="800" letter-spacing="18" fill="#FD6236">ANNÉE</text></g>
<text x="84" y="1178" font-family="Host" font-size="33" font-weight="600" fill="#0B0F1C">Conseil et stratégie IT</text>
<image href="logo_t.png" x="327" y="118" width="600" height="190"/></svg>'''
# logo officiel, blanc rendu transparent (fusion multiplicative)
Image.open(here+'/../source/logo.png').save(here+'/logo_t.png')
open(here+'/affiche.html','w').write('<meta charset=utf-8><style>@font-face{font-family:Host;src:url(../source/host-grotesk-latin-wght-normal.woff2);font-weight:300 800}*{margin:0}svg{display:block}image{mix-blend-mode:multiply}</style>'+svg)
js='''const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1024,height:1024},deviceScaleFactor:4});
await p.goto('file://'+process.argv[1]+'/affiche.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:process.argv[2]});await b.close()})()'''
tmp='/tmp/claude-0/s/955176694337/scratchpad/papier.png'
subprocess.run(['node','-e',js,here,tmp],check=True)
a=np.asarray(Image.open(tmp).convert('RGB')).astype(np.float32)
g=np.random.default_rng(1).normal(0,.9,a.shape[:2])[...,None]   # grain infime contre les paliers de degrade
Image.fromarray((a+g).clip(0,255).round().astype('uint8')).save(here+'/../KCS_Voeux_2027_papier_4K.jpg',quality=95,subsampling=0,dpi=(300,300))
