# tails.sh K1 CAR1 K2 CAR2 : the animal K on both stages, crops of the end
cd /tmp/act; curl -s -X POST --data "window.__call='$1';1" http://localhost:8795/eval; curl -s -X POST --data "window.__call='$3';1" http://localhost:8796/eval
[ -n "$WARM" ] && { (timeout 60 python3 enc.py 8795 nA perfect "$2" 1 0.5 4 300 >/dev/null 2>&1) & (timeout 60 python3 enc.py 8796 nB perfect "$4" 1 0.5 4 300 >/dev/null 2>&1 ) & wait; }
(timeout 100 python3 enc.py 8795 nA perfect "$2" 6 1 4 300 >/dev/null 2>&1) & (timeout 100 python3 enc.py 8796 nB perfect "$4" 6 1 4 300 >/dev/null 2>&1) & wait; python3 -I -c "
from PIL import Image
import glob
o=Image.new('RGB',(1500,1000))
for r,n in enumerate(('nA','nB')):
  f=sorted(glob.glob('/tmp/cs/%s/p*.jpg'%n))
  for c,i in enumerate((-3,-1)):
    a=Image.open(f[i]); w,h=a.size; o.paste(a.crop((0,int(h*.33),w,int(h*.33+w*.667))).resize((750,500),3),(c*750,r*500))
o.save('/tmp/cs/tails.jpg',quality=88)"
