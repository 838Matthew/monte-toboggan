(async()=>{const D=__dbg,S=D.S,G=D.G,HZ=60,dt=1/HZ,P=__P__;let h=P.seed*7919+13;const rnd=()=>{h=(h*16807+11)%2147483647;return h/2147483647},ga=()=>rnd()+rnd()+rnd()-1.5;
window.__paused=true;window.__noRp=1;S.auto=false;S.state='run';S.introT=9;const [ci,ca,cb]=D.lv();S.s=ca+12;
let t=0,crash=0,f=0,next=0,want=0,away=0,minhp=100,touch=0,air=0,jumps=0;const W=[],q=[],ev=[];const balls=(__g.movers||[]).filter(m=>m.kind==='ball');let was=balls.map(()=>0);let wiped=0,k0=+localStorage.getItem('mtKick')||0;const KT=[];const FE=[];let fn=-1;
const obs=()=>{const o=[];for(const c of D.cars)if(!c.dead&&c.s>S.s-1&&c.s<S.s+S.v*P.see+6)o.push([c.s,c.side*(2.6-c.w/2),c.w/2+0.85]);for(const m of (__g.movers||[]))if(m.t>=0&&!m.fly&&m.kind!=='ball'&&m.g.visible&&m.s>S.s&&m.s<S.s+S.v*P.see+6)o.push([m.s,m.x,m.kind==='tuktuk'?1.5:1.2]);return o};
for(;f<HZ*240&&!S.fin&&S.state!=='done';f++){
 if(S.state!=='run'){if(!wiped){wiped=1;W.push([+t.toFixed(1),Math.round(S.s-ca)]);}crash++;if(crash>900)break;__sim(dt);t+=dt;if(S.state==='crashed'||crash===899){if(W.length>9)break;document.getElementById('go').click();crash=0;wiped=0}continue}
 if(t>=next){next=t+P.every*(0.7+0.6*rnd());if(rnd()<P.idle)away=t+0.4+rnd()*P.gone;
  /* what he wants: the middle of what is free ahead, or a coin if one is near */ let tx=0;const la=S.s+S.v*P.see;let b=null;for(const c of __g.coinList)if(!c.taken&&!c.h&&c.s>S.s+2&&c.s<S.s+Math.max(9,S.v*P.see)&&(!b||c.s<b.s))b=c;if(b&&rnd()<P.coin)tx=b.x;
  for(const [os,ox,or] of obs())if(rnd()>P.miss&&Math.abs(tx-ox)<or+0.3){tx=ox>0?ox-or-0.45:ox+or+0.45}
  tx+=ga()*P.err;tx=Math.max(-1.6,Math.min(1.6,tx));q.push([t+P.react,tx])}
 while(q.length&&q[0][0]<=t)want=q.shift()[1];
 let e=want-S.x,sw=0;const k=D.at(S.s+S.v*0.4,{}).k,lean=Math.max(-1.4,Math.min(1.4,0.08*S.v*S.v*k))/4.8;
 if(t<away)sw=0;else if(P.bang)sw=Math.abs(e)<P.dead?0:Math.sign(e)*P.bang;else sw=Math.max(-1,Math.min(1,e*1.6-lean*0.8));
 D.inp.sw=sw;D.inp.p=P.push&&(f%240)<150?1:0;D.inp.b=0;
 if(__fut.K.on){__fut.pushers(dt);fn=__fut.K.n}else if(fn>=0){FE.push([+t.toFixed(1),fn,S.state,Math.round(S.s-ca)]);fn=-1}const h0=S.hp;__sim(dt);t+=dt;const kk=+localStorage.getItem('mtKick')||0;if(kk>k0){k0=kk;KT.push([+t.toFixed(1),Math.round(S.s-ca)])}minhp=Math.min(minhp,S.hp);if(S.hp<h0-0.25)ev.push([Math.round(S.s-ca),+(h0-S.hp).toFixed(1),S.hk||'',+S.v.toFixed(1)]);
 balls.forEach((m,i)=>{const g=m.goal?1:0;if(g&&!was[i])touch++;was[i]=g});if(S.jy>0&&!air)jumps++;air=S.jy>0;
 if(f%900===0)await new Promise(r=>setTimeout(r,0));}
D.inp.sw=D.inp.b=D.inp.p=0;const FN=!!S.fin;if(S.state==='done')S.state='ready';return {lv:ci+1,len:cb-ca,fin:FN,time:+t.toFixed(1),W,minhp:Math.round(minhp),hits:S.hits,touch,KT,FE,pend:S.pend||0,jumps,vm:+((cb-ca)/t).toFixed(1),ev:ev.slice(0,40)}})()
