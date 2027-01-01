from sc import *
from mathutils.bvhtree import BVHTree
import numpy as np, random
new(); expo(.55); world((.02,.03,.06),.25)
wall=tmat('painted_plaster_wall',2.4,(.95,1.0,.93),bump=.5); floor=tmat('wood_floor',1.6,(.85,.72,.6)); trim=mat('trim',(.80,.78,.73),.35); wood=tmat('wood_table_001',1.2,(.8,.7,.6))
X0,X1,Y0,Y1,H=-2.7,2.9,-3.6,1.75,2.7; cx,cy=(X0+X1)/2,(Y0+Y1)/2
box((X1-X0,Y1-Y0,.1),(cx,cy,-.05),floor); box((X1-X0,Y1-Y0,.1),(cx,cy,H+.05),mat('ceil',(.82,.81,.78),.9))
box((X1-X0,.1,H),(cx,Y1+.05,H/2),wall); box((.1,Y1-Y0,H),(X0-.05,cy,H/2),wall); box((.1,Y1-Y0,H),(X1+.05,cy,H/2),wall); box((X1-X0,.1,H),(cx,Y0-.05,H/2),wall)
for a in(((X1-X0,.018,.14),(cx,Y1-.009,.07)),((.018,Y1-Y0,.14),(X0+.009,cy,.07)),((.018,Y1-Y0,.14),(X1-.009,cy,.07)),((X1-X0,.05,.06),(cx,Y1-.025,H-.03)),((.05,Y1-Y0,.06),(X0+.025,cy,H-.03)),((.05,Y1-Y0,.06),(X1-.025,cy,H-.03))): box(*a,trim,.004)
# window over the couch, night outside
wx=-.95; box((1.5,.03,1.05),(wx,Y1-.004,1.62),mat('night',(.004,.006,.012),.05))
for dx in(-.75,0,.75): box((.05,.05,1.1),(wx+dx,Y1-.02,1.62),trim,.006)
for dz in(-.55,.55): box((1.55,.05,.05),(wx,Y1-.02,1.62+dz),trim,.006)
cur=tmat('fabric_pattern_07',.7,(.72,.50,.34),.95)
def curtain(x0,x1,y,z0,z1):
    me=bpy.data.meshes.new('cu'); N=90; vs=[];fs=[]
    for i in range(N+1):
        t=i/N; x=x0+(x1-x0)*t
        for z in(z0,z1): vs.append((x,y-.05+(.035 if z==z0 else .025)*math.sin(t*46),z))
    for i in range(N): fs.append((2*i,2*i+2,2*i+3,2*i+1))
    me.from_pydata(vs,[],fs); o=link(bpy.data.objects.new('cu',me)); o.data.materials.append(cur); [setattr(p,'use_smooth',True) for p in me.polygons]
curtain(wx-1.05,wx-.50,Y1-.05,.95,2.28); curtain(wx+.50,wx+1.05,Y1-.05,.95,2.28); cyl(.014,2.3,(wx,Y1-.10,2.31),mat('rod',(.2,.12,.07),.3,.6),(0,90,0))
# Emma, propped up against the couch
g=person('emma','floor',(0,0,0),0,floor=.085); pv=bone(g,'pelvis'); hd=bone(g,'head'); META['emma_head']=list(hd); print('pelvis',pv,'head',hd,'handr',bone(g,'middle_01_r'))
ph('sofa_02',(-.10,1.18,0),0,h=.80,info=True)
mt=tmat('fabric_pattern_05',1.3,(.50,.62,.72),1,name='quilt'); sheet=mat('pad',(.80,.84,.86),.9,bump=.4,noise=420)
cushion((1.15,2.05,.075),(0,pv.y-.72,.038),mt,None,.03,.006); cushion((.80,1.25,.012),(0,pv.y-.72,.080),sheet,(0,0,2),.004,.006)
p1=mat('pil1',(.72,.68,.60),.95,bump=.5,noise=380); p2=tmat('fabric_pattern_07',.45,(.50,.64,.62),.95,name='pil2')
occ(cushion((.66,.20,.46),(0,pv.y+.34,.27),p1,(-38,0,4),.09,.03),cushion((.62,.18,.40),(.03,pv.y+.56,.52),p2,(-36,0,-5),.085,.03)); cushion((.55,.22,.40),(.04,pv.y+.66,.24),p1,(-10,0,3),.09,.03)
# blanket over her legs
bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); T=[]
for o in g.children_recursive:
    if o.type=='MESH' and any(k in o.name for k in('body','pants','shirt')):
        cut=pv.y-.30 if 'body' in o.name else 9
        e=o.evaluated_get(dg); me=e.to_mesh(); T.append(BVHTree.FromPolygons([o.matrix_world@v.co for v in me.vertices],[q.vertices[:] for q in me.polygons if (o.matrix_world@q.center).y<cut])); e.to_mesh_clear()
nx,ny=70,84; xs=np.linspace(-.66,.66,nx); ys=np.linspace(pv.y+.07,pv.y-1.06,ny); Z=np.zeros((ny,nx))
for j,yy in enumerate(ys):
    for i,xx in enumerate(xs):
        h=.092 if abs(xx)<.56 else max(.012,.092-(abs(xx)-.56)*2)
        for t in T:
            r=t.ray_cast(V((xx,yy,1.5)),V((0,0,-1)))
            if r[0] is not None: h=max(h,r[0].z+.016)
        Z[j,i]=h
for _ in range(2): P=np.pad(Z,1,mode='edge'); Z=np.max([P[a:a+ny,b:b+nx] for a in range(3) for b in range(3)],axis=0)
Z0=Z.copy()
for _ in range(60): P=np.pad(Z,1,mode='edge'); Z=np.maximum((P[:-2,1:-1]+P[2:,1:-1]+P[1:-1,:-2]+P[1:-1,2:]+P[1:-1,1:-1])/5,Z0)
def fold(x,y,z): k=min(1,max(0,(z-.09)*5)); return k*(.010*math.sin(x*34+y*9+1)+.007*math.sin(y*27-x*15+2)+.005*math.sin(x*61+.5))+.003*math.sin(x*40+y*33)
vs=[(xx*(1+.02*math.sin(yy*9)),yy,Z[j,i]+.008+fold(xx,yy,Z[j,i])) for j,yy in enumerate(ys) for i,xx in enumerate(xs)]; fs=[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)]
me=bpy.data.meshes.new('blanket'); me.from_pydata(vs,[],fs); bl=link(bpy.data.objects.new('blanket',me)); me.materials.append(mat('blanket',(.085,.15,.25),.95,bump=.6,noise=360)); [setattr(q,'use_smooth',True) for q in me.polygons]
m=bl.modifiers.new('s','SOLIDIFY'); m.thickness=.014; m.offset=-1; m=bl.modifiers.new('ss','SUBSURF'); m.levels=m.render_levels=1; occ(bl)
cu=tube([(x_,ys[0]+.005,z_+.020) for x_,z_ in zip(xs[2:-2:4],Z[1][2:-2:4])],.022,me.materials[0]); occ(cu)
# lamp, tables, books
def lamp(x,y,z,e):
    cyl(.075,.02,(x,y,z+.01),mat('br',(.35,.22,.10),.3,.9),None,.005); sph(.065,(x,y,z+.12),mat('cer',(.45,.22,.14),.15,coat=.5),(1,1,1.5)); cyl(.008,.14,(x,y,z+.27),mat('br2',(.35,.22,.10),.3,.9))
    import bmesh as B; m=mat('shade',(.95,.80,.56),.9,emit=(1,.62,.30),es=2.1); q=B.new(); B.ops.create_cone(q,cap_ends=False,segments=48,radius1=.17,radius2=.115,depth=.21); me=bpy.data.meshes.new('sh'); q.to_mesh(me); q.free(); o=link(bpy.data.objects.new('sh',me)); o.location=(x,y,z+.40); me.materials.append(m); [setattr(f,'use_smooth',True) for f in me.polygons]; x_=o.modifiers.new('s','SOLIDIFY'); x_.thickness=.003; o.visible_shadow=False
    return light('POINT',(x,y,z+.42),e,(1,.68,.38),.07)
ph('side_table_01',(1.42,1.25,0),20,h=.56,info=True); key(lamp(1.42,1.25,.56,58))
ph('side_table_tall_01',(-2.35,1.35,0),0,h=.72); ph('standing_picture_frame_01',(-2.35,1.35,.72),200,h=.22); ph('potted_plant_02',(2.45,1.25,0),0,h=.95,info=True)
ph('fancy_picture_frame_01',(1.35,Y1-.03,1.50),0,h=.5); ph('wall_clock',(.55,Y1-.03,1.9),0,h=.30)
# gas heater on the left wall, towels warming
hx,hy=-2.48,-1.15; cr=mat('heat',(.62,.57,.48),.4,coat=.3); dk=mat('hd',(.03,.03,.03),.5)
box((.34,.86,.66),(hx,hy,.36),cr,.03); box((.02,.72,.40),(hx+.168,hy,.38),dk,.01)
for k in(-.24,0,.24): box((.012,.19,.33),(hx+.178,hy+k,.38),mat('gl%d'%int(k*100),(.5,.1,.02),.8,emit=(1,.27,.05),es=2.0),.004)
for k in range(9): tube([(hx+.195,hy-.36,.20+k*.045),(hx+.195,hy+.36,.20+k*.045)],.0035,mat('st',(.6,.6,.6),.3,.9))
light('AREA',(hx+.24,hy,.40),34,(1,.42,.14),.6,(0,hy,.35),sy=.35); META['heater']=[hx+.2,hy,.55]
tw=[(.82,.80,.74),(.55,.66,.70),(.84,.70,.62)]
for i,c in enumerate(tw): cushion((.42,.32,.05),(hx+.62,hy-.62,.045+i*.055),mat('tw%d'%i,c,.98,bump=.9,noise=260),(0,0,8+i*7),.022,.012)
META['towels']=[hx+.62,hy-.62,.2]
box((.10,.92,.05),(X0+.05,hy,1.18),wood,.006); ph('mantel_clock_01',(X0+.10,hy+.25,1.205),90,h=.2); ph('fancy_picture_frame_01',(X0+.03,hy,1.62),90,h=.6); box((.05,.82,2.05),(X0+.02,-2.75,1.03),mat('dr',(.62,.56,.46),.5),.006); [box((.07,.07,2.12),(X0+.03,-2.75+k*.45,1.06),trim,.006) for k in(-1,1)]; box((.07,.97,.07),(X0+.03,-2.75,2.10),trim,.006); sph(.026,(X0+.09,-2.43,1.0),mat('knob',(.6,.5,.3),.25,.9))
# coffee table pushed aside, with the orange book
ph('modern_coffee_table_01',(2.25,-.55,0),90,h=.38,info=True); box((.155,.215,.012),(2.12,-.55,.387),mat('obk',(.95,.33,.03),.35,coat=.3),.002,(0,0,24)); box((.10,.02,.001),(2.12,-.53,.3936),mat('obw',(1,1,1),.6),0,(0,0,24)); META['book']=[2.12,-.55,.42]
cyl(.034,.10,(2.34,-.28,.43),mat('glass',(.8,.88,.9),.05,trans=.9),None,.004)
ph('wicker_basket_01',(-2.3,.55,0),0,h=.34); box((1.9,1.4,.012),(2.1,-.7,.006),tmat('fabric_pattern_05',1.1,(.62,.36,.30),1),.004)
# toys: there is another child in the house
for i,(c,x,y) in enumerate((((.7,.08,.05),1.95,.50),((.05,.25,.6),2.06,.42),((.85,.6,.05),1.98,.40))): box((.06,.06,.06),(x,y,.03),mat('toy%d'%i,c,.4),.006,(0,0,i*25+10))
# ceiling light
cyl(.17,.07,(.35,-1.1,H-.035),mat('cl',(.9,.88,.8),.5,emit=(1,.82,.58),es=6),None,.03); light('AREA',(.35,-1.1,H-.09),62,(1,.82,.60),.35,(.35,-1.1,0)); light('POINT',(.35,-1.1,H-.35),10,(1,.82,.58),.15)
# ---- our kit, near Emma's feet on the far side ----
PRE=set(bpy.data.objects)
red=mat('kitred',(.42,.018,.018),.75,bump=.4,noise=500); blk=mat('strap',(.015,.015,.017),.7); refl=mat('refl',(.72,.74,.74),.3); wh=mat('comb',(.90,.90,.88),.98,bump=.6,noise=300); ss=mat('steel',(.62,.64,.66),.22,.95); clr=mat('clr',(.75,.86,.90),.12,trans=.75)
kx,ky=-.95,-1.42
box((.95,.62,.008),(kx,ky,.005),mat('drape',(.06,.26,.24),.9,bump=.4,noise=400),.002,(0,0,14))
ca,sa=math.cos(math.radians(14)),math.sin(math.radians(14)); K=lambda x,y,z=0:(kx+x*ca-y*sa,ky+x*sa+y*ca,.010+z)
for i in range(3): cushion((.20,.11,.022),K(-.33,.16,.014+i*.021),wh,(0,0,14+i*3),.009,.004)
for i in range(3):   # cord clamps
    x=-.14+i*.06; box((.012,.07,.010),K(x,.17,.006),mat('clamp',(.20,.55,.80),.4),.003,(0,0,14)); box((.012,.066,.008),K(x+.014,.165,.006),mat('clamp',(.20,.55,.80),.4),.003,(0,0,22))
for s in(-1,1): tube([K(.10+s*.012,.10,.006),K(.10+s*.004,.16,.008),K(.10-s*.006,.22,.008)],.003,ss); torus(.013,.0028,K(.10+s*.016,.085,.006),ss)
cushion((.10,.09,.030),K(.24,.16,.02),mat('bea',(.95,.70,.30),.95,bump=1,noise=150),(0,0,20),.03,.008)
box((.20,.15,.004),K(-.33,-.14,.003),clr,.001,(0,0,8)); box((.20,.012,.006),K(-.33,-.07,.004),mat('zip',(.1,.3,.7),.4),.001,(0,0,8))
sph(.055,K(-.08,-.13,.052),mat('bag',(.55,.70,.78),.25,trans=.3),(1.5,1,1)); cyl(.018,.05,K(.02,-.12,.05),mat('v',(.85,.87,.88),.3),(0,80,14)); o=cyl(.034,.03,K(.065,-.11,.05),clr,(0,90,14),.004,r2=.018)
box((.17,.13,.11),K(.28,-.13,.055),mat('suc',(.85,.55,.05),.4),.015,(0,0,14)); cyl(.035,.10,K(.27,-.18,.15),clr,None,.005); tube([K(.33,-.12,.11),K(.42,-.06,.06),K(.36,.03,.02),K(.24,.02,.012)],.005,clr)
cushion((.46,.27,.29),(-1.95,-2.35,.165),red,(0,0,35),.035,.012); box((.465,.275,.035),(-1.95,-2.35,.19),refl,.004,(0,0,35)); cyl(.052,.44,(-1.55,-2.62,.055),mat('o2',(.9,.9,.9),.3),(90,0,70),.02)
META['kit']=list(K(0,0,.06)); KIT=[o for o in bpy.data.objects if o not in PRE]
b=person('ben','comfort',(-1,0,0),80,floor=.0); t=bone(g,'middle_01_r'); q=bone(b,'middle_01_r'); print('hands emma',t,'ben',q); b.location.x+=t.x-q.x; b.location.y+=t.y-q.y; META['chars']['ben']['pos']=list(b.location); print('ben at',b.location)
person('partner','kneel',(-.30,-2.12,0),172,floor=0.0); bpy.context.view_layer.update()
point('door',(2.05,-2.95,1.60),(-.25,-.05,.62),80,(-48,38),62); point('floor',(.98,-.86,.98),(-.18,.06,.62),84,(-50,38),60)
W,spp,a=args()
if 'baby' in a: poselib.apply(g,'floorbaby'); META['points']['floorbaby']=dict(META['points']['floor']); bpy.context.view_layer.update()
for n in a.get('pts','door,floor').split(','):
    for o in KIT: o.hide_render=(n=='door')
    render(n,W,spp,ref='ref' in a)
    for o in KIT: o.hide_render=False
if 'probe' in a: probe('birth',(hd.x+.1,hd.y-.40,hd.z+.05)); export_occ('birth')
if 'baby' not in a: meta('birth')
