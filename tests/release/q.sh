#!/bin/bash
# q.sh LIST : one job after the other, each line "name|command"; result line in /tmp/rc/sum.txt
export NODE_PATH=$(npm root -g)
while IFS='|' read -r n c; do [ -z "$n" ] && continue; t=$(date +%s); timeout 900 bash -c "$c" > /tmp/rc/$n.log 2>&1; e=$?; echo "$n exit $e $(( $(date +%s)-t ))s | $(tail -n 1 /tmp/rc/$n.log | cut -c1-160)" >> /tmp/rc/sum.txt; done < "$1"
echo "$1 end" >> /tmp/rc/sum.txt
