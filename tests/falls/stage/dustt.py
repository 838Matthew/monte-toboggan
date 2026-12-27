import sys,json,urllib.request,subprocess
port,out=sys.argv[1:3]
def post(p,d,t=115): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
A=[{"n":"go","pre":"SLAM.off();S.state='run';S.auto=1;S.s=560;S.x=0;S.v=12;S.vx=0","max":1.2,"quiet":1},
{"n":"hit","pre":"S.auto=1;__pfx.hit(0.7,1);","max":0.75,"every":0.16},{"n":"w","max":1.2,"quiet":1},{"n":"puff","pre":"__pfx.puff(__sled.position.x,__sled.position.y,__sled.position.z,9,1.0);","max":0.75,"every":0.16}]
r=post('/run?out='+out,json.dumps(A)); print(r[:200]); print('errs',post('/errs','')[:300])
