# fe3.sh PORT out skipsteps/100 frames every : fresh page, runs the ending unseen up to a point, then films
bash /tmp/down.sh $1; sleep 1; bash /tmp/up63.sh $1 "crs=99"; curl -s -X POST localhost:$1/eval --data-binary "(async()=>{window.__paused=false;__play(99);await new Promise(r=>setTimeout(r,2500));return __g.S.state})()"
EVERY=100 bash /tmp/ef2.sh $1 $2_skip $3 100 99 1838 > $2_skip.log 2>&1; rm -rf $2; mkdir -p $2
EVERY=$5 PORT=$1 python3 /tmp/film8.py $2 $4 "0" "S.hp=100" > $2.log 2>&1
