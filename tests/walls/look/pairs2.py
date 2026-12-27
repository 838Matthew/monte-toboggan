# python3 -I pairs2.py "5 22" -> /tmp/cs/pr.jpg : each row old | new | old | new
import sys
from PIL import Image
R=[]
for c in sys.argv[1].split():
    a=Image.open(f'/tmp/cs/so{c}.jpg'); b=Image.open(f'/tmp/cs/sn{c}.jpg'); w=484
    r=[]
    for k in range(2):
        for im in (a,b): r.append(im.crop((k*w,16,k*w+480,888)))
    R.append(r)
o=Image.new('RGB',(4*488,len(R)*880),(18,28,51))
for y,r in enumerate(R):
    for x,i in enumerate(r): o.paste(i,(x*488,y*880))
o.save('/tmp/cs/pr.jpg',quality=90); print(o.size)
