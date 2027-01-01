from sc import *
new(); expo(-.35); world((.01,.012,.02),.2)
wh=mat('white',(.66,.69,.70),.32,coat=.3); lg=mat('lgrey',(.52,.55,.57),.45); dg=mat('dgrey',(.12,.13,.14),.55); gr=mat('green',(.02,.25,.15),.4); yl=mat('yel',(.85,.62,.03),.35,coat=.4); per=mat('perspex',(.55,.66,.70),.08,trans=.0); fl=mat('vinyl',(.20,.23,.26),.35,bump=.25,noise=260); ss=mat('steel',(.6,.62,.64),.28,.9); red=mat('red',(.5,.02,.02),.6,bump=.3,noise=400)
g=person('emma','stretcherbaby',(-.10,.0,0),0); pv=bone(g,'pelvis'); g.location.z+=.74-pv.z; bpy.context.view_layer.update(); META['chars']['emma']['pos']=list(g.location); stretcher(g,48); hd=bone(g,'head'); META['emma_head']=list(hd); print('head',hd)
L,Rr,B,F,H=-.98,1.02,-2.0,1.75,1.92
box((2,3.75,.06),(0,-.12,-.03),fl); box((2.0,3.75,.05),(0,-.12,H+.02),wh); box((.05,3.75,H),(L-.02,-.12,H/2),wh); box((.05,3.75,H),(Rr+.02,-.12,H/2),wh); box((2,.05,H),(0,F+.02,H/2),wh)
# left wall: bench units and overhead lockers with sliding doors
box((.36,2.5,.78),(L+.18,.45,.39),wh,.015); box((.40,2.54,.03),(L+.20,.45,.795),lg,.012)
for i in range(4):
    y=-.55+i*.64; box((.012,.60,.33),(L+.367,y,.56),lg,.012); box((.02,.14,.022),(L+.38,y,.66),ss,.006); box((.012,.60,.30),(L+.367,y,.20),lg,.012); box((.02,.14,.022),(L+.38,y,.29),ss,.006)
box((.33,2.9,.44),(L+.165,.25,1.64),wh,.02)
for i in range(4):
    y=-.86+i*.72; box((.014,.68,.32),(L+.335,y,1.64),mat('dr%d'%i,(.38,.50,.53),.10,coat=.8),.01); box((.022,.03,.12),(L+.348,y+.27,1.64),dg,.006)
for i,t in enumerate(('AIRWAY','OXYGEN','DRESSINGS','LINEN')): text(t,.034,(L+.344,-.86+i*.72,1.832),(90,0,90),gr)
box((.012,2.9,.05),(L+.337,.25,1.425),gr,.003)
# wall rail with kit between bench and lockers
box((.02,2.4,.04),(L+.03,.4,1.18),ss,.005); 
for y,c in((.55,(.02,.30,.65)),(.80,(.75,.75,.72)),(1.05,(.05,.40,.20))): box((.09,.17,.15),(L+.09,y,1.13),mat('bx',c,.5),.012); text('GLOVES',.022,(L+.137,y,1.14),(90,0,90),mat('w',(.9,.9,.9),.5))
cyl(.035,.16,(L+.10,.28,.89),mat('hs',(.8,.85,.88),.2,trans=.5),None,.01)
box((.10,.10,.14),(L+.07,.25,1.27),wh,.012); cyl(.022,.07,(L+.15,.25,1.27),mat('flow',(.7,.9,.8),.1),None,.004)
cushion((.26,.40,.22),(L+.22,.98,.92),red,None,.03,.01); text('MEDICAL KIT',.036,(L+.357,.98,.93),(90,0,90),wh)
# monitor on its bracket, turned to the attendant
box((.10,.12,.05),(L+.32,-.42,.835),dg,.01); mon=monitor((L+.36,-.42,.865),62,-6)
# ceiling: LED strips, grab rail, vents
for x in(-.42,.52): box((.16,2.9,.02),(x,-.1,H-.012),mat('led',(1,1,1),.4,emit=(.92,.97,1),es=7),.004); light('AREA',(x,-.1,H-.04),22,(.92,.97,1),.16,(x,-.1,0),sy=2.8)
tube([(.05,1.4,H-.02),(.05,1.4,H-.10),(.05,1.3,H-.12),(.05,-1.4,H-.12),(.05,-1.5,H-.10),(.05,-1.5,H-.02)],.016,yl)
key(light('POINT',(.52,-.35,H-.30),13,(.95,.98,1),.12))
# front bulkhead: attendant seat, window to cab
box((.7,.02,.42),(-.25,F-.01,1.42),mat('gl',(.01,.012,.018),.06),.01); 
cushion((.46,.44,.12),(.62,1.05,.52),dg,None,.04,.01); cushion((.46,.12,.62),(.62,1.32,.88),dg,(-6,0,0),.05,.01); box((.3,.3,.42),(.62,1.1,.22),lg,.02)
box((.05,.9,.62),(Rr-.01,.35,1.42),lg,.02); box((.01,.8,.52),(Rr-.04,.35,1.42),mat('gl2',(.01,.012,.018),.05),.01)
# rear doors with windows
for k in(-1,1): box((.98,.05,H),(k*.5+.02,B+.02,H/2),wh,.01); box((.62,.02,.5),(k*.5+.02,B+.05,1.42),mat('gl3',(.008,.01,.016),.05),.01); box((.03,.05,.5),(k*.10+.02,B+.07,1.0),yl,.01)
cyl(.055,.42,(Rr-.13,1.5,.35),mat('o2',(.9,.9,.9),.3)); 
point('mamb',(.60,-.42,1.24),(-.22,.22,1.02),80,(-50,38),62)
occ(*[o for o in mon.children if o.type=='MESH'])
W,spp,a=args(); render('mamb',W,spp,ref='ref' in a)
if 'probe' in a: probe('mamb',(hd.x+.1,hd.y-.32,hd.z+.12)); export_occ('mamb')
meta('mamb')
