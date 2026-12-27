# kick.py PORT OUT EVERY MINMETRE BALLSIDE SLEDX METRE : the overhead kick at any metre of the stage, pictures from its first moment (ball side +0.3 or -0.3 picks the man)
import sys,json,urllib.request
port,out,ev=sys.argv[1:4]; Q0=sys.argv[4]
def post(p,d,t=110): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
print(post('/eval',"JSON.stringify([Object.keys(__fut.K).join(),__g.movers.filter(m=>m.kind==='ball').map(m=>[m.s|0,+m.x.toFixed(2)]),__dbg.S.state,__dbg.S.s|0])"))
A=[{"n":"set","quiet":1,"pre":"SLAM.off();window.__reattachAll();S.state='run';document.getElementById('ov').classList.add('hide');document.body.classList.remove('wiped');S.wipes=0;S.hp=100;S.auto=1;S.crashT=0;const m=__g.movers.find(m=>m.kind==='ball'&&m.s>Q0);m.s=m.s0=+(sys_s);S.s=m.s-9;S.x=+(sys_x);S.v=13;S.vx=0;__fut.stop();window.__bm=m","max":0.4},
{"n":"beg","quiet":1,"pre":"window.__bm.x=S.x+("+sys.argv[5]+");window.__ok=__fut.begin(window.__bm)","until":"__fut.K.ta>=0","max":14},
{"n":"kick","pre":"","until":"__fut.K.on===0||(window.__frs=(window.__frs||[]),window.__frs.push([+__fut.K.ta.toFixed(2),+(__fut.K.fr||0).toFixed(3)]),0)","max":3.2,"every":float(ev),"post":"[window.__ok,+__fut.K.ta.toFixed(2),__fut.K.i,+S.kck.toFixed(2),+__CAM.fov.toFixed(1),+(__fut.K.fr||0).toFixed(3)].join()"}]
A[0]["pre"]=A[0]["pre"].replace("Q0",Q0)
A[0]["pre"]=A[0]["pre"].replace("sys_x",sys.argv[6])
A[0]["pre"]=A[0]["pre"].replace("sys_s",sys.argv[7])
r=post('/run?out='+out,json.dumps(A)); print(r[:1500]); print('errs',post('/errs','')[:300])
