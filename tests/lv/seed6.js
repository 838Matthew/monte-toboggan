const {buildPath}=require('/tmp/w63/descida/path.js');const src=require('fs').readFileSync('/tmp/seed5.js','utf8');const L=5000,GQ=L/6,A=(k,a)=>Math.round(k*GQ+a);
const S=[[150,250],[480,590],A(1,120),A(1,500),A(2,80),A(2,470),A(3,250),A(3,640),A(4,440),A(4,690),A(5,320)].map(v=>Array.isArray(v)?v:[v,v+105]);
const HALL=[[A(4,191),A(4,251)],[A(4,567),A(4,621)]],BR=[385,A(1,422),A(2,343)];const F=[...HALL.map(([a,b])=>[a-45,b+12]),...BR.map(q=>[q-30,q+12]),...[1,2,3,4,5].map(k=>[A(k,-22),A(k,14)])].sort((a,b)=>a[0]-b[0]);const out=[];
const lo=+process.argv[2],hi=+process.argv[3];
for(let sd=lo;sd<hi;sd++){const P=buildPath(sd,L,80,{mag:[.5,2.2],gap:[25,70],steep:S,straightAfter:L-240,flat:F});const n=P.N-1;
 const ex=P.px[n],ez=P.pz[n],l=Math.hypot(ex,ez),dir=(ex*P.tx[n]+ez*P.tz[n])/l,vis=(ex*P.tx[20]+ez*P.tz[20])/l;if(dir<.75||vis<.75||l<2300)continue;
 let al=-1e9;for(let i=0;i<n-300;i++)al=Math.max(al,(P.px[i]-P.px[n])*P.tx[n]+(P.pz[i]-P.pz[n])*P.tz[n]);if(al>-240)continue;
 let m=1e9,st=0;for(let i=0;i<P.N&&m>105;i+=10)for(let j=i+260;j<P.N;j+=10){const d=Math.hypot(P.px[i]-P.px[j],P.pz[i]-P.pz[j]);if(d<m)m=d;if(d<420){const g=(P.py[i]-P.py[j])/d;if(g>st)st=g}}if(m<=105)continue;
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<P.N;i++){x0=Math.min(x0,P.px[i]);x1=Math.max(x1,P.px[i]);z0=Math.min(z0,P.pz[i]);z1=Math.max(z1,P.pz[i])}
 out.push([st.toFixed(3),sd,((x1-x0+840)*(z1-z0+840)/1e6).toFixed(2),m|0,al|0,dir.toFixed(2),vis.toFixed(2),(x1-x0)|0,(z1-z0)|0,(-P.py[n])|0,P.turns.length])}
out.sort((a,b)=>a[0]-b[0]);for(const o of out.slice(0,7))console.log(o.join(' '));const c=out.find(o=>o[1]==4272);if(c)console.log('now',c.join(' '));
