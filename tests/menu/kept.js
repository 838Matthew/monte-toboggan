// node menu/kept.js [base]: are the lighter versions of people and cars made once and then kept, between rides and between visits, and are they the same ones?
const {chromium}=require('playwright'),fs=require('fs');const B=process.argv[2]||'http://localhost:8790/descida/';
(async()=>{const dir=fs.mkdtempSync('/tmp/kept_');const c=await chromium.launchPersistentContext(dir,{args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'],viewport:{width:220,height:398},deviceScaleFactor:1,isMobile:true,hasTouch:true});
await c.addInitScript(()=>{if(parent===self){window.__n={keep:0,hit:0,miss:0};let S;Object.defineProperty(window,'SHELL',{configurable:true,get:()=>S,set(v){S=v;const k=v.keep,g=v.kept;v.keep=(a,b)=>{__n.keep++;k(a,b)};v.kept=(a)=>{const r=g(a);__n[r?'hit':'miss']++;return r}}})}});
const p=await c.newPage();const err=[];p.on('pageerror',e=>err.push(e.message.slice(0,200)));
const ready=async()=>{for(let i=0;i<900;i++){if(await p.evaluate(()=>{const w=SHELL.win;return !!(w&&w.__far&&w.__T&&w.__T.length>2&&w.document&&!w.document.getElementById('load'))}).catch(()=>false))return;await new Promise(r=>setTimeout(r,100))}throw 'not ready'};
const look=()=>p.evaluate(()=>{const w=SHELL.win,seen=new Set(),o=[];for(const e of w.__far.L){if(!e.lod||seen.has(e.lod))continue;seen.add(e.lod);const f=(g)=>{let a=0;const X=g.index?g.index.array:[],U=g.attributes.uv?g.attributes.uv.array:[];for(let i=0;i<X.length;i+=7)a=(a*31+X[i])|0;for(let i=0;i<U.length;i+=5)a=(a*31+Math.round(U[i]*1000))|0;return X.length+':'+U.length+':'+a};o.push(e.lod.slice(1).map(f).join(' '))}return {n:{...__n},s:o.sort()}});
const zero=()=>p.evaluate(()=>{__n.keep=__n.hit=__n.miss=0});
const go=async(t)=>{const a=Date.now();await ready();const r=await look();console.log(t,'ready in',((Date.now()-a)/1000).toFixed(1),'s, made',r.n.keep,'found',r.n.hit,'not found',r.n.miss,'things',r.s.length);return r};
await p.goto(B,{waitUntil:'domcontentloaded'});const A=await go('first visit');await zero();
await p.evaluate(()=>SHELL.again());await new Promise(r=>setTimeout(r,1500));const D=await go('second ride');await new Promise(r=>setTimeout(r,14000));
await p.reload({waitUntil:'domcontentloaded'});const E=await go('second visit');
const same=(x,y)=>{const m=x.s.filter(k=>y.s.includes(k)).length;return m+' of '+x.s.length};console.log('same things as the first time:',same(D,A),'|',same(E,A));console.log('errors',JSON.stringify(err));await c.close();fs.rmSync(dir,{recursive:true,force:true})})().catch(e=>{console.log('FAILED',e);process.exit(1)});
