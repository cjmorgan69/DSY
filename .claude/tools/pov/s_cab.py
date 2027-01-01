from sc import *
new(); expo(.35); world((.16,.21,.33),.9)
dk=mat('dash',(.075,.08,.088),.62,bump=.25,noise=900); md=mat('mid',(.16,.17,.185),.6,bump=.2,noise=900); sil=mat('sil',(.35,.36,.38),.35,.6); hl=mat('headliner',(.30,.30,.30),.95,bump=.3,noise=600); seat=mat('seat',(.09,.10,.115),.85,bump=.6,noise=700); gl=mat('gloss',(.006,.006,.007),.12)
p=person('partner','drive',(-.42,.18,0),0,floor=.30); hl_=bone(p,'middle_01_l'); hr=bone(p,'middle_01_r'); pv=bone(p,'pelvis'); hd=bone(p,'head'); META['partner_head']=list(hd); print('hands',hl_,hr)
# dash
D=[]
D.append(box((1.86,.62,.16),(0,-1.02,.90),dk,.05)); D.append(box((1.84,.30,.40),(0,-.92,.68),dk,.06)); D.append(box((.42,.36,.62),(.0,-.80,.55),md,.05)); D.append(box((1.86,.5,.10),(0,-1.28,.92),dk,.03))
box((1.84,.012,.012),(0,-.765,.80),sil,.004)
D.append(box((.40,.24,.15),(-.42,-.85,1.0),dk,.05)); box((.32,.01,.10),(-.42,-.725,1.005),gl,.004,(-18,0,0))
for x in(-.49,-.35): torus(.040,.002,(x,-.722,1.005),mat('gau',(1,1,1),.4,emit=(.75,.88,1),es=3),(72,0,0)); box((.002,.002,.030),(x+.008,-.720,1.012),mat('nd',(1,.1,.05),.4,emit=(1,.12,.05),es=6),0,(0,35,0))
box((.03,.002,.02),(-.42,-.721,1.01),mat('spd',(1,1,1),.4,emit=(.9,.95,1),es=2)); 
for x in(-.78,.14+.05,.78): 
    for k in range(4): box((.12,.02,.006),(x,-.762,.87+k*.017),gl,.002)
box((.46,.02,.17),(.56,-.765,.70),md,.012); box((.08,.012,.014),(.56,-.750,.765),sil,.004)
# radio and switch panel
box((.26,.02,.075),(.0,-.617,.72),gl,.006); 
for k in range(6): box((.030,.008,.022),(-.095+k*.038,-.605,.62),mat('btn',(.02,.02,.02),.4,emit=((1,.25,.05) if k<2 else (.2,.6,1) if k<3 else (.35,.9,.5)),es=.9),.003)
box((.11,.004,.03),(-.03,-.606,.725),mat('lcd',(.0,.0,.0),.2,emit=(.35,.8,.55),es=.9)); cyl(.013,.02,(.085,-.605,.72),sil,(90,0,0),.003)
box((.045,.04,.11),(.165,-.60,.70),dk,.014); tube([(.165,-.59,.65),(.17,-.56,.52),(.12,-.58,.46),(.07,-.60,.55)],.005,dk)
# MDT
mx,my,mz=.07,-.655,1.09; r=link(bpy.data.objects.new('mdt',None)); b1=box((.285,.03,.205),(0,0,0),dk,.012); b2=box((.262,.004,.178),(0,-.0,0),gl,.003); b2.location=(0,-.0,0)
c=V((.43,.30,1.45)); dv=(c-V((mx,my,mz))).normalized(); r.location=(mx,my,mz); r.rotation_euler=dv.to_track_quat('Y','Z').to_euler(); b1.parent=r; b2.parent=r; b2.location=(0,.0145,0); cyl(.014,.22,(mx,my-.05,.95),dk); bpy.context.view_layer.update(); m=r.matrix_world.to_3x3(); cc=r.matrix_world@V((0,.0175,0)); META['screens']={'mdt':dict(c=list(cc),x=list(m@V((-1,0,0))),z=list(m@V((0,0,1))),w=.255,h=.170)}
key(light('AREA',tuple(cc+dv*.03),3.2,(.65,.82,1),.24,tuple(cc+dv*.6),sy=.16))
# wheel fitted to the hands
wc=(hl_+hr)/2; R=(hl_-hr).length/2+.012; tilt=62; wc=wc+V((0,-.012,-.035)); D.append(torus(R,.0155,wc,mat('wheel',(.02,.02,.022),.45,bump=.2,noise=600),(tilt,0,0))); hub=wc+V((0,-.035,-.02)); D.append(box((.15,.12,.05),hub,md,.03,(tilt-0,0,0)))
for a in(180,0,270): e=V((math.cos(math.radians(a))*R,math.sin(math.radians(a))*R*math.cos(math.radians(tilt)),math.sin(math.radians(a))*R*math.sin(math.radians(tilt)))); D.append(tube([hub,(hub+wc+e)/2+V((0,-.01,0)),wc+e*.98],.012,md))
tube([hub,V((hub.x,hub.y-.3,hub.z-.12))],.035,dk)
# seats
def st(x,y,z,o=True):
    A=[cushion((.50,.52,.15),(x,y-.16,z-.075),seat,(3,0,0),.05,.012),cushion((.50,.15,.66),(x,y+.23,z+.27),seat,(-14,0,0),.06,.012),cushion((.27,.10,.19),(x,y+.36,z+.71),seat,(-10,0,0),.045,.01)]; box((.44,.46,z-.14),(x,y-.12,(z-.14)/2),dk,.02); return A
D+=st(-.42,pv.y,pv.z-.12); st(.46,pv.y+.12,pv.z-.12)
# seat belt on the driver
s3=bone(p,'spine_03'); 
# body: pillars, doors, roof
for k in(-1,1):
    tube([(k*.93,-1.52,.95),(k*.90,-1.1,1.36),(k*.85,-.62,1.80)],.050,md); box((.07,2.5,.92),(k*.95,-.4,.50),dk,.03); box((.05,2.4,.05),(k*.93,-.4,.965),md,.02); box((.09,.62,1.0),(k*.93,.62,1.45),md,.03); box((.05,1.0,.06),(k*.88,-.15,1.80),md,.02)
    box((.10,.55,.07),(k*.88,-.28,.80),md,.025); tube([(k*.80,-.62,1.60),(k*.79,-.58,1.55),(k*.79,-.42,1.55),(k*.80,-.38,1.60)],.012,dk)
    # mirror
    box((.10,.16,.30),(k*1.16,-1.08,1.22),dk,.035,(0,0,k*12)); box((.17,.05,.05),(k*1.05,-1.12,1.08),dk,.015)
box((1.8,1.9,.06),(0,.25,1.86),hl,.02); box((1.8,.1,.09),(0,-.66,1.83),hl,.03); box((1.9,.1,2),(0,.98,1.0),md); box((1.9,.05,.95),(0,-1.42,.45),dk); box((1.9,2.6,.05),(0,-.3,.0),mat('floor',(.03,.03,.03),.9))
box((.24,.10,.05),(0,-.52,1.80),dk,.015); cyl(.02,.01,(-.05,-.52,1.772),mat('mapl',(1,1,1),.5,emit=(1,.8,.55),es=1.2)); 
for k in(-1,1): box((.40,.14,.018),(k*.42,-.57,1.795),hl,.008,(-14,0,0))
box((.20,.02,.06),(0,-.78,1.70),dk,.012)
for k in(-.45,.40): tube([(k,-1.50,.985),(k+.30,-1.40,1.06),(k+.55,-1.31,1.13)],.007,dk)
light('AREA',(-.05,-.50,1.76),7,(1,.80,.58),.12,(0,-.3,.8)); light('AREA',(-.42,-.60,1.0),1.6,(.7,.85,1),.25,(-.42,.1,1.2))
light('AREA',(0,-2.6,1.9),45,(.62,.75,1),1.6,(0,0,1.0))   # faint light through the windscreen
occ(*D)
point('cab',(.43,.30,1.45),(-.06,-.9,1.18),84,(-52,40),66)
W,spp,a=args(); render('cab',W,spp,ref='ref' in a,alpha=True)
if 'probe' in a: bpy.context.scene.render.film_transparent=False; probe('cab',(hd.x+.12,hd.y-.25,hd.z)); export_occ('cab')
meta('cab')
