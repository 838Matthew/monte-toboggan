// hudm.js : how near the clock, the combo and the coins come to each other, at rest and at the height of their little jumps
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await b.newPage({viewport:{width:440,height:798}});await pg.addInitScript(()=>{window.__nodraw=true;localStorage.setItem('mtCheat','1')});
await pg.goto('http://localhost:8791/ride.html#auto,crs=24,unl=1,pr=0.4',{waitUntil:'commit'});await pg.waitForFunction(()=>window.__g&&window.__g.S&&document.getElementById('gcn'),null,{timeout:100000});await pg.waitForTimeout(4000);
for(const [w,h] of [[320,568],[375,667],[393,852],[440,798],[844,390],[1024,1366]]){await pg.setViewportSize({width:w,height:h});await pg.waitForTimeout(300);
 const r=await pg.evaluate(()=>{window.__paused=true;const $=(i)=>document.getElementById(i),gs=$('gs'),m=$('gsm'),c=$('gcn'),t=$('time').closest('#hud>div'),mi=$('mini'),R=(e)=>{const q=e.getBoundingClientRect();return[q.left,q.right]};
  const gap=()=>{const T=R(t),M=R(m),C=R(c),I=R(mi);return{clock_combo:+(M[0]-T[1]).toFixed(1),combo_coins:Math.abs(m.getBoundingClientRect().top-c.getBoundingClientRect().top)<8?+(C[0]-M[1]).toFixed(1):99,coins_map:+(I[0]-C[1]).toFixed(1)}};
  $('gsv').textContent='12610';c.innerHTML='<i></i>166<s>/166</s>';m.textContent='x8 · combo 128';c.querySelector('b')&&0;const out={};document.getAnimations().forEach(a=>a.cancel());gs.style.transform='translateX(-50%)';out.rest=gap();
  $('gsv').style.transform='scale(1.12)';out.down={score_pills:+(m.getBoundingClientRect().top-$('gsv').getBoundingClientRect().bottom).toFixed(1),pills_message:+(document.getElementById('say').getBoundingClientRect().top-c.getBoundingClientRect().bottom).toFixed(1),row:Math.abs(m.getBoundingClientRect().top-c.getBoundingClientRect().top)<3?1:2};
  m.classList.remove('up');void m.offsetWidth;m.classList.add('up');let q=9e9,w=null;const A=m.getAnimations()[0];if(A){A.pause();for(let k=0;k<=620;k+=20){A.currentTime=k;const g=gap(),v=Math.min(g.clock_combo,g.combo_coins,g.coins_map);if(v<q){q=v;w=g}}}out.jump=w;
  m.classList.remove('up');c.classList.add('hit');q=9e9;const B=c.getAnimations()[0];if(B){B.pause();for(let k=0;k<=700;k+=20){B.currentTime=k;const g=gap(),v=Math.min(g.clock_combo,g.combo_coins,g.coins_map);if(v<q){q=v;out.coin=g}}}c.classList.remove('hit');gs.style.transform='translateX(-50%)';$('gsv').style.transform='';out.txt=c.textContent;return out});
 console.log(w+'x'+h,JSON.stringify(r));}
await b.close()})().catch(e=>{console.log('ERR',e.message.slice(0,300));process.exit(1)});
