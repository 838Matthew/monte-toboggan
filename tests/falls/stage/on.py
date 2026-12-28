# on.py PORT OUT SECONDS EVERY : let the stage run on from where it is, a picture every so often
import sys,json,urllib.request,subprocess
port,out,sec,ev=sys.argv[1:5]
def post(p,d,t=600): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
print(post('/run?out='+out,json.dumps([{"n":"on","pre":"1","max":float(sec),"every":float(ev)}]))[:200]); print('errs',post('/errs','')[:300])
print(subprocess.run(['python3','/tmp/cs/sheet.py',out,sys.argv[5] if len(sys.argv)>5 else '7','270'],capture_output=True,text=True).stdout)
