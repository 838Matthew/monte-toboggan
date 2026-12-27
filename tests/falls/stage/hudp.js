// pictures of the top of the screen in a real drawn frame, badge lit, a message showing
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const [w,h] of [[440,798],[375,667]]){const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});await pg.addInitScript(()=>localStorage.setItem('mtCheat','1'));
await pg.goto('http://localhost:8791/ride.html#auto,crs=24,unl=1,pr=0.6',{waitUntil:'commit'});await pg.waitForFunction(()=>window.__g&&window.__g.S&&document.getElementById('gcn')&&window.__g.S.state==='run',null,{timeout:100000});await pg.waitForTimeout(6000);
await pg.evaluate(()=>{window.__paused=true;const $=(i)=>document.getElementById(i),m=$('gsm'),c=$('gcn');$('gsv').textContent='12610';m.textContent='x8 · combo 128';c.innerHTML='<i></i>66<s>/66</s>';m.classList.remove('up');void m.offsetWidth;m.classList.add('up');const A=m.getAnimations()[0];A.pause();A.currentTime=180;const s=$('say');s.classList.add('on');if(!s.firstElementChild)s.innerHTML='<div><b>Clean landing</b><u>+290</u></div>';s.style.opacity=1;});
await pg.screenshot({path:`/tmp/cs/hud_${w}.png`,clip:{x:0,y:0,width:w,height:210},timeout:60000});await pg.close();}
await b.close()})().catch(e=>{console.log('ERR',e.message.slice(0,300));process.exit(1)});
