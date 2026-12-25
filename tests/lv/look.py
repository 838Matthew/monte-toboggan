# look.py PORT out.jpg s1,s2,.. : stands the toboggan at each metre (real loop, a few frames) and photographs it
import subprocess,sys
from PIL import Image
P,OUT,L=sys.argv[1],sys.argv[2],[int(x) for x in sys.argv[3].split(',')]
def ev(js,m=110): return subprocess.run(['curl','-s','-m',str(m),'-X','POST','localhost:%s/eval'%P,'--data-binary',js],capture_output=True,text=True).stdout
ims=[]
if '"run"' not in ev("JSON.stringify(__dbg.S.state)").replace('\\',''): print(ev("(async()=>{__play(99);for(let k=0;k<200;k++){await new Promise(r=>setTimeout(r,20));}__dbg.S.auto=true;return __dbg.S.state})()"))
for q in L:
    r=ev("(async()=>{const S=__dbg.S;S.auto=true;window.__cap=1/30;S.state='run';S.fin=false;S.s=%d;S.x=0;S.vx=0;S.v=14;S.hp=100;S.jy=0;S.jv=0;S.cp=99;for(let k=0;k<16;k++){S.hp=100;window.__nodraw=k<13;window.__paused=false;for(let j=0;j<900&&!window.__paused;j++)await new Promise(r=>setTimeout(r,3));}return [S.s|0,S.state].join()})()"%(q-6))
    print(q,r.strip()); subprocess.run(['curl','-s','localhost:%s/shot?j=1&name=lk%s'%(P,P)],capture_output=True); ims.append(Image.open('/tmp/s_lk%s.jpg'%P).convert('RGB').copy())
n=len(ims); W=Image.new('RGB',(n*440,954))
for i,im in enumerate(ims): W.paste(im.resize((440,954),Image.LANCZOS),(i*440,0))
W.save(OUT,quality=90)
