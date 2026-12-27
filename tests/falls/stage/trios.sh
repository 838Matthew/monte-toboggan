# trio.sh PORT OUT FALL CAR "times" cols width [w]: stills in one go; w: with a warm-up first (a fresh stage)
[ -n "$8" ] && FALL=$3 timeout 40 python3 hits.py $1 $2 "$4" "0.25" 1 300 >/dev/null 2>&1; FALL=$3 timeout 110 python3 hits.py $1 $2 "$4" "$5" $6 $7 2>&1 | grep -v "^$" | grep "errs\|(" | tail -2 | cut -c1-200
