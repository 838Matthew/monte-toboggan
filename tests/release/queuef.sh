#!/bin/bash
# queue.sh PORT "d first last" "d first last" ... : areas one after another; stop with /tmp/lv/stop.sh
P=$1; shift; echo $$ > /tmp/lv/qf_$P.pid
for a in "$@"; do set -- $a; bash /tmp/lv/areaf.sh $P $1 $2 $3 > /tmp/lv/f$1.log 2>&1; done; echo finished > /tmp/lv/qf_$P.done
