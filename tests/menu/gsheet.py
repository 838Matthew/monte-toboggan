import sys,glob
from PIL import Image,ImageDraw
pre,out,crop=sys.argv[1],sys.argv[2],[float(x) for x in sys.argv[3].split(',')]; names=sys.argv[4].split()
T=[0.25,0.55,0.85,1.15,1.45,1.75]; W=230; rows=[]
for n in names:
    r=[]
    for t in T:
        try: a=Image.open('%s_%s_%s.jpg'%(pre,n,t))
        except Exception: a=Image.new('RGB',(440,798))
        w,h=a.size; a=a.crop((int(w*crop[0]),int(h*crop[1]),int(w*crop[2]),int(h*crop[3]))); r.append(a.resize((W,int(W*a.size[1]/a.size[0]))))
    rows.append(r)
H=rows[0][0].size[1]; o=Image.new('RGB',(W*6,H*len(rows))); d=ImageDraw.Draw(o)
for y,r in enumerate(rows):
    for x,a in enumerate(r): o.paste(a,(x*W,y*H))
    d.text((4,y*H+4),names[y],fill=(255,255,0))
o.save(out,quality=88)
