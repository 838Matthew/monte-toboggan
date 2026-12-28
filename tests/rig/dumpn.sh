# dumpn.sh PORT NAME OUT.json : the real bones of a rider in the running stage
sed "s/__rigs.find(r=>r.nm==='sofia'&&r.lm)/__rigs.filter(r=>r.nm==='$2'\&\&r.lm\&\&(r.G||r.g).parent).pop()/" /tmp/kn/dump.js > /tmp/kn/d_$2.js; curl -s -X POST localhost:$1/eval --data-binary @/tmp/kn/d_$2.js > $3; wc -c $3; cut -c1-160 $3; echo
