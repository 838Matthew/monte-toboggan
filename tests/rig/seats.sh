cd /tmp/kn; for n in tomas ricardo matilde agostinho; do python3 real3.py $1 $n bn_$n.json /tmp/cs/y_$n.jpg 480 .24 "0,-25;0,-55;0,-85;180,-60" >/dev/null & done; wait; python3 -I -c "
from PIL import Image
a=[Image.open(f'/tmp/cs/y_{i}.jpg') for i in ('tomas','ricardo','matilde','agostinho')]; o=Image.new('RGB',(1920,1920)); [o.paste(q,(0,480*i)) for i,q in enumerate(a)]; o.save('/tmp/cs/z3.jpg',quality=90)"
