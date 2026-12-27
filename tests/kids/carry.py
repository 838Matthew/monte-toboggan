# carry.py PORT OUT CAR FALL : a new player drives straight into the back of the nth parked car in level N; the sketch, the card, and how the ride goes on
import sys,json,urllib.request,subprocess
port,out,n,fall=sys.argv[1:5]
def post(p,d,t=118): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
post('/eval',"window.__fall=%s;1"%json.dumps(fall if fall!='-' else None))
A=[{"n":"set","quiet":1,"pre":"window.__reattachAll();const [ci,a,b]=D.lv();const L=D.cars.filter(c=>!c.dead&&!c.pier&&!c.kit&&c.s>a+30&&c.s<b-30);const c=window.__q=L[%s];localStorage.mtWp=3;S.hp=100;S.wipes=0;S.pend=0;S.fin=false;S.auto=false;S.state='run';S.s=c.s-c.half-13;S.x=c.side*(2.6-c.w/2);S.v=11;D.inp.p=0;D.inp.sw=0;for(const m of __g.movers)if(m.g&&Math.abs(m.s-S.s)<60)m.s=9999;document.getElementById('ov').classList.add('hide');document.body.classList.remove('wiped')"%n,"max":0.1,"post":"JSON.stringify([ci=D.lv(),__q.s,__q.side,S.x])"},
{"n":"line","until":"S.state!=='run'","max":3.2,"every":0.3,"post":"JSON.stringify([S.s,S.x,S.state,S.hp,S.hk])"},
{"n":"sk","until":"S.state==='crashed'","max":13,"every":1.1,"post":"JSON.stringify([S.state,document.getElementById('ov').innerText.slice(0,260),__act.sk&&__act.sk.name])"},
{"n":"card","max":1.2,"every":1.1},
{"n":"after","pre":"document.getElementById('go').click();S.auto=true","max":2.4,"every":0.35,"post":"JSON.stringify([S.state,S.s,S.x,S.hp,G=0,__q.s])"}]
r=post('/run?out='+out,json.dumps(A)); print(r[-1500:]); print('errs',post('/errs','')[:300])
print(subprocess.run(['python3','/tmp/cs/sheet.py',out,'8','300'],capture_output=True,text=True).stdout[:200])
