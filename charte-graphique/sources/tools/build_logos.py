"""Builds logo component paths (same potrace settings as the reference SVG) and all variants."""
import re, subprocess, json, os, sys
from PIL import Image
import numpy as np
WORK=sys.argv[1]; OUT=sys.argv[2]
S=4; SRC_H=725
blue=np.array(Image.open(f'{WORK}/blue.pbm').convert('L'))
gold=np.array(Image.open(f'{WORK}/gold.pbm').convert('L'))
def region(arr,x0=None,x1=None,keep=True):
    a=arr.copy(); m=np.zeros(a.shape,bool)
    m[:, (x0 or 0)*S : (x1 or a.shape[1]//S)*S]=True
    if not keep: m=~m
    a[~m]=255; return a
comps={
 'phare':      region(gold,0,650),
 'consulting': region(gold,650,None),
 'lettre_i':   region(blue,400,500),
 'lettres':    region(blue,400,500,keep=False),
}
def trace(name,arr):
    Image.fromarray(arr).convert('1').save(f'{WORK}/{name}.pbm')
    subprocess.run(['potrace',f'{WORK}/{name}.pbm','-s','-o',f'{WORK}/{name}.svg','-t','60','-a','1.0','-O','0.4','--flat','-u','10'],check=True)
    return ' '.join(re.findall(r'<path d="([^"]+)"',open(f'{WORK}/{name}.svg').read())).replace('\n',' ')
tok=re.compile(r'[MmCcLlZz]|-?\d*\.?\d+')
def flatten(d):
    """potrace path (M abs, c/l/m rel, z) in units 0.025 src px with y flipped -> absolute src px"""
    t=tok.findall(d); i=0; cmd=None; out=[]; cx=cy=0; sx=sy=0; pts=[]
    def X(v): return v*0.025
    def Y(v): return SRC_H - v*0.025
    while i<len(t):
        if t[i] in 'MmCcLlZz': cmd=t[i]; i+=1
        if cmd in 'Zz': out.append('Z'); cx,cy=sx,sy; continue
        if cmd=='M':
            x,y=X(float(t[i])),Y(float(t[i+1])); i+=2; cx,cy=sx,sy=x,y; out.append(f'M{x:.2f} {y:.2f}'); pts.append((x,y)); cmd='L'; continue
        if cmd=='m':
            x,y=cx+float(t[i])*0.025, cy-float(t[i+1])*0.025; i+=2; cx,cy=sx,sy=x,y; out.append(f'M{x:.2f} {y:.2f}'); pts.append((x,y)); cmd='l'; continue
        if cmd=='l':
            x,y=cx+float(t[i])*0.025, cy-float(t[i+1])*0.025; i+=2; out.append(f'L{x:.2f} {y:.2f}'); cx,cy=x,y; pts.append((x,y)); continue
        if cmd=='c':
            v=[float(t[i+k]) for k in range(6)]; i+=6
            p1=(cx+v[0]*0.025, cy-v[1]*0.025); p2=(cx+v[2]*0.025, cy-v[3]*0.025); p3=(cx+v[4]*0.025, cy-v[5]*0.025)
            out.append(f'C{p1[0]:.2f} {p1[1]:.2f} {p2[0]:.2f} {p2[1]:.2f} {p3[0]:.2f} {p3[1]:.2f}')
            p0=(cx,cy)
            for k in range(1,11):
                s=k/10; a=(1-s)**3; b=3*(1-s)**2*s; c=3*(1-s)*s*s; e=s**3
                pts.append((a*p0[0]+b*p1[0]+c*p2[0]+e*p3[0], a*p0[1]+b*p1[1]+c*p2[1]+e*p3[1]))
            cx,cy=p3; continue
        raise ValueError(cmd)
    return ' '.join(out), pts
paths={}; allpts={}
for n,a in comps.items():
    d,pts=flatten(trace(n,a)); paths[n]=d; allpts[n]=pts
def bbox(names):
    P=[p for n in names for p in allpts[n]]
    xs=[p[0] for p in P]; ys=[p[1] for p in P]
    return min(xs),min(ys),max(xs),max(ys)
B=bbox(paths.keys())
info={'bbox_all':B}
for n in paths: info['bbox_'+n]=bbox([n])
json.dump({'paths':paths,'info':info},open(f'{OUT}/logo_paths.json','w'))
for k,v in info.items(): print(k,[round(x,1) for x in v])
