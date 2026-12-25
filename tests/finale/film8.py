import sys,subprocess,os
# film4.py outdir nframes "setup js" [keep-going js per frame] : films from any state (start, finish), 30 frames a second of game time; EVERY=n draws one frame in n
PORT=os.environ.get('PORT','8799'); out,n,setup=sys.argv[1],int(sys.argv[2]),sys.argv[3]; per=sys.argv[4] if len(sys.argv)>4 else ''
LOG="(()=>{const s=__sled.position.clone().project(__cam),V=__sled.position,c=__cam.position;return [__dbg.S.finT,s.x,s.y,V.x,V.y,V.z,c.x,c.y,c.z,__cam.view?1:0].map(v=>+v.toFixed(3)).join(' ')})()"
os.makedirs(out,exist_ok=True); EVERY=int(os.environ.get('EVERY','1'))
def ev(js): return subprocess.run(['curl','-s','-X','POST','localhost:%s/eval'%PORT,'--data-binary',js],capture_output=True,text=True).stdout
print(ev("(async()=>{const S=__dbg.S;window.__cap=1/60;%s;return S.state+' N='+(__g.N||0)})()"%setup))
for i in range(n):
    ev("(async()=>{const S=__dbg.S;for(let q=0;q<%d;q++){%s;window.__nodraw=q<%d;window.__paused=false;for(let k=0;k<200&&!window.__paused;k++)await new Promise(r=>setTimeout(r,15));}return S.s})()"%(EVERY,per,EVERY-1))
    if i<int(os.environ.get("FROM","0")): continue
    print(i,ev(LOG),flush=True)
    subprocess.run(['curl','-s','localhost:%s/shot?j=1&name=ff%s'%(PORT,PORT)],capture_output=True)
    os.replace('/tmp/s_ff%s.jpg'%PORT,'%s/f%04d.jpg'%(out,i))
