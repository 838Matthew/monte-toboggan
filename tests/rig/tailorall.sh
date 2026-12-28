# all.sh : the whole tailoring, from src2 to the finished four in w11 (sew, hem, cuffs, laps, calf, ankles)
cd /tmp/kn; bash sew.sh w6 >/dev/null; for p in "hemcut w6 w7" "cuffskin w7 w8" "lap w8 w9"; do set -- $p; python3 $1.py $2 $3 > $3.log 2>&1; for n in ricardo tomas matilde agostinho; do [ -f $3/r_$n.bin ] || echo missing $3 $n; [ -f $3/ab_$n.txt ] || cp $2/ab_$n.txt $3/; done; done
python3 calf.py w9 w10 tomas,ricardo,matilde,agostinho 2>/dev/null; python3 ankle.py w10 w11 2>&1 | grep corners
