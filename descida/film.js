/* film.js: your last wipeout again, as a short film you can send to a friend.

   What is kept while you ride is movement, not pictures: thirty times a second, where everything stood that has moved since the last time. The last two seconds of it are always in hand, and after a wipeout it
   goes on until everybody is sitting up. The film is then really filmed: the street is drawn again from places where a camera crew would have stood, with the blow in slow motion, and ends with the two of you
   sitting in the road seeing stars. While it plays, it is written to a video file with its sound, in the shape a phone screen has.

   Three shots: from the front, down the road, as it comes at you and hits; from behind, as everybody comes down; and close up. */
window.FILM = (() => {
  const T = window.THREE, K = 11, FPS = 30, KEEP = 1.75, MAX = 330, FW = 864, FH = 1536;
  let H = null, S = null;
  const cl = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (a, b, v) => { const t = cl((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mix = (a, b, k) => a + (b - a) * k;

  /* ---------- keeping the movement ---------- */
  const N = { o: [], par: [], bpar: [], root: [] }; /* everything in the street that can move; whose child it is now, and was at the start of what is kept */
  let last = new Float32Array(0), base = new Float32Array(0), cur = null, hot = [], roots = new Map();
  let on = false, blob = null, bad = false, F = [], pool = [], tau = 0, wall = 0, was = '', full = false, all = 0, ph = 0, kids = 0, scan = 0, skip = null, hit = null, snd = [];
  const read = (o, A, j) => { const p = o.position, q = o.quaternion, s = o.scale; A[j] = p.x; A[j + 1] = p.y; A[j + 2] = p.z; A[j + 3] = q.x; A[j + 4] = q.y; A[j + 5] = q.z; A[j + 6] = q.w; A[j + 7] = s.x; A[j + 8] = s.y; A[j + 9] = s.z; A[j + 10] = o.visible ? 1 : 0; };
  const write = (o, A, j) => { o.position.set(A[j], A[j + 1], A[j + 2]); o.quaternion.set(A[j + 3], A[j + 4], A[j + 5], A[j + 6]); o.scale.set(A[j + 7], A[j + 8], A[j + 9]); o.visible = A[j + 10] > 0.5; };
  const room = (n) => { if (n * K <= last.length) return; const c = Math.ceil(n * 1.3 + 400) * K, a = new Float32Array(c), b = new Float32Array(c); a.set(last); b.set(base); last = a; base = b; };
  function walk(fresh) { /* looks for things that were not there before; fresh = they came while the film was running */
    const st = [[H.scene, null]], o0 = N.o.length; kids = H.scene.children.length;
    while (st.length) { const [o, rt] = st.pop(); if (skip.has(o)) continue; let r = rt;
      if (o !== H.scene) { if (r === null) { r = roots.get(o); if (r === undefined) { r = roots.size; roots.set(o, r); hot[r] = 0; } }
        if (N.o[o.__f] !== o) { const i = N.o.length; room(i + 1); o.__f = i; N.o.push(o); N.par.push(o.parent); N.root.push(r); read(o, last, i * K); read(o, base, i * K); const born = fresh && (o.parent === H.scene || o.parent.__f < o0); N.bpar.push(born ? null : o.parent); if (born && F.length) { F[F.length - 1].ev.push(i, o.parent); hot[r] = 60; } } }
      const c = o.children; for (let k = 0; k < c.length; k++) st.push([c[k], r]); } }
  function clear() { for (const f of F) pool.push(f); F = []; tau = wall = 0; full = false; all = 0; hit = null; snd.length = 0; N.o.length = N.par.length = N.bpar.length = N.root.length = 0; roots.clear(); hot.length = 0; }
  const frame = () => { const f = pool.pop() || { d: new Float32Array(3600), fx: new Float32Array(200), a: H.bufs.map((b) => new Float32Array(b.length)), ev: [], m: new Float32Array(8) }; f.n = f.nx = 0; f.ev.length = 0; return f; };
  function drop() { /* the oldest moment falls off the end: what it said becomes the starting point */ const f = F.shift(), d = f.d; for (let k = 0; k < f.n; k += K + 1) { const j = d[k] * K; for (let i = 0; i < K; i++) base[j + i] = d[k + 1 + i]; } for (let k = 0; k < f.ev.length; k += 2) N.bpar[f.ev[k]] = f.ev[k + 1]; pool.push(f); }
  function take() { const f = frame(), L = last, n = N.o.length; let d = f.d, m = 0; ph = (ph + 1) % 6;
    for (let i = 0, j = 0; i < n; i++, j += K) { const r = N.root[i]; if (!all && !hot[r] && i % 6 !== ph) continue; const o = N.o[i], p = o.position, q = o.quaternion, s = o.scale; let mv = false;
      if (o.parent !== N.par[i]) { f.ev.push(i, o.parent); N.par[i] = o.parent; mv = true; }
      if (!mv && Math.abs(q.x - L[j + 3]) < 3e-4 && Math.abs(q.y - L[j + 4]) < 3e-4 && Math.abs(q.z - L[j + 5]) < 3e-4 && Math.abs(q.w - L[j + 6]) < 3e-4 && Math.abs(p.x - L[j]) < 4e-4 && Math.abs(p.y - L[j + 1]) < 4e-4 && Math.abs(p.z - L[j + 2]) < 4e-4 && Math.abs(s.x - L[j + 7]) < 1e-3 && Math.abs(s.y - L[j + 8]) < 1e-3 && (o.visible ? 1 : 0) === L[j + 10]) continue;
      read(o, L, j); hot[r] = 45; if (m + K + 1 > d.length) { const e = new Float32Array(d.length * 1.6 | 0); e.set(d); d = f.d = e; } d[m] = i; for (let k = 0; k < K; k++) d[m + 1 + k] = L[j + k]; m += K + 1; }
    f.n = m; for (let r = 0; r < hot.length; r++) if (hot[r]) hot[r]--; if (all) all--;
    let x = 0; H.sprites.forEach((q, i) => { const mt = q.sp.material; if (!q.sp.visible || !mt.map) return; if (x + 10 > f.fx.length) { const e = new Float32Array(f.fx.length * 2); e.set(f.fx); f.fx = e; } const v = f.fx, u = q.uv; v[x] = i; v[x + 1] = mt.opacity; v[x + 2] = mt.rotation; v[x + 3] = u ? u.x : 0; v[x + 4] = u ? u.y : 0; v[x + 5] = u ? u.z : 0; v[x + 6] = u ? u.w : 0; v[x + 7] = mt.color.getHex(); v[x + 8] = map(mt); v[x + 9] = q.sp.renderOrder; x += 10; }); f.nx = x;
    H.bufs.forEach((b, i) => f.a[i].set(b)); f.t = tau; const M = f.m; M[0] = S.s; M[1] = S.x; M[2] = S.v; M[3] = S.jy || S.ch || 0; M[4] = S.state === 'run' ? 0 : 1; M[5] = S.scrape || S.brake ? 1 : 0; const Q = H.faces(); M[6] = Q[0] ? Q[0].e * 2 + Q[0].k : 0; M[7] = Q[1] ? Q[1].e * 2 + Q[1].k : 0; F.push(f); }
  /* the faces they pulled at that moment, a and b being the kept moments before and after it */
  const faces = (a, b, k) => H.faces().forEach((q, i) => { if (!q) return; const u = a.m[6 + i], v = b.m[6 + i], e = u >> 1, g = v >> 1; if (e === g) q.set(e, mix(u - e * 2, v - g * 2, k)); else if (k < 0.5) q.set(e, (u - e * 2) * (1 - k * 2)); else q.set(g, (v - g * 2) * (k * 2 - 1)); });
  const maps = [], map = (m) => { let i = maps.findIndex((q) => q.map === m.map && q.b === m.blending && q.dt === m.depthTest); if (i < 0) i = maps.push({ map: m.map, b: m.blending, dt: m.depthTest }) - 1; return i; };
  /* called once a picture, after everything has moved */
  function rec(dt) { if (!H || on) return; const st = S.state, go = !S.home && !S.fin && (st === 'run' || st === 'crash' || st === 'crashed'); if (!go) { if (F.length) clear(); was = st; return; }
    if (st === 'run' && F.length && (was !== 'run' || Math.abs(S.s - F[F.length - 1].m[0]) > 25)) clear(); /* a new start, or the next lap */
    if (st === 'crash' && was === 'run' && F.length) { hit = { t: tau, s: S.s, x: S.x, v: S.v }; all = 8; blob = null; } was = st; if (full) return;
    tau += dt * (H.slow() ? 0.45 : 1); wall += dt; if (!N.o.length) { if (!H.sprites) H.sprites = H.puffs(); skip = new Set(H.skip()); walk(false); } if (wall < 1 / FPS - 0.004 && F.length) return; wall = Math.min(wall - 1 / FPS, 0.01); if (wall < 0) wall = 0;
    if (H.scene.children.length !== kids || ++scan > 40) { scan = 0; walk(true); }
    take(); if (!hit) while (F.length > 3 && F[1].t < tau - KEEP) drop(); else if (F.length >= MAX) full = true;
    if (snd.length > 400) snd.splice(0, 200); }
  /* and every sound, so the film can play them again */
  const heard = (k, a) => { if (!on && H && F.length && (S.state === 'run' || S.state === 'crash')) snd.push([tau, k, a]); };

  /* ---------- playing it back ---------- */
  let ci = 0, open = -1, live = null, phase = '';
  const place = (i, p) => { const o = N.o[i]; if (o.parent === p) return; if (p) p.add(o); else if (o.parent) o.parent.remove(o); };
  const sprites = (f) => { const seen = new Set(); for (let x = 0; x < f.nx; x += 10) { const v = f.fx, q = H.sprites[v[x]], m = q.sp.material, g = maps[v[x + 8]]; seen.add(q); m.opacity = v[x + 1]; m.rotation = v[x + 2]; if (q.uv) q.uv.set(v[x + 3], v[x + 4], v[x + 5], v[x + 6]); m.color.setHex(v[x + 7]); m.map = g.map; m.blending = g.b; m.depthTest = g.dt; q.sp.renderOrder = v[x + 9]; q.sp.visible = true; } for (const q of H.sprites) if (!seen.has(q)) q.sp.visible = false; };
  const bufs = (A) => { H.bufs.forEach((b, i) => b.set(A[i])); H.flush(); };
  function fix(f) { /* the whole moment exactly as it was */ const d = f.d; for (let k = 0; k < f.ev.length; k += 2) place(f.ev[k], f.ev[k + 1]); for (let k = 0; k < f.n; k += K + 1) { const i = d[k], j = i * K; for (let q = 0; q < K; q++) cur[j + q] = d[k + 1 + q]; write(N.o[i], cur, j); } sprites(f); }
  function rewind() { for (let i = 0; i < N.o.length; i++) if (N.o[i].parent !== N.bpar[i]) place(i, N.bpar[i]); cur = base.slice(); for (let i = 0; i < N.o.length; i++) write(N.o[i], cur, i * K); ci = 0; open = -1; fix(F[0]); }
  /* the street as it was at time t, between two kept moments too: that is what makes the slow motion smooth */
  function seek(t) { while (ci + 1 < F.length && F[ci + 1].t <= t) { fix(F[++ci]); open = -1; } const a = F[ci], b = F[Math.min(ci + 1, F.length - 1)]; if (a === b) { bufs(a.a); faces(a, a, 0); return 1; }
    if (open !== ci) { open = ci; let up = false; for (let k = 0; k < b.ev.length; k += 2) { const o = N.o[b.ev[k]], p = b.ev[k + 1]; if (p && o.parent && o.parent !== p) { if (!up) { H.scene.updateMatrixWorld(); up = true; } p.attach(o); read(o, cur, b.ev[k] * K); cur[b.ev[k] * K + 10] = o.visible ? 1 : 0; } } }
    const k = cl((t - a.t) / Math.max(1e-5, b.t - a.t), 0, 1), d = b.d;
    for (let e = 0; e < b.n; e += K + 1) { const i = d[e], o = N.o[i]; if (!o.parent) continue; const j = i * K, C = cur, g = e + 1; let far = Math.abs(d[g] - C[j]) + Math.abs(d[g + 2] - C[j + 2]) > 3; if (far) continue; /* something put away and set down elsewhere: it does not fly across the street */
      o.position.set(mix(C[j], d[g], k), mix(C[j + 1], d[g + 1], k), mix(C[j + 2], d[g + 2], k)); o.scale.set(mix(C[j + 7], d[g + 7], k), mix(C[j + 8], d[g + 8], k), mix(C[j + 9], d[g + 9], k));
      const s = C[j + 3] * d[g + 3] + C[j + 4] * d[g + 4] + C[j + 5] * d[g + 5] + C[j + 6] * d[g + 6] < 0 ? -1 : 1; let x = mix(C[j + 3] * s, d[g + 3], k), y = mix(C[j + 4] * s, d[g + 4], k), z = mix(C[j + 5] * s, d[g + 5], k), w = mix(C[j + 6] * s, d[g + 6], k); const l = 1 / (Math.hypot(x, y, z, w) || 1); o.quaternion.set(x * l, y * l, z * l, w * l); }
    if (a.a[0]) H.bufs.forEach((q, n) => { const A = a.a[n], B = b.a[n]; for (let i = 0; i < q.length; i++) q[i] = Math.abs(B[i] - A[i]) > 4 ? A[i] : mix(A[i], B[i], k); }); H.flush(); faces(a, b, k); return 0; }
  const snap = () => { const n = N.o.length, A = new Float32Array(n * K); for (let i = 0; i < n; i++) read(N.o[i], A, i * K); return { A, par: N.o.map((o) => o.parent), sp: H.sprites.map((q) => { const m = q.sp.material; return [q.sp.visible, m.opacity, m.rotation, q.uv && q.uv.clone(), m.color.getHex(), m.map, m.blending, m.depthTest, q.sp.renderOrder]; }), a: H.bufs.map((b) => b.slice()), S: Object.assign({}, S) }; };
  const back = (L) => { for (let i = 0; i < N.o.length; i++) { place(i, L.par[i]); write(N.o[i], L.A, i * K); } H.sprites.forEach((q, i) => { const m = q.sp.material, v = L.sp[i]; q.sp.visible = v[0]; m.opacity = v[1]; m.rotation = v[2]; if (v[3]) q.uv.copy(v[3]); m.color.setHex(v[4]); m.map = v[5]; m.blending = v[6]; m.depthTest = v[7]; q.sp.renderOrder = v[8]; }); bufs(L.a); Object.assign(S, L.S); };

  /* ---------- the script ---------- */
  const V = () => new T.Vector3(), v1 = V(), v2 = V();
  /* where a point is on the street: metres down it, metres to the side, height above it */
  const street = (p, s0) => { let s = s0, q; for (let i = 0; i < 5; i++) { q = H.at(cl(s, 0, H.end), {}); s += (p.x - q.x) * q.tx + (p.z - q.z) * q.tz; } q = H.at(cl(s, 0, H.end), {}); return { s, x: (p.x - q.x) * q.tz - (p.z - q.z) * q.tx, h: p.y - q.y }; };
  const world = (s, x, h, o) => { const q = H.at(cl(s, 0, H.end), {}); return (o || V()).set(q.x + q.tz * x, q.y + h, q.z - q.tx * x); };
  let D = null; /* this film: when things happen, where the camera stands */
  /* runs through it once without drawing, to know beforehand who flies where */
  function plan() { rewind(); const P = []; for (let i = 0; i < F.length; i++) { if (i) fix(F[++ci]); const f = F[i], h = H.heads().map((b) => { b.updateWorldMatrix(true, false); return street(v1.setFromMatrixPosition(b.matrixWorld), f.m[0] + 1); }); P.push({ t: f.t, s: f.m[0], x: f.m[1], b: f.m[3], h, men: H.men().map((o) => { o.updateWorldMatrix(true, false); v1.setFromMatrixPosition(o.matrixWorld); v1.y += 0.9; return street(v1, f.m[0] + 1); }) }); }
    const t0 = hit.t, s0 = hit.s, sp = (p) => Math.max(...p.h.map((q) => q.h)); let i0 = P.findIndex((p) => p.t >= t0); if (i0 < 0) i0 = 0; let top = 0, land = -1, sit = -1;
    for (let i = i0; i < P.length; i++) { const p = P[i], h = sp(p); if (h > top) top = h; else if (land < 0 && p.t > t0 + 0.35 && h < 0.95) land = p.t; }
    if (land < 0) land = Math.min(t0 + 1.2, P[P.length - 1].t);
    for (let i = P.length - 2; i > i0; i--) { const p = P[i], q = P[Math.max(0, i - 6)], dt = Math.max(0.05, p.t - q.t); if (p.t < land + 0.2 || p.h.some((a, k) => Math.hypot(a.s - q.h[k].s, a.x - q.h[k].x, a.h - q.h[k].h) / dt > 0.55)) { sit = P[i + 1].t; break; } }
    const end = P[P.length - 1]; if (sit < 0) sit = end.t; const far = Math.max(...P.slice(i0).map((p) => Math.max(...p.h.map((q) => q.s)))) - s0;
    D = { P, t0, s0, x0: hit.x, land, sit, end: end.t, far: Math.max(0.5, far), a: Math.max(P[0].t, t0 - 1.45), top }; D.sit = Math.max(land + 0.1, Math.min(sit - 0.2, end.t - 0.05)); D.best = false;
    { let b = 0; try { b = +localStorage.getItem('mtFly') || 0; if (D.far * 10 > b + 0.5) { localStorage.setItem('mtFly', Math.round(D.far * 10)); D.best = b > 0; } else D.best = !!hit.best; if (D.best) hit.best = 1; } catch (_) {} }
    front(); behind(); rewind(); }
  const at = (t) => { const P = D.P; let i = 0; while (i + 2 < P.length && P[i + 1].t < t) i++; const a = P[i], b = P[i + 1] || a, k = cl((t - a.t) / Math.max(1e-5, b.t - a.t), 0, 1), m = (p, q) => ({ s: mix(p.s, q.s, k), x: mix(p.x, q.x, k), h: mix(p.h, q.h, k) }); return { s: mix(a.s, b.s, k), x: mix(a.x, b.x, k), b: mix(a.b, b.b, k), h: a.h.map((q, i) => m(q, b.h[i])), men: a.men.map((q, i) => m(q, b.men[i])) }; };
  /* is a parked car, a ramp or somebody standing in the way at this place? how much */
  const blocked = (s, x, h, r) => { let v = 0; for (const c of H.cars) if (!c.dead && Math.abs(c.s - s) < c.half + r && x * c.side > H.W - c.w - 0.35 - r * 0.4 && h < 1.7) v += 1; for (const q of H.ramps) if (!q.off && s > q.s - 0.4 && s < q.s + q.len + 0.6 && Math.abs(x - q.cx) < q.hw + 0.4 && h < (q.big ? 2.8 : 1.6)) v += 1; for (const m of H.movers) if (m.g && m.g.visible && Math.abs(m.s - s) < 1 + r && Math.abs(m.x - x) < 0.8) v += 0.7; for (const q of H.standers) if (q.s !== undefined && Math.abs(q.s - s) < 0.9 && Math.abs(q.x - x) < 0.6 && h < 1.9) v += 0.7; return v; };
  /* how well both riders are seen from there at that moment: what stands between them and the lens, the basket above all, and nobody so close that he fills the picture */
  const hidden = (c, p) => { let v = 0; const S0 = [{ s: p.s - 0.2, x: p.x, h: p.b + 0.75, r: 0.85 }, ...p.men.map((m) => ({ s: m.s, x: m.x, h: m.h, r: 0.55 }))];
    for (const q of p.h) { const ds = q.s - c.s, dx = q.x - c.x, dh = q.h - c.h, l = Math.hypot(ds, dx, dh); if (l < 2) v += (2 - l) * 1.5; for (const o of S0) { const k = ((o.s - c.s) * ds + (o.x - c.x) * dx + (o.h - c.h) * dh) / (l * l); if (k < 0.05 || k > 0.96) continue; const e = Math.hypot(c.s + ds * k - o.s, c.x + dx * k - o.x, c.h + dh * k - o.h); if (e < o.r) v += 1 - (e / o.r) * 0.6; } }
    for (const m of p.men) { const l = Math.hypot(m.s - c.s, m.x - c.x, m.h - c.h); if (l < 2.2) v += (2.2 - l) * 1.2; } return v; };
  /* the best place in front: sees the toboggan all the way down, is not in the way of anybody, and sees both of them leave the basket */
  function front() { let best = null; for (const d of [5.2, 6.2, 7.2, 8.2, 9.6]) for (const x of [1.95, -1.95, 1.5, -1.5, 0.9, -0.9, 0.2]) for (const up of [0.3, 1.1]) { const s = D.s0 + d; if (s > H.end - 4) continue; let v = blocked(s, x, 1.4, 0.7) * 4 + Math.abs(d - 7.2) * 0.12 + (Math.abs(x) < 0.5 ? 0.4 : 0) + (x * D.x0 > 0 ? 0.2 : 0) + up * 0.15;
      for (const t of [-1.2, -0.7, -0.3, 0]) { const p = at(D.t0 + t); for (let k = 1; k < 7; k++) { const e = k / 7; v += blocked(mix(s, p.s, e), mix(x, p.x, e), mix(1.4, 0.9, e), 0.1) * (e > 0.75 ? 0.15 : 0.6); } }
      for (const t of [0.1, 0.18, 0.26, 0.34, 0.42]) { const p = at(D.t0 + t); v += hidden({ s, x, h: Math.max(1.35, Math.max(...p.h.map((q) => q.h)) + up) }, p) * 0.75; } if (!best || v < best.v) best = { v, s, x, up }; } D.f = best || { s: D.s0 + 8, x: 0, up: 0.3 }; }
  /* the second shot, from above the road behind them: on which side and how far back */
  function behind() { let best = null; for (const sd of [1, -1]) for (const bk of [3.6, 4.6, 5.8]) for (const x of [0.5, 1.35, 1.9]) { let v = Math.abs(bk - 4.2) * 0.15; for (let t = D.t0 + 0.5; t < D.land + 0.75; t += 0.12) { const p = at(t), g = group(p), c = rear(p, g, sd, bk, x); v += (hidden(c, p) + blocked(c.s, c.x, c.h, 0.5) * 1.5) * 0.4; } if (!best || v < best.v) best = { v, sd, bk, x }; } D.r = best; }
  const rear = (p, g, sd, bk, x) => safe({ s: Math.min(p.h[0].s, p.h[1].s) - bk, x: g.x * 0.4 + sd * x, h: Math.max(1.5, Math.max(p.h[0].h, p.h[1].h) + 0.3) });
  const safe = (c) => { let lim = H.W - 0.6; for (const k of H.cars) if (!k.dead && Math.abs(k.s - c.s) < k.half + 0.8 && c.h < 1.9) { const e = H.W - k.w - 0.55; if (c.x * k.side > e) c.x = k.side * Math.max(0, e); } c.x = cl(c.x, -lim, lim); for (const r of H.ramps) if (!r.off && c.s > r.s - 0.8 && c.s < r.s + r.len + 0.8 && Math.abs(c.x - r.cx) < r.hw + 0.5) c.h = Math.max(c.h, r.big ? 3 : 1.9); for (const L of H.low) { const q = Math.abs(c.s - L[0]); if (q < 6) c.h = Math.min(c.h, Math.max(1.2, L[1] + (q > 3 ? (q - 3) : 0))); } return c; };

  /* ---------- the camera ---------- */
  const C = { s: 0, x: 0, h: 0, ls: 0, lx: 0, lh: 0, hf: 2, shot: '' }; let sd = 1;
  const ez = (k, to, w, dt) => { C[k] += (to - C[k]) * (1 - Math.exp(-w * dt)); };
  /* what has to be in the picture: middle, and half its height in metres */
  const group = (p, basket, m) => { m = m === undefined ? 0.75 : m; const L = p.h.slice(); if (basket) L.push({ s: p.s, x: p.x, h: 0.6 }); let a = 1e9, b = -1e9, l = 1e9, r = -1e9, s = 0; for (const q of L) { a = Math.min(a, q.h); b = Math.max(b, q.h); l = Math.min(l, q.x); r = Math.max(r, q.x); s += q.s / L.length; } return { s, x: (l + r) / 2, h: (a + b) / 2, hf: Math.max((r - l) / 2 + m, ((b - a) / 2 + 0.85) * 0.5625) / 0.5625 }; };
  function shoot(t, dt, ft) { /* t = moment in the ride, dt = seconds of film */
    const cut = C.shot !== phase; C.shot = phase; const p = at(t), top = Math.max(...p.h.map((q) => q.h)), w = cut ? 1e6 : 1;
    if (phase === 'a') { const near = sm(-0.35, 0.05, t - D.t0), g = group(p, t < D.t0 + 0.25), away = D.f.s - g.s; ez('s', D.f.s + Math.max(0, 5.2 - away) * near, 3 * w, dt); ez('x', D.f.x, 3 * w, dt); ez('h', Math.max(1.32, near > 0 ? top + mix(0.3, D.f.up, near) : 0), 4 * w, dt); ez('ls', g.s, 9 * w, dt); ez('lx', g.x, 9 * w, dt); ez('lh', Math.max(0.75, g.h) + 0.15 * (1 - near), 7 * w, dt); ez('hf', Math.max(g.hf, mix(3.1, 2.35, near)), 5 * w, dt); }
    else if (phase === 'b') { const g = group(p, false); sd = D.r.sd; const c = rear(p, g, sd, D.r.bk, D.r.x); ez('s', c.s, 4 * w, dt); ez('x', c.x, 3 * w, dt); ez('h', c.h, 4 * w, dt); ez('ls', g.s, 7 * w, dt); ez('lx', g.x, 7 * w, dt); ez('lh', Math.max(0.55, g.h * 0.9), 6 * w, dt); ez('hf', Math.max(2.2, g.hf), 4 * w, dt); }
    else { const g = group(p, false, 0.56), k = sm(0, 4.5, ft - D.tc), c = safe({ s: g.s - mix(5, 4, k), x: cl(g.x * 0.7 + sd * mix(0.7, 0.3, k), -1.7, 1.7), h: mix(1.4, 1.15, k) }); ez('s', c.s, 5 * w, dt); ez('x', c.x, 5 * w, dt); ez('h', c.h, 5 * w, dt); ez('ls', g.s, 5 * w, dt); ez('lx', g.x, 5 * w, dt); ez('lh', g.h - mix(0.42, 0.34, k), 5 * w, dt); ez('hf', Math.max(1.5, g.hf) * mix(1.12, 0.94, k), 5 * w, dt); }
    const cam = H.camera; world(C.s, C.x, C.h, cam.position); world(C.ls, C.lx, C.lh, v2); cam.up.set(0, 1, 0); cam.lookAt(v2);
    { const q = D.sh = D.sh * Math.exp(-dt * 3.2), n = ft * 40; cam.rotateZ(Math.sin(n * 0.83) * 0.02 * q + Math.sin(ft * 0.7) * 0.004); cam.rotateX(Math.sin(n * 1.07 + 1) * 0.014 * q + Math.sin(ft * 0.9 + 2) * 0.003); cam.rotateY(Math.sin(n * 0.91 + 2) * 0.012 * q); }
    const dist = Math.max(1.5, cam.position.distanceTo(v2)), box = Bx.h / innerHeight; cam.fov = cl(2 * Math.atan(Math.min(Math.tan(0.68), C.hf / dist) / box) * 57.2958, 8, 130); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }

  /* ---------- words and lettering ---------- */
  const logo = new Image(); let line = '', mark = null; logo.onload = () => { /* with a soft shade round it, so it can be read on a white wall */ const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 520; c.height = Math.round(460 * logo.height / logo.width) + 60; g.shadowColor = 'rgba(20,10,4,.75)'; g.shadowBlur = 20; g.shadowOffsetY = 3; g.drawImage(logo, 30, 26, 460, 460 * logo.height / logo.width); mark = c; };
  const wrap = (g, t, w) => { const L = []; let l = ''; for (const x of t.split(' ')) { const n = l ? l + ' ' + x : x; if (g.measureText(n).width > w && l) { L.push(l); l = x; } else l = n; } if (l) L.push(l); return L; };
  /* the same lettering is drawn twice: over the screen and into the video; u = one hundredth of the picture's width */
  function letter(g, w, h, ft, t) { const u = w / 100; g.save(); g.textBaseline = 'alphabetic'; const sh = (b, a) => { g.shadowColor = 'rgba(20,10,4,' + a + ')'; g.shadowBlur = b * u; g.shadowOffsetY = 0.3 * u; };
    { const q = g.createLinearGradient(0, 0, 0, h * 0.2); q.addColorStop(0, 'rgba(24,12,8,.5)'); q.addColorStop(1, 'rgba(24,12,8,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h * 0.2); }
    if (mark) { const lw = 31 * u; g.globalAlpha = sm(0.1, 0.5, ft); g.drawImage(mark, w - lw - 3 * u, 3 * u, lw, lw * mark.height / mark.width); g.globalAlpha = 1; }
    const c = D.tc ? ft - D.tc : -1, e = sm(0.25, 0.75, c), e2 = sm(0.7, 1.2, c), far = Math.max(0, Math.max(...at(Math.min(t, D.end)).h.map((q) => q.s)) - D.s0), run = D.mx = Math.max(D.mx || 0, Math.min(far, D.far)), a1 = sm(0.06, 0.2, t - D.t0);
    if (e > 0) { const q = g.createLinearGradient(0, h * 0.58, 0, h); q.addColorStop(0, 'rgba(24,12,8,0)'); q.addColorStop(0.55, 'rgba(24,12,8,.5)'); q.addColorStop(1, 'rgba(24,12,8,.78)'); g.globalAlpha = e; g.fillStyle = q; g.fillRect(0, h * 0.58, w, h * 0.42); }
    if (a1 > 0) { /* how far you flew, counting as you fly; it steps aside for the last line */ const y = mix(h - 17 * u, h - 53 * u, e), z = mix(1, 0.62, e), pop = D.pop ? 1 + 0.16 * Math.exp(-(ft - D.pop) * 7) * Math.cos((ft - D.pop) * 16) : 1; g.globalAlpha = a1; g.save(); g.translate(7 * u, y); g.scale(z * pop, z * pop); sh(3, 0.65); g.fillStyle = '#fff4dc'; g.font = '900 ' + 21 * u + 'px Playfair,Georgia,serif'; const n = (c > 0 ? D.far : run).toFixed(1); g.fillText(n, 0, 0); const nw = g.measureText(n).width; g.font = '900 ' + 9 * u + 'px Playfair,Georgia,serif'; g.fillText('metres', nw + 2.4 * u, 0); g.font = '800 ' + 3.7 * u + 'px Nunito,sans-serif'; const s = D.best && D.pop ? 'WITHOUT THE TOBOGGAN. A NEW RECORD' : 'WITHOUT THE TOBOGGAN'; g.fillStyle = D.best && D.pop ? '#ffd879' : '#fff4dc'; sh(2, 0.7); let x = 0.4 * u; for (const ch of s) { g.fillText(ch, x, 6.4 * u); x += g.measureText(ch).width + 0.42 * u; } g.restore(); }
    if (e2 > 0) { g.globalAlpha = e2; sh(1.6, 0.6); g.fillStyle = '#fff4dc'; g.font = 'italic 700 ' + 6.1 * u + 'px Playfair,Georgia,serif'; const L = wrap(g, line, 86 * u); let y = h - 32 * u + (1 - e2) * 3 * u; for (const l of L.slice(0, 3)) { g.fillText(l, 7 * u, y); y += 8 * u; } g.font = '800 ' + 3.3 * u + 'px Nunito,sans-serif'; g.fillStyle = '#f0d9a8'; g.fillText(where, 7 * u, h - 7.5 * u); }
    if (ft < 0.35) { g.globalAlpha = 1 - ft / 0.35; g.shadowColor = 'transparent'; g.fillStyle = '#150d0a'; g.fillRect(0, 0, w, h); } g.restore(); }

  /* ---------- the video file ---------- */
  let V0 = null;
  const KINDS = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1.4D401F,mp4a.40.2', 'video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'];
  const kind = () => { try { return window.MediaRecorder && HTMLCanvasElement.prototype.captureStream ? KINDS.find((k) => MediaRecorder.isTypeSupported(k)) : null; } catch (_) { return null; } };
  function tape() { blob = null; bad = false; const k = kind(); if (!k) { bad = true; return; } try { const c = document.createElement('canvas'); c.width = FW; c.height = FH; const g = c.getContext('2d', { alpha: false }), st = c.captureStream(FPS), au = AUD.tap(); if (au) for (const t of au.stream.getAudioTracks()) st.addTrack(t); const m = new MediaRecorder(st, { mimeType: k, videoBitsPerSecond: 9e6, audioBitsPerSecond: 160000 }), L = []; c.className = 'tp'; el.appendChild(c); /* some phones only film a canvas that is on the page: it lies there two dots wide */ g.fillRect(0, 0, FW, FH);
      const V = V0 = { c, g, m, au, st, t: -1, n: 0 }; m.ondataavailable = (e) => { if (e.data && e.data.size) L.push(e.data); }; m.onerror = () => { bad = true; }; m.onstop = () => { if (au) au.off(); for (const t of st.getTracks()) t.stop(); c.width = c.height = 1; c.remove(); if (V.dead || !L.length) { if (!V.dead) bad = true; } else blob = new Blob(L, { type: k.split(';')[0] }); if (on) bar(); }; m.start(); } catch (_) { bad = true; V0 = null; } }
  const cut = (dead) => { const V = V0; V0 = null; if (!V) return; V.dead = dead; try { if (V.m.state !== 'inactive') V.m.stop(); else if (V.au) V.au.off(); } catch (_) { bad = true; } };

  /* ---------- the screen ---------- */
  let photo = null, el = null, cap = null, cg = null, bx = null, Bx = { x: 0, y: 0, w: 0, h: 0 }, ft = 0, t = 0, sp = 1, si = 0, sent = 0, where = '';
  const label = (b, s) => { b.textContent = s; };
  function dom() { if (el) return; el = document.createElement('div'); el.id = 'film'; el.innerHTML = '<div class="fb"><canvas></canvas></div><button class="tap ib fx" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="fs"><button class="btn tap pri" data-a="s">Send</button><div><button class="btn txt tap" data-a="r">Again</button><button class="btn txt tap" data-a="p">Photo</button><button class="btn txt tap" data-a="x">Close</button></div></div>'; document.body.appendChild(el); bx = el.firstChild; cap = bx.firstChild; cg = cap.getContext('2d');
    el.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('fx')) return close(); const a = b.dataset.a; if (a === 'x') close(); else if (a === 'r') roll(); else if (a === 'p') { if (photo) photo(); } else send(b); }; addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 250)); document.addEventListener('visibilitychange', () => { if (document.hidden && on && V0) { cut(true); bad = true; } }); }
  function fit() { if (!el) return; const W = innerWidth, Hh = innerHeight, k = Math.min(W / 9, Hh / 16); Bx = { w: Math.round(k * 9), h: Math.round(k * 16) }; Bx.x = (W - Bx.w) >> 1; Bx.y = (Hh - Bx.h) >> 1; bx.style.cssText = 'left:' + Bx.x + 'px;top:' + Bx.y + 'px;width:' + Bx.w + 'px;height:' + Bx.h + 'px'; const d = Math.min(2.5, devicePixelRatio || 1); cap.width = Math.round(Bx.w * d); cap.height = Math.round(Bx.h * d); }
  function bar() { const s = el.querySelector('.pri'); el.classList.toggle('no', !!bad && !blob); if (blob) label(s, sent ? 'Send the game too' : 'Send'); else if (!bad) label(s, 'One moment'); s.disabled = !blob; el.querySelector('[data-a=p]').style.display = photo ? '' : 'none'; }
  async function send(b) { if (!blob) return; if (sent) { const u = new URL('./', location.href).href; try { if (navigator.share) await navigator.share({ title: 'Monte Toboggan Run', url: u }); else { await navigator.clipboard.writeText(u); label(b, 'Address copied'); } } catch (_) {} return; }
    const f = new File([blob], 'my-wipeout.' + (/mp4/.test(blob.type) ? 'mp4' : 'webm'), { type: blob.type }); if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); sent = 1; bar(); } catch (_) {} } else { const a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 20000); sent = 1; bar(); } }
  const can = () => !!(H && hit && F.length > 24 && F[F.length - 1].t > hit.t + 1 && H.heads().length === 2);
  function show(q, ph) { if (on || !can()) return false; photo = ph; dom(); if (!logo.src) logo.src = 'ui/l46_logo.webp'; line = q || ''; where = new URL('./', location.href).href.replace(/^https?:\/\//, '').replace(/\/$/, ''); live = snap(); H.camera.clearViewOffset(); on = true; sent = 0; document.body.classList.add('film'); fit(); roll(); return true; }
  function roll() { el.classList.remove('end', 'no'); if (live.gone) live = snap(); plan(); ft = 0; t = D.a; sp = 1; si = 0; while (si < snd.length && snd[si][0] < t) si++; phase = 'a'; C.shot = ''; D.sh = 0; D.tc = 0; D.done = false; Object.assign(S, live.S); if (!blob) { cut(true); tape(); } AUD.mood('ride', 0.2); }
  function close() { if (!on) return; if (V0) cut(true); if (!live.gone) back(live); live = null; on = false; document.body.classList.remove('film'); el.classList.remove('end'); H.off(); AUD.mood('menu', 0.3); }
  const LOW = 0.24;
  /* one picture of the film; dt = real seconds since the last */
  function tick(dt) { dt = Math.min(dt, 0.05); ft += dt; const q = t - D.t0; let want = 1;
    if (phase === 'a') want = q > -0.1 && q < 0.46 ? LOW : 1; else if (phase === 'b') want = t < D.land + 0.1 ? 0.62 : 1; sp += (want - sp) * (1 - Math.exp(-dt * (want < sp ? 16 : 6)));
    if (phase === 'a' && q > 0.47) phase = 'b'; else if (phase === 'b' && t > D.land + 0.75) { phase = 'c'; D.tc = ft; t = Math.max(t, D.sit); while (si < snd.length && snd[si][0] < t) si++; }
    const t1 = t + dt * sp; let lv = false; if (t1 >= D.end) { t = D.end; if (phase !== 'c') { phase = 'c'; D.tc = ft; } lv = true; } else t = t1;
    if (q < 0 && t >= D.t0) { D.sh = 1; AUD.mood('under', 0.12); D.mu = 1; } else if (D.mu && t > D.t0 + 0.4) { D.mu = 0; AUD.mood('ride', 0.35); }
    for (; si < snd.length && snd[si][0] <= t; si++) { const [, k, a] = snd[si], w = sp < 0.6; if (k === 'play') AUD.play(a[0], w ? Object.assign({}, a[1], { r: ((a[1] && a[1].r) || 1) * 0.66, t: ((a[1] && a[1].t) || 0) * 1.5 }) : a[1]); else if (k === 'pluck') AUD.pluck(a[0] * (w ? 0.66 : 1), a[1], a[2]); else H.whistle(...a); }
    if (!D.pop && D.tc) D.pop = ft; if (!D.pop && t > D.land + 0.05 && Math.abs((D.mx || 0) - D.far) < 0.06) D.pop = ft;
    if (!lv) { seek(t); const f = F[ci], m = f.m, g = F[Math.min(ci + 1, F.length - 1)].m, k = cl((t - f.t) / Math.max(1e-5, F[Math.min(ci + 1, F.length - 1)].t - f.t), 0, 1); S.s = mix(m[0], g[0], k); S.x = mix(m[1], g[1], k); S.v = m[2]; S.jy = m[4] ? 0 : m[3]; S.state = m[4] ? 'crash' : 'run'; }
    else { if (!live.gone) { back(live); live.gone = 1; } S.state = 'crashed'; H.live(dt); }
    const st = S.state; H.world(dt * (lv ? 1 : sp), lv ? 0 : st === 'run' ? S.v * sp : 0, dt); shoot(lv ? D.end : t, dt, ft); H.lens(); H.draw(); S.state = 'crashed';
    if (V0) { const V = V0; if (ft - V.t > 1 / FPS - 0.006) { V.t = ft; V.n++; const c = H.canvas, k = c.width / innerWidth; try { V.g.drawImage(c, Bx.x * k, Bx.y * k, Bx.w * k, Bx.h * k, 0, 0, FW, FH); letter(V.g, FW, FH, ft, t); } catch (_) { cut(true); bad = true; } } }
    cg.clearRect(0, 0, cap.width, cap.height); letter(cg, cap.width, cap.height, ft, t);
    if (D.tc && !D.done && ft > D.tc + 3.4) { D.done = true; cut(false); el.classList.add('end'); bar(); } }
  return { init(h) { H = h; S = h.S; AUD.heard = heard; }, rec, heard, tick, show, close, can, get on() { return on; }, drop: clear, get dbg() { return { F, N, D, hit, snd, C, get blob() { return blob; }, get bad() { return bad; }, get ft() { return ft; }, get t() { return t; }, get ph() { return phase; } }; }, fresh() { blob = null; } };
})();
