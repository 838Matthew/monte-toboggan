P=$1; for q in $(pgrep -f "csd.js .* $P\$"); do for c in $(pgrep -P $q); do kill -9 $c; done; kill -9 $q; done; sleep 1
