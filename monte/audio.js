/* The sound desk. Every sound in the game goes through here, so there is one place that wakes the phone's sound, one place that sets how loud things are, and one tune at a time.

   Why the music is not simply an <audio> tag: a phone only lets a page play after a real tap, forgets that permission when the page is loaded again (each new part of town), ignores the volume a page
   asks for, and drops the tag for good after a phone call. Here the songs are read a few seconds at a time and laid end to end on the same clock as the effects. The music can then be turned down, faded
   from one song to the next and muffled under water, and it always picks up where it was.

   The rule for which song plays: each part of town has its own two songs, taking turns. A song goes on through menus, levels and results in that part of town; it only changes when it is over or when you travel. */
window.AUD = (() => {
  const NAMES = ['Três Irmãs em Madeira', 'Madeira Madeira', 'Madeira no Mar', 'Volta Volta', 'Faz Ficar', 'Fica Fica', 'Entre Flores', 'Fanal', 'Porto Moniz', 'Rainy Boulevard Dawn', 'Up in the Blue', 'Mah-Day-Rah'];
  const LOUD = [-15.0, -14.5, -14.0, -12.8, -12.4, -13.2, -15.1, -13.9, -15.8, -16.0, -14.7, -14.9]; /* measured loudness of each song: they are all brought to the same level */
  const HEAD = [0.1, 3.2, 0.8, 1.0, 0.1, 0.7, 0, 0.3, 0.1, 0, 3.2, 0.2], TAIL = [155.6, 175.7, 194.7, 205.8, 203.8, 174.9, 137.2, 221.8, 224.2, 138.6, 178.4, 182.6]; /* where the silence before and after a song is */
  const AREA = [[7, 1], [5, 10], [8, 12], [11, 9], [2, 6], [4, 3]], SEA = 3; /* songs by number; the ending has one of its own */
  const FR = 1152 / 44100, PRE = 8, LEN = 300, OVER = 3, XF = 0.03, AHEAD = 9, CROSS = 3; /* one frame of a song file in seconds; frames read before a piece so the decoder has settled; frames in a piece (7.8 s); frames past its end; how long two pieces overlap; how far ahead pieces are laid; seconds from one song to the next */
  const LEVEL = -17.5, MOOD = { ride: [1, 19000], menu: [0.74, 19000], pause: [0.4, 700], under: [0.62, 420], night: [0.95, 19000] };
  let ctx = null, N = {}, onBuild = [], bad = 0, stuckT = 0, lastT = -1, stuck = 0, taps = 0;
  const st = { mus: true, sfx: true, hold: false, ready: false, mood: 'menu' };
  const save = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }, read = (k) => { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (_) { return null; } };

  /* ---------- the desk ---------- */
  /* a street of stone houses, as an echo: a few early knocks off the walls and a short tail that loses its brightness */
  function street(c) { const sr = c.sampleRate, n = Math.floor(sr * 0.9), b = c.createBuffer(2, n, sr); let q = 7; const rn = () => ((q = (q * 16807) % 2147483647) / 1073741823.5) - 1;
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let lp = 0; for (let i = 0; i < n; i++) { const t = i / sr, k = Math.min(0.92, 0.35 + t * 1.1); lp = lp * k + rn() * (1 - k); d[i] = lp * Math.exp(-t * 7.5) * (t < 0.012 ? 0 : 1); } for (const [t, a] of [[0.013, 0.5], [0.021, -0.38], [0.034, 0.3], [0.052, -0.22], [0.071, 0.16]]) d[Math.floor((t + ch * 0.0037) * sr)] += a; } return b; }
  function build() {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) {} /* like any game: heard even when the ring switch is on silent, the volume buttons decide */
    try { ctx = new C({ latencyHint: 'interactive' }); } catch (_) { try { ctx = new C(); } catch (e) { ctx = null; return false; } }
    const g = (v, to) => { const x = ctx.createGain(); x.gain.value = v; if (to) x.connect(to); return x; };
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -10; lim.knee.value = 8; lim.ratio.value = 8; lim.attack.value = 0.004; lim.release.value = 0.16; lim.connect(ctx.destination);
    N = { lim, out: g(1, lim) }; N.duck = g(1, N.out); N.lp = ctx.createBiquadFilter(); N.lp.type = 'lowpass'; N.lp.Q.value = 0.5; N.lp.connect(N.duck); N.mus = g(st.mus ? 1 : 0, N.lp); N.mood = g(MOOD[st.mood][0], N.mus); N.lp.frequency.value = MOOD[st.mood][1];
    const on = st.sfx ? 1 : 0; N.sfx = g(on, N.out); N.loop = g(st.hold ? 0 : on, N.out); const rv = ctx.createConvolver(); rv.normalize = true; rv.buffer = street(ctx); N.send = g(0.22, rv); rv.connect(N.out); N.sfx.connect(N.send);
    ctx.onstatechange = () => { if (ctx && ctx.state === 'running') { bad = 0; tick(); } }; for (const f of onBuild) f(ctx, N); mu.deck = null; mu.old = []; return true; }
  /* wakes the sound. Phones allow it only inside a real tap, so this runs on every tap until it has worked; if the sound is stuck after a call or a locked screen, the desk is built again */
  function kick(e) { taps++; if (!ctx) { if (!build()) return; } const t = performance.now();
    if (ctx.state === 'running' && stuck < 3) return; if (e && e.type === 'click' && ((bad && t - bad > 1500) || stuck >= 3)) { const p = mu.where(); try { ctx.close(); } catch (_) {} bad = 0; stuck = 0; if (p) mu.keep = p; if (!build()) return; }
    if (!bad) bad = t; try { const p = ctx.resume(); if (p && p.catch) p.catch(() => {}); const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0); } catch (_) {} }
  for (const ev of ['click', 'touchend', 'pointerup', 'keydown']) addEventListener(ev, kick, true);
  const wake = () => { if (ctx && ctx.state !== 'running' && !document.hidden) { try { const p = ctx.resume(); if (p && p.catch) p.catch(() => {}); } catch (_) {} } };
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) { mu.save(); try { ctx.suspend(); } catch (_) {} } else wake(); }); addEventListener('pageshow', wake); addEventListener('focus', wake); addEventListener('pagehide', () => mu.save());

  /* ---------- the songs ---------- */
  const shelf = new Map(); /* the songs in hand: at most two */
  function song(id) { let s = shelf.get(id); if (s) return s; s = { id, u8: new Uint8Array(0), n: 0, at: -1, fr: [], done: false, fail: 0 }; shelf.set(id, s); for (const k of [...shelf.keys()]) if (shelf.size > 2 && k !== id && !(mu.deck && mu.deck.id === k)) shelf.delete(k); fetchSong(s); return s; }
  async function fetchSong(s) {
    try { const r = await fetch('audio/s' + s.id + '.mp3'); if (!r.ok) throw 0; const len = +r.headers.get('content-length') || 0;
      const put = (b) => { if (s.n + b.length > s.u8.length) { const u = new Uint8Array(Math.max(len, (s.n + b.length) * 1.5 | 0)); u.set(s.u8.subarray(0, s.n)); s.u8 = u; } s.u8.set(b, s.n); s.n += b.length; frames(s); };
      if (r.body && r.body.getReader) { const q = r.body.getReader(); for (;;) { const x = await q.read(); if (x.done) break; put(x.value); } } else put(new Uint8Array(await r.arrayBuffer())); s.done = true; if (s.fr.length < 50) throw 0; }
    catch (_) { s.fail++; s.n = 0; s.at = -1; s.fr = []; s.done = false; if (s.fail < 6) setTimeout(() => { if (shelf.get(s.id) === s) fetchSong(s); }, 1500 * s.fail); } }
  /* finds where each frame of the file starts */
  const RATE = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
  function frames(s) { const b = s.u8; if (s.at < 0) { if (s.n < 10) return; s.at = b[0] === 73 && b[1] === 68 && b[2] === 51 ? 10 + ((b[6] & 127) << 21 | (b[7] & 127) << 14 | (b[8] & 127) << 7 | (b[9] & 127)) : 0; }
    while (s.at + 4 <= s.n) { const p = s.at; if (b[p] !== 255 || (b[p + 1] & 254) !== 250) { s.at++; continue; } const br = RATE[b[p + 2] >> 4], sr = [44100, 48000, 32000][(b[p + 2] >> 2) & 3]; if (!br || !sr) { s.at++; continue; } const L = Math.floor(144000 * br / sr) + ((b[p + 2] >> 1) & 1); if (p + L > s.n) break; s.fr.push(p); s.at = p + L; } }
  const decode = (ab) => new Promise((y, n) => { const p = ctx.decodeAudioData(ab, y, n); if (p && p.catch) p.catch(n); });
  /* one song on the desk: pieces of it are decoded a little ahead and joined exactly, by matching the end of one with the start of the next */
  function put(id, pos, fade) { const d = { id, S: song(id), a: 1 + Math.round(Math.max(pos || 0, HEAD[id - 1]) / FR), t: 0, end: 1 + Math.round(TAIL[id - 1] / FR), seg: [], src: new Set(), busy: false, prev: null, err: 0, dead: false, fade };
    d.g = ctx.createGain(); d.g.gain.value = 0; d.k = Math.pow(10, (LEVEL - LOUD[id - 1]) / 20); d.g.connect(N.mood); return d; }
  function pump(d) { if (d.dead || d.busy || d.a >= d.end) return; const now = ctx.currentTime; if (d.t && d.t - now > AHEAD) return; const S = d.S, b0 = Math.max(1, d.a - PRE), k = Math.min(LEN, d.end - d.a), b1 = Math.min(d.a + k + OVER + 2, S.done ? S.fr.length - 1 : 1e9); if (S.fr.length <= b1) return;
    d.busy = true; const C = ctx; decode(S.u8.slice(S.fr[b0], S.fr[b1]).buffer).then((buf) => { d.busy = false; if (d.dead || C !== ctx) return; lay(d, buf, b0, b1, k); }, () => { d.busy = false; d.err++; if (d.err > 2) plain(); }); }
  function lay(d, buf, b0, b1, k) { const sr = buf.sampleRate, per = FR * sr, x = buf.getChannelData(0), miss = Math.max(0, Math.min(PRE - 2, Math.round(((b1 - b0) * per - buf.length) / per))); let head = Math.round((d.a - b0 - miss) * per);
    if (d.prev) { const P = d.prev, W = Math.min(1500, P.length), sim = (o, q) => { let a = 0, b = 0, c = 0; for (let i = 0; i < W; i += q) { const u = P[i], v = x[o + i] || 0; a += u * v; b += u * u; c += v * v; } return b < 1e-5 && c < 1e-5 ? 1 : a / Math.sqrt(b * c + 1e-12); };
      let best = sim(head, 1), at = head; if (best < 0.985) { for (let o = Math.max(0, head - 1500); o <= head + 1500; o += 1) { const v = sim(o, 6); if (v > best) { best = v; at = o; } } } d.fit = best; d.off = at - head; if (best > 0.7) head = at; }
    const now = ctx.currentTime, first = !d.t || d.t < now + 0.02, when = first ? now + 0.06 : d.t, dur = k * FR, s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf; s.connect(g); g.connect(d.g);
    const at0 = head / sr; g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(1, when + XF); g.gain.setValueAtTime(1, when + dur); g.gain.linearRampToValueAtTime(0, when + dur + XF); s.start(when, at0, dur + XF + 0.01); d.src.add(s); s.onended = () => { d.src.delete(s); try { g.disconnect(); } catch (_) {} };
    if (!d.on) { d.on = true; const f = d.fade || 0.6; d.g.gain.setValueAtTime(0, when); d.g.gain.linearRampToValueAtTime(d.k, when + f); if (mu.said !== d.id) { mu.said = d.id; if (mu.tell) mu.tell(NAMES[d.id - 1]); } }
    d.seg.push([when, d.a]); if (d.seg.length > 4) d.seg.shift(); d.t = when + dur; const e = Math.round(head + k * per); d.prev = x.slice(e, e + 1500); d.a += k; }
  const posOf = (d) => { const t = ctx.currentTime; let r = null; for (const [w, a] of d.seg) if (w <= t) r = (a - 1) * FR + t - w; return r === null ? (d.seg.length ? (d.seg[0][1] - 1) * FR : (d.a - 1) * FR) : r; };
  function drop(d, f) { if (!d || d.dead) return; d.dead = true; const t = ctx.currentTime; try { const g = d.g.gain; if (g.cancelAndHoldAtTime) g.cancelAndHoldAtTime(t); else { const v = g.value; g.cancelScheduledValues(t); g.setValueAtTime(v, t); } g.linearRampToValueAtTime(0, t + f); } catch (_) {} setTimeout(() => { for (const s of d.src) { try { s.stop(); } catch (_) {} } try { d.g.disconnect(); } catch (_) {} }, f * 1000 + 200); }

  const mu = { deck: null, old: [], area: -1, i: 0, list: AREA[0], keep: null, said: 0, tell: null, html: null,
    where() { return this.deck && ctx ? { id: this.deck.id, p: Math.round(posOf(this.deck) * 10) / 10 } : this.keep; },
    save() { const w = this.where(); if (w && this.area >= 0) save('mtMu', { a: this.area, i: this.i, id: w.id, p: w.p }); },
    go(id, pos, f) { if (!ctx) { this.keep = { id, p: pos || 0 }; return; } if (this.deck && this.deck.id === id && !this.deck.dead) return; const o = this.deck; this.deck = put(id, pos, o ? f || CROSS : 0.8); drop(o, f || CROSS); } };
  /* if a browser cannot read a song in pieces, the old way still plays it */
  function plain() { if (mu.html) return; const a = mu.html = new Audio(); const nx = () => { a.src = 'audio/s' + mu.list[mu.i % mu.list.length] + '.mp3'; a.volume = 0.5; if (st.mus && st.ready) a.play().catch(() => {}); }; a.onended = () => { mu.i++; nx(); }; nx(); if (mu.deck) drop(mu.deck, 0.2); }
  function tick() { if (!ctx) return; const run = ctx.state === 'running';
    if (run && !document.hidden) { if (ctx.currentTime === lastT) stuck++; else stuck = 0; lastT = ctx.currentTime; }
    if (!run) { if (ctx.state === 'interrupted') wake(); return; } if (!st.ready || !st.mus || mu.area < 0) return;
    if (mu.html) { if (mu.html.paused && !document.hidden) mu.html.play().catch(() => {}); return; }
    if (!mu.deck) { const k = mu.keep; mu.keep = null; mu.deck = put(k ? k.id : mu.list[mu.i % mu.list.length], k ? k.p : 0, 1.2); }
    const d = mu.deck; if (d.S.fail > 3 && !d.on) { mu.i++; mu.go(mu.list[mu.i % mu.list.length], 0, 0.5); return; }
    pump(d); if (d.on && posOf(d) > TAIL[d.id - 1] - CROSS - 0.2) { const w = mu.list.indexOf(d.id); mu.i = (w < 0 ? mu.i : w) + 1; const n = mu.list[mu.i % mu.list.length]; if (n === d.id) { mu.deck = null; drop(d, CROSS); mu.keep = { id: n, p: 0 }; } else mu.go(n, 0, CROSS); pump(mu.deck || d); } else if (d.on && posOf(d) > TAIL[d.id - 1] - 25) song(mu.list[(mu.list.indexOf(d.id) + 1) % mu.list.length]); }
  setInterval(tick, 200); setInterval(() => { if (ctx && ctx.state === 'running' && !document.hidden) mu.save(); }, 4000);
  const ramp = (p, v, k) => { const t = ctx.currentTime; p.cancelScheduledValues(t); p.setTargetAtTime(v, t, k || 0.12); };

  return { get ctx() { return ctx; }, get n() { return N; }, get mu() { return mu; }, st, NAMES, SEA, AREA, kick,
    onBuild(f) { onBuild.push(f); if (ctx) f(ctx, N); },
    /* the game is on screen: music may begin */
    ready() { st.ready = true; tick(); },
    /* the part of town: its own songs. Coming back to the same part after a reload, the song goes on from the same second */
    area(d) { d = Math.max(0, Math.min(5, d)); if (mu.area === d && mu.list === AREA[d]) return; const k = mu.area < 0 ? read('mtMu') : null; mu.area = d; mu.list = AREA[d]; mu.i = 0; if (k && k.a === d && AREA[d].includes(k.id) && k.p < TAIL[k.id - 1] - 12) { mu.i = k.i; mu.keep = { id: k.id, p: Math.max(0, k.p - 0.5) }; } else if (mu.deck || mu.keep) mu.go(mu.list[0], 0, CROSS); },
    sea() { if (mu.list.length === 1) return; mu.list = [SEA]; mu.i = 0; mu.go(SEA, 0, 2.2); },
    mood(m, k) { if (!MOOD[m]) return; st.mood = m; if (!ctx) return; const q = st.hold ? MOOD.pause : MOOD[m]; ramp(N.mood.gain, q[0], k || 0.25); ramp(N.lp.frequency, q[1], k || 0.25); },
    hold(on) { st.hold = on; if (!ctx) return; this.mood(st.mood, 0.1); ramp(N.loop.gain, on || !st.sfx ? 0 : 1, 0.05); },
    /* the music steps back for a moment so a big moment is heard */
    duck(v, s) { if (!ctx) return; const g = N.duck.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(v, t, 0.03); g.setTargetAtTime(1, t + s, 0.35); },
    music(on) { st.mus = on; if (mu.html) { if (on) mu.html.play().catch(() => {}); else mu.html.pause(); } if (ctx) ramp(N.mus.gain, on ? 1 : 0, 0.08); if (!on && mu.deck) { const w = mu.where(), d = mu.deck; mu.deck = null; mu.keep = w; drop(d, 0.4); } },
    sfx(on) { st.sfx = on; if (!ctx) return; ramp(N.sfx.gain, on ? 1 : 0, 0.02); ramp(N.loop.gain, on && !st.hold ? 1 : 0, 0.05); } };
})();
