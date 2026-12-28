# night.py PORT OUT SECONDS EVERY COLS WIDTH [go] : the night at the end of level 100; go = drive there first (else run on)
import sys,json,urllib.request,subprocess
port,out,sec,ev,cols,w=sys.argv[1:7]; go=len(sys.argv)>7
def post(p,d,t=118): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
A=[]
if go: A=[{"n":"set","quiet":1,"pre":"SLAM.off();window.__reattachAll();S.state='run';document.getElementById('ov').classList.add('hide');document.body.classList.remove('wiped');S.wipes=0;S.hp=100;S.auto=1;S.crashT=0;S.s=4988;S.x=0;S.v=12;S.vx=0;","until":"window.__fin.R&&window.__fin.R.ph==='under'","max":14},{"n":"up","quiet":1,"pre":"window.__fin.R.u=6.1","until":"window.__fin.R.ph==='night'","max":1}]
if float(sec)>0: A.append({"n":"n","pre":"1","max":float(sec),"every":float(ev)})
print(post('/run?out='+out,json.dumps(A))[:200]); print('errs',post('/errs','')[:300]); print(post('/eval',"JSON.stringify([window.__fin.R&&window.__fin.R.ph,window.__fin.R&&window.__fin.R.u])"))
if float(sec)>0: print(subprocess.run(['python3','/tmp/cs/sheet.py',out,cols,w],capture_output=True,text=True).stdout)
