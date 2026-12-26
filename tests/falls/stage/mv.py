# mv.py PORT OUT car every fall [after] : the whole crash as a moving picture: act.js and falls.js anew first. Returns at once
import sys,json,subprocess,urllib.request
port,out,car,every,fall=sys.argv[1:6]; every=float(every); after=float(sys.argv[6]) if len(sys.argv)>6 else 0.05
car,xx=(car.split(',')+['0.9'])[:2]
A=json.load(open('/tmp/act/k5.json'))
for a in A:
    for k in ('pre','until','post'):
        if k in a: a[k]=a[k].replace('q=L[6%L.length]','q=L[%s%%L.length]'%car).replace('__q.side*0.9','__q.side*'+xx)
    if a.get('every'): a['every']=every if a['n']=='act' else 0.0333
A[0]['pre']="window.__fall=%s"%json.dumps(fall)
A[-1]['max']=after; A[-1]['every']=every
def post(p,d,t=60): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
L=[l for l in open('/tmp/act/pv.py').read().split('\n') if l.startswith('hot=')][0]; exec(L); print('hot',post('/eval',hot)[:300])
open(f'/tmp/act/mv_{out}.json','w').write(json.dumps(A))
subprocess.Popen(['curl','-s','-X','POST',f'localhost:{port}/run?out={out}','--data-binary',f'@/tmp/act/mv_{out}.json'],stdout=open(f'/tmp/act/mv_{out}.log','w'),stderr=subprocess.DEVNULL,stdin=subprocess.DEVNULL,start_new_session=True)
