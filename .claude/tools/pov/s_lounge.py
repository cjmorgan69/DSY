from sc import *
new(); expo(.6); world((.02,.03,.06),.25)
wall=tmat('beige_wall_001',2.2,(1,.96,.88),bump=.5); carpet=tmat('dirty_carpet',1.6,(1.0,.93,.85),1.0,val=.9); trim=mat('trim',(.78,.75,.69),.35); wood=tmat('wood_table_001',1.2,(.8,.7,.6))
X0,X1,Y0,Y1,H=-3.1,3.2,-3.3,2.0,2.62
box((X1-X0,Y1-Y0,.1),((X0+X1)/2,(Y0+Y1)/2,-.05),carpet)
box((X1-X0,Y1-Y0,.1),((X0+X1)/2,(Y0+Y1)/2,H+.05),mat('ceil',(.82,.81,.78),.9))
box((X1-X0,.1,H),((X0+X1)/2,Y1+.05,H/2),wall); box((.1,Y1-Y0,H),(X0-.05,(Y0+Y1)/2,H/2),wall)
# right wall with hallway opening, front wall behind the camera
box((.1,1.7,H),(X1+.05,Y1-.85,H/2),wall); box((.1,Y1-1.7-.95-Y0,H),(X1+.05,(Y0+Y1-2.65)/2,H/2),wall); box((.1,.95,H-2.08),(X1+.05,Y1-1.7-.475,(H+2.08)/2),wall)
box((1.2,.1,H),(X1+1.3,-.4,H/2),wall); box((3,3,.1),(X1+1.6,-.2,-.05),tmat('wood_floor',1.5)); box((.1,3,H),(X1+1.35,-.2,H/2),wall)
box((X1-X0,.1,H),((X0+X1)/2,Y0-.05,H/2),wall)
for a in((( X1-X0,.018,.11),((X0+X1)/2,Y1-.009,.055)),((.018,Y1-Y0,.11),(X0+.009,(Y0+Y1)/2,.055)),((.018,1.7,.11),(X1-.009,Y1-.85,.055))): box(*a,trim,.004)
for a in(((X1-X0,.05,.06),((X0+X1)/2,Y1-.025,H-.03)),((.05,Y1-Y0,.06),(X0+.025,(Y0+Y1)/2,H-.03)),((.05,Y1-Y0,.06),(X1-.025,(Y0+Y1)/2,H-.03))): box(*a,trim,.015)
for y in(Y1-1.7-.0,Y1-2.65): box((.14,.07,2.1),(X1,y,1.05),trim,.006)
box((.14,1.09,.07),(X1,Y1-2.175,2.1),trim,.006)
# window with curtains on the back wall
wx=-1.55; box((1.5,.03,1.15),(wx,Y1-.004,1.5),mat('night',(.004,.006,.012),.05)); 
for dx in(-.75,0,.75): box((.05,.05,1.2),(wx+dx,Y1-.02,1.5),trim,.006)
for dz in(-.6,.6): box((1.55,.05,.05),(wx,Y1-.02,1.5+dz),trim,.006)
cur=tmat('fabric_pattern_07',.7,(.50,.42,.34),.95)
import bmesh
def curtain(x0,x1,y,z0,z1):
    me=bpy.data.meshes.new('cu'); N=90; vs=[];fs=[]
    for i in range(N+1):
        t=i/N; x=x0+(x1-x0)*t; yy=y-.05+.035*math.sin(t*46)+.012*math.sin(t*17)
        for z in(z0,z1): vs.append((x,yy if z==z0 else y-.05+.025*math.sin(t*46),z))
    for i in range(N): fs.append((2*i,2*i+2,2*i+3,2*i+1))
    me.from_pydata(vs,[],fs); o=link(bpy.data.objects.new('cu',me)); o.data.materials.append(cur); [setattr(p,'use_smooth',True) for p in me.polygons]
curtain(wx-1.02,wx-.52,Y1-.05,.12,2.2); curtain(wx+.50,wx+1.02,Y1-.05,.12,2.2); cyl(.014,2.3,(wx,Y1-.10,2.23),mat('rod',(.2,.12,.07),.3,.6),(0,90,0))
# recliner built around Graham
g=person('graham','recliner',(0,0,0),0,floor=0.0); p=bone(g,'pelvis'); META['graham_head']=list(bone(g,'head'))
lea=mat('leather',(.115,.055,.032),.42,bump=.35,noise=220); lea2=mat('leather2',(.10,.047,.028),.45,bump=.35,noise=220)
sz=p.z-.115; by=p.y+.10
occ(cushion((.60,.62,.20),(0,p.y-.17,sz-.10),lea,(-4,0,0),.06,.02))
R=-26
def back(d,off,size,m,r=.07,pf=.02):
    a=math.radians(-R); cushion(size,(0,by+.05+math.sin(a)*d+off*math.cos(a),sz+math.cos(a)*d-off*math.sin(a)),m,(R,0,0),r,pf)
back(.20,.085,(.60,.17,.34),lea); back(.50,.085,(.62,.18,.34),lea); back(.76,.075,(.60,.20,.25),lea); back(.42,.19,(.78,.12,.98),lea2,.05,.01)
for k in(-1,1):
    occ(cushion((.19,.86,.20),(k*.40,p.y-.13,sz+.10),lea,(-3,0,0),.08,.015)); box((.17,.84,sz+.02),(k*.40,p.y-.13,(sz+.02)/2+.03),lea2,.03)
box((.62,.10,sz-.14),(0,p.y-.47,(sz-.14)/2+.05),lea2,.03); box((.7,.7,.08),(0,p.y-.1,.05),mat('blk',(.02,.02,.02),.6),.01)
# GTN spray on the armrest (his right)
az=sz+.205; ax=-.40; ay=p.y-.40
cyl(.0125,.052,(ax,ay,az+.026),mat('sp',(.75,.08,.06),.3),None,.002); cyl(.0125,.022,(ax,ay,az+.062),mat('spc',(.9,.9,.88),.35),None,.003); META['spray']=[ax,ay,az+.04]
# furniture
BK=[]
st=ph('side_table_01',(-.98,.28,0),20,h=.55,info=True)
def lamp(x,y,z,e,sh=(.95,.78,.52)):
    cyl(.075,.02,(x,y,z+.01),mat('br',(.35,.22,.10),.3,.9),None,.005); sph(.065,(x,y,z+.12),mat('cer',(.16,.27,.26),.15,coat=.5),(1,1,1.5)); cyl(.008,.14,(x,y,z+.27),mat('br2',(.35,.22,.10),.3,.9))
    m=bpy.data.materials.new('shade'); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*sh,1); b.inputs['Roughness'].default_value=.9; b.inputs['Emission Color'].default_value=(1,.60,.27,1); b.inputs['Emission Strength'].default_value=2.1
    import bmesh as bm_; q=bm_.new(); bm_.ops.create_cone(q,cap_ends=False,segments=48,radius1=.17,radius2=.115,depth=.21); me=bpy.data.meshes.new('sh'); q.to_mesh(me); q.free(); o=link(bpy.data.objects.new('sh',me)); o.location=(x,y,z+.40); me.materials.append(m); [setattr(f,'use_smooth',True) for f in me.polygons]; x_=o.modifiers.new('s','SOLIDIFY'); x_.thickness=.003; o.visible_shadow=False
    return light('POINT',(x,y,z+.42),e,(1,.66,.36),.07)
key(lamp(-.98,.28,.55,46))
# mug and tablets box on the table
cyl(.04,.09,(-.86,.12,.595),mat('mug',(.72,.70,.64),.25),None,.004)
ph('sofa_02',(2.05,1.35,0),0,h=.80,info=True)
ph('modern_coffee_table_01',(1.0,-.62,0),0,h=.36,info=True)
ph('modern_wooden_cabinet',(-2.72,-1.0,0),90,h=.62,info=True)
ph('potted_plant_01',(2.9,-2.4,0),0,h=1.1,info=True); ph('wooden_bookshelf_worn',(.55,1.80,0),180,h=1.75,info=True)
ph('fancy_picture_frame_01',(2.15,Y1-.04,1.35),0,h=.62); ph('wall_clock',(-.38,Y1-.03,1.75),0,h=.34,info=True)
import random; random.seed(4)
for lv in(0,1,2,3,4):
    z=.115+lv*.405; x=.0
    while x<1.02:
        if random.random()<.12: x+=random.uniform(.08,.22); continue
        w=random.uniform(.018,.05); hh=random.uniform(.19,.29); c=random.choice([(.25,.05,.04),(.05,.12,.2),(.08,.16,.09),(.5,.42,.3),(.02,.02,.03),(.3,.2,.08),(.45,.45,.42)]); BK.append((w,hh,c,x,z)); x+=w+.002
ph('throw_pillows_01',(1.6,1.45,.42),0,h=.42,info=True); ph('mantel_clock_01',(-2.75,-1.45,.62),90,h=.25,info=True)
rug=box((2.7,2.0,.012),(.45,-.95,.006),tmat('fabric_pattern_05',1.1,(.62,.36,.30),1),.004)
bpy.context.view_layer.update()
for w,hh,c,x,z in BK: box((w,.17,hh),(.04+x,1.72,z*.85+hh/2+.0),mat('bk',c,.6),.002)
# TV with the footy
tv=box((.04,1.22,.70),(-2.78,-.95,1.02),mat('tvb',(.01,.01,.012),.25),.008); box((.005,1.18,.66),(-2.757,-.95,1.02),mat('tvs',(.02,.02,.02),.2,emit=(.10,.30,.09),es=1.7)); META['tv']=dict(c=[-2.75,-.95,1.02],x=[0,-1,0],z=[0,0,1],w=1.18,h=.66)
box((.2,.3,.02),(-2.78,-.95,.64),mat('tvb2',(.01,.01,.012),.25),.005); light('AREA',(-2.7,-.95,1.02),14,(.62,.85,.62),1.1,(0,-.8,.8),sy=.6)
# ceiling light
cyl(.17,.07,(.6,-1.3,H-.035),mat('cl',(.9,.88,.8),.5,emit=(1,.80,.55),es=6),None,.03); light('AREA',(.6,-1.3,H-.09),46,(1,.80,.56),.35,(.6,-1.3,0)); light('POINT',(.6,-1.3,H-.35),9,(1,.80,.56),.15)
light('POINT',(X1+.75,-.1,2.2),30,(1,.82,.6),.1)
# our kit
PRE=set(bpy.data.objects)
mon=monitor((.74,-.72,.362),-50,-12)
red=mat('kitred',(.42,.018,.018),.75,bump=.4,noise=500); blk=mat('strap',(.015,.015,.017),.7); refl=mat('refl',(.72,.74,.74),.3)
cushion((.46,.27,.29),(-.92,-.72,.165),red,(0,0,28),.035,.012); 
o=box((.465,.275,.035),(-.92,-.72,.19),refl,.004,(0,0,28)); tube([(-1.05,-.79,.30),(-1.0,-.76,.38),(-.84,-.68,.38),(-.79,-.65,.30)],.012,blk)
w=text('MEDICAL KIT',.045,(-.855,-.848,.24),(90,0,28),refl)

person('partner','kneel',(1.32,-.18,0),-62,floor=0.012); person('wife','clasp',(-1.62,1.02,0),32,floor=0)
KIT=[o for o in bpy.data.objects if o not in PRE and o.name.split('_')[0] not in('wife',) and not o.name.startswith('wife')]
occ(*[o for o in mon.children if o.type=='MESH'])
gh=V(META['graham_head']); 
point('door',(2.35,-2.35,1.62),(-.15,.05,.95),80,(-46,40),66); point('chair',(-.22,-1.42,1.22),(.10,.12,.98),80,(-50,38),62)
W,spp,a=args()
for n in a.get('pts','door,chair').split(','): 
    if n in META['points']:
        for o in KIT: o.hide_render=(n=='door')
        render(n,W,spp,ref='ref' in a)
        for o in KIT: o.hide_render=False
if 'probe' in a: probe('lounge',(gh.x,gh.y-.45,gh.z-.1))
meta('lounge')
if 'probe' in a: export_occ('lounge')
