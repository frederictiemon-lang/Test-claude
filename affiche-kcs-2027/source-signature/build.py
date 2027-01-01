"""Affiche KCS 2027, direction 'signature'. python3 build.py [taille] [sortie]"""
import sys,os,math,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
os.chdir(os.path.dirname(os.path.abspath(__file__)))
N=int(sys.argv[1]) if len(sys.argv)>1 else 4096; OUT=sys.argv[2] if len(sys.argv)>2 else '../KCS_Voeux_2027_signature_4K.jpg'
u=N/4096; rng=np.random.default_rng(27); P=lambda v:int(round(v*u))
A=lambda im:np.asarray(im).astype(np.float32)/255
I=lambda a:Image.fromarray((a.squeeze().clip(0,1)*255).round().astype('uint8'))
blur=lambda m,r:A(I(m).filter(ImageFilter.GaussianBlur(r*u))).reshape(m.shape)
hexc=lambda h:np.array([int(h[i:i+2],16)/255 for i in(0,2,4)],np.float32)
NAVY,BLUE,ORG=hexc('0B1A3B'),hexc('2261FE'),hexc('FD6236')
mix=lambda a,b,m:a*(1-m)+b*m
def ramp(l,st_):
    xs=[s[0] for s in st_]; return np.concatenate([np.interp(l[...,0],xs,[s[1][i] for s in st_])[...,None] for i in range(3)],-1).astype(np.float32)
L=lambda a:(a[...,:3]@np.array([.299,.587,.114],np.float32))[...,None]
yy,xx=np.mgrid[0:N,0:N].astype(np.float32)/u; yy=yy[...,None]; xx=xx[...,None]
def st(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def place(im,x,y,w):
    im=im.resize((P(w),P(im.height*w/im.width)),Image.LANCZOS); c=Image.new(im.mode,(N,N)); c.paste(im,(P(x),P(y))); return A(c)
def shade(C,m,dx,dy,r,k):   # ombre portee douce
    q=P(260); z=np.pad(m[...,0],q,mode='edge'); z=np.roll(A(I(z).filter(ImageFilter.GaussianBlur(r*u))),(P(dy),P(dx)),(0,1))[q:-q,q:-q,None]; s=z
    return C*(1-k*s*(1-hexc('06123A')))
BAND=3480
# fond bleu KCS
C=np.broadcast_to(BLUE,(N,N,3)).copy()
C=mix(C,hexc('1239B8'),.75*st(900,4300,yy*.75+(4096-xx)*.35)); C=mix(C,hexc('5A8BFF'),.55*np.exp(-(((xx-3000)/1500)**2+((yy-900)/1200)**2)))
# Abidjan ton sur ton
ab=Image.open('ab2_3.jpg').convert('L').crop((0,1150,3390,2080)); sk=place(ab,-40,BAND-930,3400)[...,None]
C=C*mix(1,.45+.75*sk,.55*st(BAND-1000,BAND-560,yy)*(1-st(2900,3350,xx)))
# symbole K du logo
lg=Image.open('../source/logo.png').convert('RGB'); a=A(lg); sat=a.max(-1)-a.min(-1)
ys,xs=np.where(sat>.3); k=lg.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); ka=A(k)
def sym(c,o): return np.clip(1-np.abs(ka-c).sum(-1)/np.abs(1-c).sum(),0,1)
mb=(ka[...,2]>ka[...,0]+.02)*(1-ka[...,0])/(1-BLUE[0]); mo=(ka[...,0]>ka[...,2]+.02)*(1-ka[...,2])/(1-ORG[2])
def big(m,x,y,w):
    im=I(m).resize((P(w),P(w*m.shape[0]/m.shape[1])),Image.BICUBIC).filter(ImageFilter.GaussianBlur(6*u)); g=A(im); g=np.clip((g-.5)*6*max(1,1)+.5,0,1)
    c=Image.new('L',(N,N)); c.paste(I(g),(P(x),P(y))); return A(c)[...,None]
KX,KY,KW=1830,300,4250
up=big(mb,KX,KY,KW); lo=big(mo,KX,KY,KW)
C=shade(C,up,-30,50,70,.35); C=mix(C,ramp(np.clip((xx-KX)/2300,0,1),[(0,hexc('4B82FF')),(1,hexc('C4D6FF'))]),up*.95)
orc=ramp(np.clip((xx-KX)/2300,0,1),[(0,hexc('F2481B')),(.5,ORG),(1,hexc('FF8A5E'))])
C=shade(C,lo,-30,50,70,.35); C=mix(C,orc,lo)
# 20 / 27
def F(s,w): f=ImageFont.truetype('HostGrotesk.ttf',P(s)); f.set_variation_by_axes([w]); return f
def text(t,x,y,s,w,anchor='ls'):
    m=Image.new('L',(N,N)); ImageDraw.Draw(m).text((P(x),P(y)),t,font=F(s,w),fill=255,anchor=anchor); return A(m)[...,None]
num=np.maximum(text('20',86,1720,1560,700),text('27',86,2960,1560,700))
C=shade(C,num,20,40,60,.3); C=mix(C,1,num)
# portrait
SC=1.25; HX,HY=430,-150
h=Image.open('hero_cut.png').convert('RGBA'); h=place(h,HX,HY,3840*SC)
al=h[...,3:].copy(); al[(xx[...,0]>2865)&(xx[...,0]<3200)&(yy[...,0]>1380)&(yy[...,0]<1610)]=1   # trou de detourage
core=(al>.97).astype(np.float32); core=(blur(core,5)>.93).astype(np.float32)
fill=np.zeros_like(h[...,:3]); wsum=np.zeros_like(al)
for r in(6,16):
    w=blur(core,r); f=np.stack([A(Image.fromarray((h[...,c]*core[...,0]*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r*u))) for c in range(3)],-1); g=w>.03; fill=np.where((wsum==0)&g,f/np.maximum(w,.03),fill); wsum=np.where(g,1,wsum)
rgb=np.where(wsum>0,mix(fill,h[...,:3],blur(core,3)),h[...,:3])   # bords nettoyes du fond gris
al=np.clip((al-.45)/.5,0,1)
ck=np.maximum(st(1700,1760,yy),st(3330,3400,xx)*st(1560,1590,yy)); red=st(.07,.17,rgb[...,:1]-np.maximum(rgb[...,1:2],rgb[...,2:3]))*ck; red=np.maximum(red,st(.0,.05,rgb[...,:1]-rgb[...,1:2])*st(2150,2300,yy)); red=np.maximum(red,st(3600,3720,xx)*st(1610,1690,yy)*(al>0)) ; red=blur(red,3); l=L(rgb)
g=L(rgb); skin=np.clip(g+(rgb-g)*1.28,0,1)*np.array([1.07,.99,.92],np.float32)   # etalonnage chaud
H=mix(skin,ramp(l,[(0,hexc('030817')),(.3,hexc('0B1A3B')),(.6,hexc('1B3578')),(1,hexc('7F9CE0'))]),red)
al=al*(1-(1-st(2422,2436,xx))*st(2780,2860,yy))
al=al*(1-(xx+yy<5243)*(yy>2080)*(yy<2340))
sh=np.roll(blur(al,34),(0,P(-26)),(0,1)); sh[:,-P(40):]=1; edge=np.clip(al-sh,0,1)*(1-st(3650,3950,xx))
H=1-(1-H)*(1-hexc('FF9A6B')*.55*edge*(l+.15))
H=mix(H,H*hexc('9DB4FF'),.35*st(2500,3500,yy))
C=shade(C,al,-60,50,90,.42); C=mix(C,H,al)
# bandeau blanc
b=(yy>=BAND).astype(np.float32); C=mix(C,1,b)
im=Image.fromarray((C.clip(0,1)*255+rng.uniform(-.5,.5,C.shape)).clip(0,255).round().astype('uint8')); d=ImageDraw.Draw(im)
d.text((P(196),P(440)),'Bonne et heureuse année',font=F(132,500),fill='white',anchor='ls')
d.text((P(196),P(3240)),'Stratégie informatique   Marchés des capitaux',font=F(66,500),fill='white',anchor='ls')
d.text((P(196),P(3340)),'Ingénierie logicielle   AMOA   Cloud et cybersécurité',font=F(66,500),fill='white',anchor='ls')
w=P(1060); lg=lg.resize((w,lg.height*w//lg.width),Image.LANCZOS); im.paste(lg,(N-P(196)-w,P((BAND+4096)/2)-lg.height//2))
d.text((P(196),P((BAND+4096)/2)),'Conseil et stratégie IT',font=F(112,600),fill=(17,24,58),anchor='lm')
im.save(OUT,quality=95,subsampling=0,dpi=(300,300)); print(im.size)
