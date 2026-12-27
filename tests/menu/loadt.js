// node loadt.js "name url" ...: how long a ride takes to be ready, with the milestones the page keeps and the long tasks
const {chromium}=require('playwright');
(async()=>{for(const x of process.argv.slice(2)){const [n,u]=x.split(' ');const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const c=await b.newContext({viewport:{width:440,height:798},deviceScaleFactor:1,isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 26_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1'});const p=await c.newPage();
await p.addInitScript(()=>{window.__LT=[];new PerformanceObserver(l=>{for(const e of l.getEntries())window.__LT.push([Math.round(e.startTime),Math.round(e.duration)])}).observe({type:'longtask',buffered:true})});
const t=Date.now();await p.goto(u,{waitUntil:'domcontentloaded',timeout:0});let k=0;while(k++<1500&&!(await p.evaluate('!document.getElementById("load")').catch(()=>false)))await new Promise(r=>setTimeout(r,100));
const T=Date.now()-t;const r=await p.evaluate(()=>({T:window.__T,lt:window.__LT.filter(a=>a[1]>400).slice(0,40)}));
console.log(n,'ready',(T/1000).toFixed(1),'s  milestones',JSON.stringify(r.T||'').slice(0,900));console.log('  long',JSON.stringify(r.lt).slice(0,500));await b.close()}})();
