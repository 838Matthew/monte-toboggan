#!/bin/bash
# area.sh PORT D FIRST LAST : one area's levels
bash /tmp/down.sh $1; bash /tmp/up.sh $1 "auto,d=$2,crs=$3,unl=1"; bash /tmp/rdy.sh $1 | grep -q ready || bash /tmp/rdy.sh $1; rm -rf /tmp/lv/f$2; python3 /tmp/lv/levels.py $1 $3 $4 /tmp/lv/f$2 nopic
