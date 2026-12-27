# skip.sh PORT OUT "FALL car" …: a tap 1.6 s after the blow winds the fall on; the last picture must look like the end of the whole one
P=$1; O=$2; shift 2; cd /tmp/act; for j in "$@"; do set -- $j; python3 - $1 $2 > /tmp/act/sk_$P.json <<'PY'
import json,sys,subprocess
A=json.loads(subprocess.run(['python3','/tmp/act/k4.py',sys.argv[2],'0.9','99'],capture_output=True,text=True).stdout)
A[1]['pre']='window.__fall="'+sys.argv[1]+'";'+A[1]['pre']
a=A[4]; a['max']=1.6
b=dict(a); b.update(n='tap',pre="dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))",max=14,post="JSON.stringify([S.state,S.crashT,__act.t])")
A.insert(5,b); A[6]['max']=1.9; A[6]['every']=1.8
print(json.dumps(A))
PY
curl -s -X POST "localhost:$P/run?out=${O}_$1" --data-binary @/tmp/act/sk_$P.json | tail -c 150 | tr '\n' ' '; echo " $1"; done; echo ALLDONE
