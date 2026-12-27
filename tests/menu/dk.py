import os,sys
from PIL import Image, ImageDraw
import numpy as np
for d in sys.argv[1:]:
    F=sorted(os.listdir(d)); R=[]
    for f in F:
        t=int(f.split('_')[1][:-4])
        if t>13000: break
        im=Image.open(d+'/'+f).convert('L').resize((44,80)); R.append((t,float(np.asarray(im).mean()),f))
    big=[]; last=None
    for r in R:
        if last is None or abs(r[1]-last[1])>12: big.append(r); last=r
    print(d,len(R),[(a,round(b)) for a,b,_ in big][:40], 'dunkelst', min((b,a) for a,b,_ in R))
    p=[r for r in R if 6500<r[0]<10500]; p=p[::max(1,len(p)//18)][:18]
    o=Image.new('RGB',(9*170,2*320))
    for i,(t,b,f) in enumerate(p):
        im=Image.open(d+'/'+f).convert('RGB').resize((168,304)); ImageDraw.Draw(im).text((4,4),str(t),fill=(255,0,0)); o.paste(im,(i%9*170,i//9*320))
    o.save(d+'.jpg')
