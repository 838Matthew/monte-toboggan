# levels.py PORT first last OUT : opens every level the way a player does: photographs the opening shot and the start, then two robots play it to the finish
import subprocess,sys,json,os,time
P,a,b,O=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]; os.makedirs(O,exist_ok=True)
def ev(js,m=110): return subprocess.run(['curl','-s','-m',str(m),'-X','POST','localhost:%s/eval'%P,'--data-binary',js],capture_output=True,text=True).stdout
drv=open('/tmp/lv/drive.js').read(); PH='nopic' not in sys.argv
def play(i): return ev("(async()=>{const S=__dbg.S;S.auto=false;S.fin=false;window.__cap=0;window.__paused=false;window.__nodraw=true;__play(%d);for(let k=0;k<900;k++){await new Promise(r=>setTimeout(r,25));if(k%%120===119&&__dbg.lv()[0]!==%d)__play(%d);if(__dbg.lv()[0]===%d&&S.state==='intro'&&S.introT>0&&!S.home)break}window.__paused=true;window.__cap=1/60;return [__dbg.lv().join(),S.state,S.introT]})()"%(i,i,i,i))
def upto(c): return ev("(async()=>{const S=__dbg.S;for(let k=0;k<500;k++){if(%s){window.__nodraw=false}window.__paused=false;for(let j=0;j<600&&!window.__paused;j++)await new Promise(r=>setTimeout(r,3));if(!window.__nodraw)break}return [S.state,S.introT,S.time,S.s]})()"%c)
for i in range(a,b+1):
    r=play(i)
    if '"intro"' not in r.replace("'",'"') and 'intro' not in r: print('LEVEL',i+1,'did not open:',r[:200],flush=True); continue
    if PH:
        upto('S.introT>0.45'); subprocess.run(['curl','-s','localhost:%s/shot?j=1&name=lv%s'%(P,P)],capture_output=True); os.replace('/tmp/s_lv%s.jpg'%P,'%s/%03da.jpg'%(O,i+1))
        ev("window.__nodraw=true"); upto("S.state==='run'&&S.time>0.12"); subprocess.run(['curl','-s','localhost:%s/shot?j=1&name=lv%s'%(P,P)],capture_output=True); os.replace('/tmp/s_lv%s.jpg'%P,'%s/%03db.jpg'%(O,i+1))
    R=[]
    for mode in (0,1,2):
        if mode==2 and not any(q[0].startswith('Land') for q in R[0].get('g',[])): break
        if mode: play(i)
        x=ev(drv.replace('__MODE__',str(mode)))
        try: R.append(json.loads(x))
        except Exception: R.append({'err':x[:300]})
    open('%s/res.txt'%O,'a').write(json.dumps([i+1,R])+'\n')
    q=R[0]; w=R[1]; print(i+1,q.get('fin',q),q.get('time'),'hp',q.get('hp'),w.get('hp'),'hits',q.get('hits'),w.get('hits'),'coins',w.get('coins'),'stuck',q.get('stuck'),w.get('stuck'),'step',q.get('step'),'| '+'; '.join(g[0]+(' ok' if any(x.get('g') and x['g'][n][1] for x in R) else ' **NOT MET**') for n,g in enumerate(q.get('g',[]))),flush=True)
