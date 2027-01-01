import sys; sys.path.insert(0,'.')
import bpy,bmesh,math,numpy as np
from mathutils import Vector as V, Matrix as M
import poselib
S='/tmp/claude-0/s/493378791705/scratchpad/'; who=sys.argv[1]
def mk(name,col,rough=.5):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; return m
def skin(o,rig,bone):
    g=o.vertex_groups.new(name=bone); g.add(range(len(o.data.vertices)),1,'REPLACE'); a=o.modifiers.new('a','ARMATURE'); a.object=rig; o.parent=rig
def tube(name,pts,r,m,cyc=False):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=2; s=c.splines.new('NURBS'); s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=(*q,1)
    s.use_endpoint_u=True; s.order_u=3; s.resolution_u=4; s.use_cyclic_u=cyc; t=bpy.data.objects.new(name+'c',c); bpy.context.scene.collection.objects.link(t); bpy.context.view_layer.update()
    me=bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(t); o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); me.materials.clear(); me.materials.append(m); [setattr(p,'use_smooth',True) for p in me.polygons]; return o
if who!='hands':
    bpy.ops.wm.open_mainfile(filepath=S+'blend/%s.blend'%who); rig=bpy.data.objects[who]; body=bpy.data.objects[who+'_body']; poselib.reset(rig)
    if who=='graham':
        H=rig.data.bones['head'].head_local; P=np.array([v.co[:] for v in body.data.vertices]); hd=P[P[:,2]>H.z-.02]; nose=hd[np.argmin(hd[:,1])]; ear=[hd[np.argmax(hd[:,0])],hd[np.argmin(hd[:,0])]]
        print('nose',nose,'ear',ear)
        n=V(nose)+V((0,.012,-.016)); pts=[]
        # find the face surface so the tubing sits on the cheeks
        from mathutils.bvhtree import BVHTree
        T=BVHTree.FromPolygons([v.co[:] for v in body.data.vertices],[p.vertices[:] for p in body.data.polygons])
        def surf(x,z,off=.004):
            r=T.ray_cast(V((x,H.y-.3,z)),V((0,1,0))); return r[0]+V((0,-off,0))
        ez=float(ear[0][2]); ex=float(ear[0][0]); ey=float(ear[0][1])
        nz=n.z-.004; L=[]
        for k in(-1,1):
            a=[surf(0,nz-.004,.005)]
            for x,z in((.012,nz-.002),(.024,nz+.001),(.038,nz+.007),(.050,nz+.014),(.060,nz+.022)):
                p=surf(k*x,z); a.append(p)
            a+= [V((k*(ex-.013),ey-.030,ez+.022)),V((k*(ex-.006),ey-.004,ez+.040)),V((k*(ex-.006),ey+.022,ez+.018)),V((k*(ex-.012),ey+.016,ez-.022)),V((k*.055,H.y-.06,H.z-.030)),V((k*.025,H.y-.115,H.z-.075)),V((0,H.y-.128,H.z-.115))]
            L.append(a)
        cm=mk('cannula',(.62,.86,.80),.25); a=tube('cannula',list(reversed(L[0]))+L[1][1:],.0021,cm)
        pr=[]
        for k in(-1,1): q=surf(k*.007,nz-.003,.005); pr.append(tube('pr',[q,q+V((0,.001,.006)),q+V((0,.007,.011))],.0022,cm))
        bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in [a]+pr]; bpy.context.view_layer.objects.active=a; bpy.ops.object.join(); skin(a,rig,'head')
        # BP cuff: the shirt sleeve of his left upper arm, pushed out
        sh=[o for o in bpy.data.objects if 'casualsuit' in o.name][0]; c=sh.copy(); c.data=sh.data.copy(); c.name='cuff'; bpy.context.scene.collection.objects.link(c); b0=rig.data.bones['upperarm_l']; h0=b0.head_local; d=(b0.tail_local-h0); Ln=d.length; d.normalize()
        gi=c.vertex_groups['upperarm_l'].index; bm=bmesh.new(); bm.from_mesh(c.data); bm.normal_update()
        bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=h0+d*Ln*.42,plane_no=d); bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=h0+d*Ln*.86,plane_no=d)
        dl=bm.verts.layers.deform.verify()
        def ok(v):
            t=(v.co-h0).dot(d)/Ln; r=((v.co-h0)-d*(v.co-h0).dot(d)).length; return .415<t<.865 and r<.12 and v[dl].get(gi,0)>.2
        bmesh.ops.delete(bm,geom=[v for v in bm.verts if not ok(v)],context='VERTS'); bm.normal_update()
        for v in bm.verts:
            v.co+=v.normal*.011
        bm.to_mesh(c.data); bm.free(); c.data.materials.clear(); c.data.materials.append(mk('cuff',(.045,.10,.22),.85)); sol=c.modifiers.new('s','SOLIDIFY'); sol.thickness=.009; sol.offset=-1; c.modifiers.move(len(c.modifiers)-1,0); print('cuff verts',len(c.data.vertices))
        # SpO2 clip
        b1=rig.data.bones['index_03_l']; me=bpy.data.meshes.new('clip'); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=(.020,.040,.021),verts=bm.verts); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.005,segments=3,affect='EDGES'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('clip',me); bpy.context.scene.collection.objects.link(o); me.materials.append(mk('clip',(.55,.62,.68),.4)); me.transform(b1.matrix_local@M.Translation((0,b1.length*.55,0))); skin(o,rig,'index_03_l')
    if who=='emma':
        import addbaby; addbaby.add(rig); addbaby.add(rig,-1,'babyR')
    for o in bpy.data.objects:
        if o.type=='MESH' and o.name.endswith('teeth_base'):
            pass
    bpy.ops.export_scene.gltf(filepath=S+'out/%s.glb'%who,export_format='GLB',export_animations=True,export_animation_mode='ACTIONS',export_force_sampling=False,export_optimize_animation_size=False,export_apply=False,export_morph=True,export_morph_normal=True,export_tangents=False,export_image_format='AUTO',export_yup=True,export_skins=True)
else:
    out=[]
    bpy.ops.wm.open_mainfile(filepath=S+'blend/partner.blend'); rig=bpy.data.objects['partner']; body=bpy.data.objects['partner_body']; suit=bpy.data.objects['partner_male_casualsuit01']
    gl=mk('glove',(.045,.16,.42),.42); gn=gl.node_tree
    def grab(name,fn):
        poselib.reset(rig); fn(rig); dg=bpy.context.evaluated_depsgraph_get(); keep=('hand_r','index','middle','ring','pinky','thumb'); parts=[]
        for o,bones,m in((body,('hand_r','index_01_r','index_02_r','index_03_r','middle_01_r','middle_02_r','middle_03_r','ring_01_r','ring_02_r','ring_03_r','pinky_01_r','pinky_02_r','pinky_03_r','thumb_01_r','thumb_02_r','thumb_03_r','lowerarm_r'),gl),(suit,('lowerarm_r','upperarm_r'),None)):
            me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); idx={o.vertex_groups[b].index for b in bones if b in o.vertex_groups}
            bm=bmesh.new(); bm.from_mesh(me); dl=bm.verts.layers.deform.active; src=o.data; w=[sum(g.weight for g in v.groups if g.group in idx) for v in src.vertices]
            bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[v for v in bm.verts if w[v.index]<.5],context='VERTS')
            bm.to_mesh(me); bm.free(); q=bpy.data.objects.new(name+('_h' if m else '_s'),me); bpy.context.scene.collection.objects.link(q)
            if m: me.materials.clear(); me.materials.append(m); [setattr(p,'material_index',0) for p in me.polygons]
            me.transform(M.Translation(-poselib.head(rig,'hand_r'))); parts.append(q)
        bones={k:poselib.head(rig,k)-poselib.head(rig,'hand_r') for k in('index_01_r','middle_01_r','middle_03_r','index_03_r','thumb_03_r','pinky_01_r')}; print(name,{k:[round(x,3) for x in v] for k,v in bones.items()},'palm',[round(x,3) for x in poselib.palm(rig,'r')]); return parts,bones,poselib.palm(rig,'r')
    # forward = -Y, palm up
    def offer(r):
        poselib.aim(r,'upperarm_r',(-.25,-.6,-1)); poselib.aim(r,'lowerarm_r',(.12,-1,.12)); poselib.hand(r,'r',(.10,-1,.10),(.25,-.1,1)); poselib.curl(r,'r',15,8)
    def grip(r):
        poselib.aim(r,'upperarm_r',(-.25,-.6,-1)); poselib.aim(r,'lowerarm_r',(.20,-1,.22)); poselib.hand(r,'r',(.25,-1,.18),(1,.1,.12)); poselib.curl(r,'r',40,24)
    A,b,pn=grab('offer',offer); c=(b['index_01_r']+b['pinky_01_r'])/2+pn*.026+V((.004,.004,0))
    def cyl(r,h,loc,m,name,rot=None):
        bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,location=loc,vertices=32); o=bpy.context.object; o.name=name; bv=o.modifiers.new('b','BEVEL'); bv.width=min(r,h)*.2; bv.segments=3; o.data.materials.append(m); [setattr(p,'use_smooth',True) for p in o.data.polygons]; return o
    A.append(cyl(.0062,.0042,c,mk('tab',(.92,.92,.90),.6),'offer_tab'))
    B,b,pn=grab('spray',grip); f=(b['middle_01_r']+b['middle_03_r'])/2+pn*.022; B.append(cyl(.0115,.055,f+V((0,-.004,.010)),mk('bottle',(.72,.05,.04),.3),'spray_b')); B.append(cyl(.0105,.022,f+V((0,-.004,.049)),mk('cap',(.93,.93,.92),.35),'spray_c'))
    bpy.ops.object.select_all(action='DESELECT')
    for o in A+B: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=S+'out/hands.glb',export_format='GLB',use_selection=True,export_animations=False,export_apply=True,export_yup=True,export_skins=False)
