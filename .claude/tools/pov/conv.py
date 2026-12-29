import glob,os,shutil,json
from PIL import Image
S='/tmp/claude-0/s/493378791705/scratchpad/'; D='/home/user/DSY/pov/chest-pain/scenes/'
for n in('door','chair','drive','amb','ed'):
    p=S+'work/pano_%s.png'%n
    if os.path.exists(p): Image.open(p).convert('RGB').save(D+n+'.jpg',quality=84,optimize=True,progressive=True)
p=S+'work/pano_cab.png'
if os.path.exists(p): Image.open(p).save(D+'cab.webp',quality=84,method=5)
for n in('red','blue'):
    p=S+'work/beacon_%s.png'%n
    if os.path.exists(p): Image.open(p).convert('RGB').save(D+'beacon_%s.jpg'%n,quality=76)
for f in glob.glob(S+'out/meta_*.json'): json.dump(json.load(open(f)),open(D+os.path.basename(f),'w'),separators=(',',':'))
for f in glob.glob(S+'out/probe_*.hdr')+glob.glob(S+'out/occ_*.bin'): shutil.copy(f,D)
