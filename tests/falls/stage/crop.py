# crop.py NAME n x0 y0 x1 y1 : the same part of every picture of a trio sheet
import sys
from PIL import Image
n=sys.argv[1]; k=int(sys.argv[2]); x0,y0,x1,y1=map(int,sys.argv[3:7]); im=Image.open(f'/tmp/cs/{n}.jpg'); cw=im.size[0]//k; z=1900/((x1-x0)*k); W=int((x1-x0)*z); H=int((y1-y0)*z); o=Image.new('RGB',(W*k,H))
for i in range(k): o.paste(im.crop((i*cw+x0,y0,i*cw+x1,y1)).resize((W,H),Image.LANCZOS),(i*W,0))
o.save(f'/tmp/cs/{n}c.jpg',quality=92)
