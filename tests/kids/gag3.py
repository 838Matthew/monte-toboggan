# gag3.py PORT OUT : the first finish in the game's own time, the smash and the sketch every 0.25 s
import sys,json,urllib.request,subprocess
port,out=sys.argv[1:3]; n=sys.argv[3] if len(sys.argv)>3 else '3.2'; ev=sys.argv[4] if len(sys.argv)>4 else '0.2'
def post(p,d,t=118): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
A=[{"n":"set","quiet":1,"pre":"localStorage.removeItem('mtWp');localStorage.removeItem('mtFalls');S.state='run';S.auto=false;S.s=D.lv()[2]-9;S.v=12;S.x=-0.6;S.hp=80;S.wipes=0;S.pend=0;D.inp.p=0;D.inp.sw=0;window.__ez();","max":0.9},
{"n":"line","until":"S.state==='crash'","max":3.2,"every":0.3,"post":"JSON.stringify([S.pend,S.s,S.x,S.state,S.crashT])"},
{"n":"sk","max":float(n),"every":float(ev),"post":"JSON.stringify([__act.on,__act.sk&&__act.sk.name,__act.t])"}]
r=post('/run?out='+out,json.dumps(A)); print(r[:900]); print('errs',post('/errs','')[:300])
print(subprocess.run(['python3','/tmp/cs/sheet.py',out,'8','300'],capture_output=True,text=True).stdout[:200])
