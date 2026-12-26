#!/bin/bash
# fq.sh PORT WAITFOR "OUT car fall" ... : films one after the other on one stage
P=$1; W=$2; shift 2; cd /tmp/act
for i in $(seq 1 400); do grep -q card mv_$W.log 2>/dev/null && break; sleep 3; done
for x in "$@"; do set -- $x; rm -f mv_$1.log; sleep 2; python3 mv.py $P $1 $2 0.0333 $3 > mv_$1x.log 2>&1; for i in $(seq 1 600); do grep -q card mv_$1.log 2>/dev/null && break; sleep 3; done; done
echo done > fq_$P.done
