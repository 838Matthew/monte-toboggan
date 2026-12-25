# sigrun.sh PORT BASEPORT d : layout fingerprint of an area
P=$1; bash /tmp/down.sh $P >/dev/null 2>&1; BASE=http://localhost:$2 IPH=1 bash /tmp/up.sh $P "auto,d=$3,s=60"; bash /tmp/wt.sh $P >/dev/null; sleep 4; echo "$2 d$3 $(curl -s -m 60 -X POST localhost:$P/eval --data-binary @/tmp/sig.js) $(curl -s localhost:$P/errs)" > /tmp/lg/sig_$2_$3.txt
