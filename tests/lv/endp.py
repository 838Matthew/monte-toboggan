# endp.py PORT out.jpg t1,t2,.. : rides off the pier in the real loop and photographs t seconds after crossing the line
import subprocess,sys
from PIL import Image
P,OUT,L=sys.argv[1],sys.argv[2],[float(x) for x in sys.argv[3].split(',')]
def ev(js,m=110): return subprocess.run(['curl','-s','-m',str(m),'-X','POST','localhost:%s/eval'%P,'--data-binary',js],capture_output=True,text=True).stdout
print(ev("(async()=>{localStorage.mtCheat=1;__play(99);for(let k=0;k<60;k++)await new Promise(r=>setTimeout(r,30));const S=__dbg.S;S.auto=true;S.state='run';S.introT=9;S.fin=false;S.hp=100;S.cp=11;S.x=0;S.vx=0;S.s=4975;S.v=15;S.time=230;return S.state})()"))
ims=[]
for t in L:
    r=ev("(async()=>{const S=__dbg.S;window.__cap=1/30;let n=0;const T=()=>S.fin?S.finT:-1;while(T()<%s&&n<1200){n++;window.__nodraw=T()<%s-0.1;window.__paused=false;for(let j=0;j<900&&!window.__paused;j++)await new Promise(r=>setTimeout(r,2));}return [S.state,S.s|0,(S.finT||0).toFixed(1),__finale&&__finale.R?__finale.R.ph:'-',n].join()})()"%(t,t))
    print(t,r.strip()); subprocess.run(['curl','-s','localhost:%s/shot?j=1&name=en%s'%(P,P)],capture_output=True); ims.append(Image.open('/tmp/s_en%s.jpg'%P).convert('RGB').copy())
W=Image.new('RGB',(len(ims)*440,954))
for i,im in enumerate(ims): W.paste(im.resize((440,954),Image.LANCZOS),(i*440,0))
W.save(OUT,quality=90)
