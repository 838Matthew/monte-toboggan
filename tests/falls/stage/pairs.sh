# pairs.sh PORT TAG : every fall once as a coarse sheet
cd /tmp/act; P=$1; T=$2
for x in "perfect 9 7.4" "waltz 7 8.2" "banana 2 7.9" "house 9 9.4" "bay 9 10.1" "palm 4 8.6" "shift 9 9.6" "gone 9 10.6" "golo 9 10"; do set -- $x; timeout 200 python3 strip.py $P $T$1 $1 "$2,0.9" 0.3 $3 0.4 9 205 0 0.08 1 0.9 > /tmp/act/$T$1.log 2>&1; echo "$1 $(tail -1 /tmp/act/$T$1.log)"; done; echo DONE
