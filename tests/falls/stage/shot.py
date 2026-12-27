# shot.py PORT OUT "s side back height fov dist" ... : stills of a spot beside the road (s metre, side 1/-1), seen from the road: back metres before it, or with dist<0 the game's own camera
import sys,json,urllib.request,subprocess
port,out=sys.argv[1:3]
def post(p,d,t=115): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
if '__FA' not in post('/eval','String(__CAM.updateMatrixWorld)'): post('/eval',open('/tmp/act/fcabs.js').read())
A=[{"n":"go","until":"S.state==='run'","max":12,"quiet":1}]
for i,x in enumerate(sys.argv[3:]):
    s,sd,back,h,fov,lat=map(float,x.split())
    fa='null' if fov<=0 else f"(()=>{{const p=__dbg.at({s},{{}}),q=__dbg.at({s-back},{{}});return [q.x+q.tz*{lat},q.y+{h},q.z-q.tx*{lat},p.x+p.tz*{2.3*sd},p.y+0.8,p.z-p.tx*{2.3*sd},{fov}]}})()"
    A.append({"n":f"p{i}","quiet":1,"pre":f"S.state='run';S.hp=100;S.s={s-back-(3 if fov>0 else 0)};S.x={-0.6*sd};S.v=8;S.crashT=0;window.__FA={fa}","max":0.034 if fov>0 else 0.4,"every":0.033 if fov>0 else 0.39})
print(post('/run?out='+out,json.dumps(A))[:100]); print('errs',post('/errs','')[:300]); post('/eval','window.__FA=null;1')
