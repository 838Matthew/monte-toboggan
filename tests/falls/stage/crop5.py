# crop5.py NAME n x0 y0 x1 y1 (0..1 of each picture) [width each]
import sys
from PIL import Image
n=int(sys.argv[2]); x0,y0,x1,y1=map(float,sys.argv[3:7]); W=int(sys.argv[7]) if len(sys.argv)>7 else 2000//n
im=Image.open(f'/tmp/cs/{sys.argv[1]}.jpg'); w=im.size[0]/n; h=im.size[1]; H=int(W*(y1-y0)*h/((x1-x0)*w)); o=Image.new('RGB',(n*W,H))
for i in range(n): o.paste(im.crop((int((i+x0)*w),int(h*y0),int((i+x1)*w),int(h*y1))).resize((W,H),Image.LANCZOS),(i*W,0))
o.save(f'/tmp/cs/{sys.argv[1]}c.jpg',quality=92)
