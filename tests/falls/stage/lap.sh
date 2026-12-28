# lap.sh FALL CAR SECS EVERY : the cat on both stages
cd /tmp/act; for p in 8795 8796; do curl -s -X POST --data "window.__call='${CALL:-cat}';1" http://localhost:$p/eval; done
[ -n "$WARM" ] && { (timeout 60 python3 enc.py 8795 nA $1 "$2" 1 0.5 4 300 >/dev/null 2>&1) & (timeout 60 python3 enc.py 8796 nB $1 "$2" 1 0.5 4 300 >/dev/null 2>&1 ) & wait; }
(timeout 100 python3 enc.py 8795 nA $1 "$2" $3 $4 6 300 2>&1 | grep -i err | cut -c1-300) & (timeout 100 python3 enc.py 8796 nB $1 "$2" $3 $4 6 300 2>&1 | grep -i err| cut -c1-300) & wait
for p in 8795 8796; do curl -s -X POST --data "JSON.stringify([__act.caller.why,__act.caller.now&&__act.caller.now.p&&__act.caller.now.p.lap])" http://localhost:$p/eval | cut -c1-300; echo; done
