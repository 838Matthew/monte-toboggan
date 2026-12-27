# kids.py PORT LEVELS KINDS SEEDS OUT.json : robots that ride like people. LEVELS "0-7", KINDS "clumsy,careful,adult", SEEDS n
import subprocess,sys,json,time
P,L,K,N,O=sys.argv[1],sys.argv[2],sys.argv[3].split(','),int(sys.argv[4]),sys.argv[5]
PRE=open(sys.argv[6]).read() if len(sys.argv)>6 else ''
KIND={'none':dict(react=9,every=9,see=.1,coin=0,miss=1,err=0,idle=1,gone=99,dead=9,bang=.01,push=0),
'clumsy':dict(react=.5,every=.55,see=.7,coin=.3,miss=.45,err=1.1,idle=.22,gone=1.2,dead=.45,bang=1,push=1),
'careful':dict(react=.38,every=.34,see=1.0,coin=.5,miss=.16,err=.45,idle=.07,gone=.7,dead=.3,bang=.7,push=0),
'adult':dict(react=.24,every=.16,see=1.35,coin=.7,miss=.03,err=.16,idle=.015,gone=.4,dead=0,bang=0,push=1)}
def ev(js,m=110): return subprocess.run(['curl','-s','-m',str(m),'-X','POST','localhost:%s/eval'%P,'--data-binary','@-'],input=js,capture_output=True,text=True).stdout
drv=open('/tmp/lv/kid.js').read()
def play(i): return ev("(async()=>{%s;const S=__dbg.S;S.auto=false;S.fin=false;window.__cap=0;window.__paused=false;window.__nodraw=true;__play(%d);for(let k=0;k<900;k++){await new Promise(r=>setTimeout(r,25));if(k%%80===79&&!(__dbg.lv()[0]===%d&&S.state==='intro'))__play(%d);if(__dbg.lv()[0]===%d&&S.state==='intro'&&S.introT>0&&!S.home)break}window.__paused=true;window.__cap=1/60;return [__dbg.lv().join(),S.state,S.introT]})()"%(PRE,i,i,i,i))
a,b=[int(q) for q in L.split('-')]; R=[]
# a new player each time: nothing seen yet, levels one after the other
for k in K:
  for s in range(N):
    ev("['mtWp','mtKick','mtFalls'].forEach(k=>localStorage.removeItem(k))"); T=0; fw=fk=None; row=[]
    for i in range(a,b+1):
      r=play(i)
      if 'intro' not in r: print('no open',i,r[:100],flush=True); continue
      o=ev(drv.replace('__P__',json.dumps(dict(KIND[k],seed=s+1+i*31))))
      try: d=json.loads(o)
      except Exception: print('bad',i,k,s,o[:200],flush=True); continue
      d['k']=k; d['s']=s; R.append(d); json.dump(R,open(O,'w'))
      if fw is None and d['W']: fw=(i+1,round(T+d['W'][0][0]))
      if fk is None and d.get('KT'): fk=(i+1,round(T+d['KT'][0][0]))
      T+=d['time']; row.append('%d:%d%s%s/%d'%(i+1,len(d['W']),'k'*len(d.get('KT',[])),'' if d['fin'] else '!',d['time']))
      print('  ',i+1,k,s,'fin',d['fin'],'t',d['time'],'W',d['W'],'K',d.get('KT'),'FE',d.get('FE'),'ball',d['touch'],'minhp',d['minhp'],[(e[0],e[1],e[2]) for e in d['ev']][:8],flush=True)
    print('PLAYER',k,s,'first fall: level %s after %s s'%(fw or ('-','-')),'| first overhead kick: level %s after %s s'%(fk or ('-','-')),'| falls/level:',' '.join(row),flush=True)
print('END')
