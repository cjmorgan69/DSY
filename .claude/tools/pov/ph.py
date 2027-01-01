import json,os,sys,urllib.request,concurrent.futures as cf
H={'User-Agent':'asset-fetch'}
def g(u): return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=60).read()
def save(u,p):
    if os.path.exists(p): return
    os.makedirs(os.path.dirname(p),exist_ok=True); d=g(u); open(p,'wb').write(d)
def model(n,res='1k'):
    f=json.loads(g('https://api.polyhaven.com/files/'+n)); x=f['gltf'][res]['gltf']; b='ph/'+n+'/'
    save(x['url'],b+n+'.gltf')
    for k,v in x['include'].items(): save(v['url'],b+k)
def tex(n,res='2k'):
    f=json.loads(g('https://api.polyhaven.com/files/'+n))
    for m in('Diffuse','nor_gl','Rough'):
        if m in f: save(f[m][res]['jpg']['url'],'ph/tex/%s_%s.jpg'%(n,m))
def hdri(n,res='2k'):
    f=json.loads(g('https://api.polyhaven.com/files/'+n)); save(f['hdri'][res]['hdr']['url'],'ph/hdri/%s.hdr'%n)
M=sys.argv[1].split(); T=sys.argv[2].split(); D=sys.argv[3].split()
def run(a):
    f,n=a
    try: f(n); return 'ok '+n
    except Exception as e: return 'FAIL %s %r'%(n,e)
with cf.ThreadPoolExecutor(8) as p:
    for r in p.map(run,[(model,m) for m in M]+[(tex,t) for t in T]+[(hdri,d) for d in D]): print(r)
