#!/bin/bash
# lane.sh PORT "OUT car fall" ... : one fresh stage and these films on it, one after the other
cd /tmp/act; p=$1; shift; W=440 H=798 PR=1.636 DPR=1.636 LS='{"mtCheat":"1"}' timeout 240 bash stage.sh $p "crs=24" > st$p.log 2>&1; bash fq.sh $p GO "$@"
