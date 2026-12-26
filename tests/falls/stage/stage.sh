# stage.sh PORT HASH : one stage afresh (my own csd.js on that port is ended first)
P=$1; for q in $(pgrep -f "csd.js .* $P\$"); do for c in $(pgrep -P $q); do kill -9 $c; done; kill -9 $q; done; sleep 1
cd /tmp/cs; export NODE_PATH=$(npm root -g); (W=${W:-440} H=${H:-798} PR=${PR:-0.8} DPR=${DPR:-1} LS="${LS:-{\}}" setsid nohup node csd.js "$2" $P > sd$P.log 2>&1 &)
for i in $(seq 1 85); do grep -q READY sd$P.log && break; sleep 1; done; tail -2 sd$P.log; curl -s -X POST localhost:$P/eval --data-binary @tcam.js; echo
