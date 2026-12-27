# ride.py PORT OUT SECONDS EVERY [from metre]: an ordinary ride driven by the robot, a picture every so often
import sys,json,urllib.request
port,out,sec,ev=sys.argv[1:5]; at=sys.argv[5] if len(sys.argv)>5 else ''
def post(p,d,t=600): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
post('/eval',"window.__fall=null;1")
A=[{"n":"set","quiet":1,"pre":"SLAM.off();window.__reattachAll();S.state='run';document.getElementById('ov').classList.add('hide');document.body.classList.remove('wiped');S.wipes=0;S.hp=100;S.auto=1;S.crashT=0;"+(f"S.s={at};S.x=0;S.v=12;S.vx=0;" if at else ""),"max":0.2},
{"n":"ride","pre":"S.auto=1","until":"S.state==='done'","max":float(sec),"every":float(ev)}]
r=post('/run?out='+out,json.dumps(A)); print(r[:300]); print('errs',post('/errs','')[:300])
