# carl.py PORT OUT rear|nose "i,i,.." : the parked cars close to, from behind (or in front), a little to the side, at the height of the game's camera
import sys,json,urllib.request,subprocess
port,out,way,ids=sys.argv[1:5]; DD=float(sys.argv[5]) if len(sys.argv)>5 else 5.2
def post(p,d,t=115): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
if '__FA' not in post('/eval','String(__CAM.updateMatrixWorld)'): post('/eval',open('/tmp/act/fcabs.js').read())
print(post('/eval',"JSON.stringify(__dbg.cars.map((c,i)=>{let n='';c.g&&c.g.traverse(o=>{if(o.isMesh&&!n)n=o.geometry.attributes.position.count});return i+':'+({13810:'saloon',13749:'old',10000:'x'}[n]||n)+' s'+Math.round(c.s)+(Math.abs(Math.cos(c.g.rotation.y-Math.atan2(__dbg.at(c.s,{}).tx,__dbg.at(c.s,{}).tz)))>0?(Math.cos(c.g.rotation.y-Math.atan2(__dbg.at(c.s,{}).tx,__dbg.at(c.s,{}).tz))>0?' away':' towards'):'')}))"))
A=[{"n":"go","until":"S.state==='run'","max":12,"quiet":1}]; sg=-1 if way=='rear' else 1
for i in ids.split(','):
    js=f"(()=>{{const c=__dbg.cars[{i}],g=c.g,y=g.rotation.y,p=__dbg.at(c.s,new Object()),up=[-Math.sin(y),-Math.cos(y)],w=[p.tz*-c.side,-p.tx*-c.side],D={sg}*-1;const q=g.position;return [q.x+up[0]*{DD}*D+w[0]*1.9,q.y+2.0,q.z+up[1]*{DD}*D+w[1]*1.9,q.x,q.y+0.05,q.z,32]}})()"
    A.append({"n":"c"+i,"quiet":1,"pre":f"S.s=__dbg.cars[{i}].s-14;S.v=0;window.__FA={js}","max":0.017,"every":0.016})
r=post('/run?out='+out,json.dumps(A)); print('errs',post('/errs','')[:300]); post('/eval','window.__FA=null')
print(subprocess.run(['python3','/tmp/cs/sheet.py',out,'4','480'],capture_output=True,text=True).stdout)
