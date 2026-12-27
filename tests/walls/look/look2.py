# look.py PORT OUT cols width "S x h ls lx lh fov" ... : pictures from anywhere (S, ls: metres from the start of the level)
import sys,json,urllib.request,subprocess
port,out,cols,w=sys.argv[1:5]
def post(p,d,t=115): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
post('/eval',open('/tmp/cs/fcam.js').read()) if post('/eval','typeof __FC')!='"object"' and '__FC' not in post('/eval','String(__CAM.updateMatrixWorld)') else 0
post("/eval","const st=document.createElement(\"style\");st.textContent=\"body>*:not(canvas){opacity:0!important}\";document.head.append(st);for(const c of __g.coinList||[])c.taken=1");A=[{"n":"go","until":"S.state==='run'","max":12,"quiet":1}]
for i,a in enumerate(sys.argv[5:]):
    s,x,h,ls,lx,lh,f=[float(v) for v in a.split()]
    A.append({"n":"m%d"%i,"quiet":1,"pre":f"window.__FC=null;S.auto=true;S.s=D.lv()[1]+{s}-16;S.v=8;S.x=0;S.hp=100","max":0.3})
    A.append({"n":"w%d"%i,"quiet":1,"pre":f"window.__FC={{s:D.lv()[1]+{s},x:{x},h:{h},ls:D.lv()[1]+{ls},lx:{lx},lh:{lh},fov:{f}}}","max":0.12})
    A.append({"n":"v%d"%i,"quiet":1,"max":0.017,"every":0.016})
r=post('/run?out='+out,json.dumps(A)); print(r[:300]); print('errs',post('/errs','')[:300])
print(subprocess.run(['python3','/tmp/cs/sheet.py',out,cols,w],capture_output=True,text=True).stdout)
