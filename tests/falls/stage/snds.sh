export NODE_PATH=$(npm root -g); cd /tmp/act
for x in "$@"; do set -- $x; FALL=$1 timeout 120 node snd2.js 24 $2 snd/$1.webm $3 > snd/$1.log 2>&1; tail -c 300 snd/$1.log; done; echo done > snd/done
