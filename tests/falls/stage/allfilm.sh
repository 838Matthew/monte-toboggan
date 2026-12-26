#!/bin/bash
# fresh stages, then all ten falls in their final form, four at a time
cd /tmp/act; rm -f mv_F*.log fq_*.done; echo card > mv_GO.log
run() { p=$1; shift; W=440 H=798 PR=1.636 DPR=1.636 LS='{"mtCheat":"1"}' timeout 240 bash stage.sh $p "crs=24" > st$p.log 2>&1; bash fq.sh $p GO "$@"; }
run 8796 "F4 9,0.9 house" "F8 9,0.9 shift" "F1 9,0.9 perfect" &
run 8797 "F2 9,0.9 waltz" "F3 9,0.9 banana" &
run 8798 "F5 9,0.9 bay" "F6 5,0.9 palm" &
run 8799 "F10 9,0.9 golo" "F9 9,0.9 gone" "F7 8,0.9 cliff" &
wait
