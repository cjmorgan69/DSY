import bpy,math
from mathutils import Vector as V, Matrix as M, Quaternion as Q
def upd(): bpy.context.view_layer.update()
def setrot(rig,b,R):
    """rotate bone b about its own head by world(armature)-space quaternion R"""
    p=rig.pose.bones[b]; m=p.matrix.copy(); h=m.translation.copy()
    p.matrix=M.Translation(h)@R.to_matrix().to_4x4()@M.Translation(-h)@m; upd()
def ydir(rig,b): return (rig.pose.bones[b].matrix.to_3x3()@V((0,1,0))).normalized()
def aim(rig,b,d): setrot(rig,b,ydir(rig,b).rotation_difference(V(d).normalized()))
def head(rig,b): return rig.pose.bones[b].matrix.translation.copy()
def rot(rig,b,axis,deg): setrot(rig,b,Q(V(axis),math.radians(deg)))
def ik(rig,s,target,pole):
    up,lo,ha='upperarm_'+s,'lowerarm_'+s,'hand_'+s
    a=head(rig,up); L1=(head(rig,lo)-a).length; L2=(head(rig,ha)-head(rig,lo)).length
    t=V(target); d=t-a; D=min(d.length,(L1+L2)*.995); n=d.normalized()
    x=(L1*L1-L2*L2+D*D)/(2*D); h=math.sqrt(max(0,L1*L1-x*x))
    p=V(pole); p=(p-n*p.dot(n)).normalized(); e=a+n*x+p*h
    aim(rig,up,e-a); aim(rig,lo,a+n*D-head(rig,lo))
def palm(rig,s):
    h=head(rig,'hand_'+s); a=head(rig,'index_01_'+s)-h; b=head(rig,'pinky_01_'+s)-h
    n=a.cross(b).normalized(); return n if s=='r' else -n   # points out of the palm
def hand(rig,s,d,pn):
    aim(rig,'hand_'+s,d); c=palm(rig,s); y=V(d).normalized(); t=V(pn); t=(t-y*t.dot(y)).normalized(); c=(c-y*c.dot(y)).normalized()
    ang=c.angle(t); 
    if c.cross(t).dot(y)<0: ang=-ang
    # share twist with the forearm so the wrist does not candy-wrap
    f=ydir(rig,'lowerarm_'+s); setrot(rig,'lowerarm_'+s,Q(f,ang*.5)); aim(rig,'hand_'+s,d)
    c=palm(rig,s); c=(c-y*c.dot(y)).normalized(); ang=c.angle(t)
    if c.cross(t).dot(y)<0: ang=-ang
    setrot(rig,'hand_'+s,Q(y,ang))
def curl(rig,s,a,thumb=15,which=('index','middle','ring','pinky')):
    pn=palm(rig,s)
    for f in which:
        for i in(1,2,3):
            b='%s_0%d_%s'%(f,i,s); d=ydir(rig,b); ax=d.cross(pn).normalized()
            setrot(rig,b,Q(ax,math.radians(a)))
            pn=(Q(ax,math.radians(a))@pn) if False else pn
            pn2=palm(rig,s); pn=pn2
    if thumb:
        for i in(2,3):
            b='thumb_0%d_%s'%(i,s); d=ydir(rig,b); idx=(head(rig,'middle_01_'+s)-head(rig,b)).normalized(); ax=d.cross(idx).normalized(); setrot(rig,b,Q(ax,math.radians(thumb)))
def reset(rig):
    for p in rig.pose.bones: p.matrix_basis=M()
    upd()
def legs(rig,thigh,calf,foot,spread=.12):
    for s,k in(('l',1),('r',-1)):
        aim(rig,'thigh_'+s,(k*spread+thigh[0],thigh[1],thigh[2])); aim(rig,'calf_'+s,(k*spread*.4,calf[1],calf[2])); aim(rig,'foot_'+s,(k*.12,foot[1],foot[2]))
def torso(rig,lean,neck=0,headr=0):
    rot(rig,'pelvis',(1,0,0),-lean*.6); rot(rig,'spine_01',(1,0,0),-lean*.2); rot(rig,'spine_02',(1,0,0),-lean*.2)
    if neck: rot(rig,'neck_01',(1,0,0),neck)
    if headr: rot(rig,'head',(1,0,0),headr)
def rest_arm(rig,s,out=.22,fwd=0):
    k=1 if s=='l' else -1
    aim(rig,'upperarm_'+s,(k*out,.05,-1)); aim(rig,'lowerarm_'+s,(k*out*.4,-.25-fwd,-1)); hand(rig,s,(k*.02,-.25-fwd,-1),(-k,0,0)); curl(rig,s,14)

def P_recliner(rig):
    torso(rig,24,8,8); legs(rig,(0,-1,.10),(0,-.22,-1),(0,-1,-.35),.14)
    c=head(rig,'spine_03'); 
    ik(rig,'r',c+V((-.085,-.185,.145)),(-1,-.2,-.7)); hand(rig,'r',(1,.08,.30),(0.1,1,-.1)); curl(rig,'r',7,8)
    s=head(rig,'upperarm_l'); aim(rig,'upperarm_l',(.32,-.35,-1)); aim(rig,'lowerarm_l',(.10,-1,-.06)); hand(rig,'l',(0,-1,-.12),(0,-.1,-1)); curl(rig,'l',16)
def P_stretcher(rig):
    torso(rig,48,6,14); legs(rig,(0,-1,.12),(0,-1,-.13),(0,-.45,1),.09)
    for s,k in(('l',1),('r',-1)):
        aim(rig,'upperarm_'+s,(k*.30,-.35,-1)); aim(rig,'lowerarm_'+s,(-k*.32,-1,-.05)); hand(rig,s,(-k*.30,-1,-.05),(0,-.1,-1)); curl(rig,s,14)
def P_drive(rig):
    torso(rig,14,4,6); legs(rig,(0,-1,.12),(0,-.55,-1),(0,-1,-.45),.12)
    c=head(rig,'spine_03')
    for s,k in(('l',1),('r',-1)):
        ik(rig,s,c+V((k*.165,-.44,-.06)),(k*.7,0,-1)); hand(rig,s,(-k*.25,-.75,.55),(-k*.75,-.55,-.2)); curl(rig,s,52,30)
def P_stand(rig):
    aim(rig,'thigh_l',(.06,0,-1)); aim(rig,'thigh_r',(-.06,0,-1)); aim(rig,'calf_l',(.03,.03,-1)); aim(rig,'calf_r',(-.03,.03,-1))
    rest_arm(rig,'l'); rest_arm(rig,'r')
def P_clasp(rig):
    P_stand(rig); c=head(rig,'spine_02')
    ik(rig,'l',c+V((.05,-.27,.02)),(1,.2,-.8)); hand(rig,'l',(-1,-.25,.25),(.1,1,0)); curl(rig,'l',30)
    ik(rig,'r',c+V((-.06,-.31,.0)),(-1,.2,-.8)); hand(rig,'r',(1,-.1,.25),(0,1,0)); curl(rig,'r',30)
def P_wave(rig):
    P_stand(rig); s=head(rig,'upperarm_r'); aim(rig,'upperarm_r',(-1,-.25,.15)); aim(rig,'lowerarm_r',(-.25,-.25,1)); hand(rig,'r',(-.15,-.1,1),(0,-1,0)); curl(rig,'r',5)
def P_kneel(rig):
    torso(rig,-14,-4,-4)
    aim(rig,'thigh_l',(.12,-1,-.05)); aim(rig,'calf_l',(.02,.1,-1)); aim(rig,'foot_l',(.1,-1,-.35))
    aim(rig,'thigh_r',(-.10,-.05,-1)); aim(rig,'calf_r',(0,1,-.05)); aim(rig,'foot_r',(0,.55,-1))
    c=head(rig,'spine_03')
    for s,k in(('l',1),('r',-1)):
        ik(rig,s,c+V((k*.10,-.42,-.16)),(k*.8,0,-1)); hand(rig,s,(-k*.2,-1,-.25),(-k*.3,0,-1)); curl(rig,s,24)
def P_hold(rig):
    P_stand(rig); c=head(rig,'spine_02')
    for s,k in(('l',1),('r',-1)):
        ik(rig,s,c+V((k*.12,-.33,.02)),(k*.8,.1,-1)); hand(rig,s,(-k*.3,-1,.15),(-k*.6,.2,.6)); curl(rig,s,30)
def _floor(rig):
    torso(rig,40,6,12)
    for s,k in(('l',1),('r',-1)):
        aim(rig,'thigh_'+s,(k*.30,-.92,.62)); aim(rig,'calf_'+s,(k*.02,-.42,-1)); aim(rig,'foot_'+s,(k*.12,-1,-.22))
def P_floor(rig):
    _floor(rig); c=head(rig,'spine_01')
    ik(rig,'l',c+V((.10,-.215,.270)),(1,.1,-.5)); hand(rig,'l',(-.85,-.50,-.02),(0,.55,-1)); curl(rig,'l',20)
    aim(rig,'upperarm_r',(-.55,-.30,-1)); aim(rig,'lowerarm_r',(-.42,-1,.12)); hand(rig,'r',(-.30,-1,.20),(-.2,.2,1)); curl(rig,'r',30,20)
def _cradle(rig,lean,side=1):
    near,far=('l','r') if side>0 else ('r','l')
    c=head(rig,'spine_03'); a=math.radians(lean); f=V((0,-math.cos(a),math.sin(a))); u=V((0,math.sin(a),math.cos(a))); x=V((side,0,0))
    ik(rig,near,c+x*.03+f*.235-u*.215,x*.9-f*.1-u*.75); hand(rig,near,-x-f*.05+u*.05,-f*.55+u); curl(rig,near,20)
    ik(rig,far,c-x*.085+f*.265-u*.045,-x*.9-u*.7); hand(rig,far,x*.9+f*.25-u*.15,-f-u*.1); curl(rig,far,17)
def P_floorbaby(rig): _floor(rig); _cradle(rig,40)
def P_stretcherbaby(rig):
    torso(rig,48,6,14); legs(rig,(0,-1,.12),(0,-1,-.13),(0,-.45,1),.09); _cradle(rig,48)
def P_stretcherbabyR(rig):
    """baby turned to the patient's right, for the attendant's seat in the ambulance"""
    torso(rig,48,6,14); legs(rig,(0,-1,.12),(0,-1,-.13),(0,-.45,1),.09); _cradle(rig,48,-1)
def P_comfort(rig):
    torso(rig,-16,0,0)
    for s,k in(('l',1),('r',-1)): aim(rig,'thigh_'+s,(k*.12,-.55,-1)); aim(rig,'calf_'+s,(k*.02,1,-.06)); aim(rig,'foot_'+s,(0,.7,-1))
    c=head(rig,'spine_03')
    ik(rig,'r',c+V((-.06,-.45,-.30)),(-.8,.1,-1)); hand(rig,'r',(.05,-1,-.35),(.3,.1,-1)); curl(rig,'r',34,26)
    ik(rig,'l',c+V((.10,-.42,-.30)),(.8,.1,-1)); hand(rig,'l',(-.35,-1,-.25),(-.5,0,-1)); curl(rig,'l',22)
def P_beside(rig):
    P_stand(rig); c=head(rig,'spine_02')
    ik(rig,'r',c+V((-.10,-.40,-.06)),(-.8,.1,-1)); hand(rig,'r',(.1,-1,-.1),(.2,0,-1)); curl(rig,'r',18)
POSES={k[2:]:v for k,v in list(globals().items()) if k.startswith('P_')}
def apply(rig,name): reset(rig); POSES[name](rig)
