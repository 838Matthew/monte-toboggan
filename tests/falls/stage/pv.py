# pv.py PORT OUT car "t t t ..." [cols] [width] : act.js anew, a crash at that car, and stills of the sketch at these moments
import sys,json,urllib.request,subprocess
port,out,car,ts=sys.argv[1:5]; cols=sys.argv[5] if len(sys.argv)>5 else '6'; w=sys.argv[6] if len(sys.argv)>6 else '300'
def post(p,d,t=110): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
hot='{window.FALLS=[];'+open('/tmp/w63/descida/moves.js').read()+open('/tmp/w63/descida/falls.js').read()+open('/tmp/w63/descida/act.js').read()+""";const O=window.__act;if(O.on){O.end();window.__reattachAll();const S=__dbg.S;S.state='run';S.hp=100;S.v=5;document.getElementById('ov').classList.add('hide');document.body.classList.remove('wiped')};const N=window.STAGED(THREE,O.X);for(const k in N)Object.defineProperty(O,k,{configurable:true,enumerable:true,get:()=>N[k],set:(v)=>{N[k]=v}});1}"""
print('hot',post('/eval',hot)[:200])
pass
ts=[float(x) for x in ts.split()]
extra=json.loads(sys.argv[7]) if len(sys.argv)>7 else {}
A=[{"n":"go","until":"S.state==='run'","max":12,"quiet":1},
{"n":"set","quiet":1,"pre":"window.__noRp=true;window.__TC=null;if(S.state==='crashed'){document.getElementById('go').click()}else if(S.state==='crash'){__act.t=99}","max":0.1},{"n":"w","quiet":1,"until":"S.state!=='crash'","max":2},{"n":"set","quiet":1,"pre":"if(S.state==='crashed')document.getElementById('go').click()","max":0.1},
{"n":"set","quiet":1,"pre":("S.wipes=0;const [ci,a,b]=D.lv();const L=D.cars.filter(c=>!c.dead&&!c.pier&&!c.kit&&c.s>a+50&&c.s<b-60),q=L[%s%%L.length];S.s=q.s-34;S.x=q.side*0.8;window.__sd=q.side;"%car if car[0]!='s' else "const [ci,a,b]=D.lv();S.s=a+%s;S.x=0;window.__sd=1;"%car[1:].split(',')[0])+"S.v=17;S.vx=0;S.hp=100;S.auto=0;D.inp.l=D.inp.r=0;","max":0.75},
{"n":"set","quiet":1,"pre":"S.hp=1;D.inp.l=__sd>0?1:0;D.inp.r=__sd>0?0:1;"+("" if car[0]!='s' else "S.x=%s;D.damage(50,'wall')"%(car+',0').split(',')[1]),"until":"S.state==='crash'","max":4},
{"n":"set","quiet":1,"pre":"D.inp.l=D.inp.r=0;S.crashT=0.4","max":0.2,"post":"JSON.stringify([__act.on,__act.pl])"}]
for t in ts: A.append({"n":"%.2f"%t,"quiet":1,"pre":"__act.cue=99;__act.t=%f"%(t-1/60),"max":0.017,"every":0.016})
r=post('/run?out='+out,json.dumps(A)); print(r[:700]); print('errs',post('/errs','')[:600])
print(subprocess.run(['python3','/tmp/cs/sheet.py',out,cols,w],capture_output=True,text=True).stdout)
