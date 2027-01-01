import glob,os,shutil,json
from PIL import Image
S='/tmp/claude-0/s/493378791705/scratchpad/'; D='/home/user/DSY/pov/pregnancy-birth/scenes/'
for n,o in(('door','door'),('floor','floor'),('floorbaby','baby'),('farm','farm'),('mamb','amb'),('mat','ward')):
    p=S+'work/pano_%s.png'%n
    if os.path.exists(p) and os.path.getmtime(p)>os.path.getmtime(S+'s_birth.py')-3600: Image.open(p).convert('RGB').save(D+o+'.jpg',quality=84,optimize=True,progressive=True); print(n,Image.open(p).size)
for n in('red','blue'):
    p=S+'work/fbeacon_%s.png'%n
    if os.path.exists(p): Image.open(p).convert('RGB').save(D+'beacon_%s.jpg'%n,quality=76)
for k in('birth','farm','mamb','mat'):
    p=S+'out/meta_%s.json'%k
    if os.path.exists(p): json.dump(json.load(open(p)),open(D+'meta_%s.json'%k,'w'),separators=(',',':'))
    for f in glob.glob(S+'out/probe_%s.hdr'%k)+glob.glob(S+'out/occ_%s.bin'%k): shutil.copy(f,D)
