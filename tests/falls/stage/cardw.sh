# cardw.sh PORT OUT "FALL car" …: only the last picture, with the card, of each fall
P=$1; O=$2; shift 2; cd /tmp/act; i=0; for j in "$@"; do set -- $j; python3 - $1 $2 > /tmp/act/cw_$P.json <<'PY'
import json,sys,subprocess
A=json.loads(subprocess.run(['python3','/tmp/act/k4.py',sys.argv[2],'0.9','99'],capture_output=True,text=True).stdout)
A[1]['pre']='window.__fall="'+sys.argv[1]+'";'+A[1]['pre']
A[4]['max']=14
A[5]['max']=1.9; A[5]['every']=1.8
print(json.dumps(A))
PY
curl -s -X POST "localhost:$P/run?out=${O}_$1" --data-binary @/tmp/act/cw_$P.json | tail -c 200; echo " $1"; done; echo ALLDONE
