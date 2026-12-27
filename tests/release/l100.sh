#!/bin/bash
# l100.sh PORT : the long one; "gd" and not "d=5", which opens Zona Velha without it
bash /tmp/up.sh $1 "auto,gd,crs=99,unl=1"; bash /tmp/rdy.sh $1 | grep -q ready || bash /tmp/rdy.sh $1; python3 /tmp/lv/levels.py $1 99 99 /tmp/lv/L100_75 nopic
