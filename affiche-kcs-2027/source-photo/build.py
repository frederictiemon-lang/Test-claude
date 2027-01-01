"""Affiche KCS 2027, double exposition. python3 build.py [taille] [sortie]"""
import sys,os,random,math,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
os.chdir(os.path.dirname(os.path.abspath(__file__)))
N=int(sys.argv[1]) if len(sys.argv)>1 else 4096; OUT=sys.argv[2] if len(sys.argv)>2 else '../KCS_Voeux_2027_metiers_4K.jpg'
u=N/4096; rng=np.random.default_rng(27); random.seed(27)
P=lambda v:int(round(v*u))
def A(im): return np.asarray(im).astype(np.float32)/255
def L(a): return (a[...,:3]@np.array([.299,.587,.114],np.float32))[...,None]
def blur(m,r): return A(Image.fromarray((m.squeeze().clip(0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r*u)))[...,None]
def hexc(h): return np.array([int(h[i:i+2],16)/255 for i in(0,2,4)],np.float32)
NAVY,BLUE,ORG=hexc('0B1A3B'),hexc('2261FE'),hexc('FD6236')
def ramp(l,stops):
    xs=[s[0] for s in stops]; return np.concatenate([np.interp(l[...,0],xs,[s[1][i] for s in stops])[...,None] for i in range(3)],-1).astype(np.float32)
def mix(a,b,m): return a*(1-m)+b*m
yy,xx=np.mgrid[0:N,0:N].astype(np.float32)/u; yy=yy[...,None]; xx=xx[...,None]
st=lambda e0,e1,x:(lambda t:t*t*(3-2*t))(np.clip((x-e0)/(e1-e0),0,1))
def place(im,x,y,w):   # colle une image a l'echelle dans une toile vide
    h=im.height*w/im.width; im=im.resize((P(w),P(h)),Image.LANCZOS); c=Image.new(im.mode,(N,N)); c.paste(im,(P(x),P(y))); return A(c)
# ---- fond lumineux
C=np.ones((N,N,3),np.float32)
C=mix(C,hexc('EAF1FF'),.55*np.exp(-(((xx-3300)/1900)**2+((yy-3000)/1100)**2)))
# ---- Abidjan, le Plateau
ab=Image.open('ab2_3.jpg').convert('RGB'); ab=ab.crop((0,1150,3345,2270)); W,Hh=ab.size
g=np.asarray(ab.convert('L').filter(ImageFilter.GaussianBlur(1.5))).astype(float); e=np.abs(np.diff(g,axis=0,prepend=g[:1]))+np.abs(np.diff(g,axis=1,prepend=g[:,:1]))
hit=(e>7); k=9; run=np.cumsum(np.pad(hit,((1,k),(0,0))),0)[k:][:-1]-np.cumsum(np.pad(hit,((1,k),(0,0))),0)[:-k-1] if 0 else None
top=np.full(W,Hh)
for x in range(W):
    i=np.flatnonzero(hit[:,x]); i=i[i>90 if x<460 else i>130]; top[x]=i[0] if len(i) else Hh
top[3040:3345]=np.maximum(top[3040:3345],284)   # grue de chantier retiree
m=(np.arange(Hh)[:,None]>=top[None,:]).astype(np.uint8)*255
m[440:520,2310:2500]=0    # enseigne commerciale retiree
mi=Image.fromarray(m).filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.GaussianBlur(1))
X0,Y0,WW=1290,2790,2860
a=place(ab,X0,Y0,WW); mk=place(mi,X0,Y0,WW)[...,None] if True else 0
l=L(a); sky=ramp(np.clip((l-.12)/.75,0,1),[(0,hexc('2E5FD0')),(.45,hexc('8FB2F5')),(1,hexc('FFFFFF'))])
sky=mix(sky,a,.28)
sun=np.exp(-(((xx-2960)/620)**2+((yy-3270)/330)**2)); sun2=np.exp(-(((xx-2960)/1250)**2+((yy-3290)/520)**2))
sky=mix(sky,ramp(l,[(0,hexc('E2531F')),(.5,hexc('FF9A63')),(1,hexc('FFF1DC'))]),.85*sun)
C=mix(C,hexc('FFC9A4'),.55*sun2*(1-st(3350,3900,yy))); C=mix(C,hexc('FFF6E6'),.9*np.exp(-(((xx-2960)/300)**2+((yy-3250)/210)**2)))
hor=Y0+(2060-1150)*WW/W
mk=mk*(1-st(hor-20,hor+190,yy))*st(1500,2050,xx)*(1-.55*st(3650,4090,xx))
C=mix(C,sky,mk*.92)
# ---- portrait
h=Image.open('hero_cut.png').convert('RGBA').transpose(Image.FLIP_LEFT_RIGHT); SC=4530; HX,HY=-930,215
h=place(h,HX,HY,SC); al=h[...,3:]; rgb=h[...,:3]/np.maximum(al,1e-3)*al if 0 else h[...,:3]
l=L(rgb); red=st(.10,.24,rgb[...,:1]-np.maximum(rgb[...,1:2],rgb[...,2:3]))*st(1800,1900,yy)
red=blur(red,3)
jac=ramp(l*1.05,[(0,hexc('040B22')),(.3,hexc('0E2A78')),(.6,hexc('1F55DC')),(1,hexc('9DBBFF'))])
jac=mix(jac,jac*np.array([.8,.85,.95],np.float32),.4)
skin=rgb
H=mix(skin,jac,red)
# ---- metiers en double exposition
def grade(a,c=1.05,b=.0,t=.28):
    l=L(a); return np.clip(mix((a-.5)*c+.5+b,ramp(l,[(0,NAVY),(.5,hexc('5B86E8')),(1,np.ones(3,np.float32))]),t),0,1)
def soft(x0,y0,x1,y1,f): return st(x0,x0+f,xx)*(1-st(x1-f,x1,xx))*st(y0,y0+f,yy)*(1-st(y1-f,y1,yy))
body=st(1830,2050,yy)*al
def racks():   # baies de serveurs dessinees
    im=Image.new('RGB',(N,N),(6,12,30)); d=ImageDraw.Draw(im); r=random.Random(5)
    for b in range(5):
        x0=230+b*235; d.rectangle([P(x0),0,P(x0+205),P(2300)],fill=(14,26,60),outline=(70,105,190),width=max(1,P(4)))
        for k in range(44):
            y=480+k*38; d.rectangle([P(x0+12),P(y),P(x0+193),P(y+30)],fill=(22,40,88),outline=(48,78,150))
            for q in range(9):
                if r.random()<.62: d.rectangle([P(x0+24+q*18),P(y+10),P(x0+34+q*18),P(y+19)],fill=r.choice(((90,160,255),(120,200,255),(255,140,70),(200,225,255))))
    g=im.filter(ImageFilter.GaussianBlur(9*u)); return 1-(1-A(im.filter(ImageFilter.GaussianBlur(1.2*u))))*(1-.6*A(g))
H=1-(1-H)*(1-racks()*al*.85*(1-st(300,860,xx))*(1-st(1150,1480,yy)))      # serveurs dans la chevelure, visage intact
def photo(f,box,x,y,w,t=.3,b=.0,flip=False):
    im=Image.open(f).convert('RGB').crop(box)
    if 'ar_16' in f:   # logo de la banniere efface
        z=(20,0,420,420); q=im.crop(z); hs=np.asarray(q).astype(int); m=((hs[...,2]-hs[...,0]>25)|(hs.min(-1)>150)); m[175:,140:]=False; m[310:]=False; m=Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(4)); im.paste(Image.new('RGB',q.size,(38,74,150)),z[:2],m)
    if flip: im=im.transpose(Image.FLIP_LEFT_RIGHT)
    return grade(place(im,x,y,w),1.05,b,t)
H=mix(H,photo('ar_16.jpg',(560,0,1920,1440),10,2430,1330,.26,.0),.97*body*soft(-400,2440,1345,4300,190))
H=mix(H,photo('ar_13.jpg',(170,40,1560,1180),20,1880,1060,.22,.02),.97*body*st(.3,.8,blur(red,10))*soft(-300,1800,840,2690,170))
fx=st(1450,1800,xx); C=mix(C,H,al*(1-st(3380-130*fx,3790-220*fx,yy)))
# ---- lumieres, reseau
im=Image.fromarray((C.clip(0,1)*255).astype('uint8')); ov=Image.new('RGB',(N,N)); d=ImageDraw.Draw(ov)
pts=[(random.uniform(40,1500),random.uniform(1950,3550)) for _ in range(46)]
am=al[...,0]
pts=[p for p in pts if am[min(N-1,P(p[1])),min(N-1,P(p[0]))]>.9]
for i,p in enumerate(pts):
    for q in sorted(pts,key=lambda q:math.dist(p,q))[1:3]: d.line([P(p[0]),P(p[1]),P(q[0]),P(q[1])],fill=(74,92,130),width=max(1,P(2.4)))
    r=P(random.choice((5,7,9))); d.ellipse([P(p[0])-r,P(p[1])-r,P(p[0])+r,P(p[1])+r],fill=(190,205,255))
glow=Image.new('RGB',(N,N)); gd=ImageDraw.Draw(glow)
v=3640; r=random.Random(11)
for i in range(30):   # chandeliers, marches des capitaux
    x=330+i*36; o=v; v+=r.uniform(-40,25); up=v<o; col=(120,170,255) if up else (255,130,70)
    d.line([P(x),P(min(o,v)-22),P(x),P(max(o,v)+22)],fill=col,width=max(1,P(4))); d.rectangle([P(x-10),P(min(o,v)),P(x+10),P(max(o,v)+3)],fill=col)
def flare(x,y,s,col):
    for a_,ln in((0,1),(90,1),(45,.35),(135,.35)):
        dx,dy=math.cos(math.radians(a_)),math.sin(math.radians(a_)); gd.line([P(x-dx*s*ln),P(y-dy*s*ln),P(x+dx*s*ln),P(y+dy*s*ln)],fill=col,width=max(1,P(6)))
    gd.ellipse([P(x-s*.16),P(y-s*.16),P(x+s*.16),P(y+s*.16)],fill=col)
for x,y,s in((470,1700,150),(300,2560,110),(1390,3130,190),(640,3180,120),(240,3330,110),(960,1960,90),(2960,3262,260)): flare(x,y,s,(255,140,60))
G=A(glow.filter(ImageFilter.GaussianBlur(3*u)))+1.3*A(glow.filter(ImageFilter.GaussianBlur(16*u)))+2.2*A(glow.filter(ImageFilter.GaussianBlur(60*u)))
C=A(im); C=1-(1-C)*(1-A(ov.filter(ImageFilter.GaussianBlur(.8*u)))*.45)*(1-G.clip(0,1)*.95)
im=Image.fromarray((C.clip(0,1)*255+rng.uniform(-.5,.5,C.shape)).clip(0,255).round().astype('uint8'))
# ---- textes
d=ImageDraw.Draw(im)
def F(f,s,w=None):
    f=ImageFont.truetype(f,P(s)); 
    if w: f.set_variation_by_axes([w])
    return f
def fit(f,t,wd,w=None):   # corps ajuste a la largeur voulue
    return wd/(F(f,400,w).getlength(t)/u/400)
INK=(17,24,58); TX=2330
for i,t in enumerate(('Transformons ensemble','vos ambitions','en performance')): d.text((P(TX),P(1230+i*172)),t,font=F('HostGrotesk.ttf',fit('HostGrotesk.ttf','Transformons ensemble',1560,400),400),fill=(58,66,92),anchor='ls')
f=F('allison.ttf',fit('allison.ttf','Excellente année',1560)); d.text((P(TX-10),P(1980)),'Excellente année',font=f,fill=(34,97,254),anchor='ls',stroke_width=max(1,P(3)),stroke_fill=(34,97,254))
d.text((P(3900),P(2420)),'2027',font=F('allison.ttf',600),fill=(253,98,54),anchor='rs',stroke_width=max(1,P(4)),stroke_fill=(253,98,54))
lg=Image.open('../source/logo.png').convert('RGB'); w=P(1060); lg=lg.resize((w,lg.height*w//lg.width),Image.LANCZOS); x,y=N-P(196)-w,P(200)
box=(x,y,x+w,y+lg.height); im.paste(Image.fromarray((A(im.crop(box))*A(lg)*255).round().astype('uint8')),box)
d.text((P(196),P(3925)),'Conseil et stratégie IT',font=F('HostGrotesk.ttf',88,600),fill=INK,anchor='ls')
d.text((P(3900),P(3925)),'www.kyria-cs.com',font=F('HostGrotesk.ttf',72,600),fill=(34,97,254),anchor='rs')
im.save(OUT,quality=95,subsampling=0,dpi=(300,300)); print(im.size)
