# pairs2.py PORT "18,20": after a real course change, how many same-kind neighbours (<10 m) and who stands inside whom (<0.7 m)
import sys,json,urllib.request
port=sys.argv[1]; lv=[int(v) for v in sys.argv[2].split(',')]
def post(p,d,t=100): return urllib.request.urlopen(urllib.request.Request(f'http://localhost:{port}{p}',data=d.encode()),timeout=t).read().decode()
for i in lv:
    A=[{"n":"g","quiet":1,"pre":f"D.setCourse({i-1});SLAM.off();S.state='run';S.finT=0;S.crashT=0;S.auto=1;S.x=0;S.v=13;"+"{const [c,a,b]=D.lv();S.s=b-40;}1","max":0.3}]
    post('/run?out=gt'+port,json.dumps(A)); print(i,'twins',post('/eval',open('/tmp/act/twins.js').read())[:60],'| inside',post('/eval',open('/tmp/act/pairs.js').read())[:260],flush=True)
