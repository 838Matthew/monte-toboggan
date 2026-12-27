# rides.sh PORT "crs OUT SECONDS EVERY" ... : a fresh stage and a driven ride for each
P=$1; shift; cd /tmp/act; for x in "$@"; do set -- $x; W=440 H=798 PR=1.2 DPR=1.2 LS='{"mtCheat":"1"}' timeout 240 bash stage.sh $P "crs=$1" > st$P.log 2>&1; sleep 4; timeout 900 python3 ride.py $P $2 $3 $4 $5 > ride_$2.log 2>&1; echo done >> ride_$2.log; done; bash kill1.sh $P
