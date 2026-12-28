# enc.py PORT OUT FALL "car,x" secs every cols width : what happens after the last joke, while the card comes up (real steps)
import sys,json,re,urllib.request,subprocess
port,out,fall,car,secs,every,cols,w=sys.argv[1:9]; s=open('/tmp/act/hit.py').read().split("for t in ts.split()")[0]; sys.argv=['x',port,out,car,'','1','300']; import os; os.environ['FALL']=fall
C2,W2=cols,w
exec(s.split('\n',1)[1]); post('/eval',"window.__fall=%s;1"%json.dumps(fall))
A.append({"n":"e","pre":"__act.cue=99;__act.t=__act.T.end-0.7","max":float(secs),"every":float(every),"post":"JSON.stringify(__act.caller&&__act.caller.now&&(c=>({off:c.off,k:c.K&&c.K.n,p:c.p&&[c.p.s-S.s,c.p.x,c.p.up,c.p.hh,c.p.v],from:c.p&&[c.p.from[0]-S.s,c.p.from[1]],who:c.p&&c.p.a.q.name}))(__act.caller.now))"})
cols,w=C2,W2
r=post('/run?out='+out,json.dumps(A)); print(r[-420:]); print('errs',post('/errs','')[:300]); print(subprocess.run(['python3','/tmp/cs/sheet.py',out,cols,w],capture_output=True,text=True).stdout[-60:])
