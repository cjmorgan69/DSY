"""Face close-up: crops the face out of the body skin, enlarges it, and paints in what a small texture cannot hold:
pores, lines, stubble, tired eyes. Also makes a matching normal map. Positions come from the mesh, so it fits each face."""
import numpy as np, os
from PIL import Image
from scipy.ndimage import gaussian_filter as G
U0,U1,V0,V1=.695,1.,.365,.70      # face crop in the MakeHuman layout (v measured from the top)
W=1408; H=int(W*(V1-V0)/(U1-U0))
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def posmap(b):
    me=b.data; me.calc_loop_triangles(); uv=me.uv_layers.active.data; P=np.zeros((H,W,3)); M=np.zeros((H,W),bool)
    for t in me.loop_triangles:
        q=np.array([uv[i].uv[:] for i in t.loops]); q[:,1]=1-q[:,1]; q=(q-[U0,V0])/[U1-U0,V1-V0]*[W,H]
        if q[:,0].max()<0 or q[:,0].min()>W or q[:,1].max()<0 or q[:,1].min()>H: continue
        p=np.array([me.vertices[i].co[:] for i in t.vertices]); x0,y0=np.maximum(np.floor(q.min(0)).astype(int)-1,0); x1,y1=np.minimum(np.ceil(q.max(0)).astype(int)+2,[W,H])
        if x1<=x0 or y1<=y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5); d=(q[1,1]-q[2,1])*(q[0,0]-q[2,0])+(q[2,0]-q[1,0])*(q[0,1]-q[2,1])
        if abs(d)<1e-9: continue
        a=((q[1,1]-q[2,1])*(X-q[2,0])+(q[2,0]-q[1,0])*(Y-q[2,1]))/d; c=((q[2,1]-q[0,1])*(X-q[2,0])+(q[0,0]-q[2,0])*(Y-q[2,1]))/d; e=1-a-c; k=(a>-.02)&(c>-.02)&(e>-.02)
        P[y0:y1,x0:x1][k]=(a[...,None]*p[0]+c[...,None]*p[1]+e[...,None]*p[2])[k]; M[y0:y1,x0:x1]|=k
    return P,M
def make(who,b,parts,rig,src,out):
    os.makedirs(out,exist_ok=True); rng=np.random.default_rng(5); im=Image.open(src).convert('RGB'); S=im.size[0]
    c=np.asarray(im.crop((int(U0*S),int(V0*S),int(U1*S),int(V1*S))).resize((W,H),Image.LANCZOS)).astype(float)/255; P,M=posmap(b)
    ob=lambda k:np.array([v.co[:] for o in parts if o['kind']==k for v in o.data.vertices]); E=ob('eyes'); L,R=E[E[:,0]>0].mean(0),E[E[:,0]<0].mean(0); T=ob('teeth'); B=ob('eyebrows')
    x,y,z=P[...,0],P[...,1],P[...,2]; face=M&(z>L[2]-.16)&(z<L[2]+.10); mid=face&(abs(x)<.012)&(z<L[2]-.01)&(z>L[2]-.07); i=np.argmin(np.where(mid,y,9)); nose=P.reshape(-1,3)[i]; mz=nose[2]-.036
    # lips: the reddest band under the nose
    red=c[...,0]-c[...,1]; near=face&(abs(x)<.02)&(z<nose[2]-.014)&(z>nose[2]-.060)&(y<nose[1]+.045); 
    if near.any(): w=np.clip(red[near]-np.percentile(red[near],70),0,None); mz=float((z[near]*w).sum()/max(w.sum(),1e-6))
    print('face',who,'eyes',L.round(3),'nose',nose.round(3),'mouth z',round(mz,3),'cover',M.mean().round(2))
    old={'graham':1.,'wife':.75,'partner':.12,'nurse':.05,'emma':.05,'ben':.12,'midwife':.30}[who]; male=who in('graham','nurse','ben')
    n=lambda s:(lambda g:g/g.std())(G(rng.standard_normal((H,W)),s))
    lum=c@np.array([.3,.59,.11]); hp=lum-G(lum,9)
    pores=-np.clip(n(1.5)-1.0,0,2.5)*.55+n(3.2)*.16+n(.8)*.05; zone=np.where(face,1,.35)
    h=hp*16+pores*zone*(.55+.35*old)
    # lines: forehead, crow's feet, under the eyes
    warp=n(26)*.0016+n(70)*.0022; bz=B[:,2].max(); lines=np.zeros((H,W)); dark=np.zeros((H,W))
    fm=sm(bz+.002,bz+.012,z)*(1-sm(bz+.040,bz+.052,z))*(1-sm(.040,.056,abs(x)))*face
    for k,amp in((.012,.8),(.021,1.),(.030,.85),(.038,.5)): g=np.exp(-((z+warp-(bz+k)-.004*np.cos(x*45))/.00105)**2)*fm*amp*np.clip(.7+.5*n(40),0,1.2); lines-=g*old*2.3; dark+=g*old*.13
    for e in(L,R):
        s=np.sign(e[0]); dx=(x-e[0])*s; dz=z-e[2]
        for a in(-.42,-.12,.18,.48): g=np.exp(-((dz-(dx-.018)*a+warp*.5)/.0008)**2)*sm(.019,.024,dx)*(1-sm(.030,.043,dx))*face; lines-=g*old*1.7; dark+=g*old*.09
        for k in(.0135,.0175): r=np.hypot(dx,dz*1.25); g=np.exp(-((r-k-.002+warp*.4)/.0008)**2)*sm(-.002,-.007,dz)*(1-sm(.012,.019,abs(dx)))*face; lines-=g*old*1.1; dark+=g*old*.07
        bag=np.exp(-(dx/.017)**2-((dz+.0165)/.0075)**2)*face; c*=1-bag[...,None]*np.array([.10,.16,.10])*(.35+.9*old)
        rim=np.exp(-((np.hypot(dx/1.55,dz)-.0088)/.0022)**2)*face; c*=1-rim[...,None]*np.array([.04,.17,.16])*(.5+.6*old)
    h+=lines
    # colour: blood in the nose, cheeks and ears, fine mottling, a few age spots
    blush=np.exp(-((P-nose)**2).sum(-1)/.014**2)*.8
    for s in(1,-1): blush+=np.exp(-((x-s*.040)**2+(z-nose[2]-.004)**2)/.021**2)*face*.7
    k={'graham':.35,'nurse':.18}.get(who,.5); c*=1-blush[...,None]*np.array([.0,.12,.10])*k
    c*=1+(n(14)*.016+n(5)*.012)[...,None]*np.array([.5,1.1,1.0])*face[...,None]
    if old>.5: sp=G(np.clip(n(9)-2.1,0,.8)*face,2.5); c*=1-sp[...,None]*np.array([.13,.22,.28])*old
    c*=1-dark[...,None]*np.array([.8,1.1,1.1]); c*=1+(pores*.012)[...,None]
    lip=np.exp(-(abs(x)/.027)**4-(abs(z-mz)/.0095)**2)*face*(y<nose[1]+.045)
    if male:
        jaw=face*(1-sm(.088,.112,y-nose[1]+n(18)*.002)); st=np.clip((1-sm(-.030,-.004,z-nose[2]+n(18)*.0018-.55*np.clip(abs(x)-.046,0,.03)+.30*np.clip(abs(x)-.018,0,.028)))*(1-lip*1.3),0,1)*jaw*sm(mz-.080,mz-.045,z)
        d=(G((rng.random((H,W))>(.90 if who=='graham' else .95)).astype(float),.75)); d/=d.max(); a={'graham':.62,'nurse':.16,'ben':.40}[who]
        c=c*(1-(st*d*a)[...,None])+np.array((.40,.38,.36) if who=='graham' else (.12,.10,.09))*(st*d*a)[...,None]; c*=1-(st*(.075 if who=='graham' else .015))[...,None]*np.array([1.1,.95,.75]); h+=st*d*.9
    lipc=np.array([.95,.90,.94]) if who=='graham' else np.array([1.,.90,.90]); c*=1-lip[...,None]*(1-lipc); cr=np.cos(x*2*np.pi/.0021+n(8)*1.2)*lip; h+=cr*.5
    if who=='graham': l=(c@np.array([.3,.59,.11]))[...,None]; c=(c*.80+l*.20)*np.array([.985,1.0,1.0])
    if who=='graham': l=(c@np.array([.3,.59,.11]))[...,None]; q=np.clip(sm(bz+.040,bz+.062,z)+sm(nose[1]+.098,nose[1]+.115,y)*(z>L[2]-.005),0,1)[...,None]*M[...,None]; c=c*(1-q)+(l*.75+.20)*np.array([1.,.97,.93])*q
    ed=np.ones((H,W)); m=60; r=np.arange(H)[:,None]; q=np.arange(W)[None]; ed=np.minimum(np.minimum(r,H-r),np.minimum(q,9999))/m; ed=np.clip(ed,0,1)
    base=np.asarray(im.crop((int(U0*S),int(V0*S),int(U1*S),int(V1*S))).resize((W,H),Image.LANCZOS)).astype(float)/255; c=c*ed[...,None]+base*(1-ed[...,None]); h=h*ed*M
    Image.fromarray((np.clip(c,0,1)*255).astype('uint8')).save(out+who+'_face.jpg',quality=93)
    gy,gx=np.gradient(G(h,.6)); N=np.dstack([-gx*.8,gy*.8,np.ones_like(h)]); N/=np.linalg.norm(N,axis=2,keepdims=True); Image.fromarray(((N*.5+.5)*255).astype('uint8')).save(out+who+'_face_n.png')
    sb=np.asarray(im.resize((1024,1024),Image.LANCZOS)).astype(float)/255
    if who=='graham': l=(sb@np.array([.3,.59,.11]))[...,None]; sb=(sb*.80+l*.20)*np.array([.955,.965,.97])
    Image.fromarray((np.clip(sb,0,1)*255).astype('uint8')).save(out+who+'_skinb.jpg',quality=88); return out+who+'_face.jpg',out+who+'_face_n.png',out+who+'_skinb.jpg'
def split(b):
    uv=b.data.uv_layers.active.data
    for p in b.data.polygons:
        q=[uv[i].uv[:] for i in p.loop_indices]; f=all(U0<=u<=U1 and V0<=1-v<=V1 for u,v in q); p.material_index=0 if f else 1
        if f:
            for i in p.loop_indices: u,v=uv[i].uv; uv[i].uv=((u-U0)/(U1-U0),1-((1-v)-V0)/(V1-V0))
