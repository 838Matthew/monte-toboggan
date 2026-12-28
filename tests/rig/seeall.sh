# seeall.sh "DIR DIR .." NAMES "yaw,pitch;.." OUT [PREFIX] : rows = riders x folders
cd /tmp/kn; k=0; L=""; for n in $2; do for d in $1; do timeout 60 python3 hips_view.py $d $n ${5:-bk}_$n.json /tmp/cs/k_$k.jpg 420 .34 "$3" & L="$L $k"; k=$((k+1)); done; done; wait
python3 -I - $4 $L <<'P'
import sys; from PIL import Image
a=[Image.open(f'/tmp/cs/k_{i}.jpg') for i in sys.argv[2:]]; o=Image.new('RGB',(a[0].width,a[0].height*len(a))); [o.paste(q,(0,q.height*i)) for i,q in enumerate(a)]; o.save(sys.argv[1],quality=88); print(o.size)
P
