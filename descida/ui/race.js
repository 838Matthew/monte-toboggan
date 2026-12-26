/* A race against a friend. A whole ride travels inside the link itself, so nothing is kept on any server and there is nothing to sign up for:
     .../monte/#r=<about 150 letters>
   RLINK.pack({ lv, T, d, name, up }) gives the letters; RLINK.open(letters) gives the same back, or null if the link is damaged.
     lv level 0 to 99, T the time in seconds, d the ride every tenth of a second as whole numbers [metres * qm, sideways * 1000, height * 500], name, up the six upgrades 0 to 3
   How it is made small: a point every 0.4 seconds, each one foretold from the ones before it, and only the surprise is written, with an arithmetic coder that learns as it goes. Jumps are written as start, length and height.
   What comes out of a link was written by a stranger: every number is checked against what a ride can be, and the name is only ever shown as plain text. */
window.RLINK = (() => {
  const VER = 1, AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', DT = 0.1, QS = 10, QX = 20, NM = 16;
  const qm = (lv) => lv >= 99 ? 6 : 10, step = (lv) => lv >= 99 ? 6 : 4, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  /* ---- the coder: one yes or no at a time, each with a memory of how it went before in the same place ---- */
  const chance = (c) => clamp(Math.floor(65536 * (2 * c[1] + 1) / (2 * (c[0] + c[1]) + 2)), 64, 65472), learn = (c, b) => { c[b]++; if (c[0] + c[1] > 250) { c[0] >>= 1; c[1] >>= 1; } };
  const mem = () => { const M = {}; return (k) => M[k] || (M[k] = [0, 0]); };
  const writer = () => { let a = 0, z = 0xffffffff; const out = [], m = mem();
    const put = (b, p) => { const mid = a + Math.floor((z - a) / 65536) * p + Math.floor(((z - a) % 65536) * p / 65536); if (b) z = mid; else a = mid + 1; while (((a ^ z) & 0xff000000) === 0) { out.push(z >>> 24); a = (a << 8) >>> 0; z = ((z << 8) | 255) >>> 0; } };
    return { bit(b, k) { const c = m(k); put(b, chance(c)); learn(c, b); }, raw(v, n) { for (let i = n - 1; i >= 0; i--) put((v >>> i) & 1, 32768); }, end() { for (let n = 24; n >= 0; n -= 8) { const v = Math.floor(z / Math.pow(2, n)) * Math.pow(2, n); if (v >= a) { for (let i = 24; i >= n; i -= 8) out.push(Math.floor(v / Math.pow(2, i)) & 255); break; } } while (out.length && !out[out.length - 1]) out.pop(); return out; } }; };
  const reader = (u) => { let a = 0, z = 0xffffffff, x = 0, i = 0, over = 0; const m = mem(), next = () => { if (i >= u.length) over++; return i < u.length ? u[i++] : 0; }; for (let k = 0; k < 4; k++) x = ((x << 8) | next()) >>> 0;
    const get = (p) => { const mid = a + Math.floor((z - a) / 65536) * p + Math.floor(((z - a) % 65536) * p / 65536), b = x <= mid ? 1 : 0; if (b) z = mid; else a = mid + 1; while (((a ^ z) & 0xff000000) === 0) { a = (a << 8) >>> 0; z = ((z << 8) | 255) >>> 0; x = ((x << 8) | next()) >>> 0; } return b; };
    return { bit(k) { const c = m(k), b = get(chance(c)); learn(c, b); return b; }, raw(n) { let v = 0; for (let k = 0; k < n; k++) v = v * 2 + get(32768); return v; }, get over() { return over; } }; };
  /* whole numbers, small ones cheapest */
  const wNum = (w, v, k) => { w.bit(v ? 1 : 0, k + 'z'); if (!v) return; w.bit(v < 0 ? 1 : 0, k + 's'); const n = Math.abs(v), e = Math.floor(Math.log2(n)); for (let i = 0; i < e; i++) w.bit(1, k + 'e' + i); w.bit(0, k + 'e' + e); if (e) { w.bit((n >> (e - 1)) & 1, k + 'm' + e); if (e > 1) w.raw(n & ((1 << (e - 1)) - 1), e - 1); } };
  const rNum = (r, k) => { if (!r.bit(k + 'z')) return 0; const s = r.bit(k + 's'); let e = 0; while (r.bit(k + 'e' + e)) if (++e > 18) throw 0; let n = 1; if (e) { n = 2 + r.bit(k + 'm' + e); if (e > 1) n = n * Math.pow(2, e - 1) + r.raw(e - 1); } return s ? -n : n; };
  const clean = (t) => Array.from(String(t || '').replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff\ufff9-\uffff]/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, NM).join('').trim();
  const sum = (u, n) => { let h = 0x811c9dc5; for (let i = 0; i < n; i++) h = Math.imul(h ^ u[i], 0x01000193) >>> 0; return (h ^ (h >>> 16)) & 0xffff; };
  const letters = (u) => { let s = ''; for (let i = 0; i < u.length; i += 3) { const v = (u[i] << 16) | ((u[i + 1] || 0) << 8) | (u[i + 2] || 0), n = Math.min(3, u.length - i) + 1; for (let k = 0; k < n; k++) s += AZ[(v >> (18 - 6 * k)) & 63]; } return s; };
  const bytes = (s) => { const u = []; for (let i = 0; i < s.length; i += 4) { let v = 0; const n = Math.min(4, s.length - i); for (let k = 0; k < 4; k++) { const q = k < n ? AZ.indexOf(s[i + k]) : 0; if (q < 0) throw 0; v = v * 64 + q; } for (let k = 0; k < n - 1; k++) u.push((v >> (16 - 8 * k)) & 255); } return u; };
  /* a smooth line through points that stand H tenths apart */
  const line = (P, H, i, far) => { const k = Math.min(P.length - 1, Math.floor(i / H)), f = (i - k * H) / H, b = P[k], c = P[Math.min(P.length - 1, k + 1)]; let a = P[Math.max(0, k - 1)], d = P[Math.min(P.length - 1, k + 2)]; if (far && b - a < -40) a = 2 * b - c; if (far && d - c < -40) d = 2 * c - b; return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); };

  const pack = (o) => { const w = writer(), H = step(o.lv), Q = qm(o.lv), n = o.d.length / 3, at = (i, c) => o.d[Math.min(n - 1, i) * 3 + c], nm = unescape(encodeURIComponent(clean(o.name)));
    w.raw(o.lv, 7); w.raw(Math.round(o.T * 100), 17); (o.up || [0, 0, 0, 0, 0, 0]).forEach((v) => w.raw(clamp(v | 0, 0, 3), 2)); w.raw(nm.length, 6); for (let i = 0; i < nm.length; i++) w.raw(nm.charCodeAt(i), 8); w.raw(n, 13);
    const K = Math.ceil((n - 1) / H) + 1; let s0 = 0, v0 = 0, x0 = 0, x1 = 0;
    for (let k = 0; k < K; k++) { const s = Math.round(at(k * H, 0) / Q * QS), x = Math.round(at(k * H, 1) / 1000 * QX), g = x0 + Math.round((x0 - x1) * 0.4); wNum(w, s - s0 - v0, 's'); v0 = s - s0 < -40 ? 0 : s - s0; s0 = s; wNum(w, x - g, 'x'); x1 = x0; x0 = x; }
    const J = []; for (let i = 0; i < n; i++) if (at(i, 2) > 40) { let j = i, p = 0; while (j < n && at(j, 2) > 40) p = Math.max(p, at(j++, 2)); if (j - i > 2) J.push([i, j - i, Math.round(p / 50)]); i = j; }
    w.raw(Math.min(63, J.length), 6); let e = 0; J.slice(0, 63).forEach(([i, l, p]) => { wNum(w, i - e, 'ji'); wNum(w, l - 12, 'jl'); wNum(w, p - 10, 'jp'); e = i + l; });
    const u = w.end(), h = sum(u, u.length); return AZ[VER] + letters([h >> 8, h & 255].concat(u)); };

  const open = (t) => { try { t = String(t || ''); if (t.length < 20 || t.length > 6000 || AZ.indexOf(t[0]) !== VER) return null; const b = bytes(t.slice(1)), u = b.slice(2); if (sum(u, u.length) !== b[0] * 256 + b[1]) return null; const r = reader(u);
    const lv = r.raw(7), T = r.raw(17) / 100, up = []; for (let i = 0; i < 6; i++) up.push(r.raw(2)); let nm = ''; const nl = r.raw(6); for (let i = 0; i < nl; i++) nm += String.fromCharCode(r.raw(8)); const n = r.raw(13); if (lv > 99 || !(T > 5 && T < 900) || n < 30 || n > 7000 || Math.abs(n * DT - T) > 3) return null;
    const H = step(lv), Q = qm(lv), K = Math.ceil((n - 1) / H) + 1, A = [], B = []; let s0 = 0, v0 = 0, x0 = 0, x1 = 0;
    for (let k = 0; k < K; k++) { const s = s0 + v0 + rNum(r, 's'), x = x0 + Math.round((x0 - x1) * 0.4) + rNum(r, 'x'); if (s < -400 || s > 54000 || Math.abs(x) > 100 || Math.abs(s - s0) > 3000) return null; v0 = s - s0 < -40 ? 0 : s - s0; s0 = s; x1 = x0; x0 = x; A.push(s); B.push(x); }
    const d = new Int16Array(n * 3); for (let i = 0; i < n; i++) { const k = Math.floor(i / H), back = A[Math.min(K - 1, k + 1)] - A[k] < -40; /* put back after a fall: he stays where he is, then stands there */ d[i * 3] = clamp(Math.round((back ? A[k] : line(A, H, i, 1)) / QS * Q), -32000, 32000); d[i * 3 + 1] = Math.round((back ? B[k] : line(B, H, i)) / QX * 1000); }
    const m = r.raw(6); let e = 0; for (let q = 0; q < m; q++) { const i = e + rNum(r, 'ji'), l = 12 + rNum(r, 'jl'), p = 10 + rNum(r, 'jp'); if (i < 0 || l < 1 || l > 80 || i + l > n || p < 0 || p > 150) return null; for (let k = 0; k < l; k++) { const f = (k + 0.5) / l; d[(i + k) * 3 + 2] = Math.round(p * 50 * 4 * f * (1 - f)); } e = i + l; }
    if (r.over > 8) return null; return { lv, T, d, up, name: clean(decodeURIComponent(escape(nm))) }; } catch (_) { return null; } };
  return { pack, open, clean, NM };
})();
