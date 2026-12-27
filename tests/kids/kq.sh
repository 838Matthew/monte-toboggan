#!/bin/bash
# kq.sh PORT BASE TAG "d first last kinds seeds" ... : robots that ride like people, one stretch of levels after the other
P=$1; export BASE=$2 IPH=1; T=$3; shift 3
for a in "$@"; do set -- $a; bash /tmp/up.sh $P "auto,d=$1,crs=$2,unl=1"; bash /tmp/rdy.sh $P >/dev/null || bash /tmp/rdy.sh $P >/dev/null; python3 /tmp/lv/kids.py $P $2-$3 $4 $5 /tmp/lv/K_${T}_$2_${4%%,*}.json > /tmp/lv/K_${T}_$2_${4%%,*}.log 2>&1; done; echo done > /tmp/lv/K_${T}_$P.done
