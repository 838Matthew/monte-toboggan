# hits.py PORT OUT s,x "t t t" cols width : straight into the back of a parked car, as in the game; stills of the sketch at these moments
import sys,json,urllib.request,subprocess
port,out,car,ts=sys.argv[1:5]; car,xx=car.split(','); cols=sys.argv[5]; w=sys.argv[6]
def post(p,d,t=115): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
src=open('/tmp/act/pv.py').read().split('\n'); L=[l for l in src if l.startswith("hot=")][0]; exec(L)
print('hot',post('/eval',hot)[:200])
A=[{"n":"go","until":"S.state==='run'","max":12,"quiet":1},
{"n":"set","quiet":1,"pre":"SLAM.off();window.__reattachAll();S.state='run';document.getElementById('ov').classList.add('hide');document.body.classList.remove('wiped');S.wipes=0;S.s=SS;S.x=XX;S.v=15;S.vx=0;S.jy=S.jv=0;S.hp=100;S.auto=0;S.dmT=-9;S.recover=0;S.bonkT=0;S.wob=0;S.hopT=0;S.mk=0;S.hs=0;S.due=0;D.inp.l=D.inp.r=0;".replace("XX",xx).replace("SS",car),"max":0.3},
{"n":"hit","quiet":1,"pre":"S.hp=1;S.dmT=-9;S.s=%s;S.x=%s;D.damage(200,'wall')"%(car,xx),"until":"S.state==='crash'","max":4,"post":"JSON.stringify([S.hk,S.s,S.x])"},
{"n":"set","quiet":1,"pre":"S.crashT=0.4","max":0.2,"post":"JSON.stringify([__act.on,__act.pl])"}]
for t in ts.split(): t=float(t); A.append({"n":"%.2f"%t,"quiet":1,"pre":"__act.cue=99;__act.t=%f"%(t-1/60),"max":0.017,"every":0.016})
F=__import__('os').environ.get('FALL'); post('/eval',"window.__fall=%s;1"%(json.dumps(F)))
r=post('/run?out='+out,json.dumps(A)); print(r[:900]); print('errs',post('/errs','')[:400])
print(subprocess.run(['python3','/tmp/cs/sheet.py',out,cols,w],capture_output=True,text=True).stdout)
