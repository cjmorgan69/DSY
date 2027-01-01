import sys,os,re,glob; sys.path.insert(0,'.')
import mpsetup,bpy,bmesh,numpy as np
from PIL import Image
S=mpsetup.S; A=S+'/dl/assets/'
CAST={
 'graham':dict(m=dict(gender=1,age=.80,muscle=.48,weight=.72,proportions=.45,height=.52),skin='old_caucasian_male',hair=('short02','grey'),brow='eyebrow001',clothes=['male_casualsuit03','shoes01'],body=2048,poses=['recliner','stretcher']),
 'wife':dict(m=dict(gender=0,age=.78,muscle=.4,weight=.62,proportions=.5,height=.42),skin='old_caucasian_female',hair=('toigo_curled_under_bob','silver'),brow='eyebrow010',clothes=['toigo_wool_pants','toigo_fisherman_sweater','shoes04'],body=1024,poses=['clasp','wave']),
 'partner':dict(m=dict(gender=0,age=.52,muscle=.6,weight=.5,proportions=.6,height=.55),skin='middleage_caucasian_female',hair=('ponytail01',None),brow='eyebrow010',clothes=['male_casualsuit01','shoes03'],body=1024,poses=['drive','kneel','stand','hold']),
 'nurse':dict(m=dict(gender=1,age=.5,muscle=.55,weight=.5,proportions=.6,height=.55),skin='young_asian_male',hair=('short04',None),brow='eyebrow001',clothes=['toigo_wool_pants','toigo_basic_tucked_t-shirt','shoes06'],body=1024,poses=['hold','stand'],race='asian'),
 'emma':dict(m=dict(gender=0,age=.53,muscle=.42,weight=.60,proportions=.6,height=.5),skin='young_caucasian_female',hair=('braid01',None),brow='eyebrow010',clothes=['toigo_harem_pants','joepal_crude_t-shirt_female'],body=1024,poses=['floor','floorbaby','stretcherbaby','stretcherbabyR'],targets={'stomach/stomach-pregnant-incr':.55}),
 'ben':dict(m=dict(gender=1,age=.55,muscle=.6,weight=.55,proportions=.6,height=.58),skin='young_caucasian_male2',hair=('short03',None),brow='eyebrow001',clothes=['male_casualsuit05','shoes05'],body=1024,poses=['comfort','stand','wave','beside']),
 'midwife':dict(m=dict(gender=0,age=.60,muscle=.5,weight=.58,proportions=.5,height=.48),skin='middleage_african_female',hair=('rehmanpolanski_hair_bun_brown',None),brow='eyebrow010',clothes=['toigo_wool_pants','toigo_basic_tucked_t-shirt','shoes06'],body=1024,poses=['hold','stand'],race='african'),
}
import json as _j
if os.path.exists('cast.json'):
    for _k,_v in _j.load(open('cast.json')).items(): CAST[_k].update(_v)
MORPH={'blink':dict(eyeBlinkLeft=1,eyeBlinkRight=1),'jaw':dict(jawOpen=1),
 'pain':dict(browDownLeft=.8,browDownRight=.8,browInnerUp=.6,eyeSquintLeft=.8,eyeSquintRight=.8,cheekSquintLeft=.7,cheekSquintRight=.7,noseSneerLeft=.35,noseSneerRight=.35,mouthStretchLeft=.14,mouthStretchRight=.14,mouthPressLeft=.4,mouthPressRight=.4,mouthClose=.12,mouthFrownLeft=.3,mouthFrownRight=.3),
 'ou':dict(mouthFunnel=.75,mouthPucker=.45),'ee':dict(mouthStretchLeft=.45,mouthStretchRight=.45,mouthSmileLeft=.25,mouthSmileRight=.25),
 'frown':dict(mouthFrownLeft=.8,mouthFrownRight=.8,browInnerUp=.8),'smile':dict(mouthSmileLeft=.55,mouthSmileRight=.55,cheekSquintLeft=.3,cheekSquintRight=.3)}
def mhmat(d,key):
    for f in glob.glob(d+'/*.mhmat'):
        m=re.search(r'^\s*'+key+r'\s+(\S+)',open(f,errors='ignore').read(),re.M)
        if m and os.path.exists(d+'/'+m.group(1)): return d+'/'+m.group(1)
def tex(src,name,size,fx=None,alpha=False):
    im=Image.open(src).convert('RGBA' if alpha else 'RGB'); im.thumbnail((size,size))
    a=np.asarray(im).astype(float); rgb=a[...,:3]/255
    if fx is not None: rgb=fx(rgb)
    a=a.copy(); a[...,:3]=np.clip(rgb,0,1)*255; im=Image.fromarray(a.astype('uint8'),im.mode)
    if name=='ben_short01': # thin on top in the original: thicken it
        o=a[...,3:]/255; c=(a[...,:3]*(o>.97)).sum((0,1))/(o>.97).sum(); L0=lum(a[...,:3]); a[...,:3]=c*(.55+.45*np.clip(L0/max(1,L0[o>.97].mean()),.5,1.7)); print('hair colour',c)
        a[...,3]=np.clip(a[...,3]*2.6,0,255); im=Image.fromarray(a.astype('uint8'),im.mode)
    p=S+'/out/tex'+os.environ.get('SUF','')+'/'+name+('.png' if alpha else '.jpg'); os.makedirs(os.path.dirname(p),exist_ok=True); im.save(p,quality=88); return p
lum=lambda c:(c@np.array([.3,.59,.11]))[...,None]
def tint(col,gain=1.,flat=0.): return lambda c: np.array(col)*((lum(c)*(1-flat)+lum(c).mean()*flat)*gain)
def region(fA,test,fB): return lambda c: np.where(test(c),fA(c),fB(c))
def mat(name,img,nor=None,rough=.8,alpha=False,sss=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']
    b.inputs['Roughness'].default_value=rough
    t=n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(img); l.new(t.outputs[0],b.inputs['Base Color'])
    if alpha: l.new(t.outputs[1],b.inputs['Alpha'])
    if nor:
        t2=n.new('ShaderNodeTexImage'); t2.image=bpy.data.images.load(nor); t2.image.colorspace_settings.name='Non-Color'; nm=n.new('ShaderNodeNormalMap'); l.new(t2.outputs[0],nm.inputs[1]); l.new(nm.outputs[0],b.inputs['Normal'])
    return m
def build(who):
    c=CAST[who]; mpsetup.init()
    H=mpsetup.svc('humanservice','HumanService'); T=mpsetup.svc('targetservice','TargetService'); C=mpsetup.svc('clothesservice','ClothesService')
    macro=dict(c['m'],cupsize=.5,firmness=.35,race=dict(asian=0.,caucasian=0.,african=0.)); macro['race'][c.get('race','caucasian')]=1.
    b=H.create_human(macro_detail_dict=macro); 
    for t,w in c.get('targets',{}).items(): T.load_target(b,S+'/dl/mpfb/data/targets/'+t+'.target.gz',weight=w,name=os.path.basename(t))
    T.bake_targets(b); b.name='body'
    rig=H.add_builtin_rig(b,'game_engine'); rig.name=who
    parts=[]
    def add(sub,n,typ):
        o=H.add_mhclo_asset(glob.glob(A+sub+'/'+n+'/*.mhclo')[0],b,asset_type=typ,subdiv_levels=0,material_type='MAKESKIN'); o['kind']=sub; o['src']=n; parts.append(o); return o
    add('eyes','low-poly','Eyes'); add('eyebrows',c['brow'],'Eyebrows'); add('eyelashes','eyelashes01','Eyelashes'); add('teeth','teeth_base','Teeth'); add('tongue','tongue01','Tongue'); add('hair',c['hair'][0],'Hair')
    for k in c['clothes']: add('clothes',k,'Clothes')
    for o in parts:
        for m in list(o.modifiers):
            if m.type!='ARMATURE': o.modifiers.remove(m)
        if not any(m.type=='ARMATURE' for m in o.modifiers): print('NO ARM',o.name)
    if who=='emma': # shoulder length: longer hair hangs away from her back when she reclines
        import bmesh
        o=parts[5]; zc=rig.data.bones['neck_01'].head_local.z-.035; bm=bmesh.new(); bm.from_mesh(o.data); n0=len(bm.verts); bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,zc),plane_no=(0,0,1),clear_inner=True); bm.to_mesh(o.data); bm.free(); print('hair trim',o.name,n0,len(o.data.vertices))
    co=lambda o:np.array([v.co[:] for v in o.data.vertices])
    base={o.name:co(o) for o in parts if o['kind'] in('eyebrows','eyelashes','teeth','tongue')}
    res={}
    for mk,mix in MORPH.items():
        for t,w in mix.items():
            T.load_target(b,S+'/dl/fu/targets/faceunits/'+t+'.target',weight=w,name='tmp_'+t)
        kb=[k for k in b.data.shape_keys.key_blocks]
        ref=np.array([v.co[:] for v in kb[0].data]); tot=ref.copy()
        for k in kb[1:]: tot+=(np.array([v.co[:] for v in k.data])-ref)*k.value
        d={'body':tot-ref}
        for o in parts:
            if o.name in base:
                C.fit_clothes_to_human(o,b,set_parent=False); n=co(o); d[o.name]=n-base[o.name]
                for i,v in enumerate(o.data.vertices): v.co=base[o.name][i]
        res[mk]=d
        for k in reversed(kb): b.shape_key_remove(k)
    for o in [b]+parts:
        if o.name in base or o is b:
            o.shape_key_add(name='Basis')
            for mk in MORPH:
                k=o.shape_key_add(name=mk); d=res[mk][o.name]; bs=co(o)
                k.data.foreach_set('co',(bs+d).ravel()); k.value=0
    # hide the skin under clothes: delete it for good, plus the helper geometry
    dele=set(); gi={g.index:g.name for g in b.vertex_groups}
    hidden=[m.vertex_group for m in b.modifiers if m.type=='MASK' and m.invert_vertex_group]; print('mask groups',hidden)
    for v in b.data.vertices:
        g={gi[x.group] for x in v.groups if x.weight>.001}
        if 'body' not in g or (g&set(hidden) and 'neck_01' not in g): dele.add(v.index)
    for m in list(b.modifiers):
        if m.type=='MASK': b.modifiers.remove(m)
    from mathutils.bvhtree import BVHTree
    cl=[o for o in parts if o['kind']=='clothes']; trees=[BVHTree.FromPolygons([v.co[:] for v in o.data.vertices],[p.vertices[:] for p in o.data.polygons]) for o in cl]
    bm=bmesh.new(); bm.from_mesh(b.data); bm.normal_update(); bm.verts.ensure_lookup_table()
    hid=set()
    for v in bm.verts:
        if v.index in dele: continue
        if any(gi[g.group]=='neck_01' and g.weight>.03 for g in b.data.vertices[v.index].groups): continue
        if any(t.ray_cast(v.co+v.normal*-.004,v.normal,.09)[0] is not None for t in trees): hid.add(v.index)
    for _ in range(2): hid={i for i in hid if all(e.other_vert(bm.verts[i]).index in hid or e.other_vert(bm.verts[i]).index in dele for e in bm.verts[i].link_edges)}
    print('ray hidden',len(hid)); dele|=hid
    bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[bm.verts[i] for i in dele],context='VERTS'); bm.to_mesh(b.data); bm.free()
    if who=='wife':
        sw=[t for t,o in zip(trees,cl) if 'sweater' in o['src']][0]; o=[o for o in cl if 'pants' in o['src']][0]
        bm=bmesh.new(); bm.from_mesh(o.data); bm.normal_update()
        d=[v for v in bm.verts if sw.ray_cast(v.co+v.normal*-.03,v.normal,.12)[0] is not None]
        ds=set(d); d=[v for v in d if all(e.other_vert(v) in ds for e in v.link_edges)]
        bmesh.ops.delete(bm,geom=d,context='VERTS'); bm.to_mesh(o.data); bm.free()
    for o in parts:
        if o['src'] in('toigo_basic_tucked_t-shirt','joepal_crude_t-shirt_female') and who!='nurse':
            bm=bmesh.new(); bm.from_mesh(o.data); bm.normal_update()
            for v in bm.verts: v.co+=v.normal*.0028
            bm.to_mesh(o.data); bm.free()
    # only bone weights
    bones={x.name for x in rig.data.bones}
    for o in [b]+parts:
        for g in list(o.vertex_groups):
            if g.name not in bones: o.vertex_groups.remove(g)
        for p in o.data.polygons: p.use_smooth=True
    # materials
    sk=mhmat(A+'skins/'+c['skin'],'diffuseTexture')
    def setm(o,m): o.data.materials.clear(); o.data.materials.append(m); [setattr(p,'material_index',0) for p in o.data.polygons]
    import facemap; fd,fn,rest=facemap.make(who,b,parts,rig,sk,S+'/out/tex'+os.environ.get('SUF','')+'/')
    setm(b,mat('skin',fd,fn,rough=.55)); b.data.materials.append(mat('skinb',rest,rough=.6)); facemap.split(b)
    for o in parts:
        k,s=o['kind'],o['src']; d=A+k+'/'+s
        if k=='eyes': setm(o,mat('eye',tex(glob.glob(A+'eyes/materials/'+('blue*eye.png' if who in('graham','wife') else 'brown*eye.png'))[0],who+'_eye',512,(lambda c:np.where((lum(c)>.55),c*.55+lum(c)*.33,c*.62+lum(c)*.45+.02)) if who in('graham','wife') else (lambda c:np.where((lum(c)>.55),c*.55+lum(c)*.33,c*.50+lum(c)*.16))),rough=.12)); continue
        if k=='tongue': o.data.materials.clear(); src=mhmat(d,'diffuseTexture')
        src=mhmat(d,'diffuseTexture') or (glob.glob(d+'/*.png') or [None])[0]
        nor=mhmat(d,'normalmapTexture')
        fx=None; al=False; r=.85; name=k
        if k in('eyebrows','eyelashes','hair'):
            al=True; r=.6; h=c['hair'][1]
            if k=='eyelashes': fx=lambda c:c*0+.05
            if k=='eyebrows' and h: fx=lambda c:c*0+np.array((.34,.32,.30))
            if h and k=='hair': fx=tint((.80,.78,.75),1.9) if h=='grey' else tint((.93,.88,.80),1.15) if h=='silver' else tint(tuple(h[:3]),h[3],h[4])
            if k=='eyebrows' and h and not isinstance(h,str): fx=lambda c:c*0+np.array(h[:3])*.35
            nor=None
        if k=='teeth': r=.3
        if k=='clothes':
            if s=='male_casualsuit01': fx=tint((.17,.40,.31),1.6)
            if s=='toigo_fisherman_sweater': fx=tint((.30,.44,.62),1.5)
            if who=='nurse' and s!='shoes06': fx=tint((.14,.24,.46),1.7,.3)
            if who=='midwife' and s!='shoes06': fx=tint((.36,.10,.20),1.7,.3)
            if s=='joepal_crude_t-shirt_female': fx=tint((.50,.60,.58),.92)
            if who=='wife' and s=='toigo_wool_pants': fx=tint((.42,.38,.36),1.1)
        ao=mhmat(d,'aomapTexture')
        if ao and k=='clothes':
            A2=np.asarray(Image.open(ao).convert('L').resize((2048,2048))).astype(float)[...,None]/255; f0=fx
            im0=Image.open(src).convert('RGB').resize((2048,2048)); src=S+'/work/'+who+s+'_ao.png'
            Image.fromarray((np.asarray(im0)*(.25+.75*A2)).astype('uint8')).save(src)
        if src: setm(o,mat(name+'_'+s,tex(src,who+'_'+s,(512 if k in('eyebrows','eyelashes') else 256) if k in('eyebrows','eyelashes','teeth','tongue') else 1024 if (who=='nurse' or 'shoes' in s) else 1536,fx,al),nor and tex(nor,who+'_'+s+'_n',1024),r,al))
        else: print('no tex',s)
    for o in [b]+parts:
        o.name=who+'_'+o['src'] if 'src' in o else who+'_body'; print(o.name,len(o.data.vertices),[m.name for m in o.data.materials],[m.type for m in o.modifiers], o.parent and o.parent.name)
    import poselib
    rig.animation_data_create()
    for p in c['poses']:
        poselib.apply(rig,p); act=bpy.data.actions.new(who+'_'+p); act.use_fake_user=True; rig.animation_data.action=act
        for pb in rig.pose.bones:
            pb.rotation_mode='QUATERNION'; pb.keyframe_insert('rotation_quaternion',frame=1); pb.keyframe_insert('location',frame=1)
        rig.animation_data.action=None
    poselib.reset(rig)
    bpy.ops.wm.save_as_mainfile(filepath=S+'/blend/'+who+os.environ.get('SUF','')+'.blend')
if __name__=='__main__':
    if len(sys.argv)>2:
        import json; CAST[sys.argv[1]].update(json.loads(sys.argv[2]))
    build(sys.argv[1])
