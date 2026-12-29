from sc import *
new(); expo(-.15); world((.5,.55,.6),.05)
wl=mat('w',(.60,.67,.66),.7); wh=mat('white',(.82,.84,.84),.35); lg=mat('lg',(.5,.53,.55),.45); dg=mat('dg',(.1,.11,.12),.5); ss=mat('steel',(.6,.62,.64),.25,.95); fl=mat('vinyl',(.36,.42,.43),.18,bump=.08,noise=120); oak=mat('oak',(.42,.27,.15),.4)
g=person('graham','stretcher',(0,.0,0),0); pv=bone(g,'pelvis'); g.location.z+=.80-pv.z; g.location.y+=.35-pv.y; bpy.context.view_layer.update(); META['chars']['graham']['pos']=list(g.location); stretcher(g,48); hd=bone(g,'head'); META['graham_head']=list(hd)
W0,W1,Y0,Y1,H=-3.2,3.0,-3.6,2.0,2.7
box((6.2,5.6,.1),(-.1,-.8,-.05),fl); box((6.2,5.6,.1),(-.1,-.8,H+.05),mat('ceil',(.8,.81,.8),.9)); box((6.2,.1,H),(-.1,Y1+.05,H/2),wl); box((.1,5.6,H),(W0-.05,-.8,H/2),wl); box((.1,5.6,H),(W1+.05,-.8,H/2),wl); box((6.2,.1,H),(-.1,Y0-.05,H/2),wl)
for x in range(-5,6): box((.012,5.6,.006),(x*.6,-.8,H-.002),lg)
for y in range(-6,4): box((6.2,.012,.006),(-.1,y*.6,H-.002),lg)
box((6.2,.03,.9),(-.1,Y1-.01,.45),mat('wains',(.36,.47,.47),.5),.004); box((6.2,.05,.05),(-.1,Y1-.02,.92),oak,.008)
# bedhead services panel
box((2.5,.10,.26),(0,Y1-.05,1.42),wh,.015); box((2.5,.012,.03),(0,Y1-.105,1.50),mat('stripe',(.05,.32,.36),.4),.002)
for i,x in enumerate((-1.0,-.8,-.6)): cyl(.030,.05,(x,Y1-.12,1.40),mat('ou%d'%i,[(.9,.9,.9),(.02,.02,.02),(.75,.62,.05)][i],.35),(90,0,0),.004)
for x in(.25,.42,.6,.78): box((.085,.012,.06),(x,Y1-.105,1.40),wh,.004); [cyl(.004,.01,(x+k,Y1-.112,1.40),dg,(90,0,0)) for k in(-.015,.015)]
box((.11,.09,.17),(-.95,Y1-.15,1.60),wh,.01); cyl(.045,.13,(-.60,Y1-.17,1.23),mat('jar',(.8,.86,.88),.12,trans=.6),None,.008)
# wall monitor on an arm
box((.05,.30,.05),(.62,Y1-.15,1.93),dg,.01); box((.56,.05,.38),(.62,Y1-.32,1.95),dg,.015,(8,0,-8)); r=link(bpy.data.objects.new('q',None)); r.location=(.62,Y1-.32,1.95); r.rotation_euler=[math.radians(a) for a in(8,0,-8)]; bpy.context.view_layer.update(); m=r.matrix_world.to_3x3(); META['screens']={'screen':dict(c=list(r.matrix_world@V((0,-.028,0))),x=list(m@V((1,0,0))),z=list(m@V((0,0,1))),w=.52,h=.342)}
# curtain rails and curtains
import bmesh
cu=mat('curt',(.30,.48,.52),.85,bump=.3,noise=500)
def curtain(p0,p1,z0=.25,z1=2.3,k=60):
    vs=[];fs=[];N=140; d=(V(p1)-V(p0)); n=V((-d.y,d.x)).normalized()
    for i in range(N+1):
        t=i/N; q=V(p0)+d*t; a=.045*math.sin(t*k)+.02*math.sin(t*k*.37); 
        for z,s in((z0,1),(z1,.6)): vs.append((q.x+n.x*a*s,q.y+n.y*a*s,z))
    for i in range(N): fs.append((2*i,2*i+2,2*i+3,2*i+1))
    me=bpy.data.meshes.new('c'); me.from_pydata(vs,[],fs); o=link(bpy.data.objects.new('c',me)); me.materials.append(cu); [setattr(f,'use_smooth',True) for f in me.polygons]
curtain((-2.15,Y1-.1),(-2.15,.7)); curtain((2.2,Y1-.1),(2.2,-.3),k=75)
for x in(-2.15,2.2): box((.03,4.2,.03),(x,-.1,2.33),ss)
# drip stand, trolley, sink, clock, chair
cyl(.012,1.9,(-1.15,1.35,.98),ss); [cyl(.02,.03,(-1.15+.22*math.cos(a),1.35+.22*math.sin(a),.03),dg) for a in(0,1.26,2.5,3.77,5.03)]; [tube([(-1.15,1.35,.12),(-1.15+.22*math.cos(a),1.35+.22*math.sin(a),.05)],.009,ss) for a in(0,1.26,2.5,3.77,5.03)]; box((.13,.12,.22),(-1.15,1.28,1.25),wh,.02); box((.09,.005,.05),(-1.15,1.217,1.28),mat('pl',(0,0,0),.2,emit=(.2,.8,.5),es=1)); tube([(-1.25,1.35,1.92),(-1.15,1.35,1.95),(-1.05,1.35,1.92)],.007,ss)
box((.62,.46,.82),(1.62,1.55,.50),mat('trol',(.05,.24,.44),.4),.02); [box((.56,.012,.14),(1.62,1.315,.22+i*.165),lg,.01) for i in range(4)]; box((.64,.48,.03),(1.62,1.55,.93),wh,.01); box((.2,.13,.09),(1.5,1.5,.99),mat('gb',(.02,.3,.6),.5),.006); box((.2,.13,.09),(1.75,1.55,.99),mat('gb2',(.7,.7,.68),.5),.006)
ph('wall_clock',(-1.55,Y1-.03,2.0),0,h=.32)
box((.9,.06,2.15),(W0+.03,-1.9,1.08),oak,.01,(0,0,90))
for x in(-1.2,1.1):
    for y in(.6,-1.6): box((1.15,.55,.02),(x,y,H-.008),mat('pan',(1,1,1),.5,emit=(.95,.98,1),es=5)); light('AREA',(x,y,H-.03),34,(.95,.98,1),1.1,(x,y,0),sy=.5)
key(light('POINT',(1.0,-.7,2.35),16,(.97,.99,1),.25))
person('nurse','hold',(-1.05,.42,0),52,floor=0); person('partner','stand',(1.02,.55,0),-28,floor=0); META['nurse_head']=0
point('ed',(.40,-1.40,1.60),(-.22,.45,1.12),80,(-50,38),62)
W,spp,a=args(); render('ed',W,spp,ref='ref' in a)
if 'probe' in a: probe('ed',(hd.x,hd.y-.5,hd.z+.15)); export_occ('ed')
meta('ed')
