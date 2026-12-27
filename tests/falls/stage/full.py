# python3 -I full.py F4 "200 205 210 215" [x0 y0 x1 y1 in 0..1] : pictures at full size side by side -> /tmp/cs/full.jpg
import sys
from PIL import Image
f=sys.argv[1]; K=sys.argv[2].split(); b=[float(v) for v in sys.argv[3:7]] or [0,0,1,1]
I=[Image.open(f'/tmp/cs/{f}/p{int(k):03d}.jpg') for k in K]; W,H=I[0].size; I=[i.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H))) for i in I]; s=min(1,2000/sum(i.size[0] for i in I)); I=[i.resize((int(i.size[0]*s),int(i.size[1]*s)),Image.LANCZOS) for i in I]
o=Image.new('RGB',(sum(i.size[0] for i in I),I[0].size[1])); x=0
for i in I: o.paste(i,(x,0)); x+=i.size[0]
o.save('/tmp/cs/full.jpg',quality=92)
