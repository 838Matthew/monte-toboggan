# lodc.py PORT OUT "car,car" dist : the same parked cars with the full, the middle and the roughest version, close to
import sys,json,urllib.request,subprocess
port,out,ids,D=sys.argv[1:5]
def post(p,d,t=115): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
if '__FA' not in post('/eval','String(__CAM.updateMatrixWorld)'): post('/eval',open('/tmp/act/fcabs.js').read())
A=[{"n":"go","until":"S.state==='run'","max":12,"quiet":1}]
for i in ids.split(','):
    for k,(a) in enumerate((0,2,3)):
        js=f"(()=>{{const c=__dbg.cars[{i}],g=c.g,y=g.rotation.y,p=__dbg.at(c.s,new Object()),u=[-Math.sin(y),-Math.cos(y)],w=[p.tz*-c.side,-p.tx*-c.side],q=g.position;return [q.x+u[0]*{D}+w[0]*2.2,q.y+3.4,q.z+u[1]*{D}+w[1]*2.2,q.x,q.y+0.05,q.z,34]}})()"
        A.append({"n":f"c{i}_{a}","quiet":1,"pre":f"S.s=__dbg.cars[{i}].s-14;S.v=0;for(const u of __far.L){{if(u.lod){{const q=u.lod;q.l0=q.l0||q.slice();q[0]=q[1]=q[2]=q[3]=q.l0[{a}];}}}};__far.c.y=1e6;window.__FA={js}","max":0.034,"every":0.03})
post('/run?out='+out,json.dumps(A)); print('errs',post('/errs','')[:300]); post('/eval','window.__FA=null;for(const u of __far.L)if(u.lod&&u.lod.l0)for(let k=0;k<4;k++)u.lod[k]=u.lod.l0[k];1')
