# python3 -I sheet.py F4 n0 n1 step cols [w] : pictures of a film as one sheet -> /tmp/cs/sheet_F4.jpg
import sys
from PIL import Image, ImageDraw
f,a,b,st,c=sys.argv[1],*map(int,sys.argv[2:6]); w=int(sys.argv[6]) if len(sys.argv)>6 else 300
K=list(range(a,b,st)); h=round(w*1306/720); o=Image.new('RGB',(c*w,-(-len(K)//c)*h)); d=ImageDraw.Draw(o)
for i,k in enumerate(K):
    try: im=Image.open(f'/tmp/cs/{f}/p{k:03d}.jpg').resize((w,h),Image.LANCZOS)
    except Exception as e: continue
    x,y=i%c*w,i//c*h; o.paste(im,(x,y)); d.text((x+6,y+h-16),str(k),fill=(255,255,0))
o.save(f'/tmp/cs/sheet_{f}.jpg',quality=88)
