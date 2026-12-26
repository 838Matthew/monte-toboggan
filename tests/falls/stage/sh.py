# sh.py OUT h cols from to step [crop l t r b in 0..1] : a sheet of a run, also while it is being made
import sys,glob
from PIL import Image,ImageDraw
out,h,cols,a,b,st=sys.argv[1],*map(int,sys.argv[2:7]); cr=[float(v) for v in sys.argv[7:11]] if len(sys.argv)>7 else [0,0,1,1]
L=sorted(glob.glob(f'/tmp/cs/{out}/p*.jpg')); im=[]
for i in range(a,min(b,len(L)),st):
    q=Image.open(L[i]); q=q.crop((int(cr[0]*q.width),int(cr[1]*q.height),int(cr[2]*q.width),int(cr[3]*q.height))); q=q.resize((round(q.width*h/q.height),h),Image.LANCZOS); ImageDraw.Draw(q).text((3,3),str(i),fill=(255,255,0)); im.append(q)
if not im: print('none of',len(L)); sys.exit()
w=im[0].width; r=(len(im)+cols-1)//cols; S=Image.new('RGB',(cols*(w+2),r*(h+2)))
for i,q in enumerate(im): S.paste(q,((i%cols)*(w+2),(i//cols)*(h+2)))
S.save('/tmp/cs/sh.jpg',quality=86); print(S.size,len(L))
