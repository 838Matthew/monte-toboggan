(async()=>{const D=__dbg,S=D.S,G=D.G,HZ=60,dt=1/HZ,MODE=__MODE__;window.__paused=true;window.__noRp=1;S.auto=false;S.state='run';S.introT=9;const [ci,ca,cb]=D.lv();S.s=ca+12;
const ev=[];let t=0,nan=0,stuck=0,maxStuck=0,maxStep=0,jumps=0,air=0;const coins=__g.coinList;let w0=S.wipes||0,crash=0;const W=[];
const mv=()=>(__g.movers||[]).filter(m=>m.t>=0&&!m.fly&&m.kind!=='ball'&&m.g.visible&&m.s>S.s-2&&m.s<S.s+S.v*1.2+8);
let f=0;for(;f<HZ*420&&!S.fin&&S.state!=='done';f++){
 if(S.state!=='run'){crash++;if(crash>600)break;__sim(dt);t+=dt;if(S.state==='crashed'){if(ci!==99||W.length>12)return {lv:ci,crashed:1,at:Math.round(S.s-ca),ev};W.push(Math.round(S.s-ca));document.getElementById('go').click();crash=0}continue}
 let lo=-9,hi=9;for(const o of [-1.7,-0.8,0,0.9,1.8,3,4.4,S.v*0.3+1.4,S.v*0.55+1.4,S.v*0.8+1.4]){const L=D.limits(S.s+o);lo=Math.max(lo,L[0]);hi=Math.min(hi,L[1]);}
 let want=0;const rmp=MODE===2?(window.__ramps||[]).find(r=>r.s-S.s>-1&&r.s-S.s<34):null;if(MODE===1){let b=null;for(const c of coins)if(!c.taken&&!c.h&&c.s>S.s+0.5&&c.s<S.s+Math.max(9,S.v*0.8)&&(!b||c.s<b.s))b=c;if(b)want=b.x}
 let tx=Math.max(lo+0.25,Math.min(hi-0.25,want));if(lo+0.25>hi-0.25)tx=(lo+hi)/2;
 for(const m of mv()){const r=m.kind==='tuktuk'?1.6:1.3;if(Math.abs(m.x-tx)<r){const a=m.x+r,b=m.x-r;const ca2=(a<=hi-0.1)?Math.abs(a-S.x):99,cb2=(b>=lo+0.1)?Math.abs(b-S.x):99;if(ca2<99||cb2<99)tx=ca2<cb2?a:b;}}
 if(rmp){tx=rmp.x!==undefined?rmp.x:rmp.cx}const k=D.at(S.s+S.v*0.4,{}).k;D.inp.sw=Math.max(-1,Math.min(1,(tx-S.x)*2.2-Math.max(-1.4,Math.min(1.4,0.08*S.v*S.v*k))/4.8));if(MODE===2&&(S.jy>0||(rmp&&rmp.s-S.s<4)))D.inp.sw=0;D.inp.b=(S.v>17&&hi-lo<1.2&&!rmp)?1:0;D.inp.p=MODE===1?0:1;
 const x0=S.x,h0=S.hp,s0=S.s;__sim(dt);t+=dt;if(!isFinite(S.x)||!isFinite(S.v))nan++;maxStep=Math.max(maxStep,Math.abs(S.x-x0)*HZ);
 if(S.s-s0<0.01){stuck++;maxStuck=Math.max(maxStuck,stuck)}else stuck=0; if(S.jy>0&&!air)jumps++;air=S.jy>0;
 if(S.hp<h0-0.25)ev.push([Math.round(S.s-ca),+(h0-S.hp).toFixed(1),+S.x.toFixed(2),+S.v.toFixed(1)]);if(f%600===0)await new Promise(r=>setTimeout(r,0));}
D.inp.sw=0;D.inp.b=0;D.inp.p=0;const g=window.__goals()[0];if(g.length>1)await new Promise(r=>setTimeout(r,0));
return {lv:ci+1,W,len:cb-ca,fin:!!S.fin||S.state,time:+S.time.toFixed(1),hp:Math.round(S.hp),hits:S.hits,wipes:S.wipes||0,coins:G.coins,stuck:maxStuck,step:+maxStep.toFixed(1),nan,jumps,g:g.map(q=>[q[0],!!q[1]()]),ev}})()
