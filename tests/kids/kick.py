# kick.py PORT OUT : only the film of the overhead kick, finely (new player, level 1)
import sys,json,urllib.request,subprocess
port,out=sys.argv[1:3]; ev=sys.argv[3] if len(sys.argv)>3 else '0.12'
def post(p,d,t=118): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
A=[{"n":"set","quiet":1,"pre":"['mtWp','mtFalls','mtKick'].forEach(k=>localStorage.removeItem(k));window.__reattachAll();S.auto=true;S.s=D.lv()[1]+50;S.v=9;S.x=0;S.hp=100;S.state='run';S.fin=false;S.pend=0;window.__ez();document.getElementById('ov').classList.add('hide');document.body.classList.remove('wiped')","max":0.2},
{"n":"b","quiet":1,"until":"__fut.K.on&&__fut.K.ta>=0","max":14,"post":"JSON.stringify([S.s,S.x,__fut.K.on,__fut.K.n,S.t])"},
{"n":"kick","until":"!__fut.K.on","max":3.6,"every":float(ev),"post":"JSON.stringify([S.s,S.state])"}]
r=post('/run?out='+out,json.dumps(A)); print(r[:900]); print('errs',post('/errs','')[:300])
print(subprocess.run(['python3','/tmp/cs/sheet.py',out,'8','300'],capture_output=True,text=True).stdout[:200])
