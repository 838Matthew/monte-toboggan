python3 -I -c "
from PIL import Image
import glob,sys
o=Image.new('RGB',(1500,1000)); t=float('${1:-.25}'); k=[int(x) for x in '${2:--6 -1}'.split()]
for r,n in enumerate(('nA','nB')):
  f=sorted(glob.glob('/tmp/cs/%s/p*.jpg'%n))
  for c,i in enumerate(k):
    a=Image.open(f[i]); w,h=a.size; o.paste(a.crop((0,int(h*t),w,int(h*t+w*.667))).resize((750,500),3),(c*750,r*500))
o.save('/tmp/cs/tails.jpg',quality=88)"
