import bpy,sys,os,math,json,glob
sys.path.insert(0,'/tmp/claude-0/s/493378791705/scratchpad')
from mathutils import Vector as V, Matrix as M, Euler
import poselib
S='/tmp/claude-0/s/493378791705/scratchpad/'
META={'chars':{},'points':{},'lights':[]}
def new():
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'
    s.cycles.use_denoising=True; s.cycles.max_bounces=6; s.cycles.diffuse_bounces=4; s.cycles.glossy_bounces=3; s.cycles.transmission_bounces=6; s.cycles.transparent_max_bounces=12; s.cycles.sample_clamp_indirect=6; s.cycles.caustics_reflective=False; s.cycles.caustics_refractive=False
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; return s
def world(col=(0,0,0),st=0,hdr=None,rotz=0):
    n=bpy.context.scene.world.node_tree; b=n.nodes['Background']; b.inputs[1].default_value=st; b.inputs[0].default_value=(*col,1)
    if hdr:
        e=n.nodes.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(S+'ph/hdri/'+hdr+'.hdr'); m=n.nodes.new('ShaderNodeMapping'); m.inputs['Rotation'].default_value[2]=math.radians(rotz); t=n.nodes.new('ShaderNodeTexCoord')
        n.links.new(t.outputs['Generated'],m.inputs[0]); n.links.new(m.outputs[0],e.inputs[0]); n.links.new(e.outputs[0],b.inputs[0])
def mat(name,col=(.5,.5,.5),rough=.5,metal=0,emit=None,es=1,trans=0,coat=0,noise=0,bump=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=es
    if trans: b.inputs['Transmission Weight'].default_value=trans
    if noise or bump:
        t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=noise or 300; t.inputs['Detail'].default_value=4; bp=n.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump or .1; bp.inputs['Distance'].default_value=.004
        co=n.nodes.new('ShaderNodeTexCoord'); n.links.new(co.outputs['Object'],t.inputs['Vector']); n.links.new(t.outputs[0],bp.inputs['Height']); n.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
def tmat(n,scale=1,tint=None,rough=None,bump=1.,name=None,val=1):
    """box-projected Poly Haven texture, scale = metres per tile"""
    m=bpy.data.materials.new(name or n); m.use_nodes=True; g=m.node_tree; b=g.nodes['Principled BSDF']; co=g.nodes.new('ShaderNodeTexCoord'); mp=g.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/scale,)*3
    geo=g.nodes.new('ShaderNodeNewGeometry'); g.links.new(geo.outputs['Position'],mp.inputs[0])
    def im(k,cs):
        f=S+'ph/tex/%s_%s.jpg'%(n,k)
        if not os.path.exists(f): return None
        t=g.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f,check_existing=True); t.projection='BOX'; t.projection_blend=.1
        if cs: t.image.colorspace_settings.name='Non-Color'
        g.links.new(mp.outputs[0],t.inputs[0]); return t.outputs[0]
    d=im('Diffuse',0)
    if tint or val!=1:
        x=g.nodes.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; g.links.new(d,x.inputs[6]); tt=tint or(1,1,1); x.inputs[7].default_value=(tt[0]*val,tt[1]*val,tt[2]*val,1); d=x.outputs[2]
    g.links.new(d,b.inputs['Base Color'])
    r=im('Rough',1)
    if rough is not None: b.inputs['Roughness'].default_value=rough
    elif r: g.links.new(r,b.inputs['Roughness'])
    if bump and r:
        bp=g.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35*bump; bp.inputs['Distance'].default_value=.01
        bw=g.nodes.new('ShaderNodeRGBToBW'); g.links.new(im('Diffuse',0),bw.inputs[0]); g.links.new(bw.outputs[0],bp.inputs['Height']); g.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
def link(o): bpy.context.scene.collection.objects.link(o); return o
def fin(o,m,bev,rot,seg=3,sub=0):
    if m: o.data.materials.append(m)
    if rot: o.rotation_euler=[math.radians(a) for a in rot]
    if bev: x=o.modifiers.new('b','BEVEL'); x.width=bev; x.segments=seg; x.limit_method='ANGLE'; x.angle_limit=.7
    if sub: x=o.modifiers.new('s','SUBSURF'); x.levels=sub; x.render_levels=sub
    if bev or sub:
        for p in o.data.polygons: p.use_smooth=True
        if not sub: x=o.modifiers.new('w','WEIGHTED_NORMAL')
    return o
def box(size,loc,m,bev=.0,rot=None,seg=3,name='box',sub=0):
    x,y,z=[a/2 for a in size]; me=bpy.data.meshes.new(name); me.from_pydata([(i*x,j*y,k*z) for i in(-1,1) for j in(-1,1) for k in(-1,1)],[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); o=link(bpy.data.objects.new(name,me)); o.location=loc; return fin(o,m,bev,rot,seg,sub)
def cushion(size,loc,m,rot=None,r=.05,puff=.02):
    o=box(size,loc,m,r,rot,4); d=bpy.data.textures.new('n','CLOUDS'); d.noise_scale=.18; s=o.modifiers.new('sd','SUBSURF'); s.subdivision_type='SIMPLE'; s.levels=s.render_levels=2; q=o.modifiers.new('d','DISPLACE'); q.texture=d; q.strength=puff; q.mid_level=.5; return o
def cyl(r,h,loc,m,rot=None,bev=0,v=32,r2=None,name='cyl'):
    import bmesh; b=bmesh.new(); bmesh.ops.create_cone(b,cap_ends=True,segments=v,radius1=r,radius2=r if r2 is None else r2,depth=h); me=bpy.data.meshes.new(name); b.to_mesh(me); b.free(); o=link(bpy.data.objects.new(name,me)); o.location=loc
    for p in me.polygons: p.use_smooth=len(p.vertices)==4
    return fin(o,m,bev,rot,2)
def sph(r,loc,m,scale=(1,1,1)):
    import bmesh; b=bmesh.new(); bmesh.ops.create_uvsphere(b,u_segments=32,v_segments=16,radius=r); me=bpy.data.meshes.new('s'); b.to_mesh(me); b.free(); o=link(bpy.data.objects.new('s',me)); o.location=loc; o.scale=scale
    for p in me.polygons: p.use_smooth=True
    me.materials.append(m); return o
def tube(pts,r,m,cyclic=False):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=4; s=c.splines.new('NURBS' if not cyclic else 'NURBS'); s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=(*q,1)
    s.use_endpoint_u=True; s.order_u=4 if len(pts)>3 else len(pts); s.use_cyclic_u=cyclic; s.resolution_u=12; c.materials.append(m); return link(bpy.data.objects.new('t',c))
def torus(R,r,loc,m,rot=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=64,minor_segments=14,location=loc); o=bpy.context.object; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=True
    if rot: o.rotation_euler=[math.radians(a) for a in rot]
    return o
def text(s,size,loc,rot,m,ext=.0005,align='CENTER'):
    c=bpy.data.curves.new('tx','FONT'); c.body=s; c.size=size; c.extrude=ext; c.align_x=align; c.align_y='CENTER'; c.materials.append(m); o=link(bpy.data.objects.new('tx',c)); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]; return o
def ph(n,loc,rotz=0,h=None,scale=1,info=False):
    before=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=S+'ph/%s/%s.gltf'%(n,n)); new_=[o for o in bpy.data.objects if o not in before]
    r=link(bpy.data.objects.new(n,None)); bpy.context.view_layer.update()
    for o in new_:
        if o.parent is None: o.parent=r
    ms=[o for o in new_ if o.type=='MESH']; P=[o.matrix_world@V(c) for o in ms for c in o.bound_box]; lo=V([min(p[i] for p in P) for i in range(3)]); hi=V([max(p[i] for p in P) for i in range(3)])
    if info: print('PH',n,[round(x,2) for x in hi-lo],[round(x,2) for x in lo])
    k=scale if h is None else h/(hi.z-lo.z)
    r.scale=(k,)*3; r.rotation_euler=(0,0,math.radians(rotz)); r.location=V(loc)-V((0,0,lo.z*k)); return r
def light(kind,loc,e,col=(1,1,1),size=.1,to=None,name='l',spot=60,blend=.5,sy=None,cam=False):
    l=bpy.data.lights.new(name,kind); l.energy=e; l.color=col
    if kind=='AREA': l.size=size
    else: l.shadow_soft_size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    if kind=='SPOT': l.spot_size=math.radians(spot); l.spot_blend=blend
    o=link(bpy.data.objects.new(name,l)); o.location=loc; o.visible_camera=cam
    if to: o.rotation_euler=(V(to)-V(loc)).to_track_quat('-Z','Y').to_euler()
    return o
def key(o,**k):
    """also export this light for the live figures; hidden from the light probe"""
    o['key']=1; META['lights'].append(dict(pos=list(o.location),col=list(o.data.color),e=o.data.energy,kind=o.data.type,**k)); return o
def person(who,pose,loc,rotz=0,floor=None,morph=None,shift=None):
    with bpy.data.libraries.load(S+'blend/%s.blend'%who) as (a,b): b.objects=a.objects
    for o in b.objects: link(o)
    rig=[o for o in b.objects if o.type=='ARMATURE'][0]; poselib.apply(rig,pose); rig.rotation_euler=(0,0,math.radians(rotz)); rig.location=loc
    if floor is not None:
        bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); lo=9
        for o in b.objects:
            if o.type=='MESH':
                e=o.evaluated_get(dg); me=e.to_mesh(); lo=min(lo,min((o.matrix_world@v.co).z for v in me.vertices)); e.to_mesh_clear()
        rig.location.z+=floor-lo
    bpy.context.view_layer.update()
    for o in b.objects: o.visible_camera=False; o['person']=1
    META['chars'][who]=dict(pose=pose,pos=list(rig.location),rot=rotz); print(who,pose,'pelvis',[round(x,3) for x in rig.matrix_world@poselib.head(rig,'pelvis')],'head',[round(x,3) for x in rig.matrix_world@poselib.head(rig,'head')],'spine3',[round(x,3) for x in rig.matrix_world@poselib.head(rig,'spine_03')])
    return rig
def bone(rig,b): return rig.matrix_world@poselib.head(rig,b)
def monitor(loc,rotz=0,tilt=-12,scr='screen'):
    """patient monitor / defibrillator; returns the screen quad for the live display"""
    D=mat('mon_body',(.045,.05,.055),.45); G=mat('mon_grey',(.33,.35,.37),.5); Y=mat('mon_y',(.75,.42,.02),.45); B=mat('bl',(.004,.004,.005),.12); r=link(bpy.data.objects.new('monitor',None)); O=[]
    O+=[box((.34,.17,.27),(0,.0,.15),D,.022),box((.32,.02,.25),(0,-.085,.15),G,.012),box((.262,.012,.176),(-.018,-.097,.168),B,.004)]
    O+=[box((.05,.19,.25),(.185,.0,.15),Y,.014),box((.05,.19,.25),(-.185,.0,.15),Y,.014)]
    O+=[tube([(-.15,.02,.28),(-.15,.02,.335),(-.05,.02,.345),(.05,.02,.345),(.15,.02,.335),(.15,.02,.28)],.013,D)]
    for i in range(6): O.append(box((.026,.01,.014),(-.115+i*.039,-.098,.058),mat('k',(.5,.52,.54),.4),.003))
    O.append(cyl(.017,.02,(.135,-.1,.20),mat('kr',(.6,.05,.03),.35),(90,0,0),.003)); O.append(cyl(.015,.02,(.135,-.1,.15),mat('kg',(.05,.45,.12),.35),(90,0,0),.003)); O.append(cyl(.018,.025,(.135,-.1,.10),mat('kk',(.08,.08,.09),.35),(90,0,0),.003))
    for o in O: o.parent=r
    q=link(bpy.data.objects.new(scr,None)); q.parent=r; q.location=(-.018,-.1045,.168)
    r.location=loc; r.rotation_euler=(math.radians(tilt),0,math.radians(rotz)); bpy.context.view_layer.update()
    m=q.matrix_world; META.setdefault('screens',{})[scr]=dict(c=list(m.translation),x=list((m.to_3x3()@V((1,0,0)))),z=list((m.to_3x3()@V((0,0,1)))),w=.252,h=.166); return r
def point(name,loc,to,lon=80,lat=(-50,38),fov=62): META['points'][name]=dict(pos=list(loc),to=list(to),lon=lon,lat=list(lat),fov=fov)
def render(name,W=1024,spp=24,probe=None,ref=False,alpha=False,crop=None):
    if os.environ.get('NOPANO'): META['points'][name].update((lambda d:dict(yaw=math.atan2(-d.x,d.y),pitch=math.atan2(d.z,math.hypot(d.x,d.y))))(V(META['points'][name]['to'])-V(META['points'][name]['pos']))); return
    s=bpy.context.scene; p=META['points'][name]; c=bpy.data.cameras.new('c'); o=link(bpy.data.objects.new('cam',c)); s.camera=o
    o.location=p['pos']; d=V(p['to'])-V(p['pos']); yaw=math.atan2(-d.x,d.y); o.rotation_euler=(math.pi/2,0,yaw); p['yaw']=yaw; p['pitch']=math.atan2(d.z,math.hypot(d.x,d.y))
    c.type='PANO'; c.panorama_type='EQUIRECTANGULAR'; c.longitude_min=-math.radians(p['lon']); c.longitude_max=math.radians(p['lon']); c.latitude_min=math.radians(p['lat'][0]); c.latitude_max=math.radians(p['lat'][1])
    s.render.resolution_x=W; s.render.resolution_y=round(W*(p['lat'][1]-p['lat'][0])/(2*p['lon'])); s.cycles.samples=spp; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.02
    s.render.film_transparent=alpha; f=s.render.image_settings; f.file_format='PNG'; f.color_mode='RGBA' if alpha else 'RGB'
    if ref:
        for q in bpy.data.objects:
            if q.get('person'): q.visible_camera=True
    s.render.filepath=S+'work/pano_%s%s.png'%(name,'_ref' if ref else ''); bpy.ops.render.render(write_still=True)
    if ref:
        for q in bpy.data.objects:
            if q.get('person'): q.visible_camera=False
def probe(name,loc,W=128,spp=128):
    """linear HDR light probe at a figure's position, without people and without the exported key lights"""
    if os.environ.get('NOPANO'): return
    s=bpy.context.scene; c=bpy.data.cameras.new('p'); o=link(bpy.data.objects.new('pcam',c)); s.camera=o; o.location=loc; o.rotation_euler=(math.pi/2,0,0); c.type='PANO'; c.panorama_type='EQUIRECTANGULAR'; c.longitude_min=-math.pi; c.longitude_max=math.pi; c.latitude_min=-math.pi/2; c.latitude_max=math.pi/2
    s.render.resolution_x=W; s.render.resolution_y=W//2; s.cycles.samples=spp; s.render.film_transparent=False; sv=[]
    for q in bpy.data.objects:
        if q.get('person') and q.type=='MESH': sv.append((q,q.hide_render)); q.hide_render=True
        if q.get('key'): sv.append((q,q.hide_render)); q.hide_render=True
        if q.type=='LIGHT' and not q.get('key') and q.data.type=='AREA': q.visible_camera=True
    f=s.render.image_settings; f.file_format='HDR'; f.color_mode='RGB'; s.render.filepath=S+'out/probe_%s.hdr'%name; bpy.ops.render.render(write_still=True)
    for q,h in sv: q.hide_render=h
    for q in bpy.data.objects:
        if q.type=='LIGHT': q.visible_camera=False
def meta(name): json.dump(META,open(S+'out/meta_%s.json'%name,'w'),indent=1)
def args():
    a=dict(x.split('=') for x in sys.argv[1:] if '=' in x); return int(a.get('W',900)),int(a.get('spp',16)),a
OCC=[]
def occ(*o):
    for x in o: OCC.append(x)
def export_occ(name,ratio=.3):
    """depth-only proxy of furniture that can stand in front of a live figure"""
    import numpy as np
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); Vv=[];Ii=[];n=0
    for o in OCC:
        me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); t=bpy.data.objects.new('t',me); link(t); t.matrix_world=o.matrix_world.copy(); me.calc_loop_triangles()
        if len(me.loop_triangles)>700:
            d=t.modifiers.new('d','DECIMATE'); d.ratio=max(ratio,700/len(me.loop_triangles)) if len(me.loop_triangles)<6000 else (9000 if o.name.startswith('blanket') else 2000)/len(me.loop_triangles)
            bpy.context.view_layer.update(); dg2=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(t.evaluated_get(dg2)); me.calc_loop_triangles()
        mw=t.matrix_world; v=[mw@x.co for x in me.vertices]; Vv+= [(p.x,p.z,-p.y) for p in v]; Ii+=[tuple(i+n for i in f.vertices) for f in me.loop_triangles]; n+=len(v); bpy.data.objects.remove(t)
        dg=bpy.context.evaluated_depsgraph_get()
    v=np.array(Vv,'<f4'); i=np.array(Ii,'<u4'); open(S+'out/occ_%s.bin'%name,'wb').write(np.array([len(v),i.size],'<u4').tobytes()+v.tobytes()+i.tobytes()); print('OCC',name,len(v),len(i))
def expo(e):
    bpy.context.scene.view_settings.exposure=e; META['exposure']=e
def stretcher(rig,lean=48,blanket=True,x=0,near=0):
    """ambulance stretcher built around a semi-reclined figure facing -Y"""
    p=bone(rig,'pelvis'); z=p.z-.13; ye=mat('styel',(.80,.52,.02),.35,coat=.3); ch=mat('stch',(.55,.57,.6),.25,.9); mt=mat('mattress',(.03,.045,.075),.5,bump=.15,noise=300); wh=mat('sheet',(.82,.84,.86),.85); O=[]
    O.append(cushion((.56,1.30,.09),(p.x,p.y-.62,z-.045),mt,None,.03,.004)); O.append(cushion((.55,1.0,.012),(p.x,p.y-.5,z+.004),wh,None,.005,.004))
    a=math.radians(lean); u=V((0,math.sin(a),math.cos(a))); n=V((0,-math.cos(a),math.sin(a))); b0=V((p.x,p.y+.12,z-.02))+n*near
    O.append(cushion((.56,.09,.84),b0+u*.42-n*.055,mt,(-lean,0,0),.03,.004)); O.append(cushion((.54,.012,.80),b0+u*.42-n*.006,wh,(-lean,0,0),.005,.004))
    O.append(cushion((.44,.11,.28),b0+u*.74+n*.045,wh,(-lean,0,0),.05,.02))
    for k in(-1,1):
        O.append(tube([(p.x+k*.30,p.y+.05,z-.10),(p.x+k*.30,p.y-1.25,z-.10)],.016,ye)); O.append(tube([b0+u*0+V((k*.30,.05,-.08)),b0+u*.86+V((k*.30,.05,-.08))],.016,ye))
        O.append(tube([(p.x+k*.33,p.y-.10,z-.08),(p.x+k*.33,p.y-.12,z+.13),(p.x+k*.33,p.y-.20,z+.17),(p.x+k*.33,p.y-.55,z+.17),(p.x+k*.33,p.y-.63,z+.13),(p.x+k*.33,p.y-.65,z-.08)],.011,ch))
        tube([(p.x+k*.26,p.y+.15,z-.14),(p.x+k*.24,p.y-1.0,.14)],.016,ye); tube([(p.x+k*.26,p.y-1.1,z-.14),(p.x+k*.24,p.y+.1,.14)],.016,ye)
        for yy in(-1.05,.15): cyl(.075,.04,(p.x+k*.25,p.y+yy,.075),mat('tyre',(.02,.02,.02),.6),(0,90,0),.008)
    if blanket:
        from mathutils.bvhtree import BVHTree
        import numpy as np
        bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); T=[]
        for o in rig.children_recursive:
            if o.type=='MESH' and any(k in o.name for k in('body','suit','shoes','pants')):
                cut=p.y-.35 if 'emma_body' in o.name else 99
                e=o.evaluated_get(dg); me=e.to_mesh(); T.append(BVHTree.FromPolygons([o.matrix_world@v.co for v in me.vertices],[q.vertices[:] for q in me.polygons if (o.matrix_world@q.center).y<cut])); e.to_mesh_clear()
        nx,ny=44,72; xs=np.linspace(-.40,.40,nx); ys=np.linspace(p.y+(.06 if rig.name.startswith('emma') else -.12),p.y-1.30,ny); Z=np.zeros((ny,nx))
        for j,yy in enumerate(ys):
            for i,xx in enumerate(xs):
                h=z+.012 if abs(xx)<.29 else z-.02-(abs(xx)-.29)*1.6
                for t in T:
                    r=t.ray_cast(V((p.x+xx,yy,z+.62)),V((0,0,-1)))
                    if r[0] is not None: h=max(h,r[0].z+.014)
                Z[j,i]=h
        for _ in range(2):
            P=np.pad(Z,1,mode='edge'); Z=np.max([P[a:a+ny,b:b+nx] for a in range(3) for b in range(3)],axis=0)
        Z=Z+.012; Z0=Z.copy()
        for _ in range(9):
            P=np.pad(Z,1,mode='edge'); Z=np.maximum((P[:-2,1:-1]+P[2:,1:-1]+P[1:-1,:-2]+P[1:-1,2:]+P[1:-1,1:-1])/5,Z0)
        rng=np.random.default_rng(3); ph_=rng.uniform(0,6,8)
        vs=[(p.x+xx,yy,Z[j,i]+.005*math.sin(yy*31+xx*9+ph_[0])+.004*math.sin(yy*17-xx*26+ph_[1])) for j,yy in enumerate(ys) for i,xx in enumerate(xs)]
        fs=[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)]
        me=bpy.data.meshes.new('blanket'); me.from_pydata(vs,[],fs); bl=link(bpy.data.objects.new('blanket',me)); me.materials.append(mat('blanket',(.10,.24,.33),.95,bump=.5,noise=420)); [setattr(q,'use_smooth',True) for q in me.polygons]
        m=bl.modifiers.new('s','SOLIDIFY'); m.thickness=.012; m.offset=-1; m=bl.modifiers.new('ss','SUBSURF'); m.levels=m.render_levels=1; O.append(bl)
        O.append(cushion((.60,.13,.035),(p.x,ys[0]-.03,float(Z[2].max())-.0),me.materials[0],None,.016,.01)) if False else None
        for yy in(p.y-.55,p.y-1.0):
            j=int(np.argmin(abs(ys-yy))); pts=[(p.x+xs[i],yy,Z[j,i]+.030) for i in range(2,nx-2,3)]; O.append(tube(pts,.012,mat('belt',(.02,.02,.025),.6)))
    occ(*O); return z
