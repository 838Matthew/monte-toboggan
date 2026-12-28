/* (c) 2026 Monte Toboggan Run. All rights reserved. */
self.addEventListener('install',E=>self.skipWaiting());self.addEventListener('activate',V=>V.waitUntil(caches.keys().then(X=>Promise.all(X.filter(Z=>/^mt-/.test(Z)).map(aa=>caches.delete(aa)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll()).then(ca=>ca.forEach(da=>da.navigate(da.url)))));
