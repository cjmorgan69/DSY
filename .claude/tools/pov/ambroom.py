"""The back of the ambulance, shared by every scenario. Front of the vehicle is +Y, right-hand side is +X.
Patient on the stretcher along the right-hand wall, head to the front, facing the rear. The attendant (the player) sits on
the left facing forwards, level with the patient's thighs (lead instructor, 1 Jan 2027)."""
from sc import *
PX=.50; EYE=(-.36,-.40,1.24)
def build(who,pose,pt,near=0):
    new(); expo(-.35); world((.01,.012,.02),.2)
    wh=mat('white',(.66,.69,.70),.32,coat=.3); lg=mat('lgrey',(.52,.55,.57),.45); dg=mat('dgrey',(.12,.13,.14),.55); gr=mat('green',(.02,.25,.15),.4); yl=mat('yel',(.85,.62,.03),.35,coat=.4); fl=mat('vinyl',(.20,.23,.26),.35,bump=.25,noise=260); ss=mat('steel',(.6,.62,.64),.28,.9); red=mat('red',(.5,.02,.02),.6,bump=.3,noise=400); gls=mat('gl',(.01,.012,.018),.06)
    g=person(who,pose,(PX,0,0),0); pv=bone(g,'pelvis'); g.location.z+=.74-pv.z; bpy.context.view_layer.update(); META['chars'][who]['pos']=list(g.location); stretcher(g,48,near=near); hd=bone(g,'head'); META[who+'_head']=list(hd); print('head',hd)
    L,R,B,F,H=-.98,1.02,-2.0,1.75,1.92
    box((2,3.75,.06),(0,-.12,-.03),fl); box((2.0,3.75,.05),(0,-.12,H+.02),wh); box((.05,3.75,H),(L-.02,-.12,H/2),wh); box((.05,3.75,H),(R+.02,-.12,H/2),wh); box((2,.05,H),(0,F+.02,H/2),wh)
    # right wall, over the stretcher: lockers, rail, gloves, oxygen outlet, suction, monitor
    D=.30; box((D,2.9,.40),(R-D/2,.25,1.68),wh,.02)
    for i in range(4):
        y=-.86+i*.72; box((.014,.68,.29),(R-D-.005,y,1.68),mat('dr%d'%i,(.38,.50,.53),.10,coat=.8),.01); box((.022,.03,.12),(R-D-.018,y-.27,1.68),dg,.006)
    for i,t in enumerate(('AIRWAY','OXYGEN','DRESSINGS','LINEN')): text(t,.034,(R-D-.014,-.86+i*.72,1.852),(90,0,-90),gr)
    box((.012,2.9,.05),(R-D-.007,.25,1.485),gr,.003)
    box((.02,2.4,.04),(R-.03,.35,1.20),ss,.005)
    for y,c in((.72,(.02,.30,.65)),(.97,(.75,.75,.72)),(1.22,(.05,.40,.20))): box((.09,.17,.15),(R-.09,y,1.15),mat('bx',c,.5),.012); text('GLOVES',.022,(R-.137,y,1.16),(90,0,-90),mat('w',(.9,.9,.9),.5))
    box((.10,.10,.14),(R-.07,.10,1.29),wh,.012); cyl(.022,.07,(R-.15,.10,1.29),mat('flow',(.7,.9,.8),.1),None,.004)
    box((.16,.10,.03),(R-.08,-.36,1.07),dg,.008); mon=monitor((R-.17,-.36,1.09),-84,-8)
    # left wall behind and ahead of the attendant: worktop, drawers, medical kit
    box((.36,1.25,.78),(L+.18,1.10,.39),wh,.015); box((.40,1.29,.03),(L+.20,1.10,.795),lg,.012)
    for i in range(2):
        y=.80+i*.62; box((.012,.58,.33),(L+.367,y,.56),lg,.012); box((.02,.14,.022),(L+.38,y,.66),ss,.006); box((.012,.58,.30),(L+.367,y,.20),lg,.012); box((.02,.14,.022),(L+.38,y,.29),ss,.006)
    cushion((.26,.40,.22),(L+.22,1.28,.92),red,None,.03,.01); text('MEDICAL KIT',.036,(L+.357,1.28,.93),(90,0,90),wh)
    box((.33,1.5,.40),(L+.165,.98,1.68),wh,.02)
    for i in range(2): y=.62+i*.72; box((.014,.68,.29),(L+.335,y,1.68),mat('dl%d'%i,(.38,.50,.53),.10,coat=.8),.01); box((.022,.03,.12),(L+.348,y+.27,1.68),dg,.006)
    box((.012,1.5,.05),(L+.337,.98,1.485),gr,.003)
    # the attendant's own seat, facing forwards
    cushion((.46,.46,.11),(EYE[0]-.10,EYE[1]-.05,.47),dg,None,.04,.01); box((.3,.3,.40),(EYE[0]-.10,EYE[1]-.05,.20),lg,.02)
    # ceiling: LED strips, grab rail
    for x in(-.52,.42): box((.16,2.9,.02),(x,-.1,H-.012),mat('led',(1,1,1),.4,emit=(.92,.97,1),es=7),.004); light('AREA',(x,-.1,H-.04),22,(.92,.97,1),.16,(x,-.1,0),sy=2.8)
    tube([(-.05,1.4,H-.02),(-.05,1.4,H-.10),(-.05,1.3,H-.12),(-.05,-1.4,H-.12),(-.05,-1.5,H-.10),(-.05,-1.5,H-.02)],.016,yl)
    key(light('POINT',(-.34,-.20,H-.28),13,(.95,.98,1),.12))
    # bulkhead to the cab: window, and the doorway line
    box((.74,.02,.44),(-.12,F-.01,1.42),gls,.01); box((.80,.012,.50),(-.12,F-.004,1.42),lg,.02)
    # rear doors with windows
    for k in(-1,1): box((.98,.05,H),(k*.5+.02,B+.02,H/2),wh,.01); box((.62,.02,.5),(k*.5+.02,B+.05,1.42),gls,.01); box((.03,.05,.5),(k*.10+.02,B+.07,1.0),yl,.01)
    cyl(.055,.42,(R-.13,1.5,.35),mat('o2',(.9,.9,.9),.3))
    point(pt,EYE,(hd.x-.05,hd.y+.02,1.02),80,(-50,38),62)
    occ(*[o for o in mon.children if o.type=='MESH'])
    W,spp,a=args(); render(pt,W,spp,ref='ref' in a)
    if 'probe' in a: probe(pt,(hd.x-.12,hd.y-.32,hd.z+.12)); export_occ(pt)
    meta(pt)
