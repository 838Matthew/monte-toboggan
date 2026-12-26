/* slam.js: the word for a big fall. It comes down across the picture letter by letter like something heavy, stands there for a moment, and then takes a tumble itself.
   The same drawing is used over the ride (live, tick) and inside the film of the fall (film.js), so it is in the video too.
   The three words are what people in Funchal would shout: a tombo is a tumble, a cambalhota is head over heels, and a trambolhão is an almighty one. */
window.SLAM = (() => {
  const cl = (v, a, b) => Math.max(a, Math.min(b, v)), WORDS = [['Tombo!', 'A tumble'], ['Cambalhota!', 'Head over heels'], ['Trambolhão!', 'An almighty tumble']], FACE = 'Playfair,Georgia,serif', kept = {};
  /* how high up, 0 to 2: from the speed it came in with, how high it was and what else goes wrong */
  const rank = (v, high, more) => { const e = v + high * 4 + (more ? 1.5 : 0); return e < 11.5 ? 0 : e < 16.5 ? 1 : 2; };
  /* every letter is drawn once, as a block of wood with a navy edge like the other words of the game, and moved about after that. em = height of the type in dots */
  function make(word, em) { const id = word + em; if (kept[id]) return kept[id]; for (const k in kept) if (Object.keys(kept).length > 3) delete kept[k];
    const m = document.createElement('canvas').getContext('2d'); m.font = '900 ' + em + 'px ' + FACE; const L = [...word], e = em * 0.075, dp = em * 0.12, pad = Math.ceil(em * 0.24), out = []; let x = 0;
    for (let i = 0; i < L.length; i++) { const w = m.measureText(L[i]).width, n = L[i + 1] ? m.measureText(L[i] + L[i + 1]).width - m.measureText(L[i + 1]).width : w, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = Math.ceil(w + pad * 2); c.height = Math.ceil(em * 1.42 + pad * 2);
      const y = pad + em * 1.04; g.font = m.font; g.lineJoin = 'round'; g.translate(pad, y); const G = g.createLinearGradient(0, -em * 0.78, 0, em * 0.06); G.addColorStop(0, '#fffaf0'); G.addColorStop(0.5, '#f9e2a6'); G.addColorStop(1, '#dfab49');
      g.strokeStyle = '#121c33'; g.fillStyle = '#121c33'; g.lineWidth = e * 2; g.globalAlpha = 0.3; g.save(); g.translate(em * 0.02, dp * 1.7); g.strokeText(L[i], 0, 0); g.restore(); g.globalAlpha = 1; for (let k = 8; k >= 0; k--) { g.save(); g.translate(0, dp * k / 8); g.strokeText(L[i], 0, 0); g.restore(); }
      g.fillStyle = '#8e3316'; for (let k = 8; k > 0; k--) { g.save(); g.translate(0, dp * k / 8); g.fillText(L[i], 0, 0); g.restore(); } g.fillStyle = G; g.fillText(L[i], 0, 0); out.push({ c, x: x + w / 2, w, h: c.height, by: y }); x += n; }
    return kept[id] = { L: out, w: x, em }; }
  const back = (k) => { const c = 2.2, q = k - 1; return 1 + (c + 1) * q * q * q + c * q * q; };
  /* a: seconds since it struck; o: seconds since it began to fall apart (below 0: not yet); z: its size */
  function draw(g, S, cx, cy, z, a, o) { if (a < 0 || o > 1.7) return; const n = S.L.length, thud = Math.exp(-Math.max(0, a - 0.26) * 7) * Math.cos(Math.max(0, a - 0.26) * 34) * (a > 0.26 ? 1 : 0); g.save(); g.translate(cx, cy); g.rotate(-0.075 + thud * 0.012); g.scale(z * (1 + thud * 0.05), z * (1 - thud * 0.07));
    for (let i = 0; i < n; i++) { const l = S.L[i], r1 = Math.sin(i * 12.9898) * 43758.5453 % 1, k = cl((a - i * 0.02) / 0.2, 0, 1); if (k <= 0) continue; const b = back(k), rest = (i % 2 ? 1 : -1) * 0.022 + r1 * 0.02; let X = l.x - S.w / 2, Y = (i % 2 ? 0.014 : -0.012) * S.em, R = rest + (1 - b) * r1 * 0.9, zz = 2.4 - 1.4 * b, A = Math.min(1, k * 2.6);
      if (o >= 0) { /* it goes the way they went: every letter is thrown out to its own side, the outer ones first, and none of them comes down in front of the actors */ const u = (i - (n - 1) / 2) / Math.max(1, (n - 1) / 2), d = u === 0 ? (r1 > 0 ? 1 : -1) : Math.sign(u), t = o - (1 - Math.abs(u)) * 0.16; if (t > 0) { const f = Math.max(0, t - 0.07), an = Math.min(1, t / 0.07); X += -d * 0.05 * S.em * an * (1 - Math.min(1, f * 9)) + d * S.em * (4.2 * f + 15 * f * f); Y += S.em * (-(2.4 + 1.3 * Math.abs(r1)) * f + 6.5 * f * f); R += d * (f * (5 + 3 * Math.abs(r1)) - 0.1 * an); A *= cl(2.6 - f * 4, 0, 1); } }
      if (A <= 0) continue; g.save(); g.globalAlpha = A; g.translate(X, Y); g.rotate(R); g.scale(zz, zz); g.drawImage(l.c, -l.c.width / 2, -l.by); g.restore(); }
    g.restore(); }
  /* over the ride */
  let el = null, g = null, S = null, t = -1, on = 0, D = 1, W = 0, H = 0, gone = 9;
  function live(word, wait, hold) { if (!el) { el = document.createElement('canvas'); el.id = 'slam'; document.body.appendChild(el); g = el.getContext('2d'); } W = innerWidth; H = Math.min(innerHeight * 0.62, 620); D = Math.min(2, devicePixelRatio || 1); el.width = Math.round(W * D); el.height = Math.round(H * D); el.style.height = H + 'px'; el.style.display = 'block'; S = fit(word, Math.min(W, H * 1.15) * D); t = -wait; gone = hold; on = 1; }
  /* the size at which the word is as wide as nine tenths of w */
  const fit = (word, w) => { const p = make(word, 60), em = Math.min(w * 0.88 / p.w * 60, w * 0.21); return make(word, Math.max(12, Math.round(em / 4) * 4)); };
  function tick(dt) { if (!on) return; t += dt; g.clearRect(0, 0, el.width, el.height); if (t > gone + 1.7) return off(); draw(g, S, el.width / 2, el.height * (innerHeight > innerWidth ? 0.24 : 0.3), 1, t, t - gone); /* up in the sky: the fall itself is below it */ }
  function ready(word) { const w = innerWidth, h = Math.min(innerHeight * 0.62, 620), d = Math.min(2, devicePixelRatio || 1); fit(word, Math.min(w, h * 1.15) * d); }
  function off() { on = 0; if (el) { el.style.display = 'none'; el.width = el.height = 1; } }
  return { WORDS, rank, make, fit, draw, ready, live, tick, off };
})();
