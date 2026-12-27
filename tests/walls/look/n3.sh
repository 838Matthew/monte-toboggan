#!/bin/bash
# spots.sh PORT PREFIX [BASE]: the same places in all six parts of town, one stage after the other
P=$1; N=$2; cd /tmp/act; [ -n "$3" ] && export BASE=$3
go() { c=$1; shift; W=440 H=798 PR=1.0 DPR=1.0 LS='{"mtCheat":"1"}' timeout 240 bash stage.sh $P "crs=$c$NIGHT" > st$P.log 2>&1; for i in $(seq 1 20); do grep -q READY /tmp/cs/sd$P.log && break; sleep 3; done; timeout 200 python3 look3.py $P $N$c 4 480 "$@" > s3_$N$c.log 2>&1; }
go 5 "120 -0.6 1.7 136 1.6 2.7 62"
go 56 "104 -0.6 1.7 120 1.4 2.8 62"
go 72 "204 0.6 1.7 220 -1.4 2.9 62"
bash kill1.sh $P; echo done > s3_$N.done
