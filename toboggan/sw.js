// v44: page itself is network-first so new versions always arrive
importScripts('offline.js');const V=self.MT_V;
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith(caches.open(V).then(c=>fetch(r,{cache:'no-store'}).then(n=>{if(n&&n.status===200)c.put(r,n.clone());return n}).catch(()=>c.match(r,{ignoreSearch:true}).then(x=>x||c.match('./')))));return;}
e.respondWith((async()=>{const c=await caches.open(V);let x=await c.match(r,{ignoreSearch:true});if(x)return x;for(let i=0;i<3;i++){try{const n=await fetch(r);if(n&&n.status===200)c.put(r,n.clone());return n}catch(_){await new Promise(z=>setTimeout(z,500))}}x=await caches.match(r,{ignoreSearch:true});return x||Response.error()})())});
