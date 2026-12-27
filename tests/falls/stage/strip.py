# strip.py PORT OUT FALL "car,x" a b step cols width [l t r b] : a fall as a dense sheet, cut to the part of the picture where people are
import sys,subprocess,os,glob,re
from PIL import Image,ImageDraw
port,out,fall,car=sys.argv[1:5]; a,b,st=map(float,sys.argv[5:8]); cols,w=int(sys.argv[8]),int(sys.argv[9]); cr=[float(v) for v in sys.argv[10:14]] if len(sys.argv)>10 else [0,0.25,1,0.9]
T=[]; t=a
while t<=b+1e-6: T.append(round(t,3)); t+=st
e=dict(os.environ,FALL=fall); r=subprocess.run(['python3','/tmp/act/hit.py',port,out,car,' '.join('%.3f'%t for t in T),'5','200'],env=e,cwd='/tmp/act',capture_output=True,text=True).stdout
print([l[:200] for l in r.split('\n') if l.startswith('errs')])
L=sorted(glob.glob(f'/tmp/cs/{out}/p*.jpg')); L=L[-len(T):]; im=[]
for t,f in zip(T,L):
    q=Image.open(f); q=q.crop((int(cr[0]*q.width),int(cr[1]*q.height),int(cr[2]*q.width),int(cr[3]*q.height))); q=q.resize((w,round(q.height*w/q.width)),Image.LANCZOS); ImageDraw.Draw(q).text((3,3),'%.2f'%t,fill=(255,230,120)); im.append(q)
h=im[0].height; rows=(len(im)+cols-1)//cols; S=Image.new('RGB',(cols*(w+2),rows*(h+2)))
for i,q in enumerate(im): S.paste(q,((i%cols)*(w+2),(i//cols)*(h+2)))
S.save(f'/tmp/cs/{out}.jpg',quality=88); print(S.size,len(L))
