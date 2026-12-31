"""Scene 3D des voeux KCS 2027. python scene.py <taille> <echantillons> <sortie.exr>"""
import bpy, math, random, sys
from mathutils import Vector
SIZE,SPP,OUT=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
random.seed(2027)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; col=S.collection
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
BLUE,ORANGE,WHITE,GOLD=lin('2261FE'),lin('FD6236'),(.9,.9,.92,1),(1,.44,.05,1)
def mat(name,c,rough=.18,metal=0,emit=0,coat=1):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=c; b.inputs['Roughness'].default_value=rough
    b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.03
    if emit: b.inputs['Emission Color'].default_value=c; b.inputs['Emission Strength'].default_value=emit
    return m
def glow(name,c,s):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; n.clear()
    e=n.new('ShaderNodeEmission'); e.inputs[0].default_value=c; e.inputs[1].default_value=s
    o=n.new('ShaderNodeOutputMaterial'); m.node_tree.links.new(e.outputs[0],o.inputs[0]); return m
MB,MO,MW=mat('b',lin('1450FF'),.22,emit=.38,coat=.45),mat('o',lin('FF5420'),.22,emit=.30,coat=.45),mat('w',WHITE,.22,emit=.22,coat=.45)

# ---------- chiffres : ruban du logo ----------
H=3.0; T=.66; R=T*113/146; G=T*40/146
def arc(cx,cy,r,a0,a1,n=40):  # angles depuis le haut, sens horaire, y vers le bas
    return [(cx+r*math.sin(a0+(a1-a0)*i/n),cy-r*math.cos(a0+(a1-a0)*i/n)) for i in range(n+1)]
A=math.pi-math.atan(2)        # virage du K : pente 2:1
ri,ro=R-T/2,R+T/2
cy=T/2+R; s,k=math.sin(A),math.cos(A); cot=k/s
cx=-(ri*s+(H-(cy-ri*k))*cot); W=cx+ro
two=[(0,0)]+arc(cx,cy,ro,0,A)
ox,oy=two[-1]; two+=[(ox+(H-T-oy)*cot,H-T),(W,H-T),(W,H),(0,H)]+arc(cx,cy,ri,A,0)+[(0,T)]
r2=W/2-.02; r1=r2-T; h=(H-G)/2
up=[(0,h)]+arc(r2,r2,r2,-math.pi/2,0)+arc(W-r2,r2,r2,0,math.pi/2)+[(W,h),(W-T,h)]+arc(W-r2,r2,r1,math.pi/2,0)+arc(r2,r2,r1,0,-math.pi/2)+[(T,h)]
dn=[(x,H-y) for x,y in up]
w=T*math.sqrt(5)/2
seven=[(0,0),(W,0),(W-H/2,H),(W-H/2-w,H),(W-w-T/2,T),(0,T)]
def solid(pts,x,m,depth=.42):
    c=bpy.data.curves.new('g','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=depth; c.bevel_depth=.05; c.bevel_resolution=6; c.offset=-.05
    P=[]
    for p in pts:
        if not P or math.dist(P[-1],p)>1e-4: P.append(p)
    sp=c.splines.new('POLY'); sp.points.add(len(P)-1); sp.use_cyclic_u=True
    for q,(a,b) in zip(sp.points,P): q.co=(a,H-b,0,1)
    o=bpy.data.objects.new('g',c); col.objects.link(o); c.materials.append(m)
    o.rotation_euler=(math.pi/2,0,0); o.location=(x,0,.03); return o
gap=.24; X0=-(4*W+3*gap)/2
solid(two,X0,MW); solid(up,X0+W+gap,MB); solid(dn,X0+W+gap,MO); solid(two,X0+2*(W+gap),MB); solid(seven,X0+3*(W+gap)+.27,MO)
print('W',W,'total',4*W+3*gap)

# ---------- eau ----------
bpy.ops.mesh.primitive_plane_add(size=1600,location=(0,500,0)); wat=bpy.context.object
m=mat('eau',(.004,.012,.045,1),.03,0,0,0); wat.data.materials.append(m); nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['IOR'].default_value=1.6
tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.55,1.5,1)
nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=1.7; nz.inputs['Detail'].default_value=3
bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.16; bp.inputs['Distance'].default_value=.12
L=nt.links; L.new(tc.outputs['Object'],mp.inputs[0]); L.new(mp.outputs[0],nz.inputs['Vector']); L.new(nz.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])

# ---------- ciel ----------
wd=bpy.data.worlds.new('w'); S.world=wd; wd.use_nodes=True; nt=wd.node_tree; L=nt.links; bg=nt.nodes['Background']
tc=nt.nodes.new('ShaderNodeTexCoord'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); cr=nt.nodes.new('ShaderNodeValToRGB'); e=cr.color_ramp
stops=[(0,'FFC48A'),(.035,'FF8A4A'),(.10,'F0566A'),(.19,'7A3FC0'),(.31,'2450D8'),(.50,'10296E'),(1,'071230')]
e.elements[0].color=lin(stops[0][1]); e.elements[1].position=1; e.elements[1].color=lin(stops[-1][1])
for p,c in stops[1:-1]: e.elements.new(p).color=lin(c)
# nuages etires pres de l'horizon
mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.4,1.4,11); nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=2.6; nz.inputs['Detail'].default_value=8
ad=nt.nodes.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=.16; 
sb=nt.nodes.new('ShaderNodeMath'); sb.operation='ADD'; sb.inputs[1].default_value=-.08
L.new(tc.outputs['Generated'],mp.inputs[0]); L.new(mp.outputs[0],nz.inputs['Vector']); L.new(nz.outputs[0],ad.inputs[0]); L.new(tc.outputs['Generated'],sx.inputs[0]); L.new(sx.outputs['Z'],ad.inputs[2]); L.new(ad.outputs[0],sb.inputs[0]); L.new(sb.outputs[0],cr.inputs[0]); L.new(cr.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.75

# soleil levant
bpy.ops.mesh.primitive_uv_sphere_add(radius=17,location=(-12.6,400,7),segments=96,ring_count=48); bpy.context.object.data.materials.append(glow('sun',(1,.55,.2,1),9))
# ville au loin
wm=glow('fen',(1,.55,.22,1),1.5); bm=mat('bat',(.05,.02,.10,1),.7,0,.35,0); wv=[];wf=[]
for i in range(150):
    x=random.uniform(-150,150)
    if abs(x)<20: continue
    y=random.uniform(300,340); bw=random.uniform(2.2,5); bh=random.uniform(2,7)+20*math.exp(-((abs(x)-62)/22)**2)*random.random()
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,bh/2)); o=bpy.context.object; o.scale=(bw,4,bh); o.data.materials.append(bm)
    for _ in range(int(bh*bw*.13)):
        a=x+random.uniform(-.42,.42)*bw; z=random.uniform(.6,bh-.4); q=len(wv); f=y-2.06
        wv+=[(a,f,z),(a+.2,f,z),(a+.2,f,z+.26),(a,f,z+.26)]; wf.append((q,q+1,q+2,q+3))
me=bpy.data.meshes.new('fen'); me.from_pydata(wv,[],wf); me.materials.append(wm); col.objects.link(bpy.data.objects.new('fen',me))

# ---------- feux d'artifice ----------
def trail(c,s):  # lumiere additive, en fondu vers le coeur du bouquet
    m=glow('t',c,s); nt=m.node_tree; n=nt.nodes; L=nt.links
    e=next(x for x in n if x.type=='EMISSION'); o=next(x for x in n if x.type=='OUTPUT_MATERIAL')
    tc=n.new('ShaderNodeTexCoord'); sx=n.new('ShaderNodeSeparateXYZ'); p=n.new('ShaderNodeMath'); p.operation='POWER'; p.inputs[1].default_value=1.6
    k=n.new('ShaderNodeMath'); k.operation='MULTIPLY'; k.inputs[1].default_value=s
    t=n.new('ShaderNodeBsdfTransparent'); a=n.new('ShaderNodeAddShader')
    L.new(tc.outputs['UV'],sx.inputs[0]); L.new(sx.outputs['X'],p.inputs[0]); L.new(p.outputs[0],k.inputs[0]); L.new(k.outputs[0],e.inputs[1])
    L.new(e.outputs[0],a.inputs[0]); L.new(t.outputs[0],a.inputs[1]); L.new(a.outputs[0],o.inputs[0]); return m
def burst(c,rad,n,color,color2,st,th):
    ms=[trail(color,st*.5),glow('f2',color2,st*1.5)]
    cu=bpy.data.curves.new('f','CURVE'); cu.dimensions='3D'; cu.bevel_depth=th; cu.bevel_resolution=2
    for x in ms: cu.materials.append(x)
    for i in range(n):
        z=1-2*(i+.5)/n; ph=i*2.399963+random.uniform(-.12,.12); q=math.sqrt(1-z*z); d=Vector((q*math.cos(ph),q*math.sin(ph),z)); l=rad*random.uniform(.8,1.04)
        for a,b2,mi,rr in((.16,.94,0,1),(.95,1.0,1,2.1)):
            N=14; sp=cu.splines.new('POLY'); sp.points.add(N-1); sp.material_index=mi
            for j,p in enumerate(sp.points):
                t=a+(b2-a)*j/(N-1); v=Vector(c)+d*l*(1-(1-t)**1.7)+Vector((0,0,-rad*.24*t*t)); p.co=(*v,1); p.radius=rr*(.15+.85*((t-a)/(b2-a)) if mi==0 else math.sqrt(max(0,1-(2*j/(N-1)-1)**2)))
    col.objects.link(bpy.data.objects.new('f',cu))
O2=(1,.17,.015,1); B2=(.10,.27,1,1); W2=(1,.86,.66,1)
burst((-20,95,43.5),13,420,GOLD,W2,4.1,0.023)
burst((20,105,48),14.5,460,O2,GOLD,6.5,0.026)
burst((-1,125,62),10,340,B2,(.55,.75,1,1),10.8,0.029)
burst((-41,125,66),9,260,O2,W2,6.5,0.026)
burst((43,130,68),9,260,B2,(.6,.8,1,1),10.8,0.027)
burst((-42,130,37),7,190,B2,(.6,.8,1,1),10.8,0.023)
burst((43,130,40),7,190,GOLD,W2,4.7,0.023)

# ---------- serpentins ----------
def ribbon(f,n,w,m):
    v=[];fa=[]
    for i in range(n+1):
        t=i/n; p=Vector(f(t)); d=(Vector(f(t+.001))-p).normalized(); u=Vector((0,0,1)); sd=d.cross(u).normalized(); up_=sd.cross(d)
        tw=1.2+t*7; e_=(sd*math.cos(tw)+up_*math.sin(tw))*w/2; v+=[p-e_,p+e_]
        if i<n: fa.append((2*i,2*i+1,2*i+3,2*i+2))
    me=bpy.data.meshes.new('r'); me.from_pydata(v,[],fa); me.materials.append(m); me.polygons.foreach_set('use_smooth',[True]*len(fa))
    o=bpy.data.objects.new('r',me); col.objects.link(o); so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.008
def wave(ph,z0,amp,dy):
    return lambda t:(-7.5+15*t,.95-dy*2.4*min(1,max(0,(abs(15*t-7.5)-3.7)/2.6))**1.5,z0+amp*math.sin(2*math.pi*(1.25*t)+ph)+.9*t)
ribbon(wave(.4,1.5,1.0,1.25),500,.36,MO); ribbon(wave(3.4,1.7,1.15,1.35),500,.36,MB)

# ---------- confettis ----------
cm=[mat('c%d'%i,c,.25,.55,.12) for i,c in enumerate((BLUE,ORANGE,WHITE,GOLD))]
def conf(n,box,sz):
    for i in range(n):
        p=[random.uniform(*r) for r in box]
        bpy.ops.mesh.primitive_plane_add(size=1,location=p,rotation=[random.uniform(0,6.28) for _ in range(3)]); o=bpy.context.object
        z=random.uniform(*sz); o.scale=(z,z*random.choice((.45,1)),1); o.data.materials.append(random.choice(cm))
        bd=o.modifiers.new('d','SIMPLE_DEFORM')if 0 else None
conf(260,((-6,6),(-2.5,5),(.3,7.5)),(.07,.15)); conf(34,((-2.6,2.6),(-9.5,-6),(.4,4.4)),(.07,.12))

# ---------- lumieres ----------
def area(loc,target,size,e_,c):
    l=bpy.data.lights.new('a','AREA'); l.size=size; l.energy=e_; l.color=c; o=bpy.data.objects.new('a',l); col.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False
area((-7,-9,8),(0,0,1.5),6,1100,(.80,.88,1)); area((8,-7,3.5),(0,0,1.5),4,420,(1,.72,.5)); area((0,7,7),(0,0,2),7,1300,(1,.55,.3))

# ---------- camera ----------
cd=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',cd); col.objects.link(cam); S.camera=cam
cam.location=(-.55,-15.5,1.45); cam.rotation_euler=(Vector((.14,0,2.72))-cam.location).to_track_quat('-Z','Y').to_euler()
cd.lens=57; cd.sensor_width=36; cd.dof.use_dof=True; cd.dof.focus_distance=15.2; cd.dof.aperture_fstop=5; cd.clip_end=3000
S.render.engine='CYCLES'; C=S.cycles; C.device='CPU'; C.samples=SPP; C.use_adaptive_sampling=True; C.adaptive_threshold=.02; C.use_denoising=True; C.max_bounces=6; C.transparent_max_bounces=40; C.sample_clamp_indirect=6
S.render.resolution_x=S.render.resolution_y=SIZE; S.render.image_settings.file_format='OPEN_EXR'; S.render.image_settings.color_depth='16'
if len(sys.argv)>4:  # zone de controle : x0,x1,y0,y1
    S.render.use_border=S.render.use_crop_to_border=True
    S.render.border_min_x,S.render.border_max_x,S.render.border_min_y,S.render.border_max_y=map(float,sys.argv[4].split(','))
S.render.filepath=OUT; bpy.ops.render.render(write_still=True)
