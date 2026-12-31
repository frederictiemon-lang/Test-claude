"""Halo, etalonnage, titre et logo. python finition.py <rendu.exr> <sortie.jpg>"""
import bpy, numpy as np, sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
here=os.path.dirname(os.path.abspath(__file__))
im=bpy.data.images.load(os.path.abspath(sys.argv[1])); n=im.size[0]
a=np.empty(n*n*im.channels,np.float32); im.pixels.foreach_get(a); a=a.reshape(n,n,-1)[::-1,:,:3].copy()
def blur(x,r):
    k=max(1,int(n/1024)); s=n//k
    ch=[Image.fromarray(x[...,i]).resize((s,s),Image.BOX) for i in range(3)]
    out=[]
    for c in ch:
        v=np.asarray(c); g=np.exp(-.5*(np.arange(-3*r,3*r+1)/r)**2); g/=g.sum()
        v=np.apply_along_axis(lambda q:np.convolve(np.pad(q,3*r,'edge'),g,'valid'),0,v); v=np.apply_along_axis(lambda q:np.convolve(np.pad(q,3*r,'edge'),g,'valid'),1,v)
        out.append(np.asarray(Image.fromarray(v.astype(np.float32)).resize((n,n),Image.BICUBIC)))
    return np.stack(out,-1)
hi=np.minimum(np.maximum(a-1,0),12)
a+=.22*blur(hi,2)+.16*blur(hi,9)+.12*blur(hi,40)
a=np.maximum(a,0); t=.7; a=np.where(a>t,t+(1-t)*(1-np.exp(-(a-t)/(1-t)/1.6)),a)
a=np.where(a<=.0031308,a*12.92,1.055*np.power(np.maximum(a,1e-6),1/2.4)-.055)
img=Image.fromarray((np.clip(a,0,1)*255+np.random.default_rng(1).uniform(-.5,.5,a.shape)).clip(0,255).round().astype(np.uint8))
u=n/4096
def font(sz,w):
    f=ImageFont.truetype(here+'/HostGrotesk.ttf',int(sz*u)); f.set_variation_by_axes([w]); return f
d=ImageDraw.Draw(img); f=font(300,600)
sh=Image.new('L',img.size,0); ImageDraw.Draw(sh).text((n/2,TY:=1395*u),'Bonne et heureuse année',font=f,fill=150,anchor='mm'); sh=sh.filter(ImageFilter.GaussianBlur(40*u))
img.paste((8,16,60),mask=sh); d=ImageDraw.Draw(img); d.text((n/2,TY),'Bonne et heureuse année',font=f,fill='white',anchor='mm')
lg=Image.open(here+'/../source/logo.png'); lw=int(760*u); lg=lg.resize((lw,lg.height*lw//lg.width),Image.LANCZOS)
px,py=int(80*u),int(70*u); cw,ch=lw+2*px,lg.height+2*py; x,y=(n-cw)//2,n-ch-int(150*u)
m=Image.new('L',(cw*2,ch*2),0); ImageDraw.Draw(m).rounded_rectangle((0,0,cw*2-1,ch*2-1),int(80*u),fill=255); img.paste('white',(x,y),m.resize((cw,ch),Image.LANCZOS)); img.paste(lg,(x+px,y+py))
img.save(sys.argv[2],quality=95,subsampling=0,dpi=(300,300)); print(img.size)
