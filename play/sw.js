// v44: page itself is network-first so new versions always arrive
importScripts('offline.js');const V=self.MT_V;
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith(caches.open(V).then(c=>fetch(r,{cache:'no-store'}).then(n=>{if(n&&n.status===200)c.put(r,n.clone());return n}).catch(()=>c.match(r,{ignoreSearch:true}).then(x=>x||c.match('./')))));return;}
e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(x=>x||fetch(r).then(n=>{if(n&&n.status===200)c.put(r,n.clone());return n}).catch(()=>new Response('',{status:404})))))});
