/* Keeps the game on the phone, one whole version at a time.
   A version is only used once every file of it has been saved and checked (ui/keep.js puts '__done' in its cache). The version a page starts with is the version all its files come from,
   so a new release can never be mixed with an old one, and with no signal the game opens from the last whole version. */
const PRE = 'mo-', PTR = PRE + 'now', HOME = new URL('./', self.location).href;
let cur;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
const num = (k) => +(/-v(\d+)/.exec(k) || [0, -1])[1];
const whole = async () => { const ks = (await caches.keys()).filter((k) => k.startsWith(PRE + 'v')).sort((a, b) => num(b) - num(a)); for (const k of ks) if (await caches.match(HOME + '__done', { cacheName: k })) return k; return ''; };
const setNow = async (v) => { cur = v; try { await (await caches.open(PTR)).put(HOME + '__now', new Response(v)); } catch (_) {} };
const now = async () => { if (cur === undefined) { const r = await caches.match(HOME + '__now', { cacheName: PTR }).catch(() => null); cur = r ? await r.text() : ''; } return cur; };
const sorry = () => new Response('<!DOCTYPE html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Toboggan</title><body style="margin:0;height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0d1524;color:#f7ecd2;font:600 17px/1.5 system-ui;text-align:center"><p style="font:700 26px Georgia,serif;margin:0 24px 10px">No signal yet</p><p style="margin:0 32px 26px;max-width:320px">The game has not finished saving to this phone. Connect once and it carries on from where it stopped.</p><button onclick="location.reload()" style="font:800 16px system-ui;padding:14px 30px;border:0;border-radius:14px;background:#c4552d;color:#fff6e2">Try again</button>', { headers: { 'Content-Type': 'text/html' } });
async function page(r) {
  const v = await whole(); if (v) { const x = await caches.match(HOME, { cacheName: v }); if (x) { await setNow(v); return x; } }
  try { const n = await fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }); if (n.ok) await setNow(''); return n; } catch (_) { return sorry(); }
}
/* a phone asks for music a slice at a time and refuses to play a file that is handed over whole */
async function slice(x, r) { const g = /bytes=(\d*)-(\d*)/.exec(r.headers.get('range') || ''); if (!g) return x; const b = await x.blob(), n = b.size, a = g[1] === '' ? Math.max(0, n - +g[2]) : +g[1], z = g[1] === '' || g[2] === '' ? n - 1 : Math.min(n - 1, +g[2]); if (a > z) return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + n } }); return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': x.headers.get('Content-Type') || 'application/octet-stream', 'Content-Length': String(z - a + 1), 'Content-Range': 'bytes ' + a + '-' + z + '/' + n, 'Accept-Ranges': 'bytes' } }); }
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || !u.href.startsWith(HOME) || u.searchParams.has('h') || u.searchParams.has('new')) return;
  if (r.mode === 'navigate' && !/\/ride\.html$/.test(u.pathname)) { e.respondWith(page(r)); return; } /* ride.html is the page inside the page: it comes from the same version as the one round it, like any other file */
  e.respondWith((async () => { const v = await now(); if (v) { const x = await caches.match(r, { cacheName: v, ignoreSearch: true, ignoreVary: true }); if (x) return slice(x, r); }
    let err; for (let i = 0; i < 3; i++) { try { return await fetch(r); } catch (x) { err = x; await new Promise((z) => setTimeout(z, 500 * (i + 1))); } } throw err; })());
});
