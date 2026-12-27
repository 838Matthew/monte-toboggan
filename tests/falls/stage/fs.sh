#!/bin/bash
# fs.sh PORT LEVEL "OUT car fall" ... : a fresh sharp stage, then these films one after the other
p=$1; c=$2; shift 2; cd /tmp/act; bash kill1.sh $p; echo card > mv_GO.log; W=${WW:-440} H=${HH:-798} PR=${Q:-1.636} DPR=${Q:-1.636} LS="${LSS:-{\"mtCheat\":\"1\"}}" timeout 240 bash stage.sh $p "crs=$c" > st$p.log 2>&1; bash fq.sh $p GO "$@"
