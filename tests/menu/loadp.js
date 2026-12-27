// node loadp.js url OUT: CPU profile of the loading of a ride, time per named function (self and with everything it calls)
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const c=await b.newContext({viewport:{width:440,height:798},isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 26_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1'});const p=await c.newPage();
const s=await c.newCDPSession(p);await s.send('Profiler.enable');await s.send('Profiler.setSamplingInterval',{interval:1000});await s.send('Profiler.start');
await p.goto(process.argv[2],{waitUntil:'domcontentloaded',timeout:0});let k=0;while(k++<900&&!(await p.evaluate('!!(window.__T&&window.__T.length>1)').catch(()=>false)))await new Promise(r=>setTimeout(r,100));
const {profile:P}=await s.send('Profiler.stop');const N=new Map(P.nodes.map(n=>[n.id,n])),self=new Map();P.samples.forEach((id,i)=>self.set(id,(self.get(id)||0)+P.timeDeltas[i]/1000));
const tot={},sf={};const go=(n,st)=>{const nm=n.callFrame.functionName+'@'+n.callFrame.url.split('/').pop().split('?')[0]+':'+n.callFrame.columnNumber;let t=self.get(n.id)||0;sf[nm]=(sf[nm]||0)+t;const nw=!st.has(nm);const s2=nw?new Set([...st,nm]):st;for(const c of n.children||[])t+=go(N.get(c),s2);if(nw)tot[nm]=(tot[nm]||0)+t;return t};go(P.nodes[0],new Set());
const top=(o,n)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n).map(e=>Math.round(e[1])+' '+e[0]).join('\n');console.log('SELF\n'+top(sf,16)+'\nTOTAL\n'+top(tot,45));await b.close()})();
