# progs.sh PORT "FALL CAR" ... : which shader recipes and pictures each fall needs that were not there before (what would make a phone stutter at the crash)
P=$1; shift; cd /tmp/act
cat > /tmp/act/pg.js <<'JS'
(()=>{const r=__g.renderer,K=window.__PK||(window.__PK=new Set()),n=[];for(const p of r.info.programs){if(!K.has(p.cacheKey)){K.add(p.cacheKey);n.push(p.cacheKey)}}const m=r.info.memory,o={programs:r.info.programs.length,neu:n.length,tex:m.textures,geo:m.geometries,keys:n.length<14?n.map(k=>k.length>300?k.slice(0,60)+' ~ '+k.slice(-170):k):0};return JSON.stringify(o)})()
JS
echo "start $(curl -s -X POST localhost:$P/eval --data-binary @pg.js | cut -c1-100)"
for x in "$@"; do set -- $x; for c in "0.3 1.2 2.2" "3.4 4.6 5.6" "6.6 7.6 8.6"; do bash trio.sh $P pg $1 "$2" "$c" 3 200 > /dev/null; echo "$1 [$c] $(curl -s -X POST localhost:$P/eval --data-binary @pg.js | cut -c1-1400)"; done; done
