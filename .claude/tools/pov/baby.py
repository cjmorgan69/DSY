"""a newborn: head from MakeHuman's youngest face with eyes shut, a knitted beanie, and a wrapped body. Origin at the neck, face to -Y."""
import sys; sys.path.insert(0,'.')
import mpsetup,bpy,bmesh,math,glob,numpy as np
from mathutils import Vector as V, noise
from PIL import Image
S=mpsetup.S; A=S+'/dl/assets/'; mpsetup.init()
H=mpsetup.svc('humanservice','HumanService'); T=mpsetup.svc('targetservice','TargetService')
b=H.create_human(macro_detail_dict=dict(gender=.4,age=0.,muscle=.4,weight=.75,proportions=.5,height=.5,cupsize=.5,firmness=.5,race=dict(asian=.0,caucasian=1.,african=0.)))
for t,w in dict(eyeBlinkLeft=1,eyeBlinkRight=1,mouthPucker=.35,cheekPuff=.35).items(): T.load_target(b,S+'/dl/fu/targets/faceunits/'+t+'.target',weight=w,name=t)
T.bake_targets(b); rig=H.add_builtin_rig(b,'game_engine')
ey=H.add_mhclo_asset(glob.glob(A+'eyes/low-poly/*.mhclo')[0],b,asset_type='Eyes',subdiv_levels=0,material_type='MAKESKIN'); la=H.add_mhclo_asset(glob.glob(A+'eyelashes/eyelashes01/*.mhclo')[0],b,asset_type='Eyelashes',subdiv_levels=0,material_type='MAKESKIN')
nk=rig.data.bones['neck_01'].head_local.copy(); hd=rig.data.bones['head'].head_local.copy(); gi={g.index:g.name for g in b.vertex_groups}
bm=bmesh.new(); bm.from_mesh(b.data); dl=bm.verts.layers.deform.active
keep=[]
for v in bm.verts:
    g={gi[i]:w for i,w in v[dl].items() if w>.001}
    if not('body' in g and (g.get('head',0)>.05 or g.get('neck_01',0)>.25)): keep.append(v)
bmesh.ops.delete(bm,geom=keep,context='VERTS'); bm.to_mesh(b.data); bm.free()
for o in(b,ey,la):
    for m in list(o.modifiers): o.modifiers.remove(m)
    o.parent=None; o.vertex_groups.clear()
P=np.array([v.co[:] for v in b.data.vertices]); up=P[:,2]>hd.z+.02; wid=np.ptp(P[up][:,0]); k=.098/wid; o0=V((0,(P[up][:,1].min()+P[up][:,1].max())/2,P[:,2].min()))
print('width',wid,'k',k,'neck',nk,'head',hd)
for o in(b,ey,la):
    for v in o.data.vertices: v.co=(v.co-o0)*k
P=np.array([v.co[:] for v in b.data.vertices]); E=np.array([v.co[:] for v in ey.data.vertices]); ez=E[:,2].mean(); top=P[:,2].max(); print('eye z',ez,'top',top,'front',P[:,1].min())
def m_(n,col=None,img=None,r=.8,alpha=False,nor=None):
    m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; q=t.nodes['Principled BSDF']; q.inputs['Roughness'].default_value=r
    if col: q.inputs['Base Color'].default_value=(*col,1)
    if img: x=t.nodes.new('ShaderNodeTexImage'); x.image=bpy.data.images.load(img); t.links.new(x.outputs[0],q.inputs['Base Color']); 
    if img and alpha: t.links.new(x.outputs[1],q.inputs['Alpha'])
    if nor: x=t.nodes.new('ShaderNodeTexImage'); x.image=bpy.data.images.load(nor); x.image.colorspace_settings.name='Non-Color'; nm=t.nodes.new('ShaderNodeNormalMap'); t.links.new(x.outputs[0],nm.inputs[1]); t.links.new(nm.outputs[0],q.inputs['Normal'])
    return m
D=S+'/out/tex/'
sk=Image.open(glob.glob(A+'skins/young_caucasian_female/*diffuse*.png')[0] if glob.glob(A+'skins/young_caucasian_female/*diffuse*.png') else [f for f in glob.glob(A+'skins/young_caucasian_female/*.png')][0]).convert('RGB').resize((1024,1024))
a=np.asarray(sk).astype(float)/255
from scipy.ndimage import gaussian_filter as G
sm=np.dstack([G(a[...,i],3.5) for i in range(3)]); mean=np.median(a[520:620,760:960].reshape(-1,3),axis=0); a=sm*.55+mean*.45; a=a*np.array([1.03,.84,.80]); rng=np.random.default_rng(2); n=G(rng.standard_normal((1024,1024)),14); n/=n.std(); a*=1+n[...,None]*np.array([.01,.035,.03])
Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).save(D+'baby_skin.jpg',quality=90)
# knit and waffle normal maps
N=512; y,x=np.mgrid[0:N,0:N]/N*2*np.pi
def nm(h,f,s): gy,gx=np.gradient(h); q=np.dstack([-gx*s,gy*s,np.ones_like(h)]); q/=np.linalg.norm(q,axis=2,keepdims=True); Image.fromarray(((q*.5+.5)*255).astype('uint8')).save(D+f)
nm(np.abs(np.sin(x*20))**.6+.25*np.abs(np.sin(y*40+np.sin(x*40)*1.2)),'knit_n.png',1.6); nm(np.maximum(np.abs(np.sin(x*12))**5,np.abs(np.sin(y*12))**5)*1.3,'waffle_n.png',1.9)
c=np.ones((N,N,3))*np.array([.93,.86,.74]); c[(y/(2*np.pi)*8%1)<.10]=(.86,.56,.55); c[((y/(2*np.pi)*8+.16)%1)<.05]=(.45,.60,.66); Image.fromarray((c*255).astype('uint8')).save(D+'wrap.png')
c=np.ones((N,N,3))*np.array([.95,.74,.36]); Image.fromarray((c*255*(1+.05*np.random.default_rng(1).standard_normal((N,N,1)))).clip(0,255).astype('uint8')).save(D+'beanie.jpg')
def setm(o,m): o.data.materials.clear(); o.data.materials.append(m); [setattr(p,'material_index',0) or setattr(p,'use_smooth',True) for p in o.data.polygons]
setm(b,m_('skinbaby',img=D+'baby_skin.jpg',r=.5)); setm(ey,m_('babyeye',(.3,.2,.2),r=.3))
lt=Image.open(glob.glob(A+'eyelashes/eyelashes01/*.png')[0]).convert('RGBA').resize((256,256)); z=np.asarray(lt).copy(); z[...,:3]=(70,45,30); z[...,3]=(z[...,3]*.55).astype('uint8'); Image.fromarray(z).save(D+'baby_lash.png'); setm(la,m_('eyelashes_baby',img=D+'baby_lash.png',alpha=True))
def surf(name,fn,nu,nv,m,closeu=True,uvs=(1,1)):
    vs=[fn(i/nu,j/nv) for j in range(nv+1) for i in range(nu+1)]; fs=[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)]
    me=bpy.data.meshes.new(name); me.from_pydata(vs,[],fs); u=me.uv_layers.new(name='UVMap')
    for f in me.polygons:
        f.use_smooth=True
        for l in f.loop_indices: w=me.loops[l].vertex_index; u.data[l].uv=(w%(nu+1)/nu*uvs[0],w//(nu+1)/nv*uvs[1])
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); return o
from mathutils.bvhtree import BVHTree
tr=BVHTree.FromPolygons([v.co[:] for v in b.data.vertices],[p.vertices[:] for p in b.data.polygons]); hc=V((0,(P[:,1].min()+P[:,1].max())/2+.004,ez+.012))
brow=ez+.020
def skull(th,el):
    d=V((math.cos(th)*math.cos(el),math.sin(th)*math.cos(el),math.sin(el))); r=tr.ray_cast(hc+d*.3,-d); return ((r[0]-hc).length if r[0] is not None else .05),d
def rim(th): # height of the hat edge: brow in front, over the ears, nape behind
    f=-math.sin(th); return .30*max(f,0)-.10*(1-abs(f))-.42*max(-f,0)
def hat(u,v):
    th=u*2*math.pi; e0=rim(th); el=e0+(math.pi/2-e0)*v; r,d=skull(th,el); e=.0045+.004*max(0,1-v*7)+ .010*v**3*(1-.3*math.cos(6*th)*(1-v)); return hc+d*(r+e)
kn=m_('beanie',img=D+'beanie.jpg',r=.95,nor=D+'knit_n.png'); h1=surf('hat',hat,64,26,kn,uvs=(3,1.4))
def roll(u,v):
    th=u*2*math.pi; ph=v*2*math.pi; r,d=skull(th,rim(th)+.05); return hc+d*(r+.006+.0055*math.cos(ph))+V((0,0,1))*.013*math.sin(ph)
h2=surf('roll',roll,64,10,kn,uvs=(3,.5))
# the wrapped body: hangs from the neck along -Z, back to +Y... shape is a soft curled bundle
def wrap(u,v):
    th=u*2*math.pi; L=.345; z=.006-v*L
    R=.050+.040*(1-math.exp(-v*7)); R*=math.sqrt(max(0,1-max(0,(v-.72)/.28)**2.6)); bend=.018*math.sin(v*math.pi)
    a=1+.12*math.cos(2*th); s=(th/(2*math.pi)+v*.55)%1; fold=.010*math.exp(-((s-.06)/.05)**2)-.007*math.exp(-((s-.0)/.03)**2)
    q=V((math.cos(th)*a*R*1.02,math.sin(th)*R*.86+bend,z)); n=noise.noise(q*17)*.007+noise.noise(q*V((6,6,22)))*.006 if False else noise.noise(q*17)*.007
    return q*(1)+V((math.cos(th),math.sin(th),0))*(fold+n)*min(1,v*8)*min(1,(1-v)*7)
wm=m_('wrap',img=D+'wrap.png',r=.95,nor=D+'waffle_n.png'); w1=surf('wrap',wrap,72,60,wm,uvs=(2,1.5))
def collar(u,v): th=u*2*math.pi; ph=v*2*math.pi; R=.054+.004*math.sin(3*th+1); return V((math.cos(th)*R*1.1,math.sin(th)*R*.92,.002+.008*math.sin(2*th)))+V((math.cos(th),math.sin(th),0))*.011*math.cos(ph)+V((0,0,.014*math.sin(ph)))
w2=surf('collar',collar,60,12,wm,uvs=(2,.3))
for o in(b,ey,la,h1,h2,w1,w2): o.select_set(True)
for o in bpy.data.objects:
    if o not in(b,ey,la,h1,h2,w1,w2): o.select_set(False)
bpy.context.view_layer.objects.active=b
for o in(b,ey,la):
    while len(o.data.uv_layers)>1: o.data.uv_layers.remove(o.data.uv_layers[-1])
    o.data.uv_layers[0].name='UVMap'
bpy.ops.object.join(); b.name='baby'; b.data.name='baby'; 
for o in list(bpy.data.objects):
    if o is not b: bpy.data.objects.remove(o)
bpy.ops.wm.save_as_mainfile(filepath=S+'/blend/baby.blend')
# picture
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=24; sc.cycles.use_denoising=True; sc.render.resolution_x=sc.render.resolution_y=640
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.5,.5,.52,1); w.node_tree.nodes['Background'].inputs[1].default_value=.5
L=bpy.data.objects.new('l',bpy.data.lights.new('l','AREA')); L.data.energy=12; L.data.size=.5; L.location=(.6,-.8,.8); L.rotation_euler=(-L.location).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(L)
c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); sc.collection.objects.link(c); sc.camera=c; c.data.lens=70
for nm_,loc,tt in(('face',(.25,-.5,.18),(0,0,.05)),('all',(.5,-.9,.3),(0,0,-.08))):
    c.location=loc; c.rotation_euler=(V(tt)-V(loc)).to_track_quat('-Z','Y').to_euler(); sc.render.filepath=S+'/work/baby_%s.png'%nm_; bpy.ops.render.render(write_still=True)
