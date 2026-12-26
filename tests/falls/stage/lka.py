# lka.py PORT OUT cols width "JS expression giving [x,y,z,lx,ly,lz,fov]" ... pictures from absolute places
import sys,json,urllib.request,subprocess
port,out,cols,w=sys.argv[1:5]
def post(p,d,t=115): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
if '__FA' not in post('/eval','String(__CAM.updateMatrixWorld)'): print(post('/eval',open('/tmp/act/fcabs.js').read()))
post("/eval","document.body.classList.add(\"film\");for(const i of [\"hud\",\"say\",\"np\"]){const e=document.getElementById(i);if(e)e.style.opacity=0}")
A=[{"n":"go","until":"S.state==='run'","max":12,"quiet":1}]
for i,a in enumerate(sys.argv[5:]): A.append({"n":"v%d"%i,"quiet":1,"pre":f"window.__FA=({a})","max":0.017,"every":0.016})
r=post('/run?out='+out,json.dumps(A)); print(r[:300]); print('errs',post('/errs','')[:300])
print(subprocess.run(['python3','/tmp/cs/sheet.py',out,cols,w],capture_output=True,text=True).stdout)
