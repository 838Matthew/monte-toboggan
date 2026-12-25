const DI = (() => { const h = location.hash, m = h.match(/[#,]d=(\d)/); if (m) return Math.min(5, +m[1]); const c = h.match(/crs=(\d+)/); let i = 0; try { const g = (k) => +localStorage.getItem(k) || 0; i = c ? +c[1] : Math.min(g('mtCrs'), g('mtCheat') === 1 ? 99 : g('mtUnl')); } catch (_) {} return Math.min(5, Math.floor(Math.min(99, i) / 17)); })();
const GD = (() => { const h = location.hash; if (/[#,]gd(,|$)/.test(h)) return true; if (/[#,]d=\d/.test(h)) return false; const c = h.match(/crs=(\d+)/); try { const g = (k) => +localStorage.getItem(k) || 0; return (c ? +c[1] : Math.min(g('mtCrs'), g('mtCheat') === 1 ? 99 : g('mtUnl'))) >= 99; } catch (_) { return false; } })(); window.__GD = GD;
const OZ = (...a) => a.map(([x, y]) => ({ a: x, b: y, t: 'open' }));
const DCS = [
  { seed: 7, po: null, hf: 0.22, up: 120, road: ['road_basalt.jpg', 1.4, 0xb4b4bc], zones: [{ a: 0, b: 200, t: 'garden' }].concat(OZ([262, 345], [430, 520], [640, 725], [850, 920], [1000, 1090], [1240, 1325], [1480, 1570], [1690, 1775])),
    hd: [['white_farm', 6.8, 5.4, 0], ['pink_balcony', 6.8, 5.4, 2], ['quinta_gate', 6.2, 4.8, 3], ['garden_wall', 5.2, 4.2, 0], ['chapel', 7.4, 5.6, 0], ['stone_barn', 6.4, 5.2, 0], ['white_farm', 6.8, 5.4, 0]] },
  { seed: 12, po: { mag: [0.9, 3.0], gap: [14, 40], steep: [[250, 420], [700, 860], [1150, 1300], [1500, 1640]] }, hf: 0.18, up: 170, road: ['ph_asphalt.jpg', 4.4, 0x948d85], yl: 1, zones: OZ([120, 260], [330, 470], [560, 680], [780, 900], [1000, 1140], [1250, 1380], [1470, 1600], [1680, 1775]),
    hd: [['stone_barn', 6.4, 5.2, 0], ['white_farm', 6.8, 5.4, 0], ['garden_wall', 5.2, 4.2, 0], ['grocery', 6.8, 5.4, 0], ['mint', 6.8, 5.4, 0], ['pink_balcony', 6.8, 5.4, 2], ['stone_barn', 6.4, 5.2, 0]] },
  { seed: 11, po: { mag: [0.5, 2.2], gap: [25, 70], steep: [[300, 420], [820, 980], [1300, 1420]] }, hf: 0.27, up: 220, road: ['g_cobble_basalt.jpg', 1.5, 0xc4c4cc], zones: OZ([200, 290], [520, 600], [900, 990], [1300, 1390], [1650, 1740]),
    hd: [['blue', 6.8, 5.4, 1], ['mint', 6.8, 5.4, 0], ['azulejo', 6.8, 5.4, 0], ['pink_balcony', 6.8, 5.4, 2], ['grocery', 6.8, 5.4, 0], ['chapel', 7.4, 5.6, 0], ['door_birds', 6.8, 5.4, 3], ['cream3', 9.8, 7.4, 3]] },
  { seed: 11, po: { mag: [1.2, 1.7], gap: [45, 110], lenK: 30, steep: [[500, 640], [1200, 1330]] }, hf: 0.25, up: 260, road: ['ph_asphalt.jpg', 4.4, 0x918880], yl: 1, zones: OZ([420, 490], [1180, 1250], [1640, 1720]),
    hd: [['cream3', 9.8, 7.4, 3], ['cafe', 9.8, 7.4, 3], ['bakery', 9.8, 7.4, 0], ['azulejo3', 9.8, 7.4, 1], ['blue', 6.8, 5.4, 1], ['azulejo', 6.8, 5.4, 0], ['winelodge', 9.8, 7.4, 0]] },
  { seed: 11, po: { mag: [0.4, 1.6], gap: [40, 90], steep: [[380, 470], [1000, 1100]] }, hf: 0.24, up: 300, road: ['g_calcada_diamond.jpg', 1.5, 0xa4a4a8], zones: OZ([300, 370], [980, 1050], [1560, 1640]),
    hd: [['market', 9.8, 7.4, 3], ['cafe', 9.8, 7.4, 3], ['bakery', 9.8, 7.4, 0], ['winelodge', 9.8, 7.4, 0], ['cream3', 9.8, 7.4, 3], ['azulejo3', 9.8, 7.4, 1], ['grocery', 6.8, 5.4, 0]] },
  { seed: 12, po: { mag: [0.6, 2.1], gap: [16, 42], steep: [[200, 300], [900, 980]], straightAfter: 1480 }, hf: 0.47, up: 330, road: ['g_calcada_wave.jpg', 1.4, 0x958f86], zones: OZ([640, 720], [1180, 1260], [1500, 1790]),
    hd: [['door_birds', 6.8, 5.4, 3], ['door_sea', 6.8, 5.4, 0], ['seafood', 6.8, 5.4, 0], ['fort', 6.8, 5.4, 3], ['winelodge', 9.8, 7.4, 0], ['door_sea', 6.8, 5.4, 0], ['cafe', 9.8, 7.4, 3]] }];
DCS.push({ seed: 11, po: { mag: [0.5, 2.2], gap: [25, 70], steep: [[150, 250], [450, 560], [760, 860], [1060, 1150], [1350, 1430]], straightAfter: 1560 }, hf: 0.42, up: 240, road: DCS[0].road, roads: DCS.slice(0, 6).map((d) => d.road), zones: [{ a: 0, b: 110, t: 'garden' }].concat(OZ([340, 420], [650, 720], [950, 1020], [1250, 1320], [1540, 1640])).concat([{ a: 1641, b: 1880, t: 'open', pier: true }]), hd: DCS[0].hd, hds: DCS.slice(0, 6).map((d) => d.hd) });
const DC = DCS[GD ? 6 : DI]; window.__DI = DI;
const MKZ = DI === 4 && !GD ? [[536, 596], [1440, 1494]] : [], inMk = (q, m = 5) => MKZ.some(([a, b]) => q > a - m && q < b + m);
function skyTexLate(phi, K) {
  /* v60: the backdrop is painted twice as fine where the device can hold it (K = 2: 8192 x 1024), and the same number of dots per degree up and down as across. Before, one row covered twice the angle of one column, so every photo in it was stretched to double height and looked smeared when it filled the screen. The painting below is still written in the old 4096-wide units with the horizon at y = 512; the canvas shows y from 128 (34 degrees up) to 640 (11 degrees down). */
  K = K || 1; const PX = (x) => new Proxy(x, { get(t, k) { if (k === 'drawImage') return (im, ...a) => { if (im && im._c) { if (a.length === 8) { a[0] *= K; a[1] *= K; a[2] *= K; a[3] *= K; } else if (a.length === 2) a.push(im._w, im._h); im = im._c; } return t.drawImage(im, ...a); }; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; }, set(t, k, v) { t[k] = v; return true; } });
  const LC = () => { /* a scratch sheet measured in the old units but holding K times the dots */ const cv = document.createElement('canvas'), x = cv.getContext('2d'), p = PX(x), o = { _c: cv, _w: 300, _h: 150, getContext: () => p, free() { cv.width = cv.height = 1; } }, fix = () => { cv.width = Math.round(o._w * K); cv.height = Math.round(o._h * K); x.setTransform(K, 0, 0, K, 0, 0); }; Object.defineProperty(o, 'width', { get: () => o._w, set: (v) => { o._w = v; fix(); } }); Object.defineProperty(o, 'height', { get: () => o._h, set: (v) => { o._h = v; fix(); } }); return o; };
  const c = document.createElement('canvas'); c.width = 4096 * K; c.height = 512 * K; const g0 = c.getContext('2d'); g0.setTransform(K, 0, 0, K, 0, -128 * K); const g = PX(g0);
  const edge = () => { /* the sheet's top edge fades out and its bottom edge ends in plain ground colour, because the dome repeats those edge rows above and below */ g.save(); g.globalCompositeOperation = 'destination-out'; let m = g.createLinearGradient(0, 128, 0, 186); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(0.12, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = m; g.fillRect(0, 126, 4096, 60); g.globalCompositeOperation = 'source-over'; m = g.createLinearGradient(0, 590, 0, 632); m.addColorStop(0, 'rgba(60,82,56,0)'); m.addColorStop(1, 'rgba(60,82,56,1)'); g.fillStyle = m; g.fillRect(0, 590, 4096, 52); g.restore(); };
  let gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#4f8fcf'); gr.addColorStop(1, '#b9d3ea'); g.fillStyle = gr; 
  gr = g.createLinearGradient(0, 512, 0, 1024); gr.addColorStop(0, '#7c9a86'); gr.addColorStop(0.5, '#3f5a36'); gr.addColorStop(1, '#2c4027'); g.fillStyle = gr; g.fillRect(0, 512, 4096, 512);
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t._live = 1; /* painted later: never swap its canvas */ t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; // about one dot per screen dot, so the smaller spare sizes (a third more memory) are never used
  const xc = ((phi / (Math.PI * 2)) % 1 + 1) % 1 * 4096;
  const b = new Image(), rI = new Image(); let want = 2; b.onload = rI.onload = () => { if (--want) return; // uphill side: green terraced mountain rising above the horizon
    /* v60 backdrop: the far hills are real photo hillsides now (terraces, houses, woods), cut into three ridge lines that fade with distance and
       fall away towards the sea. Before: two flat sine-wave bands and a mirrored photo standing alone above an olive blank. */
    { const nz = (sd) => { const v = []; let h = sd; for (let i = 0; i < 64; i++) { h = (h * 16807 + 11) % 2147483647; v.push(h / 2147483647); } return (x, f) => { const u = x / 4096 * f, i0 = Math.floor(u), t = u - i0, a = v[((i0 % f) + f) % f % 64], b2 = v[(((i0 + 1) % f) + f) % f % 64], w = t * t * (3 - 2 * t); return a + (b2 - a) * w; }; };
      const rg = (v) => { const r = 1 - Math.abs(2 * v - 1); return r * r; }, sst = (a, b2, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b2 - a))); return t * t * (3 - 2 * t); };
      const dSea = (x) => { let d = Math.abs(x - xc) % 4096; return d > 2048 ? 4096 - d : d; };
      const tile = (y0, y1, hpx, x0) => { /* a strip of the hillside photo that repeats without a seam (ends cross-faded, never mirrored) */ const sh = (y1 - y0) * b.height, tw = Math.round(b.width * hpx / sh), fw = Math.round(tw * 0.14), k = LC(); k.width = tw - fw; k.height = hpx; const q = k.getContext('2d'), sx = Math.round(x0 * tw); const t2 = LC(); t2.width = tw; t2.height = hpx; const q2 = t2.getContext('2d'); q2.drawImage(b, 0, y0 * b.height, b.width, sh, -sx, 0, tw, hpx); q2.drawImage(b, 0, y0 * b.height, b.width, sh, tw - sx, 0, tw, hpx); q.drawImage(t2, 0, 0); const e = LC(); e.width = fw; e.height = hpx; const qe = e.getContext('2d'); qe.drawImage(t2, tw - fw, 0, fw, hpx, 0, 0, fw, hpx); qe.globalCompositeOperation = 'destination-in'; const m = qe.createLinearGradient(0, 0, fw, 0); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); qe.fillStyle = m; qe.fillRect(0, 0, fw, hpx); q.drawImage(e, 0, 0); return k; };
      /* lower half: three nearer slopes on their own sheet (laid over the sea photo later), each with a wavy crest, each clearer and greener than the one behind, with mist lying in the dips between them. Towards the sea they fall away like headlands, so the sea and the town show between them (was one flat band of colour under a ruler-straight line, and a straight fade where land met sea). */
      { g.clearRect(0, 500, 4096, 524); const m0 = g.createLinearGradient(0, 700, 0, 1024); m0.addColorStop(0, 'rgb(60,82,56)'); m0.addColorStop(0.4, 'rgb(46,66,42)'); m0.addColorStop(1, 'rgb(38,54,36)'); g.fillStyle = m0; g.fillRect(0, 700, 4096, 324); /* only the very bottom: the slopes below cover everything above it */ }
      const nb = LC(); nb.width = 4096; nb.height = 554; { const ng = nb.getContext('2d'), NY = 470;
        const patch = (tl) => { /* a mirrored, feathered piece of another part of the photo, dropped over every second repeat so the same houses do not come round again */ const p = LC(); p.width = Math.round(tl.width * 0.86); p.height = tl.height; const q = p.getContext('2d'); q.save(); q.translate(p.width, 0); q.scale(-1, 1); q.drawImage(tl, 0, 0); q.restore(); q.globalCompositeOperation = 'destination-in'; const m = q.createLinearGradient(0, 0, p.width, 0); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(0.2, 'rgba(0,0,0,1)'); m.addColorStop(0.8, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = m; q.fillRect(0, 0, p.width, p.height); return p; };
        const cr = (n, x) => rg(n(x, 13)) * 0.45 + rg(n(x + 900, 29)) * 0.33 + rg(n(x + 300, 61)) * 0.22; /* crest line: short humps, so the top of each slope is a skyline and not a straight cut through the photo */
        const NB = [[nz(53), 517, 16, tile(0.4, 1, 120, 0.2), tile(0.36, 0.96, 120, 0.66), 0.37, '200,218,228', 0.52, 0.5, 300, 700, 50], [nz(177), 550, 20, tile(0.42, 1, 170, 0.63), tile(0.38, 0.96, 170, 0.12), 0.11, '160,180,178', 0.46, 0.5, 250, 820, -70], [nz(631), 610, 30, tile(0.45, 1, 250, 0.4), tile(0.4, 0.95, 250, 0.9), 0.77, '110,134,112', 0.2, 0.42, 190, 960, 30]];
        for (const [n, y0, amp, tl, tl2, off, hc, ha, hb, d0, d1, as] of NB) { const top = y0 - amp - 4 - NY, pt = patch(tl2), h = tl.height, sh = LC(); sh.width = 4096; sh.height = h; const sg = sh.getContext('2d');
          const x00 = -Math.round(off * tl.width) - tl.width; for (let x = x00; x < 4096; x += tl.width) sg.drawImage(tl, x, 0); for (let x = x00, k2 = 0; x < 4096; x += tl.width, k2++) if (k2 % 2) sg.drawImage(pt, x + Math.round(tl.width * 0.55), 0);
          const m = sg.createLinearGradient(0, 0, 0, h); m.addColorStop(0, 'rgba(' + hc + ',' + ha + ')'); m.addColorStop(0.3, 'rgba(' + hc + ',' + (ha * 0.8).toFixed(2) + ')'); m.addColorStop(0.75, 'rgba(' + hc + ',' + hb + ')'); m.addColorStop(1, 'rgba(60,82,56,1)'); sg.fillStyle = m; sg.fillRect(0, 0, 4096, h);
          /* laid down in thin upright strips that follow the crest, so houses and terraces run down the headland with the ground */
          for (let x = 0; x < 4096; x += 2) { const sd = ((x - xc + 6144) % 4096) < 2048 ? as : -as, f = 1 - sst(d0, d1, dSea(x) + sd), dy = (cr(n, x) - 0.4) * amp * 2 + f * 44; if (top + dy < 554) ng.drawImage(sh, x, 0, 2, h, x, top + dy, 2, h); } } }
      /* valley mist where the far hills meet the nearer slopes: it drifts up and down and thins out, it is not a straight band; none over the open sea */ const ms = LC(); ms.width = 1; ms.height = 64; { const mq = ms.getContext('2d'), m = mq.createLinearGradient(0, 0, 0, 64); m.addColorStop(0, 'rgba(222,238,246,0)'); m.addColorStop(0.3, 'rgba(222,238,246,.62)'); m.addColorStop(0.42, 'rgba(218,236,244,.62)'); m.addColorStop(1, 'rgba(206,224,232,0)'); /* the mist is the fog colour (before the sky tint), so far things fading into fog meet it without an edge */ mq.fillStyle = m; mq.fillRect(0, 0, 1, 64); }
      const mn = nz(2903); var nearLand = () => { g.drawImage(nb, 0, 470); g.save(); for (let x = 0; x < 4096; x += 4) { const th = 0.45 + 1.3 * mn(x, 9) * (0.6 + 0.8 * mn(x + 90, 37)), yo = (mn(x + 700, 13) - 0.5) * 26, al = (0.12 + 0.88 * sst(0.25, 0.8, mn(x + 1300, 19) * 0.7 + mn(x + 400, 47) * 0.3)) * sst(520, 800, dSea(x)); if (al > 0.01) { g.globalAlpha = al; g.drawImage(ms, x, 512 - 20 * th + yo, 4, 68 * th); } } g.restore(); }; }
    
    { /* v60 mountains: one real range all round the land side, instead of a photo cut into humps. The land was grown in 3D (rivers cutting an island for millions of years), then drawn from Monte in evening light with its own shadows, woods, crags and villages, so every ridge, valley and peak is a true shape. It stands a little higher from the lower districts, nearer the sea, and each district sees it from its own angle */
      const xu = (xc + 2048) % 4096, w = 4096 * 290 / 360, sy = w / rI.width * (1 + (DC.up - 120) / 210 * 0.22), sh = (DI - 2.5) * 26; for (const off of [-4096, 0, 4096]) g.drawImage(rI, xu - w / 2 + off + sh, 512 - rI.height * 0.9103 * sy, w, rI.height * sy); }
    nearLand();
    const a = new Image(); a.onload = () => { // downhill side: this district's view towards the sea, horizon at eye level
      const w = 1700, ih = 850, PV = GD ? 0 : DI /* the whole run looks down on Funchal from Monte: the close-up of the old fort stood on the open sea beside the pier */, cut = PV === 5 /* the old fort and the headland are cut out by hand (tests/fortcut.py): the skyline finder below took the sunlit yellow walls for sky and left them in blocks */, ty = Math.round(512 - (cut ? 0.47 : DCS[PV].hf) * ih), k = LC(); k.width = w; k.height = 1024; const q = k.getContext('2d'), ih2 = Math.round(w * a.height / a.width) /* the photo file keeps only its top two thirds: the rest lay under the sea and was never seen */; q.drawImage(a, 0, ty, w, ih2);
      let m; if (!cut) { if (ty + ih2 < 1024) { q.fillStyle = '#34482c'; q.fillRect(0, ty + ih2 - 2, w, 1024 - ty - ih2 + 2); }
      /* v60: the photo's own sky is cut away along its real skyline (hills and islands that stand above the horizon are kept; before, everything above a ruler line was faded out, which chopped the hills flat and left a strip of daytime sky), then the far part is hazed: sea to the fog colour, land more gently */
      try { /* worked out on a small copy of the photo, then laid over the fine one as a haze layer and a cut-out, so it costs the same at any fineness */ const yA = Math.max(0, ty), hgt = 650 - yA, sm = document.createElement('canvas'); sm.width = w; sm.height = hgt; const sq0 = sm.getContext('2d'); sq0.drawImage(a, 0, ty - yA, w, ih2); const id = sq0.getImageData(0, 0, w, hgt), d = id.data, mk = sq0.createImageData(w, hgt), md = mk.data, HY = 512 - yA, sky = new Float32Array(w), s2 = new Float32Array(w);
        for (let x = 0; x < w; x++) { let y = HY + 7, run = 0; for (; y >= 0; y--) { const i = (y * w + x) * 4; if (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11 >= 150) { if (++run >= 4) break; } else run = 0; } const v = y + run; sky[x] = v > HY + 2 ? HY : v; }
        for (let x = 0; x < w; x++) { const b = []; for (let k2 = -4; k2 <= 4; k2++) b.push(sky[Math.max(0, Math.min(w - 1, x + k2))]); b.sort((p, r) => p - r); s2[x] = b[4]; }
        const BW = Math.ceil(w / 8), BH = Math.ceil(hgt / 8), sn = new Float32Array(BW * BH), sl = new Float32Array(BW * BH), sq = new Float32Array(BW * BH), cn = new Float32Array(BW * BH);
        for (let y = 0; y < hgt; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, bi = (y >> 3) * BW + (x >> 3), l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; sn[bi] += d[i + 2] - d[i]; sl[bi] += l; sq[bi] += l * l; cn[bi]++; }
        for (let i = 0; i < sn.length; i++) { const c2 = cn[i] || 1, mu = sl[i] / c2, sdv = Math.sqrt(Math.max(0, sq[i] / c2 - mu * mu)); sn[i] = Math.max(0, Math.min(1, (sn[i] / c2 - 22) / 30)) * Math.max(0, Math.min(1, 1 - (sdv - 7) / 9)); /* sea = blue and smooth; a town is blue-grey but busy */ } for (let p = 0; p < 2; p++) { /* softened twice, so the haze has no blocky edge */ const o = sn.slice(); for (let by = 0; by < BH; by++) for (let bx = 0; bx < BW; bx++) { let v = 0, n2 = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const yy2 = by + dy, xx2 = bx + dx; if (yy2 >= 0 && yy2 < BH && xx2 >= 0 && xx2 < BW) { v += o[yy2 * BW + xx2]; n2++; } } sn[by * BW + bx] = v / n2; } }
        const sea8 = (x, y) => { const fx = Math.max(0, Math.min(BW - 1.001, x / 8 - 0.5)), fy = Math.max(0, Math.min(BH - 1.001, y / 8 - 0.5)), x0 = Math.floor(fx), y0b = Math.floor(fy), tx = fx - x0, ty2 = fy - y0b, v = (bx, by) => sn[by * BW + bx]; return (v(x0, y0b) * (1 - tx) + v(x0 + 1, y0b) * tx) * (1 - ty2) + (v(x0, y0b + 1) * (1 - tx) + v(x0 + 1, y0b + 1) * tx) * ty2; };
        for (let y = 0; y < hgt; y++) { const yy = y - HY, f = yy < 70 ? 0.97 : 0.97 * Math.max(0, 1 - (yy - 70) / 68), dk = yy >= 0 && yy < 6 ? 1 - 0.07 * (1 - yy / 6) : 1, land = yy < 0 ? 0.5 : 0.5 * Math.max(0, 1 - yy / 110); for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, al = Math.max(0, Math.min(1, (y - s2[x] + 1.5) / 3)); md[i + 3] = al * 255; const a2 = Math.max(land, f * sea8(x, y)); d[i] = 226 * dk; d[i + 1] = 244 * dk; d[i + 2] = 250 * dk; d[i + 3] = a2 * 255; } }
        q.save(); q.beginPath(); q.rect(0, yA, w, hgt); q.clip(); sq0.putImageData(id, 0, 0); q.globalCompositeOperation = 'source-atop'; q.drawImage(sm, 0, yA, w, hgt); sq0.putImageData(mk, 0, 0); q.globalCompositeOperation = 'destination-in'; q.drawImage(sm, 0, yA, w, hgt); q.restore(); sm.width = sm.height = 1; } catch (_) {}
      q.globalCompositeOperation = 'destination-out'; q.fillStyle = '#000'; for (const [x0, x1] of [[0, 420], [w, w - 420]]) { m = q.createLinearGradient(x0, 0, x1, 0); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(0.35, 'rgba(0,0,0,.8)'); m.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = m; q.fillRect(Math.min(x0, x1), 0, 420, 1024); } }
      for (const off of [-4096, 0, 4096]) g.drawImage(k, xc - w / 2 + off, 0); k.free(); edge();
      t.needsUpdate = true; };
    a.src = 'textures/pv' + (GD ? 0 : DI) + (!GD && DI === 5 ? '.webp' : '.jpg'); edge(); t.needsUpdate = true; };
  b.src = 'textures/pv_up.jpg'; rI.src = 'textures/range.webp';
  return t;
}
(() => {
'use strict';
// ---------- constants ----------
const W = 2.6;            // half road width (m)

const LEN = 1800;         // course length (m)
const EXTRA = 80;

const P = buildPath(DC.seed, LEN, EXTRA, DC.po || undefined);
window.__DIST = ['Monte', 'Livramento', 'Santa Luzia', 'Pena', 'Mercado', 'Zona Velha'];
const CRS = (() => { const out = [], pat = 'SSMSCSTSLF', PL = [['Largo da Fonte', 'Jardins do Monte', 'Caminho do Monte', 'Babosas', 'Quinta do Monte', 'Igreja do Monte'], ['Livramento', 'Caminho do Comboio', 'Travessa do Pico', 'Corujeira', 'Levada dos Tornos', 'Ladeira Nova'], ['Santa Luzia', 'Rua do Til', 'Calçada da Encarnação', 'Caminho de Ferro', 'Rua da Levada', 'Beco do Paiol'], ['Rua da Pena', 'Rua do Bom Jesus', 'Largo do Pelourinho', 'Rua das Hortas', 'Rua da Conceição', 'Travessa das Torres'], ['Mercado dos Lavradores', 'Rua Fernão de Ornelas', 'Rua do Visconde', 'Rua Latino Coelho', 'Rua do Hospital Velho', 'Largo do Mercado'], ['Rua de Santa Maria', 'Largo do Corpo Santo', 'Rua Dom Carlos', 'Travessa do Forte', 'Avenida do Mar', 'Praça do Povo']];
  let h = 7; const rnd = () => { h = (h * 16807 + 11) % 2147483647; return h / 2147483647; };
  for (let i = 0; i < 100; i++) { const d = Math.min(5, Math.floor(i / 17)), k = i === 99 ? 'L' : pat[i % 10], r = rnd(), r2 = rnd();
    let len = k === 'S' ? 250 + r * 90 : k === 'M' ? 400 + r * 120 : k === 'C' ? 300 + r * 80 : k === 'T' ? 330 + r * 100 : k === 'F' ? 430 + r * 90 : 700 + r * 260; if (i < 3) len = 250 + i * 45; if (i === 99) len = LEN;
    len = Math.round(len / 10) * 10; let a = i % 17 === 0 && d < 5 ? 0 : Math.round(Math.max(0, r2 * (LEN - len)) / 10) * 10; if (d === 5 && i >= 95) a = LEN - len; if (i === 99) a = 0;
    const diff = 0.62 + 0.5 * Math.pow(i / 79, 1.15) + (k === 'L' ? -0.04 : k === 'T' ? 0.04 : 0);
    out.push([i === 99 ? 'A Grande Descida' : PL[d][i % 6], a, a + len, +Math.min(1.32, diff).toFixed(3), { d, k }]); } return out; })();
let CI = 0, CA = CRS[0][1], CB = CRS[0][2];
const { N, px, py, pz, tx, tz, ka, rnd, R } = P;
/* the grand finale: the street comes down to the sea and runs out along a level pier (it used to carry on downhill until the deck was under water) */
if (GD) { const y0 = py.slice(); for (let i = 1656; i < py.length; i++) { const k = Math.max(0, Math.min(1, (i - 1655) / 70)), e = k * k * (3 - 2 * k); py[i] = py[i - 1] - Math.max(0, y0[i - 1] - y0[i]) * (1 - e) - 0.014 * e; } }

// ---------- helpers ----------
const _o = { x: 0, y: 0, z: 0, tx: 1, tz: 0, k: 0, slope: 0.09 };
function at(s, o = _o) {
  s = Math.max(0, Math.min(s, N - 1.001));
  const i = s | 0, f = s - i;
  o.x = px[i] + (px[i + 1] - px[i]) * f;
  o.y = py[i] + (py[i + 1] - py[i]) * f;
  o.z = pz[i] + (pz[i + 1] - pz[i]) * f;
  let a = tx[i] + (tx[i + 1] - tx[i]) * f, b = tz[i] + (tz[i + 1] - tz[i]) * f;
  const l = Math.hypot(a, b) || 1; o.tx = a / l; o.tz = b / l;
  o.k = ka[i]; o.slope = py[i] - py[i + 1];
  return o;
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const LD = { n: 0, tot: 57, tex: 1 }; const ldTick = () => { LD.n++; const b = document.getElementById('ldb'); if (b) b.style.width = Math.min(96, 6 + LD.n / LD.tot * 90) + '%'; };
THREE.DefaultLoadingManager.onStart = () => { LD.tex = 1; }; THREE.DefaultLoadingManager.onLoad = () => { LD.tex = 0; };
// ---------- renderer / scene ----------
const canvas = document.getElementById('c');
const LITE = (() => { try { return +localStorage.getItem('mtLite') > Date.now(); } catch (_) { return false; } })(); /* this phone ran out of graphics memory lately: smaller pictures for a week */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, LITE ? 1.4 : Math.max(1.4, Math.min(2.25, (() => { try { return +localStorage.getItem('mtSharp') || 1.75; } catch (_) { return 1.75; } })())))); /* starts at the sharpness this device managed last time */
// If the graphics chip gives up (phones take it away from a page left in the background, or when memory runs out) the screen used to stay black until the app was closed by hand. Now a card says so and the game comes back by itself, to the same level.
{ let gone = false, vis = performance.now(); document.addEventListener('visibilitychange', () => { vis = performance.now(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (gone) return; gone = true; const put = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} }; if (!document.hidden && performance.now() - vis > 4000) put('mtLite', Date.now() + 7 * 864e5);
    try { if (!S.home && S.state !== 'home') { put('mtCrs', CI); put('mtGo', 1); } } catch (_) { /* lost before the game was ready: it simply loads again */ }
    const el = document.createElement('div'); el.id = 'gfxlost'; let many = 0; try { const L = JSON.parse(sessionStorage.getItem('mtLost') || '[]').filter((t) => Date.now() - t < 240000); L.push(Date.now()); sessionStorage.setItem('mtLost', JSON.stringify(L)); many = L.length; } catch (_) {}
    const stuck = many > 2; /* three times in four minutes: stop going round in circles and let the player choose when */
    el.innerHTML = stuck ? '<h2>Your phone is short of memory</h2><p>Close a few other apps,<br>then carry on from here.</p><button type="button">Carry on</button>' : '<h2>One moment</h2><p>Your phone put the picture away.<br>Setting the street up again.</p>'; document.body.appendChild(el);
    const go = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {} location.reload(); }; if (stuck) el.querySelector('button').onclick = go; else if (document.hidden) document.addEventListener('visibilitychange', () => { if (!document.hidden) go(); }); else setTimeout(go, 1600); }); }
// Cut-out pictures (leaves, people, flower pots, petals) get smooth edges: the edge pixel covers part of the 4 samples instead of being all there or not at all.
// Leaves are also kept a little fuller with distance, where averaging used to thin them out.
const SOFTCUT = !!renderer.capabilities.isWebGL2;
if (SOFTCUT) {
  THREE.ShaderChunk.alphatest_fragment = `#ifdef ALPHATEST
  #ifdef SOFTCUT
    #ifdef USE_MAP
    { vec2 sz = vUv * vec2(textureSize(map, 0)), sx = dFdx(sz), sy = dFdy(sz); diffuseColor.a *= 1.0 + 0.11 * clamp(log2(max(max(dot(sx, sx), dot(sy, sy)), 1.0)), 0.0, 8.0); }
    #endif
    diffuseColor.a = clamp((diffuseColor.a - ALPHATEST) / max(fwidth(diffuseColor.a), 0.0001) + 0.5, 0.0, 1.0);
    if (diffuseColor.a < 0.02) discard;
  #else
    if (diffuseColor.a < ALPHATEST) discard;
  #endif
#endif`;
}
const softCut = (m) => { if (SOFTCUT && m && m.alphaTest > 0 && !m.transparent && !m.alphaToCoverage && (m.isMeshLambertMaterial || m.isMeshPhongMaterial || m.isMeshBasicMaterial || m.isMeshStandardMaterial)) { m.alphaToCoverage = true; m.defines = Object.assign({}, m.defines, { SOFTCUT: '' }); m.needsUpdate = true; } return m; };
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const maxAniso = renderer.capabilities.getMaxAnisotropy();
const scene = new THREE.Scene();
const HAZE = 0xd6dcdc;
scene.fog = new THREE.Fog(HAZE, 60, 1100);
/* v60: evening mist lies in the valley. Anything well below your eye and some way off is veiled in the haze colour, on top of the ordinary distance haze, so the lower town sits behind the near gardens in soft layers. Done once in the library's fog step, so houses, trees, land and road all take it alike */
if (!/nomist/.test(location.hash)) { const C = THREE.ShaderChunk; C.fog_pars_vertex = '#ifdef USE_FOG\n\tvarying float fogDepth;\n\tvarying float vMistH;\n#endif'; C.fog_vertex = '#ifdef USE_FOG\n\tfogDepth = - mvPosition.z;\n\tvMistH = dot( viewMatrix[ 1 ].xyz, mvPosition.xyz );\n#endif'; C.fog_pars_fragment = C.fog_pars_fragment.replace('varying float fogDepth;', 'varying float fogDepth;\n\tvarying float vMistH;'); C.fog_fragment = '#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, fogDepth );\n\t#endif\n\tfogFactor = 1.0 - ( 1.0 - fogFactor ) * ( 1.0 - smoothstep( 12.0, 80.0, - vMistH ) * ( 1.0 - exp( - fogDepth * 0.0042 ) ) * 0.6 );\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif'; }
{
  const c = document.createElement('canvas'); c.width = 4; c.height = 256;
  const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#5f9bd0'); gr.addColorStop(0.55, '#a9cbe6'); gr.addColorStop(1, '#e6e2d6');
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  scene.background = new THREE.CanvasTexture(c);
}
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(1900, 48, 32), new THREE.MeshBasicMaterial({ map: skyTexLate(Math.atan2((px[N] - px[0]) * 0.64 + (pz[N] - pz[0]) * 0.77, (pz[N] - pz[0]) * 0.64 - (px[N] - px[0]) * 0.77) + (+(location.hash.match(/ph=([-\d.]+)/) || [0, 0])[1]), /bk=1/.test(location.hash) || renderer.capabilities.maxTextureSize < 8192 ? 1 : 2), side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false /* v60: the backdrop is shown as painted, like the fog colour and the sky photo are, so its haze can match the fog exactly (tone mapping capped it at a dull mauve) */ })); { /* the painted sheet covers 34 degrees above the horizon to 11 below, the same scale up as across; above and below that the dome repeats the sheet's edge rows (clear at the top, plain ground at the bottom) */ const uv = skyDome.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 0.25 + (uv.getY(i) - 0.5) * 4); uv.needsUpdate = true; }
skyDome.renderOrder = -1; scene.add(skyDome); window.__skyDome = skyDome;
{ skyDome.material.blending = THREE.CustomBlending; /* v60: blended over the sky photo but drawn with the solid things, before the sea, so the sea runs on to its own far edge instead of being cut off where it passed through this dome (an angular edge 1.9 km out) */
  const pc = document.createElement('canvas'); pc.width = 4096; pc.height = 1024; const pg = pc.getContext('2d'), pt = new THREE.CanvasTexture(pc); pt.wrapS = THREE.RepeatWrapping; pt._live = 1; pt.generateMipmaps = false; pt.minFilter = THREE.LinearFilter;
  pg.fillStyle = '#b9d3ea'; pg.fillRect(0, 0, 4096, 1024);
  const pDome = new THREE.Mesh(new THREE.SphereGeometry(1950, 32, 16), new THREE.MeshBasicMaterial({ map: pt, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false })); pDome.renderOrder = -2; scene.add(pDome); window.__pDome = pDome;
  const IM = {}; let want = 'day';
  const wrapI = (im, sy, sh, dy, dh) => { /* whole photo once round, then the last 6% faded into a mirror of the first 6%: no seam where the sky wraps */ const nw = im.naturalWidth, ew = Math.round(nw * 0.06), dw = Math.round(4096 * 0.06); pg.drawImage(im, 0, sy, nw, sh, 0, dy, 4096, dh); const k = document.createElement('canvas'); k.width = dw; k.height = Math.max(1, Math.round(dh)); const q = k.getContext('2d'); q.translate(dw, 0); q.scale(-1, 1); q.drawImage(im, 0, sy, ew, sh, 0, 0, dw, k.height); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'destination-in'; const m = q.createLinearGradient(0, 0, dw, 0); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,1)'); q.fillStyle = m; q.fillRect(0, 0, dw, k.height); pg.drawImage(k, 4096 - dw, dy, dw, dh); };
  const paint = (k) => { const im = IM[k]; if (!im || !im.complete || !im.naturalWidth) return; if (im.naturalWidth >= 2000) { wrapI(im, 0, im.naturalHeight, 0, 528); wrapI(im, im.naturalHeight - 2, 2, 526, 498); if (k === 'gold') { /* v60: the sunset photo as it is (it was washed to lavender under a blue overlay); only the ground below the horizon is filled */ let gr = pg.createLinearGradient(0, 496, 0, 700); gr.addColorStop(0, 'rgba(240,178,120,0)'); gr.addColorStop(0.16, 'rgba(240,178,120,.9)'); gr.addColorStop(1, 'rgba(226,160,110,1)'); pg.fillStyle = gr; pg.fillRect(0, 440, 4096, 584); } pt.needsUpdate = true; return; } for (let i = 0; i < 4; i++) { pg.save(); if (i % 2) { pg.translate((i + 1) * 1024, 0); pg.scale(-1, 1); } else pg.translate(i * 1024, 0); pg.drawImage(im, 0, 0, 1024, 528); pg.drawImage(im, 0, im.naturalHeight - 2, im.naturalWidth, 2, 0, 526, 1024, 498); pg.restore(); } pt.needsUpdate = true; };
  window.__skyPhoto = (k) => { want = k; if (!IM[k]) { const im = new Image(); im.onload = () => { if (want === k) paint(k); }; im.src = 'textures/sky_' + k + '.jpg'; IM[k] = im; } else paint(k); };
  window.__skyPhoto('day'); }
const camera = new THREE.PerspectiveCamera(72, 1, 0.2, 5200);
camera.rotation.order = 'YXZ';
scene.add(camera);

scene.add(new THREE.HemisphereLight(0xe6f1ff, 0xb9a88c, 0.8));

const sun = new THREE.DirectionalLight(0xffe8c8, 1.32);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
const sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 34; sc.bottom = -34; sc.near = 1; sc.far = 160;
sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.09; window.__sunL = sun;
/* v60: half the walls are built with their surface direction pointing indoors. The shadow test then stepped INTO the wall instead of out of it, so every sunlit wall on that side of the street threw a faint striped shadow on itself. The step now always goes towards the sun, whichever way the wall was built */
{ const C = THREE.ShaderChunk, k = 'shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias'; if (C.shadowmap_vertex.indexOf(k) < 0) console.warn('shadow chunk changed'); C.shadowmap_vertex = C.shadowmap_vertex.replace(k, 'shadowWorldNormal * ( dot( shadowWorldNormal, vec3( directionalShadowMatrix[ i ][ 0 ].z, directionalShadowMatrix[ i ][ 1 ].z, directionalShadowMatrix[ i ][ 2 ].z ) ) > 0.0 ? -1.0 : 1.0 ) * directionalLightShadows[ i ].shadowNormalBias'); }
scene.add(sun); scene.add(sun.target);
const DOT = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'), gr = g.createRadialGradient(16, 16, 2, 16, 16, 15); gr.addColorStop(0, '#fff'); gr.addColorStop(0.7, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })();
const GLOW = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, 'rgba(255,255,255,.75)'); gr.addColorStop(0.5, 'rgba(255,255,255,.16)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const SUN_DIR = new THREE.Vector3(0.55, 0.78, 0.3).normalize();
const SUN_DAY = SUN_DIR.clone(), SUN_LOW = (() => { let hx = px[N] - px[0], hz = pz[N] - pz[0]; const l = Math.hypot(hx, hz) || 1; hx /= l; hz /= l; const a = 0.3, c = Math.cos(a), sn = Math.sin(a), e = 0.27; return new THREE.Vector3((hx * c - hz * sn) * Math.cos(e), Math.sin(e), (hz * c + hx * sn) * Math.cos(e)).normalize(); })();
const sunGlare = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); let gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,248,226,1)'); gr.addColorStop(0.03, 'rgba(255,236,190,.96)'); gr.addColorStop(0.07, 'rgba(255,204,132,.5)'); gr.addColorStop(0.2, 'rgba(255,172,94,.17)'); gr.addColorStop(0.55, 'rgba(255,150,80,.04)'); gr.addColorStop(1, 'rgba(255,140,70,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.globalCompositeOperation = 'lighter'; g.translate(128, 128); /* v60: a few broad, faint shafts of light that widen as they leave the sun. Before: fourteen hair-thin white needles that read as scratches across the sky */ for (let i = 0; i < 7; i++) { g.rotate(Math.PI * 2 / 7 + (i % 3) * 0.17); const len = 122 - (i % 4) * 14, hw = 9 + (i % 3) * 5, lg = g.createLinearGradient(0, 0, len, 0); lg.addColorStop(0, 'rgba(255,232,196,0)'); lg.addColorStop(0.12, 'rgba(255,232,196,.07)'); lg.addColorStop(0.5, 'rgba(255,224,180,.035)'); lg.addColorStop(1, 'rgba(255,220,170,0)'); g.fillStyle = lg; g.beginPath(); g.moveTo(4, -0.6); g.lineTo(len, -hw); g.lineTo(len, hw); g.lineTo(4, 0.6); g.fill(); }
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true })); sp.scale.set(620, 620, 1); sp.visible = false; sp.renderOrder = 0; scene.add(sp); return sp; })();

// ---------- procedural textures (PLACEHOLDER quality) ----------
function tex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = maxAniso;
  return t;
}

function speckle(g, w, h, n, amt) {
  for (let i = 0; i < n; i++) {
    const v = Math.random() < 0.5 ? 0 : 255;
    g.fillStyle = `rgba(${v},${v},${v},${Math.random() * amt})`;
    g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
}

/* v60: wall relief comes from a blurred copy of the photo, so fine detail cannot sparkle as the camera moves */
const softBump = (t) => { const c = document.createElement('canvas'); c.width = c.height = 256; const b = new THREE.CanvasTexture(c); b.wrapS = b.wrapT = THREE.RepeatWrapping; let n = 0; const go = () => { const im = t.image; if (!im || !im.width) { if (n++ < 400) setTimeout(go, 250); return; } const q = document.createElement('canvas'); q.width = q.height = 72; q.getContext('2d').drawImage(im, 0, 0, 72, 72); const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.drawImage(q, 0, 0, 256, 256); b.needsUpdate = true; }; go(); return b; };
const imgTex = (u) => {  const t = new THREE.TextureLoader().load(u); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = maxAniso; return t; };
const STEPS = []; /* where the doorsteps are: [side, from, to] */
const plCream = imgTex('textures/plaster_cream.jpg'), roadTex = imgTex('textures/' + DC.road[0]), bougTex = imgTex('textures/boug.jpg'), wBasalt = imgTex('textures/wall_basalt.jpg'), roofImg = imgTex('textures/roof.jpg'), wBlocks = imgTex('textures/wall_blocks.jpg'), wMossy = imgTex('textures/wall_mossy.jpg'), wRubble = imgTex('textures/wall_rubble.jpg'), wAzul = imgTex('textures/wall_azulejo.jpg'), plY = imgTex('textures/pl_yellow.jpg'), plP = imgTex('textures/pl_pink.jpg'), plG = imgTex('textures/pl_green.jpg'), plB = imgTex('textures/pl_blue.jpg'), plW = imgTex('textures/pl_white.jpg'), kerbTex = imgTex('textures/road_kerb.jpg'), plinthTex = imgTex('textures/wall_plinth.jpg');
roadTex.repeat.set(DC.road[1], DC.road[1] * (DC.yl ? 2 : 1)); /* tarmac: the grain is as long as it is wide */ const basaltMat = new THREE.MeshLambertMaterial({ map: wBasalt, side: THREE.DoubleSide });
const M = (map, extra) => new THREE.MeshLambertMaterial(Object.assign({ map, side: THREE.DoubleSide }, extra || {}));
/* v60: old lime plaster for bare walls and gable ends: uneven tone, rain streaks, grey bloom, and patches where it has come away from the basalt. They were one flat colour */
const plaster = (m) => { m.customProgramCacheKey = () => 'plaster'; m.onBeforeCompile = (sh) => { sh.uniforms.pNoise = { value: gNoiseTex }; sh.fragmentShader = 'uniform sampler2D pNoise;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  { vec4 a1 = texture2D(pNoise, vUv * 0.17 + 0.3), a2 = texture2D(pNoise, vUv * 0.83), a3 = texture2D(pNoise, vUv * 3.7); float st = texture2D(pNoise, vec2(vUv.x * 0.9 + a2.r * 0.05, vUv.y * 0.3)).g * 0.6 + texture2D(pNoise, vec2(vUv.x * 2.3, vUv.y * 0.5 + 0.4)).r * 0.4, lm = dot(diffuseColor.rgb, vec3(0.33));
    vec3 c = mix(diffuseColor.rgb, vec3(lm) * vec3(1.02, 0.99, 0.93), 0.2 + 0.35 * smoothstep(0.4, 0.7, a1.g)) * (0.78 + 0.42 * a1.r) * (0.9 + 0.2 * a3.r); c = mix(c, c * vec3(0.5, 0.47, 0.44), smoothstep(0.52, 0.72, st) * 0.34 * (0.4 + 0.9 * a2.g)); /* rain marks: broken and uneven. As long straight streaks they read as corrugated iron */
    float pt = a1.b * 0.0 + a1.r * 0.55 + a2.g * 0.45, br = smoothstep(0.61, 0.655, pt + (a3.r - 0.5) * 0.07) * 0.85, ed = smoothstep(0.59, 0.615, pt) * (1.0 - br); vec3 stn = vec3(0.17, 0.155, 0.145) * (0.5 + 1.3 * a3.g) + vec3(0.05, 0.045, 0.035) * smoothstep(0.55, 0.62, a2.r); c = mix(c * (1.0 + ed * 0.22), stn, br); diffuseColor.rgb = c; }`); }; return m; };
/* v60 ground: real grass (Poly Haven "Leafy Grass" and "Aerial Grass Rock", both CC0, graded greener). Close up you see blades and leaves 2.5 m a repeat; the same picture sampled twelve times larger varies the tone so the repeat does not show; further off it gives way to a mossy hillside picture. Before: a photo of tree tops stretched over the ground, which read as a green carpet. */
const lawnTex = imgTex('textures/grass_lawn.jpg'), farGTex = imgTex('textures/ground_far.jpg');
/* soft blotches, made once: red = big patches, green = middling patches, blue = fine speckle. Wraps round at the edges so it can repeat for ever without a seam */
const gNoiseTex = (() => { const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), im = g.createImageData(n, n), d = im.data, hh = (x, y, p, sd) => { x = ((x % p) + p) % p; y = ((y % p) + p) % p; let h = Math.imul(x * 374761393 + y * 668265263 + sd * 982451653 | 0, 1274126177); h ^= h >>> 15; return ((h >>> 0) % 65536) / 65536; }, vn = (x, y, p, sd) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), a = hh(xi, yi, p, sd), b = hh(xi + 1, yi, p, sd), cc = hh(xi, yi + 1, p, sd), e = hh(xi + 1, yi + 1, p, sd); return a + (b - a) * u + (cc - a) * v + (a - b - cc + e) * u * v; }, fb = (x, y, p, sd) => vn(x * p / n, y * p / n, p, sd) * 0.5 + vn(x * p * 2 / n, y * p * 2 / n, p * 2, sd + 1) * 0.27 + vn(x * p * 4 / n, y * p * 4 / n, p * 4, sd + 2) * 0.15 + vn(x * p * 8 / n, y * p * 8 / n, p * 8, sd + 3) * 0.08; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const k = (y * n + x) * 4; d[k] = fb(x, y, 4, 11) * 255; d[k + 1] = fb(x, y, 7, 29) * 255; d[k + 2] = fb(x, y, 32, 57) * 255; d[k + 3] = 255; } g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
/* every piece of ground is painted by where it is in the world, not by how its strip was laid, so the grass is the same size everywhere and never stretched */
/* v60 wind: one clock for everything that moves in the breeze (grass gusts, swaying trees and wall plants) */
const GT = { value: 0 }; window.__gT = GT;
/* v60 night sky: a moon over the bay with its glow, and real stars that twinkle. The night used to be a plain dark blue sheet over a plain dark blue sea. MOON is where you see it, MOON_L the (higher) direction its light falls from */
const [MOON, MOON_L] = [0.19, 0.6].map((e) => { const a = 0.24, l = Math.hypot(SUN_LOW.x, SUN_LOW.z) || 1, x = SUN_LOW.x / l, z = SUN_LOW.z / l, c = Math.cos(a), n = Math.sin(a); return new THREE.Vector3((x * c + z * n) * Math.cos(e), Math.sin(e), (z * c - x * n) * Math.cos(e)); }), NIGHT = new THREE.Group(); NIGHT.visible = false;
{ const n = 1100, P = new Float32Array(n * 3), A = new Float32Array(n * 3), h = (k) => { const x = Math.sin(k * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < n; i++) { const a = h(i + 0.1) * 6.2832, e = 0.03 + Math.pow(h(i + 0.37), 1.25) * 1.2, r = 1690; P.set([Math.sin(a) * Math.cos(e) * r, Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r], i * 3); A.set([Math.pow(h(i + 0.71), 7), h(i + 0.53), h(i + 0.91)], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aA', new THREE.BufferAttribute(A, 3)); const add = { depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }, U = { gT: GT, uD: { value: 1 }, uM: { value: MOON } };
  const st = new THREE.Points(g, new THREE.ShaderMaterial(Object.assign({ uniforms: U, vertexShader: `attribute vec3 aA; uniform float gT, uD; uniform vec3 uM; varying vec4 vC; void main() { vec3 d = normalize(position); float el = smoothstep(0.02, 0.2, d.y), nearM = 1.0 - smoothstep(0.93, 0.992, dot(d, uM)), tw = 0.7 + 0.3 * sin(gT * (2.0 + aA.y * 4.0) + aA.z * 40.0); vC = vec4(mix(vec3(0.72, 0.82, 1.0), vec3(1.0, 0.86, 0.68), step(0.78, aA.y)), (0.42 + 1.1 * aA.x) * el * tw * (0.25 + 0.75 * nearM)); gl_PointSize = (1.8 + 2.8 * aA.x) * uD; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: 'varying vec4 vC; void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(1.0, 0.25, r)); }' }, add))); st.onBeforeRender = (r) => { U.uD.value = r.getPixelRatio(); };
  const mg = new THREE.PlaneGeometry(2, 2), mm = new THREE.Mesh(mg, new THREE.ShaderMaterial(Object.assign({ uniforms: { n: { value: gNoiseTex }, uM: U.uM }, side: THREE.DoubleSide, vertexShader: 'uniform vec3 uM; varying vec2 vP; void main() { vP = position.xy; vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0), uM)), u = cross(uM, r); gl_Position = projectionMatrix * modelViewMatrix * vec4((uM + (r * position.x + u * position.y) * 0.36) * 1690.0, 1.0); }',
    fragmentShader: `uniform sampler2D n; varying vec2 vP; void main() { float r = length(vP) * 0.36, R = 0.03, d = smoothstep(R, R - 0.0016, r); vec2 q = vP * 0.36 / R; float sea = smoothstep(0.5, 0.66, texture2D(n, q * 0.16 + 0.37).r * 0.62 + texture2D(n, q * 0.42 + 0.1).g * 0.38), limb = sqrt(max(0.0, 1.0 - dot(q, q)));
      vec3 c = vec3(0.86, 0.8, 0.68) * (0.66 + 0.34 * limb) * (1.0 - 0.42 * sea) * (0.95 + 0.1 * texture2D(n, q * 1.7).b), h = vec3(0.5, 0.6, 0.86) * (0.34 * exp(-(r - R) * 34.0) + 0.17 * exp(-(r - R) * 9.0)) * (1.0 - smoothstep(0.2, 0.35, r)); gl_FragColor = vec4(mix(h, c, d), 1.0); }` }, add)));
  for (const m of [st, mm]) { m.frustumCulled = false; m.renderOrder = -0.95; NIGHT.add(m); } skyDome.add(NIGHT); window.__night = NIGHT; }
if (!/noclouds/.test(location.hash)) { /* v60: evening cloud hangs along the mountains and drifts slowly past the crags, as it does above Monte most afternoons. Each bank is one card on the far backdrop whose edges are made and unmade by moving noise, so it is always slowly changing shape */
  const inl = Math.atan2(px[N] - px[0], pz[N] - pz[0]) - 0.694 + Math.PI, P = [], A = [], B = [], I = [], C = [[-1.25, 3.6, 0.34, 0.022, 1], [-0.74, 5.6, 0.46, 0.026, 2], [-0.3, 3.4, 0.3, 0.02, 3], [0.06, 6.6, 0.5, 0.026, 4], [0.42, 4.2, 0.36, 0.022, 5], [0.86, 5.8, 0.44, 0.028, 6], [1.3, 3.6, 0.4, 0.02, 7], [1.62, 5, 0.3, 0.018, 8], [-1.66, 3.2, 0.36, 0.018, 9]];
  C.forEach(([a0, el, hw, hh, sd], k) => { for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(u, v, 0); A.push(a0, el / 57.2958, hw, hh); B.push(sd, inl); } I.push(k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aA', new THREE.Float32BufferAttribute(A, 4)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B, 2)); g.setIndex(I);
  const m = new THREE.ShaderMaterial({ uniforms: { gT: GT, gNoise: { value: gNoiseTex }, tint: { value: skyDome.material.color } }, side: THREE.DoubleSide, depthWrite: false, depthTest: false, toneMapped: false, blending: THREE.CustomBlending,
    vertexShader: `attribute vec4 aA; attribute vec2 aB; uniform float gT; varying vec2 vP, vS; varying float vF;
      void main() { float span = 3.7, a = mod(aA.x + gT * (0.0016 + 0.0004 * sin(aB.x * 2.4)) + span * 0.5, span) - span * 0.5; vP = position.xy; vS = vec2(aB.x, aA.z / aA.w); vF = smoothstep(1.85, 1.35, abs(a)); float f = aB.y - a - position.x * aA.z, e = aA.y + position.y * aA.w; gl_Position = projectionMatrix * modelViewMatrix * vec4(vec3(sin(f) * cos(e), sin(e), cos(f) * cos(e)) * 1700.0, 1.0); }`,
    fragmentShader: `uniform sampler2D gNoise; uniform float gT; uniform vec3 tint; varying vec2 vP, vS; varying float vF;
      void main() { vec2 q = vec2(vP.x * vS.y * 0.016, vP.y * 0.062) + vS.x * vec2(0.37, 0.61); float n = texture2D(gNoise, q + vec2(gT * 0.0011, 0.0)).r * 0.5 + texture2D(gNoise, q * 2.3 - vec2(gT * 0.0019, gT * 0.0007)).g * 0.3 + texture2D(gNoise, q * 5.1 + vec2(gT * 0.0012, -gT * 0.0014)).r * 0.2;
        float y = vP.y < 0.0 ? vP.y * 1.15 : vP.y, b = 1.0 - length(vec2(vP.x, y)), a = smoothstep(0.04, 0.62, b * 1.05 + (n - 0.5) * 1.9 * smoothstep(0.0, 0.3, b)) * smoothstep(0.0, 0.16, b) * 0.62 * vF; if (a < 0.004) discard;
        float l = smoothstep(-0.7, 0.75, vP.y + (n - 0.5) * 2.2); vec3 c = mix(vec3(0.48, 0.55, 0.68), vec3(1.0, 0.97, 0.9) * 1.12, l) * tint; gl_FragColor = vec4(c, a);
        #include <encodings_fragment>
      }` });
  const cm = new THREE.Mesh(g, m); cm.frustumCulled = false; cm.renderOrder = -0.9; skyDome.add(cm); window.__clouds = cm; }
const windify = (mat, amp, edge) => {  mat.customProgramCacheKey = () => 'wind' + (edge ? 1 : 0); mat.onBeforeCompile = (sh) => { sh.uniforms.gT = GT; sh.uniforms.wAmp = { value: amp }; if (edge) { sh.vertexShader = 'varying float vEdge;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  { /* the picture always reads left to right on both cards. With one of the two running the other way, a tree seen from the diagonal was a perfect mirror image of itself. A card turns its picture round only while it is edge-on and not drawn */
    vec4 ax = vec4(0.0, 0.0, 0.0, 1.0); vec3 tg = vec3(position.x, 0.0, position.z) * (uv.x > 0.5 ? 1.0 : -1.0);
    #ifdef USE_INSTANCING
    ax = instanceMatrix * ax; tg = mat3(instanceMatrix) * tg;
    #endif
    vec3 e = (modelViewMatrix * ax).xyz, t3 = mat3(modelViewMatrix) * tg, r3 = cross(e, mat3(viewMatrix) * vec3(0.0, 1.0, 0.0)); if (uv.x > 1.5) vEdge = 1.0; else { if (dot(t3, r3) < 0.0) vUv.x = 1.0 - vUv.x; vEdge = abs(dot(normalize(e), normalize(transformedNormal))); } }`).replace('#include <lights_lambert_vertex>', '#include <lights_lambert_vertex>\n  #ifdef DOUBLE_SIDED\n  vLightFront = max(vLightFront, vLightBack * 0.8); vLightBack = max(vLightBack, vLightFront * 0.8); /* leaves let the low sun through: a tree seen against the light glows, it does not go black */\n  #endif'); sh.fragmentShader = 'varying float vEdge;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  if (diffuseColor.a < 1.02 * (1.0 - smoothstep(0.32, 0.46, vEdge))) discard; /* as a card turns edge-on its leaves thin out and go, all of it together. */ /* a tree card seen edge-on is a dark smear, so it is dropped and the crossed one carries the tree */'); } sh.vertexShader = 'uniform float gT, wAmp;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  #ifdef USE_INSTANCING
    float wph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
  #else
    float wph = modelMatrix[3].x * 0.37 + modelMatrix[3].z * 0.23 + position.x * 0.21 + position.z * 0.17;
  #endif
  if (uv.x > 1.5) vUv.x = uv.x - 2.0; float wk = uv.y * uv.y * wAmp, wg = 0.6 + 0.4 * sin(gT * 0.31 + wph * 0.13);
  transformed.x += (sin(gT * 1.15 + wph) + 0.45 * sin(gT * 2.7 + wph * 1.7)) * wk * wg; transformed.z += cos(gT * 0.9 + wph * 1.3) * wk * 0.6 * wg;`); }; return mat; };
/* v60: grass tufts, seeding grass and wild flowers standing on the lawns and terrace tops. Positions come from their own hash, never from the level's seeded rnd() */
const CHIM = [], LITS = []; window.__chim = CHIM;
/* is this spot close to some other stretch of the road (not the stretch at index q)? Used so slopes and terraces below one stretch stop short of the street they would otherwise lie across */
let RG = null; const roadNear = (x, z, q, r) => { if (!RG) { RG = new Map(); for (let i = 0; i < N; i += 2) { const k = Math.floor(px[i] / 14) + ',' + Math.floor(pz[i] / 14); if (!RG.has(k)) RG.set(k, []); RG.get(k).push(i); } } const cx = Math.floor(x / 14), cz = Math.floor(z / 14), r2 = r * r; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const L = RG.get((cx + a) + ',' + (cz + b)); if (L) for (const i of L) if (Math.abs(i - q) > 45) { const dx = px[i] - x, dz = pz[i] - z; if (dx * dx + dz * dz < r2) return true; } } return false; };
const TUFTS = [], tuH = (n) => { const x = Math.sin(n * 91.345 + 7.7) * 43758.5453; return x - Math.floor(x); };
const tuftRow = (i0, i1, side, l0, l1, yOf, dens, fl, wild, ok) => {  for (let q = i0; q < i1; q++) { const n = Math.round(dens * 1.3 * (l1 - l0) + tuH(q * 3.1 + side) - 0.5); for (let k = 0; k < n; k++) { const h0 = q * 13.7 + k * 5.3 + side * 2.2, u = tuH(h0), lat = l0 + (l1 - l0) * u * (0.35 + 0.65 * u); if (ok && !ok(lat, q)) continue; const f = tuH(h0 + 1), drift = tuH(Math.floor(q / 9) * 7.1 + Math.floor(lat / 3) * 3.3 + side), pick = tuH(h0 + 2), v = pick < fl * (drift > 0.6 ? 1.7 : 0.3) ? (drift > 0.9 ? 3 : 2) : pick > (tuH(Math.floor(q / 5) * 3.7 + Math.floor(lat / 2.5) * 9.1 + side * 1.3) > (wild ? 0.5 : 0.66) ? 0.4 : 0.95) ? 1 : 0, h = (v === 0 ? 0.2 + 0.34 * tuH(h0 + 3) : v === 1 ? 0.36 + 0.72 * tuH(h0 + 3) * tuH(h0 + 3) : v === 2 ? 0.3 + 0.16 * tuH(h0 + 3) : 0.75 + 0.4 * tuH(h0 + 3)) * (wild ? 1.35 : 1); TUFTS.push([px[q] + tx[q] * f + tz[q] * side * (W + lat), yOf(q, lat) - 0.03, pz[q] + tz[q] * f - tx[q] * side * (W + lat), h, v, tuH(h0 + 4), q]); } } };
/* one maker for every photo tree: two crossed cards that sway and throw a moving shadow */
/* tree pictures are loaded once and shared by the roadside, the gardens and the hillside (each used to load its own copy) */
const TTX = {}, treeTex = (f) => { if (!TTX[f]) { TTX[f] = new THREE.TextureLoader().load('textures/' + f); TTX[f].encoding = THREE.sRGBEncoding; } return TTX[f]; };
const TCM = {}, treeMat = (f, em) => TCM[f] || (TCM[f] = (() => { const pt = treeTex(f), amp = f.indexOf('cyp') > 0 ? 0.05 : /palm|washing|banana/.test(f) ? 0.035 : 0.022; return { m: windify(new THREE.MeshLambertMaterial({ map: pt, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xffffff, emissive: em || (PALM[f] ? 0xb4aa96 : 0x6a6a6a) /* palms are nearly always seen against the evening sky */, emissiveMap: pt }), amp, 1), d: windify(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: pt, alphaTest: 0.5 }), amp) }; })());
/* the shape of a photo tree, one metre high: two crossed cards. Palms get a real round trunk, tapered and wrapped in the bark of the photo, and three cards for the crown. Trunk points carry their picture position + 2, which tells the shader they are solid.
   PALM: [middle of the trunk in the photo, lowest leaf, top of the trunk, [height, half width of the trunk] ...], all as shares of the photo */
const PALM = { 't2_washingtonia.webp': [0.4865, 0.66, 0.71, [[0, 0.118, 0.457], [0.03, 0.1, 0.457], [0.075, 0.072, 0.458], [0.16, 0.058, 0.461], [0.38, 0.035, 0.4676], [0.71, 0.026, 0.4865]]], 't2_canary_palm.webp': [0.51, 0.36, 0.53, [[0, 0.09, 0.507], [0.05, 0.072, 0.507], [0.085, 0.064, 0.507], [0.23, 0.045, 0.508], [0.38, 0.043, 0.51], [0.53, 0.044, 0.512]]] };
const TGE = {}, treeGeo = (f, wr) => TGE[f] || (TGE[f] = (() => { const p = [], u = [], nn = [], ix = [], P = PALM[f], nc = P ? 3 : 2, uc = P ? P[0] : 0.5, v0 = P ? P[1] : 0;
  for (let k = 0; k < nc; k++) { const a = k * Math.PI / nc, c = Math.cos(a), sn = Math.sin(a), n = p.length / 3; for (const [q, v] of [[0, v0], [1, v0], [0, 1], [1, 1]]) { const x = (q - uc) * wr; p.push(x * c, v, -x * sn); u.push(q, v); nn.push(sn, 0, c); } ix.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); }
  if (P) { const R = P[3], S1 = 9; for (let j = 0; j < R.length; j++) for (let m = 0; m <= S1; m++) { const a = m / S1 * 6.2832, sn = Math.sin(a), c = Math.cos(a); p.push(R[j][1] * wr * sn, R[j][0], R[j][1] * wr * c); u.push(2 + R[j][2] + R[j][1] * 0.86 * sn, Math.max(0.004, R[j][0])); nn.push(sn, 0.05, c); }
    const b = nc * 4; for (let j = 0; j < R.length - 1; j++) for (let m = 0; m < S1; m++) { const q = b + j * (S1 + 1) + m; ix.push(q, q + 1, q + S1 + 1, q + 1, q + S1 + 2, q + S1 + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; })());
const treeCard = (f, wr, h, x, y, z, rot, em) => { const T = treeMat(f, em), m = new THREE.Mesh(treeGeo(f, wr), T.m); m.scale.set(h, h, h); m.rotation.y = rot; m.castShadow = true; m.customDepthMaterial = T.d; m.position.set(x, y, z); scene.add(m); return m; };
const GSUN = { value: 1 }, GSX = (() => { const l = Math.hypot(SUN_LOW.x, SUN_LOW.z) || 1; return [SUN_LOW.x / l, SUN_LOW.z / l]; })(); window.__gSun = GSUN; /* the evening-shadow picture of the whole hillside (white = lit, black = in shadow); plain white until the town has been built */ const GSH = { value: (() => { const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1, THREE.RGBAFormat); t.needsUpdate = true; return t; })() }, GSR = { value: new THREE.Vector4(0, 0, 0, 0) };
const groundify = (mat, d0, d1, lush, terr) => {  const F = (v) => v.toFixed(4); mat.customProgramCacheKey = () => 'ground' + d0 + '_' + d1 + '_' + lush + (terr ? 't' : ''); /* without this, grounds with different settings silently shared one compiled shader */ mat.onBeforeCompile = (sh) => { sh.uniforms.gT = GT; sh.uniforms.farMap = { value: farGTex }; sh.uniforms.gNoise = { value: gNoiseTex }; sh.uniforms.gSun = GSUN; sh.uniforms.shMap = GSH; sh.uniforms.shR = GSR; sh.vertexShader = 'uniform vec4 shR; varying vec2 vGX, vGS; varying float vGH; varying vec3 vGN;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n  vec4 gwp = modelMatrix * vec4(transformed, 1.0); vGH = gwp.y; vGS = (gwp.xz - shR.xy) * shR.zw; vGX = gwp.xz; vGN = dot(normal, normal) < 0.01 ? vec3(0.0, 1.0, 0.0) : mat3(modelMatrix) * normal;'); sh.fragmentShader = 'uniform sampler2D farMap, gNoise, shMap; uniform float gSun, gT; varying vec2 vGX, vGS; varying float vGH; varying vec3 vGN;\n' + sh.fragmentShader.replace('#include <map_fragment>', `
  #ifdef USE_MAP
    /* height is folded into the mapping, so a steep bank is textured at true scale. The fold always leans away from the slope: folded towards it, a hillside of about 50 degrees smeared into long streaks */
    vec3 gNm = normalize(vGN); if (gNm.y < 0.0) gNm = -gNm; vec2 gFd = vec2(0.62, 0.47); if (dot(gNm.xz, gFd) / max(gNm.y, 0.2) + (texture2D(gNoise, vGX * 0.11).b - 0.5) * 0.3 > 0.2) gFd = -gFd; vec2 vGW = vGX + vGH * gFd;
    vec3 gN = texture2D(gNoise, vGX * 0.0041).rgb, gN2 = texture2D(gNoise, vec2(vGX.y, -vGX.x) * 0.0173 + 0.37).rgb;
    /* gusts of wind run across the grass: where one passes the blades lean over, so the surface slides a little and catches the light */
    vec2 gwv = vGX * 0.013 - vec2(0.8, 0.6) * gT * 0.085; float gust = smoothstep(0.42, 0.78, texture2D(gNoise, gwv).g * 0.62 + texture2D(gNoise, gwv * 3.3 + 0.4).g * 0.38), grip = sin(dot(vGW, vec2(0.8, 0.6)) * 1.9 - gT * 3.2) * 0.5 + 0.5;
    vec2 gV = vGW + vec2(0.8, 0.6) * (gust * (0.1 + 0.05 * grip));
    vec3 gA = texture2D(map, gV * 0.41).rgb, gB = texture2D(map, vec2(gV.y, -gV.x) * 0.127 + 0.29).rgb, gFar = texture2D(farMap, vGW * 0.031).rgb * 1.3;
    #ifdef USE_FOG
      float gd = fogDepth;
    #else
      float gd = 10.0;
    #endif
    float gk = smoothstep(${F(d0)}, ${F(d1)}, gd), gp = smoothstep(0.36, 0.62, gN.r * 0.6 + gN2.g * 0.4), gq = smoothstep(0.42, 0.66, gN.g * 0.55 + gN2.r * 0.45);
    vec3 gNear = mix(gA, gB * 1.04, 0.3 + 0.4 * smoothstep(5.0, 28.0, gd));
    float gc = dot(texture2D(map, vGW * 0.083 + 0.21).rgb, vec3(0.333)) * 0.75 + dot(texture2D(map, vec2(vGX.y, vGX.x) * 0.031 + 0.6).rgb, vec3(0.333)) * 0.45 + texture2D(gNoise, vGW * 0.093 + 0.21).b * 0.22, gfl = texture2D(gNoise, vGW * 0.83 + 0.5).b, gfd = 1.0 - smoothstep(9.0, 34.0, gd);
    gNear *= mix(vec3(0.62, 0.78, 0.6), vec3(1.12, 1.06, 0.8), gp); gNear = mix(gNear, gNear * vec3(1.25, 1.04, 0.6), gq * ${F(1 - lush * 0.7)} * 0.6); gNear *= 0.52 + 0.95 * smoothstep(0.42, 0.86, gc);
    gNear = mix(gNear, vec3(1.0, 0.97, 0.86), smoothstep(0.77, 0.8, gfl) * gfd * gp * ${F(lush)} * 0.8); gNear = mix(gNear, vec3(0.95, 0.74, 0.16), smoothstep(0.2, 0.17, gfl) * gfd * gq * 0.7);
    gFar = mix(gFar, vec3(dot(gFar, vec3(0.3, 0.5, 0.2))) * vec3(0.9, 1.0, 0.82), 0.3) * 0.84; gFar *= mix(vec3(0.66, 0.8, 0.7), vec3(1.14, 1.06, 0.86), gp) * (0.74 + 0.5 * gN2.g) * (0.72 + 0.56 * smoothstep(0.42, 0.86, gc));
    gNear *= 1.0 + gust * (0.1 + 0.08 * grip) * vec3(1.0, 0.98, 0.7); gFar *= 1.0 + gust * 0.1;
    vec3 gCol = mix(gNear, gFar, gk);
    ${terr ? `/* v60: the far slopes are worked land: stone-walled terraces following the height of the hill, in plots of banana, vine, cane and red tilled earth, as on the real island. Only on the far hillside (beyond about 110 m): closer in, painted lines read as ditches, so near terraces need real steps */
    { float tq = vGH / 3.6 + (gN.b - 0.5) * 0.4, tfr = fract(tq), tid = floor(tq), plot = floor(texture2D(gNoise, vGX * 0.0057 + 0.13).b * 5.0), th = fract(sin(tid * 12.9898 + plot * 78.233) * 43758.5453);
      float tfade = smoothstep(110.0, 240.0, gd) * smoothstep(0.3, 0.42, texture2D(gNoise, vGX * 0.0023 + 0.71).r * 0.65 + gN.g * 0.35);
      vec3 tcol = th < 0.3 ? gCol * vec3(0.66, 0.92, 0.6) : th < 0.52 ? gCol * vec3(1.2, 1.1, 0.66) : th < 0.68 ? mix(gCol, vec3(0.5, 0.29, 0.19), 0.62) : th < 0.8 ? gCol * vec3(0.9, 1.08, 0.74) : gCol;
      tcol *= 0.88 + 0.12 * step(0.5, fract(tfr * 6.0 + gN2.r));
      tcol = mix(tcol, vec3(0.25, 0.22, 0.2) * (0.75 + 0.5 * gN2.r), 1.0 - smoothstep(0.1, 0.17, tfr)); tcol *= 1.0 + 0.22 * smoothstep(0.17, 0.2, tfr) * (1.0 - smoothstep(0.2, 0.3, tfr));
      gCol = mix(gCol, tcol, tfade); }` : ''}
    /* v60: steep ground is drawn from the side as well as from above. Seen only from above, a steep hillside smeared the grass and its shadows into long dark streaks; now it shows rock and scrub at true scale */
    vec3 gP = vec3(vGX.x, vGH, vGX.y); float steep = 1.0 - smoothstep(0.58, 0.84, abs(gNm.y));
    if (steep > 0.01) { vec3 gR = (texture2D(farMap, gP.zy * 0.043 + 0.13).rgb * abs(gNm.x) + texture2D(farMap, gP.xy * 0.043 + 0.57).rgb * abs(gNm.z)) / (abs(gNm.x) + abs(gNm.z) + 0.001); float gRl = dot(gR, vec3(0.333)); gR = mix(gR, vec3(gRl) * vec3(1.24, 1.02, 0.8), 0.5) * (0.85 + 0.6 * gN2.g) * 1.25; gCol = mix(gCol, gR, steep * 0.85); }
    /* v60: patches a few metres across of longer, darker grass, so a lawn or slope is never one even sheet; in the evening the greens go deeper and more olive, as real hillsides do in low sun; at night they drop right back */
    { float gm = smoothstep(0.34, 0.7, texture2D(gNoise, vGX * 0.047 + 0.11).r * 0.6 + texture2D(gNoise, vec2(vGX.y, -vGX.x) * 0.131 + 0.3).g * 0.4);
      gCol *= mix(vec3(0.6, 0.72, 0.58), vec3(1.06, 1.03, 0.92), gm); gCol *= mix(vec3(1.0), vec3(0.86, 0.83, 0.7), smoothstep(0.6, 0.95, gSun)) * mix(0.5, 1.0, smoothstep(0.25, 0.5, gSun)); }
    /* long evening shadows raking across the grass, lying the way the sun points */
    vec2 gs = vec2(dot(vGX, vec2(${F(-GSX[1])}, ${F(GSX[0])})), dot(vGX, vec2(${F(GSX[0])}, ${F(GSX[1])})));
    float gsh = smoothstep(0.47, 0.6, texture2D(gNoise, gs * vec2(0.021, 0.0068)).g * 0.74 + texture2D(gNoise, gs * vec2(0.085, 0.027) + 0.3).g * 0.26) * gSun;
    gCol *= mix(vec3(1.08, 1.03, 0.9), vec3(0.5, 0.6, 0.72), gsh * 0.75 * smoothstep(0.72, 0.95, gNm.y));
    /* the long shadows of the houses and trees of the town, at golden hour only */
    gCol *= mix(vec3(1.0), mix(vec3(0.44, 0.52, 0.7), vec3(1.0), max(texture2D(shMap, vGS).r, steep * 0.7)), smoothstep(0.6, 0.95, gSun));
    gCol *= mix(vec3(0.6, 0.7, 0.86), vec3(1.0), smoothstep(0.2, 0.6, gSun));
    diffuseColor.rgb *= gCol;
  #endif`); }; return mat; };
const wallMats = [M(wRubble), M(plW), M(plY), M(plP), M(plG), M(plB), M(wAzul), M(plCream)];
const mossyMat = M(wMossy), blocksMat = M(wBlocks), grassMat = groundify(M(lawnTex, { color: 0x9db09a }), 22, 120, 0.8), slopeMat = groundify(M(lawnTex, { color: 0x8a9c84 }), 16, 90, 0.2), kerbMat = M(kerbTex, { color: 0xd0d0d0 }), slopeFarMat = groundify(new THREE.MeshBasicMaterial({ map: lawnTex, color: new THREE.Color(0.74, 0.8, 0.72), side: THREE.DoubleSide }), 14, 90, 0.1) /* v60: the long drop below a roadside lawn is painted like the hillside it runs into (unlit, evening shade), so no dark band shows where the two meet */;
/* v60: worked terraces below the road: plots of banana, turned red earth with young rows, and vines, between dry-stone walls */
const rowTex = (base, draw) => { const t = tex(256, 256, (g, w, h) => { let sd = 5; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647; g.fillStyle = base; g.fillRect(0, 0, w, h); draw(g, r); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const earthTex = rowTex('#64402f', (g, r) => { for (let y = 0; y < 256; y++) { const f = Math.sin(y / 256 * 6.2832 * 5 - 1.5708) * 0.5 + 0.5; g.fillStyle = 'rgba(' + (f > 0.5 ? '150,104,78,' + ((f - 0.5) * 0.4).toFixed(3) : '30,16,10,' + ((0.5 - f) * 0.9).toFixed(3)) + ')'; g.fillRect(0, y, 256, 1); } for (let k = 0; k < 5200; k++) { const c = r(); g.fillStyle = 'rgba(' + (c < 0.45 ? '52,30,20' : c < 0.9 ? '164,104,74' : '120,112,100') + ',' + (0.08 + r() * 0.2) + ')'; g.fillRect(r() * 256, r() * 256, 1 + r() * 3.5, 1 + r() * 2.5); } });
const terMats = [slopeMat, groundify(M(lawnTex, { color: 0x6d8a5c }), 16, 90, 0.2), ((m) => { m.customProgramCacheKey = () => 'soil'; m.onBeforeCompile = (sh) => { sh.uniforms.gSun = GSUN; sh.fragmentShader = 'uniform float gSun;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  diffuseColor.rgb *= mix(0.45, 1.0, smoothstep(0.25, 0.5, gSun)); /* tilled soil drops back at night like the grass beside it */'); }; return m; })(M(earthTex, { color: 0xb4a69c })), groundify(M(lawnTex, { color: 0x7f9468 }), 16, 90, 0.2)], BANS = [];
const roadMat = new THREE.MeshPhongMaterial({ map: roadTex, color: DC.road[2], bumpMap: roadTex, bumpScale: DC.yl ? 0.011 : 0.045 /* tarmac is flat; at full strength it looked like leather under the lamps */, shininess: 18, specular: 0x2c2218, side: THREE.DoubleSide });
/* v60: the road is polished by a century of sledge runners, so it catches the low sun: a soft path of light runs down the cobbles towards the sun. It is worked out from the smooth road surface, not the bumpy one, so it glows steadily and does not sparkle; stones shine, the joints between them do not, and shadows cut it */
/* v60: streets just after rain. The stone darkens, water lies in the dips, and the road mirrors the street. The mirror is the picture drawn a moment ago: from each wet spot the reflected line of sight is followed to the house fronts beside the road (or to the sled), and whatever the last picture showed there is laid on the road. One small extra copy per picture, nothing is drawn twice */
const WETU = { gWet: { value: 0 }, gPrev: { value: null }, gPok: { value: 0 }, gPVP: { value: new THREE.Matrix4() }, gSl: { value: new THREE.Vector3(0, -999, 0) }, gSf: { value: new THREE.Vector3(0, 0, 1) }, gWt: { value: 0 }, gWk: { value: new THREE.Vector4(0.24, 0.6, 2.2, 0.74) } }; window.__wet = WETU;
const roadLook = (mat, rp, tar) => { mat.customProgramCacheKey = () => 'road3' + (tar ? 'T' : ''); mat.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, WETU); sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n  vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;'); sh.fragmentShader = sh.fragmentShader.replace('#include <bumpmap_pars_fragment>', THREE.ShaderChunk.bumpmap_pars_fragment.replace(/texture2D\( bumpMap, ([^)]*) \)/g, 'texture2D( bumpMap, $1, 1.35 )')); /* the relief is read a step softer than the picture: the photo's own grain stood up as grit on every stone, and glittered as it went by */ sh.uniforms.gNoise = { value: gNoiseTex }; sh.uniforms.rRep = { value: rp }; sh.uniforms.gSun = GSUN;
  sh.fragmentShader = 'uniform sampler2D gNoise, gPrev; uniform mat4 gPVP; uniform vec3 gSl, gSf; uniform vec4 gWk; uniform float rRep, gSun, gWet, gPok, gWt; varying vec3 vWP; float rPol, wPud = 0.0;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  { /* wear and dirt: the middle of the road and two wandering runner lines are rubbed smooth and pale; grit, damp and moss gather along the kerbs; the whole surface shifts in tone every few metres, as an old street does */
    float rLat = vUv.x / rRep * 1.5 - ${(+W).toFixed(2)}, rAl = vUv.y / rRep * ${tar ? '1.5' : '3.0'}; vec3 n1 = texture2D(gNoise, vec2(rAl * 0.0043, rLat * 0.011 + 0.2)).rgb, n2 = texture2D(gNoise, vec2(rAl * 0.021, rLat * 0.031 + 0.6)).rgb, n3 = texture2D(gNoise, vec2(rAl * 0.11, rLat * 0.13)).rgb;
    float rc = (n1.r - 0.5) * 2.4, ln = exp(-pow((abs(rLat - rc) - 0.44) / 0.17, 2.0)), ln2 = exp(-pow((abs(rLat + rc * 0.7 + 0.25) - 0.44) / 0.2, 2.0)); rPol = clamp(exp(-pow(rLat / 1.75, 4.0)) * (0.35 + 0.5 * n2.g) + (ln * 0.6 + ln2 * 0.42) * (0.55 + 0.7 * n2.r), 0.0, 1.0);
    float ed = smoothstep(${(W - 0.95).toFixed(2)}, ${(W - 0.05).toFixed(2)}, abs(rLat) + (n2.b - 0.5) * 0.9 + (n3.g - 0.5) * 0.35);
    diffuseColor.rgb *= mix(vec3(0.84), vec3(1.22, 1.19, 1.13), rPol) * (0.84 + 0.34 * n1.g) * (0.93 + 0.14 * n3.r); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.62, 0.63, 0.5) + vec3(0.006, 0.008, 0.002), ed * 0.85);
    ${tar ? `/* v60: an old town tarmac street. Sun-bleached grey, squares and long trenches dug up and filled in with newer tar, black sealed cracks, fine crazing, tyre-dark lanes and a drip line down the middle */
    float pxL = fwidth(rLat), pxA = fwidth(rAl), px1 = max(pxL, pxA) + 0.004, gr = dot(diffuseColor.rgb, vec3(0.333)); diffuseColor.rgb = mix(vec3(gr), diffuseColor.rgb, 0.5) * vec3(1.62, 1.57, 1.5); diffuseColor.rgb = diffuseColor.rgb * 0.72 + vec3(0.034, 0.033, 0.032);
    vec2 wb = (n3.rg - 0.5) * 0.09; float seal = 0.0;
    for (int k = 0; k < 2; k++) { float cl = k == 0 ? 11.0 : 17.0, ci = floor(rAl / cl + float(k) * 0.37), hA = fract(sin(ci * 12.99 + float(k) * 7.1) * 43758.5), hB = fract(sin(ci * 78.23 + float(k) * 3.7) * 24634.6), hC = fract(sin(ci * 37.7 + float(k) * 1.9) * 15731.7);
      if (hA < 0.72) { vec2 pc = vec2(rLat - (hB - 0.5) * 3.4, rAl - (ci - float(k) * 0.37 + 0.3 + 0.4 * hC) * cl) + wb, hs = vec2(0.38 + 0.75 * hC, 0.5 + 1.7 * fract(hB * 7.3)); vec2 q2 = abs(pc) - hs; float d2 = max(q2.x, q2.y), inn = 1.0 - smoothstep(-px1, px1, d2); float tn = fract(hC * 9.7); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.333))) * mix(vec3(0.52, 0.53, 0.56), vec3(1.22, 1.17, 1.08), tn) , inn * 0.8); seal = max(seal, (1.0 - smoothstep(0.004, 0.014 + px1 * 0.9, abs(d2))) * (0.2 + 0.7 * n3.b)); } }
    { float ti = floor(rAl / 64.0), hT = fract(sin(ti * 51.7) * 9731.3), tl = (hT - 0.5) * 2.6 + (n1.b - 0.5) * 0.35, ta = fract(rAl / 64.0) * 64.0, d2 = max(abs(rLat - tl + wb.x) - 0.27, abs(ta - 30.0) - 13.0 - 10.0 * hT); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.66, 0.67, 0.7), 1.0 - smoothstep(-px1, px1, d2)); seal = max(seal, (1.0 - smoothstep(0.004, 0.014 + px1 * 0.9, abs(d2))) * (0.25 + 0.5 * n3.b)); }
    { vec3 c1 = texture2D(gNoise, vec2(rAl * 0.028, 0.37)).rgb, c2 = texture2D(gNoise, vec2(rAl * 0.19, 0.71)).rgb, c3 = texture2D(gNoise, vec2(rLat * 0.23, floor(rAl / 7.0) * 0.137)).rgb;
      float c4 = texture2D(gNoise, vec2(rAl * 0.93, 0.13)).r, dl = abs(rLat - (c1.r - 0.5) * 6.4 - (c2.r - 0.5) * 0.5 - (c4 - 0.5) * 0.14), on = smoothstep(0.5, 0.56, c1.g) * smoothstep(0.3, 0.42, n3.b); float wv = 0.35 + 1.1 * n3.g; seal = max(seal, (1.0 - smoothstep(0.001, 0.007 * wv + pxL * 0.8, dl)) * on * clamp(0.012 / (pxL + 0.001), 0.25, 0.8) * wv); float dt = abs(fract(rAl / 7.0) * 7.0 - 3.5 - (c3.r - 0.5) * 1.6); seal = max(seal, (1.0 - smoothstep(0.001, 0.007 * wv + pxA * 0.8, dt)) * smoothstep(0.5, 0.56, c3.g) * clamp(0.02 / (pxA + 0.001), 0.1, 0.65)); }
    float cz = smoothstep(0.55, 0.68, n2.r * 0.6 + n1.b * 0.4), cn = abs(n3.r - 0.5) + abs(texture2D(gNoise, vec2(rAl, rLat) * 0.31).g - 0.5) * 0.7; diffuseColor.rgb *= 1.0 - 0.5 * cz * (1.0 - smoothstep(0.02, 0.07, cn));
    diffuseColor.rgb *= 1.0 - 0.13 * exp(-pow((abs(rLat) - 0.95) / 0.42, 2.0)) * (0.4 + n2.b) - 0.16 * exp(-pow(rLat / 0.2, 2.0)) * smoothstep(0.35, 0.7, n2.g);
    seal = clamp(seal, 0.0, 1.0); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.02, 0.02, 0.021), seal * 0.8); rPol = clamp(rPol * 0.55 + seal * 0.7, 0.0, 1.0);` : ''}
    if (gWet > 0.001) { /* wet stone: darker and deeper in colour; water lies along the kerbs, in the runner dips and in patches */
      float pk = n2.b * 0.42 + n1.b * 0.3 + n3.r * 0.16 + 0.12 * exp(-pow((abs(rLat) - ${(W - 0.3).toFixed(2)}) / 0.3, 2.0)); wPud = smoothstep(0.47, 0.53, pk) * gWet; float hal = smoothstep(0.40, 0.47, pk);
      vec3 wc = diffuseColor.rgb * gWk.w * mix(vec3(1.0, 0.97, 0.94), vec3(0.66, 0.66, 0.68), hal * 0.6 + wPud * 0.4); diffuseColor.rgb = mix(diffuseColor.rgb, wc, gWet); rPol = mix(rPol, 0.6 + 0.4 * wPud, gWet); } }`).replace('#include <encodings_fragment>', `#include <encodings_fragment>
  if (gWet > 0.001 && gPok > 0.5) { float nr = 1.0 - smoothstep(9.0, 20.0, distance(vWP, gSl)); vec3 wV = normalize(vViewPosition), gN = normalize(vNormal); gN *= sign(dot(gN, wV)); vec3 I = normalize(vWP - cameraPosition);
    vec2 rp1 = texture2D(gNoise, vWP.xz * 0.9 + gWt * vec2(0.05, 0.03)).rg - 0.5; vec3 wn = normalize(mix(gN, normal, (1.0 - wPud) * 0.1)); wn = normalize((vec4(wn, 0.0) * viewMatrix).xyz + vec3(rp1.x, 0.0, rp1.y) * 0.02 * wPud);
    float c0 = max(dot(-I, wn), 0.02); vec3 R = reflect(I, wn), dx = dFdx(vWP), dy = dFdy(vWP); vec3 gw = normalize((vec4(gN, 0.0) * viewMatrix).xyz), r1 = cross(dy, gw), r2 = cross(gw, dx); /* across the street, found from the side to side picture coordinate only: the lengthwise one is a big number and its rounding showed up as grain */ vec3 la = normalize((r1 * dFdx(vUv.x) + r2 * dFdy(vUv.x)) * sign(dot(dx, r1)) + 1e-9); { vec3 lf = normalize(cross(gw, gSf)); la = normalize(mix(la, lf * sign(dot(lf, la) + 1e-6), nr)); } /* close by, the toboggan's own heading is smoother than anything read from neighbouring dots */
    float rl = dot(R, la), lt = vUv.x / rRep * 1.5 - ${(+W).toFixed(2)}, tt = clamp((${(W + 0.45).toFixed(2)} - (rl > 0.0 ? lt : -lt)) / max(abs(rl), 1e-3), 0.3, 70.0), bl = mix(0.018, 0.003, wPud);
    vec3 hp = vWP + R * tt; vec4 q = gPVP * vec4(hp, 1.0); if (q.w < 6.0) q = gPVP * vec4(hp + gSf * (6.0 - q.w), 1.0); /* a house front beside or behind you: take the same height a little further on, where it was in the picture */
    vec2 su = q.xy / max(q.w, 0.01) * 0.5 + 0.5; su.x = clamp(1.0 - abs(1.0 - abs(su.x)), 0.0, 1.0); float ov = smoothstep(0.9, 1.6, su.y); su.y = min(su.y, 0.985 - 0.06 * ov); bl += 0.012 * ov;
    vec3 rc = texture2D(gPrev, su).rgb * 0.36 + (texture2D(gPrev, su + vec2(0.0, bl)).rgb + texture2D(gPrev, su - vec2(0.0, bl)).rgb) * 0.2 + (texture2D(gPrev, su + vec2(0.0, bl * 2.3)).rgb + texture2D(gPrev, su - vec2(0.0, bl * 2.3)).rgb) * 0.12;
    float ts = dot(gSl - vWP, gSf) / (dot(R, gSf) + 1e-5); if (ts > 0.05 && ts < tt) { /* the men, the sled and its riders mirrored under it */ vec3 hs = vWP + R * ts - gSl; vec3 sr = vec3(gSf.z, 0.0, -gSf.x); float sb = smoothstep(1.2, 0.85, abs(dot(hs, sr))) * smoothstep(2.1, 1.7, hs.y) * smoothstep(-0.35, 0.0, hs.y);
      if (sb > 0.0) { q = gPVP * vec4(vWP + R * ts, 1.0); su = clamp(q.xy / max(q.w, 0.01) * 0.5 + 0.5, 0.0, 1.0); rc = mix(rc, texture2D(gPrev, su).rgb * 0.5 + (texture2D(gPrev, su + vec2(0.0, bl)).rgb + texture2D(gPrev, su - vec2(0.0, bl)).rgb) * 0.25, sb); } }
    float f0 = mix(gWk.x, gWk.y, wPud) * (1.0 - 0.55 * smoothstep(0.4, 0.8, c0)) /* looking straight down into water you see the stones, not the sky */, fr = f0 + (1.0 - f0) * pow(1.0 - c0, gWk.z); gl_FragColor.rgb = mix(gl_FragColor.rgb, rc, clamp(gWet * fr * mix(0.75, 1.0, wPud), 0.0, 0.94)); }`).replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
  #ifdef USE_FOG
  { /* polished stone mirrors the bright evening sky at the end of the street: a soft sheen that grows towards the distance, broken by every joint. In shade this is what keeps the road from being one dark sheet */
    vec3 qV = normalize(vViewPosition), qN = normalize(vNormal); qN *= sign(dot(qN, qV)); qN = normalize(mix(qN, normal, 0.3)); float fr = pow(1.0 - max(dot(qN, qV), 0.0), 4.0), st = smoothstep(0.08, 0.42, dot(diffuseColor.rgb, vec3(0.5)));
    reflectedLight.indirectSpecular += fogColor * fr * (0.1 + 0.62 * rPol) * (0.25 + 0.75 * st) * mix(0.35, 0.85, gSun);
    /* sunlit house fronts throw warm light down onto the shaded street */ float rB = texture2D(gNoise, vec2(vUv.y / rRep * ${tar ? '0.025' : '0.05'}, 0.43)).g; reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.0, 0.76, 0.5) * gSun * (0.16 + 0.5 * smoothstep(0.35, 0.7, rB)) * (0.75 + 0.5 * rPol)${tar ? ' * 0.6' : ''}; }
  #endif
  #if NUM_DIR_LIGHTS > 0
  { vec3 rN = normalize(vNormal); rN *= sign(dot(rN, normalize(vViewPosition))); vec3 rH = normalize(directLight.direction + normalize(vViewPosition)); float rG = pow(max(dot(rN, rH), 0.0), 90.0) * 0.36 + pow(max(dot(rN, rH), 0.0), 14.0) * 0.07, rL = smoothstep(0.1, 0.5, dot(diffuseColor.rgb, vec3(0.5)));
    reflectedLight.directSpecular += directLight.color * rG * (0.2 + 0.8 * rL); }
  #endif`); }; return mat; };
roadLook(roadMat, DC.road[1], !!DC.yl);


// ---------- ribbon geometry builder ----------
const buckets = new Map();
function bucket(m) { if (!buckets.has(m)) buckets.set(m, { p: [], u: [], i: [] }); return buckets.get(m); }
function strip(b, i0, i1, pairFn) {
  for (let i = i0; i <= i1; i++) {
    const n = b.p.length / 3;
    const pr = pairFn(i);
    b.p.push(pr[0], pr[1], pr[2], pr[5], pr[6], pr[7]);
    b.u.push(pr[3], pr[4], pr[8], pr[9]);
    if (i > i0) b.i.push(n - 2, n - 1, n, n - 1, n + 1, n);
  }
}
function flush() {
  for (const [m, b] of buckets) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2));
    g.setIndex(b.i); g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = !(m === grassMat || m === slopeMat || m === slopeFarMat); /* v60: grass takes shadows but does not throw them: with the sun this low it shadowed itself in a speckled grid */ mesh.receiveShadow = true;
    mesh.frustumCulled = false; scene.add(mesh);
  }
  buckets.clear();
}
// road
{ const rf = (i) => { const nx = tz[i], nz = -tx[i]; return [px[i] + nx * W, py[i], pz[i] + nz * W, W * 2 / 3, i / 3, px[i] - nx * W, py[i], pz[i] - nz * W, 0, i / 3]; };
  if (DC.roads) DC.roads.forEach((r, k) => { const t = k === 0 ? roadTex : imgTex('textures/' + r[0]); t.repeat.set(r[1], r[1] * (/asphalt/.test(r[0]) ? 2 : 1)); const m = k === 0 ? roadMat : roadLook(new THREE.MeshPhongMaterial({ map: t, color: r[2], bumpMap: t, bumpScale: /asphalt/.test(r[0]) ? 0.011 : 0.045, shininess: 18, specular: 0x2c2218, side: THREE.DoubleSide }), r[1], /asphalt/.test(r[0])); strip(bucket(m), k * 300, k === 5 ? N : (k + 1) * 300, rf); });
  else strip(bucket(roadMat), 0, N, rf); }
const zones = DC.zones;
zones.forEach((z) => {
  if (z.t !== 'open') return; let best = 1, bd = -1;
  for (const sd of [1, -1]) {
    let md = 1e9;
    for (let q = z.a; q <= z.b; q += 10) { const p = at(q, {}); const qx = p.x + p.tz * sd * 40, qz = p.z - p.tx * sd * 40;
      for (let j = 0; j < N; j += 4) { if (Math.abs(j - q) < 70) continue; const d = Math.hypot(px[j] - qx, pz[j] - qz); if (d < md) md = d; } }
    if (md > bd) { bd = md; best = sd; }
  }
  z.side = best;
});
zones.forEach((z) => { if (z.t === 'open') z.side = -1; });
const zoneAt = (q) => { for (const z of zones) if (q >= z.a && q <= z.b) return z; return null; };

// kerbs
for (const side of [1, -1]) strip(bucket(kerbMat), 0, N, (i) => { const nx = tz[i] * side, nz = -tx[i] * side; return [px[i] + nx * (W - 0.34), py[i] + 0.05, pz[i] + nz * (W - 0.34), i / 1.3, 0.4, px[i] + nx * W, py[i] + 0.09, pz[i] + nz * W, i / 1.3, 0.62]; });
// street edges: house fronts stand directly on the street; low walls at gardens and viewpoints; planted walls between houses
const lowAt = (i, side) => { const z = zoneAt(i); return !!(z && (z.t === 'garden' || z.pier || z.side === side)); };
const HT = { 1: new Float32Array(N + 2), '-1': new Float32Array(N + 2) } /* house-front heights along each side, for the bunting */, WT = { 1: new Float32Array(N + 2), '-1': new Float32Array(N + 2) }, extraTrees = [];
const PW = { boug: { m: M(imgTex('textures/pw_boug.webp'), { alphaTest: 0.5 }), h: 4.3, hs: 2.0, pf: [[0, 0], [0.42, 0], [0.47, -0.02], [0.72, 0.16], [1, 0.3]], ly: 2, lv: 0.5, cop: 0.5 }, fern: { m: M(imgTex('textures/pw_fern.webp'), { color: 0xbfc4b8 }), h: 6.4, hs: 6.0, pf: [[0, 0], [0.16, 0.05], [0.32, 0.14], [0.5, 0.2], [0.68, 0.26], [0.84, 0.34], [1, 0.42]], bz: 0.22, vt: 0.86 }, rock: { m: M(imgTex('textures/pw_rock.webp')), h: 5.2, hs: 5.0, pf: [[0, 0], [0.14, 0.1], [0.28, 0.12], [0.42, 0.24], [0.56, 0.16], [0.7, 0.3], [0.85, 0.34], [1, 0.45]], bz: 0.34 }, levada: { m: M(imgTex('textures/pw_levada.webp')), h: 4.0, hs: 3.8, pf: [[0, 0], [0.13, 0.02], [0.26, 0.02], [0.28, 0.2], [0.34, 0.24], [0.52, 0.3], [0.75, 0.36], [1, 0.45]], bz: 0.12 }, agap: { m: M(imgTex('textures/pw_agap.webp'), { alphaTest: 0.5 }), h: 1.9, hs: 1.0, ar: 4.5, pf: [[0, 0], [0.44, 0], [0.7, 0.06], [1, 0.12]], ly: 2, lv: 0.46, cop: 0.46 }, hedge: { m: M(imgTex('textures/pw_hedge.webp'), { alphaTest: 0.5 }), h: 3.2, hs: 1.5, ar: 4.2, pf: [[0, 0], [0.14, 0], [0.2, 0.12], [0.45, 0.05], [0.7, 0.22], [1, 0.34]], ly: 1, lv: 0.62, bz: 0.1 }, pwall: { m: M(imgTex('textures/pw_pwall.webp'), { alphaTest: 0.5 }), h: 3.4, hs: 1.6, ar: 3.1, pf: [[0, 0], [0.4, 0.03], [0.7, 0], [1, 0.14]], ly: 2, lv: 0.66, cop: 0.68 } }; for (const k of ['boug', 'agap', 'hedge', 'pwall']) PW[k].m.map.wrapT = THREE.ClampToEdgeWrapping; /* these pictures end in leaves against the sky: wrapped round, the stones from their bottom row drew a dotted line along the top of every row of plants */
for (const k of ['boug', 'agap', 'hedge', 'fern']) if (PW[k] && PW[k].m.alphaTest) windify(PW[k].m, 0.045); /* v60: the plants along the walls stir in the breeze */
const PWD = [['fern', 'levada', 'boug', 'hedge', 'pwall', 'agap'], ['rock', 'levada', 'boug', 'fern', 'pwall', 'agap'], ['boug', 'rock', 'hedge', 'pwall', 'agap'], ['boug', 'hedge', 'pwall', 'agap'], ['boug', 'hedge', 'agap'], ['boug', 'pwall', 'agap']];
{
  const gCols = [0xf0f0ec, 0xd3dfe6, 0xe9c4bd, 0xe6c878], bkTex = imgTex('textures/plaster_cream.jpg'), bkMats = gCols.map((c) => plaster(M(bkTex, { color: c })));
  const roofMat = M(roofImg), plinthMats = [0xffffff, 0xf6e6b8, 0xf3cfc6, 0xd9e6ee].map((c, k) => plaster(M(k % 2 ? imgTex('textures/wall_wave.jpg') : plinthTex, { color: c })));
  const CHAPEL_EDGE = [[0.476,0.997,0.524,0.997],[0.524,0.997,0.524,0.992],[0.524,0.992,0.507,0.992],[0.507,0.992,0.507,0.969],[0.507,0.969,0.517,0.969],[0.517,0.969,0.521,0.951],[0.521,0.951,0.542,0.948],[0.542,0.948,0.552,0.932],[0.552,0.932,0.569,0.922],[0.569,0.922,0.583,0.917],[0.583,0.917,0.615,0.917],[0.615,0.917,0.622,0.911],[0.622,0.911,0.615,0.88],[0.615,0.88,0.604,0.862],[0.604,0.862,0.604,0.833],[0.604,0.833,0.615,0.833],[0.615,0.833,0.608,0.794],[0.608,0.794,0.628,0.776],[0.628,0.776,0.642,0.771],[0.642,0.771,0.646,0.737],[0.646,0.737,0.667,0.74],[0.667,0.74,0.67,0.729],[0.67,0.729,0.684,0.729],[0.684,0.729,0.691,0.721],[0.691,0.721,0.726,0.711],[0.726,0.711,0.729,0.706],[0.729,0.706,0.767,0.695],[0.767,0.695,0.771,0.69],[0.771,0.69,0.809,0.68],[0.809,0.68,0.816,0.672],[0.816,0.672,0.826,0.672],[0.826,0.672,0.903,0.643],[0.903,0.643,0.948,0.638],[0.948,0.638,0.993,0.641],[0.993,0.641,0.979,0.615],[0.979,0.615,0.944,0.589],[0.944,0.589,0.934,0.573],[0.934,0.573,0.927,0.573],[0.927,0.573,0.927,0.549],[0.927,0.549,1.0,0.549],[0.0,0.544,0.031,0.539],[0.031,0.539,0.038,0.534],[0.038,0.534,0.073,0.531],[0.073,0.531,0.073,0.573],[0.073,0.573,0.014,0.622],[0.014,0.622,0.007,0.641],[0.007,0.641,0.052,0.638],[0.052,0.638,0.101,0.643],[0.101,0.643,0.163,0.667],[0.163,0.667,0.174,0.667],[0.174,0.667,0.253,0.701],[0.253,0.701,0.271,0.703],[0.271,0.703,0.292,0.716],[0.292,0.716,0.309,0.719],[0.309,0.719,0.316,0.729],[0.316,0.729,0.333,0.729],[0.333,0.729,0.337,0.74],[0.337,0.74,0.358,0.74],[0.358,0.74,0.358,0.771],[0.358,0.771,0.378,0.779],[0.378,0.779,0.396,0.794],[0.396,0.794,0.385,0.828],[0.385,0.828,0.389,0.833],[0.389,0.833,0.396,0.833],[0.396,0.833,0.396,0.875],[0.396,0.875,0.385,0.88],[0.385,0.88,0.382,0.914],[0.382,0.914,0.427,0.919],[0.427,0.919,0.458,0.94],[0.458,0.94,0.462,0.948],[0.462,0.948,0.479,0.948],[0.479,0.948,0.483,0.966],[0.483,0.966,0.497,0.971],[0.497,0.971,0.497,0.992],[0.497,0.992,0.476,0.992],[0.476,0.992,0.476,0.997],[0.483,0.87,0.517,0.87],[0.517,0.87,0.542,0.854],[0.542,0.854,0.545,0.833],[0.545,0.833,0.524,0.833],[0.524,0.833,0.524,0.852],[0.524,0.852,0.51,0.859],[0.51,0.859,0.503,0.854],[0.503,0.854,0.49,0.859],[0.49,0.859,0.483,0.852],[0.483,0.852,0.476,0.852],[0.476,0.852,0.479,0.833],[0.479,0.833,0.458,0.833],[0.458,0.833,0.458,0.852],[0.458,0.852,0.483,0.87],[0.465,0.818,0.49,0.818],[0.49,0.818,0.483,0.807],[0.483,0.807,0.483,0.789],[0.483,0.789,0.469,0.776],[0.469,0.776,0.469,0.766],[0.469,0.766,0.497,0.758],[0.497,0.758,0.521,0.76],[0.521,0.76,0.538,0.768],[0.538,0.768,0.538,0.797],[0.538,0.797,0.531,0.797],[0.531,0.797,0.531,0.781],[0.531,0.781,0.524,0.781],[0.524,0.781,0.517,0.81],[0.517,0.81,0.51,0.812],[0.51,0.812,0.514,0.818],[0.514,0.818,0.531,0.818],[0.531,0.818,0.531,0.805],[0.531,0.805,0.545,0.799],[0.545,0.799,0.545,0.729],[0.545,0.729,0.497,0.724],[0.497,0.724,0.455,0.727],[0.455,0.727,0.455,0.799],[0.455,0.799,0.462,0.802],[0.462,0.802,0.465,0.818]]; /* outline of the bell gable and of the bell's opening: left, height, right, height, as shares of the photo (made by tests/chapel_trace.py) */
  const WIN = {"azulejo":[[0.1875,0.4306,0.5599,0.8411,0.1936,0.4062,0.5625,0.8216],[0.5868,0.809,0.5599,0.8411,0.5929,0.8056,0.5625,0.8216],[0.08,0.29,0.1151,0.3813,0.0885,0.2873,0.1296,0.3646],[0.685,0.9,0.1151,0.3813,0.7083,0.8845,0.1289,0.3633],[0.3333,0.6632,0.0,0.4401,0.3403,0.6589,0.0,0.4368]],"azulejo3":[[0.1146,0.2778,0.7005,0.8776,0.1207,0.2752,0.7148,0.873],[0.4167,0.5799,0.7005,0.8776,0.4227,0.5773,0.7025,0.873],[0.7188,0.8819,0.7005,0.8776,0.724,0.8785,0.7142,0.873],[0.0903,0.3021,0.3385,0.6146,0.1181,0.2786,0.3431,0.6107],[0.3924,0.6042,0.3385,0.6146,0.4201,0.5799,0.3438,0.6107],[0.7014,0.9062,0.3385,0.6146,0.7214,0.8819,0.3431,0.6107],[0.1111,0.2812,0.0755,0.2708,0.1181,0.2578,0.0775,0.2656],[0.7153,0.8854,0.0755,0.2708,0.7231,0.8819,0.0905,0.2663],[0.4236,0.5729,0.0,0.2865,0.4297,0.5694,0.0,0.2839]],"bakery":[[0.1285,0.2986,0.7135,0.8932,0.1345,0.2951,0.7155,0.89],[0.4132,0.5833,0.7135,0.8958,0.4201,0.5799,0.7155,0.89],[0.6979,0.8681,0.7135,0.8958,0.7049,0.8655,0.7155,0.89],[0.125,0.3021,0.3516,0.6276,0.1311,0.2995,0.3717,0.6237],[0.4097,0.5868,0.3516,0.6276,0.4158,0.5833,0.3717,0.6237],[0.6944,0.8715,0.3724,0.6276,0.6997,0.8681,0.3763,0.6237]],"blue":[[0.2188,0.3819,0.5651,0.7969,0.2257,0.3785,0.5846,0.7917],[0.6146,0.7743,0.5651,0.7969,0.6198,0.7708,0.5853,0.7917],[0.0556,0.2882,0.138,0.3464,0.0608,0.2856,0.14,0.3424],[0.6424,0.9826,0.1198,0.3464,0.6467,0.954,0.1224,0.3424],[0.4167,0.5833,0.0,0.3464,0.421,0.5799,0.0,0.3411]],"cafe":[[0.1389,0.4236,0.7057,0.9193,0.145,0.4193,0.7077,0.9141],[0.5729,0.8576,0.7057,0.9193,0.5799,0.8542,0.7077,0.9141],[0.1389,0.4236,0.3958,0.6484,0.145,0.4201,0.3978,0.6465],[0.5729,0.8576,0.3958,0.6484,0.579,0.8542,0.3978,0.6465]],"chapel":[[0.2847,0.7118,0.0,0.3958,0.2908,0.7075,0.0,0.3932]],"cream3":[[0.1285,0.2986,0.6224,0.8854,0.1363,0.2934,0.625,0.8802],[0.4132,0.5833,0.6224,0.8854,0.421,0.579,0.625,0.8587],[0.6979,0.8681,0.6224,0.8854,0.7066,0.8637,0.625,0.8802],[0.1285,0.2986,0.3281,0.5807,0.1354,0.2934,0.3314,0.5768],[0.4132,0.5833,0.3281,0.5807,0.421,0.579,0.332,0.5768],[0.6979,0.8681,0.3281,0.5807,0.7066,0.8646,0.332,0.5768],[0.0451,0.2951,0.0547,0.276,0.0503,0.2917,0.0573,0.2702],[0.6354,0.9271,0.0547,0.276,0.6415,0.9245,0.0573,0.2702],[0.4062,0.5903,0.0,0.2786,0.4132,0.5868,0.0,0.2741]],"door_birds":[[0.1389,0.3958,0.5911,0.8802,0.1458,0.3924,0.5931,0.873],[0.6007,0.8576,0.5911,0.8802,0.6068,0.8533,0.5938,0.873],[0.065,0.295,0.1714,0.4188,0.0677,0.2726,0.1842,0.3952],[0.695,0.93,0.1714,0.4188,0.697,0.9271,0.1842,0.3958],[0.3299,0.6667,0.0,0.4505,0.3377,0.6623,0.0,0.446]],"door_sea":[[0.165,0.46,0.5763,0.8575,0.171,0.4549,0.5788,0.8529],[0.525,0.83,0.5763,0.8575,0.5347,0.8273,0.5788,0.8529],[0.2222,0.566,0.0651,0.4349,0.2292,0.5625,0.0977,0.4303],[0.6562,0.8889,0.1953,0.4375,0.6615,0.8863,0.1973,0.4323]],"garden_wall":[[0.37,0.62,0.0,0.3701,0.3785,0.6172,0.0,0.3685]],"grocery":[[0.1562,0.4201,0.5859,0.7969,0.1623,0.4167,0.5879,0.7923],[0.5764,0.8438,0.5859,0.7969,0.5833,0.8385,0.5879,0.7923],[0.3576,0.6389,0.0365,0.405,0.3646,0.6363,0.0365,0.4017],[0.6979,0.9618,0.1953,0.3438,0.7049,0.9332,0.1973,0.3398]],"mint":[[0.1215,0.4201,0.4818,0.7786,0.1276,0.4167,0.4909,0.7754],[0.5764,0.8785,0.4818,0.7786,0.5833,0.875,0.4876,0.776],[0.0694,0.4931,0.0,0.349,0.0738,0.4896,0.0,0.3444],[0.6493,0.8438,0.0,0.3229,0.6554,0.7995,0.0,0.3177]],"pink_balcony":[[0.0243,0.2465,0.5052,0.7474,0.0312,0.2431,0.5072,0.7415],[0.7465,0.9722,0.5052,0.7474,0.7543,0.9679,0.5072,0.7415],[0.3403,0.7118,0.4349,0.8385,0.3472,0.7092,0.4388,0.8275],[0.0243,0.2465,0.0911,0.3307,0.0312,0.2431,0.0931,0.3262],[0.75,0.9722,0.0911,0.3307,0.7552,0.9688,0.0931,0.3268],[0.3715,0.625,0.0,0.3047,0.3785,0.6215,0.0,0.3001]],"seafood":[[0.0938,0.441,0.5833,0.8568,0.0998,0.4375,0.5853,0.8535],[0.5556,0.9062,0.5833,0.8151,0.5634,0.9019,0.5853,0.8066]],"stone_barn":[[0.4167,0.6007,0.6536,0.8333,0.4193,0.5799,0.6595,0.8294],[0.2812,0.7222,0.0,0.4219,0.2882,0.7188,0.0,0.418]],"white_farm":[[0.1424,0.4514,0.5833,0.8177,0.1484,0.4479,0.5853,0.8158],[0.5451,0.8542,0.5547,0.7734,0.5503,0.8516,0.5573,0.7663],[0.1076,0.309,0.1484,0.3776,0.112,0.3056,0.1504,0.3737],[0.6875,0.8889,0.1484,0.3776,0.6944,0.8863,0.1504,0.3737],[0.3681,0.6285,0.0,0.4115,0.375,0.625,0.0,0.4056]],"h_cottage":[[0.044,0.316,0.23,0.585,0.0518,0.3125,0.2334,0.5781],[0.356,0.65,0.0,0.596,0.3633,0.6367,0.0,0.5938],[0.684,0.964,0.23,0.585,0.6865,0.959,0.2334,0.5781]],"h_garage":[[0.276,0.724,0.0,0.676,0.2783,0.7207,0.0,0.6631]],"h_shop":[[0.336,0.66,0.0,0.55,0.3389,0.6533,0.0,0.5469],[0.7,0.914,0.224,0.55,0.7275,0.8838,0.2275,0.5176]],"h_pink":[[0.07,0.67,0.42,0.62,0.0791,0.6602,0.4443,0.6172],[0.668,0.936,0.524,0.8,0.6709,0.9277,0.5273,0.7979],[0.26,0.49,0.0,0.34,0.2646,0.4834,0.0,0.333],[0.708,0.896,0.1,0.364,0.71,0.8916,0.1035,0.3604]],"h_white":[[0.104,0.28,0.55,0.82,0.1064,0.2764,0.5537,0.8154],[0.72,0.896,0.55,0.82,0.7227,0.8926,0.5537,0.8154],[0.35,0.656,0.444,0.62,0.3525,0.6504,0.4463,0.6152],[0.104,0.28,0.104,0.38,0.1064,0.2764,0.1074,0.375],[0.72,0.896,0.104,0.38,0.7227,0.8926,0.1074,0.375],[0.396,0.61,0.0,0.4,0.3984,0.6016,0.0,0.3975]],"h_yellow":[[0.056,0.31,0.544,0.776,0.0596,0.3066,0.5479,0.7725],[0.374,0.628,0.544,0.776,0.376,0.625,0.5479,0.7725],[0.69,0.944,0.544,0.776,0.6924,0.9404,0.5479,0.7725],[0.088,0.28,0.11,0.388,0.1172,0.2754,0.1162,0.3564],[0.72,0.91,0.11,0.388,0.748,0.9062,0.1133,0.3574],[0.39,0.61,0.0,0.39,0.3926,0.6064,0.0,0.3877]],"h_blue":[[0.136,0.31,0.51,0.82,0.1611,0.2832,0.5391,0.7852],[0.416,0.584,0.51,0.82,0.4385,0.5615,0.5137,0.7861],[0.692,0.864,0.51,0.82,0.7168,0.8389,0.5137,0.7852],[0.1,0.31,0.116,0.394,0.1055,0.2832,0.1191,0.3623],[0.69,0.91,0.116,0.394,0.7178,0.8965,0.1191,0.3623],[0.404,0.608,0.0,0.394,0.4062,0.5957,0.0,0.3916]],"winelodge":[[0.0868,0.2535,0.737,0.8984,0.0938,0.2509,0.7396,0.8952],[0.4167,0.5833,0.737,0.901,0.421,0.579,0.7396,0.8952],[0.7431,0.9097,0.737,0.901,0.7483,0.9054,0.7396,0.8952],[0.0799,0.2604,0.4167,0.651,0.0868,0.2569,0.4193,0.6458],[0.4097,0.5903,0.3958,0.651,0.4141,0.5859,0.4069,0.6465],[0.7361,0.9167,0.3958,0.651,0.7431,0.9123,0.4102,0.6465],[0.3021,0.6979,0.0,0.3698,0.3056,0.6944,0.0,0.3652]]} /* each: from, to, bottom, top as first measured (they decide how many pots stand there), then the same fitted to the stone surround by tests/winfit.py */; // v58 window and door rectangles [u0,u1,v0,v1] per house front, marked from the pictures
  window.__WIN = WIN; const GLO = [], NOGLO = { chapel: 1, cafe: 1, winelodge: 1, seafood: 1, cream3: 1, bakery: 1 } /* these have their own night photo */; const POTS = [], SHOPS = [], AWS = window.__aws = [] /* and where awnings are */, STD = window.__std = [] /* where fruit stands are: [side, from, to] in metres, so nobody is put down inside one */, SHOP = { /* v60: awnings and fruit stands are real now (they were painted flat on the photo): [from, to, height on the front, how far out, how far down, which cloth], then the stands */ grocery: [[0.03, 0.97, 0.4935, 0.62, 0.3, 0], [0.04, 0.32], [0.68, 0.965]], cafe: [[0.045, 0.955, 0.362, 0.6, 0.27, 1]], bakery: [[0.075, 0.65, 0.334, 0.55, 0.2, 2]], h_shop: [[0.045, 0.955, 0.75, 0.78, 0.5, 3], [0.09, 0.33], [0.65, 0.89]] }; // v58 flower pots on window sills
  const eaveMat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, map: (() => { /* v60: the underside of every eave is boarded timber on rafter ends, pale at the open edge and dark where it meets the wall. It was one flat brown colour, which showed as big empty shapes at the top of the picture */ const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d'); let q = 77; const r = () => (q = (q * 16807 + 7) % 2147483647) / 2147483647;
    for (let k = 0; k < 8; k++) { const v = 0.82 + r() * 0.3, y = k * 16; g.fillStyle = `rgb(${(164 * v) | 0},${(126 * v) | 0},${(92 * v) | 0})`; g.fillRect(0, y, 512, 16); for (let n = 0; n < 26; n++) { g.fillStyle = r() < 0.6 ? `rgba(60,34,18,${0.05 + r() * 0.13})` : `rgba(255,226,190,${0.04 + r() * 0.08})`; g.fillRect(r() * 512, y + r() * 15, 30 + r() * 150, 1); } g.fillStyle = 'rgba(28,14,8,.62)'; g.fillRect(0, y + 14, 512, 2); }
    for (let k = 0; k < 4; k++) { const x = k * 128 + 40 + (r() - 0.5) * 8, v = 0.8 + r() * 0.2; let m = g.createLinearGradient(x + 24, 0, x + 58, 0); m.addColorStop(0, 'rgba(20,10,6,.6)'); m.addColorStop(1, 'rgba(20,10,6,0)'); g.fillStyle = m; g.fillRect(x + 24, 0, 34, 128); m = g.createLinearGradient(x, 0, x + 26, 0); m.addColorStop(0, `rgb(${(196 * v) | 0},${(156 * v) | 0},${(116 * v) | 0})`); m.addColorStop(0.2, `rgb(${(150 * v) | 0},${(112 * v) | 0},${(80 * v) | 0})`); m.addColorStop(1, `rgb(${(108 * v) | 0},${(76 * v) | 0},${(52 * v) | 0})`); g.fillStyle = m; g.fillRect(x, 0, 26, 128); }
    const m = g.createLinearGradient(0, 128, 0, 0); m.addColorStop(0, 'rgba(255,236,208,.3)'); m.addColorStop(0.14, 'rgba(255,236,208,0)'); m.addColorStop(0.45, 'rgba(18,8,4,0)'); m.addColorStop(1, 'rgba(18,8,4,.68)'); g.fillStyle = m; g.fillRect(0, 0, 512, 128); const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.encoding = THREE.sRGBEncoding; t.anisotropy = maxAniso; return t; })() }), corniceMat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, map: (() => { /* v60: sills, door steps and cornices are worn basalt (cantaria) with real grain, a bright rubbed edge, rain stains and dirt where they meet the wall. They were flat grey strips. The sheet has three bands: front face, top face, underside */ const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.encoding = THREE.sRGBEncoding; t.anisotropy = maxAniso;
    const paint = (img) => { let q = 31; const r = () => (q = (q * 16807 + 7) % 2147483647) / 2147483647; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#8d8379'; g.fillRect(0, 0, 512, 256); if (img) { g.globalAlpha = 0.85; g.drawImage(img, 0, 0, 1024, 380, 0, 0, 512, 256); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.8; g.drawImage(img, 0, 0, 1024, 380, 0, 0, 512, 256); g.globalAlpha = 1; g.fillStyle = 'rgba(52,44,36,1)'; g.fillRect(0, 0, 512, 256); g.globalCompositeOperation = 'source-over'; }
      for (let k = 0; k < 26; k++) { const x = r() * 512, y = r() * 256, rr = 14 + r() * 40, a = g.createRadialGradient(x, y, 1, x, y, rr); a.addColorStop(0, r() < 0.5 ? 'rgba(210,196,172,.16)' : 'rgba(30,26,24,.2)'); a.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = a; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
      const band = (y0, y1, a, b) => { const m = g.createLinearGradient(0, y0, 0, y1); m.addColorStop(0, a); m.addColorStop(1, b); g.fillStyle = m; g.fillRect(0, y0, 512, y1 - y0); };
      band(66, 122, 'rgba(14,12,10,.62)', 'rgba(14,12,10,0)'); /* top face: dirt at the wall */ band(176, 190, 'rgba(255,240,214,.5)', 'rgba(255,240,214,.12)'); band(190, 200, 'rgba(255,240,214,.5)', 'rgba(255,240,214,0)'); /* the rubbed edge, on both faces */ band(222, 256, 'rgba(10,8,8,0)', 'rgba(10,8,8,.5)'); band(0, 56, 'rgba(8,8,12,.55)', 'rgba(8,8,12,.55)'); /* underside in shade */
      for (let k = 0; k < 34; k++) { const x = r() * 512, h = 14 + r() * 34; const m = g.createLinearGradient(0, 200, 0, 200 + h); m.addColorStop(0, 'rgba(16,14,12,.34)'); m.addColorStop(1, 'rgba(16,14,12,0)'); g.fillStyle = m; g.fillRect(x, 200, 1.5 + r() * 5, h); } t.needsUpdate = true; };
    paint(null); const im = new Image(); im.onload = () => paint(im); im.src = 'textures/road_kerb.jpg'; return t; })() }), UB = { f0: 0.02, f1: 0.24, t0: 0.27, t1: 0.74, u0: 0.8, u1: 0.98 };
  /* v60: house corners are dressed grey stone blocks (cantaria), as in Funchal. They were flat beige strips that read as cardboard */
  const QL = {}, quoinMat = (() => { /* each block carries the grain of real dressed basalt (taken from the kerb photo), a chiselled margin, a recessed joint with its shadow, and its own tone */ const c = document.createElement('canvas'); c.width = 128; c.height = 512; const g = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.encoding = THREE.sRGBEncoding; t.anisotropy = maxAniso;
    const paint = (img) => { let q = 9; const rr = () => (q = (q * 16807 + 7) % 2147483647) / 2147483647; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 128, 512);
      for (let k = 0; k < 4; k++) { const y = k * 128, v = 0.9 + rr() * 0.16, sx = rr() * 680, sy = rr() * 60;
        if (img) { g.drawImage(img, sx, sy, 300, 300, 0, y, 128, 128); g.globalCompositeOperation = 'lighter'; g.drawImage(img, sx, sy, 300, 300, 0, y, 128, 128); g.globalCompositeOperation = 'source-over'; }
        g.fillStyle = `rgba(${(182 * v) | 0},${(178 * v) | 0},${(176 * v) | 0},${img ? 0.52 : 1})`; g.fillRect(0, y, 128, 128);
        g.strokeStyle = 'rgba(255,250,238,.1)'; g.lineWidth = 9; g.strokeRect(9, y + 12, 110, 108);
        for (let n = 0; n < 16; n++) { g.fillStyle = `rgba(0,0,0,${0.05 + rr() * 0.09})`; g.fillRect(rr() * 124, y + 8 + rr() * 112, 2 + rr() * 5, 1 + rr() * 3); }
        const sh = g.createLinearGradient(0, y + 5, 0, y + 19); sh.addColorStop(0, 'rgba(0,0,0,.3)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(0, y + 5, 128, 14);
        g.fillStyle = 'rgba(255,248,232,.2)'; g.fillRect(0, y + 122, 128, 3); g.fillStyle = 'rgba(206,196,178,.85)'; g.fillRect(0, y, 128, 5); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, y + 125, 128, 3);
        g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(0, y + 5, 4, 120); g.fillStyle = 'rgba(255,255,255,.09)'; g.fillRect(124, y + 5, 4, 120); }
      t.needsUpdate = true; };
    paint(null); const im = new Image(); im.onload = () => paint(im); im.src = 'textures/road_kerb.jpg'; return new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide, color: 0xa8a8b2 }); })(), quoinSide = new THREE.MeshLambertMaterial({ map: quoinMat.map, side: THREE.DoubleSide, color: 0x7c7a83, emissive: 0x1c1b1f, emissiveMap: quoinMat.map }) /* the narrow sides of the stones: darker, because a sunlit sliver thinner than a dot broke up into dashes */, quoinPale = new THREE.MeshLambertMaterial({ map: quoinMat.map, side: THREE.DoubleSide, color: 0xcfccd0 }) /* v60: not every house has the same dark corner stones: some have paler, warmer stone and some have plain plastered corners, so a street is not one pattern repeated */;
  const quad = (b, P, U) => { const n = b.p.length / 3; for (let k = 0; k < 4; k++) { b.p.push(P[k][0], P[k][1], P[k][2]); b.u.push(U[k][0], U[k][1]); } b.i.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); };
  const DEP = 7, hfC = {}, /* v60: the wall's relief comes from the photo itself (stones stand proud, joints and shutters' slats sit back), so the low sun rakes across plaster and basalt instead of sliding over a flat print */ relief = (m, flat, ti) => { m.customProgramCacheKey = () => 'front' + (flat ? 1 : 0) + (ti ? ti[0] : ''); m.onBeforeCompile = (sh) => { if (ti) { sh.uniforms.fT = { value: new THREE.Vector3(ti[1], ti[2], ti[3]) }; sh.fragmentShader = 'uniform vec3 fT;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  { vec3 k = diffuseColor.rgb; ' + (ti[0] === 'w' ? 'float mx = max(k.r, max(k.g, k.b)), mn = min(k.r, min(k.g, k.b)); diffuseColor.rgb = k * mix(vec3(1.0), fT, smoothstep(0.2, 0.5, mn) * (1.0 - smoothstep(0.14, 0.32, (mx - mn) / max(mx, 0.001))));' : 'diffuseColor.rgb = mix(k, ' + (ti[0] === 'g' ? 'vec3(k.r * 0.8, mix(k.g, k.b, 0.6) * 0.88, k.r * 0.86)' : 'vec3(k.b, k.g * 0.9, k.r * 0.6)') + ' * fT, smoothstep(0.015, 0.1, k.b - k.r));') + ' }'); }
      sh.fragmentShader = sh.fragmentShader.replace('#include <bumpmap_pars_fragment>', THREE.ShaderChunk.bumpmap_pars_fragment.replace(/vec2 dHdxy_fwd\(\) \{[\s\S]*?\n\t\}/, `float hgt(vec2 u) { return bumpScale * texture2D(bumpMap, u).x + dot(texture2D(map, u).rgb, vec3(0.012, 0.018, 0.008)) * ${flat ? '0.2' : '1.0'}; }
	vec2 dHdxy_fwd() { float h0 = hgt(vUv); return vec2(hgt(vUv + dFdx(vUv)) - h0, hgt(vUv + dFdy(vUv)) - h0); }`)); }; return m; },
    /* Funchal paints its walls: the same front comes in white, butter yellow, faded rose or pale blue, and the tiled ones in blue, bottle green or ochre. Only the pale plaster (or the blue glaze) takes the colour; stone, shutters and doors keep theirs. All share one picture, so it costs no memory. 'w' = wash over plaster, 'g' and 'o' = green and ochre glaze */
    TINT = { azulejo: [0, ['g', 1, 1, 1], ['o', 1, 1, 1]], azulejo3: [0, ['g', 1, 1, 1], ['o', 1, 1, 1], 0], cream3: [0, ['w', 1, 0.9, 0.68], ['w', 0.99, 0.83, 0.76]], cafe: [0, ['w', 1, 0.89, 0.66], ['w', 0.86, 0.92, 0.95], 0], winelodge: [0, ['w', 0.99, 0.82, 0.74], 0], bakery: [0, ['w', 0.88, 0.94, 0.9], ['w', 1, 0.91, 0.72]], market: [0, ['w', 1, 0.88, 0.64]], h_white: [0, ['w', 1, 0.9, 0.7], ['w', 0.98, 0.82, 0.76]], white_farm: [0, ['w', 1, 0.9, 0.7]] },
    hfT = {}, hfM = (n, v) => { const ti = v && TINT[n][v], ck = ti ? n + '~' + v : n; if (hfC[ck]) return hfC[ck]; const t = hfT[n] || (hfT[n] = imgTex('textures/' + (n.startsWith('h_') ? n : 'hf_' + n) + '.webp')), bp = t.soft || (t.soft = softBump(t)); return (hfC[ck] = relief(new THREE.MeshPhongMaterial({ map: t, bumpMap: bp, bumpScale: /azulejo/.test(n) ? 0.07 : 0.3, shininess: /azulejo/.test(n) ? 26 : 3, specular: /azulejo/.test(n) ? 0x2a2420 : 0x0c0a08 /* tiles are flat and glazed, plaster and stone are not */, side: THREE.DoubleSide, alphaTest: n === 'chapel' || n === 'quinta_gate' || n === 'fort' ? 0.5 : 0 }), /azulejo/.test(n), ti)); },
    /* the same few fronts used to come round again and again, and the emptiest one (a bare wall with a blue door) most of all. Some of them now give way to seven real old houses, chosen by place so the level itself stays the same */
    OLD = { garden_wall: [['h_cottage', 0.36, 0], ['h_garage', 0.62, 0], ['h_shop', 1.01, 0]], white_farm: [['h_white', 0.5, 0]], pink_balcony: [['h_pink', 0.5, 2]], blue: [['h_blue', 0.5, 1]], door_birds: [['h_yellow', 0.45, 3]], stone_barn: [['h_yellow', 0.3, 3]] },
    oldHouse = (hd, i0, side) => { const L = OLD[hd.n]; if (!L) return hd; const r = tuH(i0 * 3.31 + side * 2.7 + 0.6), o = L.find((x) => r < x[1]); return o ? { n: o[0], m: hfM(o[0]), h: hd.h, w: hd.w, g: o[2], nf: 1, was: hd.n } : hd; }, hdMap = (q) => ({ n: q[0], m: hfM(q[0]), h: q[1], w: q[2], g: q[3], nf: 1 }), HD = DC.hd.map(hdMap), HDS = DC.hds ? DC.hds.map((L) => L.map(hdMap)) : null; window.__hfC = hfC;
  /* v60: no front stands next to itself, or straight across the street from itself, a chapel is a landmark (a few to a whole run) and garden gates keep their distance. The stand-in comes from the same street's own houses and keeps the plot, so nothing else moves */
  const RC = [], ONLY = { chapel: 1, quinta_gate: 1, garden_wall: 1, market: 1, fort: 1 }, vary = (hd, L, i, side) => { const near = (n) => RC.some((r) => r[0] === n && (r[2] === side ? i - r[1] < (n === 'chapel' ? 420 : n === 'quinta_gate' ? 60 : 13.5) : Math.abs(i - r[1]) < (n === 'chapel' ? 200 : n === 'quinta_gate' ? 24 : 6))); let o = hd; const was = near(hd.n), f2 = !was && hd.n === 'fort' && RC.some((r) => r[0] === 'fort' && Math.abs(i - r[1]) < (r[2] === side ? 560 : 260)); /* one fort in a district is a landmark, six are a pattern */
    if (was || f2) { const C = [], add = (n, h, w, g) => { if (!ONLY[n] && !near(n) && Math.abs(h - hd.h) < 1.7 && Math.abs(w - hd.w) < 1.4 && !C.some((c) => c[0] === n)) C.push([n, h, g]); }; for (const q of L) { add(q.n, q.h, q.w, q.g); for (const a of OLD[q.n] || []) add(a[0], q.h, q.w, a[2]); }
      if (f2 && !C.length) { const lt = RC.filter((r) => r[2] === side).slice(-2).map((r) => r[0]); for (const q of L) for (const a of [[q.n, 0, q.g]].concat(OLD[q.n] || [])) if (!ONLY[a[0]] && !lt.includes(a[0]) && Math.abs(q.h - hd.h) < 1.7) C.push([a[0], q.h, a[2]]); }
      if (C.length) { const c = C[Math.floor(tuH(i * 2.17 + side * 5.3) * C.length)]; o = { n: c[0], m: hfM(c[0]), h: c[1], w: hd.w, g: c[2], nf: 1, was: hd.was || hd.n, lot: f2 }; } }
    const tl = TINT[o.n]; if (tl) { const near2 = RC.filter((r) => r[0] === o.n && Math.abs(i - r[1]) < 60).map((r) => r[3] || 0); let v = Math.floor(tuH(i * 1.37 + side * 4.1 + 0.3) * tl.length); for (let k = 0; k < tl.length && near2.includes(tl[v] ? v : 0); k++) v = (v + 1) % tl.length; if (tl[v]) { o = Object.assign({}, o, { m: hfM(o.n, v) }); RC.push([o.n, i, side, v]); return o; } }
    RC.push([o.n, i, side]); return o; }; window.__rc = RC;
  for (const side of [1, -1]) {
    const P = (i, lat, y) => { if (MKZ.length && inMk(i, 0)) lat += 1; /* v60: the houses behind the market hall stand a metre back, so their sills, pots and eaves no longer come through its walls */ return [px[i] + tz[i] * side * lat, y, pz[i] - tx[i] * side * lat]; };
    const wall = (m, i0, i1, hOf, capM) => {
      strip(bucket(m), i0, i1, (i) => { const hh = hOf(i), a = P(i, W, py[i] - 0.3), b = P(i, W, py[i] + hh); return [a[0], a[1], a[2], i / 2.6, 0, b[0], b[1], b[2], i / 2.6, m.userData.fit ? 1 : hh / 2.6]; });
      strip(bucket(capM), i0, i1, (i) => { const hh = hOf(i), a = P(i, W - 0.07, py[i] + hh + 0.02), b = P(i, W + 0.5, py[i] + hh + 0.02); return [a[0], a[1], a[2], i / 2, 0, b[0], b[1], b[2], i / 2, 0.22]; });
      strip(bucket(capM), i0, i1, (i) => { const hh = hOf(i), a = P(i, W - 0.07, py[i] + hh + 0.02), b = P(i, W - 0.07, py[i] + hh - 0.12); return [a[0], a[1], a[2], i / 2, 0.1, b[0], b[1], b[2], i / 2, 0]; });
      for (let i = i0; i <= i1; i++) WT[side][i] = hOf(i);
    };
    let i = 0;
    while (i < N - 2) {
      if (lowAt(i, side)) {
        let j = i; { const z0 = zoneAt(i); while (j < N - 2 && lowAt(j, side) && zoneAt(j) === z0) j++; }
        const zz = zoneAt(i), g = zz.t === 'garden', pier = !!zz.pier, m = g ? mossyMat : basaltMat, i0 = Math.max(0, i - 1), i1 = Math.min(N - 1, j + 1), hOf = (q) => (g ? (q < 30 ? 0.36 : 1.35) : 0.95);
        wall(m, i0, i1, hOf, blocksMat);
        strip(bucket(m), i0, i1, (q) => { const a = P(q, W + 0.5, py[q] + hOf(q)), b = P(q, W + 0.5, py[q] - 2.5); return [a[0], a[1], a[2], q / 2.6, 1, b[0], b[1], b[2], q / 2.6, 0]; });
        const a = g ? (side < 0 ? 5 : 16) : 3, ya = g ? -0.15 : -1.3;
        if (pier) { strip(bucket(basaltMat), i0, i1, (q) => { const A = P(q, W + 0.5, py[q] - 2.4), B = P(q, W + 0.9, py[q] - 9); return [A[0], A[1], A[2], q / 2.6, 0, B[0], B[1], B[2], q / 2.6, 2.5]; }); i = j; continue; }
        tuftRow(i0, i1, side, 0.75, Math.min(a, 9), (q, lat) => py[q] + ya - (g ? 0.2 : 0.6) * (lat - 0.4) / (a - 0.4), g ? 2.1 : 1.3, g ? 0.14 : 0.1); strip(bucket(g ? grassMat : slopeMat), i0, i1, (q) => { const A = P(q, W + 0.4, py[q] + ya), B = P(q, W + a, py[q] + ya - (g ? 0.2 : 0.6)); return [A[0], A[1], A[2], q / 6, 0, B[0], B[1], B[2], q / 6, a / 6]; });
        { /* v60: the first stretch of the drop below the road is cut into real terraces (flat plots, dry-stone walls with a coping), then the open slope carries on. Where the road bends hard, or at the ends of a stretch, the steps ease back into the plain slope so nothing folds or stands open */
          const e0 = ya - (g ? 0.2 : 0.6), LE = g ? 34 : 110, yE = -(g ? 19 : 61), sl = (e0 - yE) / (LE - a), Tw = 5, K = g ? (side < 0 ? 5 : 3) : 6, Rh = Tw * sl, Lm = a + K * Tw, n = i1 - i0, LxC = {}, Lx = (q) => LxC[q] !== undefined ? LxC[q] : (LxC[q] = (() => { for (let L = a + 2; L <= LE; L += 2) { const A = P(Math.min(N - 1, q), W + L, 0); if (roadNear(A[0], A[2], q, 13.5)) return Math.max(a, L - 2); } return LE; })()), s3 = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
          const fl = (q) => { const k = Math.min(N - 2, q), A = P(k, W + Lm, 0), B = P(k + 1, W + Lm, 0), c = (B[0] - A[0]) * tx[k] + (B[2] - A[2]) * tz[k]; return n < 14 ? 0 : s3((c - 0.45) / 0.3) * s3((q - i0) / 5) * s3((i1 - q) / 5); };
          const yT = (q, lat) => { const u = (lat - a) / Tw, k = Math.max(0, Math.min(K - 1, Math.floor(u))); return lat >= Lm ? py[q] + e0 - (lat - a) * sl : py[q] + e0 - k * Rh - (u - k) * Rh * (1 - fl(q)); };
          const kinds = []; for (let k = 0; k < K; k++) kinds.push(Math.floor(tuH(i0 * 1.7 + k * 3.1 + side) * 4) % 4);
          tuftRow(i0, i1, side, a, a + 16, yT, 0.45, 0.1, 1, (lat, q) => lat <= Lx(q) && (lat >= Lm || kinds[Math.floor((lat - a) / Tw)] < 2));
          for (let k = 0; k < K; k++) { const kind = kinds[k], L0 = a + k * Tw, L1 = L0 + Tw, yi = (q) => py[q] + e0 - k * Rh, yo = (q) => py[q] + e0 - k * Rh - Rh * (1 - fl(q));
            strip(bucket(terMats[kind]), i0, i1, (q) => { const A = P(q, W + Math.min(L0, Lx(q)), yi(q)), B = P(q, W + Math.min(L1, Lx(q)), yo(q)); return [A[0], A[1], A[2], q / 4, 0, B[0], B[1], B[2], q / 4, Tw / 4]; });
            strip(bucket(blocksMat), i0, i1, (q) => { const c = Math.min(L1, Lx(q)), A = P(q, W + c - 0.5, yo(q) + 0.09), B = P(q, W + c + 0.04, yo(q) + 0.09); return [A[0], A[1], A[2], q / 2, 0, B[0], B[1], B[2], q / 2, 0.25]; });
            strip(bucket(basaltMat), i0, i1, (q) => { const c = Math.min(L1, Lx(q)), A = P(q, W + c, yo(q) + 0.09), B = P(q, W + c + 0.12, py[q] + e0 - (k + 1) * Rh - 0.3); return [A[0], A[1], A[2], q / 2.6, (Rh + 0.4) / 2.6, B[0], B[1], B[2], q / 2.6, 0]; });
            if (kind >= 2) { const sp = kind === 2 ? 0.8 : 1.25, nr = kind === 2 ? 5 : 3, st = kind === 2 ? 0.42 : 0.8; for (let j = 0; j < nr; j++) for (let qq = i0 + 1 + (j % 2) * st * 0.5; qq < i1 - 1; qq += st) { const q = Math.floor(qq), f = qq - q; if (fl(q) < 0.7 || Lx(q) < L1) continue; const h0 = qq * 5.1 + j * 9.7 + k * 2.3 + side, lat = L0 + (j + 0.5) * sp + (kind === 2 ? 0 : 0.4) + (tuH(h0) - 0.5) * 0.12, Q = P(q, W + lat, 0); TUFTS.push([Q[0] + tx[q] * f, yi(q) - 0.02, Q[2] + tz[q] * f, kind === 2 ? 0.26 + tuH(h0 + 1) * 0.2 : 1.0 + tuH(h0 + 1) * 0.45, kind === 2 ? 0 : 1, tuH(h0 + 2), q]); } }
            if (kind === 1) for (let q = i0 + 2; q < i1 - 2; q += 3) if (fl(q) > 0.7 && Lx(q) >= L1) for (const fr of [0.27, 0.72]) { const h0 = q * 7.7 + k * 3.3 + fr * 9 + side, lat = L0 + Tw * fr + (tuH(h0) - 0.5) * 0.8, f = tuH(h0 + 1) * 2, Q = P(q, W + lat, 0); BANS.push([Q[0] + tx[q] * f, yi(q) - 0.15, Q[2] + tz[q] * f, 3.3 + tuH(h0 + 2) * 1.5, tuH(h0 + 3) * 6.283, q]); } }
          strip(bucket(slopeFarMat), i0, i1, (q) => { const l0 = Math.min(Lm, Lx(q)), l1 = Math.max(l0, Lx(q)), A = P(q, W + l0, py[q] + e0 - (l0 - a) * sl), B = P(q, W + l1, py[q] + e0 - (l1 - a) * sl); return [A[0], A[1], A[2], q / 4, 0, B[0], B[1], B[2], q / 4, (g ? 8 : 26) * (l1 - l0) / (LE - Lm)]; }); }
        i = j; continue;
      }
      const hdL = HDS ? HDS[Math.min(5, (i / 300) | 0)] : HD, hd0 = hdL[(rnd() * hdL.length) | 0], hd = vary(oldHouse(hd0, i, side), hdL, i, side); let step = Math.round(hd.w); for (let q = 1; q <= step; q++) if (lowAt(i + q, side)) { step = q; break; }
      const i0 = i, i1 = Math.min(i + step, N - 1);
      if (step < hd.w * 0.75 || rnd() < 0.1) {
        // planted garden wall between houses
        const pm = plinthMats[(rnd() * 4) | 0], m = rnd() < 0.5 ? pm : wallMats[rnd() < 0.5 ? 0 : 6]; pm.userData.fit = true; let H = 3.3;
        const pwL = PWD[GD ? Math.min(5, (i / 300) | 0) : DI] || [], pw = pwL.length && rnd() < 0.8 ? PW[pwL[(rnd() * pwL.length) | 0]] : null;
        if (pw) { H = pw.hs; /* v60: these walls were one flat photo standing on edge. Now the photo is laid over a stepped relief (ledges, banks and rock that lean back and bulge), the stone has a top, and the plants carry on in rows behind it */
          const ul = pw.h * (pw.ar || 2.2), pf = pw.pf || [[0, 0], [1, 0]], bz = pw.bz || 0, vt = pw.vt || 1, off = (q, r) => { const o = pf[r][1]; return W + (r === 0 ? 0 : o + bz * (tuH(q * 1.7 + r * 5.3 + side) - 0.35)); };
          for (let r = 0; r + 1 < pf.length; r++) strip(bucket(pw.m), i0, i1, (q) => { const v0 = pf[r][0], v1 = pf[r + 1][0], a = P(q, Math.max(W - 0.02, off(q, r)), py[q] - 0.3 + (pw.h + 0.3) * v0), b = P(q, Math.max(W - 0.02, off(q, r + 1)), py[q] - 0.3 + (pw.h + 0.3) * v1); return [a[0], a[1], a[2], q / ul, v0 * vt, b[0], b[1], b[2], q / ul, v1 * vt]; });
          for (let l = 1; l <= (pw.ly || 0); l++) strip(bucket(pw.m), i0, i1, (q) => { const v0 = pw.lv, up = 0.1 + l * 0.16 + 0.22 * tuH(q * 0.9 + l * 3.7 + side), a = P(q, W + 0.12 + l * 0.42, py[q] - 0.3 + (pw.h + 0.3) * v0 - 0.12), b = P(q, W + 0.05 + l * 0.42, py[q] + pw.h + up); return [a[0], a[1], a[2], q / ul + l * 0.37, v0, b[0], b[1], b[2], q / ul + l * 0.37, 1]; }); 
          if (pw.cop) strip(bucket(blocksMat), i0, i1, (q) => { const y = py[q] - 0.3 + (pw.h + 0.3) * pw.cop, a = P(q, W, y), b = P(q, W + 0.5, y); return [a[0], a[1], a[2], q / 2, 0, b[0], b[1], b[2], q / 2, 0.22]; });
          for (const ie of [i0, i1]) quad(bucket(basaltMat), [P(ie, W, py[ie] - 0.3), P(ie, W + 0.5, py[ie] - 0.3), P(ie, W, py[ie] + H - 0.1), P(ie, W + 0.5, py[ie] + H - 0.1)], [[0, 0], [0.2, 0], [0, H / 2.6], [0.2, H / 2.6]]);
          for (let q = i0; q <= i1; q++) WT[side][q] = H; }
        else { wall(m, i0, i1, () => H, blocksMat); const kp = tuH(i0 * 4.3 + side * 1.3); if ((kp < 0.85)) { const pq = kp < 0.35 ? PW.boug : kp < 0.65 ? PW.pwall : PW.agap, ul = pq.h * (pq.ar || 2.2), vh = pq.h * (1 - pq.lv), ou = tuH(i0 + 0.7) * 3; /* plants carry on over the top of a bare wall */
          for (let l = 0; l < 3; l++) strip(bucket(pq.m), i0, i1, (q) => { const a = P(q, W + 0.1 + l * 0.4, py[q] + H - 0.12), b = P(q, W + 0.04 + l * 0.46, py[q] + H - 0.12 + vh * (0.92 + 0.2 * l) + 0.2 * tuH(q * 0.8 + l * 5.1 + side)); return [a[0], a[1], a[2], q / ul + ou + l * 0.37, pq.lv, b[0], b[1], b[2], q / ul + ou + l * 0.37, 1]; }); } }
        { const H0 = H; tuftRow(i0, i1, side, 0.7, 6, (q, lat) => py[q] + H0 - 0.25 + 0.65 * (lat - 0.45) / 8.55, 1.8, 0.2); }
        strip(bucket(slopeMat), i0, i1, (q) => { const A = P(q, W + 0.45, py[q] + H - 0.25), B = P(q, W + 9, py[q] + H + 0.4); return [A[0], A[1], A[2], q / 6, 0, B[0], B[1], B[2], q / 6, 1.5]; });
        /* v60: the back and ends of each planted terrace are a basalt retaining wall (were upright slabs of lawn, which showed from lower down the hill as floating green blocks) */ strip(bucket(basaltMat), i0, i1, (q) => { const A = P(q, W + 9, py[q] + H + 0.4), B = P(q, W + 9, py[q] - 26); return [A[0], A[1], A[2], q / 2.6, (H + 26.4) / 2.6, B[0], B[1], B[2], q / 2.6, 0]; });
        for (const ie of [i0, i1]) quad(bucket(basaltMat), [P(ie, W + 0.45, py[ie] - 26), P(ie, W + 9, py[ie] - 26), P(ie, W + 0.45, py[ie] + H - 0.2), P(ie, W + 9, py[ie] + H + 0.4)], [[0, 0], [3.3, 0], [0, (H + 25.8) / 2.6], [3.3, (H + 26.4) / 2.6]]);
        for (let q = i0 + 2; q < i1 - 1; q += 4) extraTrees.push({ s: q, side, off: R(1.6, 5), sc: R(0.6, 1.0), dy: H });
      } else {
        const ti = hd.g, top = py[(i0 + i1) >> 1] + (hd.n === 'quinta_gate' ? 5.4 : hd.h), flip = hd.nf ? (hd.lot && rnd(), false) : rnd() < 0.5, KD = hd.n === 'chapel' ? 1 : hd.n === 'quinta_gate' ? 2 : hd.n === 'fort' ? 3 : 0, SU = KD === 3 ? 0.776 : 1, SV = KD === 3 ? 0.833 : 1; /* the part of the photo that is the front */ for (let q = i0; q <= i1; q++) HT[side][q] = (top - py[q]) * (KD === 1 || KD === 2 ? 0.55 : 1);
        for (let r = 0; r < 6; r++) /* v60: built in six rows. As one tall piece per metre, level lines in the photo zigzagged across every house on a slope */ strip(bucket(hd.m), i0, i1, (q) => { let u = (q - i0) / (i1 - i0); if (flip) u = 1 - u; const yb = py[q] - 0.25, a = P(q, W, yb + (top - yb) * r / 6), b = P(q, W, yb + (top - yb) * (r + 1) / 6); return [a[0], a[1], a[2], u * SU, r / 6 * SV, b[0], b[1], b[2], u * SU, (r + 1) / 6 * SV]; });
        const Pu = (u, lat, v) => { const f = i0 + u * (i1 - i0), k = Math.max(0, Math.min(N - 2, Math.floor(f))), t = f - k, A = P(k, lat, 0), Bq = P(k + 1, lat, 0), yb = py[k] + (py[k + 1] - py[k]) * t - 0.25; return [A[0] + (Bq[0] - A[0]) * t, yb + (top - yb) * v, A[2] + (Bq[2] - A[2]) * t]; };
        if (KD === 1) { /* v60: a real chapel. The bell gable is cut out against the sky (its photo used to carry a slab of painted sky), it is half a metre thick with stone sides that follow its outline, and a tiled nave with its ridge square to the street stands behind it */
          const vu = (q) => 1 - Math.abs(2 * (q - i0) / (i1 - i0) - 1), yv = (q) => { const yb = py[q] - 0.25; return yb + (top - yb) * (0.545 + 0.16 * Math.min(1, vu(q) * 1.08)); }, kv = 1.6 * (i1 - i0) / 2 / 2.9, TH = 0.5;
          for (let r = 3; r < 6; r++) strip(bucket(hd.m), i0, i1, (q) => { const u = (q - i0) / (i1 - i0), yb = py[q] - 0.25, a = P(q, W + TH, yb + (top - yb) * r / 6), b = P(q, W + TH, yb + (top - yb) * (r + 1) / 6); return [a[0], a[1], a[2], u, r / 6, b[0], b[1], b[2], u, (r + 1) / 6]; });
          for (const e of CHAPEL_EDGE) { const o = e[0] * 3 + e[1] * 2.2, l = Math.hypot((e[2] - e[0]) * hd.w, (e[3] - e[1]) * hd.h) / 2.6; quad(bucket(basaltMat), [Pu(e[0], W, e[1]), Pu(e[0], W + TH, e[1]), Pu(e[2], W, e[3]), Pu(e[2], W + TH, e[3])], [[0, o], [TH / 2.6, o], [0, o + l], [TH / 2.6, o + l]]); }
          strip(bucket(roofMat), i0, i1, (q) => { const a = P(q, W + 0.4, yv(q)), b = P(q, W + DEP + 0.3, yv(q)); return [a[0], a[1], a[2], 0, vu(q) * kv, b[0], b[1], b[2], DEP / 3, vu(q) * kv]; });
          for (const ie of [i0, i1]) quad(bucket(bkMats[0]), [P(ie, W, py[ie] - 0.25), P(ie, W + DEP, py[ie] - 0.25), P(ie, W, yv(ie)), P(ie, W + DEP, yv(ie))], [[0, 0], [DEP / 3.2, 0], [0, 1.1], [DEP / 3.2, 1.1]]);
          QL[side] = [i1, false, top]; }
        else if (KD === 2) { /* v60: the gate of an old quinta is a gate in a wall, with its garden behind. It used to be the photo of a garden wearing a tiled roof */
          const TH = 0.5, cv = 0.84, up = (q, v) => { const yb = py[q] - 0.25; return yb + (top - yb) * v; }, pq = PW.boug, ul = pq.h * 2.2, vh = pq.h * (1 - pq.lv);
          strip(bucket(bkMats[3]), i0, i1, (q) => { const a = P(q, W + TH, py[q] - 0.25), b = P(q, W + TH, up(q, cv)); return [a[0], a[1], a[2], q / 3.2, 0, b[0], b[1], b[2], q / 3.2, 1.3]; });
          strip(bucket(blocksMat), i0, i1, (q) => { const a = P(q, W + 0.02, up(q, cv)), b = P(q, W + TH, up(q, cv)); return [a[0], a[1], a[2], q / 2, 0, b[0], b[1], b[2], q / 2, 0.22]; });
          for (const ie of [i0, i1]) quad(bucket(bkMats[3]), [P(ie, W, py[ie] - 0.25), P(ie, W + TH, py[ie] - 0.25), P(ie, W, up(ie, cv)), P(ie, W + TH, up(ie, cv))], [[0, 0], [0.16, 0], [0, 1.3], [0.16, 1.3]]);
          strip(bucket(grassMat), i0, i1, (q) => { const a = P(q, W + TH, py[q] - 0.1), b = P(q, W + DEP, py[q] - 0.1); return [a[0], a[1], a[2], q / 6, 0, b[0], b[1], b[2], q / 6, DEP / 6]; });
          for (let l = 0; l < 3; l++) strip(bucket(pq.m), i0, i1, (q) => { const a = P(q, W + 0.28 + l * 0.55, up(q, cv) - 0.7), b = P(q, W + 0.16 + l * 0.6, up(q, cv) - 0.7 + vh * (0.92 + 0.2 * l) + 0.3 * tuH(q * 0.8 + l * 5.1 + side)); return [a[0], a[1], a[2], q / ul + i0 * 0.13 + l * 0.37, pq.lv, b[0], b[1], b[2], q / ul + i0 * 0.13 + l * 0.37, 1]; });
          for (let k = 0; k < 4; k++) { const h0 = i0 * 2.1 + k * 6.7 + side, q = Math.min(i1, i0 + Math.round((k + 0.5) / 4 * (i1 - i0))), Q = P(q, W + 2.2 + (k % 2) * 2.3 + tuH(h0) * 0.8, 0); BANS.push([Q[0], py[q] - 0.2, Q[2], 4.6 + tuH(h0 + 1) * 1.6, tuH(h0 + 2) * 6.283, q]); }
          tuftRow(i0, i1, side, 0.9, 6, (q) => py[q] - 0.1, 1.2, 0.12); QL[side] = [i1, false, top]; }
        else if (KD === 3) { /* v60: the yellow fort of Zona Velha is a fort: battlements open to the sky, a wall-walk, the keep behind and a round watch turret. It used to be the photo of all that, flat, under a tiled house roof */
          const TH = 0.55, L = i1 - i0, fb = bucket(hd.m), bb0 = bucket(blocksMat), fx = (u) => (flip ? 1 - u : u), fk = 0.88, wk = (q, lat, y0, y1, v0, v1) => { let u = (q - i0) / L; if (flip) u = 1 - u; const a = P(q, lat, y0), b = P(q, lat, y1); return [a[0], a[1], a[2], u * SU, v0, b[0], b[1], b[2], u * SU, v1]; }, yv = (q, v) => { const yb = py[q] - 0.25; return yb + (top - yb) * v; };
          strip(fb, i0, i1, (q) => wk(q, W + TH, yv(q, fk), top, fk * SV, SV)); /* inside of the parapet */
          const E = [[0, 1], [0.2175, 1], [0.2175, 0.9285], [0.3037, 0.9285], [0.3037, 1], [0.656, 1], [0.656, 0.9285], [0.7458, 0.9285], [0.7458, 1], [1, 1]];
          for (let k = 0; k < E.length - 1; k++) { const [a, v] = E[k], [b, w] = E[k + 1], n = Math.max(1, Math.round(Math.abs(b - a) * L)), flat = v === w; for (let m = 0; m < n; m++) { const ua = fx(a + (b - a) * m / n), ub = fx(a + (b - a) * (m + 1) / n), l = flat ? Math.abs(ub - ua) * L / 2 : Math.abs(w - v) * 3.4, o = ua * L / 2, lp = flat ? 0.06 : 0; quad(bb0, [Pu(ua, W - lp, v), Pu(ub, W - lp, w), Pu(ua, W + TH + lp, v), Pu(ub, W + TH + lp, w)], [[o, 0.02], [o + l, 0.02], [o, 0.3], [o + l, 0.3]]); } }
          strip(bb0, i0, i1, (q) => { const a = P(q, W + TH, yv(q, fk)), b = P(q, W + 2.6, yv(q, fk)); return [a[0], a[1], a[2], q / 2, 0, b[0], b[1], b[2], q / 2, 1]; });
          strip(fb, i0, i1, (q) => wk(q, W + 2.6, yv(q, fk), top + 1.35, 0.842, 1)); strip(bb0, i0, i1, (q) => { const a = P(q, W + 2.5, top + 1.35), b = P(q, W + DEP, top + 1.35); return [a[0], a[1], a[2], q / 2, 0, b[0], b[1], b[2], q / 2, 2]; }); strip(fb, i0, i1, (q) => wk(q, W + DEP, top, top + 1.35, 0.842, 1));
          for (const ie of [i0, i1]) { quad(fb, [P(ie, W, py[ie] - 0.25), P(ie, W + DEP, py[ie] - 0.25), P(ie, W, yv(ie, fk)), P(ie, W + DEP, yv(ie, fk))], [[0.6, 0.42], [0.77, 0.42], [0.6, 0.67], [0.77, 0.67]]); quad(fb, [P(ie, W + 2.6, yv(ie, fk)), P(ie, W + DEP, yv(ie, fk)), P(ie, W + 2.6, top + 1.35), P(ie, W + DEP, top + 1.35)], [[0.6, 0.55], [0.77, 0.55], [0.6, 0.67], [0.77, 0.67]]); quad(fb, [P(ie, W, yv(ie, fk)), P(ie, W + TH, yv(ie, fk)), P(ie, W, top), P(ie, W + TH, top)], [[0.6, 0.58], [0.64, 0.58], [0.6, 0.67], [0.64, 0.67]]); }
          /* the two rounded stone mouldings, from the photo's own stone */
          for (const [v0, v1] of [[0.689, 0.7135], [0.384, 0.4095]]) for (let k = 0; k < 4; k++) { const a0 = Math.PI * k / 4, a1 = Math.PI * (k + 1) / 4, vc = (v0 + v1) / 2 / SV, hv = (v1 - v0) / 2 / SV, at1 = (q, a, g) => { let u = (q - i0) / L; if (flip) u = 1 - u; const p = P(q, W - 0.01 - 0.12 * Math.sin(a), yv(q, vc - hv * 1.1 * Math.cos(a))); return [p[0], p[1], p[2], u * SU, v0 + (v1 - v0) * g]; }; strip(fb, i0, i1, (q) => at1(q, a0, k / 4).concat(at1(q, a1, (k + 1) / 4))); }
          /* corner stones */
          for (const cr of [0, 1]) { const ic = cr ? i1 : i0, sg = cr ? -1 : 1, yb = py[ic] - 0.25, nb = Math.round((top - yb) * fk / 0.36), bh = (top - yb) * fk / nb; for (let b = 0; b < nb; b++) { const h0 = i0 * 3.1 + b * 1.7 + cr * 5, w = ((b % 2 ? 0.34 : 0.62) + 0.06 * tuH(h0)) / L, u0 = cr ? 1 : 0, u1 = u0 + sg * w, v0 = b * bh / (top - yb), v1 = v0 + bh / (top - yb), tv = Math.floor(tuH(h0 + 3) * 4) / 4, qm = bucket(quoinMat), d = 0.06, o = tuH(h0 + 5) * 0.2; quad(qm, [Pu(u0, W - d, v0), Pu(u1, W - d, v0), Pu(u0, W - d, v1), Pu(u1, W - d, v1)], [[o, tv], [o + w * L / 0.8, tv], [o, tv + 0.25], [o + w * L / 0.8, tv + 0.25]]); for (const e of [u0, u1]) quad(qm, [Pu(e, W - d, v0), Pu(e, W + 0.02, v0), Pu(e, W - d, v1), Pu(e, W + 0.02, v1)], [[0.3, tv], [0.4, tv], [0.3, tv + 0.25], [0.4, tv + 0.25]]); } }
          /* the watch turret on its stone corbel, round, wrapped in the photo's own turret: [height in the photo, radius in the photo] */
          { const T = [[398, 3], [384, 16], [366, 26], [350, 42], [336, 47], [322, 62], [306, 70], [290, 72], [287, 62], [240, 62], [180, 62], [113, 62], [110, 73], [94, 75], [80, 73], [77, 58], [62, 56], [48, 49], [36, 38], [27, 22], [24, 7], [16, 10], [8, 6], [2, 1]], uc = fx(0.84), f = i0 + uc * L, k = Math.max(0, Math.min(N - 2, Math.floor(f))), yb = py[k] + (py[k + 1] - py[k]) * (f - k) - 0.25, sc = (top - yb) / 853, NS = 14;
            const V = (j, a) => { const [y, r] = T[j], R0 = r * sc, u = uc + R0 * Math.sin(a) / L, p = Pu(u, W + 0.04 - R0 * Math.cos(a), 0); return [p[0], yb + (1024 - y) * sc, p[2]]; }, U = (j, a) => [(672 + T[j][1] * 0.95 * Math.sin(a)) / 768, 1 - T[j][0] / 1024];
            for (let j = 0; j < T.length - 1; j++) for (let m = 0; m < NS; m++) { const a0 = m / NS * 6.2832 - 1.5708, a1 = (m + 1) / NS * 6.2832 - 1.5708; quad(fb, [V(j, a0), V(j, a1), V(j + 1, a0), V(j + 1, a1)], [U(j, a0), U(j, a1), U(j + 1, a0), U(j + 1, a1)]); } }
          QL[side] = [i1, false, top]; }
        else strip(bucket(roofMat), i0, i1, (q) => { const a = P(q, W - 0.6, top + 0.1), b = P(q, W + DEP * 0.6, top + 2.4); return [a[0], a[1], a[2], q / 3, 0, b[0], b[1], b[2], q / 3, 1.6]; });
        { // v58 real depth: deep eaves, a basalt plinth and stone corner pilasters standing proud of the wall
          if (!KD) { strip(bucket(eaveMat), i0, i1, (q) => { const a = P(q, W - 0.6, top - 0.06), b = P(q, W + 0.02, top - 0.06); return [a[0], a[1], a[2], q / 2, 0, b[0], b[1], b[2], q / 2, 1]; });
          strip(bucket(roofMat), i0, i1, (q) => { const a = P(q, W - 0.6, top - 0.06), b = P(q, W - 0.6, top + 0.1); return [a[0], a[1], a[2], q / 3, 0, b[0], b[1], b[2], q / 3, 0.12]; });
          strip(bucket(corniceMat), i0, i1, (q) => { const a = P(q, W - 0.09, top - 0.34), b = P(q, W - 0.09, top - 0.06); return [a[0], a[1], a[2], q / 2, UB.f0, b[0], b[1], b[2], q / 2, UB.f1]; });
          strip(bucket(corniceMat), i0, i1, (q) => { const a = P(q, W - 0.09, top - 0.34), b = P(q, W + 0.02, top - 0.34); return [a[0], a[1], a[2], q / 2, UB.u0, b[0], b[1], b[2], q / 2, UB.u1]; });
          const ph = 0.62; strip(bucket(basaltMat), i0, i1, (q) => { const a = P(q, W - 0.07, py[q] - 0.25), b = P(q, W - 0.07, py[q] + ph); return [a[0], a[1], a[2], q / 1.8, 0, b[0], b[1], b[2], q / 1.8, 0.5]; });
          strip(bucket(basaltMat), i0, i1, (q) => { const a = P(q, W - 0.07, py[q] + ph), b = P(q, W + 0.02, py[q] + ph); return [a[0], a[1], a[2], q / 1.8, 0.5, b[0], b[1], b[2], q / 1.8, 0.56]; });
          const qs = tuH(i0 * 7.3 + side * 1.9), qHas = i1 - i0 >= 3 && qs < 0.62, qp = QL[side], qDup = qp && qp[0] === i0 && qp[1]; QL[side] = [i1, qHas, top]; if (qHas) for (const cr of [0, 1]) { if (!cr && qDup && top < qp[2] + 0.5) continue; /* where two houses meet, one row of corner stones, not two side by side */ const Pf = (f, lat, y) => { const k = Math.min(N - 2, Math.floor(f)), u = f - k, A = P(k, lat, y), Bq = P(k + 1, lat, y); return [A[0] + (Bq[0] - A[0]) * u, y, A[2] + (Bq[2] - A[2]) * u]; }, ic = cr ? i1 : i0, yb = !cr && qDup ? qp[2] - 0.3 : py[Math.round(ic)] - 0.25, pm = bucket(qs < 0.34 ? quoinMat : quoinPale), ps = bucket(quoinSide), d = 0.055, yt = top - 0.34, nb = Math.max(1, Math.round((yt - yb) / 0.3)), bh = (yt - yb) / nb;
            /* v60: real corner stones, long and short blocks toothed into the wall. Before, one straight ribbed strip ran up every corner */
            for (let b = 0; b < nb; b++) { const h0 = i0 * 3.7 + b * 1.31 + cr * 7.9, w = (b % 2 ? 0.23 : 0.4) + (tuH(h0) - 0.5) * 0.05, ia = cr ? i1 - w : i0, ib = cr ? i1 : i0 + w, y0 = yb + b * bh, y1 = y0 + bh, v0 = Math.floor(tuH(h0 + 3) * 4) / 4, v1 = v0 + 0.25, o = tuH(h0 + 5) * 0.2, uw = w / 0.65;
              quad(pm, [Pf(ia, W - d, y0), Pf(ib, W - d, y0), Pf(ia, W - d, y1), Pf(ib, W - d, y1)], [[o, v0], [o + uw, v0], [o, v1], [o + uw, v1]]);
              const ie = cr ? ia : ib; quad(ps, [Pf(ie, W - d, y0), Pf(ie, W + 0.02, y0), Pf(ie, W - d, y1), Pf(ie, W + 0.02, y1)], [[0.3, v0], [0.42, v0], [0.3, v1], [0.42, v1]]); }
            quad(ps, [Pf(ic, W + 0.02, yb), Pf(ic, W - d, yb), Pf(ic, W + 0.02, yt), Pf(ic, W - d, yt)], [[0, 0], [0.14, 0], [0, nb / 4], [0.14, nb / 4]]); }
          } const wr = WIN[hd.n]; let qr = 0; const wrnd = hd.was ? () => tuH(i0 * 5.7 + side * 3.1 + 11 + 1.7 * qr++) : rnd; if (hd.was && WIN[hd.was] && i1 - i0 >= 3) for (const r of WIN[hd.was]) if (r[2] > 0.05 && rnd() < 0.5) { const np = (r[1] - r[0]) * (i1 - i0) > 1.1 ? 3 : 2; for (let k = 0; k < np; k++) R(0, 1); } /* the house it replaced still draws its lots, so nothing further down the road moves */ if (wr && i1 - i0 >= 3) { // windows, shutters and doors stand proud of the wall as real boxes, with stone sills and door steps
            const Pg = (f, lat, v, dy) => { const k = Math.max(0, Math.min(N - 2, Math.floor(f))), t = f - k, A = P(k, lat, 0), Bq = P(k + 1, lat, 0), yb = py[k] + (py[k + 1] - py[k]) * t - 0.25; return [A[0] + (Bq[0] - A[0]) * t, yb + (top - yb) * v + (dy || 0), A[2] + (Bq[2] - A[2]) * t]; }, hb = bucket(hd.m), sb = bucket(corniceMat), d = 0.1, e = 0.012, L = i1 - i0;
            for (const r of wr) { if (r[2] > 0.05 && !NOGLO[hd.n] && tuH(i0 * 3.9 + r[0] * 17.3 + r[2] * 7.1 + side) < 0.52) GLO.push([[r[4], r[5]].map((u) => [Pg(i0 + u * L, W - d - 0.012, r[6]), Pg(i0 + u * L, W - d - 0.012, r[7])]), [r[0] - 0.09, r[1] + 0.09].map((u) => [Pg(i0 + clamp(u, 0, 1) * L, W - d - 0.02, r[2] - 0.1), Pg(i0 + clamp(u, 0, 1) * L, W - d - 0.02, Math.min(1, r[3] + 0.07))]), tuH(i0 * 1.9 + r[1] * 11)]); const u0 = flip ? 1 - r[5] : r[4], u1 = flip ? 1 - r[4] : r[5], fa = i0 + u0 * L, fb = i0 + u1 * L, ug = flip ? -0.004 : 0.004, Ua = (flip ? 1 - u0 : u0) + ug, Ub = (flip ? 1 - u1 : u1) - ug, Ui = Ua < Ub ? e : -e, v0 = r[6], v1 = r[7], w0 = v0 + (v0 > 0.05 ? 0.003 : 0), w1 = v1 - 0.003; /* the picture stops a hair inside the frame, or the plaster beside it shows as a dotted light line down the box's edge */
              quad(hb, [Pg(fa, W - d, v0), Pg(fb, W - d, v0), Pg(fa, W - d, v1), Pg(fb, W - d, v1)], [[Ua, w0], [Ub, w0], [Ua, w1], [Ub, w1]]);
              quad(hb, [Pg(fa, W, v0), Pg(fa, W - d, v0), Pg(fa, W, v1), Pg(fa, W - d, v1)], [[Ua, w0], [Ua + Ui, w0], [Ua, w1], [Ua + Ui, w1]]);
              quad(hb, [Pg(fb, W - d, v0), Pg(fb, W, v0), Pg(fb, W - d, v1), Pg(fb, W, v1)], [[Ub - Ui, w0], [Ub, w0], [Ub - Ui, w1], [Ub, w1]]);
              quad(hb, [Pg(fa, W - d, v1), Pg(fb, W - d, v1), Pg(fa, W, v1), Pg(fb, W, v1)], [[Ua, w1 - e], [Ub, w1 - e], [Ua, w1], [Ub, w1]]);
              const wf = (u1 - u0) * L, x = 0.07 / Math.max(0.3, wf) * (fb - fa), ga = fa - x, gb = fb + x, ua = fa * 0.37 % 1, ub = ua + wf / 1.7, UV = (a, b) => [[ua, a], [ub, a], [ua, b], [ub, b]];
              if (v0 > 0.05) { const s = 0.24; if (wrnd() < 0.5) { const np = (r[1] - r[0]) * L > 1.1 ? 3 : 2; for (let k = 0; k < np; k++) POTS.push(Pg(fa + (fb - fa) * (k + 0.5 + (-0.12 + wrnd() * 0.24)) / np, W - 0.15, v0)); } quad(hb, [Pg(fa, W - d, v0), Pg(fb, W - d, v0), Pg(fa, W, v0), Pg(fb, W, v0)], [[Ua, w0], [Ub, w0], [Ua, w0 + e], [Ub, w0 + e]]);
                quad(sb, [Pg(ga, W - s, v0, -0.1), Pg(gb, W - s, v0, -0.1), Pg(ga, W - s, v0), Pg(gb, W - s, v0)], UV(UB.f0, UB.f1));
                quad(sb, [Pg(ga, W - s, v0), Pg(gb, W - s, v0), Pg(ga, W, v0), Pg(gb, W, v0)], UV(UB.t0, UB.t1));
                quad(sb, [Pg(ga, W - s, v0, -0.1), Pg(gb, W - s, v0, -0.1), Pg(ga, W, v0, -0.1), Pg(gb, W, v0, -0.1)], UV(UB.u0, UB.u1)); }
              else { const s = 0.3, h = 0.4; STEPS.push([side, ga, gb]); quad(sb, [Pg(ga, W - s, 0), Pg(gb, W - s, 0), Pg(ga, W - s, 0, h), Pg(gb, W - s, 0, h)], UV(UB.f0, UB.f1));
                quad(sb, [Pg(ga, W - s, 0, h), Pg(gb, W - s, 0, h), Pg(ga, W, 0, h), Pg(gb, W, 0, h)], UV(UB.t0, UB.t1)); } } } }
        if (SHOP[hd.n] && i1 - i0 >= 3) { const L = i1 - i0, aw = SHOP[hd.n][0]; AWS.push([side, i0 + (flip ? 1 - aw[1] : aw[0]) * L, i0 + (flip ? 1 - aw[0] : aw[1]) * L]); SHOPS.push({ n: hd.n, w: L, at: (u0, u1) => STD.push([side, i0 + u0 * L, i0 + u1 * L]), h: tuH(i0 * 2.3 + side * 1.7), flip, p: (u, out, v, dy) => { const f = i0 + u * L, k = Math.max(0, Math.min(N - 2, Math.floor(f))), t = f - k, A = P(k, W - out, 0), Bq = P(k + 1, W - out, 0), yb = py[k] + (py[k + 1] - py[k]) * t - 0.25; return [A[0] + (Bq[0] - A[0]) * t, yb + (top - yb) * v + dy, A[2] + (Bq[2] - A[2]) * t]; } }); }
        /* v60: every street house is a closed building now: plaster back wall, a second roof slope down the back, full gable ends and a basalt base that goes down into the ground. Before, a house was a front and two ends under half a roof, so from the bends below you looked into an open shell with the front photo repeating underneath it */
        { const bk = bucket(bkMats[ti % 4]), FD = 14, hw = (top - py[(i0 + i1) >> 1] + 0.25) / 3.2;
          if (KD !== 2) strip(bucket(hd.m), i0, i1, (q) => { let u = (q - i0) / (i1 - i0); if (!flip) u = 1 - u; const a = P(q, W + DEP, py[q] - 0.25), b = P(q, W + DEP, top); return [a[0], a[1], a[2], u * SU, 0, b[0], b[1], b[2], u * SU, SV]; }); /* the back has windows too: the house's own photo, mirrored */
          strip(bucket(basaltMat), i0, i1, (q) => { const a = P(q, W + DEP, py[q] - FD), b = P(q, W + DEP, py[q] - 0.25); return [a[0], a[1], a[2], q / 2.6, 0, b[0], b[1], b[2], q / 2.6, (FD - 0.25) / 2.6]; });
          if (!KD) strip(bucket(roofMat), i0, i1, (q) => { const a = P(q, W + DEP * 0.6, top + 2.4), b = P(q, W + DEP + 0.5, top - 0.1); return [a[0], a[1], a[2], q / 3, 1.6, b[0], b[1], b[2], q / 3, 0.3]; });
          for (const ie of [i0, i1]) { const uw = Math.min(1, DEP / Math.max(4, hd.w)); if (!KD) quad(bucket(hd.m), [P(ie, W, py[ie] - 0.25), P(ie, W + DEP, py[ie] - 0.25), P(ie, W, top), P(ie, W + DEP, top)], [[0, 0], [uw, 0], [0, 1], [uw, 1]]);
            quad(bucket(basaltMat), [P(ie, W, py[ie] - FD), P(ie, W + DEP, py[ie] - FD), P(ie, W, py[ie] - 0.25), P(ie, W + DEP, py[ie] - 0.25)], [[0, 0], [DEP / 2.6, 0], [0, (FD - 0.25) / 2.6], [DEP / 2.6, (FD - 0.25) / 2.6]]);
            if (!KD) { quad(bk, [P(ie, W, top), P(ie, W + DEP * 0.6, top), P(ie, W, top), P(ie, W + DEP * 0.6, top + 2.4)], [[0, 0], [DEP * 0.6 / 3.2, 0], [0, 0], [DEP * 0.6 / 3.2, 0.75]]);
            quad(bk, [P(ie, W + DEP * 0.6, top), P(ie, W + DEP, top), P(ie, W + DEP * 0.6, top + 2.4), P(ie, W + DEP, top)], [[DEP * 0.6 / 3.2, 0], [DEP / 3.2, 0], [DEP * 0.6 / 3.2, 0.75], [DEP / 3.2, 0]]);
            { /* a stone verge under the edge of the tiles, and on some houses a little attic window */ const o = ie === i0 ? -1 : 1, k = Math.min(N - 2, ie), V = (lat, y, d) => { const A = P(ie, lat, y); return [A[0] + tx[k] * o * d, y, A[2] + tz[k] * o * d]; }, vq = (l0, y0, l1, y1) => { quad(bucket(corniceMat), [V(l0, y0 - 0.2, 0.08), V(l1, y1 - 0.2, 0.08), V(l0, y0 + 0.02, 0.08), V(l1, y1 + 0.02, 0.08)], [[0, UB.f0], [2.2, UB.f0], [0, UB.f1], [2.2, UB.f1]]); quad(bucket(corniceMat), [V(l0, y0 - 0.2, 0), V(l1, y1 - 0.2, 0), V(l0, y0 - 0.2, 0.08), V(l1, y1 - 0.2, 0.08)], [[0, UB.u0], [2.2, UB.u0], [0, UB.u1], [2.2, UB.u1]]); quad(bucket(roofMat), [V(l0, y0 + 0.02, 0.16), V(l1, y1 + 0.02, 0.16), V(l0, y0 + 0.05, -0.1), V(l1, y1 + 0.05, -0.1)], [[0, 0], [0, 1.6], [0.1, 0], [0.1, 1.6]]); };
              vq(W - 0.6, top + 0.08, W + DEP * 0.6, top + 2.4); vq(W + DEP * 0.6, top + 2.4, W + DEP + 0.5, top - 0.1);
              let wn = (WIN[hd.n] || []).filter((r) => r[2] > 0.05 && r[1] - r[0] < 0.36).pop(), wh0 = tuH(i0 * 2.9 + side + ie * 0.31); if (wn && wh0 < 0.6) { wn = wn.slice(4); const ww = (wn[1] - wn[0]) * hd.w * 0.42, hh = (wn[3] - wn[2]) * hd.h * 0.42, cl = W + DEP * 0.58, y0 = top + 0.35; quad(bucket(hd.m), [V(cl - ww, y0, 0.05), V(cl + ww, y0, 0.05), V(cl - ww, y0 + hh * 2, 0.05), V(cl + ww, y0 + hh * 2, 0.05)], [[wn[0], wn[2]], [wn[1], wn[2]], [wn[0], wn[3]], [wn[1], wn[3]]]); quad(bucket(corniceMat), [V(cl - ww - 0.08, y0 - 0.12, 0.12), V(cl + ww + 0.08, y0 - 0.12, 0.12), V(cl - ww - 0.08, y0, 0.12), V(cl + ww + 0.08, y0, 0.12)], [[0, UB.f0], [0.7, UB.f0], [0, UB.f1], [0.7, UB.f1]]); } } } } }
      }
      i += step;
    }
  }
  flush();
  if (SHOPS.length) { /* v60: canvas awnings on iron arms that breathe in the wind and let the low sun through, and trestles of fruit outside the shops. Cloth and fruit come from textures/shopfront.webp (tests/shopfront.py), 1280 dots high */
    const at = imgTex('textures/shopfront.webp'); at.wrapT = THREE.ClampToEdgeWrapping; const Y = (y) => 1 - y / 1280, NO = [-1, -1, -1, -1], mk = () => ({ p: [], u: [], s: [], i: [] }), A = mk(), B = mk(), C = mk();
    const q4 = (b, P, U, s) => { const n = b.p.length / 3; for (let k = 0; k < 4; k++) { b.p.push(...P[k]); b.u.push(...U[k]); b.s.push(s[k]); } b.i.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); };
    /* one awning: p(along 0..1, out from the wall, height share, metres up) gives a point, u0..u1 its ends, w the metres that 0..1 stands for */
    const awn = (b, p, u0, u1, w, h, v, out, dn, row) => { const len = (u1 - u0) * w, n = Math.max(4, Math.round(len / 0.45)), r0 = row * 200, X = (k) => (k / n) * len / 2.4 + h, U = (k) => u0 + (u1 - u0) * k / n;
      const prof = [[0.03, 0, r0 + 3, 0], [out * 0.5, -dn * 0.44, r0 + 64, 0.45], [out, -dn, r0 + 126, 0.12], [out + 0.015, -dn - 0.045, r0 + 136, 0.12], [out + 0.01, -dn - 0.24, r0 + 197, 1]];
      for (let r = 0; r < 4; r++) for (let k = 0; k < n; k++) { const E = prof[r], F = prof[r + 1], pt = (k2, e) => p(U(k2), e[0], v, e[1]); q4(b, [pt(k, F), pt(k + 1, F), pt(k, E), pt(k + 1, E)], [[X(k), Y(F[2])], [X(k + 1), Y(F[2])], [X(k), Y(E[2])], [X(k + 1), Y(E[2])]], [F[3], F[3], E[3], E[3]]); }
      /* iron arms, and the box the cloth rolls into */
      const uw = 0.022 / w, dk = [[0.1, Y(1150)], [0.12, Y(1150)], [0.1, Y(1170)], [0.12, Y(1170)]]; for (const t of len > 4 ? [0.02, 0.5, 0.98] : [0.03, 0.97]) { const u = u0 + (u1 - u0) * t; q4(b, [p(u - uw, 0, v, -dn - 0.3), p(u - uw, out, v, -dn - 0.03), p(u - uw, 0, v, -dn - 0.27), p(u - uw, out, v, -dn)], dk, NO); q4(b, [p(u - uw, 0, v, -dn - 0.3), p(u + uw, 0, v, -dn - 0.3), p(u - uw, out, v, -dn - 0.03), p(u + uw, out, v, -dn - 0.03)], dk, NO); }
      const bx = [[0, Y(r0 + 130)], [1, Y(r0 + 130)], [0, Y(r0 + 127)], [1, Y(r0 + 127)]]; q4(b, [p(u0, 0.1, v, -0.01), p(u1, 0.1, v, -0.01), p(u0, 0.1, v, 0.09), p(u1, 0.1, v, 0.09)], bx, NO); q4(b, [p(u0, 0.1, v, 0.09), p(u1, 0.1, v, 0.09), p(u0, 0, v, 0.09), p(u1, 0, v, 0.09)], bx, NO); };
    /* one stand of fruit: a trestle with baskets under it, crate fronts, a sloping bed of fruit and three rows of it heaped above; g0 = metres from p's zero up to the ground */
    const stand = (b, c, p, s0, s1, w, h, g0) => { const nc = Math.max(3, Math.round((s1 - s0) * w / 0.32)), c0 = Math.floor(h % 1 * 8) / 8, c1 = c0 + nc / 8, o = 0.36, hf = 0.5, hb = 0.78, pt = (u, l, y) => p(u, l, 0, g0 + y), uv = (y0, y1) => [[c0, Y(y0)], [c1, Y(y0)], [c0, Y(y1)], [c1, Y(y1)]];
      q4(b, [pt(s0, o, hf), pt(s1, o, hf), pt(s0, 0, hb), pt(s1, 0, hb)], uv(957, 802), NO);
      q4(b, [pt(s0, o + 0.02, hf - 0.13), pt(s1, o + 0.02, hf - 0.13), pt(s0, o + 0.02, hf + 0.03), pt(s1, o + 0.02, hf + 0.03)], uv(1022, 962), NO);
      q4(b, [pt(s0, o - 0.03, -0.25), pt(s1, o - 0.03, -0.25), pt(s0, o - 0.03, hf - 0.13), pt(s1, o - 0.03, hf - 0.13)], uv(1278, 1106), NO);
      for (const e of [s0, s1]) { q4(b, [pt(e, o + 0.02, hf - 0.13), pt(e, 0, hf - 0.13), pt(e, o + 0.02, hf + 0.03), pt(e, 0, hb + 0.03)], [[0.01, Y(1020)], [0.11, Y(1020)], [0.01, Y(964)], [0.11, Y(964)]], NO); q4(b, [pt(e, o - 0.03, -0.25), pt(e, 0, -0.25), pt(e, o - 0.03, hf - 0.13), pt(e, 0, hf - 0.13)], [[0.1, Y(1270)], [0.2, Y(1270)], [0.1, Y(1140)], [0.2, Y(1140)]], NO); }
      for (const [l, y] of [[0.05, hb - 0.05], [0.16, hf + 0.14], [0.27, hf + 0.06]]) q4(c, [pt(s0, l, y), pt(s1, l, y), pt(s0, l, y + 0.15), pt(s1, l, y + 0.15)], uv(1103, 1026), NO); };
    for (const sh of SHOPS) { const D = SHOP[sh.n], a = D[0], fx = (u0, u1) => (sh.flip ? [1 - u1, 1 - u0] : [u0, u1]), e = fx(a[0], a[1]); awn(a[5] === 1 || a[5] === 2 ? B : A, sh.p, e[0], e[1], sh.w, sh.h, a[2], a[3], a[4], a[5]);
      for (let k = 1; k < D.length; k++) { const f = fx(D[k][0], D[k][1]); sh.at(f[0], f[1]); stand(A, C, sh.p, f[0], f[1], sh.w, sh.h * 7.3 + k * 0.37, 0.25); } }
    const m = new THREE.MeshLambertMaterial({ map: at, side: THREE.DoubleSide, alphaTest: 0.5, color: 0xe8e4dc }); m.customProgramCacheKey = () => 'awning'; m.onBeforeCompile = (s) => { s.uniforms.gT = GT; s.vertexShader = 'attribute float sw; varying float vCl; uniform float gT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vCl = step(0.0, sw); float aph = position.x * 2.7 + position.z * 2.2; transformed += normal * max(sw, 0.0) * (sin(gT * 5.2 + aph) * 0.03 + sin(gT * 1.6 + aph * 0.35) * 0.035);');
      s.fragmentShader = 'varying float vCl;\n' + s.fragmentShader.replace('reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;', 'reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack; reflectedLight.directDiffuse = max(reflectedLight.directDiffuse, max(vLightFront, vLightBack) * 0.62 * vCl);'); };
    const mesh = (b, mat, cast) => { if (!b.p.length) return null; const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); ge.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); ge.setAttribute('sw', new THREE.Float32BufferAttribute(b.s, 1)); ge.setIndex(b.i); ge.computeVertexNormals(); const me = new THREE.Mesh(ge, mat); me.castShadow = cast; me.receiveShadow = true; me.frustumCulled = false; scene.add(me); return me; }; window.__shops = [mesh(A, m, true), mesh(B, m, true), mesh(C, m, false)]; window.__shopKit = { awn, stand, mk, mesh, at, q4, Y }; window.__shopAt = SHOPS.map((q) => [q.n, q.p(0.5, 1, 0, 0.25)]); }
  if (POTS.length) { /* v60: window-sill pots are photographs of real potted flowers now (terracotta pots of geraniums and daisies), each on two crossed cards so they hold up from any side. Before: a six-sided tub with faceted green and coloured blobs on top. */
    const pt = imgTex('textures/t2_pot_geranium.webp'); pt.wrapS = pt.wrapT = THREE.ClampToEdgeWrapping; const CE = [[631, 232, 742, 405, 0.2], [748, 227, 848, 405, 0.19], [853, 236, 973, 405, 0.2], [60, 2, 408, 421, 0.34]] /* left, top, right, bottom in the picture's dots, then the width in metres */, P3 = [], U3 = [], N3 = [], I3 = [];
    POTS.forEach((q, k) => { const pick = (k * 7 + ((Math.abs(q[0]) * 3) | 0)) % 9, ce = CE[pick === 8 ? 3 : pick % 3], w = ce[4] * (0.92 + ((k * 13) % 5) * 0.04), h = w * (ce[3] - ce[1]) / (ce[2] - ce[0]), u0 = ce[0] / 977, u1 = ce[2] / 977, v0 = 1 - ce[3] / 423, v1 = 1 - ce[1] / 423; for (let j = 0; j < 2; j++) { const an = k * 1.3 + j * Math.PI / 2, cx = Math.cos(an) * w / 2, cz = Math.sin(an) * w / 2, o = P3.length / 3; P3.push(q[0] - cx, q[1], q[2] - cz, q[0] + cx, q[1], q[2] + cz, q[0] - cx, q[1] + h, q[2] - cz, q[0] + cx, q[1] + h, q[2] + cz); U3.push(u0, v0, u1, v0, u0, v1, u1, v1); N3.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0); I3.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } });
    const pg3 = new THREE.BufferGeometry(); pg3.setAttribute('position', new THREE.Float32BufferAttribute(P3, 3)); pg3.setAttribute('uv', new THREE.Float32BufferAttribute(U3, 2)); pg3.setAttribute('normal', new THREE.Float32BufferAttribute(N3, 3)); pg3.setIndex(I3);
    const pm3 = new THREE.Mesh(pg3, new THREE.MeshLambertMaterial({ map: pt, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xe4e4e4 })); pm3.frustumCulled = false; scene.add(pm3); window.__pots = POTS.length; }
  if (GLO.length) { /* v60: somebody is at home. About half the windows glow at night and a few already at dusk: lamplight through the glass and the slats, and a soft spill of it on the wall around */
    const cv = document.createElement('canvas'); cv.width = 128; cv.height = 96; const g = cv.getContext('2d'); { const l = g.createLinearGradient(0, 0, 0, 96); l.addColorStop(0, 'rgb(150,84,30)'); l.addColorStop(0.35, 'rgb(255,186,96)'); l.addColorStop(0.75, 'rgb(236,150,64)'); l.addColorStop(1, 'rgb(120,62,22)'); g.fillStyle = l; g.fillRect(0, 0, 64, 96); g.fillStyle = 'rgba(20,10,4,.62)'; for (let y = 2; y < 96; y += 5) g.fillRect(0, y, 64, 2.4); const e = g.createLinearGradient(0, 0, 64, 0); e.addColorStop(0, 'rgba(0,0,0,.92)'); e.addColorStop(0.26, 'rgba(0,0,0,.42)'); e.addColorStop(0.34, 'rgba(0,0,0,0)'); e.addColorStop(0.66, 'rgba(0,0,0,0)'); e.addColorStop(0.74, 'rgba(0,0,0,.42)'); e.addColorStop(1, 'rgba(0,0,0,.92)'); g.fillStyle = e; g.fillRect(0, 0, 64, 96); g.fillStyle = 'rgba(16,8,4,.8)'; g.fillRect(30.5, 0, 3, 96); for (const y of [32, 62]) g.fillRect(20, y, 24, 2.5); g.fillStyle = '#000'; g.fillRect(64, 0, 64, 96); const r = g.createRadialGradient(96, 50, 4, 96, 50, 34); r.addColorStop(0, 'rgb(150,82,30)'); r.addColorStop(0.5, 'rgb(62,32,11)'); r.addColorStop(1, 'rgb(0,0,0)'); g.fillStyle = r; g.fillRect(65, 0, 63, 96); }
    const t = new THREE.CanvasTexture(cv), P = [], U = [], C = [], I = []; for (const [w, h, k] of GLO) { const v = 0.65 + 0.5 * k, wm = 0.82 + 0.36 * ((k * 7.3) % 1); [[h, 0.5, 1, v], [w, 0, 0.5, v]].forEach(([q, u0, u1, a]) => { const b = P.length / 3; P.push(...q[0][0], ...q[1][0], ...q[0][1], ...q[1][1]); U.push(u0 + 0.004, 0, u1 - 0.004, 0, u0 + 0.004, 1, u1 - 0.004, 1); for (let i = 0; i < 4; i++) C.push(a, a * wm, a * wm * wm, k); I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }); }
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); gg.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); gg.setAttribute('aC', new THREE.Float32BufferAttribute(C, 4)); gg.setIndex(I); const un = { t: { value: t }, on: { value: 0 } };
    const gm = new THREE.Mesh(gg, new THREE.ShaderMaterial({ uniforms: un, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexShader: 'attribute vec4 aC; uniform float on; varying vec2 vQ; varying vec3 vC; varying float vK; void main() { vQ = uv; vK = aC.w; vC = aC.rgb * (on > 0.5 ? 1.0 : step(0.74, aC.w) * on); vec4 mv = modelViewMatrix * vec4(position, 1.0); vC *= 1.0 - smoothstep(90.0, 260.0, -mv.z) * 0.6; gl_Position = projectionMatrix * mv; }', fragmentShader: 'uniform sampler2D t; varying vec2 vQ; varying vec3 vC; varying float vK; void main() { vec3 c = texture2D(t, vQ).rgb * vC; if (vQ.x < 0.5) { vec2 lp = vec2(0.12 + 0.26 * fract(vK * 13.7), 0.3 + 0.4 * fract(vK * 29.3)), d = (vQ - lp) * vec2(3.4, 1.5); c *= vec3(1.0, 0.9, 0.78) * (0.2 + 0.62 * exp(-dot(d, d) * 1.7)); } gl_FragColor = vec4(c, 1.0); }' })); gm.frustumCulled = false; gm.renderOrder = 2; scene.add(gm); window.__winGlow = gm; gm.userData.set = (k) => { un.on.value = k === 'night' ? 1 : k === 'gold' ? 0.42 : 0; gm.visible = un.on.value > 0; }; }
}

// ---------- v42: rooftops and gardens filling the slope below every viewpoint (all below eye level) ----------
const slopeCand = []; /* v60: the houses below each open stretch are only chosen here; they are stood on the real hillside further down, once it exists (before, they sat on an older, lower slope and the hillside buried them up to the eaves, like tents) */
{
  const facN = Object.values(window.__hfC || {}).length;
  for (const z of zones) { if (z.t !== 'open' || z.pier) continue; for (let q = z.a + 10; q < z.b - 10; q += R(4.5, 8)) { const p = at(q, {}); for (let row = 0; row < 3; row++) { if (rnd() < 0.22) continue;
    const L = W + 12 + row * 12 + R(-2.5, 2.5); if (Math.abs(p.k || 0) * (L + 6) > 0.35 || q - z.a < L * 0.35 || z.b - q < L * 0.35) continue; const hh = R(4, 8.5), w = R(5.5, 9), dd = R(6, 9);
    const lat = L * z.side, x = p.x + p.tz * lat, zz = p.z - p.tx * lat, a = Math.atan2(p.tx, p.tz) + R(-0.25, 0.25);
    slopeCand.push([x, zz, w, hh, dd, a, p.y, (rnd() * facN) | 0, R(1.6, 2.4)]);
    if (rnd() < 0.3) extraTrees.push({ s: q + R(-2, 2), side: z.side, off: L - W + R(5, 7), sc: R(0.6, 1.0), dy: -3 - 0.42 * (L - 2) }); } } }
  window.__slopeH = slopeCand.length;
}


// ---------- trees (Monte gardens) + bougainvillea ----------
{
  const trees = [];
  for (const z of zones) if (z.t === 'garden') for (const side of [1, -1]) { let q = z.a + 4; while (q < z.b) { if (side > 0 || (rnd() < 0.3 && q > 40)) trees.push({ s: q, side, off: side > 0 ? R(2.5, 12) : R(1.4, 3.2), sc: side > 0 ? R(0.8, 1.5) : R(0.5, 0.8), dy: 0 }); q += R(6, 11); } }
  for (const t of extraTrees) trees.push(t);
  const d = new THREE.Object3D(), c = new THREE.Color();
  { const T2 = { cp: ['t2_canary_palm.webp', 0.694, 10], wa: ['t2_washingtonia.webp', 0.286, 14], ba: ['t2_banana.webp', 0.782, 5.8], ja: ['t2_jacaranda.webp', 1.053, 8.5, 0x8c8c8c], fl: ['t2_flame.webp', 1.637, 7.5], dr: ['t2_dragon.webp', 1.069, 6.5, 0xa0a0a0], fp: ['t2_fern_poinsettia.webp', 0.993, 5], pl: ['t2_plane.webp', 0.713, 10.5], cy: ['t_cyp.webp', 0.21, 9] };
    const TD = [['ja', 'fp', 'dr', 'cp', 'pl', 'cy', 'fp', 'ja'], ['ba', 'ja', 'fp', 'cp', 'ba', 'pl'], ['ja', 'cp', 'ba', 'fl', 'dr', 'wa'], ['cp', 'wa', 'fl', 'ja', 'ba'], ['wa', 'cp', 'fl', 'ja'], ['cp', 'wa', 'fl', 'dr', 'wa']];
    const TT = (TD[GD ? 2 : DI] || TD[0]).map((k) => T2[k]); let ti = 0;
    for (const t of trees) { const p = at(t.s, {}), T = TT[(ti++ * 5 + (t.s | 0)) % TT.length], h = T[2] * t.sc, lat = (W + (h > 5.5 ? Math.max(t.off, 3.4) : Math.max(t.off, 1.2))) * t.side;
      treeCard(T[0], T[1], h, p.x + p.tz * lat, p.y + (t.dy || 0) - 0.4, p.z - p.tx * lat, t.s, T[3]); } }
  const bg = []; for (let q = 8; q < LEN; q += R(4, 10)) for (const side of [1, -1]) if (rnd() < 0.35) bg.push({ s: q, side });
  const bm = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshLambertMaterial({ map: bougTex, color: 0xffffff }), bg.length);
  const pk = [0xc2185b, 0xe0457b, 0xb0267f];
  bg.forEach((b, k) => { const p = at(b.s, {}), lat = W * b.side, hh = WT[b.side][b.s | 0] || -60; d.position.set(p.x + p.tz * lat, p.y + hh + 0.15, p.z - p.tx * lat); const sc = R(0.3, 0.65); d.scale.set(sc * 1.6, sc * 0.7, sc * 1.1); d.rotation.set(0, rnd() * 6, 0); d.updateMatrix(); bm.setMatrixAt(k, d.matrix); bm.setColorAt(k, c.setHSL(0.92, 0.25, 0.75 + rnd() * 0.2)); });
  bm.castShadow = true; bm.frustumCulled = false; /* v42: blobs removed */
}

/* v60: every cable (street wires, festa strings, the cable car, balloon ropes) is a smooth round line with a real thickness. The browser's own lines are one dot wide whatever the screen, so on a sharp phone they broke up into dashes. pts = pairs of points, rad = half the thickness in metres */
const WIRE_RES = { value: new THREE.Vector2(1, 1) };
function wires(pts, color, rad) {
  const n = pts.length / 6, P = new Float32Array(n * 12), O = new Float32Array(n * 12), D = new Float32Array(n * 4), I = [];
  for (let i = 0; i < n; i++) { const a = pts.slice(i * 6, i * 6 + 3), b = pts.slice(i * 6 + 3, i * 6 + 6); for (let k = 0; k < 4; k++) { P.set(k < 2 ? a : b, (i * 4 + k) * 3); O.set(k < 2 ? b : a, (i * 4 + k) * 3); D[i * 4 + k] = k === 0 || k === 3 ? 1 : -1; } I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('oth', new THREE.BufferAttribute(O, 3)); g.setAttribute('sd', new THREE.BufferAttribute(D, 1)); g.setIndex(I);
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, side: THREE.DoubleSide }), R0 = { value: rad };
  m.onBeforeCompile = (sh) => { sh.uniforms.wRes = WIRE_RES; sh.uniforms.wRad = R0;
    sh.vertexShader = 'attribute vec3 oth;\nattribute float sd;\nuniform vec2 wRes;\nuniform float wRad;\nvarying float vWs;\nvarying float vWw;\nvarying float vWa;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vec4 wO = projectionMatrix * modelViewMatrix * vec4(oth, 1.0); vec2 wA = gl_Position.xy / max(gl_Position.w, 0.05) * wRes, wB = wO.xy / max(wO.w, 0.05) * wRes, wd = wB - wA; float wl = length(wd); wd = wl > 0.001 ? wd / wl : vec2(1.0, 0.0);
      float wp = wRad * projectionMatrix[1][1] * wRes.y * 0.5 / max(gl_Position.w, 0.05), ww = max(wp, 0.55) + 0.5; vWs = sd; vWw = ww; vWa = min(1.0, wp / 0.55);
      if (gl_Position.w > 0.05) gl_Position.xy += vec2(-wd.y, wd.x) * sd * ww * 2.0 / wRes * gl_Position.w;`);
    sh.fragmentShader = 'varying float vWs;\nvarying float vWw;\nvarying float vWa;\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.a *= clamp((1.0 - abs(vWs)) * vWw, 0.0, 1.0) * max(vWa, 0.3);'); };
  m.customProgramCacheKey = () => 'wire1';
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.onBeforeRender = (r) => { const t = r.getRenderTarget(); if (t) WIRE_RES.value.set(t.width, t.height); else r.getDrawingBufferSize(WIRE_RES.value); }; return o;
}
// ---------- power lines ----------
{
  const pts = [];
  for (let s = 40; s < (GD ? 1630 : N - 10); s += 65) {
    const p = at(s, {});
    const nx = p.tz, nz = -p.tx;
    for (let w = inMk(s, 4) ? 3 : 0; w < 3; w++) { /* no street wires through the market hall */
      const q = at(s + w * 0.4, {});
      const L = [q.x + nx * (W + 0.6), q.y + 8.4 + w * 0.15, q.z + nz * (W + 0.6)];
      const Rr = [q.x - nx * (W + 0.6), q.y + 8.4 + w * 0.15, q.z - nz * (W + 0.6)];
      let prev = L;
      for (let k = 1; k <= 8; k++) {
        const t = k / 8, sag = Math.sin(t * Math.PI) * 0.9;
        const cur = [L[0] + (Rr[0] - L[0]) * t, L[1] + (Rr[1] - L[1]) * t - sag, L[2] + (Rr[2] - L[2]) * t];
        pts.push(...prev, ...cur); prev = cur;
      }
    }
  }
  scene.add(window.__pwl = wires(pts, 0x1e1e1e, 0.012));
  { const ss = []; for (let s = 40; s < (GD ? 1630 : N - 10); s += 65) ss.push(s); const pg = new THREE.CylinderGeometry(0.07, 0.1, 9.4, 7); pg.translate(0, 4.7, 0); const pmh = new THREE.InstancedMesh(pg, new THREE.MeshLambertMaterial({ color: 0x4a3a2c }), ss.length * 2), dd = new THREE.Object3D(); ss.forEach((s, i) => { const p = at(s + 0.4, {}); for (const sd of [1, -1]) { dd.position.set(p.x + p.tz * sd * (W + 0.6), p.y - 0.6, p.z - p.tx * sd * (W + 0.6)); dd.updateMatrix(); pmh.setMatrixAt(i * 2 + (sd > 0 ? 0 : 1), dd.matrix); } }); pmh.frustumCulled = false; scene.add(pmh); }
}

// ---------- drains (bump strips) ----------
const drains = [];
{
  let s = 45;
  while (s < LEN - 20) { drains.push(s); s += R(34, 70); }
  const geo = new THREE.BoxGeometry(0.45, 0.03, W * 2);
  const dt = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#9a9283'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#6a665f'; g.fillRect(18, 0, 92, 128); g.fillStyle = '#827d74'; g.fillRect(18, 0, 4, 128); g.fillRect(106, 0, 4, 128); for (let y = 0; y < 128; y += 32) { g.fillStyle = '#1b1b1d'; g.fillRect(30, y + 9, 68, 12); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(30, y + 21, 68, 3); g.fillStyle = '#8b867c'; g.fillRect(62, y + 9, 4, 12); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 12); t.encoding = THREE.sRGBEncoding; t.anisotropy = maxAniso; return t; })();
  const im = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ map: dt }), drains.length);
  const d = new THREE.Object3D();
  drains.forEach((s, k) => {
    const p = at(s, {}); d.position.set(p.x, p.y + 0.02, p.z); d.rotation.set(0, Math.atan2(-p.tz, p.tx), 0); d.updateMatrix(); im.setMatrixAt(k, d.matrix);
  });
  im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
}

// ---------- parked cars ----------
const CAR_W = 1.7, CAR_HALF = 2.2;
/* v60: anything parked stands on the slope of the street, nose up or nose down with it, over a soft shadow in its own shape. (Cars stood dead level on a one-in-eight street, front wheels in the air, on a hard-edged grey rectangle.) */
const shadeUnder = (() => { let m = null; return () => { if (m) return m; const w = 48, h = 96, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), d = x.createImageData(w, h), ss = (a, b, t) => { t = Math.max(0, Math.min(1, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = Math.abs((i + 0.5) / w * 2 - 1), v = Math.abs((j + 0.5) / h * 2 - 1); d.data[(j * w + i) * 4 + 3] = 178 * (1 - ss(0.42, 0.98, u)) * (1 - ss(0.66, 0.98, v)); }
  x.putImageData(d, 0, 0); m = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }); return m; }; })();
function park(g, p, turn, w, l) { const a = Math.atan2(p.tx, p.tz), sl = Math.atan(p.slope); g.rotation.order = 'YXZ'; g.rotation.set(sl * Math.cos(turn), a + turn, -sl * Math.sin(turn)); if (!w) return; const sh = new THREE.Mesh(new THREE.PlaneGeometry(w, l), shadeUnder()); sh.rotation.order = 'YXZ'; sh.rotation.set(sl - Math.PI / 2, a + turn, 0); sh.position.set(g.position.x, g.position.y + 0.025, g.position.z); sh.renderOrder = 1; scene.add(sh); }
const carGroups = [];
const cars = [];
{
  const colours = [0xa13b2e, 0x2f4d6b, 0xd9d6cf, 0x3a3d40, 0x6b7a63, 0xb8a46a];
  const bodyG = new THREE.BoxGeometry(4.2, 0.75, CAR_W), cabG = new THREE.BoxGeometry(2.2, 0.62, CAR_W - 0.12);
  const wheelG = new THREE.CylinderGeometry(0.32, 0.32, 0.25, 10); wheelG.rotateX(Math.PI / 2);
  const glass = new THREE.MeshLambertMaterial({ color: 0x232a30 }), tyre = new THREE.MeshLambertMaterial({ color: 0x151515 });
  let s = 110;
  while (s < (GD ? 1620 : LEN - 60)) {
    const side = rnd() < 0.5 ? -1 : 1;
    if (inMk(s, 8)) { s += 22; continue; }
    cars.push({ s, side, w: CAR_W, half: CAR_HALF });
    const p = at(s, {}); const nx = p.tz * side, nz = -p.tx * side, lat = W - CAR_W / 2 - 0.05;
    const g = new THREE.Group();
    const body = new THREE.Mesh(bodyG, new THREE.MeshLambertMaterial({ color: colours[(rnd() * colours.length) | 0] })); body.position.y = 0.6;
    const cab = new THREE.Mesh(cabG, glass); cab.position.set(-0.1, 1.28, 0);
    g.add(body, cab);
    for (const [wx, wz] of [[1.3, 0.8], [1.3, -0.8], [-1.3, 0.8], [-1.3, -0.8]]) { const w = new THREE.Mesh(wheelG, tyre); w.position.set(wx, 0.32, wz); g.add(w); }
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    g.position.set(p.x + nx * lat, p.y, p.z + nz * lat); g.rotation.y = Math.atan2(-p.tz, p.tx);
    scene.add(g); carGroups.push(g);
    s += R(45, 85);
  }
}

// ---------- v40: real Funchal street details (from Matthew's walk) ----------
{
  const q = {}, d = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0);
  // festa bulb strings across the lane (daytime: wire + clear bulbs; night glow is the Points layer)
  { const wp = [], bl = [], fgs = []; for (let s = 6; s < LEN + 30; s += 11) { const si = s | 0; let ok = !zoneAt(si) && !inMk(s, 4); for (let o = -1; o <= 1 && ok; o++) for (const sd of [1, -1]) if ((WT[sd][Math.max(0, Math.min(N, si + o))] || 0) < 5.8) ok = false; if (!ok) continue; at(s, q); let prev = null; for (let k = 0; k <= 8; k++) { const u = k / 8 * 2 - 1, lat = u * W, h = 5.4 - (1 - u * u) * 0.8, P3 = [q.x + q.tz * lat, q.y + h, q.z - q.tx * lat]; if (prev) { wp.push(...prev, ...P3); fgs.push([prev, P3, q.tx, q.tz]); } prev = P3; P3[3] = s; bl.push(P3); } }
    for (let s = 14; s < LEN - 6; s += 13) { const si = s | 0; if (zoneAt(si) || inMk(s, 4)) continue; let hm = 9; for (let o = -1; o <= 1; o++) for (const sd of [1, -1]) hm = Math.min(hm, HT[sd][Math.max(0, Math.min(N, si + o))] || 0); if (hm < 5.9 || bl.some((p) => Math.abs(p[3] - s) < 5)) continue; at(s, q); const h0 = Math.min(hm, 7.4) - 0.55; let prev = null; for (let k = 0; k <= 8; k++) { const u = k / 8 * 2 - 1, lat = u * (W - 0.05), h = h0 - (1 - u * u) * 0.75, P3 = [q.x + q.tz * lat, q.y + h, q.z - q.tx * lat]; if (prev) { wp.push(...prev, ...P3); fgs.push([prev, P3, q.tx, q.tz]); } prev = P3; } }
    if (wp.length) scene.add(wires(wp, 0x2a2a2a, 0.009));
    const bg = new THREE.SphereGeometry(0.06, 7, 5); bg.translate(0, -0.08, 0); const bm = new THREE.InstancedMesh(bg, new THREE.MeshLambertMaterial({ color: 0xf4f0e2, emissive: 0x3a362c }), bl.length);
    bl.forEach((p, k) => { d.position.set(p[0], p[1], p[2]); d.rotation.set(0, 0, 0); d.scale.set(1, 1.3, 1); d.updateMatrix(); bm.setMatrixAt(k, d.matrix); }); bm.frustumCulled = false; scene.add(bm); window.__bulbStr = bm;
    /* v60: festa bunting on the same wires: little paper flags in the island's party colours, each one fluttering from its top edge */
    if (fgs.length) { const FC = [[0.86, 0.16, 0.14], [0.98, 0.78, 0.12], [0.12, 0.5, 0.3], [0.14, 0.36, 0.72], [0.96, 0.95, 0.9], [0.92, 0.42, 0.6]], fp = [], fn = [], fu = [], fc = []; let n = 0;
      for (const [A, B, ttx, ttz] of fgs) for (const t of [0.14, 0.5, 0.86]) { const hw = 0.15 / Math.hypot(B[0] - A[0], B[2] - A[2]), L = (u) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u - 0.015, A[2] + (B[2] - A[2]) * u], a = L(t - hw), b = L(t + hw), m = L(t), c = FC[(n * 7 + ((n / 3) | 0)) % 6]; n++; fp.push(...a, ...b, m[0], m[1] - 0.36, m[2]); fu.push(0, 0, 1, 0, 0.5, 1); for (let k = 0; k < 3; k++) { fn.push(ttx, 0, ttz); fc.push(...c); } }
      const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(fp, 3)); fg.setAttribute('normal', new THREE.Float32BufferAttribute(fn, 3)); fg.setAttribute('uv', new THREE.Float32BufferAttribute(fu, 2)); fg.setAttribute('color', new THREE.Float32BufferAttribute(fc, 3));
      const fm = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, color: 0xe6e0d6 }); fm.customProgramCacheKey = () => 'bunting'; fm.onBeforeCompile = (sh) => { sh.uniforms.gT = GT; sh.vertexShader = 'uniform float gT;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  float fph = position.x * 3.1 + position.z * 2.3; transformed += normal * (sin(gT * 6.3 + fph) * 0.07 + sin(gT * 2.1 + fph * 0.3) * 0.06 + 0.07) * uv.y; transformed.y += abs(sin(gT * 6.3 + fph)) * 0.03 * uv.y;'); };
      const fl = new THREE.Mesh(fg, fm); fl.frustumCulled = false; scene.add(fl); window.__bunting = n; } }
  // yellow edge lines on asphalt streets
  if (DC.yl || GD) { const ym = new THREE.MeshLambertMaterial({ color: 0xc79a35, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); /* old road paint: fine scuffs and flaked edges, thinner where wheels cross it. Cut out with coarse noise it broke up into yellow crumbs */ ym.customProgramCacheKey = () => 'yline'; ym.onBeforeCompile = (sh) => { sh.uniforms.pNoise = { value: gNoiseTex }; sh.vertexShader = 'varying vec3 vXZ;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vXZ = vec3(position.xz, uv.x);'); sh.fragmentShader = 'uniform sampler2D pNoise; varying vec3 vXZ;\n' + sh.fragmentShader.replace('#include <map_fragment>', `float y1 = texture2D(pNoise, vXZ.xy * 0.045).r, y2 = texture2D(pNoise, vXZ.xy * 0.9).g, y3 = texture2D(pNoise, vXZ.xy * 4.3).r, y4 = texture2D(pNoise, vXZ.xy * 11.0).g;
      float worn = smoothstep(0.42, 0.62, y1), thr = mix(0.74, 0.53, worn), pw = y2 * 0.3 + y3 * 0.35 + y4 * 0.35, ed = min(vXZ.z, 1.0 - vXZ.z) * 2.0;
      diffuseColor.a *= (1.0 - smoothstep(thr - 0.05, thr + 0.05, pw)) * smoothstep(0.0, 0.3, ed + (y4 - 0.5) * 0.5) * mix(0.95, 0.7, worn); diffuseColor.rgb *= 0.62 + 0.55 * y3;`); };
    const i0 = GD ? 300 : 0, i1 = GD ? 1200 : N - 1; for (const sd of [1, -1]) strip(bucket(ym), i0, i1, (i) => { const nx = tz[i] * sd, nz = -tx[i] * sd, a = W - 0.5, b = W - 0.38; /* on the tarmac beside the kerb: it used to run underneath the kerb stones and flicker through them */ return [px[i] + nx * a, py[i] + 0.012, pz[i] + nz * a, 0, 0, px[i] + nx * b, py[i] + 0.012, pz[i] + nz * b, 1, 0]; }); flush(); }
  // round traffic mirrors and blue one-way signs on the outside of bends
  { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'); c.fillStyle = '#1f5fbf'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(64, 64, 58, 0, 7); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(64, 22); c.lineTo(94, 56); c.lineTo(74, 56); c.lineTo(74, 104); c.lineTo(54, 104); c.lineTo(54, 56); c.lineTo(34, 56); c.closePath(); c.fill();
    const signM = new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }), poleM = new THREE.MeshLambertMaterial({ color: 0x8e9296 }), rimM = new THREE.MeshLambertMaterial({ color: 0xe0561a, side: THREE.DoubleSide }), glM = new THREE.MeshBasicMaterial({ map: imgTex('textures/mirror.webp'), color: 0xd8d4cc, transparent: true });
    const poleG = new THREE.CylinderGeometry(0.045, 0.05, 3.0, 8).translate(0, 1.5, 0), /* v60: the glass is a real dome that fills its ring and shows the street behind squeezed into it (tests/mirror.py). It was a small grey dot in a ring that stood half inside the wall */ rimG = new THREE.TorusGeometry(0.37, 0.05, 10, 32), glG = (() => { const e = new THREE.SphereGeometry(0.75, 24, 8, 0, Math.PI * 2, 0, 0.51).rotateX(Math.PI / 2).translate(0, 0, -0.655), p = e.attributes.position, u = e.attributes.uv; for (let k = 0; k < p.count; k++) u.setXY(k, 0.5 + p.getX(k) / 0.74, 0.5 + p.getY(k) / 0.74); return e; })(), backG = new THREE.SphereGeometry(0.39, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.3, 1).rotateX(-Math.PI / 2), hoodG = new THREE.CylinderGeometry(0.42, 0.42, 0.2, 24, 1, true, Math.PI * 0.55, Math.PI * 0.9).rotateX(Math.PI / 2).translate(0, 0, 0.1), armG = new THREE.CylinderGeometry(0.03, 0.03, 0.6, 8).rotateZ(Math.PI / 2).translate(-0.24, 0, 0), sgG = new THREE.CircleGeometry(0.26, 20);
    let last = -999; window.__mirrors = [];
    for (let s = 60; s < (GD ? 1620 : LEN - 40); s += 2) { if (s - last < 95 || zoneAt(s) || inMk(s, 6) || carNear(s, 5)) continue;
      const a = at(s - 8, {}), b = at(s + 8, {}), turn = a.tx * b.tz - a.tz * b.tx; if (Math.abs(turn) < 0.16) continue;
      const sd = turn > 0 ? 1 : -1; if (lowAt(s, sd)) continue; if ((window.__aws || []).some((r) => r[0] === sd && s > r[1] - 0.8 && s < r[2] + 0.8)) continue; /* not through a shop's awning */ last = s; at(s, q);
      const g = new THREE.Group(), lat = (W - 0.13) * sd; g.position.set(q.x + q.tz * lat, q.y, q.z - q.tx * lat); g.rotation.y = Math.atan2(-q.tx, -q.tz);
      const pole = new THREE.Mesh(poleG, poleM); g.add(pole);
      const mr = new THREE.Group(); mr.position.set(sd * 0.5, 2.95, 0); mr.add(new THREE.Mesh(rimG, rimM), new THREE.Mesh(glG, glM), new THREE.Mesh(backG, rimM), new THREE.Mesh(hoodG, rimM)); mr.rotation.set(0.12, -sd * 0.3, 0); g.add(mr); { const am = new THREE.Mesh(armG, poleM); am.position.set(sd * 0.5, 2.95, -0.1); am.scale.x = sd; g.add(am); }
      if ((s / 2 | 0) % 2 === 0) { const sg = new THREE.Mesh(sgG, signM); sg.position.set(sd * 0.2, 2.2, 0.06); g.add(sg); }
      g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(g); window.__mirrors.push(s); } }
  // yellow and black handrails along the low walls at the viewpoints
  { const ps = []; for (const sd of [1, -1]) for (let s = 2; s < N - 2; s += 2.2) { const z = zoneAt(s); if (!z || z.t !== 'open' || z.pier || !lowAt(s | 0, sd)) continue; ps.push([s, sd]); }
    const yG = new THREE.CylinderGeometry(0.035, 0.035, 0.55, 6).translate(0, 0.275, 0), kG = new THREE.CylinderGeometry(0.036, 0.036, 0.4, 6).translate(0, 0.75, 0);
    const yM = new THREE.InstancedMesh(yG, new THREE.MeshLambertMaterial({ color: 0xc99f2a }), ps.length), kM = new THREE.InstancedMesh(kG, new THREE.MeshLambertMaterial({ color: 0x222224 }), ps.length), rp = [];
    ps.forEach(([s, sd], k) => { at(s, q); const lat = (W + 0.2) * sd, y = q.y + 0.95; d.position.set(q.x + q.tz * lat, y, q.z - q.tx * lat); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1); d.updateMatrix(); yM.setMatrixAt(k, d.matrix); kM.setMatrixAt(k, d.matrix);
      const n = ps[k + 1]; if (n && n[1] === sd && n[0] - s < 2.5) { const r = at(n[0], {}); rp.push(d.position.x, y + 0.92, d.position.z, r.x + r.tz * lat, r.y + 0.95 + 0.92, r.z - r.tx * lat); } });
    yM.frustumCulled = kM.frustumCulled = false; yM.castShadow = kM.castShadow = true; scene.add(yM, kM);
    { /* v60: the rails are iron tubes you can see the light on (were one-pixel lines) */ const nr = rp.length / 6, rl = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.021, 0.021, 1, 6, 1, true).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x39413f }), nr * 2), A = new THREE.Vector3(), B = new THREE.Vector3(); for (let k = 0; k < nr; k++) for (const e of [0, 1]) { A.fromArray(rp, k * 6); B.fromArray(rp, k * 6 + 3); A.y -= e * 0.42; B.y -= e * 0.42; d.position.copy(A).add(B).multiplyScalar(0.5); d.scale.set(1, 1, A.distanceTo(B) + 0.02); d.lookAt(B); d.updateMatrix(); rl.setMatrixAt(k * 2 + e, d.matrix); } d.scale.set(1, 1, 1); d.rotation.set(0, 0, 0); rl.frustumCulled = false; rl.castShadow = true; scene.add(rl); } }
}

// ---------- hillside, Funchal, sea ----------
const seaY = py[N] - 45, seaL = GD ? py[N] - 2.5 : seaY; /* seaL: the water you see. On the last level it lies just under the pier */
const samp = []; for (let j = 0; j < N; j += 3) samp.push(j);
function terrainH(x, z) { let h = 1e9; for (const j of samp) { const v = py[j] - 9 - 0.55 * Math.hypot(px[j] - x, pz[j] - z); if (v < h) h = v; } return h; }
let shipSpot = null;
{
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let j = 0; j < N; j += 5) { x0 = Math.min(x0, px[j]); x1 = Math.max(x1, px[j]); z0 = Math.min(z0, pz[j]); z1 = Math.max(z1, pz[j]); }
  // v58 solid world: a real hillside. Uphill (left) the land climbs behind the houses, downhill (right) it falls away towards Funchal, and the whole of it is covered in houses, roofs and trees, so nothing sits on a void.
  const PAD = 420, CELL = 10; x0 -= PAD; z0 -= PAD; x1 += PAD; z1 += PAD;
  const nx = Math.ceil((x1 - x0) / CELL) + 1, nz = Math.ceil((z1 - z0) / CELL) + 1;
  const pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), uvs = new Float32Array(nx * nz * 2), dm = new Float32Array(nx * nz), H = new Float32Array(nx * nz), JN = new Int32Array(nx * nz);
  const idx = [], c = new THREE.Color(), ns = samp.length;
  for (let gz = 0; gz < nz; gz++) for (let gx = 0; gx < nx; gx++) {
    const x = x0 + gx * CELL, z = z0 + gz * CELL; let sw = 0, sh = 0, d0 = 1e12, jn = 0;
    for (let q = 0; q < ns; q++) { const j = samp[q], dx = x - px[j], dz = z - pz[j], d2 = dx * dx + dz * dz; if (d2 < d0) { d0 = d2; jn = j; } const lat = dx * tz[j] - dz * tx[j]; let f = lat > 0 ? -2.5 + 0.3 * Math.max(0, lat - 12) : GD && j > 1628 ? -2.5 - 1.3 * Math.max(0, -lat - 4) : -2.5 - 0.42 * Math.max(0, -lat - 8); f = f > 30 ? 30 : f < -120 ? -120 : f; const w0 = 1 / (d2 + 30), w = w0 * w0 * w0 * w0; sw += w; sh += w * (py[j] + f); }
    let h = sh / sw; d0 = Math.sqrt(d0); if (d0 < 13) h = Math.min(h, py[jn] - 2.5); else { if (d0 < 24) h = Math.min(h, py[jn] - 2.5 + 0.35 * (d0 - 13)); h += (Math.sin(x * 0.021) * Math.cos(z * 0.017) + Math.sin(x * 0.05 + z * 0.043) * 0.5) * 2.5 * Math.min(1, (d0 - 13) / 40); }
    if (GD) { /* the land draws back from the last 45 m, so the pier stands out in the water */ const al = (x - px[N - 1]) * tx[N - 1] + (z - pz[N - 1]) * tz[N - 1] + 45; if (al > 0) h = Math.min(h, seaL + 7 + 8 * Math.min(1, d0 / 60)) - al * 0.42; }
    { const ln = (x - px[jn]) * tz[jn] - (z - pz[jn]) * tx[jn]; if (ln < 0 && d0 > 280) h -= (d0 - 280) * 0.9; } const k = gz * nx + gx; H[k] = h; dm[k] = d0; JN[k] = jn; pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z; uvs[k * 2] = x / 22; uvs[k * 2 + 1] = z / 22;
    const t = Math.random(); c.setHSL(0.27 - t * 0.05, 0.34, 0.3 + t * 0.1 + Math.sin(x * 0.013 + z * 0.019) * 0.04);
    col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
    if (gx > 0 && gz > 0) { idx.push(k - nx - 1, k - nx, k - 1, k - nx, k, k - 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals();
  { /* v60: the land is still unlit (so the low sun cannot turn it orange), but the light is painted into it once: slopes facing the sun are warm and bright, slopes turned away are cooler and darker, so the hills have shape */ const nr = g.attributes.normal.array; for (let k = 0; k < nx * nz; k++) { const nl = Math.max(0, nr[k * 3] * SUN_LOW.x + nr[k * 3 + 1] * SUN_LOW.y + nr[k * 3 + 2] * SUN_LOW.z), f = Math.pow(Math.min(1, nl * 1.9), 0.8), v = 0.9 + (col[k * 3 + 1] - 0.3) * 0.9; col[k * 3] = (0.6 + 0.62 * f) * v; col[k * 3 + 1] = (0.7 + 0.44 * f) * v; col[k * 3 + 2] = (0.78 + 0.1 * f) * v; if (GD && H[k] < seaL + 2) { const q = clamp((seaL + 2 - H[k]) / 2.5, 0, 1); col[k * 3] *= 1 - 0.6 * q; col[k * 3 + 1] *= 1 - 0.7 * q; col[k * 3 + 2] *= 1 - 0.55 * q; } } }
  const tm = new THREE.Mesh(g, groundify(new THREE.MeshBasicMaterial({ vertexColors: true, map: lawnTex, side: THREE.DoubleSide }), 14, 90, 0.1, 1)); tm.frustumCulled = false; /* unlit on purpose: the strong low sun turned sunlit grass orange */ if (!/noworld/.test(location.hash)) scene.add(tm); window.__land = tm;
  // the town on the hillside: house boxes with the real house fronts and tiled roofs, plus trees, all sitting on the land
  if (!/noworld/.test(location.hash)) { const fac = Object.values(window.__hfC || {}), rT = imgTex('textures/roof.jpg'); rT.repeat.set(3, 2); const roofM = [new THREE.MeshLambertMaterial({ map: rT, color: 0xe8b8a0, side: THREE.DoubleSide }), new THREE.MeshLambertMaterial({ map: plCream, color: 0xf0e8da })], hsB = fac.map(() => []), hsR = [], hsF = [], tA = [], tB = [], hC = [], placed = [], shB = [], fT = imgTex('textures/wall_rubble.jpg'); fT.repeat.set(3, 3); const baseM = new THREE.MeshLambertMaterial({ map: fT, color: 0x948a7e }) /* v60: each hillside house stands on a basalt terrace wall, as they do in Madeira. Before, the house front itself was stretched 7 m down into the ground, so on steep ground a house showed as a tall blank tower with its windows cut off */;
    for (let gz = 1; gz < nz - 1; gz++) for (let gx = 1; gx < nx - 1; gx++) { const k = gz * nx + gx, d0 = dm[k]; if (d0 < 25 || d0 > 410 || H[k] < seaY + 3) continue; const r = rnd(), jn = JN[k], x = pos[k * 3] + R(-3, 3), z = pos[k * 3 + 2] + R(-3, 3), y = H[k];
      if (fac.length && r < 0.24 * (1 - d0 / 1400)) { const w = R(7, 12), h = R(4.5, 9), dd = R(7, 10), a = Math.atan2(tx[jn], tz[jn]) + R(-0.35, 0.35) + (rnd() < 0.25 ? 1.5708 : 0); hC.push([x, z, w, h, dd, a, 1e9, (rnd() * fac.length) | 0, R(1.5, 2.3)]); }
      else if (r > 0.72 && d0 > 42) (rnd() < 0.5 ? tA : tB).push([x, y - 0.5, z, R(1.5, 2.6), R(6, 11), 1, rnd() * 6]); }
    const d = new THREE.Object3D(), bg = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), rg = (() => { /* a pitched roof: two tiled slopes that overhang the walls, and a plaster gable end under each side. Tiles are drawn at their true size (about 20 cm wide) */ const g = new THREE.BufferGeometry(), e = 0.56, c = 0.5, uw = 1.15, vh = 0.72, P = [-e, 0, e, e, 0, e, e, 1, 0, -e, 1, 0, /* front slope */ e, 0, -e, -e, 0, -e, -e, 1, 0, e, 1, 0, /* back slope */ -c, 0, -c, -c, 0, c, -c, 0.97, 0, /* gable ends */ c, 0, c, c, 0, -c, c, 0.97, 0], U = [0, 0, uw, 0, uw, vh, 0, vh, 0, 0, uw, 0, uw, vh, 0, vh, 0, 0, 1, 0, 0.5, 0.4, 0, 0, 1, 0, 0.5, 0.4]; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 11, 12, 13]); g.addGroup(0, 12, 0); g.addGroup(12, 6, 1); g.computeVertexNormals(); return g; })();
    const put = (list, geo, mat) => { if (!list.length) return; const im = new THREE.InstancedMesh(geo, mat, list.length); list.forEach(([x, y, z, w, h, dd, a], k) => { d.position.set(x, y, z); d.rotation.set(0, a, 0); d.scale.set(w, h, dd === 1 ? w : dd); d.updateMatrix(); im.setMatrixAt(k, d.matrix); }); im.frustumCulled = false; im.receiveShadow = true; scene.add(im); };
    /* v60: every house is stood on the ground that is really there. It sits level at the highest point of the land under it and a basalt terrace wall fills the drop on the downhill side. No two houses overlap, a house below an open viewpoint never rises above the road, and no tree grows through a roof */
    const landAt = (x, z) => { const fx = clamp((x - x0) / CELL, 0, nx - 1.001), fz = clamp((z - z0) / CELL, 0, nz - 1.001), ix = fx | 0, iz = fz | 0, u = fx - ix, v = fz - iz, k = iz * nx + ix, A = H[k], B = H[k + 1], C = H[k + nx], D = H[k + nx + 1]; return u + v <= 1 ? A + u * (B - A) + v * (C - A) : D + (1 - u) * (C - D) + (1 - v) * (B - D); };
    const seat = (x, z, w, dd, a) => { const ca = Math.cos(a), sa = Math.sin(a); let m = landAt(x, z); for (const [ux, uz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) { const lx = ux * w, lz = uz * dd; m = Math.max(m, landAt(x + lx * ca + lz * sa, z - lx * sa + lz * ca)); } return m - 0.2; };
    if (GD) { /* the sea wall stands on tumbled basalt, as Funchal's does: three shapes of boulder cut from a ball by flat planes, dark and wet at the waterline */
      const rc = document.createElement('canvas'); rc.width = rc.height = 256; const g = rc.getContext('2d'); g.fillStyle = '#b9b2a8'; g.fillRect(0, 0, 256, 256); for (let k = 0; k < 5200; k++) { const v = tuH(k * 1.31), r = 0.5 + tuH(k * 2.17) * (k % 40 ? 1.8 : 9); g.fillStyle = v < 0.55 ? `rgba(48,42,38,${0.08 + v * 0.35})` : `rgba(236,228,214,${0.05 + (v - 0.5) * 0.4})`; g.beginPath(); g.arc(tuH(k * 3.7) * 256, tuH(k * 5.3) * 256, r, 0, 6.3); g.fill(); }
      const rt = new THREE.CanvasTexture(rc); rt.encoding = THREE.sRGBEncoding; rt.wrapS = rt.wrapT = THREE.RepeatWrapping; const rm = new THREE.MeshLambertMaterial({ map: rt, color: 0x7e8289, emissive: 0x101113 }); rm.customProgramCacheKey = () => 'rocks'; rm.onBeforeCompile = (sh) => { sh.vertexShader = 'varying float vWy;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vWy = (modelMatrix * instanceMatrix * vec4(position, 1.0)).y;'); sh.fragmentShader = 'varying float vWy;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>\n  diffuseColor.rgb *= mix(vec3(0.42, 0.44, 0.42), vec3(1.0), smoothstep(${(seaL + 0.15).toFixed(2)}, ${(seaL + 0.95).toFixed(2)}, vWy));`); };
      const geo = [0, 1, 2].map((v) => { const ge = new THREE.IcosahedronGeometry(1, 3), a = ge.attributes.position, u = ge.attributes.uv; for (let c2 = 0; c2 < 15; c2++) { const z2 = tuH(c2 * 3.1 + v * 17) * 2 - 1, an = tuH(c2 * 5.7 + v * 31) * 6.283, rr = Math.sqrt(1 - z2 * z2), nx2 = rr * Math.cos(an), nz2 = rr * Math.sin(an), dd = 0.56 + tuH(c2 * 7.3 + v * 13) * 0.3; for (let k = 0; k < a.count; k++) { const t = a.getX(k) * nx2 + a.getY(k) * z2 + a.getZ(k) * nz2 - dd; if (t > 0) a.setXYZ(k, a.getX(k) - nx2 * t, a.getY(k) - z2 * t, a.getZ(k) - nz2 * t); } } for (let k = 0; k < a.count; k++) u.setXY(k, a.getX(k) * 0.5 + a.getY(k) * 0.3, a.getZ(k) * 0.5 + a.getY(k) * 0.3); ge.computeVertexNormals(); return ge; });
      const L = [[], [], []], add = (x, z, r, k) => { const la = landAt(x, z); if (la > seaL + 2.6) return; L[k % 3].push([x, Math.max(la, seaL - 0.9 * r) + r * (0.1 + 0.3 * tuH(k * 9.1)), z, r, k]); }, q = {};
      let k = 0; for (let s = 1632; s < N - 1; s += 1.55) for (const sd of s > N - 52 ? [-1, 1] : [-1]) for (let row = 0; row < 3; row++) { k++; if (row === 2 && tuH(k * 1.9) < 0.45) continue; at(s + tuH(k * 4.3) * 1.3, q); const lat = sd * (W + 1.75 + row * 1.55 + tuH(k * 6.1) * 0.9); add(q.x + q.tz * lat, q.z - q.tx * lat, 0.72 + tuH(k * 8.7) * (row ? 0.75 : 0.45), k); }
      at(N - 1, q); for (let e = 0; e < 26; e++) { k++; const lat = (e / 25 * 2 - 1) * (W + 2.6), f = 1.5 + tuH(k * 2.3) * 2.6; add(q.x + q.tz * lat + q.tx * f, q.z - q.tx * lat + q.tz * f, 0.75 + tuH(k * 8.7) * 0.6, k); }
      const o = new THREE.Object3D(), grp = new THREE.Group(); L.forEach((l, v) => { const im = new THREE.InstancedMesh(geo[v], rm, l.length), c3 = new THREE.Color(); l.forEach((b, i) => { o.position.set(b[0], b[1], b[2]); o.rotation.set(tuH(b[4] * 1.1) * 6, tuH(b[4] * 2.2) * 6, tuH(b[4] * 3.3) * 6); o.scale.set(b[3], b[3] * (0.72 + tuH(b[4] * 4.4) * 0.3), b[3] * (0.85 + tuH(b[4] * 5.5) * 0.4)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c3.setScalar(0.72 + tuH(b[4] * 6.6) * 0.5)); }); im.frustumCulled = false; im.receiveShadow = true; grp.add(im); }); scene.add(grp); window.__rocks = grp; window.__seaTick = () => { grp.visible = S.s > 1430; }; }
    const clear = (x, z, r) => { for (const p of placed) { const dx = x - p[0], dz = z - p[1], rr = r + p[2]; if (dx * dx + dz * dz < rr * rr) return false; } return true; };
    const nearRoad = (x, z) => dm[clamp(Math.round((z - z0) / CELL), 0, nz - 1) * nx + clamp(Math.round((x - x0) / CELL), 0, nx - 1)];
    const fall = (x, z, w, dd, a, yb) => { const ca = Math.cos(a), sa = Math.sin(a); let m = 0; for (const [ux, uz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) { const lx = ux * w, lz = uz * dd; m = Math.max(m, yb - landAt(x + lx * ca + lz * sa, z - lx * sa + lz * ca)); } return m; }; /* how far the ground drops away under a house */
    for (let [x, z, w, hh, dd, a, roadY, fi, rh] of slopeCand.concat(hC)) { if (!fac.length) break; const near = roadY < 1e8; if (near && nearRoad(x, z) < 11) continue; let yb = seat(x, z, w, dd, a); if (!near && fall(x, z, w, dd, a, yb) > 3.3) { /* steep ground: a smaller house, or none. From afar the tall terrace walls read as grey tower blocks */ w *= 0.72; dd *= 0.66; rh *= 0.8; yb = seat(x, z, w, dd, a); if (fall(x, z, w, dd, a, yb) > 3.3) continue; } const h = near ? Math.min(hh, roadY - 1.2 - yb) : Math.min(hh, w * 0.8) /* no house taller than it is wide: the tall thin ones read as tower blocks */, r = Math.hypot(w, dd) * 0.43; if (h < 3.3 || yb < seaL + (GD ? 1.6 : 3) || !clear(x, z, r)) continue; placed.push([x, z, r]); LITS.push([x, yb, z, w, h, dd, a]); if (placed.length % 6 === 0) CHIM.push([x, yb + h + rh * 0.85, z]); shB.push([x, z, w, dd, a, h + rh * 0.6]); hsB[fi % fac.length].push([x, yb, z, w, h, dd, a]); hsF.push([x, yb - 11, z, w + 0.7, 11.03, dd + 0.7, a]); hsR.push([x, yb + h, z, w, rh, dd, a]); }
    { const keep = (t) => { if (!clear(t[0], t[2], 1.2) || (GD && landAt(t[0], t[2]) < seaL + 1.2)) return false; t[1] = landAt(t[0], t[2]) - 0.4; return true; }, a2 = tA.filter(keep), b2 = tB.filter(keep); tA.length = 0; tB.length = 0; a2.forEach((t) => tA.push(t)); b2.forEach((t) => tB.push(t)); }
    { /* v60 woods: the steep, unbuilt parts of the hill carry thick mixed woodland, as the real slopes above Funchal do. Each card is a whole stand of trees that turns to face the view, leans with the slope of the land, sways, and is lit from the side the sun is on */
      const wl = [], sx = SUN_LOW.x / (Math.hypot(SUN_LOW.x, SUN_LOW.z) || 1), sz = SUN_LOW.z / (Math.hypot(SUN_LOW.x, SUN_LOW.z) || 1);
      for (let gz = 1; gz < nz - 1; gz++) for (let gx = 1; gx < nx - 1; gx++) { const k = gz * nx + gx, d0 = dm[k]; if (d0 < 22 || H[k] < seaL + (GD ? 2.5 : 6)) continue; const sX = (H[k + 1] - H[k - 1]) / (2 * CELL), sZ = (H[k + nx] - H[k - nx]) / (2 * CELL), sl = Math.hypot(sX, sZ), hx = pos[k * 3], hz = pos[k * 3 + 2], q = (n) => tuH(gx * 1.37 + gz * 7.91 + n * 3.17 + 0.6);
        const fld = Math.sin(hx * 0.017 + 1.3) * Math.cos(hz * 0.0143 - 0.7) + 0.6 * Math.sin(hx * 0.041 + hz * 0.033) + 0.35 * Math.sin(hz * 0.071 - hx * 0.05), wood = fld * 0.5 + (sl - 0.42) * 1.7 + clamp((d0 - 180) / 260, 0, 1) * 0.4 - (d0 < 34 ? 0.12 : 0); if (wood < 0.18 + q(1) * 0.3) continue;
        col[k * 3] *= 0.62; col[k * 3 + 1] *= 0.64; col[k * 3 + 2] *= 0.62;
        for (let e = 0; e < (sl > 0.7 ? 3 : sl > 0.4 ? 2 : 1); e++) { const o = e * 11, x = hx + (q(2 + o) - 0.5) * 11, z = hz + (q(3 + o) - 0.5) * 11, w = Math.min((12 + q(4 + o) * 9) * (1 - 0.42 * Math.min(1, sl)), (d0 - 13) * 0.75) /* never over the road */, h = w * (0.42 + q(5 + o) * 0.16); if (!clear(x, z, w * 0.36)) continue;
          const nl = Math.max(0, (-sX * SUN_LOW.x + SUN_LOW.y - sZ * SUN_LOW.z) / Math.hypot(sX, 1, sZ)), v = (0.85 + 0.55 * Math.pow(Math.min(1, nl * 1.9), 0.8)) * (0.8 + q(6 + o) * 0.36), t = q(7 + o), g3 = Math.min(sl, 0.85) / (sl || 1); wl.push([x, landAt(x, z) - h * 0.12, z, w, h, (q(8 + o) * 4) | 0, sX * g3, sZ * g3, v * (t > 0.82 ? 1.2 : t < 0.2 ? 0.86 : 1), v * (t > 0.82 ? 1.08 : 1), v * (t > 0.82 ? 0.7 : t < 0.2 ? 1.15 : 0.92)]); } }
      if (wl.length) { const n = wl.length, A = new Float32Array(n * 4), B = new Float32Array(n * 4), C = new Float32Array(n * 3); wl.forEach((t, i) => { A.set([t[0], t[1], t[2], t[3]], i * 4); B.set([t[4], t[5] + (tuH(i * 1.7) < 0.5 ? 0.5 : 0), t[6], t[7]], i * 4); C.set([t[8], t[9], t[10]], i * 3); });
        const g = new THREE.InstancedBufferGeometry(), pl = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0); g.index = pl.index; g.setAttribute('position', pl.attributes.position); g.setAttribute('uv', pl.attributes.uv); g.setAttribute('iP', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iQ', new THREE.InstancedBufferAttribute(B, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(C, 3)); g.instanceCount = n;
        const wt = new THREE.TextureLoader().load('textures/woods.webp'); wt.encoding = THREE.sRGBEncoding; wt.anisotropy = 2; const wm = new THREE.MeshBasicMaterial({ map: wt, alphaTest: 0.42 }); wm.customProgramCacheKey = () => 'woods';
        wm.onBeforeCompile = (sh) => { sh.uniforms.gT = GT; sh.uniforms.gSun = GSUN; sh.vertexShader = 'attribute vec4 iP, iQ; attribute vec3 iC; uniform float gT; varying vec3 vC; varying vec3 vL;\n' + sh.vertexShader.replace('#include <uv_vertex>', '').replace('#include <project_vertex>', `
          vec3 rg = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0])); float til = floor(iQ.y), fl = fract(iQ.y) > 0.25 ? -1.0 : 1.0, ox = position.x * iP.w, oy = position.y * iQ.x, gu = sin(gT * 0.55 - dot(iP.xz, vec2(0.8, 0.6)) * 0.03);
          vec3 wp = iP.xyz + rg * (ox + oy * (0.02 * sin(gT * 1.25 + iP.x * 0.7) + 0.045 * max(gu, 0.0))) + vec3(0.0, oy + dot(iQ.zw, rg.xz) * ox, 0.0);
          vec4 mvPosition = viewMatrix * vec4(wp, 1.0); gl_Position = projectionMatrix * mvPosition; vC = iC;
          vec2 su = vec2(${sx.toFixed(4)}, ${sz.toFixed(4)}), tc = normalize((-(viewMatrix[3].xyz * mat3(viewMatrix))).xz - wp.xz) /* this kind of material is not handed the camera position, so it is read back from the view */; vL = vec3(dot(rg.xz, su) * position.x * 2.0, dot(tc, su), position.y);
          vUv = (vec2(position.x * fl * 0.98 + 0.5, position.y * 0.98 + 0.01) + vec2(mod(til, 2.0), floor(til * 0.5))) * 0.5;`);
          sh.fragmentShader = 'uniform float gSun; varying vec3 vC; varying vec3 vL;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
          float wGold = smoothstep(0.6, 0.95, gSun); vec3 wK = vC * mix(0.62, 1.16, smoothstep(0.0, 0.85, vL.z)); wK *= mix(vec3(1.0), mix(vec3(0.66, 0.74, 0.86), vec3(1.34, 1.16, 0.84), clamp(0.46 + 0.34 * vL.x + 0.4 * vL.y, 0.0, 1.0)), wGold);
          diffuseColor.rgb *= wK * mix(0.34, 1.0, smoothstep(0.25, 0.5, gSun)); diffuseColor.a *= 1.25;`); };
        const im = new THREE.Mesh(g, wm); im.frustumCulled = false; scene.add(im); window.__woods = im; } }
    fac.forEach((m, k) => put(hsB[k], bg, m)); put(hsF, bg, baseM); put(hsR, rg, roofM); window.__houses = hsR.length;
    { /* v60: the evening shadows of the whole town, drawn once from above: every house throws a long shadow away from the low sun and every tree a soft one. The ground reads this picture, so the hillside has depth and the houses stand on it instead of floating */
      const SC = renderer.capabilities.maxTextureSize >= 8192 ? 2048 : 1024, ex = (nx - 1) * CELL, ez = (nz - 1) * CELL, c = document.createElement('canvas'); c.width = c.height = SC; const g = c.getContext('2d'), kx = SC / ex, kz = SC / ez, sl = Math.hypot(SUN_LOW.x, SUN_LOW.z) || 1, ux = -SUN_LOW.x / sl, uz = -SUN_LOW.z / sl, per = Math.min(2.6, sl / Math.max(0.05, SUN_LOW.y)) /* kept shorter than true so each shadow stays a shape of its own */, X = (x) => (x - x0) * kx, Z = (z) => (z - z0) * kz;
      g.fillStyle = '#fff'; g.fillRect(0, 0, SC, SC); g.fillStyle = '#000'; const quad = (A, B, C, D) => { g.beginPath(); g.moveTo(X(A[0]), Z(A[1])); g.lineTo(X(B[0]), Z(B[1])); g.lineTo(X(C[0]), Z(C[1])); g.lineTo(X(D[0]), Z(D[1])); g.closePath(); g.fill(); };
      for (const [x, z, w, dd, a, h] of shB) { const ca = Math.cos(a), sa = Math.sin(a), L = h * per, cs = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([u, v]) => [x + u * w * ca + v * dd * sa, z - u * w * sa + v * dd * ca]), fs = cs.map(([px2, pz2]) => [px2 + ux * L, pz2 + uz * L]); quad(cs[0], cs[1], cs[2], cs[3]); quad(fs[0], fs[1], fs[2], fs[3]); for (let k = 0; k < 4; k++) quad(cs[k], cs[(k + 1) % 4], fs[(k + 1) % 4], fs[k]); }
      g.globalAlpha = 0.72; const rot = Math.atan2(uz * kz, ux * kx); for (const t of tA.concat(tB)) { const h = t[4], L = h * per * 0.8, r = h * 0.26; g.beginPath(); g.ellipse(X(t[0] + ux * L * 0.5), Z(t[2] + uz * L * 0.5), L * 0.5 * kx, r * kx, rot, 0, 6.2832); g.fill(); } g.globalAlpha = 1;
      const c2 = document.createElement('canvas'); c2.width = c2.height = SC / 2; const g2 = c2.getContext('2d'); for (let k = 0; k < 2; k++) { g2.drawImage(c, 0, 0, SC / 2, SC / 2); g.drawImage(c2, 0, 0, SC, SC); }
      const st = new THREE.CanvasTexture(c); st.flipY = false; st.anisotropy = maxAniso; GSH.value = st; GSR.value.set(x0, z0, 1 / ex, 1 / ez); window.__shadowMap = c; } { /* v60: hillside trees are the same photo trees as the roadside ones (were plain green cones and blobs) */ const xg = (() => { const a = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), b = a.clone().rotateY(Math.PI / 2), g = new THREE.BufferGeometry(), cat = (n) => new THREE.Float32BufferAttribute([...a.attributes[n].array, ...b.attributes[n].array], n === 'uv' ? 2 : 3); g.setAttribute('position', cat('position')); g.setAttribute('normal', cat('normal')); g.setAttribute('uv', cat('uv')); g.setIndex([...a.index.array, ...Array.from(b.index.array, (v) => v + 4)]); return g; })();
      const kinds = [['t_cyp.webp', 0.21, 0x6a6a6a], ['t2_jacaranda.webp', 1.053, 0x8c8c8c], ['t2_plane.webp', 0.713, 0x6a6a6a], ['t2_canary_palm.webp', 0.694, 0x6a6a6a], ['t2_dragon.webp', 1.069, 0xa0a0a0]], lists = kinds.map(() => []);
      tA.forEach((t, i) => lists[i % 3 === 0 ? 2 : 0].push([t[0], t[1], t[2], t[4], t[6]])); tB.forEach((t, i) => lists[1 + i % 4].push([t[0], t[1], t[2], t[4] * 0.8, t[6]]));
      kinds.forEach(([f, w, em], k) => { const L = lists[k]; if (!L.length) return; const pt = treeTex(f), im = new THREE.InstancedMesh(xg, windify(new THREE.MeshLambertMaterial({ map: pt, alphaTest: 0.5, side: THREE.DoubleSide, emissive: em, emissiveMap: pt }), 0.03), L.length); L.forEach(([x, y, z, h, a], i) => { d.position.set(x, y, z); d.rotation.set(0, a, 0); d.scale.set(h * w, h, h * w); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }); im.frustumCulled = false; scene.add(im); }); } window.__town = [hsR.length, tA.length + tB.length]; }
  { /* how deep the water is at every point near the land, for the sea to draw shallows and surf along the real shoreline */ const dd = new Uint8Array(nx * nz); for (let k = 0; k < nx * nz; k++) dd[k] = clamp((seaL - H[k]) / 40 * 255, 0, 255); const t = new THREE.DataTexture(dd, nx, nz, THREE.LuminanceFormat); t.unpackAlignment = 1; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; window.__seaDepth = { t, x0: x0 - CELL / 2, z0: z0 - CELL / 2, iw: 1 / (nx * CELL), ih: 1 / (nz * CELL) }; }
  // ship spot: deep water cell nearest the start of the course
  let bd = 1e9; for (let gz = 0; gz < nz; gz += 2) for (let gx = 0; gx < nx; gx += 2) { const k = gz * nx + gx; if (H[k] < seaY - 12) { const dd = Math.hypot(pos[k * 3] - px[0], pos[k * 3 + 2] - pz[0]); if (dd < bd && dd > 300) { bd = dd; shipSpot = [pos[k * 3], pos[k * 3 + 2]]; } } }
}
{
  // v58 real sea: moving water that catches the low sun in a glittering path, fading into the haze at the horizon
  /* slopes of a patch of sea that repeats without a seam: 70 wavelets of different lengths, mostly running with the wind, added together */
  const waveTex = () => { const n = 128, sx = new Float32Array(n * n), sy = new Float32Array(n * n), d = new Uint8Array(n * n * 4), T = 6.28318 / n; for (let w = 0; w < 70; w++) { const a = (tuH(w * 1.7 + 0.3) - 0.5) * 2.3 + (w % 5 === 0 ? 1.9 : 0), k = 1 + Math.pow(tuH(w * 2.9 + 4.1), 1.5) * 15, kx = Math.round(Math.cos(a) * k), ky = Math.round(Math.sin(a) * k), kl = Math.hypot(kx, ky); if (!kl) continue; const am = Math.pow(kl, -0.35), ph = tuH(w * 5.3) * 6.283, cX = [], sX = []; for (let x = 0; x < n; x++) { cX.push(Math.cos(x * kx * T + ph)); sX.push(Math.sin(x * kx * T + ph)); } for (let y = 0; y < n; y++) { const cy = Math.cos(y * ky * T), sn = Math.sin(y * ky * T); for (let x = 0; x < n; x++) { const v = am * (cX[x] * cy - sX[x] * sn), i = y * n + x; sx[i] += v * kx / kl; sy[i] += v * ky / kl; } } }
    let m = 0; for (let i = 0; i < n * n; i++) m = Math.max(m, Math.abs(sx[i]), Math.abs(sy[i])); for (let i = 0; i < n * n; i++) { d[i * 4] = 127.5 + sx[i] / m * 127; d[i * 4 + 1] = 127.5 + sy[i] / m * 127; d[i * 4 + 3] = 255; } const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = maxAniso; t.needsUpdate = true; return t; };
  if (!/noworld/.test(location.hash)) { const SD = window.__seaDepth, BT = [0, 1, 2, 3].map(() => new THREE.Vector4(1e6, 1e6, 1, 0)); window.__seaBoats = BT; const U = { uT: { value: 0 }, cam: { value: new THREE.Vector3() }, sunD: { value: new THREE.Vector3(0, 1, 0) }, sunC: { value: new THREE.Color(1, 0.8, 0.6) }, fogC: { value: new THREE.Color(0xcfe3ee) }, fogN: { value: 80 }, fogF: { value: 1100 }, skyZ: { value: new THREE.Color(0.45, 0.6, 0.85) }, nt: { value: 0 }, dMap: { value: SD ? SD.t : null }, wMap: { value: waveTex() }, dR: { value: SD ? new THREE.Vector4(SD.x0, SD.z0, SD.iw, SD.ih) : new THREE.Vector4(0, 0, 0, 0) }, bt: { value: BT } };
    const sm = new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      /* v60 sea, second build. From high on the hill the sea is read by its large patterns, not its ripples: wide calm lanes and wind-ruffled patches that drift, turquoise shallows and lines of surf along the shore, wakes behind the boats, the sky mirrored in it and a twinkling path of light under the sun. Fine swell lines are kept for close water only, because far off they turned into ruled stripes. */
      fragmentShader: `uniform float uT, fogN, fogF, nt; uniform vec3 cam, sunD, sunC, fogC, skyZ; uniform sampler2D dMap, wMap; uniform vec4 dR; uniform vec4 bt[4]; varying vec3 vW;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        float fbm(vec2 p){ float a = 0.5, r = 0.0; for (int k = 0; k < 4; k++) { r += a * n(p); p = p * 2.03 + 17.1; a *= 0.5; } return r; }
        vec2 wv(vec2 p, vec2 dir, float k, float sp, float amp){ return dir * (cos(dot(p, dir) * k + uT * sp) * amp * k); }
        void main(){ vec2 p = vW.xz; vec3 Vv = cam - vW; float d = length(Vv); vec3 V = Vv / d;
          float lod = clamp(1.0 - d / 900.0, 0.0, 1.0), nearF = 1.0 - smoothstep(180.0, 900.0, d);
          vec2 ws = vec2(dot(p, vec2(0.8, 0.6)), dot(p, vec2(-0.6, 0.8)));
          float wp = fbm(p * 0.0017 + vec2(uT * 0.0035, 0.0)) * 0.62 + fbm(p * 0.0056 - vec2(0.0, uT * 0.006) + 5.0) * 0.38, lane = n(ws * vec2(0.0011, 0.0105) + vec2(uT * 0.002, 2.3)), ruf = smoothstep(0.36, 0.58, wp + (lane - 0.5) * 0.4 + (fbm(p * 0.019 + vec2(uT * 0.01, 0.0)) - 0.5) * 0.16);
          float sw = 0.5 + 0.9 * n(p * 0.006 + 3.7), sw2 = 0.5 + 0.9 * n(p * 0.009 - 9.1); vec2 s = (wv(p, vec2(0.8, 0.6), 0.045, 0.9, 0.5) * sw + wv(p, vec2(0.52, 0.854), 0.031, 0.75, 0.5) * sw2 + wv(p, vec2(0.3, 0.954), 0.085, 1.2, 0.3) * sw2 + wv(p, vec2(-0.6, 0.8), 0.17, 1.7, 0.16) * sw) * nearF;
          float e = 0.35; vec2 q = p * 0.33 + vec2(uT * 0.6, uT * 0.4); float n0 = n(q); s += vec2(n(q + vec2(e, 0.0)) - n0, n(q + vec2(0.0, e)) - n0) / e * 0.24 * lod * (0.3 + 0.7 * ruf);
          vec2 q2 = p * 1.3 - vec2(uT * 1.1, uT * 0.7); float m0 = n(q2); s += vec2(n(q2 + vec2(e, 0.0)) - m0, n(q2 + vec2(0.0, e)) - m0) / e * 0.11 * lod * lod * ruf;
          if (d < 90.0) { /* water at your feet: three sizes of real wavelets, read from one small slope map */ float nr = smoothstep(90.0, 25.0, d); mat2 r1 = mat2(0.8, 0.6, -0.6, 0.8); vec2 a1 = texture2D(wMap, p * 0.13 + uT * vec2(0.035, 0.022)).xy - 0.5, a2 = texture2D(wMap, r1 * p * 0.41 - uT * vec2(0.075, -0.05)).xy - 0.5, a3 = texture2D(wMap, p * 1.27 + uT * vec2(-0.13, 0.16)).xy - 0.5, a4 = texture2D(wMap, r1 * p * 3.1 + uT * vec2(0.3, 0.21)).xy - 0.5; s = s * mix(1.0, 0.55, nr) + (a1 * 0.85 + (a2 * r1) * 0.7 + a3 * 0.8 * smoothstep(45.0, 10.0, d) + (a4 * r1) * 0.55 * smoothstep(24.0, 6.0, d)) * nr * (0.6 + 0.4 * ruf); }
          vec2 q3 = p * 0.021 + vec2(uT * 0.05, -uT * 0.03); float g0 = fbm(q3); s += vec2(fbm(q3 + vec2(0.4, 0.0)) - g0, fbm(q3 + vec2(0.0, 0.4)) - g0) * 0.5 * (0.35 + 0.65 * ruf);
          vec3 N = normalize(vec3(-s.x, 1.0, -s.y)), S = normalize(sunD);
          float nd0 = dot(V, N), mnv = (0.5 * V.y + 0.05) * smoothstep(120.0, 30.0, d), ndv = min(1.0, 0.5 * (nd0 + sqrt(nd0 * nd0 + mnv * mnv * 0.8))); float fr = 0.02 + 0.98 * pow(1.0 - ndv, 5.0); /* wavelets that lean away from a low camera are hidden behind the next ones: without this they turned into flat patches of sky colour */ fr *= mix(1.12, 0.52, ruf); vec3 R = reflect(-V, N); R.y = abs(R.y);
          float sa = max(dot(normalize(vec2(R.x, R.z) + 1e-4), normalize(vec2(S.x, S.z) + 1e-4)), 0.0);
          vec3 sky = mix(fogC, skyZ, pow(R.y, 0.45)); sky = mix(sky, mix(fogC, skyZ, 0.6), ruf * 0.4) + sunC * 0.22 * pow(sa, 6.0) * (1.0 - R.y);
          float lum = clamp(dot(fogC, vec3(0.4)) * 1.25, 0.1, 1.0);
          vec2 duv = (p - dR.xy) * dR.zw; float dep = 40.0; if (duv.x > 0.0 && duv.x < 1.0 && duv.y > 0.0 && duv.y < 1.0) dep = texture2D(dMap, duv).r * 40.0;
          float shl = 1.0 - smoothstep(0.0, 30.0, dep);
          vec3 deep = mix(vec3(0.02, 0.12, 0.22), vec3(0.012, 0.15, 0.27), ruf) * lum + vec3(0.02, 0.10, 0.09) * lum * clamp(s.x * S.x + s.y * S.z + 0.2, 0.0, 1.0);
          deep = mix(deep, vec3(0.05, 0.4, 0.42) * lum, shl * shl * 0.8);
          deep *= 1.0 + smoothstep(90.0, 20.0, d) * clamp(dot(s, normalize(S.xz + 1e-4)) * 1.2, -0.5, 0.9); /* light shining through the side of each wavelet that faces the sun */ vec3 col = mix(deep, sky, fr * (1.0 - shl * 0.35));
          float rs = max(dot(R, S), 0.0), tw = smoothstep(0.5, 0.9, n(p * 0.9 + uT * vec2(1.7, -1.3)));
          col += sunC * lum * (pow(rs, mix(500.0, 50.0, clamp(d / 1500.0, 0.0, 1.0))) * (2.0 + 5.0 * lod) * (0.35 + 0.65 * tw) + pow(rs, 12.0) * 0.3 * (0.5 + 0.5 * ruf)) * (1.0 + nt * 4.6);
          if (nt > 0.5) { /* the lights of the harbour and the hillside, drawn out in long shaking columns towards you */ vec2 rc = p - cam.xz; float an = atan(rc.y, rc.x) * 260.0, cl = n(vec2(an + (n(p * 0.09 + uT * 0.35) - 0.5) * 1.6, 3.0)), br2 = 0.45 + 0.55 * n(vec2(an * 0.5, d * 0.05 - uT * 0.7)); col += mix(vec3(1.0, 0.56, 0.2), vec3(0.75, 0.86, 1.0), step(0.7, n(vec2(floor(an * 0.5), 9.0)))) * smoothstep(0.6, 0.92, cl) * br2 * (shl * 0.62 + 0.05) * smoothstep(120.0, 420.0, d); }
          /* surf: sets of foam lines that roll in and break up, and a ragged white edge where the water meets the land */
          float brk = n(p * 0.045 + vec2(uT * 0.05, 0.0)), fl = sin(dep * 0.62 - uT * 0.9 + brk * 7.0) * 0.5 + 0.5;
          float foam = smoothstep(0.62, 0.97, fl) * smoothstep(17.0, 3.0, dep) * smoothstep(0.25, 0.6, n(p * 0.21 + vec2(0.0, uT * 0.12)) * 0.6 + brk * 0.5) + smoothstep(3.4, 0.4, dep) * (0.55 + 0.45 * n(p * 0.4 - uT * 0.25));
          foam += smoothstep(0.78, 0.92, n(p * 0.16 + uT * vec2(0.12, 0.07)) * 0.6 + n(p * 0.47 - uT * 0.1) * 0.4) * ruf * 0.5 * lod;
          foam *= mix(1.0, smoothstep(0.3, 0.66, n(p * 0.85 - uT * 0.2) * 0.5 + n(p * 2.7 + uT * vec2(0.3, -0.2)) * 0.5), smoothstep(190.0, 30.0, d) * 0.85); /* close to, foam is lace, not a white cloud */
          for (int k = 0; k < 4; k++) { vec2 r = p - bt[k].xy; float ax = -dot(r, bt[k].zw), ay = abs(r.x * bt[k].w - r.y * bt[k].z), sp = ax * 0.3;
            float wk = step(0.0, ax) * exp(-ax / 340.0) * (smoothstep(2.2 + ax * 0.045, 0.0, ay) * (0.55 + 0.45 * n(r * 0.3 + uT * 0.4)) + smoothstep(sp + 3.5, sp + 0.5, ay) * smoothstep(sp - 5.0 - ax * 0.03, sp - 0.5, ay) * 0.5); foam += wk * step(ax, 900.0); }
          col = mix(col, (vec3(0.9, 0.93, 0.93) * lum + sunC * 0.12) * 1.08, clamp(foam, 0.0, 1.0) * 0.92);
          float f = smoothstep(fogN, fogF * 3.2, d); gl_FragColor = vec4(mix(col, fogC, f), 1.0); }` });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), sm); m.rotation.x = -Math.PI / 2; m.position.set(px[N >> 1], seaL, pz[N >> 1]); m.frustumCulled = false; scene.add(m); window.__sea2 = m; window.__seaU = U;
    /* v60: boats working along the coast, two under sail and two under power, each trailing a wake in the water */
    const boats = (() => { const dx = px[N] - px[0], dz = pz[N] - pz[0], l = Math.hypot(dx, dz) || 1, T = [dx / l, dz / l], O = [-T[1], T[0]], cx = px[N >> 1], cz = pz[N >> 1], white = new THREE.MeshLambertMaterial({ color: 0xf6f3ea }), navy = new THREE.MeshLambertMaterial({ color: 0x1f3550 }), sailM = new THREE.MeshLambertMaterial({ color: 0xfbf6e8, side: THREE.DoubleSide });
      return [[760, -700, 1, 3.2, 21, 1], [1000, 500, -1, 8.5, 28, 0], [1400, -100, 1, 2.6, 26, 1], [860, 1100, -1, 6.5, 19, 0]].map(([off, a, dir, sp, len, sail]) => { const g = new THREE.Group(), hull = new THREE.Mesh(new THREE.BoxGeometry(len, len * 0.1, len * 0.24), sail ? white : navy); hull.position.y = len * 0.03; g.add(hull);
        if (sail) { const tri = (pts) => { const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); bg.computeVertexNormals(); return new THREE.Mesh(bg, sailM); }; g.add(tri([0.06 * len, 0.1 * len, 0, -0.42 * len, 0.1 * len, 0.02 * len, 0.06 * len, 1.25 * len, 0])); g.add(tri([0.1 * len, 0.1 * len, 0, 0.47 * len, 0.1 * len, -0.02 * len, 0.1 * len, 1.0 * len, 0])); }
        else { const cab = new THREE.Mesh(new THREE.BoxGeometry(len * 0.4, len * 0.1, len * 0.19), white); cab.position.set(-len * 0.05, len * 0.13, 0); g.add(cab); }
        g.rotation.y = Math.atan2(-T[1] * dir, T[0] * dir); scene.add(g); return { g, off, a, dir, sp, len, T, O, cx, cz }; }); })();
    const boatTick = (dt) => { boats.forEach((b, i) => { b.a += b.dir * b.sp * dt; if (b.a > 1700) b.a = -1700; if (b.a < -1700) b.a = 1700; const x = b.cx + b.O[0] * b.off + b.T[0] * b.a, z = b.cz + b.O[1] * b.off + b.T[1] * b.a; b.g.position.set(x, seaL + Math.sin(U.uT.value * 0.9 + i * 2.1) * 0.12, z); b.g.rotation.z = Math.sin(U.uT.value * 0.7 + i) * 0.03; BT[i].set(x - b.T[0] * b.dir * b.len * 0.4, z - b.T[1] * b.dir * b.len * 0.4, b.T[0] * b.dir, b.T[1] * b.dir); }); }; boatTick(0); window.__boats = boats;
    const prev = window.__seaTick; window.__seaTick = (dt) => { if (prev) prev(dt); U.uT.value += dt; boatTick(dt); U.cam.value.copy(camera.position); U.nt.value = window.__todCur === 'night' ? 1 : 0; U.sunD.value.copy(U.nt.value ? MOON : SUN_DIR); if (scene.fog) { U.fogC.value.setRGB(0.886, 0.957, 0.98).multiply(skyDome.material.color) /* v60: the far sea fades to exactly what the backdrop photo's hazed sea shows (226,244,250 times the sky tint; at golden hour that is the fog colour) */; U.skyZ.value.setRGB(0.42, 0.58, 0.86).multiply(skyDome.material.color); U.fogN.value = U.nt.value ? 500 : scene.fog.near; U.fogF.value = U.nt.value ? 1500 : scene.fog.far; } /* moonlight on the bay carries right out to the horizon */ if (typeof sun !== 'undefined' && sun) U.sunC.value.copy(sun.color); }; }
}

// ---------- cable cars (Funchal to Monte, overhead) ----------
const cabins = [];
{
  const A = at(8, {}), B = at(1580, {});
  const ax = A.x, ay = A.y + 24, az = A.z, bx = B.x, by = B.y + 36, bz = B.z;
  const len = Math.hypot(bx - ax, by - ay, bz - az), ux = (bx - ax) / len, uy = (by - ay) / len, uz = (bz - az) / len;
  const sx = -uz, sz = ux; // sideways
  const pts = [];
  for (const off of [-1.4, 1.4]) pts.push(ax + sx * off - ux * 500, ay - uy * 500, az + sz * off - uz * 500, bx + sx * off + ux * 700, by + uy * 700, bz + sz * off + uz * 700);
  { const cut = []; for (let i = 0; i < pts.length; i += 6) for (let k = 0; k < 40; k++) for (const t of [k / 40, (k + 1) / 40]) for (let q = 0; q < 3; q++) cut.push(pts[i + q] + (pts[i + 3 + q] - pts[i + q]) * t); scene.add(window.__ccl = wires(cut, 0x2a2a2a, 0.03)); } /* in short lengths, so the part behind you never upsets the part in view */
  const pm = new THREE.MeshLambertMaterial({ color: 0x8a8d90 }); var pyl = [];
  for (let t = 0.1; t < 1; t += 0.14) {
    const x = ax + ux * len * t, z = az + uz * len * t, y = ay + uy * len * t, ty = terrainH(x, z);
    pyl.push([x, y, z]);
  }
  const cm = new THREE.MeshLambertMaterial({ color: 0xb3261e }), cw = new THREE.MeshLambertMaterial({ color: 0xf1f1ec });
  for (let k = 0; k < 8; k++) {
    const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.1, 2.4), cm); b.position.y = -3.2; const rf = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.3, 2.6), cw); rf.position.y = -2.0;
    const hg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 4), pm); hg.position.y = -1.3; g.add(b, rf, hg); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(g);
    cabins.push({ g, t0: (k % 4) / 4 + (k > 3 ? 0.1 : 0), dir: k > 3 ? -1 : 1, off: k > 3 ? 1.4 : -1.4 });
  }
  { const ld = new THREE.TextureLoader(), cm2 = new THREE.MeshBasicMaterial({ map: ld.load('textures/cabin.webp'), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xc4c4c4, fog: true });
    for (const c of cabins) { while (c.g.children.length) c.g.remove(c.g.children[0]); const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 6.6).translate(0.5, -3.1, 0), cm2); c.g.add(m); } }
  var CC = { ax, ay, az, ux, uy, uz, len, sx, sz };
}
function updateCabins(time) {
  for (const c of cabins) {
    let u = (c.t0 + c.dir * time * 5 / CC.len) % 1; if (u < 0) u += 1;
    c.g.position.set(CC.ax + CC.ux * CC.len * u + CC.sx * c.off, CC.ay + CC.uy * CC.len * u, CC.az + CC.uz * CC.len * u + CC.sz * c.off);
    c.g.rotation.y = Math.atan2(camera.position.x - c.g.position.x, camera.position.z - c.g.position.z);
    { const dx = camera.position.x - c.g.position.x, dz = camera.position.z - c.g.position.z, dy = c.g.position.y - camera.position.y; c.g.visible = dx * dx + dz * dz > 900 || dy > 9; }
  }
}

// ---------- sparks ----------
const SPN = 90;
const sparkPos = new Float32Array(SPN * 3).fill(-9999), sparkVel = new Float32Array(SPN * 3), sparkLife = new Float32Array(SPN);
/* sparks are short bright streaks drawn along the way they fly as seen from the moving camera, white-hot at the head and orange at the tail (they were round dots, which became white discs near the camera) */
const sparkL1 = new Float32Array(SPN), sparkGeo = new THREE.InstancedBufferGeometry(), sparkU = { cv: { value: new THREE.Vector3() } }; { const q = new THREE.PlaneGeometry(1, 1); sparkGeo.index = q.index; sparkGeo.setAttribute('position', q.attributes.position); sparkGeo.setAttribute('uv', q.attributes.uv); sparkGeo.setAttribute('iP', new THREE.InstancedBufferAttribute(sparkPos, 3)); sparkGeo.setAttribute('iV', new THREE.InstancedBufferAttribute(sparkVel, 3)); sparkGeo.setAttribute('iL', new THREE.InstancedBufferAttribute(sparkL1, 1)); sparkGeo.instanceCount = SPN; for (const k of ['iP', 'iV', 'iL']) sparkGeo.attributes[k].setUsage(THREE.DynamicDrawUsage); }
const sparkPts = new THREE.Mesh(sparkGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: sparkU, vertexShader: `attribute vec3 iP, iV; attribute float iL; uniform vec3 cv; varying vec2 vQ; varying float vL; void main() { vQ = uv; vL = iL; if (iL <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec4 a = viewMatrix * vec4(iP, 1.0), b = viewMatrix * vec4(iP - (iV - cv) * 0.028, 1.0); if (b.z > -0.25) b = mix(a, b, clamp((-0.25 - a.z) / (b.z - a.z), 0.0, 1.0)); vec2 d = b.xy / b.z - a.xy / a.z; float l = length(d); d = l > 0.0001 ? d / l : vec2(0.0, 1.0); vec4 m = mix(b, a, uv.y); float w = max(0.011, -m.z * 0.0014) * (0.35 + 0.65 * uv.y); m.xy += vec2(-d.y, d.x) * position.x * 2.0 * w * 2.2 + d * (uv.y - 0.5) * -0.02; gl_Position = projectionMatrix * m; }`,
  fragmentShader: `varying vec2 vQ; varying float vL; void main() { float x = abs(vQ.x * 2.0 - 1.0), core = 1.0 - smoothstep(0.0, 0.4, x), glow = pow(1.0 - x, 2.5), t = vQ.y; vec3 c = mix(vec3(1.0, 0.32, 0.06), vec3(1.0, 0.93, 0.74), t * t * vL) * core * 1.5 + vec3(1.0, 0.5, 0.14) * glow * 0.4; gl_FragColor = vec4(c * smoothstep(0.0, 0.5, t) * smoothstep(1.0, 0.94, t) * smoothstep(0.0, 0.35, vL), 1.0); }` }));
sparkPts.frustumCulled = false; scene.add(sparkPts);
let sparkIdx = 0;
function spark(x, y, z, vx, vy, vz) {
  const i = sparkIdx++ % SPN;
  sparkPos[i * 3] = x; sparkPos[i * 3 + 1] = y; sparkPos[i * 3 + 2] = z;
  sparkVel[i * 3] = vx; sparkVel[i * 3 + 1] = vy; sparkVel[i * 3 + 2] = vz; sparkLife[i] = 0.35 + Math.random() * 0.3; sparkPts.visible = true;
}
const sparkC = new THREE.Vector3(1e9, 0, 0);
function updateSparks(dt) {
  if (sparkC.x < 1e8 && dt > 0) sparkU.cv.value.copy(camera.position).sub(sparkC).multiplyScalar(1 / dt).clampLength(0, 16); sparkC.copy(camera.position); if (!sparkPts.visible) return; let n = 0;
  for (let i = 0; i < SPN; i++) {
    if (sparkLife[i] <= 0) { sparkL1[i] = 0; continue; } n++;
    sparkLife[i] -= dt; sparkL1[i] = Math.max(0, sparkLife[i] / 0.55); sparkVel[i * 3 + 1] -= 9 * dt;
    sparkPos[i * 3] += sparkVel[i * 3] * dt; sparkPos[i * 3 + 1] += sparkVel[i * 3 + 1] * dt; sparkPos[i * 3 + 2] += sparkVel[i * 3 + 2] * dt;
  }
  sparkGeo.attributes.iP.needsUpdate = sparkGeo.attributes.iV.needsUpdate = sparkGeo.attributes.iL.needsUpdate = true; if (!n) sparkPts.visible = false;
}

// ---------- splinters ----------
const SLN = 140;
const slPos = new Float32Array(SLN * 3).fill(-9999), slVel = new Float32Array(SLN * 3), slLife = new Float32Array(SLN), slGnd = new Float32Array(SLN);
const slGeo = new THREE.BufferGeometry(); slGeo.setAttribute('position', new THREE.BufferAttribute(slPos, 3));
const slPts = new THREE.Points(slGeo, new THREE.PointsMaterial({ color: 0xc09a62, size: 0.075, map: DOT, alphaTest: 0.4, transparent: true, depthWrite: false, fog: false })); slPts.frustumCulled = false; scene.add(slPts);
let slIdx = 0;
function splinters(n, power) {
  const p = at(S.s, {}), nx = p.tz, nz = -p.tx;
  for (let k = 0; k < n; k++) {
    const i = slIdx++ % SLN, side = S.x > 0 ? 1 : -1;
    slPos[i * 3] = p.x + nx * S.x + p.tx * 0.6 + (Math.random() - 0.5) * 0.6; slPos[i * 3 + 1] = p.y + 0.4 + Math.random() * 0.5; slPos[i * 3 + 2] = p.z + nz * S.x + p.tz * 0.6 + (Math.random() - 0.5) * 0.6;
    const sp = power * (1 + Math.random() * 3);
    slVel[i * 3] = p.tx * S.v * 0.6 + (Math.random() - 0.5) * sp - nx * side * sp * 0.4; slVel[i * 3 + 1] = 1 + Math.random() * sp * 1.4; slVel[i * 3 + 2] = p.tz * S.v * 0.6 + (Math.random() - 0.5) * sp - nz * side * sp * 0.4;
    slLife[i] = 1.2 + Math.random() * 1.5; slGnd[i] = p.y;
  }
}
function updateSplinters(dt) {
  for (let i = 0; i < SLN; i++) {
    if (slLife[i] <= 0) { slPos[i * 3 + 1] = -9999; continue; }
    slLife[i] -= dt; slVel[i * 3 + 1] -= 9.8 * dt;
    slPos[i * 3] += slVel[i * 3] * dt; slPos[i * 3 + 1] += slVel[i * 3 + 1] * dt; slPos[i * 3 + 2] += slVel[i * 3 + 2] * dt;
    if (slPos[i * 3 + 1] < slGnd[i]) { slPos[i * 3 + 1] = slGnd[i]; slVel[i * 3 + 1] *= -0.3; slVel[i * 3] *= 0.7; slVel[i * 3 + 2] *= 0.7; }
  }
  slGeo.attributes.position.needsUpdate = true;
}

// ---------- audio (generated, placeholder) ----------
let AC = null; const A = {}; const MUS = { on: true, gain: null, next: 0, i: 0 };
function audioInit() {
  if (AC) { AC.resume && AC.resume(); return; }
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; return; }
  const buf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const mk = (type, f, q) => {
    const src = AC.createBufferSource(); src.buffer = buf; src.loop = true;
    const fl = AC.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q || 1;
    const g = AC.createGain(); g.gain.value = 0; src.connect(fl); fl.connect(g); g.connect(AC.destination); src.start(); return { fl, g };
  };
  A.metal = mk('bandpass', 3400, 3); A.metalLfo = AC.createOscillator(); A.metalLfo.type = 'square'; A.metalLfo.frequency.value = 20; A.lfoG = AC.createGain(); A.lfoG.gain.value = 0; A.metalLfo.connect(A.lfoG); A.lfoG.connect(A.metal.g.gain); A.metalLfo.start();
  A.ring = AC.createOscillator(); A.ring.type = 'sine'; A.ring.frequency.value = 1850; A.ringG = AC.createGain(); A.ringG.gain.value = 0; A.ring.connect(A.ringG); A.ringG.connect(AC.destination); A.ring.start();
  MUS.gain = AC.createGain(); MUS.gain.gain.value = MUS.on ? 0.16 : 0; const dl = AC.createDelay(); dl.delayTime.value = 0.23; const fb = AC.createGain(); fb.gain.value = 0.32; dl.connect(fb); fb.connect(dl); MUS.gain.connect(AC.destination); MUS.gain.connect(dl); dl.connect(AC.destination); MUS.next = AC.currentTime + 0.15; MUS.i = 0;
  A.rumble = mk('lowpass', 200); A.wind = mk('bandpass', 900, 0.6); A.scrape = mk('bandpass', 2600, 1.1);
  A.buf = buf;
}
function audioUpdate(v, scraping, braking) {
  if (!AC) return; const t = AC.currentTime, sp = Math.min(v / 15, 1);
  A.metal.g.gain.setTargetAtTime(0.05 * sp, t, 0.05); A.lfoG.gain.setTargetAtTime(0.35 * sp, t, 0.05); A.metalLfo.frequency.setTargetAtTime(6 + v * 3.2, t, 0.05);
  A.ringG.gain.setTargetAtTime(v > 1 ? 0.012 * sp : 0, t, 0.05); A.ring.frequency.setTargetAtTime(1700 + sp * 500, t, 0.1);
  A.rumble.g.gain.setTargetAtTime(0.5 * sp, t, 0.05); A.rumble.fl.frequency.setTargetAtTime(110 + sp * 420, t, 0.1);
  A.wind.g.gain.setTargetAtTime(0.16 * sp * sp, t, 0.1); A.wind.fl.frequency.setTargetAtTime(500 + sp * 1200, t, 0.1);
  A.scrape.g.gain.setTargetAtTime(scraping && v > 1 ? 0.22 + 0.2 * sp : (braking && v > 1 ? 0.2 * sp : 0), t, 0.04);
}
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
function pluck(t, m, vol, dur) {
  const o1 = AC.createOscillator(), o2 = AC.createOscillator(), lp = AC.createBiquadFilter(), g = AC.createGain(), f = mtof(m);
  o1.type = 'triangle'; o2.type = 'sawtooth'; o1.frequency.value = f; o2.frequency.value = f * 1.004;
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(3800, t); lp.frequency.exponentialRampToValueAtTime(600, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o1.connect(lp); o2.connect(lp); lp.connect(g); g.connect(MUS.gain); o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
}
const CH = [[57, 60, 64], [50, 53, 57], [52, 56, 59], [57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59], [57, 60, 64]];
const ML = [[76, 72], [74, 77], [80, 76], [72, 69], [77, 72], [74, 69], [80, 76], [69, 0]];
const BGM = new Audio(); BGM.loop = false; BGM.volume = 0.45; BGM.preload = 'auto'; BGM.addEventListener('loadedmetadata', () => (BGM.ok = true)); BGM.addEventListener('error', () => (BGM.ok = false)); const SONGS = ['Três Irmãs em Madeira','Madeira Madeira','Madeira no Mar','Volta Volta','Faz Ficar','Fica Fica','Entre Flores','Fanal','Porto Moniz','Rainy Boulevard Dawn','Up in the Blue','Mah-Day-Rah'];
  const SQ = SONGS.map((_, i) => i).sort(() => Math.random() - 0.5); let sqi = 0;
  function songToast() { let t = document.getElementById('np'); if (!t) { t = document.createElement('div'); t.id = 'np'; t.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 94px);transform:translateX(-50%) translateY(-20px);opacity:0;transition:all .5s cubic-bezier(.2,1.3,.4,1);z-index:60;pointer-events:none;font:600 12px Nunito,system-ui,sans-serif;color:#fff;background:rgba(20,24,34,.62);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.22);padding:7px 14px;border-radius:99px;white-space:nowrap;box-shadow:0 6px 18px rgba(0,0,0,.3)'; document.body.appendChild(t); } t.textContent = '♪ ' + SONGS[SQ[sqi]]; t.style.opacity = 1; t.style.transform = 'translateX(-50%) translateY(0)'; clearTimeout(t._h); t._h = setTimeout(() => { t.style.opacity = 0; t.style.transform = 'translateX(-50%) translateY(-20px)'; }, 3200); }
  function songNext(play) { sqi = (sqi + 1) % SQ.length; BGM.src = 'audio/s' + (SQ[sqi] + 1) + '.mp3'; if (play) { BGM.play().then(songToast).catch(() => {}); } }
  BGM.addEventListener('ended', () => songNext(true));
  BGM.addEventListener('playing', () => { if (BGM._s !== BGM.src) { BGM._s = BGM.src; songToast(); } });
  window.__songNext = () => songNext(true);
  BGM.src = 'audio/s' + (SQ[0] + 1) + '.mp3';
const BGM2 = new Audio(); BGM2.loop = true; BGM2.volume = 0.6; BGM2.preload = 'auto'; BGM2.addEventListener('loadedmetadata', () => (BGM2.ok = true)); 
function setMusic() { if (!BGM2.paused) BGM2.pause(); if (BGM.ok && BGM.paused) BGM.play().catch(() => {}); }
addEventListener('pointerdown', () => { if (S.home && BGM.paused) setMusic(false); });
function musicTick(v) {
  if (!AC || !MUS.gain) return;
  if (BGM.ok) { MUS.gain.gain.setTargetAtTime(0, AC.currentTime, 0.1); return; }
  MUS.gain.gain.setTargetAtTime(MUS.on ? 0.16 : 0, AC.currentTime, 0.1);
  const eighth = 0.25 - 0.08 * Math.min(v / 20, 1);
  while (MUS.next < AC.currentTime + 0.35) {
    const bar = ((MUS.i / 6) | 0) % 8, e = MUS.i % 6, ch = CH[bar], t = MUS.next;
    if (e === 0) pluck(t, ch[0] - 12, 0.5, 1.0);
    if (e === 1) pluck(t, ch[2], 0.22, 0.5); if (e === 2) pluck(t, ch[1], 0.22, 0.5); if (e === 3) pluck(t, ch[2] + 12, 0.24, 0.5);
    if (e === 4) pluck(t, ch[1], 0.2, 0.5); if (e === 5) pluck(t, ch[0], 0.2, 0.5);
    if (e === 0 && ML[bar][0]) pluck(t, ML[bar][0], 0.42, 1.4); if (e === 3 && ML[bar][1]) pluck(t, ML[bar][1], 0.36, 1.2);
    MUS.next += eighth; MUS.i++;
  }
}
function noiseBurst(freq, q, vol, dur, type) {
  if (!AC || window.__sfxOff) return; const t = AC.currentTime, s = AC.createBufferSource(); s.buffer = A.buf; s.loop = true;
  const f = AC.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq; f.Q.value = q; const g = AC.createGain();
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); s.connect(f); f.connect(g); g.connect(AC.destination); s.start(t, Math.random()); s.stop(t + dur + 0.02);
}
function footstep() { noiseBurst(500 + Math.random() * 300, 1.2, 0.35, 0.07); noiseBurst(120, 1, 0.3, 0.09, 'lowpass'); }
function crunch(vol) { noiseBurst(2200, 0.7, 0.5 * vol, 0.22, 'highpass'); noiseBurst(700, 0.8, 0.5 * vol, 0.35); }
function thump(vol, noisy) {
  if (!AC || window.__sfxOff) return; const t = AC.currentTime;
  const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.2);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.3);
  if (noisy) {
    const s = AC.createBufferSource(); s.buffer = A.buf; const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    const g2 = AC.createGain(); g2.gain.setValueAtTime(vol * 0.8, t); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    s.connect(f); f.connect(g2); g2.connect(AC.destination); s.start(t); s.stop(t + 0.2);
  }
}

// ---------- input ----------
const inp = { l: 0, r: 0, b: 0, sw: 0, p: 0, d: 0 }; let CAMK = 1;
const stick = document.createElement('div'); stick.id = 'stick';
stick.innerHTML = ['u', 'd', 'l', 'r'].map((k) => '<svg class="' + k + '" viewBox="0 0 24 14"><path d="M3 12 12 3l9 9"/></svg>').join('') + '<i class="k"></i>';
document.body.appendChild(stick); const knob = stick.querySelector('.k');
function hold(el, key, plain) {
  let x0 = 0, y0 = 0;
  const on = (e) => { e.preventDefault(); if (plain) { inp[key] = 1; el.classList.add('on'); } else { const fx = window.__fixJ; x0 = fx ? innerWidth / 2 : e.clientX; y0 = fx ? innerHeight - 150 : e.clientY; inp.act = 1; stick.style.left = x0 + 'px'; stick.style.top = y0 + 'px'; stick.style.display = 'block'; knob.style.transform = ''; if (fx) mv(e); } try { el.setPointerCapture(e.pointerId); } catch (_) {} };
  const mv = (e) => { if (plain || !inp.act) return; /* v60: the stick's centre follows the thumb once it passes the rim, so turning back the other way answers at once */ if (!window.__fixJ) { const rx = e.clientX - x0; if (rx > 70) x0 = e.clientX - 70; else if (rx < -70) x0 = e.clientX + 70; stick.style.left = x0 + 'px'; } let dx = clamp(e.clientX - x0, -70, 70), dy = clamp(e.clientY - y0, -70, 70); const dz = (v) => Math.sign(v) * Math.pow(Math.max(0, Math.abs(v) - 7) / 63, 1.15);
    inp.sw = clamp(dz(dx), -1, 1) * -1; inp.b = dy > 28 ? 1 : 0; inp.p = dy < -28 ? 1 : 0; stick.className = (inp.p ? 'up ' : '') + (inp.b ? 'dn ' : '') + (dx < -16 ? 'lf' : dx > 16 ? 'rt' : ''); knob.style.transform = `translate(${dx * 0.7}px,${dy * 0.7}px)`; };
  const off = () => { if (plain) { inp[key] = 0; el.classList.remove('on'); return; } inp.act = 0; inp.sw = 0; inp.b = 0; inp.p = 0; stick.className = ''; knob.style.transform = ''; if (!(window.__fixJ && S.state === 'run')) stick.style.display = 'none'; };
  el.addEventListener('pointerdown', on); el.addEventListener('pointermove', mv);
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => el.addEventListener(n, off));
}
hold(document.getElementById('padL'), 'l'); hold(document.getElementById('padR'), 'r'); 
/* first-run guide: shows a new player the three moves, one at a time, and waits until each has been done. Seen once, then never again */
const COACH = [['Slide left or right to steer', 'h', () => Math.abs(inp.sw) > 0.45 || keys.ArrowLeft || keys.ArrowRight || keys.KeyA || keys.KeyD], ['Slide up to push faster', 'u', () => inp.p || keys.KeyW || keys.ShiftLeft], ['Slide down to brake', 'd', () => inp.b || keys.Space || keys.ArrowDown || keys.KeyS]];
let coach = null;
function coachStart(force) { if (coach || (!force && (S.auto || LS('mtCoach')))) return; const e = document.createElement('div'); e.id = 'coach'; e.innerHTML = '<div class="g"><b></b><i></i></div><p></p><span><u></u><u></u><u></u></span>'; document.body.appendChild(e); coach = { e, k: -1, t: 0, held: 0, ok: 0 }; coachNext(); }
function coachNext() { const c = coach; c.k++; c.t = c.held = c.ok = 0; if (c.k >= COACH.length) { LS('mtCoach', 1); c.e.classList.add('out'); setTimeout(() => c.e.remove(), 500); coach = null; return; } c.e.className = COACH[c.k][1]; c.e.querySelector('p').textContent = COACH[c.k][0]; }
function coachTick(dt) { const c = coach; if (!c) return; c.t += dt; if (c.ok) { if (c.t > 0.7) coachNext(); return; } if (COACH[c.k][2]()) c.held += dt; if (c.held > 0.35 || c.t > 9) { if (c.held > 0.35) { c.e.classList.add('ok'); blip(740 + c.k * 120, 0.16, 0.12, 'triangle'); } c.e.querySelectorAll('u')[c.k].className = 'on'; c.ok = 1; c.t = 0; } }
function coachStop() { if (coach) { coach.e.remove(); coach = null; } }
const keys = {};
addEventListener('keydown', e => { keys[e.code] = 1; if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowDown'].includes(e.code)) e.preventDefault(); if (S.state === 'ready' && (e.code === 'Space' || e.code === 'Enter')) start(); else if (S.state === 'crashed' && e.code === 'Enter') resume(); });
addEventListener('keyup', e => { keys[e.code] = 0; });
['gesturestart', 'contextmenu'].forEach(n => addEventListener(n, e => e.preventDefault()));

// ---------- state ----------
const S = { state: 'ready', s: 0, x: 0, vx: 0, v: 0, time: 0, hits: 0, steer: 0, bumpY: 0, bumpV: 0, roll: 0, shake: 0, scrape: false, brake: false,
  yaw: 0, pitch: 0, nextDrain: 0, ax: 0, energy: 1, recover: 0, pushing: false, hp: 100, cp: 0, diff: 1, crashT: 0, crashRoll: 0, spin: 0, penalty: 0, best: null, auto: /auto/.test(location.hash) };
try { S.best = parseFloat(localStorage.getItem('monte-best')) || null; } catch (_) {}
const $ = (id) => document.getElementById(id);
const hud = { time: $('time'), kmh: $('kmh'), bar: $('bar'), toast: $('toast'), ov: $('ov'), ovTitle: $('ovTitle'), ovBody: $('ovBody'), go: $('go'), hp: $('hpf'), eL: $('edgeL'), eR: $('edgeR'), en: $('en') };
let toastT = 0;
function toast(m) { hud.toast.textContent = m; hud.toast.style.opacity = 1; toastT = 1.1; }
const fmt = (t) => { t = Math.floor(t * 10 + 1e-6) / 10; /* cut to tenths first: just before ten seconds the clock used to flash 0:010.0 */ const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); };

function reset() { coachStop(); document.body.classList.remove('wiped');
  if (window.__gReset) window.__gReset(); { /* v60: a bin knocked over on the last go stands back in its place for the next one (it used to stay gone, so "Again" was a different course) */ const cs = window.__cars, fl = window.__flyers; if (cs && fl) for (const c of cs) if (c.bin && c.dead) { c.dead = 0; const k = fl.findIndex((f) => f.o === c.g); if (k >= 0) fl.splice(k, 1); if (c.home) { c.g.position.copy(c.home[0]); c.g.rotation.copy(c.home[1]); c.g.visible = true; } } } Object.assign(S, { fin: false, finT: 0, resT: 0, wipes: 0, introT: 0, s: CA + 12, x: 0, vx: 0, v: 0, time: 0, hits: 0, steer: 0, bumpY: 0, bumpV: 0, roll: 0, shake: 0, scrape: false, nextDrain: 0, ax: 0, energy: 1, recover: 0, pushing: false, hp: 100, cp: 0, jy: 0, jv: 0, airT: 0, airX: 0, landT: 0, camJ: 0, jBig: 0, cleanJ: 0, crashT: 0, crashRoll: 0, spin: 0, penalty: 0, ctlT: 0, vxL: 0, noseC: null, touchC: null, touchN: null, wallS: 0, wallN: 0, wallT: -9, stT: -9 });
  const p = at(CA + 12); S.yaw = Math.atan2(-p.tx, -p.tz); S.pitch = 0;
}
function start() {
  audioInit(); setMusic(true); reset(); S.home = false; if (window.__tod) { window.__tod(window.__todOf(CI)); WETU.gWet.value = window.__wetOf(CI); } $('toHome').style.display = 'none'; { const m = location.hash.match(/[#,]s=(\d+)/); if (m) { S.s = +m[1]; } } hud.ov.classList.add('hide'); if (/[#,]s=\d+/.test(location.hash) || S.auto) { S.state = 'run'; S.v = 5; toast('Go!'); } else { S.state = 'intro'; S.introT = 0; S.v = 0; } RACE.start();
}
hud.go.addEventListener('click', () => { if (S.state === 'crashed') resume(); else start(); });
function finish() {
  LS('mtRuns', LS('mtRuns') + 1); LS('mtCoins', LS('mtCoins') + G.coins); applyCust(); S.state = 'done'; S.fin = true; S.finT = 0; S.pier = null; S.pcam = false; coachStop(); RACE.done(); hud.toast.style.opacity = 0; toastT = 0; if (popText.cur) popText.cur.remove(); /* a landing score showed through the finish banner */ S.v = Math.min(S.v, 10); S.finSd = GD ? 1 : camSide(S.s + 3, 12, 13); confettiStart(); [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => blip(f, 0.45, 0.2, 'triangle'), i * 140));
  const R = window.__lvStars(), stars = R.best; const bk = 'mtT' + CI, pb = LS(bk); let extra = '';
  if (!pb || S.time < pb) { LS(bk, S.time.toFixed(2)); extra = pb ? 'New best time! (was ' + fmt(pb) + ')' : ''; }
  if (stars > LS('mtS' + CI)) LS('mtS' + CI, stars); if (CI + 1 < CRS.length && LS('mtUnl') < CI + 1) { LS('mtUnl', CI + 1); extra = 'Level ' + (CI + 2) + ' unlocked' + (CRS[CI + 1][4].d !== CRS[CI][4].d ? ' · new district: ' + window.__DIST[CRS[CI + 1][4].d] : ''); }
  { const g = GATE(); if (g && CI === g.last && !CHT()) extra = (g.need - g.s) + ' more ★ needed in ' + window.__DIST[g.d] + ' to open ' + window.__DIST[g.d + 1]; } if (window.__gFinish) window.__gFinish(); R.extra = extra;
  const fin2 = () => { S.state = 'ready'; setMusic(false); window.__lvResult(R); };
  if (CI === CRS.length - 1 || /[#,]ocean/.test(location.hash)) { if (window.__pierFly) window.__pierFly(() => { if (S.state === 'done') window.__ocean(fin2); }); else setTimeout(() => { if (S.state !== 'done') return; window.__ocean(fin2); }, 2100); }
  else setTimeout(() => { if (S.state !== 'done') return; fin2(); }, 3400);
}

// ---------- physics ----------
const tmp = {};
function limits(s) {
  let hi = W - 0.82, lo = -(W - 0.82);
  for (const c of cars) {
    if (c.dead || (S.jy > 0 && S.jy >= (c.hgt || 1.35) - 0.2)) continue; const ds = Math.abs(s - c.s); if (ds > c.half + 1.25) continue;
    const t = clamp((c.half + 1.25 - ds) / 0.25, 0, 1), lim = W - c.w - 0.8;
    if (c.side > 0) hi = hi - t * (hi - lim); else lo = lo + t * (-lim - lo);
  }
  // v58: ramps and tow trucks are solid unless you are flying over them; tuk-tuks are solid too
  if (!(S.jy > 0)) for (const r of window.__ramps || []) { if (r.off || !r.hw) continue; const d = s - r.s; if (d < 0 || d > r.len + 1.5) continue; const t = clamp(d / 0.45, 0, 1) * clamp((r.len + 1.5 - d) / 0.4, 0, 1); if (S.x <= r.cx) hi = hi - t * Math.max(0, hi - (r.cx - r.hw - 0.64)); else lo = lo + t * Math.max(0, (r.cx + r.hw + 0.64) - lo); }
  return [lo, hi];
}
function step(dt) {
  const p = at(S.s, tmp);
  // input
  let l = inp.l || keys.ArrowLeft || keys.KeyA, r = inp.r || keys.ArrowRight || keys.KeyD, b = inp.b || keys.Space || keys.ArrowDown || keys.KeyS;
  if (S.auto) { // simple autopilot for testing
    const ahead = at(S.s + 14, {}); const kk = Math.abs(ahead.k) + Math.abs(p.k);
    b = S.v > 15 && kk > 0.05 ? 1 : 0; const want = ((window.__ax || 0) - S.x) * 0.9 - S.vx * 0.5 - (p.k + ahead.k) * 10 * (S.v / 16);
    l = want > 0.15 ? 1 : 0; r = want < -0.15 ? 1 : 0;
  }
  const target = clamp((l ? 1 : 0) - (r ? 1 : 0) + (inp.sw || 0), -1, 1);
  S.steer += (target - S.steer) * Math.min(1, dt * 16);
  S.brake = !!b; coachTick(dt);
  const pu = (inp.p || keys.ShiftLeft || keys.KeyW) && !b && S.energy > 0.02;
  S.pushing = !!pu;
  S.energy = clamp(S.energy + (pu ? -0.4 : 0.12) * dt, 0, 1);
  S.recover = Math.max(0, S.recover - dt);
  // longitudinal
  const gf = (2.4 + 1.2 * clamp((S.s - CA) / (CB - CA), 0, 1)) * S.diff;
  let a = 9.8 * p.slope * gf * (1 + 0.08 * UG.g + 0.02 * UG.w) - 0.3 * (1 - 0.25 * UG.g) - 0.0075 * (1 - 0.12 * UG.a) * S.v * S.v;
  if (b && S.v > 0.1) a -= 11 * (1 + 0.25 * UG.b - 0.04 * UG.w);
  if (S.scrape && S.v > 6.5) a -= 1.1;
  if (pu) a += 7; if (S.recover > 0) a += 5 * Math.min(1, S.recover);
  a *= 0.55 + 0.45 * clamp(CI / 45, 0, 1); S.v = Math.max(0, S.v + a * dt); { const vc = Math.min(25, 15 + 0.32 * CI); /* v58: top speed about 90 km/h */ if (S.v > vc && S.state === 'run' && !(S.jy > 0)) S.v += (vc - S.v) * Math.min(1, dt * 1.5); }
  if (S.v < 0.8 && !b && p.slope > 0.02) S.v += 1.0 * dt; // carreiros give it a push when it stalls
  // lateral
  const grip = Math.min(1, S.v / 3);
  /* v60 steering: the finger sets the sideways speed directly and the sled reaches it in about a tenth of a second.
     (Before, input was smoothed twice, so it answered half a second late and kept sliding after you let go.)
     Bends still pull gently outwards. After a knock the sled keeps its bounce for a moment before control returns. */
  if (S.vx !== 0 && Math.abs(S.vx - (S.vxL === undefined ? S.vx : S.vxL)) > 0.9) S.ctlT = 0.32; S.ctlT = Math.max(0, (S.ctlT || 0) - dt);
  const drift = clamp(0.08 * (1 - 0.13 * UG.w) * S.v * S.v * p.k, -1.4, 1.4), vT = 4.8 * (1 + 0.13 * UG.h) * S.steer * grip + drift * (S.jy > 0 ? 0.4 : 1);
  const rate = S.ctlT > 0 ? 2.2 : S.jy > 0 ? 3.5 : 9.5, ax = clamp((vT - S.vx) * rate, -14, 14);
  S.ax += (ax - S.ax) * Math.min(1, dt * 8);
  S.vx += (vT - S.vx) * (1 - Math.exp(-rate * dt)); S.vxL = S.vx;
  S.x += S.vx * dt;
  S.s += S.v * dt; S.time += dt; gameplay(dt); RACE.step();
  // walls / cars
  S.bonkT = (S.bonkT || 0) - dt;
  /* v60 collisions. The nose test is swept (it cannot be skipped at speed or at a low frame rate), a square hit gives ONE bump and then the
     carreiros walk the sled round the corner, and nothing ever moves the sled sideways in a single jump: obstacles ease it out. */
  { const nose1 = S.s + 1.33, nose0 = nose1 - S.v * dt; let held = null;
    for (const c of cars) { if (c.dead || c.pier) continue; const rear = c.s - c.half, lim = W - c.w - 0.8, ov = S.x * c.side - lim;
      if (ov <= 0 || nose1 < rear - 0.27 || nose0 > rear + 0.43 || (S.jy > 0 && S.jy >= (c.hgt || 1.35) - 0.2)) continue;
      if (c.bin) { window.__knock(c, S.v); continue; }
      if (ov < 0.42 && S.noseC !== c) { if (S.bonkT <= 0) { window.__bonk(c, 1.5 + S.v * 0.12, false); S.v *= 0.78; S.vx = -c.side * (3.6 + S.v * 0.1); S.wob = c.side * 1.1; } continue; } /* only the corner caught it: glance off with a shimmy */
      S.s = Math.min(S.s, rear - 1.6); if (S.noseC !== c) { if (S.v > 3) window.__bonk(c, Math.max(2, S.v * 0.5), true); S.noseC = c; } S.v = Math.min(S.v, 1.2); S.vx = -c.side * 3.4; S.ctlT = Math.max(S.ctlT || 0, 0.1); held = c; }
    if (S.noseC && S.noseC !== held) S.noseC = null; }
  const WL = W - 0.82, [lo, hi] = limits(S.s); S.scrape = false;
  if (S.x > hi || S.x < lo) { const sd = S.x > hi ? 1 : -1, tg = sd > 0 ? hi : lo;
    if (Math.abs(tg) < WL - 0.01) { const c = cars.find((k) => !k.dead && !k.pier && Math.abs(S.s - k.s) < k.half + 1.25 && k.side === sd), pen = (S.x - tg) * sd, into = S.vx * sd;
      if (c && c.bin) window.__knock(c, S.v);
      else { S.x -= sd * Math.min(pen, 0.02 + 9 * dt);
        if (c && S.bonkT <= 0 && into > 1.3 && S.touchC !== c && S.noseC !== c) { S.touchN = c; window.__bonk(c, into, false); }
        else { if (c) S.touchN = c; if (into > 0 && S.noseC !== c) S.vx = 0; S.scrape = S.v > 0.5; S.scrSd = sd; if (c) S.v *= 1 - Math.min(0.5, dt * 0.35); } } } }
  if (S.x > WL) { S.x = WL; S.wallN = 1; if (S.vx > 0 && S.wallS === 1) S.vx = 0; if (S.vx > 0) { hit(S.vx, 1); if (window.__pfx && S.vx > 1.2) __pfx.hit(Math.min(1.5, S.vx / 4), 1); } S.scrape = S.v > 0.5; S.scrSd = 1; }
  if (S.x < -WL) { S.x = -WL; S.wallN = -1; if (S.vx < 0 && S.wallS === -1) S.vx = 0; if (S.vx < 0) { hit(-S.vx, -1); if (window.__pfx && S.vx < -1.2) __pfx.hit(Math.min(1.5, -S.vx / 4), -1); } S.scrape = S.v > 0.5; S.scrSd = -1; }
  S.wallS = S.wallN || 0; S.wallN = 0; S.touchC = S.touchN || null; S.touchN = null;
  if (S.brake && S.v > 4 && window.__pfx && Math.random() < 0.35) __pfx.spark(Math.random() < 0.5); if (S.brake && S.v > 4 && Math.random() < 0.5) { const cp = at(S.s, tmp2), nx = cp.tz, nz = -cp.tx, sd = Math.floor(S.time * 2) % 2 ? 0.55 : -0.55;
    spark(cp.x + nx * (S.x + sd) - cp.tx * 1.3, cp.y + 0.05, cp.z + nz * (S.x + sd) - cp.tz * 1.3, -cp.tx * S.v * 0.15 + (Math.random() - 0.5), 0.8 + Math.random() * 1.5, -cp.tz * S.v * 0.15 + (Math.random() - 0.5)); }
  if (S.scrape && S.v > 2) { // sparks
    /* v60: sparks fly from the side that is really touching (they came off the wall side even when it was a car on the other side), each at its own speed, so they spray instead of trailing like a string of beads */
    const cp = at(S.s, tmp2); const side = S.scrSd || (S.x > 0 ? 1 : -1), nx = cp.tz, nz = -cp.tx;
    for (let k = 0; k < 2; k++) { const al = 0.9 * Math.random() - 0.3, fw = S.v * (0.05 + 0.75 * Math.random()), inw = -side * (0.2 + 2.4 * Math.random() * Math.random()); spark(cp.x + nx * (S.x + side * 0.55) + cp.tx * al, cp.y + (S.jy || 0) + 0.08 + 0.2 * Math.random(), cp.z + nz * (S.x + side * 0.55) + cp.tz * al, cp.tx * fw + nx * inw, 0.4 + 3 * Math.random() * Math.random(), cp.tz * fw + nz * inw); }
    S.shake = Math.max(S.shake, 0.25);
  }
  // checkpoints
  if (S.s - CA >= (S.cp + 1) * 300 && S.cp < 5) { S.cp++; S.hp = Math.min(100, S.hp + 30); if (inMk(S.s + 16, 0) && !inMk(S.s, 0)) setTimeout(() => { if (S.state === 'run') toast('Checkpoint · +30 health'); }, 1500); /* not over the market's name as you ride in */ else toast('Checkpoint · +30 health'); }
  if (S.scrape && S.v > 3) damage(0.7 * dt * S.diff);
  // drains
  while (S.nextDrain < drains.length && S.s >= drains[S.nextDrain]) {
    S.nextDrain++; const q = clamp(S.v / 16, 0.2, 1.4);
    S.bumpV += 1.8 * q; S.v *= 0.985; thump(0.35 * q, false);
  }
  // camera spring
  S.bumpV += (-170 * S.bumpY - 13 * S.bumpV) * dt; S.bumpY += S.bumpV * dt;
  S.shake = Math.max(0, S.shake - dt * 1.2);
  if (S.s >= CB && S.state === 'run') finish();
}
const tmp2 = {};
function damage(d) { S.hp = Math.max(0, S.hp - d * (window.__dmK || 1) * 1.65 * (1 - 0.17 * UG.s - 0.04 * UG.w)); S.hurtT = 0.5; if (S.hp <= 0 && S.state === 'run') crash(); }
function crash() {
  S.state = 'crash'; coachStop(); stick.style.display = 'none'; inp.act = inp.sw = inp.b = inp.p = 0; S.crashT = 0; S.wcs = 0; S.spin = 0; S.shake = 1; S.cvh = 6.4 + Math.min(S.v, 22) * 0.05; S.cT = 2 * S.cvh / 22; S.cft = 0; S.ch = 0; S.cbn = 0; S.cax = Math.random() < 0.6 ? 0 : 1; S.cdir = Math.random() < 0.5 ? 1 : -1; { const z = zoneAt(Math.round(S.s)); if (!(z && z.t === 'open')) popText('CATRAPUM!'); } thump(1, true); crunch(1); S.wipes++; S.lostC = Math.min(G.coins, Math.max(5, Math.ceil(G.coins * 0.2))); G.coins -= S.lostC; if (S.lostC && window.__coinScatter) window.__coinScatter(S.lostC); if (S.lostC) setTimeout(() => popText('−' + S.lostC + ' coins', '#ff6a5a'), 500);
  splinters(40, 1.6);
  if (window.__launchAll) window.__launchAll(1);
  // v44: no WIPEOUT toast (sticker says it)
}

{ /* v60: a knock shows as a short warm flash with sparks and a puff of dust, photo effects like the rest of the picture (the comic star and cloud stickers are deleted) */
  const fc = document.createElement('canvas'); fc.width = fc.height = 128; { const g = fc.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,244,214,1)'); gr.addColorStop(0.16, 'rgba(255,214,140,.75)'); gr.addColorStop(0.45, 'rgba(255,150,60,.2)'); gr.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  const fT = new THREE.CanvasTexture(fc); fT.encoding = THREE.sRGBEncoding; const pool = [];
  for (let i = 0; i < 4; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: fT, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending })); m.visible = false; m.renderOrder = 20; scene.add(m); pool.push({ m, t: 9 }); }
  let ni = 0; window.__star = (x, y, z, sz) => { const f = pool[ni++ % 4]; f.t = 0; f.sz = sz || 1.4; f.m.position.set(x, y, z); f.m.visible = true; const fx = window.__pfx; if (fx) { const q = at(S.s, {}), kv = S.v * 0.7; fx.sparks(x, y - 0.3, z, 2, f.sz / 1.4, q.tx * kv, q.tz * kv); fx.puff(x, y - 0.7, z, 3, 0.55 * f.sz / 1.4); } };
  window.__starAt = (sz) => { const p = at(S.s, {}); window.__star(p.x + p.tz * S.x, p.y + 1.1, p.z - p.tx * S.x, sz); };
  window.__starFx = (dt) => { for (const f of pool) { if (f.t > 0.2) { if (f.m.visible) f.m.visible = false; continue; } f.t += dt; const k = Math.min(1, f.t / 0.2); f.m.scale.setScalar(f.sz * (0.9 + 1.5 * (1 - Math.pow(1 - k, 3)))); f.m.material.opacity = 0.85 * Math.pow(1 - k, 1.6); } };
}
window.__bonk = (c, sp, nose) => { if (window.__starAt) window.__starAt(nose ? 1.8 : 1.4); S.bonkT = 0.35; const side = c.side; S.vx = -side * Math.max(2.4, sp * 0.9 + S.v * 0.06); S.v *= nose ? 1 : 0.9; S.recover = 0.8; S.shake = Math.max(S.shake, 0.55); S.bumpV += 3.2; S.sqT = 0; S.wob = side * (nose ? 0.6 : 0.45); S.hopT = 0;
  damage(Math.min(14, 3 + sp * 1.6) * S.diff); comicSfx('bonk'); comicSfx('boing', nose ? 210 : 260); thump(0.35, true); setTimeout(() => blip(880, 0.06, 0.05, 'triangle'), 40); popText(nose ? 'PUM!' : 'BONK!', '#9fd8ff'); G.combo = 0; c.rk = 1; if (window.__pfx) __pfx.hit(0.7, side); if (navigator.vibrate) navigator.vibrate(15); };
const flyers = []; window.__flyers = flyers; window.__cars = cars; window.__carGroups = carGroups;
window.__knock = (c, v) => { if (c.dead || !c.g) return; c.dead = 1; const side = c.side; flyers.push({ o: c.g, s: c.s, x: (W - 0.4) * side, h: 0, vs: v * 0.95 + 2, vx: -side * (1 + Math.random() * 2), vh: 8 + v * 0.25 + Math.random() * 2, w: [(Math.random() - 0.5) * 16, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 16], bn: 0, y0: c.g.rotation.y });
  S.v *= 0.93; S.shake = Math.max(S.shake, 0.3); addScore(40); popText('CLANG!', '#ffe14a'); blip(620, 0.12, 0.12, 'square'); setTimeout(() => blip(480, 0.18, 0.08, 'square'), 90); comicSfx('bonk'); };
function updateFlyers(dt) { for (const f of flyers) { if (f.done) continue; f.vh -= 22 * dt; f.h += f.vh * dt; f.s += f.vs * dt; f.x += f.vx * dt; const lim = W - 0.3; if (Math.abs(f.x) > lim) { f.x = Math.sign(f.x) * lim; f.vx = -f.vx * 0.6; }
    const o = f.o; o.rotation.x += f.w[0] * dt; o.rotation.y += f.w[1] * dt; o.rotation.z += f.w[2] * dt;
    if (f.h < 0) { f.h = 0; if (f.vh < -2.5 && f.bn < 3) { f.vh = -f.vh * 0.45; f.vs *= 0.6; f.bn++; f.w = f.w.map((a) => a * 0.6); blip(380 - f.bn * 60, 0.08, 0.06, 'square'); if (window.__pfx) { const q = at(f.s, tmp2); __pfx.puff(q.x + q.tz * f.x, q.y, q.z - q.tx * f.x, 3, 0.5); } } else { f.vh = 0; f.vs *= Math.exp(-4 * dt); f.w = f.w.map((a) => a * Math.exp(-5 * dt)); if (f.vs < 0.2) { f.done = 1; o.rotation.x = Math.PI / 2; o.rotation.z = 0; } } }
    const q = at(Math.min(f.s, N - 3), tmp2); o.position.set(q.x + q.tz * f.x, q.y + f.h + (f.done || f.h === 0 ? 0.3 : 0), q.z - q.tx * f.x); }
  for (const c of cars) if (c.rk > 0 && c.g) { c.rk = Math.max(0, c.rk - dt * 1.6); if (c.rz0 === undefined) c.rz0 = c.g.rotation.z; c.g.rotation.z = c.rz0 + Math.sin(c.rk * 26) * 0.11 * c.rk; if (c.py0 === undefined) c.py0 = c.g.position.y; c.g.position.y = c.py0 + Math.abs(Math.sin(c.rk * 13)) * 0.12 * c.rk; } }
function hit(speed, side) {
  if (window.__gHit) window.__gHit();
  if (speed <= 1.2 || (S.wallSd === side && S.time - (S.wallT === undefined ? -9 : S.wallT) < 0.9)) { S.vx = 0; return; } /* leaning on a wall is a slide, not a crash; and one hit per wall, not a second one on the rebound */ S.wallSd = side; S.wallT = S.time;
  const loss = Math.min(0.35, (speed - 1.2) * 0.07);
  S.v *= 1 - loss; S.recover = speed > 2 ? 1.6 : 0.5; S.vx = -side * speed * 0.25;
  if (speed > 2 && window.__stumble && S.state === 'run') window.__stumble();
  if (speed > 1.2) { damage(Math.min(13, speed * speed * 0.55) * (S.ctlT > 0 ? 0.4 : 1) * S.diff); /* v60: with direct steering a full-lock wall hit is common, so it costs about half what it did */ splinters(Math.min(24, 4 + speed * 4), 0.6 + speed * 0.2); crunch(Math.min(1, speed * 0.25)); S.hits++; S.shake = Math.min(1, 0.4 + speed * 0.12); S.bumpV += 1.2; thump(Math.min(0.9, 0.3 + speed * 0.15), true); toast(speed > 3 ? 'Hard hit!' : 'Scrape'); }
}


// ---------- gameplay juice: coins, boost pads, near misses, combo score ----------
const G = { score: 0, combo: 0, comboT: 0, boost: 0, coins: 0, best: 0, lastS: 0 };
try { G.best = +localStorage.getItem('mtBest') || 0; } catch (_) {}
const coinList = [], padList = [];
{
  const gm = new THREE.CylinderGeometry(0.27, 0.27, 0.05, 20); gm.rotateX(Math.PI / 2); const coinT = new THREE.TextureLoader().load('textures/coin0.webp'); coinT.encoding = THREE.sRGBEncoding; const coinF = new THREE.MeshBasicMaterial({ map: coinT, color: 0xfff0c8 });
  let k = 0, pat = 0;
  for (let q = 70; q < LEN - 30; q += 36) {
    const n = 6, kind = pat++ % 4, c0 = cars.find((c) => Math.abs(c.s - q) < 12);
    for (let i = 0; i < n; i++) {
      const sc = q + i * 3; let x = kind === 0 ? 0 : kind === 1 ? Math.sin(i * 0.9) * 1.4 : kind === 2 ? -1.3 + i * 0.52 : 1.3 - i * 0.52;
      if (kind === 3 && i % 2) x *= 0.5;
      const cc = cars.find((c) => Math.abs(c.s - sc) < c.half + 2); if (cc) x = -cc.side * 1.0;
      coinList.push({ s: sc, x: clamp(x, -1.7, 1.7), taken: false, ph: Math.random() * 6 }); k++;
    }
  }
  const flyC = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(gm, [new THREE.MeshLambertMaterial({ color: 0xffc23a, emissive: 0x7a4a00 }), coinF, coinF]); m.visible = false; scene.add(m); flyC.push({ m, t: 9 }); }
  window.__coinScatter = (n) => { const p = at(S.s, {}), bx = p.x + p.tz * S.x, bz = p.z - p.tx * S.x; for (let i = 0; i < Math.min(n, 24); i++) { const f = flyC[i], a = Math.random() * 6.283, sp = 1.5 + Math.random() * 3.5; f.m.position.set(bx, p.y + 0.9, bz); f.vx = Math.cos(a) * sp + p.tx * S.v * 0.45; f.vz = Math.sin(a) * sp + p.tz * S.v * 0.45; f.vy = 5 + Math.random() * 5; f.t = 0; f.gy = p.y; f.sl = p.slope || 0; f.m.visible = true; setTimeout(() => blip(1700 - i * 50, 0.1, 0.08, 'square'), i * 40); } };
  window.__coinFx = (dt) => { for (const f of flyC) { if (f.t > 3.4) { if (f.m.visible) f.m.visible = false; continue; } f.t += dt; f.vy -= 19 * dt; const q = f.m.position; q.x += f.vx * dt; q.y += f.vy * dt; q.z += f.vz * dt; if (q.y < f.gy + 0.27) { q.y = f.gy + 0.27; if (f.vy < -2.5) blip(2100, 0.05, 0.03, 'triangle'); f.vy = Math.abs(f.vy) * 0.58; f.vx *= 0.82; f.vz *= 0.82; } f.m.rotation.y += dt * 13; { const cd = q.distanceTo(camera.position), k = cd < 3.6 ? 0 : cd < 7 ? (cd - 3.6) / 3.4 : 1; f.m.scale.setScalar(k * (f.k0 || (f.k0 = f.m.scale.x || 1))); } f.m.visible = f.t < 2.2 || Math.floor(f.t * 14) % 2 === 0; } };
  var coinMesh = new THREE.InstancedMesh(gm, [new THREE.MeshLambertMaterial({ color: 0xffc23a, emissive: 0x7a4a00 }), coinF, coinF], coinList.length + 96); coinMesh.frustumCulled = false; scene.add(coinMesh); { const z = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < coinList.length + 96; i++) coinMesh.setMatrixAt(i, z); } window.__airCoins = (s0, x, big) => { const jv = (big ? 7.9 : 5.7) + 1.0, v = 25; for (let t = 0.22; t < 2 * jv / 9.6 - 0.12; t += 0.17) { const h = jv * t - 4.8 * t * t; if (h > 0.25 && coinList.length < coinMesh.count) coinList.push({ s: s0 + v * t, x, taken: false, ph: t * 3, h }); } };
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 128; const g = cv.getContext('2d');
  g.fillStyle = 'rgba(255,140,30,.0)'; g.fillRect(0, 0, 64, 128);
  for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(255,${170 + i * 25},60,${0.95 - i * 0.2})`; g.beginPath(); g.moveTo(32, 12 + i * 38); g.lineTo(60, 44 + i * 38); g.lineTo(46, 44 + i * 38); g.lineTo(32, 28 + i * 38); g.lineTo(18, 44 + i * 38); g.lineTo(4, 44 + i * 38); g.closePath(); g.fill(); }
  const pm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: THREE.DoubleSide }); /* v60: the speed arrows light up one after another, running the way you are going */ pm.customProgramCacheKey = () => 'pad'; pm.onBeforeCompile = (sh) => { sh.uniforms.gT = GT; sh.fragmentShader = 'uniform float gT;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  { float w = fract(gT * 1.35 - vUv.y), k = pow(1.0 - w, 3.0); diffuseColor.rgb *= 0.72 + 0.95 * k; diffuseColor.a *= 0.62 + 0.38 * k; }'); };
  for (let q = 120; q < LEN - 60; q += 150) {
    const p = at(q, {}), x = [-1.1, 0, 1.1][((q / 150) | 0) % 3]; if (cars.find((c) => Math.abs(c.s - q) < c.half + 4)) continue;
    const m = decal(new THREE.PlaneGeometry(1.7, 4), pm, q, x);
    scene.add(m); padList.push({ s: q, x, used: false, m });
  }
}

function decal(geo, material, sq, lat, yaw) { /* v60: anything painted on or set into the road is laid over the road's own curve, piece by piece. It was a stiff flat card, so on every bend and change of slope half of it sank under the cobbles (half manholes, broken arrows) */
  const w = geo.parameters.width, h = geo.parameters.height, nv = Math.max(2, Math.ceil(h / 0.4)), nu = Math.max(1, Math.ceil(w / 0.6)), P = [], U = [], I = [], q = {}, o = at(sq, {}), ox = o.x + o.tz * lat, oz = o.z - o.tx * lat, ca = Math.cos(yaw || 0), sa = Math.sin(yaw || 0);
  for (let b = 0; b <= nv; b++) for (let a = 0; a <= nu; a++) { const x = (a / nu - 0.5) * w, y = (b / nv - 0.5) * h, lx = x * ca - y * sa, ly = x * sa + y * ca; at(clamp(sq + ly, 0, N - 2), q); const l = lat + lx; P.push(q.x + q.tz * l - ox, q.y + 0.03 - o.y, q.z - q.tx * l - oz); U.push(a / nu, b / nv); }
  for (let b = 0; b < nv; b++) for (let a = 0; a < nu; a++) { const k = b * (nu + 1) + a; I.push(k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, material); m.position.set(ox, o.y, oz); m.renderOrder = 2; return m;
}
{
  const ldr = new THREE.TextureLoader(), mk2 = (u) => new THREE.MeshBasicMaterial({ map: ldr.load(u), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, side: THREE.DoubleSide, color: 0xcfcfcf });
  const mh = mk2('textures/manhole.webp'), gr = mk2('textures/grate.webp');
  for (let q = 55; q < LEN - 20; q += 83) { if (cars.find((c) => Math.abs(c.s - q) < c.half + 3)) continue; scene.add(decal(new THREE.PlaneGeometry(1.0, 1.0), mh, q, ((q * 7) % 3) - 1.2, q)); }
  for (let q = 95; q < LEN - 20; q += 61) { const sd = (q / 61) % 2 ? 1 : -1; scene.add(decal(new THREE.PlaneGeometry(1.1, 0.75), gr, q, sd * (W - 0.8), 0)); }
}
const gs = document.createElement('div'); gs.style.cssText = 'position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translateX(-50%);z-index:6;text-align:center;color:#fff;font:800 28px Nunito,system-ui;text-shadow:0 2px 8px #000a;pointer-events:none;transition:transform .12s';
gs.id = 'gs'; gs.innerHTML = '<div id="gsv">0</div><div id="gsm" style="font-size:14px;color:#ffd35a"></div>'; document.body.appendChild(gs);
const gsv = gs.querySelector('#gsv'), gsm = gs.querySelector('#gsm');
const gstyle = document.createElement('style'); gstyle.textContent = ''; gstyle.textContent += '@keyframes gstk{0%{transform:scale(.2) rotate(-18deg);opacity:0}22%{transform:scale(1.18) rotate(var(--r));opacity:1}34%{transform:scale(1) rotate(var(--r))}78%{transform:scale(1) rotate(var(--r));opacity:1}100%{transform:scale(1.25) translateY(-30px) rotate(var(--r));opacity:0}}'; document.head.appendChild(gstyle);
const STK = { 'VAI!': 'vai', 'BOOST!': 'forca', 'OVER THE EDGE!': 'aijesus', 'CATRAPUM!': 'catrapum', 'UPA!': 'upa', 'BOA!': 'boa', 'PERFEITO!': 'perfeito' }; Object.values(STK).forEach((k) => { new Image().src = 'textures/st_' + k + '.webp'; });
function popText(t, col, o) { o = o || {}; const now = performance.now(), sk = { 'VAI!': 'vai', 'OVER THE EDGE!': 'aijesus', 'CATRAPUM!': 'catrapum', 'PERFEITO!': 'perfeito', 'PUM!': 'pum', 'BONK!': 'bonk', 'CLANG!': 'clang', 'ZÁS!': 'zas', 'OUCH!': 'ouch', 'OLÉ!': 'ole', 'QUASE!': 'quase', 'BRAVO!': 'bravo', 'SPLASH!': 'splash', 'BOING!': 'boing' }[t]; if (sk) { if (now - (popText.sT || 0) < 650) return; popText.sT = now; const d = document.createElement('img'); d.src = 'textures/st_' + sk + '.webp'; const big = sk !== 'perfeito'; d.style.cssText = `position:fixed;left:50%;top:calc(${big ? 22 : 21}% + env(safe-area-inset-top));width:${big ? 190 : 140}px;margin-left:${big ? -95 : -70}px;z-index:6;pointer-events:none;filter:drop-shadow(0 6px 10px rgba(0,0,0,.45));animation:gstk ${big ? 1.1 : 0.9}s cubic-bezier(.2,1.5,.4,1) forwards;--r:${(Math.random() * 12 - 6).toFixed(1)}deg`; document.body.appendChild(d); setTimeout(() => d.remove(), big ? 1150 : 950); return; }
  const minor = t === 'BOOST!' || t === 'UPA!' || t === 'BOA!'; if (minor) { if (now - (popText.last || 0) < 900) return; popText.last = now; }
  if (popText.hold && now < popText.hold && !o.big) return;
  if (popText.cur && popText.cur.isConnected) { const p = popText.cur; p.style.transition = 'opacity .12s,transform .12s'; p.style.opacity = 0; p.style.transform = 'translate(-50%,-14px) scale(.9)'; setTimeout(() => p.remove(), 130); }
  const d = document.createElement('div'); d.textContent = minor ? t.replace('!', '') : t;
  if (o.big) { const dur = o.dur || 2600; popText.hold = now + dur - 300; d.style.cssText = `position:fixed;left:50%;top:calc(21% + env(safe-area-inset-top));transform:translateX(-50%);z-index:7;font:900 22px Playfair,Georgia,serif;letter-spacing:.06em;color:#fff4dc;background:none;border:22px solid transparent;border-image:url(ui/pk_navy_n.webp) 80 fill / 22px stretch;padding:0 10px;filter:drop-shadow(0 8px 14px rgba(0,0,0,.45));text-shadow:0 2px 0 #0d1524;pointer-events:none;white-space:nowrap;animation:gbig ${dur / 1000}s cubic-bezier(.2,1.4,.4,1) forwards`; document.body.appendChild(d); popText.cur = d; setTimeout(() => d.remove(), dur + 50); return; }
  /* score words: a small caption with the amount large in the same engraved gold as the countdown. Coral for knocks. Styles in ui/hud.css */
  d.className = 'pop' + (minor ? ' minor' : '') + (/^#ff[67]/i.test(col || '') ? ' bad' : '');
  { const p = t.match(/^(.*\S)\s+([+x×]\s?\d+)$/); if (p) { d.innerHTML = '<i></i><b></b>'; d.firstChild.textContent = p[1]; d.lastChild.textContent = p[2]; } else if (!minor) { d.innerHTML = '<b class="w"></b>'; d.firstChild.textContent = t; } }
  document.body.appendChild(d); popText.cur = d; setTimeout(() => d.remove(), minor ? 720 : 1050); }
function blip(f, d, v, type) { if (!AC || window.__sfxOff) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.5, t + d * 0.7); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02); }
const mult = () => Math.min(8, 1 + Math.floor(G.combo / 5));
function addScore(n) { G.score += n * mult(); gsv.textContent = G.score; gs.style.transform = 'translateX(-50%) scale(1.15)'; setTimeout(() => { gs.style.transform = 'translateX(-50%)'; }, 110); gsm.textContent = G.combo > 2 ? 'x' + mult() + ' · combo ' + G.combo : ''; }
window.__gReset = () => { G.score = 0; G.combo = 0; G.boost = 0; G.coins = 0; gsv.textContent = '0'; gsm.textContent = ''; coinList.forEach((c) => { c.taken = false; c.dx = 0; }); padList.forEach((p) => { p.used = p.s > CA - 8 && p.s < CA + 34; p.m.visible = !p.used; }); G.lastS = 0; };
window.__gResume = () => { G.combo = 0; G.boost = 0; coinList.forEach((c) => { if (c.s > S.s) c.taken = false; }); padList.forEach((p) => { if (p.s > S.s) p.used = false; }); G.lastS = S.s; };
window.__gHit = () => { if (G.combo > 3) popText('COMBO LOST', '#ff7a6a'); G.combo = 0; gsm.textContent = ''; };
window.__gFinish = () => { if (G.score > G.best) { G.best = G.score; try { localStorage.setItem('mtBest', G.best); } catch (_) {} } };
const cdummy = new THREE.Object3D(), gcn = document.createElement('div'); gcn.id = 'gcn'; gcn.style.cssText = 'transition:transform .1s'; gs.appendChild(gcn);
const rampList = [];
// v58: measure a model's real footprint along and across the road, so the solid shape is the shape you see
function footprint(o, s0) { o.updateMatrixWorld(true); const p = at(s0, {}), r = [1e9, -1e9, 1e9, -1e9], v = new THREE.Vector3(); o.traverse((m) => { if (!m.isMesh || !m.geometry || !m.geometry.attributes.position) return; const ps = m.geometry.attributes.position, st = Math.max(1, (ps.count / 600) | 0); for (let i = 0; i < ps.count; i += st) { v.fromBufferAttribute(ps, i).applyMatrix4(m.matrixWorld); const dx = v.x - p.x, dz = v.z - p.z, ds = dx * p.tx + dz * p.tz, lx = dx * p.tz - dz * p.tx; if (ds < r[0]) r[0] = ds; if (ds > r[1]) r[1] = ds; if (lx < r[2]) r[2] = lx; if (lx > r[3]) r[3] = lx; } }); return r; }
function rampFit(r, g) { const f = footprint(g, r.s); r.cx = (f[2] + f[3]) / 2; r.hw = (f[3] - f[2]) / 2; r.len = Math.max(1, f[1]); r.w = r.hw + 0.4; r.x = r.cx; return r; } window.__ramps = rampList;
function gameplay(dt) {
  G.comboT -= dt; if (G.comboT <= 0 && G.combo > 0) { G.combo = 0; gsm.textContent = ''; }
  if (G.boost > 0) { G.boost -= dt; if (S.v < 29) S.v += 12 * dt; S.shake = Math.max(S.shake, 0.15); }
  // coins
  for (let i = 0; i < coinList.length; i++) {
    const c = coinList[i]; const near = Math.abs(c.s - S.s) < 90;
    if (c.taken && c.tk < 0.3 && !FEEL.coin) { c.tk += dt; const p = at(S.s, tmp2); cdummy.position.set(p.x + p.tz * S.x, p.y + 1.0 + c.tk * 7, p.z - p.tx * S.x); cdummy.rotation.set(0, S.time * 30, 0); const cd0 = cdummy.position.distanceTo(camera.position), k = Math.max(0, 1 - c.tk / 0.3) * 1.15 * (cd0 < 1.5 ? 0 : cd0 < 3.5 ? (cd0 - 1.5) / 2 : 1); cdummy.scale.set(k, k, k); cdummy.updateMatrix(); coinMesh.setMatrixAt(i, cdummy.matrix); c.vis = true; continue; }
    if (c.taken || !near || c.s > CB - 1) { if (c.vis) { cdummy.scale.set(0, 0, 0); cdummy.updateMatrix(); coinMesh.setMatrixAt(i, cdummy.matrix); c.vis = false; } continue; }
    if (S.state === 'run' && Math.abs(c.s - S.s) < 5.5 && Math.abs(c.x + (c.dx || 0) - S.x) < 1.6) c.dx = (c.dx || 0) + (S.x - c.x - (c.dx || 0)) * Math.min(1, dt * 8);
    const cx = c.x + (c.dx || 0), p = at(c.s, tmp2); cdummy.position.set(p.x + p.tz * cx, p.y + 0.75 + (c.h || 0) + Math.sin(S.time * 4 + c.ph) * 0.08, p.z - p.tx * cx); cdummy.rotation.set(0, Math.atan2(p.tx, p.tz) + S.time * 4 + c.ph, 0); { const cd = cdummy.position.distanceTo(camera.position), k = cd < 1.2 ? 0 : cd < 3.2 ? (cd - 1.2) / 2 : 1; cdummy.scale.set(k, k, k); } cdummy.updateMatrix(); coinMesh.setMatrixAt(i, cdummy.matrix); c.vis = true;
    if (S.state === 'run' && Math.abs(c.s - S.s) < 1.6 && Math.abs(cx - S.x) < (c.h ? 1.5 : 1.05) && (!c.h || Math.abs((S.jy || 0) - c.h) < 1.5)) { c.taken = true; c.tk = 0; G.coins++; G.combo++; G.comboT = 3.2; addScore(10); if (G.combo % 12 === 0) popText('OLÉ!'); const f0 = 700 + Math.min(G.combo, 14) * 55; blip(f0, 0.14, 0.12); setTimeout(() => blip(f0 * 1.5, 0.16, 0.1), 55); for (let k = 0; k < 3; k++) spark(cdummy.position.x, cdummy.position.y, cdummy.position.z, (Math.random() - 0.5) * 3, 2 + Math.random() * 2, (Math.random() - 0.5) * 3); if (FEEL.coin) FEEL.coin(cdummy.position.x, cdummy.position.y, cdummy.position.z); else { gcn.style.transform = 'scale(1.14)'; setTimeout(() => (gcn.style.transform = ''), 110); } if (G.combo % 5 === 0) popText('x' + mult() + ' COMBO!', '#7dffb0'); }
  }
  { const w = RACE.coins > G.coins ? RACE.coins : 0, k = G.coins + '/' + w; if (gcn.__n !== k) { gcn.__n = k; gcn.innerHTML = '<i></i>' + G.coins + (w ? '<s>/' + w + '</s>' : ''); } }
  coinMesh.instanceMatrix.needsUpdate = true;
  // jump ramps
  if (S.state === 'run') { for (const r of rampList) if (!r.off && !(S.jy > 0) && G.lastS < r.s && S.s >= r.s && Math.abs(r.x - S.x) >= r.w && Math.abs(r.x - S.x) < (r.hw || r.w) + 0.64) { const sd = S.x < r.x ? -1 : 1; S.vx = sd * clamp((W - 0.82 - Math.abs(S.x)) * 4, 0.6, 3.2 + S.v * 0.08); /* v60: a clipped ramp nudges you aside, it no longer throws you into the wall */ S.v *= 0.86; S.wob = sd * 0.9; S.bumpV += 3; S.sqT = 0; S.shake = Math.max(S.shake, 0.5); S.bonkT = 0.35; G.combo = 0; damage(2.5 * S.diff); comicSfx('bonk'); thump(0.4, true); popText('BONK!', '#9fd8ff'); if (window.__starAt) window.__starAt(1.3); if (window.__pfx) __pfx.hit(0.7, -sd); if (navigator.vibrate) navigator.vibrate(15); }
    for (const r of rampList) if (!r.off && !(S.jy > 0) && G.lastS < r.s && S.s >= r.s && Math.abs(r.x - S.x) < r.w) { const skew = Math.abs(S.vx || 0) > 4.3 || Math.abs(r.x - S.x) > (r.hw || r.w) + 0.1; S.jv = (r.big ? 7.9 : 5.7) + Math.min(S.v, 30) * 0.04; S.jy = 0.02; S.v = Math.min(29, Math.max(S.v, r.big ? 9 : 6) + (r.big ? 4 : 2)); if (skew) { S.wob = Math.sign(S.vx) * 0.8; S.skewJ = 1; } else S.skewJ = 0; S.airT = 0; S.airX = S.skewJ ? 1 : 0; S.jBig = r.big; blip(260, 0.55, 0.22, 'triangle'); setTimeout(() => blip(390, 0.5, 0.16, 'sine'), 90); setTimeout(() => blip(585, 0.5, 0.12, 'sine'), 190); thump(0.6, false); splinters(5, 0.5); S.shake = Math.max(S.shake, 0.3); if (navigator.vibrate) navigator.vibrate(12); }
    if (S.jy > 0) { S.airT += dt; S.airX += Math.abs(S.vx || 0) * dt; const hang = Math.abs(S.jv) < 1.6 ? 0.62 : 1; S.jv -= 9.6 * hang * dt; S.jy += S.jv * dt; if (S.jv < 0) for (const c of cars) { if (c.dead || c.pier || c.bin) continue; const rt = (c.hgt || 1.35) - 0.2; if (S.jy >= rt || S.jy - S.jv * dt < rt - 0.02 || Math.abs(S.s - c.s) > c.half + 1.1 || S.x * c.side <= W - c.w - 0.75) continue; /* came down on a parked car: hop off its roof towards the road (was: jumped sideways to the lane edge) */ S.jy = rt; S.jv = Math.max(3.6, -S.jv * 0.5); S.vx = -c.side * 3.2; S.ctlT = 0.2; S.v *= 0.94; c.rk = 1; S.shake = Math.max(S.shake, 0.45); S.airX = Math.max(S.airX, 1); comicSfx('boing', 240); thump(0.5, true); popText('BOING!', '#9fd8ff'); if (navigator.vibrate) navigator.vibrate(14); break; } if (S.jy <= 0) { const clean = S.airX < 0.9, pts = Math.round(S.airT * 10) * 10 + (clean ? 150 : 50); S.jy = 0; S.jv = 0; S.bumpV -= S.jBig ? 8 : 6; S.shake = Math.max(S.shake, S.jBig ? 0.9 : 0.65); S.landT = 0.38; thump(1, false); noiseBurst(280, 0.8, 0.32, 0.28); if (window.__pfx) __pfx.dust(clean ? 4 : 7, S.jBig ? 1.3 : 1); splinters(clean ? 6 : 12, 0.8); for (let k = 0; k < 10; k++) { const p0 = at(S.s, tmp2), a = Math.random() * 6.28; spark(p0.x + p0.tz * S.x + Math.cos(a) * 0.8, p0.y + 0.08, p0.z - p0.tx * S.x + Math.sin(a) * 0.8, Math.cos(a) * 3, 1 + Math.random() * 1.5, Math.sin(a) * 3); } addScore(pts); G.combo += 3; G.comboT = 3.6; S.v = Math.min(29, S.v + (clean ? 3.5 : 1)); if (clean) { G.boost = Math.max(G.boost, 0.5); S.cleanJ = (S.cleanJ || 0) + 1; } popText(clean && S.jBig ? 'PERFEITO!' : clean ? 'Clean landing  +' + pts : 'Landed  +' + pts, clean ? '#7dffb0' : '#ffd35a'); blip(clean ? 880 : 620, 0.2, 0.2, 'triangle'); if (clean) setTimeout(() => blip(1320, 0.22, 0.14, 'sine'), 70); if (navigator.vibrate) navigator.vibrate(clean ? 18 : 30); } } if (S.landT > 0) S.landT -= dt; }
  else if (S.jy > 0 && S.state !== 'crash') { S.jy = 0; S.jv = 0; }
  // boost pads
  for (const pd of padList) if (!pd.used && S.state === 'run' && Math.abs(pd.s - S.s) < 1.8 && Math.abs(pd.x - S.x) < 1.05) { pd.used = true; G.boost = 1.4; S.v = Math.min(29, S.v + 5); S.bumpV += 1.5; addScore(25); popText('BOOST!', '#ffb13a'); blip(220, 0.5, 0.18, 'sawtooth'); }
  // near misses on parked cars
  G.lastS = S.s;
}

// ---------- camera ----------
const pv = new THREE.Vector3();

// ---------- third-person sled with riders and pushers (stylised) ----------
const sled = new THREE.Group(); sled.scale.setScalar(1.1); scene.add(sled); window.__sled = sled;
const mat = (c) => new THREE.MeshLambertMaterial({ color: c });

function mk(g, m, x, y, z, p) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); (p || sled).add(o); return o; }
// toboggan (from reference photos): tall wicker seat at the back, low footwell in front, on two long wooden runners
const tLd = (u, rx, ry) => { const t = new THREE.TextureLoader().load('textures/' + u); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rx) t.repeat.set(rx, ry); t.anisotropy = maxAniso; return t; };
const tLM = (o) => new THREE.MeshLambertMaterial(Object.assign({ side: THREE.DoubleSide }, o));
const tWick = tLM({ map: tLd('wicker.jpg', 1.2, 0.6), color: 0xc4b096 }), tWood = tLM({ map: tLd('runnerwood.jpg'), color: 0xb4aca4 }), tFlor = tLM({ map: tLd('floral.jpg', 1, 0.5), color: 0xc8c8c8 }), tStraw = tLM({ map: tLd('straw.jpg'), color: 0xc8c0b0 }), tBand = tLM({ color: 0x1c1c1e });
const tLinen = tLd('linen.jpg'), tCar = tLM({ map: tLd('carreiro.jpg'), color: 0xa6a6a6 });
function buildToboggan(par) {
  const B = (w, h, d, m, x, y, z, rx) => { const o = mk(new THREE.BoxGeometry(w, h, d), m, x, y, z, par); if (rx) o.rotation.x = rx; o.castShadow = true; return o; };
  for (const sd of [-1, 1]) { B(0.1, 0.11, 2.5, tWood, sd * 0.52, 0.06, 0.1); B(0.1, 0.1, 0.34, tWood, sd * 0.52, 0.13, 1.47, -0.5); B(0.05, 0.34, 0.05, tWood, sd * 0.52, 0.28, -0.62); B(0.06, 0.04, 1.02, tWood, sd * 0.56, 0.52, 0.47); B(0.06, 0.46, 0.8, tWick, sd * 0.57, 0.83, -0.3); B(0.08, 0.05, 0.84, tWood, sd * 0.57, 1.08, -0.3); B(0.05, 0.3, 1.0, tWick, sd * 0.56, 0.36, 0.47); }
  B(1.14, 0.06, 0.09, tWood, 0, 0.14, 0.95); B(1.14, 0.06, 0.09, tWood, 0, 0.14, -0.85);
  B(1.1, 0.05, 1.0, tWick, 0, 0.2, 0.47); B(1.14, 0.3, 0.05, tWick, 0, 0.36, 0.97); B(1.18, 0.04, 0.07, tWood, 0, 0.52, 0.97);
  B(1.14, 0.52, 0.78, tWick, 0, 0.44, -0.3); B(1.04, 0.1, 0.62, tFlor, 0, 0.75, -0.26);
  B(1.16, 0.86, 0.07, tWick, 0, 0.98, -0.72, -0.16); B(1.2, 0.05, 0.1, tWood, 0, 1.41, -0.79, -0.16); B(1.0, 0.5, 0.06, tFlor, 0, 1.0, -0.66, -0.16);
}
buildToboggan(sled);
// people: jointed bodies (hips, knees, shoulders, elbows). Carreiros wear the photographed white outfit, projected front and back.
function projUV(geo, ox, oy) { const Pp = geo.attributes.position, Nn = geo.attributes.normal, U = geo.attributes.uv; for (let i = 0; i < Pp.count; i++) { let uh = clamp((Pp.getX(i) + ox + 0.305) / 0.61, 0.03, 0.97); const back = Nn.getZ(i) < 0; if (back) uh = 1 - uh; U.setXY(i, (back ? 0.5 : 0) + uh * 0.5, clamp((Pp.getY(i) + oy) / 1.8, 0.01, 0.99)); } return geo; }
function person(o) {
  const g = new THREE.Group(), legs = [], arms = [], knees = [], elbows = [], car = o.car;
  const topM = car ? tCar : tLM({ map: tLinen, color: o.shirt }), botM = car ? tCar : tLM({ map: tLinen, color: o.trou }), sk = tLM({ color: o.skin || 0xb07c5c }), hairM = tLM({ color: o.hair || 0x2a211c });
  const Gp = (geo, ox, oy) => (car ? projUV(geo, ox, oy) : geo);
  const C = (rt, rb, h, sz) => { const c = new THREE.CylinderGeometry(rt, rb, h, 12, 1); if (sz) c.scale(1, 1, sz); return c; };
  const add = (geo, m, x, y, z, par) => { const q = mk(geo, m, x, y, z, par || g); q.castShadow = true; return q; };
  add(Gp(C(0.205, 0.17, 0.56, 0.62), 0, 1.2), topM, 0, 1.2, 0);
  add(Gp(new THREE.SphereGeometry(0.205, 12, 8).scale(1, 0.32, 0.62), 0, 1.47), topM, 0, 1.47, 0);
  add(Gp(C(0.17, 0.176, 0.2, 0.68), 0, 0.9), botM, 0, 0.9, 0);
  add(C(0.05, 0.056, 0.1), sk, 0, 1.54, 0);
  add(new THREE.SphereGeometry(0.112, 16, 12), tLM({ map: tLd(o.head), color: 0xd0d0d0 }), 0, 1.65, 0).scale.set(0.92, 1.12, 1);
  add(new THREE.SphereGeometry(0.121, 14, 10, Math.PI, Math.PI, 0, Math.PI * 0.64), hairM, 0, 1.655, -0.004).scale.set(0.95, 1.12, 1);
  add(new THREE.SphereGeometry(0.119, 14, 6, 0, Math.PI * 2, 0, Math.PI * 0.3), hairM, 0, 1.655, -0.006).scale.set(0.95, 1.12, 1);
  if (o.long) add(C(0.125, 0.15, 0.3, 0.5), hairM, 0, 1.52, -0.075);
  if (o.hat === 'boater') { add(C(0.2, 0.2, 0.02), tStraw, 0, 1.745, 0); add(C(0.108, 0.113, 0.1), tStraw, 0, 1.8, 0); add(C(0.115, 0.117, 0.045), tBand, 0, 1.775, 0); }
  if (o.hat === 'sun') { add(C(0.25, 0.27, 0.02), tStraw, 0, 1.745, 0).rotation.x = -0.08; add(new THREE.SphereGeometry(0.118, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), tStraw, 0, 1.745, 0); }
  for (const sd of [-1, 1]) {
    const lg = new THREE.Group(); lg.position.set(sd * 0.092, 0.92, 0); g.add(lg);
    add(Gp(C(0.088, 0.07, 0.46), sd * 0.092, 0.69), botM, 0, -0.23, 0, lg);
    const kn = new THREE.Group(); kn.position.y = -0.46; lg.add(kn);
    add(Gp(C(0.068, 0.056, 0.4), sd * 0.092, 0.26), o.bare ? sk : botM, 0, -0.2, 0, kn);
    add(new THREE.BoxGeometry(0.1, 0.09, 0.26), tLM({ color: o.shoe || 0xd8d0bc }), 0, -0.42, 0.05, kn);
    legs.push(lg); knees.push(kn);
    const ar = new THREE.Group(); ar.position.set(sd * 0.25, 1.43, 0); g.add(ar);
    add(Gp(C(0.056, 0.048, 0.3), sd * 0.25, 1.28), topM, 0, -0.15, 0, ar);
    const el = new THREE.Group(); el.position.y = -0.3; ar.add(el);
    add(Gp(C(0.046, 0.04, 0.27), sd * 0.25, 0.995), o.short ? sk : topM, 0, -0.135, 0, el);
    add(new THREE.SphereGeometry(0.047, 8, 6), sk, 0, -0.3, 0, el);
    arms.push(ar); elbows.push(el);
  }
  sled.add(g); return { g, legs, arms, knees, elbows, topM };
}
const pushers = [person({ car: 1, head: 'head1.jpg', skin: 0xa7735a, hat: 'boater' }), person({ car: 1, head: 'head2.jpg', skin: 0x9e6d55, hair: 0x55504c, hat: 'boater' })];
const man = person({ shirt: 0x8fa6c4, trou: 0xa89878, head: 'head1.jpg', skin: 0xb88a6c, hair: 0x3a2a20, short: 1, shoe: 0x6a5a48 }), woman = person({ shirt: 0xd9846e, trou: 0xc9c2b2, head: 'head3.jpg', skin: 0xbf8970, hair: 0x6a4a30, long: 1, hat: 'sun', short: 1, shoe: 0x8a7860 });
// crowd, stacked toboggans and kiosk: photo cut-outs that turn to face the camera
const bbs = [];
const bbT = {}, finBB = [];
function bb(file, h, s, lat, flip) { const p = at(s, {}), m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xcacaca }));
  const set = (t) => m.scale.set((flip ? -1 : 1) * h * t.image.width / t.image.height, h, 1), c = bbT[file] || (bbT[file] = { q: [] }); if (!c.t) c.t = new THREE.TextureLoader().load('textures/' + file, (t) => { c.ok = 1; c.q.forEach((f) => f(t)); }); m.material.map = c.t; c.ok ? set(c.t) : c.q.push(set);
  m.position.set(p.x + p.tz * lat, p.y - (Math.abs(lat) > W ? 0.15 : 0), p.z - p.tx * lat); m.userData.f = file; m.userData.s = s; m.userData.lat = lat; scene.add(m); bbs.push(m); return m; }
const RDP = []; for (let q = 0; q < LEN + 40; q += 6) { const p = at(q, {}); RDP.push([p.x, p.z]); } const nearRd = (x, z, r) => RDP.some(([a, b]) => (a - x) * (a - x) + (b - z) * (b - z) < r * r); window.__nearRd = nearRd;
for (const [x, y, z] of pyl) { if (nearRd(x, z, 34)) continue; const m = bb('pylon.webp', 46, 0, 0); m.position.set(x, y - 44, z); m.material.fog = false; }
[['stack.webp', 2.9, 5, 4.3], ['stack.webp', 2.9, 17, 4.9, 1], ['stack.webp', 2.7, 1.5, -4.2], ['kiosk.webp', 3.7, 23, 6.4], ['cart.webp', 2.7, 26, -4.4], ['bench.webp', 0.95, 19.5, -3.6],
 ['group.webp', 1.86, 8, -3.9], ['group.webp', 1.86, 14, 4.6, 1], ['tf0.webp', 1.8, 9.5, 3.5], ['tf1.webp', 1.72, 10.6, 3.9], ['tf2.webp', 1.78, 12.4, 3.4], ['tf3.webp', 1.7, 15.5, 3.5], ['tf4.webp', 1.8, 16.6, -3.5], ['tf5.webp', 1.68, 13.2, -3.4], ['tf6.webp', 1.8, 18.6, 3.7], ['tf7.webp', 1.7, 20.5, -3.4],
 ['tb0.webp', 1.8, 4.2, 1.5], ['tb1.webp', 1.72, 3.4, 0.4], ['tb3.webp', 1.7, 6, -2.0], ['tb5.webp', 1.68, 22, 3.4], ['tourists.webp', 1.8, 11.2, -3.5, 1], ['cp0.webp', 1.84, 6.4, 3.4], ['cp2.webp', 1.82, 21.5, -3.5], ['carreiro_b.webp', 1.82, 24, 3.5], ['cp1.webp', 1.82, 27.5, 3.3], ['cp5.webp', 1.82, 2.6, 3.2], ['cp4.webp', 1.8, 30, -3.3], ['lb1.webp', 1.62, 5.2, -3.3], ['lb5.webp', 1.62, 7.4, 2.4, 1], ['lb2.webp', 1.36, 4.8, 2.2], ['lf4.webp', 1.6, 17.8, 4.6], ['sf4.webp', 0.42, 12, 4.4], ['sf5.webp', 0.45, 24.5, -3.6],
 ['cp0.webp', 1.84, LEN + 6, 2.3], ['cp3.webp', 1.84, LEN + 6.5, -2.35, 1], ['lf1.webp', 1.62, LEN + 12.5, -2.3], ['lf6.webp', 1.74, LEN + 18, 2.3], ['lf2.webp', 1.36, LEN + 22, -2.25], ['cp1.webp', 1.82, LEN + 28, -2.3],
 ['tf2.webp', 1.78, LEN + 9, 2.25], ['tf3.webp', 1.7, LEN + 11, 2.3], ['tf0.webp', 1.8, LEN + 14, -2.25], ['tf5.webp', 1.68, LEN + 16, -2.3], ['group.webp', 1.86, LEN + 20, 2.1], ['tf6.webp', 1.8, LEN + 24, -2.2], ['tf1.webp', 1.72, LEN + 26, -2.3], ['stack.webp', 2.9, LEN + 30, 1.9], ['tf7.webp', 1.7, LEN + 33, 2.2], ['tf4.webp', 1.8, LEN + 36, -2.3]
].concat(GD ? [['group.webp', 1.86, LEN + 42, 2.2], ['tf0.webp', 1.8, LEN + 45, -2.25], ['tf3.webp', 1.7, LEN + 47, -2.3], ['cp1.webp', 1.82, LEN + 51, 2.3], ['tf2.webp', 1.78, LEN + 55, -2.3], ['tf5.webp', 1.68, LEN + 58, 2.3], ['cp4.webp', 1.8, LEN + 63, -2.3], ['tf6.webp', 1.8, LEN + 66, 2.3], ['tf1.webp', 1.72, LEN + 70, -2.3], ['tf7.webp', 1.7, LEN + 72, 2.3]] : []).forEach((a) => { if (GD && a[0] === 'stack.webp' && a[2] > LEN) return; const m = bb(...a); if (a[2] > LEN) finBB.push([m, a[2] - LEN, a[3]]); });
{ const hh = (n) => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); }, K = [['lf0.webp', 1.66], ['sf3.webp', 0.95], ['lf1.webp', 1.62], ['sf4.webp', 0.42], ['lf3.webp', 1.7], ['sf2.webp', 1.15], ['lf4.webp', 1.6], ['cp4.webp', 1.8], ['lf5.webp', 1.68], ['sf5.webp', 0.45], ['lf6.webp', 1.74], ['lf2.webp', 1.36], ['lf7.webp', 1.64], ['cp3.webp', 1.84]];
  if (DI === 1) K.splice(0, K.length, ['c_rt_barrow.webp', 1.15], ['lf0.webp', 1.66], ['c_pp_folk_woman.webp', 1.64], ['sf3.webp', 0.95], ['c_rt_barrels.webp', 1.45], ['lf3.webp', 1.7], ['c_rt_washing.webp', 2.3], ['lf5.webp', 1.68], ['c_an_dog.webp', 0.6], ['lf1.webp', 1.62]);
  else if (DI === 2) K.splice(0, K.length, ['lf1.webp', 1.62], ['c_rt_washing.webp', 2.3], ['c_pp_tourist_woman.webp', 1.68], ['c_rt_barrier.webp', 1.15], ['lf4.webp', 1.6], ['c_rt_piaggio.webp', 1.75], ['lf6.webp', 1.74], ['c_rt_flowerstall.webp', 2.2], ['lf2.webp', 1.36], ['c_pp_tourist_man.webp', 1.78]);
  else if (DI === 3) K.splice(0, K.length, ['c_rt_cafe.webp', 2.25], ['c_pp_tourist_man.webp', 1.78], ['lf7.webp', 1.64], ['c_rt_flowerstall.webp', 2.2], ['c_pp_tourist_woman.webp', 1.68], ['c_rt_barrier.webp', 1.15], ['lf5.webp', 1.68], ['c_rt_cafe.webp', 2.25], ['c_rt_piaggio.webp', 1.75], ['lf0.webp', 1.66]);
  else if (DI === 4) K.splice(0, K.length, ['lf5.webp', 1.68], ['c_pp_folk_woman.webp', 1.64], ['c_rt_flowerstall.webp', 2.2], ['c_rt_espada.webp', 1.05], ['lf3.webp', 1.7], ['lf0.webp', 1.66], ['c_rt_barrow.webp', 1.15], ['c_pp_tourist_woman.webp', 1.68], ['c_rt_cafe.webp', 2.25], ['c_pp_tourist_man.webp', 1.78]);
  else if (DI === 5) K.splice(0, K.length, ['c_rt_cafe.webp', 2.25], ['c_rt_espada.webp', 1.05], ['c_pp_tourist_man.webp', 1.78], ['c_rt_barrels.webp', 1.45], ['c_pp_folk_woman.webp', 1.64], ['c_rt_cafe.webp', 2.25], ['c_pp_tourist_woman.webp', 1.68], ['c_pp_carreiro.webp', 1.8], ['c_rt_flowerstall.webp', 2.2], ['lf6.webp', 1.74]);
  let k = 0; for (let q = 64; q < LEN - 30; q += (DI > 2 ? 22 : 30) + hh(q) * (DI > 2 ? 24 : 34)) { const side = hh(q + 3) < 0.5 ? 1 : -1, kk = K[k++ % K.length]; if (typeof cars !== 'undefined' && cars.find((c) => Math.abs(c.s - q) < c.half + 4)) continue; const st = (window.__std || []).find((r) => r[0] === side && q > r[1] - 0.6 && q < r[2] + 0.6); bb(kk[0], kk[1], !st ? q : q - st[1] < st[2] - q ? st[1] - 0.6 : st[2] + 0.6, side * 2.38, hh(q + 7) < 0.5); }
  const SH = [['p_agap.webp', 1.15], ['p_hyd.webp', 1.35], ['p_strel.webp', 1.3], ['p_orange.webp', 2.7], ['p_hyd.webp', 1.2], ['p_agap.webp', 1.0]];
  k = 0; for (let q = 3; q < 198; q += 3.2 + hh(q) * 3.5) { const side = k % 2 ? 1 : -1, sh = SH[k++ % SH.length], m = bb(sh[0], sh[1], q, side * (W + 0.75 + hh(q + 1) * 1.2), hh(q + 2) < 0.5); m.position.y += 0.25; } }
/* v60: build the grass tufts: one painted sheet of four kinds (tuft, seeding grass, daisies and yellow azedas, blue pride of Madeira), two crossed cards each, drawn in 60 m groups so only the ones near you are drawn */
const TSEG = [];
if (TUFTS.length) { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d'); let sd = 11; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647, mx = (a, b, t) => [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * t), mix = (a, b, t) => 'rgb(' + mx(a, b, t).map(Math.round).join(',') + ')';
  const blade = (x0, len, lean, w, col) => { const y0 = 258, x1 = x0 + lean * len, y1 = y0 - len, cx = x0 + lean * len * 0.2, cy = y0 - len * 0.62; g.fillStyle = col; g.beginPath(); g.moveTo(x0 - w, y0); g.quadraticCurveTo(cx - w * 0.7, cy, x1, y1); g.quadraticCurveTo(cx + w * 0.7, cy, x0 + w, y0); g.fill(); return [x1, y1]; };
  const DK = [92, 118, 44], MD = [138, 160, 62], LT = [192, 204, 104], DRY = [204, 190, 112];
  for (let v = 0; v < 4; v++) { const ox = v * 256 + 128; g.save(); g.beginPath(); g.rect(v * 256 + 3, 0, 250, 256); g.clip(); const n = v === 1 ? 70 : v === 3 ? 60 : 130, tips = [];
    for (let k = 0; k < n; k++) { const f = k / n, sp = v === 1 ? 20 : v === 3 ? 40 : 26, ml = v === 1 ? 0.3 : 0.62, e = r() * 2 - 1, x0 = ox + e * sp, lean = clamp(e * ml * 0.7 + (r() - 0.5) * ml * 0.9, -ml, ml), len = (v === 1 ? 150 + r() * 96 : v === 3 ? 70 + r() * 70 : 84 + r() * 150) * (0.7 + 0.3 * f) * (1 - 0.4 * Math.abs(lean) / ml), col = r() < 0.1 ? mix(MD, DRY, 0.3 + r() * 0.6) : mix(mx(DK, MD, Math.min(1, f * 1.25 + (r() - 0.5) * 0.3)), LT, f < 0.5 ? 0 : (f - 0.5) * 1.8 * r()); const tp = blade(x0, len, lean, v === 1 ? 1.5 + r() * 1.1 : 2.1 + r() * 2.2, col); if (f > 0.35) tips.push(tp); }
    if (v === 1) for (const [x, y] of tips) { if (r() < 0.25) continue; g.save(); g.translate(x, y + 7); g.rotate((r() - 0.5) * 0.9); for (let k = 0; k < 6; k++) { g.fillStyle = mix([226, 204, 138], [176, 150, 88], r()); g.beginPath(); g.ellipse((k % 2 ? 3 : -3), -k * 5.2 + 8, 3.4, 5.6, k % 2 ? 0.5 : -0.5, 0, 6.3); g.fill(); } g.restore(); }
    if (v === 2) for (let k = 0; k < 30; k++) { const x = ox + (r() - 0.5) * 196, y = 52 + r() * 126, ye = r() < 0.55; g.strokeStyle = mix(DK, MD, 0.6); g.lineWidth = 2.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 10, y + 46); g.stroke(); if (ye) { for (let p = 0; p < 5; p++) { const a = p * 1.257 + r(); g.fillStyle = mix([255, 222, 40], [246, 190, 20], r()); g.beginPath(); g.ellipse(x + Math.cos(a) * 5.4, y + Math.sin(a) * 4.8, 5.6, 4.2, a, 0, 6.3); g.fill(); } g.fillStyle = '#d99a10'; g.beginPath(); g.arc(x, y, 2.4, 0, 6.3); g.fill(); } else { for (let p = 0; p < 9; p++) { const a = p * 0.698; g.fillStyle = mix([255, 255, 250], [232, 232, 222], r()); g.beginPath(); g.ellipse(x + Math.cos(a) * 6.2, y + Math.sin(a) * 5.6, 4.6, 2.3, a, 0, 6.3); g.fill(); } g.fillStyle = '#f2c21a'; g.beginPath(); g.arc(x, y, 3.6, 0, 6.3); g.fill(); } }
    if (v === 3) for (let k = 0; k < 9; k++) { const x0 = ox + (r() - 0.5) * 150, lean = (x0 - ox) / 150 * 0.5 + (r() - 0.5) * 0.16, L = 150 + r() * 84, bx = x0 + lean * 60, by = 258 - 70; g.strokeStyle = mix(DK, MD, 0.5); g.lineWidth = 4; g.beginPath(); g.moveTo(x0, 258); g.lineTo(bx, by); g.stroke(); const fl = L - 62; for (let t = 0; t < 1; t += 0.018) { const wd = (1 - t) * 11 + 2.2, yy = by - t * fl, xx = bx + lean * t * fl; for (let d = 0; d < 3; d++) { g.fillStyle = mix(mx([104, 92, 206], [150, 136, 240], r()), [214, 198, 252], r() < 0.25 ? 0.7 : 0); g.beginPath(); g.arc(xx + (r() - 0.5) * 2 * wd, yy + (r() - 0.5) * 5, 2.3 + r() * 2.1, 0, 6.3); g.fill(); } } }
    g.restore(); }
  /* the sheet is uploaded as plain colour data with green under the clear parts, so small far-off tufts do not pick up a dark fringe */ const id = g.getImageData(0, 0, 1024, 256).data, px8 = new Uint8Array(1024 * 256 * 4); for (let y = 0; y < 256; y++) for (let x = 0; x < 1024; x++) { const a = (y * 1024 + x) * 4, b = ((255 - y) * 1024 + x) * 4, al = id[a + 3]; if (al < 8) { px8[b] = MD[0]; px8[b + 1] = MD[1]; px8[b + 2] = MD[2]; px8[b + 3] = 0; } else { px8[b] = id[a]; px8[b + 1] = id[a + 1]; px8[b + 2] = id[a + 2]; px8[b + 3] = al; } }
  const t = new THREE.DataTexture(px8, 1024, 256, THREE.RGBAFormat); t.encoding = THREE.sRGBEncoding; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; window.__tuftCv = c;
  const G0 = new THREE.BufferGeometry(), pp = [], uu = [], nn = [], ii = []; for (let k = 0; k < 2; k++) { const cx = k ? 0 : 0.5, cz = k ? 0.5 : 0, b = k * 4; pp.push(-cx, 0, -cz, cx, 0, cz, cx, 1, cz, -cx, 1, -cz); uu.push(0, 0, 1, 0, 1, 1, 0, 1); nn.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0); ii.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  G0.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); G0.setAttribute('uv', new THREE.Float32BufferAttribute(uu, 2)); G0.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); G0.setIndex(ii);
  const mat = new THREE.MeshLambertMaterial({ map: t, alphaTest: 0.42, side: THREE.DoubleSide, color: 0xc4d2ba }); mat.customProgramCacheKey = () => 'tuft';
  mat.onBeforeCompile = (sh) => { sh.uniforms.gT = GT; sh.uniforms.gSun = GSUN; sh.uniforms.shMap = GSH; sh.uniforms.shR = GSR;
    sh.vertexShader = 'attribute float aU; uniform float gT; uniform vec4 shR; varying vec2 vGS; varying float vTip;\n' + sh.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n  vUv.x = (uv.x + aU) * 0.25; vTip = uv.y;').replace('#include <lights_lambert_vertex>', '#include <lights_lambert_vertex>\n  #ifdef DOUBLE_SIDED\n  vLightBack = vLightFront; vIndirectBack = vIndirectFront; /* both faces of a blade are lit like the lawn it stands on */\n  #endif').replace('#include <begin_vertex>', `#include <begin_vertex>
      vec2 tw = instanceMatrix[3].xz; vGS = (tw - shR.xy) * shR.zw; float wph = tw.x * 0.37 + tw.y * 0.23, wk = uv.y * uv.y, wg = 0.45 + 0.55 * sin(gT * 0.5 - tw.x * 0.045 - tw.y * 0.03);
      transformed.x += (sin(gT * 1.9 + wph) * 0.11 + 0.17 * wg + 0.05 * sin(gT * 4.3 + wph * 1.7)) * wk; transformed.z += (cos(gT * 1.5 + wph * 1.3) * 0.08 + 0.1 * wg) * wk;`);
    sh.fragmentShader = 'uniform sampler2D shMap; uniform float gSun; varying vec2 vGS; varying float vTip;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  diffuseColor.rgb *= (0.7 + 0.42 * vTip) * mix(vec3(1.0), vec3(0.9, 0.87, 0.74), smoothstep(0.6, 0.95, gSun)) * mix(0.5, 1.0, smoothstep(0.25, 0.5, gSun)) * mix(vec3(1.0), mix(vec3(0.44, 0.52, 0.7), vec3(1.0), texture2D(shMap, vGS).r), smoothstep(0.6, 0.95, gSun));'); };
  const segs = new Map(); for (const u of TUFTS) { const k = Math.floor(u[6] / 60); if (!segs.has(k)) segs.set(k, []); segs.get(k).push(u); }
  const d = new THREE.Object3D(), col = new THREE.Color(); let tot = 0;
  for (const [k, L] of segs) { const gg = G0.clone(), aU = new Float32Array(L.length), m = new THREE.InstancedMesh(gg, mat, L.length), bb = new THREE.Box3(); L.forEach((u, i) => { const sc = u[3] * (u[4] === 1 || u[4] === 3 ? 1.0 : 1.7); d.position.set(u[0], u[1], u[2]); d.rotation.set(0, u[5] * 6.283, 0); d.scale.set(sc, u[3], sc); d.updateMatrix(); m.setMatrixAt(i, d.matrix); aU[i] = u[4]; const b = 0.74 + 0.4 * tuH(u[5] * 77), dry = tuH(u[5] * 53) * (u[4] === 1 ? 0.35 : 1); m.setColorAt(i, col.setRGB(b * (0.82 + 0.34 * dry), b * (0.94 + 0.1 * tuH(u[5] * 31)), b * (0.9 - 0.28 * dry))); bb.expandByPoint(d.position); });
    gg.setAttribute('aU', new THREE.InstancedBufferAttribute(aU, 1)); bb.expandByScalar(1.6); gg.boundingSphere = bb.getBoundingSphere(new THREE.Sphere()); m.receiveShadow = true; m.userData.s = k * 60 + 30; scene.add(m); TSEG.push(m); tot += L.length; }
  window.__tufts = tot; window.__tuftSeg = TSEG;
  /* banana plants standing in rows on the banana terraces: the same photo plant as by the road, two crossed cards, in 90 m groups */
  if (BANS.length) { const XG = new THREE.BufferGeometry(), xp = [], xu = [], xn = [], xi = []; for (let k = 0; k < 2; k++) { const cx = k ? 0 : 0.5, cz = k ? 0.5 : 0, b = k * 4; xp.push(-cx, 0, -cz, cx, 0, cz, cx, 1, cz, -cx, 1, -cz); xu.push(0, 0, 1, 0, 1, 1, 0, 1); for (let j = 0; j < 4; j++) xn.push(k ? 1 : 0, 0, k ? 0 : 1); xi.push(b, b + 1, b + 2, b, b + 2, b + 3); } XG.setAttribute('position', new THREE.Float32BufferAttribute(xp, 3)); XG.setAttribute('uv', new THREE.Float32BufferAttribute(xu, 2)); XG.setAttribute('normal', new THREE.Float32BufferAttribute(xn, 3)); XG.setIndex(xi);
    const bs = new Map(); for (const u of BANS) { const k = Math.floor(u[5] / 90); if (!bs.has(k)) bs.set(k, []); bs.get(k).push(u); } const bM = treeMat('t2_banana.webp').m;
    for (const [k, L] of bs) { const gg = XG.clone(), m = new THREE.InstancedMesh(gg, bM, L.length), bb = new THREE.Box3(); L.forEach((u, i) => { d.position.set(u[0], u[1], u[2]); d.rotation.set(0, u[4], 0); d.scale.set(u[3] * 0.782, u[3], u[3] * 0.782); d.updateMatrix(); m.setMatrixAt(i, d.matrix); bb.expandByPoint(d.position); }); bb.expandByScalar(5); gg.boundingSphere = bb.getBoundingSphere(new THREE.Sphere()); m.userData.s = k * 90 + 45; m.userData.r = 300; scene.add(m); TSEG.push(m); } window.__bans = BANS.length; } }
/* v60: air and life. Petals and leaves carried on the wind, gold dust in the low sun, birds wheeling over the valley, smoke from hillside chimneys. Each is one draw, moved in its shader */
const AIR = { tick() {} };
{ const U = { uT: GT, uPx: { value: 900 }, gSun: GSUN, map: { value: imgTex('textures/fx_petals.webp') } }, ah = (n) => { const x = Math.sin(n * 53.71 + 1.3) * 43758.5453; return x - Math.floor(x); };
  const cloud = (n, box, mk) => { const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), a = new Float32Array(n * 4); for (let i = 0; i < n; i++) { p[i * 3] = ah(i * 3.1) * box[0]; p[i * 3 + 1] = ah(i * 3.1 + 1) * box[1]; p[i * 3 + 2] = ah(i * 3.1 + 2) * box[2]; const q = mk(i); a.set(q, i * 4); } g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(a, 4)); return g; };
  const drift = (bx, by, fall, far) => `attribute vec4 aS; uniform float uT, uPx; varying vec4 vS; varying float vFade, vRot;
    void main() { vec3 box = vec3(${bx}, ${by}, ${bx}); float ph = aS.w * 6.283;
      vec3 p = position + vec3(uT * 1.1, -uT * ${fall} * (0.5 + aS.w), uT * 0.6) + vec3(sin(uT * 0.9 + ph) * 0.7, sin(uT * 1.7 + ph * 2.0) * 0.25, cos(uT * 0.7 + ph * 1.3) * 0.7);
      p = mod(p - cameraPosition, box) - box * 0.5 + cameraPosition; vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; float d = -mv.z;
      gl_PointSize = aS.y * uPx / max(d, 0.5); vFade = smoothstep(0.9, 2.4, d) * (1.0 - smoothstep(${far} - 3.0, ${far}, d)); vS = aS; vRot = uT * aS.z + ph; }`;
  const pet = new THREE.Points(cloud(64, [26, 11, 26], (i) => [Math.floor(ah(i * 7.3) * 16), 0.1 + 0.08 * ah(i * 1.7), (ah(i * 2.9) - 0.5) * 5, ah(i * 5.1)]), new THREE.ShaderMaterial({ uniforms: U, vertexShader: drift('26.0', '11.0', '0.55', '12.5'), fragmentShader: `uniform sampler2D map; uniform float gSun; varying vec4 vS; varying float vFade, vRot;
    void main() { vec2 c = gl_PointCoord - 0.5; float cs = cos(vRot), sn = sin(vRot); c = vec2(c.x * cs - c.y * sn, c.x * sn + c.y * cs) * 1.3; c.y /= max(0.3, abs(cos(vRot * 1.9 + vS.w * 5.0))); if (abs(c.x) > 0.5 || abs(c.y) > 0.5) discard;
      float cell = floor(vS.x + 0.5); vec4 t = texture2D(map, (vec2(mod(cell, 4.0), 3.0 - floor(cell / 4.0)) + vec2(c.x + 0.5, 0.5 - c.y)) / 4.0); if (t.a * vFade < 0.4) discard;
      gl_FragColor = vec4(t.rgb * mix(vec3(0.3, 0.36, 0.56), vec3(1.0, 0.86, 0.72), gSun), 1.0); }` }));
  const mote = new THREE.Points(cloud(150, [18, 9, 18], (i) => [0, 0.022 + 0.03 * ah(i * 1.3), 0, ah(i * 4.7)]), new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: drift('18.0', '9.0', '0.05', '9.0').replace('vFade = ', 'gl_PointSize = min(gl_PointSize, 10.0); vFade = '), fragmentShader: `uniform float gSun, uT; varying vec4 vS; varying float vFade;
    void main() { float r = length(gl_PointCoord - 0.5) * 2.0, a = smoothstep(1.0, 0.1, r) * vFade * (0.35 + 0.65 * abs(sin(uT * (0.7 + vS.w) + vS.w * 40.0))); gl_FragColor = vec4(vec3(1.0, 0.8, 0.5) * a * 0.55 * smoothstep(0.5, 0.95, gSun), 1.0); }` }));
  for (const m of [pet, mote]) { m.frustumCulled = false; m.renderOrder = 6; scene.add(m); }
  /* birds: two loose flocks that keep to the sky ahead and to the valley side */
  const NB = 14, bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.34, 0, 0, -0.3, -0.62, 0, -0.06, 0, 0, 0.34, 0.62, 0, -0.06, 0, 0, -0.3, 0, 0.02, 0.4, 0.05, 0, -0.42, -0.05, 0, -0.42], 3));
  const bm = new THREE.MeshBasicMaterial({ color: 0x3a312c, side: THREE.DoubleSide }); bm.customProgramCacheKey = () => 'bird'; bm.onBeforeCompile = (sh) => { sh.uniforms.gT = GT; sh.vertexShader = 'uniform float gT;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  float bph = instanceMatrix[3].x * 0.7 + instanceMatrix[3].z * 0.4, glide = smoothstep(-0.2, 0.5, sin(gT * 0.45 + bph * 0.3)); transformed.y += abs(position.x) * (sin(gT * 9.0 + bph) * 0.55 * glide + 0.16);'); };
  const birds = new THREE.InstancedMesh(bg, bm, NB), bo = new THREE.Object3D(), fc = [new THREE.Vector3(), new THREE.Vector3()]; birds.frustumCulled = false; scene.add(birds); let binit = false; const bp = {};
  /* smoke: built once the hillside houses exist */
  let smoke = null; const mkSmoke = () => { const L = CHIM.filter((c, i) => i % Math.ceil(CHIM.length / 44) === 0), per = 6, n = L.length * per, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), a = new Float32Array(n * 2); L.forEach((c, i) => { for (let k = 0; k < per; k++) { const j = i * per + k; p[j * 3] = c[0]; p[j * 3 + 1] = c[1]; p[j * 3 + 2] = c[2]; a[j * 2] = (k + ah(i * 9.1)) / per; a[j * 2 + 1] = ah(j * 3.3); } }); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(a, 2));
    smoke = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: `attribute vec2 aS; uniform float uT, uPx; varying float vA;
      void main() { float age = fract(uT * 0.055 + aS.x), w = aS.y * 6.283; vec3 p = position + vec3(age * age * 13.0 + sin(uT * 0.4 + w) * age * 1.2, age * 9.0, age * age * 7.0 + cos(uT * 0.33 + w) * age * 1.2); vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; float d = -mv.z;
        gl_PointSize = min(120.0, (0.7 + age * 4.6) * uPx / max(d, 1.0)); vA = smoothstep(0.0, 0.12, age) * (1.0 - age) * (1.0 - age) * smoothstep(25.0, 60.0, d) * (1.0 - smoothstep(520.0, 760.0, d)); }`, fragmentShader: `uniform float gSun; varying float vA;
      void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(mix(vec3(0.3, 0.34, 0.46), vec3(0.98, 0.84, 0.74), gSun), smoothstep(1.0, 0.1, r) * vA * 0.62); }` })); smoke.frustumCulled = false; smoke.renderOrder = 5; scene.add(smoke); window.__smoke = smoke; };
  /* v60: lit windows across the hillside town. At night every house shows a few; at golden hour the first ones are coming on. One draw of points on the house walls, each with its own slow flicker */
  let lits = null; U.uLit = { value: 0 }; const mkLits = () => { const n = LITS.length * 4, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), a = new Float32Array(n * 2); LITS.forEach((c, i) => { const ca = Math.cos(c[6]), sa = Math.sin(c[6]); for (let k = 0; k < 4; k++) { const j = i * 4 + k, u = (ah(j * 1.7) - 0.5) * 0.7 * c[3], v = (k < 2 ? 1 : -1) * (c[5] * 0.5 + 0.25); p[j * 3] = c[0] + ca * u + sa * v; p[j * 3 + 1] = c[1] + c[4] * (0.3 + 0.45 * ah(j * 2.9)); p[j * 3 + 2] = c[2] - sa * u + ca * v; a[j * 2] = ah(j * 5.3); a[j * 2 + 1] = ah(j * 7.7); } }); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(a, 2));
    lits = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute vec2 aS; uniform float uT, uPx, uLit; varying float vA; varying vec3 vC;
      void main() { vec4 mv = viewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; float d = -mv.z, on = step(aS.x, uLit * 0.8); gl_PointSize = on * clamp(2.7 * uPx / max(d, 1.0), 4.0, 26.0);
        vA = on * smoothstep(22.0, 55.0, d) * (1.0 - smoothstep(700.0, 1300.0, d)) * (0.72 + 0.28 * sin(uT * (0.7 + aS.y * 1.6) + aS.y * 40.0)); vC = mix(vec3(1.0, 0.7, 0.34), vec3(1.0, 0.9, 0.68), step(0.8, aS.y)); }`, fragmentShader: `varying float vA; varying vec3 vC;
      void main() { float r = length(gl_PointCoord - 0.5) * 2.0, a = smoothstep(1.0, 0.0, r); gl_FragColor = vec4(vC * (a * a * 1.1 + smoothstep(0.34, 0.0, r) * 3.0), vA); }` })); lits.frustumCulled = false; lits.renderOrder = 5; scene.add(lits); window.__lits = lits; };
  /* v60: rim light. The low sun catches the edges of the riders, the carreiros and the wicker: hats, shoulders and the basket rim glow against the shade, which lifts them off the road. Added to their own materials; looked for once a second because riders and sledges can be swapped */
  let rimT = -9; const rimify = (m) => { if (!m || !m.isMeshLambertMaterial || m.userData.rim || m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile) return; m.userData.rim = 1; m.customProgramCacheKey = () => 'rim'; m.onBeforeCompile = (sh) => { sh.uniforms.gSun = GSUN; sh.vertexShader = 'uniform float gSun;\n' + sh.vertexShader.replace('#include <lights_lambert_vertex>', `#include <lights_lambert_vertex>
    #if NUM_DIR_LIGHTS > 0
    { vec3 rn = normalize(transformedNormal), rv = normalize(-mvPosition.xyz); float rim = pow(1.0 - abs(dot(rn, rv)), 2.2) * smoothstep(-0.35, 0.5, dot(rn, directionalLights[0].direction)); vLightFront += directionalLights[0].color * rim * 0.75;
      #ifdef DOUBLE_SIDED
      vLightBack += directionalLights[0].color * rim * 0.75;
      #endif
      /* at night the lamplit windows on both sides light them warmly from left and right, a little more here and a little less there as the street goes by; the cold moonlight alone made white clothes look lilac */
      float nk = 1.0 - smoothstep(0.3, 0.5, gSun); if (nk > 0.0) { vec3 wq = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; float fl = 0.72 + 0.28 * sin(wq.x * 0.43 + wq.z * 0.31), sL = smoothstep(0.05, 0.95, -rn.x) * fl, sR = smoothstep(0.05, 0.95, rn.x) * (1.44 - fl); vec3 wm = vec3(1.0, 0.56, 0.22) * nk * (0.1 + 1.5 * (sL + sR));
        vec3 wc = mix(vec3(1.0), vec3(1.5, 1.36, 1.12), nk); vLightFront *= wc; vIndirectFront = vIndirectFront * wc + wm; /* window light goes with the soft light: the houses' moon shadow must not switch it off */
        #ifdef DOUBLE_SIDED
        vLightBack *= wc; vIndirectBack = vIndirectBack * wc + wm;
        #endif
      }
    }
    #endif`); /* bright parts ease off instead of clipping: the back of the basket in full evening sun turned flat orange */ sh.fragmentShader = sh.fragmentShader.replace('#include <tonemapping_fragment>', '{ vec3 c = gl_FragColor.rgb; float m = max(c.r, max(c.g, c.b)), fm = min(m, 0.72) + 0.235 * (1.0 - exp(-max(m - 0.72, 0.0) / 0.5)); vec3 p = min(c, 0.72) + 0.235 * (1.0 - exp(-max(c - 0.72, 0.0) / 0.5)); gl_FragColor.rgb = mix(p, c * fm / max(m, 0.001), 0.35); } /* white shirts in full evening sun turn warm cream with their folds still showing, instead of blank white */'); }; m.needsUpdate = true; };
  AIR.tick = (t) => { U.uPx.value = renderer.domElement.height / (2 * Math.tan(camera.fov * Math.PI / 360)); if (t - rimT > 1 || t < rimT) { rimT = t; const rl = (o) => { if (o.isMesh) { o.receiveShadow = true; (Array.isArray(o.material) ? o.material : [o.material]).forEach(rimify); } }; if (window.__sled) window.__sled.traverse(rl);
      /* v60: people, animals and vehicles take the shade of the houses. Until now they were lit as if every street stood in full sun, so they looked pasted on; now they darken and light up as they pass through sun and shadow */
      const sh = (g) => { if (g && !g.userData.recv) { g.userData.recv = 1; g.traverse((o) => { if (o.isMesh) o.receiveShadow = true; }); } }; for (const m of movers) sh(m.g); for (const m of standers) sh(m.g); for (const m of cars) sh(m.g); for (const m of rampList) sh(m.g || m.g0); } if (!smoke && CHIM.length) mkSmoke(); if (!lits && LITS.length) mkLits(); U.uLit.value = window.__todCur === 'night' ? 1 : window.__todCur === 'gold' ? 0.3 : 0; if (lits) lits.visible = U.uLit.value > 0;
    const p = at(clamp(S.s + 62, 0, N - 3), bp); for (let f = 0; f < 2; f++) { const sd = f ? -1 : 1, tx_ = p.x + p.tz * sd * (22 + f * 30), ty = p.y + 19 + f * 9, tz_ = p.z - p.tx * sd * (22 + f * 30); if (!binit) fc[f].set(tx_, ty, tz_); else { fc[f].x += (tx_ - fc[f].x) * 0.012; fc[f].y += (ty - fc[f].y) * 0.012; fc[f].z += (tz_ - fc[f].z) * 0.012; } } binit = true;
    for (let i = 0; i < NB; i++) { const f = i % 2, c = fc[f], r = 9 + ah(i * 2.3) * 20, w = (0.16 + ah(i * 4.1) * 0.12) * (i % 4 < 2 ? 1 : -1), a = t * w + ah(i) * 6.283, x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r * 0.8, y = c.y + Math.sin(a * 0.7 + i) * 3 + ah(i * 6.7) * 7; bo.position.set(x, y, z); bo.rotation.set(0, 0, 0); bo.rotation.order = 'YXZ'; bo.rotation.y = Math.atan2(-Math.sin(a) * Math.sign(w), Math.cos(a) * 0.8 * Math.sign(w)); bo.rotation.z = -0.35 * Math.sign(w); bo.scale.setScalar(1.5 + ah(i * 8.3) * 0.7); bo.updateMatrix(); birds.setMatrixAt(i, bo.matrix); } birds.instanceMatrix.needsUpdate = true; };
  window.__air = { pet, mote, birds }; }
/* v60: FEEL. What the eye gets back from the ride: polished tracks behind the runners, puffs of dust when the basket lands, warm dust off the runners in the sun, coins that fly up into the counter, and a held breath at the top of a big jump. It only looks at the state of the run and never changes it */
const FEEL = { tick() {}, slow() { return 1; } };
{
  let lit = 1; const LT = { value: 1 };
  /* tracks: a fifo of road samples, two ribbons, one draw */
  const K = 72, tp = new Float32Array(K * 4 * 3), ta = new Float32Array(K * 4 * 2), tg = new THREE.BufferGeometry(), ti = []; for (let i = 0; i < K - 1; i++) for (let r = 0; r < 2; r++) { const a = i * 4 + r * 2, b = a + 4; ti.push(a, a + 1, b, a + 1, b + 1, b); }
  tg.setAttribute('position', new THREE.BufferAttribute(tp, 3)); tg.setAttribute('aT', new THREE.BufferAttribute(ta, 2)); tg.setIndex(ti);
  const tm = new THREE.Mesh(tg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, uniforms: { gSun: LT }, vertexShader: 'attribute vec2 aT; varying vec2 vT; void main() { vT = aT; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float gSun; varying vec2 vT; void main() { float u = abs(vT.x), core = 1.0 - smoothstep(0.35, 0.62, u), rim = smoothstep(0.45, 0.66, u) * (1.0 - smoothstep(0.74, 1.0, u)) * 0.6; vec3 c = mix(vec3(0.05, 0.04, 0.045), mix(vec3(0.13, 0.14, 0.18), vec3(0.62, 0.5, 0.36), gSun), rim / max(core + rim, 0.001)); gl_FragColor = vec4(c, (core * ${DC.yl ? '0.3' : '0.6'} + rim * 0.34) * vT.y); }` })); tm.frustumCulled = false; tm.renderOrder = 2; scene.add(tm); window.__tracks = tm;
  let L = [], lastS = -99; const q0 = {};
  /* is this spot of road in the sun? Worked out from the height of the house fronts on the side the sun comes from; used to light dust and tracks, which cannot take real shadows */
  const inSun = FEEL.sun = (s, x) => { const p = at(clamp(s, 0, N - 2), q0), al = SUN_DIR.x * p.tx + SUN_DIR.z * p.tz, l = SUN_DIR.x * p.tz - SUN_DIR.z * p.tx, sd = l > 0 ? 1 : -1, t = Math.min(40, (W - x * sd) / Math.max(0.02, Math.abs(l))), i = clamp(Math.round(s), 0, N), j = clamp(Math.round(s + t * al), 0, N), h = HT[sd][j]; if (!h) return GSUN.value; return GSUN.value * clamp((t * SUN_DIR.y - (h + 0.7 + py[j] - py[i])) * 0.8 + 0.5, 0, 1); }; 
  /* landing dust: a low crown of soft puffs thrown outwards by the runners, rolling and thinning as they go. (The first version was one flat ring painted on the road; it looked like a drawn circle) */
  const NPU = 26, rA = new Float32Array(NPU * 3), rU = { gSun: LT, t: { value: 1 }, sd: { value: 0 }, big: { value: 1 }, n: { value: gNoiseTex }, dirL: { value: SUN_DIR } }, rgG = new THREE.InstancedBufferGeometry(), rgP = new THREE.PlaneGeometry(1, 1); for (let i = 0; i < NPU; i++) rA.set([(i + tuH(i * 3.1) * 0.8) / NPU * 6.283, tuH(i * 7.7 + 1), tuH(i * 5.3 + 2)], i * 3);
  rgG.index = rgP.index; rgG.setAttribute('position', rgP.attributes.position); rgG.setAttribute('uv', rgP.attributes.uv); rgG.setAttribute('iR', new THREE.InstancedBufferAttribute(rA, 3)); rgG.instanceCount = NPU;
  const rg = new THREE.Mesh(rgG, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: rU, vertexShader: `attribute vec3 iR; uniform float t, sd, big; varying vec2 vQ, vN; varying float vA; void main() { float h = fract(iR.y + sd * 0.371), g = fract(iR.z + sd * 0.713), a = iR.x + sd, e = 1.0 - pow(1.0 - t, 3.0), r = 0.42 + e * (0.75 + 0.9 * h) * big, sz = (0.34 + 0.95 * e * (0.6 + 0.6 * g)) * mix(0.8, 1.0, big);
      vec4 mv = modelViewMatrix * vec4(cos(a) * r * 0.95, sin(a) * r * 1.15, sz * 0.36 + e * 0.3 * g * big, 1.0); float w = (g - 0.5) * 2.2 * e + iR.x, c = cos(w), s = sin(w); vQ = uv * 2.0 - 1.0; vN = vec2(c * vQ.x - s * vQ.y, s * vQ.x + c * vQ.y); mv.xy += position.xy * sz * vec2(1.15, 0.8); vA = (0.45 + 0.55 * h) * pow(1.0 - t, 1.4) * smoothstep(0.0, 0.06, t); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float gSun, t, sd; uniform sampler2D n; varying vec2 vQ, vN; varying float vA; void main() { float r = length(vQ); if (r > 1.0) discard; float w = texture2D(n, vN * 0.16 + sd * 0.21).r * 0.6 + texture2D(n, vN * 0.42 + 0.5).g * 0.4, b = smoothstep(1.0, 0.15, r + (w - 0.5) * 1.1); vec3 c = mix(vec3(0.2, 0.21, 0.25), vec3(0.8, 0.66, 0.49), gSun) * (0.82 + 0.3 * vQ.y); gl_FragColor = vec4(c, b * vA * 0.42); }` })); rg.frustumCulled = false; rg.visible = false; rg.renderOrder = 6; scene.add(rg); window.__ring = rg;
  let rt = 1, rw = 1, wasAir = false, slowK = 1, dustT = 0; const vx = new THREE.Vector3(), vy = new THREE.Vector3(), vz = new THREE.Vector3(), mm = new THREE.Matrix4();
  const lay = (o, sq, x, sc) => { const p = at(sq, q0), i = Math.max(1, Math.min(N - 2, sq | 0)), dy = (py[i + 1] - py[i - 1]) / 2; vy.set(p.tx, dy, p.tz).normalize(); vx.set(p.tz, 0, -p.tx); vz.crossVectors(vx, vy); mm.makeBasis(vx, vy, vz); o.quaternion.setFromRotationMatrix(mm); o.position.set(p.x + p.tz * x, p.y + 0.05, p.z - p.tx * x); o.scale.set(sc, sc, 1); };
  /* coins fly to the counter: a small pool of page elements moved by transform only */
  const cs = document.createElement('style'); cs.textContent = '.cfly{position:fixed;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;pointer-events:none;z-index:40;visibility:hidden;will-change:transform;background:url(textures/coin0.webp) center/100% 100%;box-shadow:0 0 16px rgba(255,205,90,.8)}'; document.head.appendChild(cs);
  const cf = []; for (let i = 0; i < 8; i++) { const e = document.createElement('div'); e.className = 'cfly'; document.body.appendChild(e); cf.push({ e, t: 9 }); } let ci = 0, rc = null, rcT = -9, now = 0; const pj = new THREE.Vector3();
  FEEL.coin = (x, y, z) => { pj.set(x, y, z).project(camera); if (pj.z > 1) return; const c = cf[ci++ % 8]; c.x0 = (pj.x * 0.5 + 0.5) * innerWidth; c.y0 = (0.5 - pj.y * 0.5) * innerHeight; c.t = 0; c.bx = (Math.random() - 0.5) * 90; if (!rc || now - rcT > 0.25) { const r = gcn.getBoundingClientRect(); rc = r.width ? { x: r.left + r.height * 0.55, y: r.top + r.height / 2 } : null; rcT = now; } if (!rc) { c.t = 9; return; } c.e.style.visibility = 'visible'; };
  /* a big jump hangs for a moment at its highest point */
  FEEL.slow = (dt) => { const w = S.state === 'run' && S.jBig && S.jy > 0.6 && Math.abs(S.jv) < 1.2 ? 0.58 : 1; slowK += (w - slowK) * Math.min(1, dt * (w < 1 ? 14 : 7)); return slowK > 0.99 ? 1 : slowK; };
  /* the eye gets used to the light: in a deep shaded street the picture opens up by up to a fifth, and settles again in the sun, so no street is murky and coming out into the sun still dazzles for a moment */
  let eye = 1; const eyeTick = (dt) => { let m = 1; if (window.__todCur === 'gold' && !S.home) { m = 0; for (let k = 0; k < 6; k++) m += inSun(S.s + 3 + k * 2.6, k % 2 ? 1.1 : -1.1) / 6; } eye += (m - eye) * Math.min(1, dt * 1.3); renderer.toneMappingExposure = (window.__ex || 1.05) * (1 + 0.2 * (1 - eye)); };
  FEEL.tick = (dt) => { now += dt; eyeTick(dt); const run = S.state === 'run', air = S.jy > 0.02; lit += (inSun(S.s - 0.5, S.x) - lit) * Math.min(1, dt * 10); LT.value = lit;
    if (!run && S.state !== 'crash' || Math.abs(S.s - lastS) > 12) { L = []; } lastS = S.s;
    const sq = S.s - 0.75, slide = clamp(Math.abs(S.vx || 0) / 4, 0, 1), str = run && !air && sq > 1 ? (0.55 + 0.45 * slide) * clamp(S.v / 5, 0, 1) : 0;
    const mk = () => { const p = at(Math.max(0, sq), q0); return { s: sq, x: p.x + p.tz * S.x, y: p.y + 0.02, z: p.z - p.tx * S.x, nx: p.tz, nz: -p.tx, a: str, t: 0, w: 0.13 + 0.07 * slide }; };
    if (run) { const last = L[L.length - 2]; if (!L.length) L.push(mk(), mk()); else if (sq - last.s > 0.36) { L[L.length - 1] = mk(); L.push(mk()); if (L.length > K) L.shift(); } else L[L.length - 1] = mk(); }
    tm.visible = L.length > 1; if (tm.visible) { for (let i = 0; i < K; i++) { const c = L[Math.min(i, L.length - 1)]; if (i < L.length) c.t += dt; const al = c.a * Math.max(0, 1 - c.t / 3.2) * (i < 1 ? 0 : 1); for (let r = 0; r < 2; r++) for (let e = 0; e < 2; e++) { const j = i * 4 + r * 2 + e, o = (r ? 0.46 : -0.46) + (e ? c.w : -c.w); tp[j * 3] = c.x + c.nx * o; tp[j * 3 + 1] = c.y; tp[j * 3 + 2] = c.z + c.nz * o; ta[j * 2] = e ? 1 : -1; ta[j * 2 + 1] = al; } } tg.attributes.position.needsUpdate = tg.attributes.aT.needsUpdate = true; }
    if (wasAir && !air && run) { rt = 0; rw = S.jBig ? 1.25 : 0.8; rU.sd.value = (rU.sd.value + 1.37) % 97; lay(rg, S.s - 0.2, S.x, 1); } wasAir = air;
    if (rt < 1) { rt = Math.min(1, rt + dt / 0.85); rg.position.x += at(clamp(S.s, 0, N - 2), q0).tx * S.v * 0.45 * (1 - rt) * dt; rg.position.z += q0.tz * S.v * 0.45 * (1 - rt) * dt; rU.t.value = rt; rU.big.value = rw; rg.visible = rt < 1; } else rg.visible = false;
    if (run && !air && S.v > 6 && window.__pfxLow) { dustT -= dt * (0.5 + S.v / 14 + slide * 2.2); if (dustT <= 0) { dustT = 0.16; window.__pfxLow(Math.random() < 0.5 ? -0.46 : 0.46, slide); } }
    for (const c of cf) if (c.t < 1) { c.t = Math.min(1, c.t + dt / 0.46); const u = c.t, k = u * u * (3 - 2 * u), h = Math.sin(u * Math.PI); c.e.style.transform = 'translate3d(' + (c.x0 + (rc.x - c.x0) * k + c.bx * h).toFixed(1) + 'px,' + (c.y0 + (rc.y - c.y0) * k + 26 * h).toFixed(1) + 'px,0) scale(' + (1.2 - 0.7 * k).toFixed(3) + ')'; if (c.t >= 1) { c.e.style.visibility = 'hidden'; gcn.style.transform = 'scale(1.16)'; setTimeout(() => (gcn.style.transform = ''), 110); } } };
}
/* v60: FLOCK. Pigeons peck about on the road and burst into the air as the sledge comes, clattering up past the houses. They were one flat picture that slid upwards and faded. Real little birds now: one instanced mesh, wings folded on the ground and beating in the air (in the shader) */
/* v60 leaves: dry leaves, bougainvillea and jacaranda petals lie along the kerbs in drifts, and swirl up behind the toboggan as it rushes past. Each one's flight is worked out in the shader from how long ago the runners went by, so it costs one draw */
const LEAF = { tick() {} };
{ const NL = 9000, A = new Float32Array(NL * 4), B = new Float32Array(NL * 4), C = new Float32Array(NL * 3), D = new Float32Array(NL * 3), q = {}, col = new THREE.Color(), PAL = [0x9a6a34, 0x7d4d28, 0xb98a3e, 0x8a7a34], CELL = [[8, 10, 14], [4, 5, 6, 9, 13], [0, 1, 2, 3, 12]]; let n = 0;
  for (let i = 0; i < NL * 3 && n < NL; i++) { const r = (k) => tuH(i * 2.37 + k * 5.11 + 0.9), s = 3 + r(1) * (N - 8), dr = 0.5 + 0.5 * Math.sin(s * 0.19 + 2 * Math.sin(s * 0.047)), sd = Math.sin(s * 0.061 + 1.3 * Math.sin(s * 0.023)) + (r(2) - 0.5) * 1.6 > 0 ? 1 : -1; if (r(3) > 0.16 + 0.84 * dr * dr) continue; const mid = r(4) < 0.16, lat = mid ? (r(5) - 0.5) * 3.6 : sd * (W - 0.34 - Math.pow(r(5), 2.2) * 1.15), pick = Math.sin(s * 0.029 + 0.7) + (r(6) - 0.5) * 1.1, c = pick > 0.55 ? 4 + ((r(7) * 3) | 0) : pick < -0.75 ? 7 + ((r(7) * 2) | 0) : (r(7) * 4) | 0; at(s, q);
    A.set([q.x + q.tz * lat, q.y + 0.018 + r(8) * 0.02, q.z - q.tx * lat, r(9) * 6.283], n * 4); B.set([s, r(10), lat, (c > 3 ? 0.105 : 0.125) * (0.7 + r(11) * 0.6)], n * 4); { const L = CELL[c < 4 ? 0 : c < 7 ? 1 : 2]; D.set([q.tx, q.tz, L[(r(13) * L.length) | 0]], n * 3); } if (c > 3) col.setScalar(0.5 + r(12) * 0.35); else col.setHex(PAL[c]).convertSRGBToLinear().multiplyScalar(3.2 + r(12) * 2.2); C.set([col.r, col.g, col.b], n * 3); n++; }
  const tx2 = imgTex('textures/fx_petals.webp'); /* photographed jacaranda and bougainvillea flowers and a dry leaf (they were drawn shapes with an outline, which looked like stickers on the road) */
  const g = new THREE.InstancedBufferGeometry(), pl = new THREE.PlaneGeometry(1, 1, 2, 1).rotateX(-Math.PI / 2); g.index = pl.index; for (const k of ['position', 'normal', 'uv']) g.setAttribute(k, pl.attributes[k]); g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(B, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(C, 3)); g.setAttribute('iD', new THREE.InstancedBufferAttribute(D, 3)); g.instanceCount = n;
  const U = { gT: GT, uS: { value: new THREE.Vector3() } }, m = new THREE.MeshLambertMaterial({ map: tx2, alphaTest: 0.5, side: THREE.DoubleSide }); m.customProgramCacheKey = () => 'leaf';
  m.onBeforeCompile = (sh) => { sh.uniforms.gT = U.gT; sh.uniforms.uS = U.uS; sh.vertexShader = 'attribute vec4 iA, iB; attribute vec3 iC, iD; uniform float gT; uniform vec3 uS; varying vec3 vC; varying float vDry;\n' + sh.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n  vUv = vec2((mod(iD.z, 4.0) + 0.03 + uv.x * 0.94) * 0.25, 1.0 - (floor(iD.z / 4.0) + 0.97 - uv.y * 0.94) * 0.25); vDry = iD.z == 8.0 || iD.z == 10.0 || iD.z == 14.0 ? 1.0 : 0.0;').replace('#include <begin_vertex>', `
      float t = (uS.x - iB.x) / max(uS.y, 1.0) - iB.y * 0.12, life = 1.0 + iB.y * 0.9, k = clamp(t / life, 0.0, 1.0), near = (1.0 - smoothstep(0.9, 2.1, abs(iB.z - uS.z))) * smoothstep(3.0, 11.0, uS.y), fly = step(0.0, t) * step(t, life) * near, arc = sin(3.14159 * k);
      float a = iA.w + fly * t * (9.0 + iB.y * 9.0), ca = cos(a), sa = sin(a), tl = fly * arc * (1.2 + sin(t * 11.0 + iB.y * 20.0)); vec3 lp = position * iB.w * vec3(1.35, 1.0, 1.0); lp.y += abs(position.x) * iB.w * 0.35; lp = vec3(lp.x * cos(tl) - lp.y * sin(tl), lp.x * sin(tl) + lp.y * cos(tl), lp.z);
      vec2 sdw = vec2(iD.y, -iD.x) * sign(iB.z - uS.z + 0.01); vec3 transformed = iA.xyz + vec3(lp.x * ca + lp.z * sa, lp.y, -lp.x * sa + lp.z * ca) + fly * arc * (vec3(iD.x, 0.0, iD.y) * (0.6 + iB.y) * min(uS.y, 20.0) * 0.09 + vec3(sdw.x, 0.0, sdw.y) * (0.25 + 0.5 * iB.y + 0.25 * sin(t * 7.0 + iB.y * 9.0)) + vec3(0.0, 0.35 + 0.95 * fract(iB.y * 7.3), 0.0)); vC = iC;`);
    sh.fragmentShader = 'varying vec3 vC; varying float vDry;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.5, 0.3, 0.2))), vDry) * vC;'); };
  const im = new THREE.Mesh(g, m); im.frustumCulled = false; im.receiveShadow = true; scene.add(im); window.__leaves = im; LEAF.tick = () => { U.uS.value.set(S.s, S.jy > 0.3 ? 1 : S.v, S.x); }; }
const FLOCK = { tick() {} };
{
  const NPB = 12, P0 = [], N0 = [], C0 = [], W0 = [], U0 = [], I0 = [], cc = new THREE.Color(), c2 = new THREE.Color(), mk = (g, hex, sx, sy, sz, x, y, z, rx, hx2) => { g.scale(sx, sy, sz); if (rx) g.rotateX(rx); g.translate(x, y, z); g.computeVertexNormals(); const b = P0.length / 3, p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { P0.push(p.getX(i), p.getY(i), p.getZ(i)); N0.push(n.getX(i), n.getY(i), n.getZ(i)); cc.setHex(hex).convertSRGBToLinear(); if (hx2) cc.lerp(c2.setHex(hx2).convertSRGBToLinear(), clamp(0.5 - n.getY(i) * 0.7, 0, 1)); C0.push(cc.r, cc.g, cc.b); W0.push(0, 0); U0.push(0.75, 0.9); } for (let i = 0; i < g.index.count; i++) I0.push(b + g.index.getX(i)); };
  /* the feathers are painted once, on one small sheet: a wing with pale coverts, two dark bars and ten separate flight feathers, and a banded tail (the wings were plain striped boards) */
  const fcv = document.createElement('canvas'); fcv.width = 512; fcv.height = 512; { const g = fcv.getContext('2d'); g.scale(2, 2); g.fillStyle = '#fff'; g.fillRect(110, 0, 146, 56); const fea = (x, y, a, len, w, c0, c1, tip) => { g.save(); g.translate(x, y); g.rotate(a); const gr = g.createLinearGradient(0, 0, 0, len); gr.addColorStop(0, c0); gr.addColorStop(0.62, c1); gr.addColorStop(1, tip); g.fillStyle = gr; g.beginPath(); g.moveTo(-w * 0.35, 0); g.quadraticCurveTo(-w * 0.62, len * 0.7, -w * 0.2, len * 0.97); g.quadraticCurveTo(0, len * 1.03, w * 0.22, len * 0.96); g.quadraticCurveTo(w * 0.6, len * 0.7, w * 0.35, 0); g.fill(); g.strokeStyle = 'rgba(20,22,28,.5)'; g.lineWidth = 0.7; g.stroke(); g.strokeStyle = 'rgba(235,238,242,.35)'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, len * 0.95); g.stroke(); g.restore(); };
    for (let k = 0; k < 10; k++) fea(4 + k * 13.5, 112, 0.05 - k * 0.012, 112 - k * 1.2, 21, '#9ba2ac', '#8d949f', '#6a717c'); for (let k = 0; k < 10; k++) { const q = k / 9; fea(134 + q * 14, 112 - q * 22, -0.16 - q * 1.16, 108 + q * 6 - q * q * 6, 17 - q * 4, '#868d98', '#666d78', '#2c3037'); }
    for (const [y, h, x1] of [[158, 13, 128], [193, 12, 104]]) { g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#2b2f37'; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(x1 * 0.6, y + 3, x1, y - 9); g.lineTo(x1, y - 9 + h * 0.6); g.quadraticCurveTo(x1 * 0.6, y + h + 3, 0, y + h); g.fill(); g.restore(); }
    for (let r = 4; r >= 0; r--) for (let k = 0; k < 17; k++) { const x = -4 + k * 11 + (r % 2) * 5, top = 76 + Math.pow(Math.max(0, x - 110) / 100, 2) * 34, y = top + r * 13; if (x > 172 - r * 9) continue; const v = 176 - r * 5 + tuH(k * 3.1 + r) * 12; g.fillStyle = `rgb(${v | 0},${(v + 5) | 0},${(v + 13) | 0})`; g.beginPath(); g.ellipse(x, y + 8, 8.4, 12, 0, 0, 6.3); g.fill(); g.strokeStyle = 'rgba(60,66,76,.35)'; g.lineWidth = 0.7; g.stroke(); }
    for (let k = 0; k < 9; k++) { const q = k / 8 - 0.5; g.save(); g.translate(40 + q * 58, 2); fea(0, 0, 0, 50 - q * q * 26, 11, '#8a919c', '#7a818c', '#7a818c'); g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#262a31'; g.fillRect(-6, 35 - q * q * 26, 12, 11); g.restore(); } }
  const ftx = new THREE.CanvasTexture(fcv); ftx.encoding = THREE.sRGBEncoding; ftx.anisotropy = 4;
  mk(new THREE.SphereGeometry(1, 16, 12), 0xa3aab4, 0.076, 0.08, 0.165, 0, 0.135, 0, -0.32, 0x7d8590); mk(new THREE.SphereGeometry(1, 12, 10), 0x4d7a66, 0.05, 0.085, 0.057, 0, 0.225, 0.125, 0.3, 0x6d4d74); mk(new THREE.SphereGeometry(1, 12, 10), 0x5b6672, 0.037, 0.038, 0.047, 0, 0.3, 0.155, 0, 0x4a535f); mk(new THREE.ConeGeometry(1, 1, 5), 0x2e2a28, 0.011, 0.04, 0.011, 0, 0.292, 0.212, 1.6); for (const sd of [1, -1]) { mk(new THREE.BoxGeometry(1, 1, 1), 0xb9503f, 0.012, 0.075, 0.012, sd * 0.03, 0.037, 0.01, 0); mk(new THREE.SphereGeometry(1, 6, 5), 0xd8703a, 0.008, 0.008, 0.008, sd * 0.033, 0.308, 0.17, 0); }
  { const b = P0.length / 3; for (const [z, w, v] of [[-0.09, 0.05, 0], [-0.3, 0.095, 1]]) for (const e of [-1, 1]) { P0.push(e * w, 0.075 - v * 0.035, z); N0.push(0, 1, 0); C0.push(1, 1, 1); W0.push(0, 0); U0.push((40 + e * 35) / 256, 1 - (3 + v * 51) / 256); } I0.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
  for (const sd of [1, -1]) { const b = P0.length / 3, SEG = 10; for (let i = 0; i <= SEG; i++) { const w = i / SEG, le = 0.1 + 0.045 * Math.sin(Math.min(1, w / 0.75) * Math.PI) - 0.1 * w * w; for (const u of [1, 0]) { P0.push(sd * (0.045 + w * 0.33), 0.165, le - (1 - u) * 0.2); N0.push(0, 1, 0); C0.push(1, 1, 1); W0.push(sd * Math.max(w, 0.001), le - (1 - u) * 0.2); U0.push(clamp(w, 0.004, 0.996), 1 - (74 + (1 - u) * 160) / 256); } if (i) { const k = b + i * 2; I0.push(k - 2, k - 1, k, k - 1, k + 1, k); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P0, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N0, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U0, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C0, 3)); g.setAttribute('aW', new THREE.Float32BufferAttribute(W0, 2)); g.setIndex(I0);
  const wing = (m, key) => { m.customProgramCacheKey = () => key; m.onBeforeCompile = (sh) => { sh.vertexShader = 'attribute vec2 aW, aF;\n' + sh.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
    if (abs(aW.x) > 0.0 && aF.x > 0.5) { float a1 = (sin(aF.y) * 1.05 + 0.12) * (0.5 + 0.5 * abs(aW.x)); objectNormal = vec3(-sign(aW.x) * sin(a1), cos(a1), 0.0); }`).replace('#include <begin_vertex>', `#include <begin_vertex>
    if (abs(aW.x) > 0.0) { float w = abs(aW.x), sg = sign(aW.x), an = sin(aF.y) * 1.05 + 0.12, y = sin(an * (0.5 + 0.5 * w)), u = clamp((uv.y - 0.0859) / 0.625, 0.0, 1.0), ph = mix(0.22, 1.75 - 0.75 * w, u), fz = 0.085 - w * 0.345; vec3 fo = vec3(sg * sin(ph) * 0.094 * (1.0 - 0.5 * w * w), 0.137 + 0.3 * fz + cos(ph) * 0.092 * (1.0 - 0.72 * w * w) + 0.02 * w, fz), op = vec3(sg * (0.045 + cos(an * (0.5 + 0.5 * w)) * w * 0.33), 0.165 + y * w * 0.33, aW.y - 0.05 * w * (0.5 - 0.5 * cos(aF.y))); transformed = mix(fo, op, aF.x); }`); }; return m; };
  let im = null, fl = null, aF = null; const o3 = new THREE.Object3D(), q0 = {}, dirV = new THREE.Vector3();
  const build = () => { fl = crit.filter((c) => c.kind === 'pig').map((c, f) => ({ c, t: -1, b: Array.from({ length: NPB }, (_, i) => { const r = (n) => tuH(f * 31.7 + i * 5.13 + n * 1.91 + 2.2); return { ds: (r(1) - 0.35) * 7, x: clamp(c.x0 * 1.5 + (r(2) - 0.5) * 3.6, -2.2, 2.2), yaw: r(3) * 6.283, ph: r(4) * 6.283, dl: r(5) * 0.28, vl: (r(6) - 0.5) * 2, up: 3.4 + r(7) * 2.6, fw: 0.5 + r(8) * 0.35, sc: 1.12 + r(9) * 0.3, wh: r(10) }; }) })); if (!fl.length) { fl = null; return; } const n = fl.length * NPB; aF = new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2); aF.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aF', aF);
    im = new THREE.InstancedMesh(g, wing(new THREE.MeshLambertMaterial({ vertexColors: true, map: ftx, alphaTest: 0.45, side: THREE.DoubleSide }), 'pigeon'), n); im.customDepthMaterial = wing(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: ftx, alphaTest: 0.45 }), 'pigeonD'); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; const col = new THREE.Color(); fl.forEach((f, k) => f.b.forEach((b, i) => { const v = b.wh > 0.8 ? 1.75 : b.wh < 0.15 ? 0.5 : 0.85 + b.wh * 0.35; im.setColorAt(k * NPB + i, col.setRGB(v, v, v * (b.wh > 0.8 ? 0.94 : 1))); })); scene.add(im); window.__flock = im; };
  FLOCK.tick = (dt, now) => { if (!im) { if (!fl && crit.length) build(); if (!im) return; } let any = false;
    fl.forEach((f, k) => { const c = f.c, ds = c.s - S.s, near = Math.abs(ds) < 95; if (c.st === 0) { if (f.t >= 0) f.t = -1; } else if (f.t < 0) { f.t = 0; for (const b of f.b) b.p = null; for (let i = 0; i < 9; i++) setTimeout(() => noiseBurst(1100 + Math.random() * 900, 0.8, 0.1, 0.05), i * 62 + Math.random() * 30); } if (f.t >= 0) f.t += dt;
      f.b.forEach((b, i) => { const n = k * NPB + i; if (!near || f.t > 4.2) { o3.scale.setScalar(0); o3.position.set(0, -999, 0); o3.updateMatrix(); im.setMatrixAt(n, o3.matrix); return; } any = true; const t = f.t - b.dl; o3.scale.setScalar(b.sc); o3.rotation.order = 'YXZ';
        if (t <= 0) { const wk = Math.sin(now * 0.7 + b.ph) * 0.25, q = at(clamp(c.s + b.ds + wk * Math.cos(b.yaw), 1, N - 2), q0), x = b.x + wk * Math.sin(b.yaw), pk = Math.pow(Math.max(0, Math.sin(now * 1.7 + b.ph * 3)), 8); o3.position.set(q.x + q.tz * x, q.y + 0.01, q.z - q.tx * x); o3.rotation.set(0.85 * pk * (0.6 + 0.4 * Math.sin(now * 17 + b.ph)), Math.atan2(q.tx, q.tz) + b.yaw + (Math.cos(now * 0.7 + b.ph) < 0 ? 0.6 : 0), 0); aF.setXY(n, 0, 0); }
        else { if (!b.p) { const q = at(clamp(c.s + b.ds, 1, N - 2), q0); b.p = new THREE.Vector3(q.x + q.tz * b.x, q.y, q.z - q.tx * b.x); b.lx = b.x; b.s = c.s + b.ds; b.y = 0; b.v = Math.max(5, S.v); b.w0 = b.ph; } const e = Math.min(1, t / 0.35), fw = (b.v * b.fw + 2) * (0.35 + 0.65 * e); b.s = Math.min(N - 3, b.s + fw * dt); b.y += b.up * (0.6 + 0.4 * e) * dt; b.lx += b.vl * (2 + t * 3) * dt; if (b.y < 5.5) b.lx = clamp(b.lx, -2.15, 2.15); const q = at(b.s, q0), nx = q.x + q.tz * b.lx, nz = q.z - q.tx * b.lx; dirV.set(nx - b.p.x, 0, nz - b.p.z); b.p.set(nx, q.y + b.y, nz); b.w0 += dt * (t < 1.6 ? 46 : 34); o3.position.copy(b.p); o3.rotation.set(-0.5 * (1 - Math.min(1, t / 3)) - 0.12, Math.atan2(dirV.x, dirV.z), -b.vl * 0.35); aF.setXY(n, Math.min(1, t / 0.12), b.w0); }
        o3.updateMatrix(); im.setMatrixAt(n, o3.matrix); }); }); im.visible = any; im.instanceMatrix.needsUpdate = true; aF.needsUpdate = true; };
}
const tmpF = {};
/* past the line: roll to a stop. A toboggan that crosses it in mid-air still has to come down (it used to hang there for the whole celebration) */
function finStep(dt) { S.finT += dt; if (S.pier) { /* last level: one more sprint along the pier, past the crowd, and off the end of it */ S.v += (17 - S.v) * Math.min(1, dt * 0.9); S.x *= 1 - Math.min(1, dt * 1.2); if (S.s + S.v * dt >= N - 3.4) { const f = S.pier; S.pier = null; f(); } } else S.v = Math.max(0, S.v - 3 * dt); S.s = Math.min(S.s + S.v * dt, N - 3); if (S.jy > 0) { S.jv -= 9.6 * dt; S.jy = Math.max(0, S.jy + S.jv * dt); if (S.jy === 0) { S.jv = 0; S.sqT = 0; thump(0.5, true); if (window.__pfx) window.__pfx.puff(sled.position.x, at(S.s, tmpF).y + 0.1, sled.position.z, 8, 0.8); } } }
/* which side of the toboggan a camera can swing past without going through a parked car: 1 or -1, and a small swing when there are cars on both */
function camSide(s, a, b) { let l = 0, r = 0; for (const c of cars) if (c.s > s - a && c.s < s + b) { if (c.side > 0) l = 1; else r = 1; } return l && r ? (S.x > 0 ? -0.35 : 0.35) : l ? -1 : r ? 1 : S.x > 0 ? -1 : 1; }
function finCam(p) { const pr = !!S.pier, k = S.resT > 0 && innerWidth < innerHeight * 0.75 ? smooth((S.finT - S.resT) / 1.1) : 0, e = smooth(S.finT / (pr ? 2.3 : 3.2)), f = -4.7 + e * (pr ? 9.4 : 11.2) - k * 1.9, h = 3.3 + Math.sin(e * Math.PI) * 0.5 - e * 1.5 - k * 0.25 + Math.sin(S.finT * 0.8) * 0.06, lat = clamp(S.x + (S.finSd || 1) * Math.sin(e * Math.PI) * 1.9 + (pr ? Math.sign(S.finSd || 1) * e * 2.35 : Math.sin(Math.max(0, S.finT - 3.2) * 0.32) * 1.2), pr ? -2.35 : -2.1, pr ? 2.35 : 2.1), c = at(clamp(S.s + f, 0, N - 3), tmpF);
  { const ov = pr ? S.s + f - (N - 3) : 0; if (ov > 0) { c.x += c.tx * ov; c.z += c.tz * ov; } } /* on the pier the camera may be out over the water ahead of them */
  const ad = Math.abs(clamp(S.s + f, 0, N - 3) - CB), hh = ad < 3.5 ? Math.min(h, 2.45 + ad * 0.25) : h; // pass under the CHEGADA banner, never through it
  camera.position.set(c.x + c.tz * lat, p.y + hh, c.z - c.tx * lat); if (pr) { /* the last seconds before the jump: from in front of them it swings wide round the side, out over the wall, to where the jump is watched from (it used to cut straight back through the riders) */ const u = smooth(clamp(1 - (N - 3.4 - S.s) / Math.max(6, S.v) / 2.1, 0, 1)); S.pcam = u > 0; /* only a low wall here, so nothing to keep the camera inside of */ if (u > 0) { const cx = p.x + p.tz * S.x, cz = p.z - p.tx * S.x, dx = camera.position.x - cx, dz = camera.position.z - cz, a = dx * p.tx + dz * p.tz, b = dx * p.tz - dz * p.tx, r = Math.hypot(a, b), th = Math.atan2(b, a), t2 = th + (2.42 - th) * u, r2 = r + (6.66 - r) * u + Math.sin(u * Math.PI) * 0.5, A = Math.cos(t2) * r2, B = Math.sin(t2) * r2; camera.position.set(cx + p.tx * A + p.tz * B, p.y + hh + (2.4 - hh) * u + Math.sin(u * Math.PI) * 0.7, cz + p.tz * A - p.tx * B); } } const e2 = smooth(S.finT / 0.9); pv.set(p.x + p.tz * S.x + p.tx * 7.4 * (1 - e2), p.y + 0.95 * e2 + (pr ? e * 0.5 : 0) - p.slope * 7.4 * (1 - e2), p.z - p.tx * S.x + p.tz * 7.4 * (1 - e2)); camera.lookAt(pv);
  /* results: on a phone the card takes the lower two thirds, so the picture slides up and the riders stay in view above it (there used to be a painted postcard in place of the street) */
  if (k > 0) { camera.setViewOffset(innerWidth, innerHeight, 0, innerHeight * 0.285 * k, innerWidth, innerHeight); S.vo = 1; } }
// finish arch + confetti
/* v60: the finish is a festa arch as they build them for the arraial: two painted masts and a bow, bound in laurel and paper flowers, strung with bulbs, with a cloth banner that moves in the wind (was a flat red board on two white sticks) */
{ const p = at(LEN, {}), grp = new THREE.Group(), cv = document.createElement('canvas'); cv.width = 1536; cv.height = 320; const g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, '#b52a20'); gr.addColorStop(1, '#8f1c17'); const paint = () => { g.fillStyle = gr; g.fillRect(0, 0, 1536, 320);
  for (let y = 0; y < 320; y += 2) { g.fillStyle = 'rgba(' + (y % 4 ? '0,0,0' : '255,220,190') + ',.05)'; g.fillRect(0, y, 1536, 1); } for (let x = 0; x < 1536; x += 3) { g.fillStyle = 'rgba(0,0,0,.035)'; g.fillRect(x, 0, 1, 320); }
  for (let i = 0; i < 48; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#efe7d4' : '#201d1c'; g.fillRect(i * 32, 256 + j * 32, 32, 32); }
  g.strokeStyle = '#e9c877'; g.lineWidth = 6; g.strokeRect(20, 18, 1496, 218); g.lineWidth = 2; g.strokeRect(32, 30, 1472, 194); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 150px Playfair,Georgia,serif'; g.fillStyle = 'rgba(40,8,6,.55)'; g.fillText('CHEGADA', 773, 137); g.fillStyle = '#f7dfa0'; g.fillText('CHEGADA', 768, 131);
  for (const x of [210, 1326]) { g.save(); g.translate(x, 128); g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 24 : 58, a = k * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.restore(); } }; paint();
  const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; if (document.fonts && document.fonts.load) document.fonts.load('900 150px Playfair').then(() => { paint(); t.needsUpdate = true; }, () => {}); t.anisotropy = maxAniso; const cg = new THREE.PlaneGeometry(4.7, 0.98, 36, 6);
  for (const r of [0, 1]) { const cm = new THREE.MeshLambertMaterial({ map: t, color: 0xb4b0ac, emissive: 0x6c5850, emissiveMap: t }) /* lit by its own bulbs as well, so it does not go dark when a street lamp drops behind */; cm.customProgramCacheKey = () => 'festcloth' + r; cm.onBeforeCompile = (sh) => { sh.uniforms.gT = GT; sh.vertexShader = 'uniform float gT; varying float vWv;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  { float wx = position.x * ${r ? '-1.0' : '1.0'}, dn = 0.5 - uv.y, sag = 1.0 - pow(abs(position.x) / 2.35, 2.0), w = sin(wx * 2.1 + gT * 2.3) * 0.6 + sin(wx * 4.7 - gT * 3.4 + uv.y * 2.0) * 0.28; vWv = cos(wx * 2.1 + gT * 2.3) * 0.6 + cos(wx * 4.7 - gT * 3.4 + uv.y * 2.0) * 0.6; transformed.y -= sag * 0.16; transformed.z += ${r ? '-1.0' : '1.0'} * w * (0.03 + 0.11 * (1.0 - uv.y)); }`); sh.uniforms.gSun = GSUN; sh.fragmentShader = 'varying float vWv; uniform float gSun;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  float wv = 1.0 + 0.17 * vWv; diffuseColor.rgb *= wv * mix(0.42, 1.0, gSun);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance *= wv * mix(3.6, 1.0, gSun); /* at night the arch bulbs do most of the lighting, so the cloth keeps one even red */'); };
    const m = new THREE.Mesh(cg, cm); m.rotation.y = r ? Math.PI : 0; m.position.y = 4.08; m.castShadow = !r; grp.add(m); }
  const pc = document.createElement('canvas'); pc.width = 64; pc.height = 256; const g2 = pc.getContext('2d'); g2.fillStyle = '#e9e1cf'; g2.fillRect(0, 0, 64, 256); g2.fillStyle = '#a5281f'; for (let k = -2; k < 5; k++) { g2.beginPath(); g2.moveTo(0, k * 64); g2.lineTo(64, k * 64 + 64); g2.lineTo(64, k * 64 + 96); g2.lineTo(0, k * 64 + 32); g2.fill(); } for (let k = 0; k < 90; k++) { g2.fillStyle = 'rgba(60,45,35,' + (0.05 + 0.2 * tuH(k * 3.3)) + ')'; g2.fillRect(tuH(k * 1.7) * 64, tuH(k * 2.9) * 256, 1 + tuH(k) * 3, 2 + tuH(k * 5.1) * 14); } const pt = new THREE.CanvasTexture(pc); pt.encoding = THREE.sRGBEncoding; pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(1, 4); const pm = new THREE.MeshLambertMaterial({ map: pt });
  const PX = 2.52, PH = 4.55, RISE = 0.75, path = (u) => { const L1 = PH, L2 = 5.5, T = L1 * 2 + L2, d = u * T; if (d < L1) return [-PX, d, 0, 1]; if (d > L1 + L2) return [PX, T - d, 0, -1]; const k = (d - L1) / L2, a = Math.PI * k; return [-PX * Math.cos(a), PH + RISE * Math.sin(a), Math.sin(a), Math.cos(a) * 0.4]; };
  for (const x of [-PX, PX]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, PH, 12), pm); m.position.set(x, PH / 2, 0); m.castShadow = true; grp.add(m); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.34, 14), basaltMat); st.position.set(x, 0.12, 0); st.castShadow = true; grp.add(st); }
  { const pts = []; for (let k = 0; k <= 24; k++) { const a = Math.PI * k / 24; pts.push(new THREE.Vector3(-PX * Math.cos(a), PH + RISE * Math.sin(a), 0)); } const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.045, 8), pm); m.castShadow = true; grp.add(m); }
  /* greenery and flowers: small folded cards, one draw for each kind */
  const lc = document.createElement('canvas'); lc.width = lc.height = 128; const g3 = lc.getContext('2d'); for (let k = 0; k < 9; k++) { g3.save(); g3.translate(64, 118); g3.rotate((k - 4) * 0.33); const len = 100 - Math.abs(k - 4) * 9, l2 = g3.createLinearGradient(-9, 0, 9, 0); l2.addColorStop(0, '#2f5a28'); l2.addColorStop(0.48, '#5f8f45'); l2.addColorStop(0.52, '#cfe0a0'); l2.addColorStop(0.56, '#4c7d38'); l2.addColorStop(1, '#274a22'); g3.fillStyle = l2; g3.beginPath(); g3.moveTo(0, 0); g3.quadraticCurveTo(-17, -len * 0.55, 0, -len); g3.quadraticCurveTo(17, -len * 0.55, 0, 0); g3.fill(); g3.restore(); }
  const fc = document.createElement('canvas'); fc.width = fc.height = 128; const g4 = fc.getContext('2d'); for (let ring = 0; ring < 4; ring++) for (let k = 0; k < 9 - ring; k++) { const a = k / (9 - ring) * 6.283 + ring * 0.5, r = 42 - ring * 12, sh = 0.62 + ring * 0.12; g4.fillStyle = 'rgb(' + [255, 255, 255].map((v) => (v * sh) | 0) + ')'; g4.beginPath(); g4.ellipse(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 20 - ring * 2.6, 15 - ring * 2, a, 0, 6.3); g4.fill(); g4.strokeStyle = 'rgba(0,0,0,.16)'; g4.lineWidth = 1.5; g4.stroke(); } g4.fillStyle = '#ffe9a0'; g4.beginPath(); g4.arc(64, 64, 8, 0, 6.3); g4.fill();
  const card = (cvs, n, size, cols, spread, pick) => { const tx = new THREE.CanvasTexture(cvs); tx.encoding = THREE.sRGBEncoding; const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshLambertMaterial({ map: tx, alphaTest: 0.5, side: THREE.DoubleSide, emissive: 0x0d0d0a }), n), o = new THREE.Object3D(), c = new THREE.Color(); for (let k = 0; k < n; k++) { const h = (q) => tuH(k * 2.31 + q * 7.7 + n), q = path(pick(k, h)), a = h(1) * 6.283, r = spread * (0.55 + 0.45 * h(2)), up = Math.abs(q[2]) < 0.01; o.position.set(q[0] + (up ? Math.cos(a) * r : 0), q[1] + (up ? 0 : Math.cos(a) * r), Math.sin(a) * r); if (cvs === lc) o.rotation.set((h(3) - 0.5) * 1.6, a, (h(4) - 0.5) * 3.4); else { o.lookAt(o.position.x + (up ? Math.cos(a) : (h(3) - 0.5)), o.position.y + (up ? (h(3) - 0.5) * 0.8 : Math.cos(a) * 0.6), o.position.z + Math.sin(a) * 1.4 + (h(4) - 0.5) * 0.3); } const z = size * (0.7 + 0.6 * h(5)); o.scale.set(z, z, z); o.updateMatrix(); m.setMatrixAt(k, o.matrix); c.setHex(cols[(h(6) * cols.length) | 0]).convertSRGBToLinear().multiplyScalar(0.8 + 0.4 * h(8)); m.setColorAt(k, c); } m.frustumCulled = false; m.castShadow = cvs === lc; m.receiveShadow = true; grp.add(m); return m; };
  card(lc, 620, 0.3, [0xffffff, 0xd8e6b8, 0xb9cf9a, 0xeef2c8], 0.13, (k, h) => Math.pow(h(9), 0.92)); card(fc, 190, 0.2, [0xd62f3a, 0xf0b429, 0xf4f0e6, 0xe2589a, 0xf07f2c, 0x5a7fd0], 0.2, (k) => (k + 0.5) / 190);
  { const nb = 44, bp = new Float32Array(nb * 3), bc = new Float32Array(nb * 3), C = [[1, .62, .22], [1, .3, .22], [.35, .85, .5], [.4, .6, 1], [1, .85, .5]]; for (let k = 0; k < nb; k++) { const q = path(0.12 + 0.76 * (k + 0.5) / nb), up = Math.abs(q[2]) < 0.01; bp.set([q[0] * (up ? 0.93 : 1), q[1] - (up ? 0 : 0.2), k % 2 ? 0.17 : -0.17], k * 3); bc.set(C[k % C.length], k * 3); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(bp, 3)); bg.setAttribute('color', new THREE.BufferAttribute(bc, 3)); const mkP = (size, op, add) => { const m = new THREE.Points(bg, new THREE.PointsMaterial({ size, map: DOT, transparent: true, opacity: op, vertexColors: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false })); m.frustumCulled = false; m.renderOrder = 4; grp.add(m); return m; }; mkP(0.11, 1, false); mkP(0.42, 0.15, true); }
  grp.position.set(p.x, p.y, p.z); grp.rotation.y = Math.atan2(-p.tx, -p.tz); scene.add(grp); window.__arch = grp; }
const CONF = 420, confG = new THREE.BufferGeometry(), confP = new Float32Array(CONF * 3), confV = new Float32Array(CONF * 3), confC = new Float32Array(CONF * 3);
{ const cols = [[1, .82, .2], [1, .25, .3], [.2, .8, .5], [.3, .6, 1], [1, 1, 1], [1, .5, .8]]; for (let i = 0; i < CONF; i++) { const c = cols[i % cols.length]; confC.set(c, i * 3); } }
confG.setAttribute('position', new THREE.BufferAttribute(confP, 3)); confG.setAttribute('color', new THREE.BufferAttribute(confC, 3));
const confM = new THREE.Points(confG, new THREE.PointsMaterial({ size: 0.125, vertexColors: true, fog: false }));
{ /* v60: slips of paper that turn over as they fall, bright on one side and shaded on the other (they were round dots, which read as blurred lights close to the camera) */ const ph = new Float32Array(CONF); for (let i = 0; i < CONF; i++) ph[i] = Math.random(); confG.setAttribute('ph', new THREE.BufferAttribute(ph, 1)); const m = confM.material; m.customProgramCacheKey = () => 'confpaper'; m.onBeforeCompile = (sh) => { sh.uniforms.gT = GT;
  sh.vertexShader = 'attribute float ph; uniform float gT; varying vec3 vP;\n' + sh.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\n  vP = vec3(ph * 6.283 + gT * (ph * 5.0 - 2.5), ph * 91.0 + gT * (4.0 + fract(ph * 17.0) * 6.0), -mvPosition.z);');
  sh.fragmentShader = 'varying vec3 vP;\n' + sh.fragmentShader.replace('#include <map_particle_fragment>', 'if (vP.z < 1.1) discard; { float c = cos(vP.x), s = sin(vP.x), f = cos(vP.y); vec2 q = mat2(c, -s, s, c) * (gl_PointCoord - 0.5); if (abs(q.x) > 0.27 || abs(q.y) > 0.05 + 0.37 * abs(f)) discard; diffuseColor.rgb *= 0.78 + 0.34 * f; }'); }; } confM.frustumCulled = false; confM.visible = false; scene.add(confM);
function confettiStart() { for (let i = 0; i < CONF; i++) { const q = at(CB + 1 + Math.random() * 24, tmpF), lat = (Math.random() - 0.5) * 5; confP[i * 3] = q.x + q.tz * lat; confP[i * 3 + 1] = q.y + 2.5 + Math.random() * 6; confP[i * 3 + 2] = q.z - q.tx * lat; confV[i * 3] = (Math.random() - 0.5) * 1.6; confV[i * 3 + 1] = 2 + Math.random() * 3.5; confV[i * 3 + 2] = (Math.random() - 0.5) * 1.6; } confM.visible = true; }
function confettiStep(dt) { if (!confM.visible) return; for (let i = 0; i < CONF; i++) { const j = i * 3; confV[j + 1] = Math.max(-1.3, confV[j + 1] - 5 * dt); confP[j] += (confV[j] + Math.sin(S.finT * 5 + i) * 0.6) * dt; confP[j + 1] += confV[j + 1] * dt; confP[j + 2] += (confV[j + 2] + Math.cos(S.finT * 4 + i) * 0.6) * dt; } confG.attributes.position.needsUpdate = true; }
const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
function orbitCam(p, th, dist, hgt, e) { const bx = -p.tx, bz = -p.tz, c = Math.cos(th), s = Math.sin(th), dx = bx * c - bz * s, dz = bx * s + bz * c, sx = p.x + p.tz * S.x, sz = p.z - p.tx * S.x;
  camera.position.set(sx + dx * dist, p.y + hgt, sz + dz * dist); pv.set(sx + p.tx * 7.4 * e, p.y + 1.0 * (1 - e) - p.slope * 7.4 * e, sz + p.tz * 7.4 * e); camera.lookAt(pv); }
const TI = 3.4; S.home = true;
function introStep(dt) { const t0 = S.introT; S.introT += dt; const cue = (t, s) => { if (t0 < t && S.introT >= t) { let d = $('cnt'); if (d) d.remove(); d = document.createElement('div'); d.id = 'cnt'; d.textContent = s; document.body.appendChild(d); setTimeout(() => d.remove(), 900); blip(440, 0.25, 0.16, 'triangle'); } };
  cue(0.55, '3'); cue(1.5, '2'); cue(2.45, '1');
  if (S.introT >= TI) { if ($('cnt')) $('cnt').remove(); S.state = 'run'; S.v = 5; popText('VAI!', '#7dffb0'); blip(880, 0.5, 0.2, 'triangle'); setTimeout(() => { if (S.state === 'run') coachStart(); }, 900); } }
addEventListener('pointerdown', () => { if (S.state === 'intro' && S.introT > 0.5) { S.introT = Math.max(S.introT, TI - 0.1); } });
function homeCam(t) { const d = 26 + Math.sin(t * 0.13) * 6; camera.position.set(CC.ax + CC.ux * d - CC.sx * 7, CC.ay + CC.uy * d + 1.5 + Math.sin(t * 0.4) * 0.3, CC.az + CC.uz * d - CC.sz * 7);
  pv.set(camera.position.x + CC.ux * 100 + CC.sx * (52 + Math.sin(t * 0.21) * 10), camera.position.y - 24, camera.position.z + CC.uz * 100 + CC.sz * (52 + Math.sin(t * 0.21) * 10)); camera.lookAt(pv); camera.fov = 78; camera.updateProjectionMatrix(); }
/* v60: the countdown opens on your riders' faces, then the camera swings past the toboggan and settles behind it exactly where the run begins (it was a small nudge seen from behind) */
function introCam(p) { const e = smooth((S.introT - 0.75) / (TI - 0.8)), f = 5.0 - e * 9.7, e2 = smooth((S.introT - 1.75) / (TI - 1.8)), a = 7.4 * e2, lat = clamp(S.x + (S.inSd = S.introT < 0.1 || !S.inSd ? camSide(S.s, 7, 8) : S.inSd) * (Math.sin(e * Math.PI) * 1.9 + (1 - e) * 0.7), -2.15, 2.15);
  camera.position.set(p.x + p.tx * f + p.tz * lat, p.y + 1.75 + e * 1.55 + Math.sin(e * Math.PI) * 0.45 - p.slope * Math.max(0, f) * 0.8, p.z + p.tz * f - p.tx * lat); pv.set(p.x + p.tz * S.x + p.tx * a, p.y + 0.95 * (1 - e2) - p.slope * a, p.z - p.tx * S.x + p.tz * a); camera.lookAt(pv); }
// unlocks: outfits after 5 finished runs, toboggan styles after 10

const LS = (k, v) => { try { if (v === undefined) return +localStorage.getItem(k) || 0; localStorage.setItem(k, v); } catch (_) {} return 0; };
// v27 wardrobe + garage: [name, colour (null = as made), price]
const SHIRT = [['Original', null, 0], ['Sky', 0x8fb8e6, 0], ['Linen', 0xf2efe6, 0], ['Garden', 0x2f6a4a, 60], ['Festa', 0xb83232, 90], ['Sunshine', 0xf2c14e, 120], ['Bananeira', 0x7fb23a, 160], ['Navy', 0x26345e, 200], ['Black tie', 0x24262a, 300]];
const DRESS = [['Original', null, 0], ['Coral', 0xe07a66, 0], ['Sea', 0x5fb3c9, 0], ['Hibiscus', 0xd83a6a, 60], ['Lemon', 0xf5d24a, 90], ['Lavender', 0x9a86d6, 120], ['Emerald', 0x1f8a5a, 160], ['Midnight', 0x1d2547, 200], ['Pearl', 0xf7f3ea, 300]];
const WICK = [['Classic', null, 0], ['Honey', { m: [1.18, 1.0, 0.66] }, 0], ['Walnut', { m: [0.5, 0.44, 0.4] }, 100], ['Whitewash', { w: 0.82 }, 150], ['Cherry', { m: [1.12, 0.55, 0.5] }, 200], ['Forest', { m: [0.55, 0.92, 0.55] }, 200], ['Ocean', { m: [0.55, 0.82, 1.22] }, 300], ['Gold', { m: [1.28, 1.1, 0.48] }, 500]];
const RID = [['Sofia', 'sofia', 0, 35, 'Olá! 👋', 0.95], ['Ricardo', 'ricardo', 0, 40, 'Bora lá! 👍', 1.0], ['Matilde', 'matilde', 0, 25, 'Vamos! ✌️', 0.93], ['Agostinho', 'agostinho', 0, 68, 'Devagar... ou não! 😄', 0.97],
  ['Tomás', 'tomas', 60, 30, 'Toca aqui! 🙌', 1.02], ['Amélia', 'amelia', 120, 70, 'Com cuidado, filho! 😘', 0.9]];
const FAB = (f) => ({ f });
SHIRT.push(['Madeira stripe', FAB('madeira'), 150], ['Azulejo', FAB('azulejo'), 150], ['Sailor', FAB('sailor'), 150], ['Banana leaf', FAB('banana'), 180], ['Stars', FAB('stars'), 220]);
DRESS.push(['Bordado', FAB('bordado'), 150], ['Hibiscus', FAB('hibiscus'), 150], ['Azulejo', FAB('azulejo'), 150], ['Madeira stripe', FAB('madeira'), 180], ['Stars', FAB('stars'), 220]);
const BOT = [['Original', null, 0], ['Sand', 0xd9c9a3, 0], ['Denim', 0x4a6a94, 0], ['White', 0xf4f1ea, 40], ['Olive', 0x6b7340, 60], ['Terracotta', 0xb5593a, 90], ['Navy', 0x232f52, 120], ['Charcoal', 0x33363b, 160], ['Rose', 0xd98aa0, 200], ['Madeira stripe', FAB('madeira'), 250]];
const SHOE = [['Original', null, 0], ['White', 0xf2f0ea, 0], ['Tan', 0xa87545, 0], ['Black', 0x1e1f22, 40], ['Red', 0xc0302c, 80], ['Blue', 0x2f62b8, 80], ['Gold', 0xd9a520, 300]];
const HAIR = [['Original', null, 0], ['Black', 0x1c1a19, 0], ['Brown', 0x5a3a26, 0], ['Chestnut', 0x8a4b2a, 30], ['Blonde', 0xd9b56a, 60], ['Ginger', 0xc9622a, 60], ['Silver', 0xc9c9cc, 60], ['Pink', 0xe86aa6, 150], ['Blue', 0x3a7bd5, 150], ['Green', 0x3aa86a, 150]];
const HAT = [['No hat', null, 0], ['Straw boater', 'boater', 0], ['Sun hat', 'sun', 40], ['Flat cap', 'flat', 60], ['Cap', 'cap', 60], ['Flower crown', 'flowers', 120], ['Barrete de orelhas', 'barrete', 150], ['Carapuça', 'carapuca', 200], ['Santa hat', 'santa', 250]];
const MASK = [['No mask', null, 0], ['Your photo', 'photo', 0], ['Clown', 'clown', 80], ['Dog', 'dog', 80], ['Cat', 'cat', 80], ['Bull', 'bull', 120], ['Carnival', 'carnival', 150]]; window.__mkPre = MASK.filter((m) => m[1] && m[1] !== 'photo').map((m) => { const i = new Image(); i.src = 'textures/mk_' + m[1] + '.webp'; return i; }); const BUILD = [['Regular', 1, 0], ['Slim', 0.88, 0], ['Solid', 1.12, 0], ['Stout', 1.25, 0], ['Mighty', 1.4, 0]];
const CUSH = [['Original', null, 0], ['Crimson', 0xb5303a, 0], ['Navy', 0x27365e, 40], ['Emerald', 0x1f7a55, 60], ['Mustard', 0xd9a62e, 60], ['Bordado', FAB('bordado'), 150], ['Azulejo', FAB('azulejo'), 150], ['Hibiscus', FAB('hibiscus'), 180], ['Madeira stripe', FAB('madeira'), 220], ['Stars', FAB('stars'), 250]];
const THROW = [['No throw', null, 0], ['Cream wool', 0xe9e2d0, 40], ['Red wool', 0xa83232, 60], ['Madeira stripe', FAB('madeira'), 120], ['Bordado', FAB('bordado'), 150], ['Azulejo', FAB('azulejo'), 150], ['Sailor', FAB('sailor'), 150], ['Banana leaf', FAB('banana'), 180]];
const RUN = [['Original', null, 0], ['Dark oak', { m: [0.55, 0.5, 0.45] }, 40], ['Black', { m: [0.25, 0.25, 0.28] }, 80], ['Red', { c: 0xb02a2a }, 100], ['Blue', { c: 0x2a5fb0 }, 100], ['White', { c: 0xe8e4da }, 120], ['Gold', { c: 0xd9a520 }, 400]];
const UPG = [['Greased runners', 'mtUpG', 'Tallow on the runners. Faster off the line and out of corners.', '🛢️'], ['Aero prow', 'mtUpA', 'A lower, smoother nose cuts the wind. Higher top speed.', '💨'], ['Ballast', 'mtUpW', 'Weight set low. Holds its line in bends and shrugs off knocks, but brakes a touch slower.', '⚓'], ['Reinforced frame', 'mtUpS', 'Thicker willow and steel pins. Takes less damage.', '🔩'], ['Steering ropes', 'mtUpH', 'Tighter ropes. Sharper steering.', '🪢'], ['Carreiro boots', 'mtUpB', 'Fresh rubber soles. Stronger braking.', '🥾']];
const UPC = [250, 600, 1500], BAYC = [0, 1500, 3000];
{ const up = (p) => p ? Math.round(p * 2 / 10) * 10 : 0; for (const arr of [SHIRT, DRESS, WICK, BOT, SHOE, HAIR, HAT, MASK, CUSH, THROW, RUN]) for (const it of arr) it[2] = up(it[2]); RID.forEach((r) => { if (r[2]) r[2] = r[2] < 100 ? 600 : 1200; }); }
window.__tot = () => { let t = 0; for (const arr of [SHIRT, DRESS, WICK, BOT, SHOE, HAIR, HAT, MASK, CUSH, THROW, RUN, RID]) for (const it of arr) t += it[2] || 0; return [t, UPC.reduce((a, b) => a + b, 0) * UPG.length, BAYC[1] + BAYC[2]]; };
const bay = () => LS('mtBay') % 3, GK = (k) => k + (bay() ? '_' + bay() : '');
const UG = window.__UG = { g: 0, a: 0, w: 0, s: 0, h: 0, b: 0 };
const upLoad = () => { UG.g = LS('mtUpG'); UG.a = LS('mtUpA'); UG.w = LS('mtUpW'); UG.s = LS('mtUpS'); UG.h = LS('mtUpH'); UG.b = LS('mtUpB'); };
const ridA = () => { const v = LS('mtRA'); return v ? (v - 1) % RID.length : 1; }, ridB = () => { const v = LS('mtRB'); return v ? (v - 1) % RID.length : 0; };
const eqGet = (key, arr) => key === 'mtRA' ? ridA() : key === 'mtRB' ? ridB() : LS(key) % arr.length;
const eqSet = (key, cur) => { if (key === 'mtRA') { if (ridB() === cur) LS('mtRB', ridA() + 1); LS('mtRA', cur + 1); } else if (key === 'mtRB') { if (ridA() === cur) LS('mtRA', ridB() + 1); LS('mtRB', cur + 1); } else LS(key, cur); };
const RP = window.__RP = { kt: 1.2, kr: 0.62, sx: 0.238, sy: 0.2, st: 0.61, sb: -0.18, sz: -0.25, sat: 40, y0: 0.3, y1: 0.8 };
const dStars = (d) => { let s = 0, n = 0; CRS.forEach((c, i) => { if (c[4].d === d) { n++; let m = LS('mtG' + i), p = 0; while (m) { p += m & 1; m >>= 1; } s += p || LS('mtS' + i); } }); return [s, Math.ceil(n * 2.4), n]; };
const GATE = () => { for (let d = 0; d < 5; d++) { const last = CRS.findIndex((c) => c[4].d === d + 1) - 1, q = dStars(d); if (q[0] < q[1]) return { d, last, s: q[0], need: q[1] }; } return null; }; window.__gate = GATE;
/* v60: one shared fade between the menus and the run, so no screen change is a hard cut; it also swallows double taps */
const curtain = (() => { const el = document.createElement('div'); el.id = 'curt'; el.style.cssText = 'position:fixed;inset:0;z-index:96;background:#0b1230;opacity:0;pointer-events:none;transition:opacity .2s ease'; document.body.appendChild(el); let busy = false; return (fn) => { if (busy) return; busy = true; el.style.pointerEvents = 'auto'; el.style.opacity = '1'; setTimeout(() => { try { fn(); } finally { setTimeout(() => { el.style.transitionDuration = '.34s'; el.style.opacity = '0'; el.style.pointerEvents = 'none'; setTimeout(() => { el.style.transitionDuration = '.2s'; busy = false; }, 340); }, 140); } }, 210); }; })();
const leaveTo = (sec) => curtain(() => { if (window.__pause) window.__pause(false); window.__homeSec = sec; homeBtn.click(); S.home = true; });
window.__play = (i) => { i = Math.max(0, Math.min(i, CRS.length - 1)); if (CRS[i][4].d !== DI || (i === CRS.length - 1) !== GD) { LS('mtCrs', i); LS('mtGo', 1); { const fin = i === CRS.length - 1, nm = fin ? 'The Sea' : window.__DIST[CRS[i][4].d], d = fin ? 5 : CRS[i][4].d, fr = GD ? 'Funchal' : window.__DIST[DI]; try { sessionStorage.setItem('mtTrav', JSON.stringify({ n: nm, d, f: fr })); } catch (_) {} if (window.__trav) window.__trav(nm, d, fr); } setTimeout(() => { try { location.hash = ''; } catch (_) {} location.reload(); }, 650); return; } curtain(() => { setCourse(i); if (window.__go) window.__go('home'); start(); }); };
const CHT = () => LS('mtCheat') === 1, UNL = () => { if (CHT()) return 999; const g = GATE(); return g ? Math.min(LS('mtUnl'), g.last) : LS('mtUnl'); }, ownR = (k, i, arr) => arr[i][2] === 0 || ((LS(k) >> i) & 1) === 1, own = (k, i, arr) => CHT() || ownR(k, i, arr);
window.__ac = (pv) => applyCust(pv);
function applyCust(pv) { pv = pv || {}; const P = (pk, key, arr) => arr[pv[pk] != null ? pv[pk] : eqGet(key, arr)][1];
  const top = { A: P('s', 'mtShirt', SHIRT), B: P('d', 'mtDress', DRESS) }; upLoad();
  man.topM.color.setHex(typeof top.A === 'number' ? top.A : 0x8fa6c4); woman.topM.color.setHex(typeof top.B === 'number' ? top.B : 0xd9846e);
  const side = (w) => ({ top: top[w], bot: P('bo' + w, 'mtBot' + w, BOT), shoe: P('sh' + w, 'mtShoe' + w, SHOE), hair: P('ha' + w, 'mtHair' + w, HAIR), hat: P('ht' + w, 'mtHat' + w, HAT), mask: P('mk' + w, 'mtMask' + w, MASK), build: P('bu' + w, 'mtBld' + w, BUILD) });
  if (window.__uiRefresh) window.__uiRefresh(); if (window.__seat) return window.__seat({ a: pv.a != null ? pv.a : ridA(), b: pv.b != null ? pv.b : ridB(), A: side('A'), B: side('B'), wick: P('w', GK('mtWick'), WICK), cush: P('cu', GK('mtCush'), CUSH), thr: P('th', GK('mtThrow'), THROW), run: P('ru', GK('mtRun'), RUN) }); }
{ const m = location.hash.match(/runs=(\d+)/); if (m) LS('mtRuns', +m[1]); const c = location.hash.match(/coins=(\d+)/); if (c) LS('mtCoins', +c[1]); } applyCust();
const homeBtn = document.createElement('button'); homeBtn.id = 'toHome'; homeBtn.textContent = 'Home'; homeBtn.style.display = 'none'; hud.go.insertAdjacentElement('afterend', homeBtn);
function setCourse(i) { CI = i; CA = CRS[i][1]; CB = CRS[i][2]; S.diff = CRS[i][3]; LS('mtCrs', i); const p = at(CB, {}); if (window.__arch) { window.__arch.position.set(p.x, p.y, p.z); window.__arch.rotation.y = Math.atan2(-p.tx, -p.tz); }
  for (const [m, ds, lat] of finBB) { const q = at(CB + ds, {}); m.position.set(q.x + q.tz * lat, q.y, q.z - q.tx * lat); m.userData.s = CB + ds; if (m.userData.rep) repPut(m); } renderCrs(); }
function SI(n) { n = n | 0; let h = ''; for (let k = 0; k < 3; k++) h += '<img class="si" src="ui/l46_star' + (k < n ? 1 : 0) + '.webp">'; return h; }
function renderCrs() { if (window.__lvRender) window.__lvRender(); }
homeBtn.addEventListener('click', () => { if (window.__tod) window.__tod('day'); S.home = true; S.fin = false; S.pier = null; S.state = 'ready'; /* v60: the run stops when you leave it */ hud.ov.classList.add('hide'); homeBtn.style.display = 'none'; hud.ovTitle.style.color = ''; renderCrs(); applyCust(); reset(); });
{ const m = location.hash.match(/unl=(\d+)/); if (m) LS('mtUnl', +m[1]); const c = location.hash.match(/crs=(\d+)/); { let ci = c ? +c[1] : Math.min(LS('mtCrs'), UNL(), CRS.length - 1); if (GD) ci = CRS.length - 1; else { if (CRS[ci][4].d !== DI) ci = CRS.findIndex((q) => q[4].d === DI); if (ci === CRS.length - 1) ci--; } setCourse(ci); } if (/[#,]s=\d+/.test(location.hash) && !c) { CA = 0; CB = LEN; } }
let animT = 0, pushAmt = 0, pushHold = 0, sRoll = 0, sPitch = 0, sSlip = 0, airK = 0;
// v58 mini route map, top right: the level's road drawn top (start) to bottom (finish), gold where you have been, a dot for the toboggan
{ const mc = document.createElement('canvas'), MW = 64, MH = 92, dp = Math.min(3, window.devicePixelRatio || 1); mc.id = 'mini'; mc.width = MW * dp; mc.height = MH * dp; document.body.appendChild(mc); const g = mc.getContext('2d'); let key = '', pts = null;
  const build = () => { const a = Math.max(0, CA | 0), b = Math.min(N - 2, CB | 0), dx = px[b] - px[a], dz = pz[b] - pz[a], r = Math.atan2(dx, dz), c = Math.cos(r), sn = Math.sin(r), raw = []; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const st = Math.max(1, ((b - a) / 90) | 0);
    for (let i = a; ; i += st) { if (i > b) i = b; const X = (px[i] - px[a]) * c - (pz[i] - pz[a]) * sn, Y = (px[i] - px[a]) * sn + (pz[i] - pz[a]) * c; raw.push([X, Y, i]); x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); if (i === b) break; }
    const pad = 11, k = Math.min((MW - pad * 2) / Math.max(1, x1 - x0), (MH - pad * 2) / Math.max(1, y1 - y0)), ox = (MW - (x1 - x0) * k) / 2, oy = (MH - (y1 - y0) * k) / 2; pts = raw.map((q) => [ox + (q[0] - x0) * k, oy + (q[1] - y0) * k, q[2]]); };
  const line = (n, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < n; i++) g[i ? 'lineTo' : 'moveTo'](pts[i][0], pts[i][1]); g.stroke(); };
  setInterval(() => { if (S.state !== 'run' && S.state !== 'ready') return; const k2 = CA + '_' + CB; if (k2 !== key) { key = k2; build(); } g.setTransform(dp, 0, 0, dp, 0, 0); g.clearRect(0, 0, MW, MH); line(pts.length, 'rgba(0,0,0,.35)', 6); line(pts.length, 'rgba(255,255,255,.92)', 3);
    let n = 0; while (n < pts.length - 1 && pts[n + 1][2] <= S.s) n++; const A = pts[n], B = pts[Math.min(pts.length - 1, n + 1)], f = B[2] > A[2] ? Math.max(0, Math.min(1, (S.s - A[2]) / (B[2] - A[2]))) : 0, X = A[0] + (B[0] - A[0]) * f, Y = A[1] + (B[1] - A[1]) * f;
    if (n > 0) { g.strokeStyle = '#ffc23d'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= n; i++) g[i ? 'lineTo' : 'moveTo'](pts[i][0], pts[i][1]); g.lineTo(X, Y); g.stroke(); }
    const E = pts[pts.length - 1]; g.fillStyle = '#fff'; g.fillRect(E[0] - 4, E[1] - 4, 8, 8); g.fillStyle = '#111'; g.fillRect(E[0] - 4, E[1] - 4, 4, 4); g.fillRect(E[0], E[1], 4, 4);
    if (RACE.gs > 0 && Math.abs(RACE.gs - S.s) > 4) { let m = 0; while (m < pts.length - 1 && pts[m + 1][2] <= RACE.gs) m++; g.fillStyle = 'rgba(20,24,40,.55)'; g.strokeStyle = '#ffd86b'; g.lineWidth = 1.8; g.beginPath(); g.arc(pts[m][0], pts[m][1], 3.2, 0, 6.3); g.fill(); g.stroke(); }
    g.fillStyle = '#ff5a2a'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, 4.6, 0, 6.3); g.fill(); g.stroke(); }, 110); }

// ================= v60: the run itself: goals on screen, and your own best run to race =================
/* Goals: a card during the countdown, the wanted number beside the coins, a line under the clock that runs out, and a star the moment one is earned (they were only on the map and the results card).
   Best run: where you were every tenth of a second, kept on this device for each level. It comes down with you as a golden toboggan, with the gap beside the clock. */
const RACE = (() => { const R = { coins: 0, gs: 0 }, DT = 0.1, el = document.createElement('div'); el.id = 'rgoal'; document.body.appendChild(el);
  const clock = hud.time.parentNode, gap = document.createElement('b'); gap.id = 'rgap'; document.body.appendChild(gap); let g = null, won = [], rec = [], gh = null, gi = 0, mesh = null, U = null, fade = 0, gapK = '', shown = false;
  const key = () => 'mtBest' + CI, put = (a) => { const u = new Uint8Array(a.buffer); let s = ''; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }, get = (t) => { const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Int16Array(u.buffer); };
  const star = (t) => { hud.toast.innerHTML = '<img class="si" src="ui/l46_star1.webp"> ' + t; hud.toast.style.opacity = 1; toastT = 1.7; [784, 988, 1319].forEach((f, i) => setTimeout(() => blip(f, 0.22, 0.14, 'triangle'), i * 85)); if (navigator.vibrate) navigator.vibrate(18); };
  /* the golden toboggan: one light model, drawn first into the depth buffer only, so just its outer skin glows */
  const shape = () => { const D = window.GHOST, u16 = (t) => { const b = atob(t), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Uint16Array(u.buffer); }, q = u16(D.p), p = new Float32Array(q.length), g = new THREE.BufferGeometry(); for (let i = 0; i < q.length; i++) p[i] = D.lo[i % 3] + q[i] * D.sc[i % 3]; g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(new THREE.BufferAttribute(u16(D.i), 1)); g.computeVertexNormals(); return g; };
  let asked = false; const build = () => { if (mesh || !HD) return; if (!window.GHOST) { if (!asked) { asked = true; addScript('models/ghost.js'); } return; } const geo = shape();
    U = { a: { value: 0 }, t: { value: 0 } }; const vs = 'varying vec3 vN, vV; varying float vY; void main() { vec4 q = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-q.xyz); vY = position.y; gl_Position = projectionMatrix * q; }';
    const m1 = new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: 'void main() { gl_FragColor = vec4(0.0); }', colorWrite: false, transparent: true, side: THREE.DoubleSide }), m2 = new THREE.ShaderMaterial({ uniforms: U, vertexShader: vs, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      fragmentShader: 'uniform float a, t; varying vec3 vN, vV; varying float vY; void main() { float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); f = f * f; float s = smoothstep(0.86, 1.0, sin(vY * 9.0 - t * 5.0)); vec3 c = mix(vec3(1.0, 0.6, 0.08), vec3(1.0, 0.93, 0.62), clamp(f * 1.35 + s * 0.4, 0.0, 1.0)); gl_FragColor = vec4(c, a * clamp(0.42 + f * 0.8 + s * 0.2, 0.0, 0.95)); }' });
    mesh = new THREE.Group(); for (const m of [m1, m2]) { const o = new THREE.Mesh(geo, m); o.matrixAutoUpdate = false; o.renderOrder = m === m1 ? 40 : 41; mesh.add(o); } mesh.scale.setScalar(1.1); mesh.rotation.order = 'YXZ'; mesh.visible = false; scene.add(mesh); window.__ghost = mesh; };
  const at3 = (t) => { const n = gh.d.length / 3, f = clamp(t / DT, 0, n - 1.001), i = f | 0, k = f - i, D = gh.d, q = (c, s) => (D[i * 3 + c] + (D[i * 3 + 3 + c] - D[i * 3 + c]) * k) / s; return [CA + q(0, 10), q(1, 1000), q(2, 500), f >= n - 1.01]; };
  R.start = () => { rec = []; won = []; gi = 0; R.gs = 0; gapK = ''; gap.textContent = ''; gap.className = ''; const q = window.__goals(); g = q[0]; R.coins = 0; clock.classList.remove('tg', 'late'); for (const o of g) { if (o[2] === 'c') R.coins = o[3]; if (o[2] === 't') { clock.classList.add('tg'); clock.style.setProperty('--tg', 1); } }
    try { const s = localStorage.getItem(key()), k = s ? s.indexOf('|') : -1; gh = k > 0 ? { T: +s.slice(0, k), d: get(s.slice(k + 1)) } : null; } catch (_) { gh = null; } if (gh && !(gh.T > 0 && gh.d.length > 30)) gh = null;
    if (mesh) mesh.visible = false; fade = 0; shown = false; if (S.state === 'intro') { el.innerHTML = '<h4>' + q[1] + '</h4>' + g.map((o) => '<p><img class="si" src="ui/l46_star1.webp">' + o[0] + '</p>').join('') + (gh ? '<em>Golden toboggan: your best, ' + fmt(gh.T) + '</em>' : ''); void el.offsetWidth; el.className = 'on'; } else el.className = ''; };
  R.step = () => { const i = Math.floor(S.time / DT); let n = rec.length / 3; if (n > i || n > 6000) return; const s = Math.round((S.s - CA) * 10), x = Math.round(S.x * 1000), y = Math.round(Math.max(0, S.jy || 0) * 500); for (; n <= i; n++) rec.push(s, x, y); };
  R.done = () => { if (!S.auto && rec.length > 60 && !/[#,]s=/.test(location.hash) && (!gh || S.time < gh.T)) { try { localStorage.setItem(key(), S.time.toFixed(2) + '|' + put(Int16Array.from(rec))); } catch (_) {} } el.className = ''; clock.classList.remove('tg', 'late'); };
  R.tick = (dt) => { const on = S.state === 'run'; if (el.className && S.state !== 'intro') el.className = '';
    if (on && g) g.forEach((o, k) => { if (won[k]) return; if (o[2] === 'c' && G.coins >= o[3]) { won[k] = 1; star(o[3] + ' coins'); gcn.classList.remove('hit'); void gcn.offsetWidth; gcn.classList.add('hit'); } else if (o[2] === 'j' && o[1]()) { won[k] = 1; star('Clean jump'); } else if (o[2] === 't') { const r = clamp(1 - S.time / o[3], 0, 1), z = Math.round(r * 100) / 100; if (o.z !== z) { o.z = z; clock.style.setProperty('--tg', z); clock.classList.toggle('late', r <= 0); clock.classList.toggle('soon', r > 0 && S.time > o[3] - 5); } } });
    if (!gh || !(on || S.state === 'intro' || S.fin)) { if (mesh) mesh.visible = false; R.gs = 0; return; }
    if (!mesh) build(); if (!mesh) return; const q = at3(S.time), p = at(q[0], tmpF), d = q[0] - S.s; R.gs = on ? q[0] : 0;
    const near = smooth((Math.hypot(d, (q[1] - S.x) * 1.5) - 1.6) / 3.2), far = smooth((95 - Math.abs(d)) / 30), want = on && !q[3] ? near * far * smooth((d + 1.4) / 1.6) : 0; fade += (want - fade) * Math.min(1, dt * (want < fade ? 9 : 5)); mesh.visible = fade > 0.02 && d > -7; U.a.value = fade; U.t.value += dt;
    mesh.position.set(p.x + p.tz * q[1], p.y + q[2], p.z - p.tx * q[1]); mesh.rotation.set(Math.atan(p.slope) * 0.9, Math.atan2(p.tx, p.tz), 0);
    if (on && S.time > 1.5) { const n = gh.d.length / 3; while (gi < n - 1 && CA + gh.d[gi * 3] / 10 < S.s) gi++; const v = S.time - gi * DT, k = Math.abs(v) < 0.15 ? '' : (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1); if (k !== gapK && (S.time * 4 | 0) !== R.q4) { R.q4 = S.time * 4 | 0; gapK = k; gap.textContent = k; gap.className = v < 0 ? 'up' : 'dn'; } } };
  return R; })();
const ragList = []; window.__rag = ragList; window.__carsDbg = cars;
function launch(q, power, lag) {
  if (q.rd) return; const p = at(S.s, tmp2); scene.attach(q.g); q.g.traverse((o) => { if (o.userData.rig) o.userData.rig.fall(); });
  const r = { q, o: q.g, s: S.s - 0.8 + (lag || 0), x: S.x + (Math.random() - 0.5) * 0.8, h: 0.9, vs: S.v * (power > 0.9 ? 0.5 + Math.random() * 0.25 : 0.6), vx: (Math.random() - 0.5) * 8 * power, vh: (7 + Math.random() * 5) * power, wx: (Math.random() - 0.3) * 16 * power, wz: (Math.random() - 0.5) * 15 * power, ax: 0, az: 0, t: 0, back: 0, full: power > 0.9, wy: (Math.random() - 0.5) * 9 * power, sq: 0, sqT: 9, bn: 0, pre: power > 0.9 ? 0.09 : 0.05, k0: q.g.scale.x || 1 };
  if (q.seat) { r.s = S.s + 0.4; r.h = 0.7; r.vs = S.v * (0.35 + Math.random() * 0.15) + 1.5; r.vh = 8.5 + Math.random() * 2; r.vx = (q === seatQ[0] ? 1 : -1) * (2.6 + Math.random() * 1.6); r.wx = -(7 + Math.random() * 6); r.wz = (Math.random() - 0.5) * 9; r.pre = 0.02; }
  if (!r.full) { r.vh = 2.6 + Math.random() * 1.4; r.wx = 9 + Math.random() * 4; r.wz = (Math.random() - 0.5) * 3; r.vs = S.v * 0.7; } // trip and face-plant forwards
  { q.g.updateMatrixWorld(true); const b = _rb.setFromObject(q.g), cs = []; if (isFinite(b.min.x)) for (let k = 0; k < 8; k++) cs.push(q.g.worldToLocal(new THREE.Vector3(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z))); r.cs = cs; }
  q.rd = r; ragList.push(r); comicSfx(r.full ? 'whistleUp' : 'yelp');
}
const _rb = new THREE.Box3(), _rv = new THREE.Vector3();
function ragFloor(r, gy) { if (!r.cs || !r.cs.length || r.over) return; const o = r.o; o.updateMatrixWorld(true); let mn = 1e9; for (const c of r.cs) { _rv.copy(c).applyMatrix4(o.matrixWorld); if (_rv.y < mn) mn = _rv.y; } if (mn < gy + 0.02) o.position.y += gy + 0.02 - mn; }
function comicSfx(k, f) { if (!AC || window.__sfxOff) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.connect(g); g.connect(AC.destination);
  if (k === 'whistleUp' || k === 'whistleDn') { const up = k === 'whistleUp'; o.type = 'sine'; o.frequency.setValueAtTime(up ? 520 : 1700, t); o.frequency.exponentialRampToValueAtTime(up ? 1500 : 260, t + (up ? 0.45 : 1.0)); const v = AC.createOscillator(), vg = AC.createGain(); v.frequency.value = 9; vg.gain.value = 22; v.connect(vg); vg.connect(o.frequency); v.start(t); v.stop(t + 1.1); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.1, t + 0.04); g.gain.exponentialRampToValueAtTime(0.001, t + (up ? 0.5 : 1.05)); o.start(t); o.stop(t + 1.1); return; }
  if (k === 'boing') { f = f || 300; o.type = 'triangle'; o.frequency.setValueAtTime(f * 0.55, t); o.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.09); o.frequency.exponentialRampToValueAtTime(f, t + 0.32); g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.38); o.start(t); o.stop(t + 0.4); return; }
  if (k === 'bonk') { o.type = 'square'; o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.12); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16); o.start(t); o.stop(t + 0.18); return; }
  if (k === 'yelp') { o.type = 'sawtooth'; o.frequency.setValueAtTime(700, t); o.frequency.exponentialRampToValueAtTime(1100, t + 0.08); o.frequency.exponentialRampToValueAtTime(500, t + 0.22); g.gain.setValueAtTime(0.045, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.24); o.start(t); o.stop(t + 0.26); return; }
  if (k === 'tweet') { o.type = 'sine'; o.frequency.setValueAtTime(2400, t); for (let i = 0; i < 6; i++) o.frequency.setValueAtTime(i % 2 ? 2900 : 2300, t + i * 0.07); g.gain.setValueAtTime(0.03, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.45); o.start(t); o.stop(t + 0.46); }
}
const dizzyTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.translate(32, 32); g.fillStyle = '#ffd23a'; g.strokeStyle = '#a8570c'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? 11 : 26; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); g.fill(); g.stroke(); return new THREE.CanvasTexture(c); })();
function dizzy(r) { if (r.dz) return; const g = new THREE.Group(); for (let k = 0; k < 3; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dizzyTex, transparent: true, depthWrite: false })); sp.scale.setScalar(0.24); g.add(sp); } scene.add(g); r.dz = g; comicSfx('tweet'); }
function undizzy(r) { if (r.dz) { scene.remove(r.dz); r.dz.children.forEach((c) => c.material.dispose()); r.dz = null; } }
const _hv = new THREE.Vector3();
const seatQ = []; window.__launchAll = (pw) => { const qs = HD ? [pushers[0], pushers[1]] : [pushers[0], pushers[1], man, woman]; if (HD && window.__seats) window.__seats.forEach((sg, k) => { if (!sg.children.length) return; const q = seatQ[k] || (seatQ[k] = { g: sg, legs: [], arms: [], knees: [], elbows: [], seat: 1 }); if (!q.rd) { q.home = sg.parent; q.p0 = sg.position.clone(); q.r0 = sg.rotation.clone(); q.s0 = sg.scale.clone(); } qs.push(q); }); qs.forEach((q, i) => launch(q, pw * (q.seat ? 1.05 : 0.8 + i * 0.12), q.seat ? 0.15 : i * 0.3)); const z = zoneAt(Math.round(S.s)); if (pw >= 1 && z && z.t === 'open') { for (const r of ragList) if (r.full) { r.edge = true; r.x = Math.min(r.x, 0.6); r.vx = -(3.2 + Math.random() * 3); r.vh = 6.5 + Math.random() * 3; r.vs *= 0.6; } setTimeout(() => popText('OVER THE EDGE!', '#ffb13a'), 350); blip(900, 0.9, 0.12, 'sine'); } };
window.__stumble = () => { const q = pushers[Math.random() < 0.5 ? 0 : 1]; if (!q.rd && S.state === 'run') { launch(q, 0.45, 0); toast(['Whoops!', 'Ouch!', 'Mind your feet!'][(Math.random() * 3) | 0]); } };
function reattach(q) { if (q.rd) undizzy(q.rd); q.g.traverse((o) => { if (o.userData.rig) o.userData.rig.sit(); }); if (q.seat) { q.home.add(q.g); q.g.position.copy(q.p0); q.g.rotation.copy(q.r0); q.g.scale.copy(q.s0); q.rd = null; return; } sled.add(q.g); q.g.rotation.set(0, 0, 0); q.g.scale.set(1, 1, 1); q.rd = null; }
window.__reattachAll = () => { for (const r of ragList.splice(0)) { undizzy(r); reattach(r.q); } };
function updateRag(dt) {
  if (S.state === 'run') for (const r of ragList) if (r.full && !r.back && r.t > 4) r.back = 0.001; /* whoever was thrown off and is still lying there once the ride is under way again gets up and catches up */
  if (window.__rigs) for (const rg of window.__rigs) rg.tick(dt);
  for (let i = ragList.length - 1; i >= 0; i--) { const r = ragList[i]; r.t += dt;
    if (r.back > 0 || (!r.full && r.t > 1.6)) { // dust off, stand up, sprint after the toboggan, hop back on
      if (!r.back) { r.back = 0.001; undizzy(r); r.hop = 0; } r.back += dt; const L0 = r.q === pushers[0] ? -0.5 : 0.5, lm = window.__plim || [-2, 2], ts = S.s - 1.2, tx = clamp(S.x + L0, lm[0], lm[1]);
      r.ax += (0 - r.ax) * Math.min(1, dt * 10); r.az += (0 - r.az) * Math.min(1, dt * 10); r.h = Math.max(0, r.h - dt * 4);
      if (r.back > 0.4) { const gap = ts - r.s; if (!r.hop) { r.s += gap > 0 ? Math.min(gap, (S.v + 6) * dt) : S.v * 0.7 * dt; r.x += (tx - r.x) * Math.min(1, dt * 3); if (Math.abs(ts - r.s) < 0.9 || r.back > 5) { r.hop = 0.001; r.hs = r.s; r.hx = r.x; comicSfx('boing', 520); } } }
      if (r.hop) { r.hop += dt; const k = Math.min(1, r.hop / 0.32); r.s = r.hs + (ts - r.hs) * k; r.x = r.hx + (tx - r.hx) * k; r.h = Math.sin(k * Math.PI) * 0.6; if (k >= 1) { reattach(r.q); ragList.splice(i, 1); continue; } }
      const pp = at(r.s, tmp2); r.o.position.set(pp.x + pp.tz * r.x, pp.y + r.h, pp.z - pp.tx * r.x); r.o.rotation.set(r.ax + (r.back > 0.4 ? 0.25 : 0), Math.atan2(pp.tx, pp.tz), r.az, 'YXZ'); r.o.scale.setScalar(r.k0);
      continue; }
    if (r.pre > 0) { r.pre -= dt; const a = 1 - r.pre / 0.09; r.o.scale.set((1 + 0.25 * a) * r.k0, (1 - 0.3 * a) * r.k0, (1 + 0.25 * a) * r.k0); continue; } // wind-up squash before the launch
    if (r.hang > 0) { r.hang -= dt; r.o.position.x += Math.sin(r.t * 40) * 0.01; r.q.legs.forEach((l, k) => { l.rotation.x = Math.sin(r.t * 30 + k * 3) * 1.4; }); r.q.arms.forEach((a, k) => { a.rotation.x = -2.6 + Math.sin(r.t * 26 + k * 3) * 0.9; }); if (r.hang <= 0) comicSfx('whistleDn'); continue; } // cartoon pause in mid-air before the drop
    r.vh -= 22 * dt; r.h += r.vh * dt;
    let floor = 0; if (!r.over) for (const c of cars) { if (c.pier || Math.abs(r.s - c.s) > c.half + 0.2) continue; const inner = W - c.w - 0.15; if (r.x * c.side > inner) { if (r.h > 0.9) floor = 1.45; else { r.x = c.side * inner; if (r.vx * c.side > 0) { r.vx = -r.vx * 0.75 - c.side * 1.5; r.wz += (Math.random() - 0.5) * 10; r.sq = 0.8; r.sqT = 0; comicSfx('bonk'); } } } }
    if (r.over) { if (r.h < -16) { r.h = -16; r.vh = 0; r.vs = 0; r.vx = 0; } }
    else if (r.h < floor) { r.h = floor; if (r.vh < -3 && r.bn < 3) { const imp = Math.min(1, -r.vh / 12); r.vh = -r.vh * (r.bn ? 0.42 : 0.55); r.vx *= 0.8; r.bn++; r.sq = 0.35 + imp * 0.6; r.sqT = 0; r.wx *= 0.7; r.wz *= -0.8; comicSfx('boing', 330 - r.bn * 60); if (window.__pfx) { const pp = at(r.s, tmp2); window.__pfx.puff(pp.x + pp.tz * r.x, pp.y + r.h, pp.z - pp.tx * r.x, 3 + Math.round(imp * 4), 0.6 + imp * 0.5); } } else { if (r.vh < -1.5) { r.sq = 0.3; r.sqT = 0; } r.vh = 0; } }
    const gnd = r.h <= floor + 0.01; const fr = gnd ? 1.0 : 0.12; r.vs *= Math.exp(-fr * dt); r.vx *= Math.exp(-fr * dt); r.wx *= Math.exp(-(gnd ? 2.2 : 0.15) * dt); r.wz *= Math.exp(-(gnd ? 2.2 : 0.15) * dt); r.wy *= Math.exp(-(gnd ? 0.9 : 0.1) * dt);
    r.s += r.vs * dt; r.x += r.vx * dt; const lim = W - 0.25;
    if (r.edge && r.x < -lim && r.h > 0.5 && !r.over) { r.over = true; r.hang = 0.42; r.vx *= 0.35; r.vs *= 0.4; r.vh = Math.max(r.vh, 0) * 0.2; }
    if (!r.over && Math.abs(r.x) > lim) { const sd = Math.sign(r.x), wt = WT[sd][Math.max(0, Math.min(N, r.s | 0))] || 0; if (r.h < wt + 0.2 || !(r.edge && sd < 0)) { r.x = sd * lim; if (r.vx * sd > 0) { const hard = Math.abs(r.vx) > 2.2; r.vx = -r.vx * 0.7; r.wz += sd * 6; r.wy += (Math.random() - 0.5) * 6; if (hard) { r.sq = 0.7; r.sqT = 0; comicSfx('bonk'); } } } }
    r.ax += r.wx * dt; r.az += r.wz * dt;
    if (gnd && Math.abs(r.vh) < 0.5) { const tx = Math.round((r.ax + Math.PI / 2) / Math.PI) * Math.PI - Math.PI / 2, tz = Math.round(r.az / Math.PI) * Math.PI; r.ax += (tx - r.ax) * Math.min(1, dt * 6); r.az += (tz - r.az) * Math.min(1, dt * 6); if (r.full && !r.dz && r.vs < 2 && r.t > 0.8) dizzy(r); }
    const pp = at(r.s, tmp2), lying = Math.abs(Math.cos(r.ax) * Math.cos(r.az)) < 0.5 && gnd ? (r.q.seat ? 0.42 : 0.16) : (r.q.seat && gnd ? 0.1 : 0); r.o.position.set(pp.x + pp.tz * r.x, pp.y + r.h + lying, pp.z - pp.tx * r.x);
    r.o.rotation.set(r.ax, Math.atan2(pp.tx, pp.tz) + r.t * r.wy * 0.2, r.az, 'YXZ'); r._gy = pp.y + floor;
    { r.sqT += dt; let sy = 1; if (r.sq > 0) { sy = 1 - r.sq * Math.cos(r.sqT * 26) * Math.exp(-r.sqT * 7); if (r.sqT > 0.6) r.sq = 0; } else if (!gnd) sy = 1 + Math.min(0.2, Math.abs(r.vh) * 0.018); const sx = 1 / Math.sqrt(Math.max(0.4, sy)); r.o.scale.set(sx * r.k0, sy * r.k0, sx * r.k0); } ragFloor(r, r._gy);
    const kick = gnd && r.vs < 2 ? 0.5 : 1; r.q.legs.forEach((l, k) => { l.rotation.x = Math.sin(r.t * 16 + k * 2) * 1.3 * kick; }); r.q.arms.forEach((a, k) => { a.rotation.x = -2.2 + Math.sin(r.t * 14 + k * 3) * 1.4 * kick; a.rotation.z = (k ? 1 : -1) * (1.0 + Math.sin(r.t * 9 + k) * 0.4); });
    if (r.dz) { r.o.localToWorld(_hv.set(0, 1.7, 0)); r.dz.position.set(_hv.x, Math.max(_hv.y, pp.y + r.h) + 0.35, _hv.z); r.dz.children.forEach((c, k) => { const a = r.t * 5 + k * 2.094; c.position.set(Math.cos(a) * 0.32, Math.sin(a * 2) * 0.05, Math.sin(a) * 0.32); }); }
    if (r.full && S.state === 'run' && r.t > 0.2) { undizzy(r); reattach(r.q); ragList.splice(i, 1); }
  }
}
function updateSled(dt, p) {
  const nx = p.tz, nz = -p.tx; const fx = p.tx, fz = p.tz;
  const gy = p.y;
  sled.position.set(p.x + nx * S.x, gy + Math.max(0, S.jy || 0), p.z + nz * S.x); WETU.gSl.value.set(p.x + nx * S.x - fx * 1.5, gy + Math.max(0, S.jy || 0), p.z + nz * S.x - fz * 1.5); WETU.gSf.value.set(fx, 0, fz); WETU.gWt.value += dt;
  sPitch += (Math.atan(p.slope) * 0.9 - (S.jy > 0 ? clamp(S.jv * 0.04, -0.3, 0.34) : 0) - sPitch) * Math.min(1, dt * (S.jy > 0 ? 9 : 6)); sRoll += (clamp(-S.ax * 0.008, -0.1, 0.1) - sRoll) * Math.min(1, dt * 4);
  sSlip += (clamp(-p.k * S.v * 0.55, -0.42, 0.42) - sSlip) * Math.min(1, dt * 3.5);
  if (Math.abs(sSlip) > 0.16 && S.state === 'run' && Math.random() < 0.5) { const sd = sSlip > 0 ? -0.5 : 0.5; spark(p.x + nx * (S.x + sd) - fx * 1.0, p.y + 0.05, p.z + nz * (S.x + sd) - fz * 1.0, (Math.random() - 0.5) * 2, 0.6 + Math.random(), (Math.random() - 0.5) * 2); }
  S.wob = (S.wob || 0) * Math.exp(-5 * dt); sled.rotation.set(sPitch, sSlip + Math.sin(S.time * 22) * (S.wob || 0) * 0.5 + Math.atan2(fx, fz) + clamp(Math.atan2(S.vx, Math.max(S.v, 3)), -0.3, 0.3) * -0.9, sRoll, 'YXZ');
  const cdt = S.state === 'crash' && S.crashT < 1.3 ? dt * 0.45 : dt; // same slow-motion as the crash itself
  if (S.state === 'crash' || S.state === 'crashed') { // up, one clean flip, thud, bounce, then a spinning skid on its runners
    { const dt = cdt; S.cvh = (S.cvh || 0) - 22 * dt; S.ch = (S.ch || 0) + S.cvh * dt; if (!S.cbn) S.cft = (S.cft || 0) + dt; }
    if (S.ch < 0) { S.ch = 0; if (S.cvh < -2.5 && (S.cbn || 0) < 2) { const imp = Math.min(1, -S.cvh / 9); S.cvh = -S.cvh * (S.cbn ? 0.28 : 0.4); S.cbn = (S.cbn || 0) + 1; S.cft = S.cT; thump(0.4 + imp * 0.5, true); S.shake = Math.max(S.shake, 0.5 * imp); if (S.cbn === 1) { S.spin = (5 + Math.random() * 3) * S.cdir; crunch(0.6); splinters(12, 0.8); } if (window.__pfx) window.__pfx.puff(sled.position.x, gy, sled.position.z, 6, 0.9); } else S.cvh = 0; }
    S.spin *= Math.exp(-0.9 * cdt); S.crashRoll += S.spin * cdt * 0.5; const fa = (S.cdir || 1) * Math.PI * 2 * Math.min(1, (S.cft || 0) / (S.cT || 1)), ce = S.cbn ? Math.exp(-S.crashT * 1.2) : 0;
    sled.rotation.y += S.crashRoll; if (S.cax) sled.rotation.z += fa; else sled.rotation.x += fa; sled.position.y += 0.55 * (1 - Math.cos(fa)) + (S.cax ? 0 : 0.6 * Math.abs(Math.sin(fa))); sled.rotation.z += Math.sin(S.crashT * 7) * 0.09 * ce; sled.position.y += S.ch; }
  if (S.hopT !== undefined && S.hopT < 0.45 && S.state === 'run') { S.hopT += dt; sled.position.y += Math.sin(Math.min(1, S.hopT / 0.42) * Math.PI) * 0.32; }
  if (S.sqT !== undefined && S.sqT < 0.7) { S.sqT += dt; const k = 1 - 0.16 * Math.cos(S.sqT * 30) * Math.exp(-S.sqT * 7); sled.scale.set(1.1 / Math.sqrt(k), 1.1 * k, 1.1 / Math.sqrt(k)); } else if (sled.scale.y !== 1.1) sled.scale.setScalar(1.1);
  updateRag(cdt);
  pushHold = (S.pushing || S.v < 4) ? 0.6 : pushHold - dt; const tgt = (S.pushing || S.v < 4 || pushHold > 0) ? 1 : 0; pushAmt += (tgt - pushAmt) * Math.min(1, dt * (tgt > pushAmt ? 3 : 1.6));
  animT += dt * (4 + Math.min(S.v, 20) * 0.25);
  /* v60: off a ramp the two men are carried up holding on, legs still running in mid-air (they hung there as straight as posts) */ airK += ((S.jy > 0.12 && S.state === 'run' ? 1 : 0) - airK) * Math.min(1, dt * (S.jy > 0.12 ? 10 : 7));
  const run = Math.max(pushAmt, airK), amp = clamp(S.v / 4, 0.12, 1), L = (a, b) => a + (b - a) * run;
  { const [a, b] = limits(S.s - 1.3), [c, d] = limits(S.s - 0.4); window.__plim = [Math.max(a, c) - 0.2, Math.min(b, d) + 0.2]; }
  pushers.forEach((q, i) => {
    if (q.mx) { const rg = q.rd ? 1 : run; q.aRun.setEffectiveWeight(Math.max(rg, 0.001)); q.aIdle.setEffectiveWeight(1 - rg); q.aRun.timeScale = q.rd ? 2.4 : clamp(0.75 + S.v * 0.045, 0.75, 1.7) + airK * 0.9; q.mx.update(dt);
      if (!q.rd) { qT.setFromAxisAngle(zAx, 1.1 + rg * PP[0]); q.sh.forEach((b) => b && b.quaternion.copy(qT)); qT.setFromAxisAngle(zAx, 0.38 - rg * 0.3); q.el.forEach((b) => b && b.quaternion.copy(qT)); } }
    if (q.rd) return; const sd = i ? 1 : -1, br = S.brake && S.v > 2 && run < 0.3 ? 1 : 0, ph = animT * 1.4 + i * Math.PI;
    { const want = sd * L(q.mx ? 0.58 : 0.52, q.mx ? 0.5 : 0.8), lm = window.__plim || (window.__plim = [0, 0]); const ry = sled.rotation.y - Math.atan2(fx, fz), ca = Math.max(0.5, Math.cos(ry)), sa = Math.sin(ry), z0 = L(q.mx ? -1.2 : -1.08, q.mx ? PP[2] : -1.95) - (q.tk || 0) * 1.5, px = clamp(want, (lm[0] - S.x - z0 * sa) / ca, (lm[1] - S.x - z0 * sa) / ca), sq = Math.min(0.6, Math.abs(want - px)); q.tk = (q.tk || 0) + (sq - (q.tk || 0)) * Math.min(1, dt * 8);
    q.g.position.set(px, L(0.12, 0) + (q.mx ? 0 : Math.abs(Math.sin(ph)) * 0.06 * run * amp), L(q.mx ? -1.2 : -1.08, q.mx ? PP[2] : -1.95) - q.tk * 1.5); }
    q.g.rotation.set((q.mx ? L(0.1, PP[1]) : L(0.16, 0.5)) - br * 0.3 + airK * (0.2 + 0.07 * Math.sin(ph)), 0, sd * -0.05 * run); q.g.position.y += airK * 0.1;
    if (q.fx) { const f = q.fx; f.t += dt; const u = f.t / f.d; if (u >= 1) q.fx = null; else if (f.k === 'head') { q.g.position.y += Math.sin(u * Math.PI) * 0.34; q.g.rotation.x -= Math.sin(u * Math.PI) * 0.22; } else { q.g.position.y += Math.sin(u * Math.PI) * 1.25; q.g.position.z -= Math.sin(u * Math.PI) * 0.25; q.g.rotation.x -= smooth(u) * Math.PI * 2; } } // v58: header nod and the overhead kick
    for (let k = 0; k < 2; k++) { const a = ph + k * Math.PI, th = (Math.sin(a) * 0.9 - 0.25) * amp, kn = 0.25 + 1.0 * Math.max(0, Math.sin(a - 1.2)) * amp;
      q.legs[k].rotation.set(L(-0.3, th), 0, 0); q.legs[k].scale.y = 1; q.knees[k].rotation.x = L(0.55, kn);
      q.arms[k].rotation.set(L(-0.6, -1.5) + br * 0.3, 0, 0); q.elbows[k].rotation.x = L(-1.2, -0.12) + br * 0.5; }
    if (br) { const k = i ? 1 : 0; q.legs[k].rotation.x = 0.75; q.knees[k].rotation.x = 0.1; } });
  const lean = clamp(-S.steer * 0.14 + sRoll * 2, -0.25, 0.25), up = S.fin ? 1 : clamp(G.boost + (S.v > 24 ? (S.v - 24) / 8 : 0), 0, 1);
  [[man, -0.27], [woman, 0.27]].forEach(([q, x], i) => { if (q.rd) return; q.g.position.set(x, -0.07 + S.bumpY * 0.03, -0.3); q.g.rotation.set(-0.12, 0, lean);
    for (let k = 0; k < 2; k++) { q.legs[k].rotation.set(-1.25, 0, 0); q.legs[k].scale.y = 1; q.knees[k].rotation.x = 0.95; q.arms[k].rotation.set(-0.5 - up * 2.2 + Math.sin(S.time * 9 + i + k) * 0.12 * up, 0, (k ? 1 : -1) * 0.25 * up); q.elbows[k].rotation.x = -0.9 + up * 0.6; } });
  if (cplG) { cplG.position.y = S.bumpY * 0.03 + up * Math.abs(Math.sin(S.time * 9)) * 0.03; cplG.rotation.z = lean * 0.35; }
  sled.visible = true;
}
/* the shadow picture moves in whole-pixel steps with the toboggan, so shadow edges on walls and road stand still instead of crawling */
const snX = new THREE.Vector3(), snY = new THREE.Vector3(), snZ = new THREE.Vector3();
function sunSnap() { snZ.copy(SUN_DIR).normalize(); snX.set(snZ.z, 0, -snZ.x).normalize(); snY.crossVectors(snZ, snX); const t = sun.target.position, px1 = (sun.shadow.camera.right - sun.shadow.camera.left) / sun.shadow.mapSize.x, a = t.dot(snX), b = t.dot(snY); t.addScaledVector(snX, Math.round(a / px1) * px1 - a).addScaledVector(snY, Math.round(b / px1) * px1 - b); }
const YAX = new THREE.Vector3(0, 1, 0);
function updateCamera(dt) {
  skyDome.position.copy(camera.position); if (window.__pDome) window.__pDome.position.copy(camera.position);
  if (S.vo && (!S.fin || S.home || !S.resT)) { camera.clearViewOffset(); S.vo = 0; }
  const p = at(S.s, tmp), p2 = at(S.s + 7, (window.__tmpC = window.__tmpC || {}));
  let fx = p.tx * 0.5 + p2.tx * 0.5, fz = p.tz * 0.5 + p2.tz * 0.5;
  let want = Math.atan2(-fx, -fz) + clamp(Math.atan2(S.vx, Math.max(S.v, 2)), -0.5, 0.5) * 0.8;
  let d = want - S.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); S.yaw += d * Math.min(1, dt * 5);
  S.pitch += (-Math.atan(p.slope) * 1.0 - S.pitch) * Math.min(1, dt * 4);
  const nx = p.tz, nz = -p.tx;
  const rough = (Math.sin(S.s * 37) * 0.006 + Math.sin(S.s * 91) * 0.004) * Math.min(S.v / 16, 1.5);
  const sh = S.shake * 0.05, nT = performance.now() / 1000, n1 = Math.sin(nT * 31) * 0.5 + Math.sin(nT * 47.3) * 0.3, n2 = Math.sin(nT * 37.7 + 1) * 0.5 + Math.sin(nT * 53.1) * 0.3, n3 = Math.sin(nT * 29.3 + 2) * 0.6;
  const rollT = clamp(-S.ax * 0.011, -0.12, 0.12);
  S.roll += (rollT - S.roll) * Math.min(1, dt * 6);
  {
    updateSled(dt, p);
    const fxx = -Math.sin(S.yaw), fzz = -Math.cos(S.yaw), back = 4.7 * CAMK + Math.min(S.v, 25) * 0.04 + (S.camJ = (S.camJ || 0) + ((S.jy || 0) - (S.camJ || 0)) * Math.min(1, dt * 5)) * 0.55;
    camera.position.set(p.x + nx * S.x - fxx * back, p.y + 3.75 * (0.45 + 0.55 * CAMK) + (S.camJ || 0) * 0.42 - (S.landT > 0 ? Math.sin((0.38 - S.landT) / 0.38 * Math.PI) * 0.16 : 0) + S.bumpY * 0.04 + Math.sin(S.s * 0.9) * 0.02 * Math.min(S.v / 15, 1.5), p.z + nz * S.x - fzz * back);
    { const ty = camera.position.y; if (S.camY == null || Math.abs(ty - S.camY) > 3 || S.home || S.state === 'intro') S.camY = ty; else S.camY += (ty - S.camY) * Math.min(1, dt * 9); camera.position.y = S.camY + n2 * sh * 0.6; }
    camera.rotation.set(S.pitch - 0.34, S.yaw, S.roll * 0.5 + n1 * S.shake * 0.008);
    if (S.home) { if (!(window.__shopCam && window.__shopCam(p, dt))) homeCam(performance.now() / 1000); } else { if (S.state === 'intro') introCam(p); else if (S.fin) finCam(p); else if (S.state === 'crash' || S.state === 'crashed') wipeCam(p, dt); else S.wc = null; if (!(S.fin && S.pier && S.pcam)) camClamp(S.state === 'crash' || S.state === 'crashed'); }
    if (/sidecam/.test(location.hash)) { const sd = S.x > 0 ? -1 : 1; camera.position.set(sled.position.x + nx * 2.3 * sd - p.tx * 2.2, p.y + 1.3, sled.position.z + nz * 2.3 * sd - p.tz * 2.2); camera.lookAt(sled.position.x - p.tx * 1.0, p.y + 0.9, sled.position.z - p.tz * 1.0); }
    if (window.__camO) { const o = window.__camO; camera.position.set(sled.position.x + nx * o[0] + p.tx * o[1], p.y + o[2], sled.position.z + nz * o[0] + p.tz * o[1]); camera.lookAt(sled.position.x, p.y + 0.8, sled.position.z); }
    const sl = document.getElementById('streaks'); if (sl) sl.style.opacity = clamp((S.v - 17) / 12 * 0.6 + G.boost * 0.8, 0, 0.8).toFixed(2);
  }
  { const asp = camera.aspect, base = 64 + Math.min(S.v, 28) * 0.6 + G.boost * 8 + Math.min(S.jy || 0, 3) * 2.6, want = asp < 1 ? Math.min(94, base * (1 + (1 - asp) * 0.75)) : base; camera.fov += (want - camera.fov) * Math.min(1, dt * 3); } camera.updateProjectionMatrix();
  for (const m of bbs) m.rotation.y = Math.atan2(camera.position.x - m.position.x, camera.position.z - m.position.z);
  // sun follows the sledge (keeps shadows sharp)
  sun.target.position.set(camera.position.x, camera.position.y - 1, camera.position.z);
  sunSnap(); sun.position.copy(sun.target.position).addScaledVector(SUN_DIR, 70); sunGlare.position.copy(camera.position).addScaledVector(SUN_DIR, 1750);
}

function wipeCam(p, dt) { // close, slow swing round the tumble so the comic falls read on a phone
  const t = S.crashT || 0, sp = sled.position; let cx = sp.x, cz = sp.z, n = 1; for (const r of ragList) if ((r.q.seat || !HD) && (!r.over || r.h > -5)) { cx += r.o.position.x; cz += r.o.position.z; n++; } cx /= n; cz /= n;
  const sd = (S.wcs || (S.wcs = Math.random() < 0.5 ? 1 : -1)), d = 5.2 + Math.min(t, 2.5) * 0.5, q = at(Math.max(0, S.s - d), {}), lat = clamp(S.x * 0.5 + sd * (0.8 + Math.sin(t * 0.6) * 0.3), -(W - 0.7), W - 0.7);
  const want = new THREE.Vector3(q.x + q.tz * lat, q.y + 2.6 + Math.min(t, 2.5) * 0.2, q.z - q.tx * lat);
  for (const r of ragList) { const o = r.o.position, h = Math.hypot(o.x - want.x, o.z - want.z); if (h < 2.4) want.y = Math.max(want.y, o.y + 1.3 + (2.4 - h) * 0.8); }
  if (!S.wc) S.wc = camera.position.clone(); S.wc.lerp(want, Math.min(1, dt * 3.5)); camera.position.copy(S.wc); camera.lookAt(cx, p.y + 0.7, cz); }
const LOWC = []; window.__lowc = []; /* v60: bridges and arches over the street [s, clear height]; the camera ducks under them */
function camClamp(force) { // keep the play camera on the street side of walls and houses
  const c = camera.position, q = at(S.s, {}); let best = S.s, bd = 1e9; for (let o = -16; o <= 9; o += 1) { const z = at(Math.max(0, S.s + o), {}), dd = (c.x - z.x) ** 2 + (c.z - z.z) ** 2; if (dd < bd) { bd = dd; best = Math.max(0, S.s + o); } }
  const z = at(best, q), dx = c.x - z.x, dz = c.z - z.z, lat = dx * z.tz - dz * z.tx, al = dx * z.tx + dz * z.tz, sd = lat > 0 ? 1 : -1, wt = WT[sd][Math.max(0, Math.min(N, best | 0))] || 0, lim = W - 0.85;
  let nl = lat; if (Math.abs(lat) > lim && (force || c.y - z.y < Math.max(wt + 0.4, 7))) nl = sd * lim; // v58: houses are tall, so stay on the street unless the camera is high above the roofs
  if (c.y - z.y < 3.2) for (const k of cars) { if (Math.abs(best - k.s) > k.half + 1.2) continue; const inner = W - k.w - 0.45; if (nl * k.side > inner) nl = k.side * inner; } // never inside or on top of a parked car
  if (nl !== lat) { c.x = z.x + z.tz * nl + z.tx * al; c.z = z.z - z.tx * nl + z.tz * al; }
  // v58: never inside a tow truck or a tuk-tuk: lift the camera over it
  for (const r of rampList) if (r.big && !r.off && best > r.s - 0.8 && best < r.s + r.len + 0.8 && Math.abs(nl - r.cx) < r.hw + 0.6 && c.y - z.y < 2.7) c.y = z.y + 2.7;
  for (const m of movers) if (m.kind === 'tuktuk' && m.g.visible && Math.abs(best - m.s) < 2.3 && Math.abs(nl - m.x) < 1.3 && c.y - z.y < 2.6) c.y = z.y + 2.6;
  for (const L of LOWC) { const dq = Math.abs(best + al - L[0]); if (dq > 12) continue; const w = smooth(clamp((12 - dq) / 9.5, 0, 1)), yl = py[L[0]] + L[1]; if (c.y > yl) c.y -= (c.y - yl) * w; } }
function crashStep(dt) {
  S.crashT += dt; S.v *= Math.exp(-1.0 * dt); S.s += S.v * dt;
  S.x += S.vx * dt; S.vx *= Math.exp(-1.2 * dt); const [lo, hi] = limits(S.s); S.x = clamp(S.x, lo, hi);
  if (Math.random() < dt * 14 && S.v > 2) splinters(2, 0.5);
  for (let k = 0; k < 2 && S.v > 3; k++) { const p = at(S.s, tmp2); spark(p.x + p.tz * S.x, p.y + 0.1, p.z - p.tx * S.x, (Math.random() - 0.5) * 3, 1 + Math.random() * 2, (Math.random() - 0.5) * 3); }
  if (S.crashT > 2.8 && S.state === 'crash') {
    S.state = 'crashed'; hud.ovTitle.style.color = ''; hud.ovTitle.textContent = 'Wiped out';
    { const J = ['The basket went one way. You went the other.', 'Ten out of ten for the landing. Well, four.', 'The carreiros would like it known they told you to brake.', 'Somewhere in Funchal, a grandmother is shaking her head.', 'The hat survived. That is the main thing.', 'That was not on the tourist map.', 'Wicker: one. Riders: nil.', 'Everyone up. Nobody saw that.', 'A bold line. The wall disagreed.', 'You were supposed to stay in the basket.']; let k = LS('mtJk') % J.length; LS('mtJk', k + 1 + (Math.random() * 3 | 0)); hud.ovBody.innerHTML = '<q>' + J[k] + '</q>' + (S.lostC ? 'You dropped ' + S.lostC + (S.lostC === 1 ? ' coin. ' : ' coins. ') : '') + 'You start again from ' + (S.cp ? 'checkpoint ' + S.cp : 'the top') + ', with 5 seconds added.'; } document.body.classList.add('wiped'); hud.go.textContent = 'Carry on'; { const th = $('toHome'); if (th) { th.style.display = ''; th.style.zIndex = 5; } } hud.ov.classList.remove('hide');
  }
}
function resume() {
  S.s = CA + Math.max(12, S.cp * 300); S.x = 0; S.vx = 0; S.v = 6; S.hp = 75; S.time += 5; S.state = 'run'; S.crashRoll = 0; S.spin = 0; S.ch = 0; S.cvh = 0; S.cft = 0; S.cbn = 0; S.nextDrain = drains.findIndex(d => d > S.s); if (S.nextDrain < 0) S.nextDrain = drains.length; S.shake = 0;
  if (window.__reattachAll) window.__reattachAll(); if (window.__gResume) window.__gResume(); hud.ov.classList.add('hide'); document.body.classList.remove('wiped'); S.yaw = Math.atan2(-at(S.s).tx, -at(S.s).tz); toast('Go!'); setTimeout(() => { if (S.state === 'run') coachStart(); }, 1200);
}
// ---------- generated 3D props (Higgsfield Rodin), loaded async; procedural stand-ins stay until they arrive ----------
const propSrc = {};
/* v60: every road prop is lit by the same sun and sky as the street. Until now only the parked cars were: the lorry, pick-ups, tuk-tuks, scooters, ramps, bins, fountains and passers-by showed their flat picture colours, which is what made them look like plastic toys. Each kind also gets the wear it would really have. */
const PROPK = { tow: 'tow', scooter: 'veh', bin: 'bin', ramp: 'wood', fountain: 'stone', church: 'stone', dog: 'soft', tman: 'soft', twoman: 'soft' };
const propMat = (tx, kind, b) => { tx.encoding = THREE.sRGBEncoding; tx.needsUpdate = true; const m = new THREE.MeshLambertMaterial({ map: tx, side: THREE.DoubleSide, emissive: kind === 'soft' ? 0x1c1c1c : 0x141414 }); if (kind === 'soft') return m;
  const F = (v) => v.toFixed(4), h = b.max.y - b.min.y;
  const wear = { veh: `float gr = smoothstep(0.42, 0.0, oy) * (0.35 + 0.65 * n1.r) + smoothstep(0.62, 0.8, n2.g) * 0.25; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.135, 0.1), gr * 0.5); gls = (1.0 - gr) * 0.5;`,
    bin: `float lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)), up = smoothstep(0.5, 0.95, on.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(lm), 0.16) * vec3(0.74, 0.7, 0.7) * (0.8 + 0.4 * n1.r); /* faded by the sun, streaked by rain, muddy at the foot */
      float st = smoothstep(0.5, 0.72, texture2D(pNoise, vec2((vOb.x + vOb.z) * 1.9, vOb.y * 0.16)).g) * (1.0 - up); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.1, 0.085, 0.06), clamp(st * 0.42 + smoothstep(0.3, 0.0, oy) * (0.3 + 0.6 * n1.g) + up * smoothstep(0.5, 0.7, n2.r) * 0.35, 0.0, 0.85)); gls = 0.18;`,
    stone: `diffuseColor.rgb *= mix(vec3(0.72, 0.7, 0.66), vec3(1.0), smoothstep(0.0, 0.35, oy + (n1.r - 0.5) * 0.3)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.15, 0.07), smoothstep(0.56, 0.74, n1.g) * smoothstep(0.45, 0.0, oy) * 0.6);`,
    /* old scaffold boards: silver-grey timber with grain, damp gaps, rust under the nails, and two rubbed lines where the runners climb */
    wood: `float lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)), top = smoothstep(0.55, 0.8, on.y), bd = floor(vOb.z * 6.1 + 0.3), g1 = texture2D(pNoise, vec2(vOb.x * 0.7 + bd * 0.37, vOb.z * 9.0 + vOb.y * 7.0)).r, g2 = texture2D(pNoise, vec2(vOb.x * 1.6 + bd * 0.71, vOb.z * 23.0 + vOb.y * 19.0)).g, tn = fract(sin(bd * 12.7) * 43.7);
      vec3 tim = mix(vec3(0.27, 0.235, 0.2), vec3(0.42, 0.385, 0.34), tn) * (0.55 + 0.9 * g1) * (0.8 + 0.4 * g2); diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.62, 0.52, 0.44), tim, 0.72) * (0.35 + 0.65 * smoothstep(0.12, 0.42, lm));
      float run = exp(-pow((abs(vOb.x) - 0.26) / 0.05, 2.0)) * top; diffuseColor.rgb *= 1.0 - run * 0.34 * (0.4 + 0.6 * n1.r);
      float cz = fract(vOb.z * 1.7 - abs(vOb.x) * 1.25 + 0.42), chv = smoothstep(0.6, 0.62, cz) * smoothstep(0.335, 0.325, abs(vOb.x)) * smoothstep(-0.36, -0.34, vOb.z) * smoothstep(0.86, 0.84, vOb.z) * top * smoothstep(0.32, 0.56, g1 * 0.45 + n2.r * 0.55 + 0.06); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.69, 0.6) * (0.7 + 0.5 * g2), chv * 0.8);`,
    /* recovery lorry: chipped road-worn paint; the ramp is bare tread plate with rubbed steel where runners pass, white arrows and warning stripes on the lip */
    tow: `float lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)), yel = smoothstep(0.05, 0.22, diffuseColor.r - diffuseColor.b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.3, 0.03) * (0.5 + 0.9 * lm), yel * 0.8);
      float plate = smoothstep(0.62, 0.8, on.y) * smoothstep(0.2, 0.17, vOb.z) * yel * step(vOb.y, 0.16);
      vec2 tp = vec2(vOb.x, vOb.z) * 27.0, ti = floor(tp), tf = fract(tp) - 0.5; float od = mod(ti.x + ti.y, 2.0); vec2 tr = od < 0.5 ? vec2(tf.x + tf.y, tf.x - tf.y) : vec2(tf.x - tf.y, tf.x + tf.y); float lug = smoothstep(0.2, 0.1, abs(tr.x)) * smoothstep(0.66, 0.5, abs(tr.y)), lit = smoothstep(0.24, 0.12, abs(tr.x + 0.1)) * smoothstep(0.66, 0.5, abs(tr.y));
      float ww = exp(-pow((abs(vOb.x) - 0.14) / 0.055, 2.0)), keep = clamp(smoothstep(0.36, 0.6, n1.r * 0.6 + n2.g * 0.4 + abs(vOb.x) * 0.5 - 0.02) - ww * 0.6, 0.0, 1.0);
      vec3 stl = mix(vec3(0.17, 0.165, 0.165), vec3(0.3, 0.29, 0.28), n2.r) * (1.0 + ww * 0.5), pl = mix(stl, vec3(0.52, 0.27, 0.05) * (0.65 + 0.5 * n1.g), keep * 0.62); pl *= 0.82 + 0.75 * lit * (0.6 + ww * 0.6) - 0.3 * lug * (1.0 - lit); pl = mix(pl, vec3(0.2, 0.09, 0.035), smoothstep(0.6, 0.78, n1.b * 0.5 + n2.g * 0.5) * 0.5);
      float cz = fract(vOb.z * 2.6 + abs(vOb.x) * 1.7 + 0.2), chv = smoothstep(0.62, 0.65, cz) * step(abs(vOb.x), 0.18) * step(-0.78, vOb.z); pl = mix(pl, vec3(0.72, 0.68, 0.6) * (0.75 + 0.4 * lit), chv * smoothstep(0.3, 0.5, n2.r * 0.6 + n1.g * 0.4) * 0.8);
      float lip = step(vOb.z, -0.815); pl = mix(pl, mix(vec3(0.03), vec3(0.75, 0.36, 0.03), step(0.5, fract((vOb.x + vOb.z) * 7.5))) * (0.65 + 0.6 * n2.r), lip * 0.92); diffuseColor.rgb = mix(diffuseColor.rgb, pl, plate);
      float gr = smoothstep(0.4, 0.0, oy) * (1.0 - plate) * (0.3 + 0.7 * n1.r) + smoothstep(0.55, 0.75, n2.g) * 0.3 * (1.0 - plate); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.1, 0.085, 0.07), gr * 0.6); gls = (1.0 - gr) * mix(0.4, 0.3 * ww + lit * 0.2, plate);` }[kind];
  m.customProgramCacheKey = () => 'prop-' + kind; m.onBeforeCompile = (sh) => { sh.uniforms.pNoise = { value: gNoiseTex }; sh.vertexShader = 'varying vec3 vOb, vOn, vNv, vPv;\n' + sh.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\nvOb = position; vOn = normal; vNv = transformedNormal; vPv = mvPosition.xyz;');
    sh.fragmentShader = 'uniform sampler2D pNoise; varying vec3 vOb, vOn, vNv, vPv;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      float gls = 0.0; { vec3 on = normalize(vOn); float oy = (vOb.y - ${F(b.min.y)}) / ${F(h)}; vec4 n1 = texture2D(pNoise, vec2(vOb.x + vOb.y * 0.6, vOb.z - vOb.y * 0.45) * 0.55), n2 = texture2D(pNoise, vec2(vOb.z + vOb.y * 0.5, vOb.x - vOb.y * 0.7) * 1.7 + 0.31); ${wear} }`).replace('#include <fog_fragment>', `
      #ifdef USE_FOG
      { vec3 rn = normalize(vNv), rv = normalize(-vPv); float fr = pow(1.0 - abs(dot(rn, rv)), 3.0); gl_FragColor.rgb += fogColor * fr * gls * 0.55; } /* the sky mirrored at a glancing angle in paint and steel */
      #endif
      #include <fog_fragment>`); };
  return m; };
/* v60: real car finish. A mask per model says what is paint, glass or chrome (tests/cars/carmask.py), so each car gets its own old Madeiran colour, and the street and the evening sky are mirrored in the bonnet, the windows and the bumpers. Before, every car was one of two flat greys with milky windows */
const carM = {}, CPAL = { car1: [0xe4d8bb, 0x9a2f22, 0x7ea4b4, 0xc48a2e, 0x486b52, 0xd8dad6], car2: [0x2c4a5e, 0x35513f, 0x7c2a28, 0xcfc3a2, 0x587e8c, 0x3a3f48] }, CKEEP = { pickup: [-0.54, 0.1], tuktuk: [-0.565, 0.3], rover: [-0.33, 0.2] } /* these three keep the colours they came with: lowest point, middle of the windows */, carMat = (n, tx, ci) => carM[n + ci] || (carM[n + ci] = (() => {
    const mt = carM[n] || (carM[n] = imgTex('textures/' + n + '_mask.webp')); mt.flipY = false; const m = new THREE.MeshPhongMaterial({ map: tx, side: THREE.DoubleSide, shininess: 90, specular: 0x2e2a26 }), kp = CKEEP[n], pc = new THREE.Color(kp ? 0xffffff : CPAL[n][ci]).convertSRGBToLinear(), yl = kp ? kp[0] : -0.36, ym = kp ? kp[1] : 0.24;
    tx.encoding = THREE.sRGBEncoding; m.customProgramCacheKey = () => 'car' + (kp ? n : ''); m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, { cMask: { value: mt }, cN: { value: gNoiseTex }, cPaint: { value: pc }, gSun: GSUN }); sh.vertexShader = 'varying vec3 cP, cF;\n' + sh.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\n  cP = position; cF = normalize(mat3(modelMatrix) * vec3(0.0, 0.0, 1.0));');
      sh.fragmentShader = 'uniform sampler2D cMask, cN; uniform vec3 cPaint; uniform float gSun; varying vec3 cP, cF; float cPa, cGl, cCh, cCl;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  { vec3 mk = texture2D(cMask, vUv).rgb, n1 = texture2D(cN, cP.zy * vec2(0.6, 0.9) + cP.x * 0.3).rgb, n2 = texture2D(cN, cP.zy * 2.7 + cP.x).rgb; cPa = smoothstep(0.3, 0.7, mk.r); cGl = smoothstep(0.35, 0.65, mk.g); float oL = dot(diffuseColor.rgb, vec3(0.333)), dt = mk.b * 2.0; cCh = (1.0 - cPa) * (1.0 - cGl) * smoothstep(0.16, 0.42, oL)${n === 'pickup' ? ' * step(0.72, cP.z) * step(cP.y, 0.0)' : n === 'tuktuk' ? ' * step(cP.y, 0.1) * step(0.5, cP.z)' : ''};
    float dirt = smoothstep(${(yl + 0.32).toFixed(3)}, ${(yl + 0.06).toFixed(3)}, cP.y) * (0.35 + 0.65 * n1.g) + smoothstep(0.62, 0.78, n1.r * 0.6 + n2.r * 0.4) * 0.35; cCl = 1.0 - 0.85 * clamp(dirt, 0.0, 1.0);
    vec3 pc = ${kp ? 'diffuseColor.rgb * 1.08' : 'cPaint * mix(1.0, dt, 0.8) * (0.93 + 0.14 * n1.b)'}; ${kp ? '' : 'pc = mix(pc, vec3(dot(pc, vec3(0.333))), 0.1);'} diffuseColor.rgb = mix(diffuseColor.rgb * mix(${kp ? '1.0' : '0.85'}, 0.6, cCh), pc, cPa); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.014, 0.017, 0.02), cGl); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.13, 0.095), clamp(dirt, 0.0, 1.0) * 0.45 * (1.0 - cGl));${n === 'pickup' ? ' { /* green bananas, not green plastic: yellower, duller, darker down between the hands */ float gk = smoothstep(0.02, 0.14, diffuseColor.g - max(diffuseColor.r, diffuseColor.b)), gl = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.98, 0.30) * gl * (0.45 + 1.1 * gl) * (0.7 + 0.6 * n2.g), gk * 0.85); }' : ''} }`)
        .replace('#include <specularmap_fragment>', 'float specularStrength = (cPa * 0.7 + cGl * 1.6 + cCh * 1.4) * cCl + 0.05;')
        .replace('#include <envmap_fragment>', `
  #ifdef USE_FOG
  { vec3 nn = normalize(vNormal), vv = normalize(vViewPosition); nn *= sign(dot(nn, vv)); vec3 bow = cross(vec3(0.0, 1.0, 0.0), cF) * cP.x * 0.9 + vec3(0.0, (cP.y - ${ym.toFixed(2)}) * 1.9, 0.0) + (texture2D(cN, cP.xy * 0.5).rgb - 0.5) * 0.12, wr = normalize(reflect(-vv, normalize(nn + (viewMatrix * vec4(bow, 0.0)).xyz * cGl)) * mat3(viewMatrix)); /* old window glass is slightly bowed, so the reflection bends across it */ float side = 1.0 - abs(dot(normalize(wr.xz + 1e-4), normalize(cF.xz))), az = atan(wr.x, wr.z);
    float nz = texture2D(cN, vec2(az * 0.42, 0.31)).r, sl = mix(0.06, 0.6, smoothstep(0.02, 0.6, side)) + (nz - 0.5) * 0.3, win = smoothstep(0.35, 0.5, texture2D(cN, vec2(az * 1.7, wr.y * 1.4)).g);
    vec3 fg = fogColor * fogColor, cu = texture2D(cN, wr.xz / (abs(wr.y) + 0.35) * 0.16 + 0.2).rgb, sky = mix(fg * 1.2 + 0.02, mix(vec3(0.014, 0.024, 0.065), vec3(0.27, 0.33, 0.48), gSun), smoothstep(0.1, 0.95, wr.y)) + mix(vec3(0.02, 0.025, 0.04), vec3(0.62, 0.42, 0.26), gSun) * smoothstep(0.42, 0.68, cu.r * 0.65 + cu.g * 0.35), wal = mix(vec3(0.03, 0.026, 0.03), mix(vec3(0.05, 0.045, 0.045), vec3(0.42, 0.32, 0.22), win), 0.25 + 0.75 * gSun), env = mix(vec3(0.045, 0.042, 0.042), mix(wal, sky, smoothstep(sl - 0.05, sl + 0.05, wr.y)), smoothstep(-0.1, 0.05, wr.y));
    float fr = pow(1.0 - clamp(dot(nn, vv), 0.0, 1.0), 5.0); outgoingLight = outgoingLight * (1.0 - cGl * fr * 0.8) + env * (cPa * (0.08 + 0.8 * fr) * cCl + cGl * (0.13 + 0.87 * fr) * (0.8 + 0.2 * cCl) + cCh * (0.3 + 0.5 * fr) * cCl); }
  #endif`); };
    return m; })());
/* The 3D models come packed (tests/packglb.py): 14 MB for all of them, it was 58. addModel fetches one, trying again if the connection drops; glbBuf turns it back into an ordinary GLB file in memory */
window.GLBS = window.GLBS || {};
function addModel(n) { const C = addModel.c || (addModel.c = {}); return C[n] || (C[n] = new Promise((res0) => { window.__pend = (window.__pend || 0) + 1; const res = (v) => { ldTick(); window.__pend--; res0(v); }; let k = 0; const go = () => fetch('models/' + n + '.bin').then((r) => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }).then((b) => { window.GLBS[n] = b; res(1); }).catch(() => { if (++k < 5) setTimeout(go, 700 * k); else res(0); }); go(); })); }
function glbBuf(n) { const b = window.GLBS[n]; if (!b) return null; const C = glbBuf.c || (glbBuf.c = {}); if (C[n]) return C[n]; let g = null; try { g = unpackGlb(new Uint8Array(b)); } catch (e) { console.error('model ' + n, e); } if (n === 'carreiro') C[n] = g; /* read again for each of the men waiting at the start */ return g; }
function inflateRaw(s, size) { /* the ordinary 'deflate' packing, unpacked here so that older phones need nothing extra */
  const out = new Uint8Array(size), LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], ORD = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  let p = 0, b = 0, k = 0, o = 0; const need = (c) => { while (k < c) { b |= (s[p++] | 0) << k; k += 8; } }, bits = (c) => { if (!c) return 0; need(c); const v = b & ((1 << c) - 1); b >>>= c; k -= c; return v; };
  const tree = (L) => { let mx = 0; const n = new Uint16Array(16), nx = new Uint16Array(17); for (const l of L) { n[l]++; if (l > mx) mx = l; } n[0] = 0; let c = 0; for (let l = 1; l <= 15; l++) { c = (c + n[l - 1]) << 1; nx[l] = c; } const T = new Uint16Array(1 << mx); for (let i = 0; i < L.length; i++) { const l = L[i]; if (!l) continue; let v = nx[l]++, r = 0; for (let q = 0; q < l; q++) { r = (r << 1) | (v & 1); v >>= 1; } for (; r < T.length; r += 1 << l) T[r] = (i << 4) | l; } return { T, mx, m: (1 << mx) - 1 }; };
  const sym = (t) => { need(t.mx); const e = t.T[b & t.m]; b >>>= e & 15; k -= e & 15; return e >> 4; };
  let last = 0; while (!last) { last = bits(1); const ty = bits(2); if (ty === 0) { const d = k & 7; b >>>= d; k -= d; const n = bits(16); bits(16); for (let i = 0; i < n; i++) out[o++] = bits(8); continue; } let lt, dt;
    if (ty === 1) { const L = new Uint8Array(288); L.fill(8, 0, 144); L.fill(9, 144, 256); L.fill(7, 256, 280); L.fill(8, 280); lt = tree(L); dt = tree(new Uint8Array(30).fill(5)); }
    else { const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, C = new Uint8Array(19); for (let i = 0; i < hc; i++) C[ORD[i]] = bits(3); const ct = tree(C), L = new Uint8Array(hl + hd); for (let i = 0; i < hl + hd;) { const y = sym(ct); if (y < 16) L[i++] = y; else { const v = y === 16 ? L[i - 1] : 0; let r = y === 16 ? 3 + bits(2) : y === 17 ? 3 + bits(3) : 11 + bits(7); while (r--) L[i++] = v; } } lt = tree(L.subarray(0, hl)); dt = tree(L.subarray(hl)); }
    for (;;) { const y = sym(lt); if (y < 256) out[o++] = y; else if (y === 256) break; else { const n = LB[y - 257] + bits(LX[y - 257]), z = sym(dt), d = DB[z] + bits(DX[z]); for (let i = 0; i < n; i++, o++) out[o] = out[o - d]; } } }
  if (o !== size) throw new Error('unpacked ' + o + ' of ' + size); return out; }
function unpackGlb(u) { const V = new DataView(u.buffer, u.byteOffset); if (V.getUint32(0, true) !== 0x314d544d) throw new Error('not a packed model'); const zn = V.getUint32(4, true), B = inflateRaw(u.subarray(12, 12 + zn), V.getUint32(8, true)), jn = new DataView(B.buffer).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(B.subarray(4, 4 + jn))), J = H.g, views = [], parts = []; let p = 4 + jn, at0 = 0;
  const put = (a) => { const b = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); views.push({ buffer: 0, byteOffset: at0, byteLength: b.length }); parts.push([at0, b]); at0 += (b.length + 3) & ~3; return views.length - 1; };
  const col = (n, c) => { const q = new Uint16Array(n * c); for (let i = 0; i < c; i++) { let a = 0; const lo = p + i * n * 2, hi = lo + n; for (let k = 0; k < n; k++) { const z = B[lo + k] | (B[hi + k] << 8); a = (a + ((z >>> 1) ^ -(z & 1))) & 65535; q[k * c + i] = a; } } return q; };
  for (const [i, len] of H.s) { const A = H.a[i], n = A.n; let out;
    if (A.k === 'i') { out = J.accessors[i].componentType === 5123 ? new Uint16Array(n) : new Uint32Array(n); let hw = 0, r = p; for (let k = 0; k < n; k++) { let v = 0, sh = 0, c; do { c = B[r++]; v |= (c & 127) << sh; sh += 7; } while (c & 128); const x = hw - v; out[k] = x; if (x >= hw) hw = x + 1; } }
    else if (A.k === 'q') { const q = col(n, A.c); out = new Float32Array(n * A.c); for (let k = 0; k < out.length; k++) out[k] = A.lo[k % A.c] + q[k] * A.sc[k % A.c]; }
    else if (A.k === 'o') { const q = col(n, 2); out = new Float32Array(n * 3); for (let k = 0; k < n; k++) { let x = q[k * 2] / 1023.5 - 1, y = q[k * 2 + 1] / 1023.5 - 1; const z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const t = x; x = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1); y = (1 - Math.abs(t)) * (y >= 0 ? 1 : -1); } const l = 1 / Math.sqrt(x * x + y * y + z * z); out[k * 3] = x * l; out[k * 3 + 1] = y * l; out[k * 3 + 2] = z * l; } }
    else if (A.k === 'w') { out = new Float32Array(n * 4); for (let k = 0; k < n; k++) { let t = 0; for (let c = 0; c < 4; c++) t += B[p + c * n + k]; t = t || 1; for (let c = 0; c < 4; c++) out[k * 4 + c] = B[p + c * n + k] / t; } }
    else if (A.k === 'j') { out = new Uint8Array(n * 4); for (let c = 0; c < 4; c++) for (let k = 0; k < n; k++) out[k * 4 + c] = B[p + c * n + k]; }
    else out = B.slice(p, p + n);
    J.accessors[i].bufferView = put(out); p += len; }
  let q = 12 + zn; (J.images || []).forEach((im, k) => { im.bufferView = put(u.subarray(q, q + H.im[k])); q += H.im[k]; }); J.bufferViews = views; J.buffers = [{ byteLength: at0 }];
  let js = JSON.stringify(J); while (js.length & 3) js += ' '; const jb = new TextEncoder().encode(js), jl = (jb.length + 3) & ~3, G = new Uint8Array(28 + jl + at0), D = new DataView(G.buffer); G.fill(32, 20, 20 + jl); [0x46546c67, 2, G.length, jl, 0x4e4f534a].forEach((v, k) => D.setUint32(k * 4, v, true)); G.set(jb, 20); D.setUint32(20 + jl, at0, true); D.setUint32(24 + jl, 0x004e4942, true); for (const [o, b] of parts) G.set(b, 28 + jl + o); return G.buffer; }
function loadProp(name, height) {
  window.__pend = (window.__pend || 0) + 1; return new Promise((res0) => { const res = (v) => { window.__pend--; res0(v); };
    addModel(name).then(() => { const raw = glbBuf(name); if (!raw) { res(null); return; }
    new THREE.GLTFLoader().parse(raw, '', (gl) => {
      const m = gl.scene, b = new THREE.Box3().setFromObject(m), c = b.getCenter(new THREE.Vector3());
      m.traverse((o) => { if (o.isMesh) { const old = o.material, tx = old.emissiveMap || old.map; if (tx) { tx.encoding = THREE.LinearEncoding; tx.needsUpdate = true; } o.geometry.computeBoundingBox(); o.material = CKEEP[name] && tx ? carMat(name, tx, 0) : tx && PROPK[name] ? propMat(tx, PROPK[name], o.geometry.boundingBox) : new THREE.MeshBasicMaterial({ map: tx || null, color: tx ? 0xb4b4b4 : 0x888888, side: THREE.DoubleSide }); o.receiveShadow = !!(PROPK[name] || CKEEP[name]); o.castShadow = true; } });
      m.position.set(-c.x, -b.min.y, -c.z);
      const g = new THREE.Group(); g.add(m); g.userData.k = height / (b.max.y - b.min.y); g.userData.size = b.getSize(new THREE.Vector3()); g.userData.top = (b.max.y - b.min.y); g.scale.setScalar(g.userData.k);
      propSrc[name] = g; ldTick(); res(g);
    }, () => res(null)); });
  });
}
const inst = (n) => propSrc[n].clone(true);
/* v60: the crowd. Two scanned people used to stand all along the street in the same yellow dress and the same blue shirt, and with no light on them. The dress, shirt, shorts and hat are marked in textures/tman_mask.webp and twoman_mask.webp (tests/folk/mask.py; told apart in the shader by colour, they came out blotchy close up) and dressed again: plain, striped, dotted, in the striped skirt of the Madeiran festa costume, or in green and red. Skin, hair and hats differ too, they stand in the same sun, shade and lamplight as everything else, and they sway and wave */
const FOLK = { twoman: [[[0.88, 0.69, 0.14], [1, 1, 1], 0], [[0.86, 0.3, 0.23], [1, 1, 1], 0], [[0.93, 0.91, 0.86], [0.16, 0.3, 0.55], 1], [[0.72, 0.09, 0.1], [0.95, 0.77, 0.2], 3], [[0.1, 0.4, 0.42], [0.95, 0.93, 0.86], 2], [[0.95, 0.93, 0.88], [0.2, 0.42, 0.24], 4], [[0.74, 0.12, 0.13], [0.96, 0.93, 0.87], 2], [[0.13, 0.18, 0.36], [0.93, 0.82, 0.5], 2]],
  tman: [[[0.62, 0.75, 0.92], [0.8, 0.68, 0.5], 0], [[0.93, 0.92, 0.88], [0.15, 0.2, 0.33], 0], [[0.85, 0.42, 0.33], [0.82, 0.74, 0.6], 0], [[0.93, 0.92, 0.88], [0.14, 0.22, 0.42], 1], [[0.06, 0.34, 0.17], [0.7, 0.1, 0.12], 5], [[0.42, 0.45, 0.25], [0.8, 0.7, 0.53], 0], [[0.85, 0.62, 0.2], [0.16, 0.21, 0.34], 0], [[0.45, 0.13, 0.17], [0.78, 0.7, 0.56], 0]] }, folkM = {};
const folkT = {}, folkMask = (n) => { if (!folkT[n]) { const t = folkT[n] = new THREE.TextureLoader().load('textures/' + n + '_mask.webp'); t.flipY = false; } return folkT[n]; };
const folk = (g, nm, k) => { const id = nm + k, st = FOLK[nm][k % 8], w = nm === 'twoman'; let bare = null; g.traverse((o) => { if (!o.isMesh) return; if (!folkM[id]) { const m = folkM[id] = new THREE.MeshLambertMaterial({ map: o.material.map, color: 0xd6d2cc, side: THREE.DoubleSide, skinning: true }), h = tuH(k * 3.7 + (w ? 1 : 2)), v = (a) => ({ value: new THREE.Vector3(a[0], a[1], a[2]) }), sk = h < 0.35 ? [0.82, 0.74, 0.68] : h < 0.6 ? [0.93, 0.89, 0.85] : [1, 1, 1], hr = k % 3 === 1 ? [0.34, 0.27, 0.22] : k % 3 === 2 ? [0.62, 0.5, 0.4] : [1, 1, 1], ht = k % 3 === 1 ? [1.12, 1.24, 1.62] : k % 3 === 2 ? [0.62, 0.5, 0.42] : [1, 1, 1];
      m.customProgramCacheKey = () => 'folk' + (w ? 'W' : 'M'); m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, { cA: v(st[0]), cB: v(st[1]), pat: { value: st[2] }, bd: { value: w ? 0 : [0, 1, 0, 2, 1, 0, 1, 0][k % 8] }, cS: v(sk), cH: v(hr), cT: v(ht), gSun: GSUN, fm: { value: folkMask(nm) } });
        sh.vertexShader = 'varying vec3 vO;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    vO = position;`);
        sh.fragmentShader = 'uniform vec3 cA, cB, cS, cH, cT; uniform float pat, gSun, bd; uniform sampler2D fm; varying vec3 vO;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  { vec3 q = texelColor.rgb, c = q, fk = texture2D(fm, vUv).rgb; float mx = max(max(q.r, q.g), max(q.b, 0.04)), l = dot(q, vec3(0.3, 0.59, 0.11)), yl = (q.g - q.b) / mx, rd = (q.r - q.g) / mx, sat = (mx - min(q.r, min(q.g, q.b))) / mx, ang = atan(vO.x, vO.z);
    float skin = smoothstep(0.2, 0.3, rd) * smoothstep(0.24, 0.34, sat) * (1.0 - smoothstep(0.3, 0.42, yl)) * (1.0 - max(fk.r, fk.g)); c *= mix(vec3(1.0), cS * vec3(0.94, 1.05, 1.1), skin);
    ${w ? `float cl = fk.r, t = 0.0; vec3 a = cA;
    if (pat > 0.5 && pat < 1.5) t = smoothstep(0.1, 0.35, sin(vO.y * 88.0)); else if (pat > 1.5 && pat < 2.5) { vec2 g = vec2(ang * 5.0, vO.y * 21.0); g.x += 0.5 * mod(floor(g.y), 2.0); t = 1.0 - smoothstep(0.2, 0.28, length(fract(g) - 0.5)); }
    else if (pat > 2.5 && pat < 3.5) { float f = fract(ang * 2.9); t = step(0.62, f) * step(f, 0.78); if (f > 0.86) a = vec3(0.1, 0.32, 0.18); else if (f > 0.5 && f < 0.56) a = vec3(0.12, 0.16, 0.34); float top = smoothstep(0.1, 0.115, vO.y); a = mix(a, vec3(0.95, 0.93, 0.88), top); t *= 1.0 - top; float vest = top * (1.0 - smoothstep(0.36, 0.37, vO.y)) * (1.0 - smoothstep(0.13, 0.14, abs(vO.x))); a = mix(a, vec3(0.62, 0.08, 0.1), vest); }
    else if (pat > 3.5) t = 1.0 - smoothstep(0.09, 0.1, vO.y);
    c = mix(c, mix(a, cB, t) * (l / 0.7), cl); c *= mix(vec3(1.0), cT, fk.g); float hair = (1.0 - fk.g) * smoothstep(0.55, 0.62, vO.y) * (1.0 - smoothstep(0.3, 0.4, l)) * smoothstep(0.02, 0.1, rd); c *= mix(vec3(1.0), 0.45 + cH, hair * 0.7);`
    : `float cl = fk.r, so = fk.g, t = 0.0; vec3 a = cA;
    if (pat > 0.5 && pat < 1.5) t = smoothstep(0.1, 0.35, sin(vO.y * 105.0)); else if (pat > 4.5) t = 1.0 - smoothstep(0.18, 0.186, abs(vO.x + 0.07)); /* the national colours: a red shirt with green sleeves */ vec3 sc = pat > 0.5 ? vec3(0.8, 0.76, 0.68) : cB; c = mix(c, mix(a, cB, t) * (l / 0.74), cl); c = mix(c, sc * (l / 0.68), so);
    float hair = smoothstep(-0.012, 0.016, vO.y - 0.79 - 1.1 * vO.z) * step(0.64, vO.y) * (1.0 - smoothstep(0.34, 0.46, sat)); /* where hair grows, by place and not by colour: the scan's small colour squares showed as a chequered back of the head */ c = mix(c, vec3(l * 0.9) * vec3(1.0, 0.96, 0.9) * cH, hair);
    if (bd > 0.0) { float ax = abs(vO.x + 0.07), jaw = 1.0 - smoothstep(-0.006, 0.006, vO.y - 0.669 - 0.62 * (0.09 - vO.z)), mus = (1.0 - smoothstep(0.036, 0.046, ax)) * smoothstep(0.684, 0.689, vO.y) * (1.0 - smoothstep(0.699, 0.706, vO.y)), cor = smoothstep(0.024, 0.031, ax) * (1.0 - smoothstep(0.046, 0.054, ax)) * smoothstep(0.65, 0.66, vO.y) * (1.0 - smoothstep(0.694, 0.704, vO.y)); float bm = max(bd > 1.5 ? 0.0 : jaw * smoothstep(-0.045, -0.02, vO.z) * smoothstep(0.606, 0.624, vO.y), step(0.05, vO.z) * max(mus, bd > 1.5 ? 0.0 : cor)); float hs = fract(sin(dot(floor(vO.xy * vec2(900.0, 420.0)), vec2(12.98, 78.23))) * 43758.5); c = mix(c, vec3(0.3 + 0.16 * hs) * vec3(1.0, 0.95, 0.88) * cH * (0.55 + 0.75 * l), bm * 0.86); } /* a beard or a moustache, so the men do not all share one face */`}
    diffuseColor.rgb = diffuse * c; }`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(0.34, 0.22, 0.11), vec3(0.1, 0.085, 0.075), smoothstep(0.25, 0.6, gSun)); /* lamplight from the windows behind them at night, a little bounce off the walls by day */`); }; }
    o.receiveShadow = true; bare = o; }); if (bare && window.FOLKRIG) { const P = FOLKRIG.make(nm, bare.geometry, folkM[id]), o = P.m, q = (folk.n = (folk.n || 0) + 1); o.position.copy(bare.position); o.quaternion.copy(bare.quaternion); o.scale.copy(bare.scale); o.castShadow = o.receiveShadow = true; bare.parent.add(o); bare.parent.remove(bare); FOLKRIG.cast(P, tuH(q * 3.1), tuH(q * 5.7 + 1), tuH(q * 7.9 + 2), tuH(q * 9.3 + 3)); P.mir = k % 5 > 2 ? -1 : 1; g.userData.folk = P; } else if (bare) bare.material = folkM[id]; if (k % 5 > 2) { const c = g.children[0]; c.scale.x *= -1; c.position.x *= -1; } };
async function loadProps() {
  await Promise.all([loadProp('car1', 1.5), loadProp('car2', 1.5), loadProp('bin', 1.1)]);
  // w36: the lamp model came with overhead wires baked in (they looked like cables ending in mid-air): cut everything left of the pole
  const place = (g, p, lat, yaw, y0) => { g.position.set(p.x + p.tz * lat, (y0 === undefined ? p.y : y0), p.z - p.tx * lat); g.rotation.y = yaw; scene.add(g); return g; };
  // cars
  if (propSrc.car1 && propSrc.car2) cars.forEach((c, i) => {
    scene.remove(carGroups[i]);
    const g = inst(i % 2 ? 'car2' : 'car1'), k = g.userData.k, p = at(c.s, {}), lat = (W - CAR_W / 2 - 0.02) * c.side;
    { const cn = i % 2 ? 'car2' : 'car1'; g.traverse((o) => { if (o.isMesh) { const tx = o.material.map; o.material = carMat(cn, tx, (tuH(i * 4.7 + DI * 1.3 + 2) * 6) | 0); o.receiveShadow = true; } }); }
    place(g, p, lat, Math.atan2(p.tx, p.tz) + (i % 3 === 0 ? Math.PI : 0)); c.g = g; park(g, p, i % 3 === 0 ? Math.PI : 0, 2.5, 5.1);
    g.scale.setScalar(4.2 / g.userData.size.z);
  });
  // bins as small obstacles
  if (propSrc.bin) { let q = 70; while (q < LEN - 40) { const z = zoneAt(q); if (!z && !inMk(q)) { const side = rnd() < 0.5 ? -1 : 1, p = at(q, {}), g = inst('bin'); place(g, p, (W - 0.4) * side, rnd() * 6.28); cars.push({ s: q, side, w: 0.85, half: 0.6, g, bin: 1, home: [g.position.clone(), g.rotation.clone()] }); /* nobody stands inside or right behind a bin */ for (const m of bbs) { const u = m.userData; if (Math.abs(u.lat) > W + 0.4 || Math.sign(u.lat) !== side || Math.abs(u.s - q) > 1.35) continue; u.s = q + (u.s >= q ? 1.45 : -1.45); const e = at(u.s, {}); m.position.set(e.x + e.tz * u.lat, e.y, e.z - e.tx * u.lat); if (u.rep) repPut(m); } } q += R(90, 160); } }
  // palms + bananas in gardens and on open-view sides
  const green = [];
  for (const z of zones) for (let q = z.a + 3; q < z.b && !z.pier; q += R(7, 12)) {
    if (z.t === 'garden') { green.push([q, rnd() < 0.5 ? 1 : -1, R(2, 5), rnd() < 0.5 ? 'palm' : 'banana']); }
    else { green.push([q, z.side, R(1.0, 2.4), rnd() < 0.5 ? 'palm' : 'banana']); }
  }
  /* v60: the palms and banana plants by the road are photo trees like all the others, and sway (they were pale plastic-looking 3D models; the two model files, 4 MB, are deleted) */
  for (const [q, side, off, nm] of green) { const p = at(q, {}), lat = (W + off + (nm === 'palm' ? 0.6 : 0)) * side, h = (nm === 'palm' ? 8.6 : 4.3) * R(0.8, 1.2); treeCard(nm === 'palm' ? 't2_canary_palm.webp' : 't2_banana.webp', nm === 'palm' ? 0.694 : 0.782, h, p.x + p.tz * lat, p.y - 0.4, p.z - p.tx * lat, rnd() * 6.28); }
  // lamp poles with arm over the road
}
const pA = loadProps();
// ---------- v19: the 3D toboggan, its riders and the animated carreiros (simple built ones stand in until they arrive; #lofi keeps them) ----------
let HD = 0, cplG = null; const PP = [0.6, 0.5, -2.12]; window.__PP = PP; const qT = new THREE.Quaternion(), zAx = new THREE.Vector3(0, 0, 1);
const _asC = {}; const addScript = (u) => _asC[u] || (_asC[u] = new Promise((res0) => { window.__pend = (window.__pend || 0) + 1; const res = (v) => { window.__pend--; res0(v); }; let n = 0; const go = () => { const e = document.createElement('script'); e.src = u; e.onload = () => { ldTick(); res(1); }; e.onerror = () => { e.remove(); if (++n < 5) setTimeout(go, 700 * n); else { ldTick(); res(0); } }; document.head.appendChild(e); }; go(); /* a dropped connection is tried again, it no longer costs you the proper people */ }));
const glbParse = (name) => new Promise((res) => { const raw = glbBuf(name); if (!raw) return res(null); new THREE.GLTFLoader().parse(raw, '', (g) => { ldTick(); res(g); }, () => { ldTick(); res(null); }); });

function repPut(m) { const g = m.userData.rep, u = m.userData, q = at(u.s, {}); g.position.copy(m.position); g.rotation.y = Math.atan2(q.tx, q.tz) + Math.PI + Math.sign(u.lat || 1) * (0.55 + (u.tw || 0)); }
function cutRopes(o) { // the photo had him holding ropes: drop the faces that join a forearm/hand to the body, they stretch when the arms move
  const geo = o.geometry, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight, ix = geo.index; if (!si || !ix) return;
  const F = (b) => (b >= 7 && b <= 12) || (b >= 14 && b <= 19), LB = (b) => b <= 2 || b >= 20; let n = 0;
  const bad = (v) => { let a = 0, l = 0; for (let k = 0; k < 4; k++) { const w = sw.array[v * 4 + k], b = si.array[v * 4 + k]; if (F(b)) a += w; else if (LB(b)) l += w; } return a > 0.2 && l > 0.2 ? 2 : a > l ? 1 : l > 0.5 ? -1 : 0; };
  for (let i = 0; i < ix.count; i += 3) { const d = [bad(ix.getX(i)), bad(ix.getX(i + 1)), bad(ix.getX(i + 2))]; if (d.includes(2) || (d.includes(1) && d.includes(-1))) { ix.setX(i + 1, ix.getX(i)); ix.setX(i + 2, ix.getX(i)); n++; } }
  ix.needsUpdate = true; window.__cut = n;
  /* taking those faces away leaves a gap under the arm, and through it you saw the dark inside of the model: a hole in the shirt. A plain linen shape inside the chest closes it */
  const K = o.skeleton, bi = K ? K.bones.findIndex((b) => b.name === 'bone_2') : -1; if (bi < 0) return; const e = new THREE.Mesh(cutRopes.g || (cutRopes.g = new THREE.SphereGeometry(1, 18, 12)), cutRopes.m || (cutRopes.m = new THREE.MeshLambertMaterial({ color: 0x958f87 /* in the shade under the arm */, emissive: 0x1f1c19 })));
  e.matrixAutoUpdate = false; e.matrix.copy(K.boneInverses[bi]).multiply(new THREE.Matrix4().compose(new THREE.Vector3(-0.012, 0.185, 0), new THREE.Quaternion(), new THREE.Vector3(0.06, 0.115, 0.076))); e.frustumCulled = false; Promise.resolve().then(() => K.bones[bi].add(e)); }
async function loadHD() {
  if (/lofi/.test(location.hash)) return;
  await addModel('tob'); const tg = await glbParse('tob');
  if (tg) {
    cplG = new THREE.Group(); const h = new THREE.Group(); h.add(cplG); h.scale.setScalar(1.1); h.position.set(0, 0, -0.02);
    sled.children.forEach((ch) => { if (ch !== pushers[0].g && ch !== pushers[1].g) ch.visible = false; }); sled.add(h); HD = 1;
    {
      const firstMesh = (sc) => { let m = null; sc.traverse((o) => { if (o.isMesh && !m) m = o; }); return m; };
      const mkTex = (m, SZ, lit) => { const old = m.material, tx = old.emissiveMap || old.map, cv = document.createElement('canvas'); cv.width = cv.height = SZ; const cx = cv.getContext('2d'); cx.drawImage(tx.image, 0, 0, SZ, SZ); const ct = new THREE.CanvasTexture(cv); ct.flipY = tx.flipY; ct.anisotropy = maxAniso; m.material = lit ? new THREE.MeshLambertMaterial({ map: ct, color: 0x9a9a9a, emissive: 0x4a4a4a, emissiveMap: ct, side: THREE.DoubleSide }) : new THREE.MeshLambertMaterial({ map: ct, color: 0x585858, emissive: 0x8c8c8c, emissiveMap: ct, side: THREE.DoubleSide }); m.material.toneMapped = false; m.castShadow = true; return { cx, ct, SZ, src: cx.getImageData(0, 0, SZ, SZ) }; };
      const fit = (sc) => { const b = new THREE.Box3().setFromObject(sc), c = b.getCenter(new THREE.Vector3()); sc.position.set(-c.x, -b.min.y, -c.z); const g = new THREE.Group(); g.add(sc); g.traverse((o) => o.layers.enable(1)); return g; };
      const tT = mkTex(firstMesh(tg.scene), 2048, 1), tobG = fit(tg.scene); tobG.scale.setScalar(RP.kt); cplG.add(tobG); window.__tobG = tobG;
      const seats = [new THREE.Group(), new THREE.Group()]; seats.forEach((g) => cplG.add(g)); window.__seats = seats; const RC = {};
      await addScript('rdata.js'); const RD = window.RD || {};
      const MS = 1024; const loadMap = (n) => new Promise((res) => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = MS; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(im, 0, 0, MS, MS); const d = g.getImageData(0, 0, MS, MS).data, o = new Uint8Array(MS * MS); for (let i = 0; i < MS * MS; i++) o[i] = Math.round(d[i * 4] / 60); res(o); }; im.onerror = () => res(null); im.src = 'textures/rm_' + n + '.webp'; });
      const FABD = {}, fabNeed = (sel, again) => { if (!sel || !sel.f) return true; const F = FABD[sel.f]; if (F && F.d) return true; if (!F) { const o = FABD[sel.f] = { cb: [again] }, im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.drawImage(im, 0, 0, 256, 256); o.d = g.getImageData(0, 0, 256, 256).data; const cb = o.cb; o.cb = []; cb.forEach((f) => f()); }; im.src = 'textures/fb_' + sel.f + '.jpg'; } else F.cb.push(again); return false; };
      const regRefs = (T, map) => { const sm = [0, 0, 0, 0, 0], n = [0, 0, 0, 0, 0], a = T.src.data, q = T.SZ / MS; for (let y = 0; y < MS; y += 2) for (let x = 0; x < MS; x += 2) { const r = map[y * MS + x]; if (!r || r > 4) continue; const i = (((y * q) | 0) * T.SZ + ((x * q) | 0)) * 4; sm[r] += (a[i] + a[i + 1] + a[i + 2]) / 3; n[r]++; } return sm.map((v, k) => n[k] ? v / n[k] : 128); };
      const regPaint = (T, map, ref, sels, again) => { for (const sl of sels) if (sl && !fabNeed(sl, again)) return; const { cx, ct, SZ, src } = T, d = new ImageData(new Uint8ClampedArray(src.data), SZ, SZ), a = d.data, q = MS / SZ;
        if (map) for (let y = 0; y < SZ; y++) { const my = ((y * q) | 0) * MS; for (let x = 0; x < SZ; x++) { const rg = map[my + ((x * q) | 0)]; if (!rg) continue; const sl = sels[rg]; if (sl == null) continue; const i = (y * SZ + x) * 4, r = a[i], g = a[i + 1], b = a[i + 2];
            if (sl.m) { a[i] = Math.min(255, r * sl.m[0]); a[i + 1] = Math.min(255, g * sl.m[1]); a[i + 2] = Math.min(255, b * sl.m[2]); continue; }
            if (sl.w) { const w = Math.min(255, (r * 0.5 + g * 0.4 + b * 0.1) * 1.45 + 18), k = sl.w; a[i] = r + (w - r) * k; a[i + 1] = g + (w * 0.98 - g) * k; a[i + 2] = b + (w * 0.93 - b) * k; continue; }
            const f = Math.min(1.7, Math.max(0.28, ((r + g + b) / 3) / ref[rg])); let cr, cg, cb;
            if (sl.f) { const F = FABD[sl.f].d, kk = sl.k || 5, j = (((((y * kk) % SZ) * 256 / SZ) | 0) * 256 + ((((x * kk) % SZ) * 256 / SZ) | 0)) * 4; cr = F[j]; cg = F[j + 1]; cb = F[j + 2]; }
            else { const c = typeof sl === 'number' ? sl : sl.c; cr = c >> 16; cg = (c >> 8) & 255; cb = c & 255; }
            a[i] = Math.min(255, cr * f); a[i + 1] = Math.min(255, cg * f); a[i + 2] = Math.min(255, cb * f); } }
        cx.putImageData(d, 0, 0); ct.needsUpdate = true; };
      // hats, built in code (unit = head radius, origin at the crown of the head)
      const HM = (c) => new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide }), hm = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.layers.enable(1); return m; };
      const mkHat = (k) => { const g = new THREE.Group(); g.layers.enable(1); const cyl = (rt, rb, h, m, y, z, seg) => hm(new THREE.CylinderGeometry(rt, rb, h, seg || 30), m, 0, y, z || 0), dome = (r, m, y, sy, z) => { const d = hm(new THREE.SphereGeometry(r, 26, 14, 0, 6.2832, 0, 1.5708), m, 0, y, z || 0); d.scale.y = sy; return d; };
        // origin = the hat band, which sits half a head-radius below the crown of the head
        if (k === 'boater') { const st = HM(0xe9d596); g.add(cyl(1.62, 1.62, 0.07, st, 0), cyl(1.0, 1.03, 0.78, st, 0.39), cyl(1.045, 1.045, 0.22, HM(0x1d2430), 0.15), cyl(1.0, 1.0, 0.02, HM(0xdcc684), 0.785)); }
        else if (k === 'sun') { const st = HM(0xf0e2b8); const b = hm(new THREE.CylinderGeometry(1.0, 2.25, 0.3, 34, 1, true), st, 0, -0.1, 0); g.add(b, dome(1.03, st, 0.02, 0.72), cyl(1.05, 1.06, 0.15, HM(0xd8486a), 0.1)); }
        else if (k === 'flat') { const tw = HM(0x6b6457), c = hm(new THREE.SphereGeometry(1.16, 26, 14), tw, 0, 0.2, 0.1); c.scale.set(1.04, 0.36, 1.16); c.rotation.x = 0.1; const pk = hm(new THREE.CylinderGeometry(0.9, 0.9, 0.05, 24, 1, false, -1.0, 2.0), HM(0x5a5348), 0, -0.06, 0.72); pk.rotation.x = 0.16; g.add(c, pk, hm(new THREE.SphereGeometry(0.07, 8, 6), tw, 0, 0.5, 0.08)); }
        else if (k === 'cap') { const rd = HM(0xc4262c), dk = HM(0x9c1c22); const pk = hm(new THREE.CylinderGeometry(0.95, 0.95, 0.05, 24, 1, false, -0.85, 1.7), dk, 0, 0.04, 0.82); pk.rotation.x = 0.12; g.add(dome(1.04, rd, 0, 0.74), pk, hm(new THREE.SphereGeometry(0.09, 8, 6), HM(0xf2f2f2), 0, 0.79, 0)); }
        else if (k === 'flowers') { const lf = HM(0x3d7a3a); const t = hm(new THREE.TorusGeometry(1.0, 0.1, 8, 28), lf, 0, 0.05, 0); t.rotation.x = Math.PI / 2; g.add(t); const cs = [0xe8486a, 0xf2c14e, 0xff8a3a, 0xb05ad6, 0xf7f3ea, 0xe8486a, 0xff8a3a, 0xf2c14e, 0xb05ad6, 0xf7f3ea, 0xe8486a, 0xf2c14e]; cs.forEach((c, i) => { const a = i / cs.length * 6.283, f = new THREE.Group(); f.position.set(Math.sin(a) * 1.03, 0.09, Math.cos(a) * 1.03); for (let p = 0; p < 5; p++) { const pa = p / 5 * 6.283; f.add(hm(new THREE.SphereGeometry(0.1, 7, 5), HM(c), Math.cos(pa) * 0.11, Math.sin(pa) * 0.11, 0)); } f.add(hm(new THREE.SphereGeometry(0.07, 7, 5), HM(0xffe27a), 0, 0, 0.05)); f.rotation.y = a; f.scale.setScalar(i % 2 ? 1.25 : 1); g.add(f); const l = hm(new THREE.SphereGeometry(0.13, 6, 4), lf, Math.sin(a + 0.26) * 1.05, 0.0, Math.cos(a + 0.26) * 1.05); l.scale.set(1, 0.4, 1); g.add(l); }); }
        else if (k === 'barrete') { const br = HM(0x7a5236), cr = HM(0xe9dfc6); const d = dome(1.06, br, 0, 0.92); g.add(d, cyl(1.075, 1.075, 0.16, cr, 0.08), cyl(1.0, 1.04, 0.07, cr, 0.42), hm(new THREE.SphereGeometry(0.2, 10, 8), cr, 0, 1.08, 0)); for (const sx of [-1, 1]) { const f = hm(new THREE.SphereGeometry(0.46, 14, 10), br, sx * 0.94, -0.4, -0.05); f.scale.set(0.22, 1.05, 0.9); const tie = hm(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 6), cr, sx * 0.95, -1.05, -0.05); g.add(f, tie, hm(new THREE.SphereGeometry(0.08, 8, 6), cr, sx * 0.95, -1.32, -0.05)); } }
        else if (k === 'carapuca') { const bl = HM(0x1f3f8a), rd = HM(0xc0302c); g.add(dome(1.0, bl, 0.05, 0.72, -0.03), cyl(1.02, 1.03, 0.1, rd, 0.07, -0.03)); const t = hm(new THREE.CylinderGeometry(0.02, 0.09, 1.25, 8), bl, 0, 1.25, -0.18); t.rotation.x = -0.2; g.add(t, hm(new THREE.SphereGeometry(0.06, 8, 6), rd, 0, 1.87, -0.31)); }
        else if (k === 'santa') { const rd = HM(0xc8262c), wh = HM(0xf6f4ee); const c1 = hm(new THREE.CylinderGeometry(0.62, 1.03, 0.75, 24), rd, 0, 0.55, -0.08); c1.rotation.x = -0.18; const c2 = hm(new THREE.CylinderGeometry(0.2, 0.62, 0.75, 20), rd, 0.2, 1.12, -0.36); c2.rotation.set(-0.55, 0, -0.45); const c3 = hm(new THREE.CylinderGeometry(0.1, 0.2, 0.5, 14), rd, 0.55, 1.3, -0.62); c3.rotation.set(-0.9, 0, -1.2); g.add(cyl(1.09, 1.11, 0.32, wh, 0.14), c1, c2, c3, hm(new THREE.SphereGeometry(0.22, 12, 10), wh, 0.86, 1.2, -0.72)); }
        g.rotation.x = -0.07; return g; };
      const HF0 = [1, 0, 0, 0, 0, 0], HATF = { sofia: HF0, ricardo: HF0, matilde: HF0, agostinho: HF0, tomas: HF0, amelia: HF0 };
      const measHead = (m, G, rd) => { G.updateMatrixWorld(true); const M = new THREE.Matrix4().copy(G.matrixWorld).invert().multiply(m.matrixWorld), P = m.geometry.attributes.position, v = new THREE.Vector3(), pts = [], nk = rd.nk || 1.55; let top = -1e9;
        for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); if (v.y > nk) { pts.push(v.x, v.y, v.z); if (v.y > top) top = v.y; } } const HH = top - nk, pc = (a, q) => a[Math.floor((a.length - 1) * q)];
        const band = (y0, y1, zmin) => { const xs = [], zs = []; for (let i = 0; i < pts.length; i += 3) if (pts[i + 1] >= y0 && pts[i + 1] <= y1 && (zmin == null || pts[i + 2] > zmin)) { xs.push(pts[i]); zs.push(pts[i + 2]); } xs.sort((a, b) => a - b); zs.sort((a, b) => a - b); return { xs, zs }; };
        const rad = (d) => { const b = band(top - d - 0.012, top - d + 0.012); if (b.xs.length < 12) return null; const x0 = pc(b.xs, 0.02), x1 = pc(b.xs, 0.98), z0 = pc(b.zs, 0.02), z1 = pc(b.zs, 0.98); return { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, rx: (x1 - x0) / 2, rz: (z1 - z0) / 2 }; };
        let d = 0.2 * HH, r = null; for (let k = 0; k < 5; k++) { const q = rad(d); if (!q) break; r = q; d = 0.58 * (q.rx + q.rz) / 2; } if (!r) return null; { const d2 = 0.36 * HH, q2 = rad(d2); if (q2 && q2.rx > r.rx * 0.9 && q2.rx < r.rx * 1.35) { r = q2; d = d2; } }
        const fzs = []; for (let i = 0; i < pts.length; i += 3) if (pts[i + 1] > top - 0.62 * HH && pts[i + 1] < top - 0.4 * HH && Math.abs(pts[i] - r.cx) < 0.035) fzs.push(pts[i + 2]); fzs.sort((a, b) => a - b); const zf = fzs.length > 6 ? pc(fzs, 0.97) : r.cz + r.rz, fx = r.cx, fw = band(top - 0.6 * HH, top - 0.4 * HH, r.cz + r.rz * 0.3), w = fw.xs.length > 8 ? pc(fw.xs, 0.98) - pc(fw.xs, 0.02) : r.rx * 2;
        return { top, HH, d, cx: r.cx, cz: r.cz, rx: r.rx, rz: r.rz, zf, fx, fw: w }; };
      const HEADK = { ricardo: 0.87, agostinho: 0.87, matilde: 0.95 };
      const headScale = (geo, rd, k) => { geo.computeBoundingBox(); const bb = geo.boundingBox, P = geo.attributes.position, H = bb.max.y - bb.min.y, ny = bb.min.y + rd.nk, px = (bb.min.x + bb.max.x) / 2 + rd.nx, pz = (bb.min.z + bb.max.z) / 2 + rd.nz, y0 = ny - 0.035 * H, y1 = ny + 0.02 * H;
        for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y < y0) continue; const t = Math.min(1, (y - y0) / (y1 - y0)), kk = 1 + (k - 1) * t * t * (3 - 2 * t); P.setXYZ(i, px + (P.getX(i) - px) * kk, y > ny ? ny + (y - ny) * kk : y, pz + (P.getZ(i) - pz) * kk); } P.needsUpdate = true; geo.computeBoundingBox(); geo.computeBoundingSphere(); };
      // v58: riders with a real skeleton. They sit by their bones and flail when they fall.
      const RIGS = { sofia: { key: 'r_sofia3', seated: 1, fall: 'r_sofia2' } }; // seated look = the earlier model with a skeleton (head and shoulders move); for wipeouts a full-skeleton body swaps in and flails
      const rigRider = async (i, nm, sub) => { const cfg = RIGS[nm], key = sub || cfg.key, lim = !sub && cfg.seated; if (!(window.GLBS && window.GLBS[key])) await addModel(key); const g = await glbParse(key); if (!g) return null; const sc = g.scene, B = {}; let sm = null; sc.traverse((o) => { if (o.isSkinnedMesh && !sm) sm = o; if (o.isBone) B[o.name] = o; o.frustumCulled = false; }); if (!sm || !B.Hips || !B.Head) return null;
        const rest = {}; for (const k in B) rest[k] = B[k].quaternion.clone(); const hipP = B.Hips.position.clone(), SIT = { LeftUpLeg: [-1.5, 0, 0], RightUpLeg: [-1.5, 0, 0], LeftLeg: [1.5, 0, 0], RightLeg: [1.5, 0, 0], LeftArm: [0, 0, -0.85], RightArm: [0, 0, 0.85], LeftForeArm: [0, 0.85, 0], RightForeArm: [0, -0.85, 0] }; if (lim) for (const k in SIT) delete SIT[k]; else B.Head.scale.multiplyScalar(0.93); /* hands rest on the thighs with the elbows bending the natural way; head a touch smaller */
        const sit = () => { for (const k in B) B[k].quaternion.copy(rest[k]); B.Hips.position.copy(hipP); for (const k in SIT) if (B[k]) { B[k].rotation.x += SIT[k][0]; B[k].rotation.y += SIT[k][1]; B[k].rotation.z += SIT[k][2]; } };
        sit(); sc.updateMatrixWorld(true); sm.skeleton.update();
        const P = sm.geometry.attributes.position, bp = new Float32Array(P.count * 3), v = new THREE.Vector3(), bb = new THREE.Box3(); for (let k = 0; k < P.count; k++) { sm.boneTransform(k, v); v.applyMatrix4(sm.matrixWorld); bp[k * 3] = v.x; bp[k * 3 + 1] = v.y; bp[k * 3 + 2] = v.z; bb.expandByPoint(v); }
        const kS = 1.896 / (bb.max.y - bb.min.y), cx0 = (bb.min.x + bb.max.x) / 2, cz0 = (bb.min.z + bb.max.z) / 2, hd = B.Head.getWorldPosition(new THREE.Vector3()), hp = B.Hips.getWorldPosition(new THREE.Vector3()), gx = (x) => (x - cx0) * kS, gy = (y) => (y - bb.min.y) * kS, gz = (z) => (z - cz0) * kS;
        let sy = 1e9, sb = 1e9; for (let k = 0; k < P.count; k++) { const x = bp[k * 3], y = bp[k * 3 + 1], z = bp[k * 3 + 2]; if (Math.abs(z - hp.z) < 0.05 && Math.abs(x - hp.x) < 0.12 && y < sy) sy = y; } for (let k = 0; k < P.count; k++) { const y = gy(bp[k * 3 + 1]); if (y > gy(sy) + 0.05 && y < gy(sy) + 0.4 && bp[k * 3 + 2] < sb) sb = bp[k * 3 + 2]; }
        const top = 1.896, rd = RD[nm] = { h: [gx(hd.x), top, gz(hd.z) + 0.02, 0.17], sb: gz(sb), nk: top - 0.33, nx: gx(hd.x), nz: gz(hd.z), sy: gy(sy) }; window.__rigRD = rd;
        const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(bp, 3)); const bm = new THREE.Mesh(bg); bm.visible = false; sc.add(bm);
        const old = sm.material, tx = old.map || old.emissiveMap, SZ = sub ? 1024 : 2048 /* the falling body is only seen from a distance */, cv = document.createElement('canvas'); cv.width = cv.height = SZ; const cx = cv.getContext('2d'); cx.drawImage(tx.image, 0, 0, SZ, SZ); const ct = new THREE.CanvasTexture(cv); ct.flipY = tx.flipY; ct.encoding = tx.encoding; ct.anisotropy = maxAniso; sm.material = new THREE.MeshLambertMaterial({ map: ct, color: 0x9c9c9c, emissive: 0x666666, emissiveMap: ct, skinning: true }); sm.castShadow = true; if (old.dispose) old.dispose();
        sc.scale.setScalar(kS); sc.position.set(-cx0 * kS, -bb.min.y * kS, -cz0 * kS); const G = new THREE.Group(); G.add(sc); G.traverse((o) => o.layers.enable(1));
        const hat = new THREE.Group(), hm2 = measHead(bm, G, rd), hpv = new THREE.Group(), hM = new THREE.Matrix4(); let hM0 = null; hpv.matrixAutoUpdate = false; G.add(hpv); hpv.add(hat); let Gf = G; const follow = () => { Gf.updateWorldMatrix(true, false); B.Head.updateWorldMatrix(true, false); hM.copy(Gf.matrixWorld).invert().multiply(B.Head.matrixWorld); if (!hM0) hM0 = hM.clone().invert(); hpv.matrix.copy(hM).multiply(hM0); }; follow(); /* hat and mask ride on the head bone, so they turn and tumble with the head */ (window.__HM = window.__HM || {})[nm] = hm2; if (window.GLBS) delete window.GLBS[key]; RC.__n = (RC.__n || 0) + 1;
        if (!lim && B.LeftUpLeg) { // modesty shorts under the dress: they follow the thigh bones, so nothing shows when she sits or tumbles
          const wm = new THREE.MeshLambertMaterial({ color: 0xe9e4da, emissive: 0x2c2a27 }), inv = 1 / (B.LeftUpLeg.getWorldScale(new THREE.Vector3()).y || 1);
          for (const [u, l] of [['LeftUpLeg', 'LeftLeg'], ['RightUpLeg', 'RightLeg']]) { if (!B[u] || !B[l]) continue; const len = B[l].position.length(), dir = B[l].position.clone().normalize(), R = 0.108 * inv, cg = new THREE.CylinderGeometry(R, R * 0.9, len * 0.9, 14, 1), c = new THREE.Mesh(cg, wm); c.position.copy(dir).multiplyScalar(len * 0.46); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); c.castShadow = true; c.frustumCulled = false; B[u].add(c);
            { // a panel from each thigh to the middle closes the gap between the legs, so the dress reads as a knee-length skirt from the front
              const o = B[u === 'LeftUpLeg' ? 'RightUpLeg' : 'LeftUpLeg']; if (o) { const m = B[u].worldToLocal(B[u].getWorldPosition(new THREE.Vector3()).lerp(o.getWorldPosition(new THREE.Vector3()), 0.5)), X = m.clone().addScaledVector(dir, -m.dot(dir)), hw = X.length(); if (hw > 1e-5) { X.normalize(); const Z = new THREE.Vector3().crossVectors(X, dir), bx = new THREE.Mesh(new THREE.BoxGeometry(hw * 1.15, len * 0.9, R * 1.75), wm); bx.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, dir, Z)); bx.position.copy(dir).multiplyScalar(len * 0.46).addScaledVector(X, hw * 0.5); bx.frustumCulled = false; B[u].add(bx); } } } }
          const hs = new THREE.Mesh(new THREE.SphereGeometry(0.155 * inv, 14, 10), wm); hs.scale.set(1.12, 0.8, 0.95); hs.position.set(0, -0.03 * inv, 0); hs.frustumCulled = false; B.Hips.add(hs); }
        const mixer = new THREE.AnimationMixer(sc); let act = null; if (g.animations && g.animations[0]) { const c = g.animations[0]; c.tracks = c.tracks.filter((t) => /\.quaternion$/.test(t.name)); act = mixer.clipAction(c); act.loop = THREE.LoopPingPong; }
        let fb = null; if (lim && cfg.fall) rigRider(i, nm, cfg.fall).then((f) => { if (f) { fb = f; f.sc.visible = false; G.add(f.sc); f.setG(G); } });
        const rig = { on: 0, fall() { if (fb) { this.sw = 0; sc.visible = false; fb.sc.visible = true; fb.hpv.add(hat); fb.rig.fall(); this.on = 1; return; } if (act) { act.reset().play(); this.on = 1; } }, sit() { if (fb) { fb.rig.sit(); fb.sc.visible = false; sc.visible = true; hpv.add(hat); } if (act) act.stop(); this.on = 0; sit(); }, ph: i * 1.7 + 0.4, t: 0, up: 0, ch: 0, wv: 0, wn: 4 + (i % 3) * 3, ln: 0,
          tick(dt) { if (sub && !sc.visible) return; if (this.on) { if (!fb) mixer.update(dt); this.pn = 0; follow(); return; } { const n = performance.now(); dt = this.pn ? Math.min(0.05, (n - this.pn) / 1000) : 0.016; this.pn = n; } // v58 gestures: lean into corners, hands up on jumps and big moments, a wave now and then, heads that look about
            const run = S.state === 'run', t = (this.t += dt) + this.ph; this.ch = Math.max(0, this.ch - dt); const want = run && (S.jy > 0.25 || this.ch > 0) ? 1 : 0; this.up += (want - this.up) * Math.min(1, dt * 7);
            if (run && !want && S.v > 4) { this.wn -= dt; if (this.wn < 0) { this.wv = 1.9; this.wn = 9 + Math.random() * 9; } } this.wv = Math.max(0, this.wv - dt); const wv = this.wv > 0 ? Math.sin(Math.min(1, (1.9 - this.wv) * 4, this.wv * 4) * 1.5708) : 0;
            const lt = run ? Math.max(-0.3, Math.min(0.3, -S.vx * 0.06 - S.steer * 0.14)) : 0; this.ln += (lt - this.ln) * Math.min(1, dt * 5); const ln = this.ln, up = this.up, sd = (window.__GS || [1, 1.4]);
            sit(); if (lim) { if (B.Spine02) B.Spine02.rotation.z += ln * 0.16; if (B.neck) B.neck.rotation.z -= ln * 0.3; B.Head.rotation.z -= ln * 0.3; B.Head.rotation.y += Math.sin(t * 0.6) * 0.3 + Math.sin(t * 0.23) * 0.2 + (this.ch > 0 ? Math.sin(t * 9) * 0.12 : 0); B.Head.rotation.x += Math.sin(t * 0.9) * 0.05 - up * 0.22; follow(); return; } B.Spine.rotation.z += ln * 0.5 * sd[0]; if (B.Spine02) B.Spine02.rotation.z += ln * 0.5 * sd[0]; B.Head.rotation.z -= ln * 0.6 * sd[0]; B.Head.rotation.y += Math.sin(t * 0.6) * 0.22 + (wv ? 0.35 * wv * (this.ph > 1 ? 1 : -1) : 0); B.Spine.rotation.x += Math.sin(t * 2.3) * 0.012 - up * 0.12;
            const wb = Math.sin(t * 13) * 0.22; if (B.LeftArm) { B.LeftArm.rotation.z += up * 2.0 * sd[1]; B.RightArm.rotation.z -= up * 2.0 * sd[1]; if (B.LeftForeArm) { B.LeftForeArm.rotation.z += up * wb; B.RightForeArm.rotation.z -= up * wb; B.LeftForeArm.rotation.x -= up * 0.4; B.RightForeArm.rotation.x -= up * 0.4; } }
            if (wv) { const L = this.ph > 1, A = L ? B.LeftArm : B.RightArm, F = L ? B.LeftForeArm : B.RightForeArm, k = L ? 1 : -1; A.rotation.z += k * wv * 1.75 * sd[1]; if (F) { F.rotation.x -= wv * 0.4; F.rotation.z += k * wv * (0.5 + Math.sin(t * 11) * 0.45); } } follow(); } }; window.__cheer = (d) => { for (const r of window.__rigs || []) r.ch = Math.max(r.ch, d || 1.6); }; (window.__rigs = window.__rigs || []).push(rig); G.userData.rig = rig; if (sub) { RC.__n--; return { sc, rig, hpv, setG(g) { Gf = g; g.add(hpv); } }; }
        return (RC[i] = { nm, G, T: { ct }, map: null, M: hm2, kz: RID[i][5] || 1, use: 0, ref: null, hat, hk: undefined, h: rd.h.slice(), sy: rd.sy, sb: rd.sb, sig: '', rig }); };
      const getRider = async (i) => { if (RC[i]) return RC[i]; const nm = RID[i][1], key = 'r_' + nm; if (RIGS[nm]) return rigRider(i, nm); if (!(window.GLBS && window.GLBS[key])) await addModel(key); const g = await glbParse(key); if (!g) return null; const m = firstMesh(g.scene), rd = RD[nm] || {}, hk = HEADK[nm] || 1; if (hk !== 1 && rd.nk) headScale(m.geometry, rd, hk); const T = mkTex(m, 2048), G = fit(g.scene), map = await loadMap(nm), hat = new THREE.Group(), hm2 = measHead(m, G, rd); G.add(hat); (window.__HM = window.__HM || {})[nm] = hm2; if (window.GLBS) delete window.GLBS[key]; RC.__n = (RC.__n || 0) + 1;
        return (RC[i] = { nm, G, T, map, M: hm2, kz: RID[i][5] || 1, use: 0, ref: map ? regRefs(T, map) : null, hat, hk: undefined, h: (() => { const h = (rd.h || [0, 1.85, -0.1, 0.18]).slice(); if (hk !== 1 && rd.nk) { h[1] = rd.nk + (h[1] - rd.nk) * hk; h[0] = rd.nx + (h[0] - rd.nx) * hk; h[2] = rd.nz + (h[2] - rd.nz) * hk; h[3] *= hk; } return h; })(), sy: rd.sy || 0.53, sb: rd.sb || 0, sig: '' }); };
      const paintR = (R, c) => { const sig = JSON.stringify([c.top, c.bot, c.shoe, c.hair]); if (R.map && R.sig !== sig) { R.sig = sig; regPaint(R.T, R.map, R.ref, [null, c.top, c.bot, c.shoe, c.hair], () => { R.sig = ''; if (window.__reCust) window.__reCust(); }); }
        const bx = c.build || 1, kz = Math.pow(bx, 0.8), ks = RP.kr * R.kz; R.G.scale.set(ks * bx, ks * (1 + (bx - 1) * 0.1), ks * kz);
        if (R.hk !== c.hat) { R.hk = c.hat; while (R.hat.children.length) R.hat.remove(R.hat.children[0]); if (c.hat) R.hat.add(mkHat(c.hat)); }
        const h = R.h, hf = (window.__HF || HATF)[R.nm] || [1, 0, 0, 0, 0], rr = Math.min(Math.max(h[3], 0.128), 0.152), r = rr * 1.0 * hf[0]; if (!R.msk) { const mg = new THREE.PlaneGeometry(1, 1, 14, 1), mp = mg.attributes.position, MR = 0.72; for (let i = 0; i < mp.count; i++) { const th = mp.getX(i) / MR; mp.setX(i, MR * Math.sin(th)); mp.setZ(i, MR * (Math.cos(th) - 1)); } R.msk = new THREE.Mesh(mg, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xd8d8d8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 })); R.msk.layers.enable(1); R.hat.parent.add(R.msk); } const seatK = (window.__RAB || [])[1] === R ? 'B' : 'A', mkSig = c.mask === 'photo' ? 'photo' + (window.__faceV || 0) : c.mask; let mkUrl = c.mask ? 'textures/mk_' + c.mask + '.webp' : ''; if (c.mask === 'photo') { let d = null; try { d = localStorage.getItem('mtFace' + seatK); } catch (_) {} if (d) mkUrl = d; }
      if (R.mk !== mkSig) { R.mk = mkSig; R.msk.visible = false; if (c.mask) { const want = mkSig, ld = (tries) => new THREE.TextureLoader().load(mkUrl, (t) => { if (R.mk !== want) return; R.msk.visible = true; R.msk.material.map = t; R.msk.material.needsUpdate = true; const hh = R.M ? R.M.HH * (c.mask === 'carnival' ? 0.62 : c.mask === 'photo' ? 1.2 : 0.95) * (hf[6] || 1) : rr * (c.mask === 'carnival' ? 1.5 : c.mask === 'photo' ? 3.2 : 2.25), mw = hh * t.image.width / t.image.height; if (R.M) { const q = R.M, ea = q.rx + 0.03, eb = Math.max(q.zf - q.cz, q.rz) + 0.02, ar = (ea + eb) / 2, g2 = new THREE.PlaneGeometry(1, 1, 24, 1), p2 = g2.attributes.position; for (let i = 0; i < p2.count; i++) { const th = Math.max(-1.5, Math.min(1.5, p2.getX(i) * mw * 1.12 / ar)); p2.setX(i, ea * Math.sin(th)); p2.setY(i, p2.getY(i) * hh * 1.08); p2.setZ(i, eb * Math.cos(th)); } p2.needsUpdate = true; g2.computeBoundingSphere(); R.msk.geometry.dispose(); R.msk.geometry = g2; R.msk.userData.wrap = 1; R.msk.scale.set(1, 1, 1); R.msk.position.x = q.cx + (hf[5] || 0); R.msk.position.z = q.cz + (hf[4] || 0); } else R.msk.scale.set(mw / bx, hh, mw / kz); }, undefined, () => { if (tries < 4 && R.mk === want) setTimeout(() => ld(tries + 1), 600 * (tries + 1)); }); ld(0); } } if (R.M) { const q = R.M, rz = Math.min(Math.max(q.rz, q.rx * 0.95), q.rx * 1.28), ra = (q.rx + rz) / 2 * 1.14 * hf[0], CH = { boater: 0.79, sun: 0.7, flat: 0.62, cap: 0.68, barrete: 0.92, carapuca: 0.68, santa: 0.86 }[R.hk], sy = CH ? Math.max(ra * 0.92, (q.d + 0.034) / CH) : ra; R.msk.position.set(q.cx + (hf[5] || 0), q.top - q.HH * (R.mk === 'carnival' ? 0.5 : 0.62) + hf[3], R.msk.userData.wrap ? q.cz + hf[4] : q.zf + 0.006 + hf[4]); R.hat.position.set(q.cx, q.top - q.d + hf[1], q.cz + hf[2]); R.hat.scale.set(q.rx * 1.14 * hf[0] / bx * Math.min(bx, 1.12), sy, rz * 1.14 * hf[0] / kz * Math.min(kz, 1.1)); } else { R.msk.position.set(h[0] + (hf[5] || 0), h[1] - rr * (R.mk === 'carnival' ? 0.96 : 1.1) - (c.mask === 'photo' ? rr * 0.42 : 0) + hf[3], h[2] + rr * 0.92 + hf[4]); R.hat.position.set(h[0], h[1] - r * 0.5 + hf[1], h[2] + r * 0.04 + hf[2]); R.hat.scale.set(r / bx * Math.min(bx, 1.12), r, r / kz * Math.min(kz, 1.1)); } };
      const tMap = await loadMap('tob'), tRef = tMap ? regRefs(tT, tMap) : null; let tSig = '';
      const paintT = (c) => { const sig = JSON.stringify([c.wick, c.cush, c.run]); if (sig === tSig) return; tSig = sig; regPaint(tT, tMap, tRef, [null, c.wick, c.cush, c.run], () => { tSig = ''; if (window.__reCust) window.__reCust(); }); };
      // throw draped over the seat back
      const knitT = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128); for (let y = 0; y < 128; y += 8) for (let x = 0; x < 128; x += 8) { const v = 205 + (Math.random() * 30 | 0); g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; g.beginPath(); g.ellipse(x + 2, y + 4, 2.4, 4.2, 0.5, 0, 6.3); g.ellipse(x + 6, y + 4, 2.4, 4.2, -0.5, 0, 6.3); g.fill(); } g.fillStyle = 'rgba(0,0,0,0.13)'; for (let y = 0; y < 128; y += 32) g.fillRect(0, y, 128, 3); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t; })();
      const thrM = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide }), thrTex = {}; let thrNow;
      const thr = (() => { const pts = [[0.84, -0.655], [0.88, -0.678], [0.92, -0.706], [0.965, -0.736], [1.005, -0.775], [1.037, -0.825], [1.058, -0.88], [1.064, -0.932], [1.05, -0.975], [1.0, -0.99], [0.94, -0.97], [0.86, -0.952], [0.77, -0.93], [0.68, -0.91]], W2 = 0.6, pos = [], uv = [], idx = [], NX = 14;
        pts.forEach((p, j) => { for (let i = 0; i <= NX; i++) { const u = i / NX, sag = Math.sin(u * Math.PI) * 0.006 + (j === 0 || j >= pts.length - 2 ? Math.sin(u * 9 + j) * 0.01 : 0); pos.push((u - 0.5) * W2 - 0.18, p[0] + sag * 0.6, p[1] + sag * 1.3); uv.push(u * 1.5, j / (pts.length - 1) * 2.4); } });
        for (let j = 0; j < pts.length - 1; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
        const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); ge.setIndex(idx); ge.computeVertexNormals(); const m = new THREE.Mesh(ge, thrM); m.castShadow = true; m.layers.enable(1); m.visible = false; cplG.add(m); { const fg = new THREE.CylinderGeometry(0.004, 0.004, 0.05, 4), fr = new THREE.InstancedMesh(fg, thrM, NX * 2 + 1), M4 = new THREE.Matrix4(); for (let i = 0; i <= NX * 2; i++) { const u = i / (NX * 2), p0 = pts[0]; const L = 0.7 + Math.random() * 0.5; M4.makeScale(1, L, 1).setPosition((u - 0.5) * W2 - 0.18 + (Math.random() - 0.5) * 0.006, p0[0] - 0.025 * L, p0[1] + 0.004); fr.setMatrixAt(i, M4); } fr.layers.enable(1); m.add(fr); m.userData.fr = fr; } return m; })(); window.__thr = thr;
      const setThr = (c) => { if (c === thrNow) return; thrNow = c; thr.userData.on = c != null; thr.visible = c != null && window.__stu !== 'ward'; if (c == null) return; if (c.f) { let t = thrTex[c.f]; if (!t) { t = thrTex[c.f] = new THREE.TextureLoader().load('textures/fb_' + c.f + '.jpg'); t.wrapS = t.wrapT = THREE.RepeatWrapping; } thrM.map = t; thrM.color.setHex(0xd8d8d8); } else { thrM.map = knitT; thrM.color.setHex(c).multiplyScalar(0.82); } thrM.needsUpdate = true; };
      // wardrobe bench + what each studio shows
      const bench = new THREE.Group(); { const wd = HM(0x8a5a34); wd.color.setHex(0xffffff);
        /* oiled chestnut: long wavering grain, darker heartwood bands, a few knots and worn pale edges, instead of one flat tan */
        { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d'), im = g.createImageData(1024, 256), d = im.data, h2 = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return v - Math.floor(v); }, ns = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h2(i, j) * (1 - a) + h2(i + 1, j) * a) * (1 - b) + (h2(i, j + 1) * (1 - a) + h2(i + 1, j + 1) * a) * b; };
          for (let y = 0; y < 256; y++) for (let x = 0; x < 1024; x++) { let yy = y + (ns(x / 190, y / 60) - 0.5) * 34 + (ns(x / 60, y / 20) - 0.5) * 5; for (const [kx, ky, r] of [[230, 70, 16], [720, 190, 20]]) { const q = ((x - kx) / 2.6) ** 2 + (y - ky) ** 2; yy += (y - ky) * 1.5 * Math.exp(-q / (r * r)); } const ring = 0.5 + 0.5 * Math.sin(yy * 0.42 + ns(yy / 30, 3) * 7), fine = ns(x / 26, yy * 1.7), pore = ns(x / 9, y * 1.1) > 0.8 ? 0.82 : 1, l = (0.72 + 0.2 * ring + 0.16 * (fine - 0.5) + 0.12 * (ns(x / 240, y / 90) - 0.5)) * pore, i = (y * 1024 + x) * 4; d[i] = 150 * l; d[i + 1] = 116 * l * (0.97 + 0.04 * ring); d[i + 2] = 84 * l * (0.93 + 0.09 * ring); d[i + 3] = 255; }
          g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; wd.map = t; wd.needsUpdate = true; } for (const dz of [-0.14, 0, 0.14]) bench.add(hm(new THREE.BoxGeometry(1.5, 0.05, 0.12), wd, 0, 0.385, RP.sz - 0.2 + dz)); for (const sx of [-0.66, 0.66]) for (const dz of [-0.17, 0.17]) bench.add(hm(new THREE.BoxGeometry(0.07, 0.37, 0.07), wd, sx, 0.185, RP.sz - 0.2 + dz)); bench.visible = false; bench.traverse((o) => o.layers.enable(1)); cplG.add(bench); } window.__bench = bench;
      const seatY = (k) => { if (window.__stu === 'ward') return 0; const R = (window.__RAB || [])[k]; return R ? RP.st - R.sy * R.G.scale.y : RP.sy; }; window.__studioVis = (k) => { window.__stu = k; seats.forEach((g, k) => { g.position.y = seatY(k); }); tobG.visible = k !== 'ward'; bench.visible = k === 'ward'; seats.forEach((g) => { g.visible = k !== 'gar'; }); thr.visible = !!thr.userData.on && k !== 'ward'; pushers.forEach((q) => { q.g.visible = !k; }); };
      let seatTok = 0, lastCfg = null; window.__reCust = () => { if (lastCfg) window.__seat(lastCfg); };
      window.__seat = async (c) => { lastCfg = c; const tok = ++seatTok; paintT(c); setThr(c.thr); const A = await getRider(c.a), B = await getRider(c.b); if (tok !== seatTok) return;
        [[A, 0, c.A], [B, 1, c.B]].forEach(([R, k, cc]) => { const sg = seats[k]; if (!R) return; if (sg.children[0] !== R.G) { while (sg.children.length) sg.remove(sg.children[0]); sg.add(R.G); } window.__RAB = [A, B]; paintR(R, cc); sg.position.set(k ? -RP.sx : RP.sx, seatY(k), RP.sz + (window.__stu === 'ward' ? 0 : RP.sb - R.sb * R.G.scale.z)); }); const ys = [A, B].filter(Boolean).map((R) => R.sy * R.G.scale.y); if (ys.length) bench.position.y = Math.min(...ys) - 0.414; window.__RAB = [A, B]; };
      window.__gest = (k, ty) => { window.__gs = { k, t: 0, ty }; };
      window.__gestTick = (dt) => { const gs = window.__gs; seats.forEach((sg, k) => { if (sg.parent !== cplG) return; sg.rotation.set(0, 0, 0); sg.position.y = seatY(k); }); if (!gs) return; if (seats[gs.k].parent !== cplG) { window.__gs = null; return; } gs.t += dt; const t = gs.t, sg = seats[gs.k], e = Math.max(0, 1 - t / 1.1); if (t > 1.1) { window.__gs = null; return; }
        const ty = gs.ty % 4; if (ty === 0) sg.position.y = seatY(gs.k) + Math.abs(Math.sin(t * 9)) * 0.22 * e; else if (ty === 1) sg.rotation.z = Math.sin(t * 13) * 0.22 * e; else if (ty === 2) { sg.rotation.y = smooth(Math.min(1, t / 0.8)) * Math.PI * 2; sg.position.y = seatY(gs.k) + Math.sin(Math.min(1, t / 0.8) * Math.PI) * 0.18; } else sg.rotation.x = Math.sin(t * 11) * 0.2 * e; };
    }
    await applyCust();
  }
  await addModel('carreiro');
  for (const q of pushers) { const g2 = await glbParse('carreiro'); if (!g2) break; const m = g2.scene;
    m.traverse((o) => { if (o.isMesh) { const tx = window.__ctex || o.material.map; if (tx && !window.__ctex) { window.__ctex = tx; tx.encoding = THREE.LinearEncoding; tx.needsUpdate = true; } /* both men share one picture */ o.material = new THREE.MeshLambertMaterial({ map: tx, emissive: 0x2c2823, emissiveMap: tx, color: 0xeae1d3 /* a little light of their own, so they stand out from the shade; sun-warmed linen; the photo's white came out lilac in the shade */, skinning: true, side: THREE.DoubleSide }); o.castShadow = true; o.frustumCulled = false; cutRopes(o); } });
    q.g.children.slice().forEach((ch) => { ch.visible = false; q.g.remove(ch); }); const h = new THREE.Group(); h.add(m); h.rotation.y = -Math.PI / 2; h.scale.setScalar(1.74); h.position.y = 0.87; q.g.add(h);
    const fix = (c) => { c.tracks.forEach((t) => { if (/position$/.test(t.name)) for (let i = 3; i < t.values.length; i += 3) { t.values[i] = t.values[0]; t.values[i + 2] = t.values[2]; } }); return c; };
    const mx = new THREE.AnimationMixer(m), clip = (n) => fix(g2.animations.find((a) => a.name === n) || g2.animations[0]);
    q.aRun = mx.clipAction(clip('run')); q.aIdle = mx.clipAction(clip('idle')); q.aRun.play(); q.aIdle.play(); if (q === pushers[1]) q.aRun.time = 0.58;
    q.sh = [m.getObjectByName('bone_7'), m.getObjectByName('bone_14')]; q.el = [m.getObjectByName('bone_8'), m.getObjectByName('bone_15')]; q.mx = mx; }
}
const pB = loadHD();
// ---------- v20: moving things to dodge (dog, walker, scooter, tuk-tuk, football) and landmarks (Monte church, fountains) ----------
const movers = [], MV = { dog: { h: 0.7, r: 0.4, half: 0.55, dmg: 8, act: 55, txt: 'CÃO!', warn: 'Dog on the road!' }, lady: { h: 1.62, r: 0.36, half: 0.4, dmg: 11, act: 50, txt: 'DESCULPE!', warn: 'Mind the senhora!' },
  scooter: { h: 1.72, r: 0.4, half: 1.0, dmg: 18, act: 100, txt: 'BEEP BEEP!', warn: 'Scooter coming up!' }, tuktuk: { h: 1.95, r: 0.68, half: 1.5, dmg: 14, act: 60, txt: 'HONK!', warn: 'Overtake the tuk-tuk!' }, ball: { h: 0.44, r: 0.3, half: 0.35, dmg: 0, act: 55, warn: 'Kick the ball!' } };
// v58: solid sizes come from the real model, so nothing can pass through a bonnet, a veg box or a fountain
{ const bx = new THREE.Box3(), q = {}; let n = 0; const iv = setInterval(() => { if (++n > 90) clearInterval(iv); for (const c of cars) { if (c.fit || !c.g || c.bin || c.dead || !c.g.parent) continue; const p = at(c.s, q), a = Math.atan2(p.tx, p.tz), g = c.g, ry = g.rotation.y, rx = g.rotation.x; g.rotation.y = ry - a; g.rotation.x = 0; g.updateMatrixWorld(true); bx.setFromObject(g); g.rotation.y = ry; g.rotation.x = rx; g.updateMatrixWorld(true); if (!isFinite(bx.min.x) || bx.max.x - bx.min.x < 0.3) continue;
      const dx = g.position.x - p.x, dz = g.position.z - p.z, latC = dx * p.tz - dz * p.tx, alC = dx * p.tx + dz * p.tz, inner = c.side > 0 ? latC + (bx.min.x - g.position.x) : -(latC + (bx.max.x - g.position.x)), z0 = alC + bx.min.z - g.position.z, z1 = alC + bx.max.z - g.position.z;
      { /* v60: hit size is the drawn outline itself, measured point by point (was a padded box, up to 35 cm of air on stalls and trucks) */ const f = footprint(g, c.s), in2 = c.side > 0 ? f[2] : -f[3]; c.hgt = clamp(bx.max.y - p.y, 0.6, 4); if (isFinite(in2) && f[1] - f[0] > 0.3) { c.fit = 1; c.w = clamp(W - in2, 0.5, 2.35); c.half = clamp(Math.max(-f[0], f[1]), 0.4, 3.4); } else { c.fit = 1; c.w = clamp(W - inner, c.w, 2.35); c.half = clamp(Math.max(-z0, z1), c.half, 3.4); } } }
    /* v60: a jump must land on open road. If a parked thing sits in a ramp's landing line, slide the ramp (and its arc of coins) across to the clear side. */
    for (const r of rampList) { if (r.big || !r.g0 || !r.hw || (S.state === 'run' && !S.home && Math.abs(r.s - S.s) < 90)) continue; let L = -(W - 0.82), R = W - 0.82; for (const c of cars) { if (c.dead || c.bin || !c.fit) continue; const d = c.s - c.half - r.s; if (d < 8 || d > 48) continue; const lim = W - c.w - 0.8; if (c.side > 0) R = Math.min(R, lim); else L = Math.max(L, -lim); }
      if (R - L < 1.1) continue; const mg = Math.min(0.85, (R - L) / 2 - 0.01), tx = clamp(clamp(r.x, L + mg, R - mg), -1.45, 1.45), dx = tx - r.x; if (Math.abs(dx) < 0.06) continue; const p = at(r.s + 1.2, q), ox = r.x; r.g0.position.x += p.tz * dx; r.g0.position.z -= p.tx * dx; rampFit(r, r.g0); for (const k of coinList) if (k.h && k.s > r.s && k.s < r.s + 48 && Math.abs(k.x - ox) < 0.25) k.x += dx; }
    for (const r of rampList) { if (!r.big || !r.hw) continue; for (const c of cars) { if (c.dead || c.bin || c.pier || c.keep || !c.fit || !c.g) continue; const d = c.s - c.half - r.s; if (d < 10 || d > 52) continue; const lim = W - c.w - 0.8; if (c.side > 0 ? r.x + 0.5 > lim : r.x - 0.5 < -lim) { c.dead = 1; c.g.visible = false; } } } /* the tow-truck jump is fixed to its lorry, so anything parked in its landing line is taken away instead */ }, 700); }
function carNear(q, pad) { return cars.find((c) => Math.abs(c.s - q) < c.half + pad); }
function mvSet(m, q, x, y, yaw) { const p = at(clamp(q, 2, LEN + 30), tmp2); m.g.position.set(p.x + p.tz * x, p.y + (y || 0), p.z - p.tx * x); m.g.rotation.set(m.kind === 'tuktuk' || m.kind === 'scooter' ? Math.atan(p.slope) * Math.cos(yaw) : 0, Math.atan2(p.tx, p.tz) + yaw, 0); m.s = q; m.x = x; }
function mvRest(m) { m.po = 0; m.pv = 0; m.hc = 0; m.jug = 0; m.t = -1; m.hit = 0; m.nm = 0; m.bump = 0; m.kv = 0; m.g.visible = true; const k = m.kind; if (k === 'dog') mvSet(m, m.s0, m.side * 1.9, 0, -m.side * Math.PI / 2); else if (k === 'lady') { mvSet(m, m.s0, -m.side * 2.05, 0, m.side * Math.PI / 2 - Math.PI / 2); } else if (k === 'scooter') mvSet(m, m.s0, m.side * 1.2, 0, Math.PI); else if (k === 'tuktuk') mvSet(m, m.s0, m.side * 1.1, 0, 0); else mvSet(m, m.s0, 0, 0.22, 0); }
window.__mv = movers;
// v58: people standing by the road are solid too: clip one and they go flying, then pick themselves up
const standers = []; window.__standers = standers;
/* what everyone on the pavement is doing this instant (folk.js) */
const folkI = { on: 0, s: 999, ang: 0 };
function updateFolk(dt) { const on = S.state === 'run' || S.fin || S.state === 'intro' ? 1 : 0, sx = sled.position.x, sz = sled.position.z; if (!updateFolk.set && (S.state === 'run' || S.state === 'intro') && window.__warm && standers.length > 3 && standers.every((st) => st.s !== undefined || !st.g.position.lengthSq())) { updateFolk.set = 1; folkPairs(); }
  for (const st of standers) { const g = st.g, P = g.userData.folk; if (!P || st.s === undefined || st.f) continue; const d = st.s - S.s; if ((d > 75 || d < -45) && P.t > 0) continue; if (st.walk) folkWalk(st, P, dt); let a = Math.atan2(sx - g.position.x, sz - g.position.z) - g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); folkI.on = on; folkI.s = d; folkI.ang = a * P.mir; FOLKRIG.tick(P, dt, folkI); } }
/* two people side by side turn to each other and chat until the toboggan comes; some of those with a clear stretch of kerb go for a stroll along it */
/* everyone stands on whatever is really under their feet: the paving, or up on a doorstep if there is one (some had their shoes inside the step, a few hovered) */
const folkGround = (() => { let M = null; const rc = new THREE.Raycaster(), dn = new THREE.Vector3(0, -1, 0), o = new THREE.Vector3(), nm = new THREE.Vector3(); return (x, y, z) => { if (!M) { M = []; scene.traverse((m) => { if (m.isMesh && m.visible && !m.isSkinnedMesh && !m.isInstancedMesh && m.geometry.attributes.position && !(m.material.transparent && !m.material.alphaTest) && m.material.map && m.material.map.image && /\/(g_|road)[^/]*$/.test(m.material.map.image.src || '')) M.push(m); }); } rc.set(o.set(x, y + 0.5, z), dn); rc.far = 1; for (const h of rc.intersectObjects(M, false)) if (h.face && Math.abs(nm.copy(h.face.normal).transformDirection(h.object.matrixWorld).y) > 0.75) return h.point.y; return null; }; })();
function folkPairs() { const L = standers.filter((st) => st.g.userData.folk && st.s !== undefined);
  for (const st of L) { if (st.s < 30 || st.s > N - 60 || Math.abs(st.x) < 1.6 || Math.abs(st.x) > W + 0.3) continue; const sd = Math.sign(st.x), s0 = st.s, ST = (window.__std || []).filter((e) => e[0] === sd && e[2] > s0 - 6 && e[1] < s0 + 6).map((e) => [e[1] - 0.38, e[2] + 0.38]).concat(cars.filter((c) => c.side === sd && Math.abs(c.s - s0) < 8).map((c) => [c.s - c.half - 0.35, c.s + c.half + 0.35])), SP = STEPS.filter((e) => e[0] === sd && e[2] > s0 - 6 && e[1] < s0 + 6);
    /* the nearest place where both feet are clear: not in a fruit stand or a car, and either right on a doorstep or right off it */
    const okAt = (q) => { if (ST.some((e) => q > e[0] && q < e[1])) return 0; if (L.some((o) => o !== st && o.fs !== undefined && Math.sign(o.x) === sd && Math.abs(o.fs - q) < 0.62)) return 0; for (const e of SP) { if (q > e[1] + 0.2 && q < e[2] - 0.2) return 2; if (q > e[1] - 0.24 && q < e[2] + 0.24) return 0; } return 1; }; let q = s0, on = okAt(q); for (let k = 1; !on && k < 46; k++) { q = s0 + (k & 1 ? 1 : -1) * Math.ceil(k / 2) * 0.12; on = okAt(q); } if (!on) { q = s0; on = 1; }
    st.fs = q; const x = on === 2 ? sd * 2.37 : clamp(st.x, -2.34, 2.34), e = at(q, {}), gx = e.x + e.tz * x, gz = e.z - e.tx * x, y = on === 2 ? e.y + 0.15 : folkGround(gx, e.y, gz); st.g.rotation.y += Math.atan2(e.tx, e.tz) - Math.atan2(at(s0, {}).tx, at(s0, {}).tz); st.r.copy(st.g.rotation); st.s = q; st.x = x; st.up = on === 2 ? 1 : 0; st.p.set(gx, y === null ? e.y : y, gz); st.g.position.copy(st.p); }
  L.forEach((st, i) => { const P = st.g.userData.folk; let b = null, bd = 3.2; for (const q of L) { if (q === st) continue; const e = Math.hypot(q.p.x - st.p.x, q.p.z - st.p.z); if (e < bd) { bd = e; b = q; } }
    if (b) { let a = Math.atan2(b.p.x - st.p.x, b.p.z - st.p.z) - st.g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); P.face = clamp(a * P.mir, -1.3, 1.3); if (!P.kid && i % 3) P.idle = 'talk'; }
    else if (!st.soft && st.s > 40 && st.s < N - 60 && Math.abs(st.x) > 1.9 && Math.abs(st.x) < W + 0.3) { const sd = Math.sign(st.x), free = (q) => !cars.some((c) => !c.dead && c.side === sd && Math.abs(c.s - q) < c.half + 0.7) && !(window.__std || []).some((e) => e[0] === sd && q > e[1] - 0.8 && q < e[2] + 0.8) && !rampList.some((r) => Math.abs(r.s - q) < 4); let lo = 0, hi = 0; while (lo > -7 && free(st.s + lo - 0.5)) lo -= 0.5; while (hi < 7 && free(st.s + hi + 0.5)) hi += 0.5; if (hi - lo > 5) { st.walk = { lo, hi, o: 0, dir: i % 2 ? 1 : -1, wait: tuH(i * 3.3) * 2, s0: st.s, x: clamp(st.x, -2.16, 2.16) }; { const w = st.walk, e = at(st.s, {}), y = folkGround(e.x + e.tz * w.x, e.y, e.z - e.tx * w.x); w.dy = y === null ? 0 : y - e.y; } } } }); }
function folkWalk(st, P, dt) { const w = st.walk, g = st.g, q = at(w.s0 + w.o, folkWalk.q || (folkWalk.q = {})), hd = Math.atan2(q.tx, q.tz); let go = P.e < 0.12 && w.wait <= 0 ? 1 : 0; if (w.wait > 0 && P.e < 0.12) w.wait -= dt; const want = go ? hd + (w.dir > 0 ? 0 : Math.PI) : st.r.y; let da = want - g.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); g.rotation.y += da * Math.min(1, dt * 5); if (Math.abs(da) > 0.9) go *= 0.15;
  P.go += (go - P.go) * Math.min(1, dt * 6); if (P.go < 0.02) return; w.o += w.dir * 1.12 * P.size * P.go * dt; if (w.o > w.hi || w.o < w.lo) { w.o = clamp(w.o, w.lo, w.hi); w.dir *= -1; w.wait = 1.2 + 2.4 * tuH(w.s0 + w.dir); } const e = at(w.s0 + w.o, folkWalk.q); g.position.set(e.x + e.tz * w.x, e.y + (w.dy === undefined ? (w.dy = st.p.y - at(w.s0, {}).y) : w.dy), e.z - e.tx * w.x); st.s = w.s0 + w.o; st.p.copy(g.position); }
function updateStanders() { for (const st of standers) { const g = st.g; if (st.s === undefined) { if (!g.position.lengthSq()) continue; let b = 0, bd = 1e9; for (let i = 0; i < N; i += 2) { const d = (px[i] - g.position.x) ** 2 + (pz[i] - g.position.z) ** 2; if (d < bd) { bd = d; b = i; } } st.s = b; st.x = (g.position.x - px[b]) * tz[b] - (g.position.z - pz[b]) * tx[b]; st.p = g.position.clone(); st.r = g.rotation.clone(); }
    if (st.f) { if (st.f.done && (Math.abs(S.s - st.f.s) > 45 || S.state !== 'run')) { const k = flyers.indexOf(st.f); if (k >= 0) flyers.splice(k, 1); st.f = null; g.position.copy(st.p); g.rotation.copy(st.r); } continue; }
    if (st.soft || S.state !== 'run' || S.jy > 0.6 || Math.abs(st.x) > W + 0.2 || Math.abs(st.s - S.s) > 1.15 || Math.abs(st.x - S.x) > 0.85) continue;
    const sd = st.x >= S.x ? 1 : -1; st.f = { o: g, s: st.s, x: st.x, h: 0.1, vs: S.v * 0.85 + 2, vx: sd * (1.5 + Math.random() * 2), vh: 7.5 + Math.random() * 2.5, w: [-(6 + Math.random() * 6), (Math.random() - 0.5) * 6, sd * (3 + Math.random() * 4)], bn: 0, y0: g.rotation.y }; flyers.push(st.f);
    S.v *= 0.88; S.vx += -sd * 1.4; S.shake = Math.max(S.shake, 0.6); S.sqT = 0; G.combo = 0; if (S.time - (S.stT === undefined ? -9 : S.stT) > 1.2) damage(3 * S.diff); S.stT = S.time; /* a knot of people is one knock, not four */ popText('DESCULPE!', '#ffe14a'); comicSfx('whistleUp'); comicSfx('boing', 220); if (window.__starAt) window.__starAt(1.4); if (navigator.vibrate) navigator.vibrate(18); } }
/* v60: soft contact shadows under the toboggan, people, animals and roadside things, so nothing floats on the cobbles */
const cshIM = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(0.55, 'rgba(0,0,0,.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), 72); im.frustumCulled = false; im.count = 0; im.renderOrder = 1; scene.add(im); return im; })();
const cshNo = /^(t2_|p_|c_lm_|pylon|cabin|c_rt_washing)/, cshMx = new THREE.Matrix4(), cshQ = {};
/* in the air the toboggan throws its own shape on the road below, basket, runners and both men, so you can see where it will land (it was a round grey smudge) */
const cshAir = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 200; const g = c.getContext('2d'); g.shadowColor = 'rgba(0,0,0,1)'; g.shadowBlur = 9; g.shadowOffsetX = 400; g.fillStyle = '#000'; const X = (m) => 64 - 400 + m * 48, Y = (m) => 74 - m * 48, box = (x0, x1, z0, z1) => g.fillRect(X(x0), Y(z1), (x1 - x0) * 48, (z1 - z0) * 48), dot = (x, z, rx, rz) => { g.beginPath(); g.ellipse(X(x), Y(z), rx * 48, rz * 48, 0, 0, 6.2832); g.fill(); };
  box(-0.6, 0.6, -1.15, 0.95); box(-0.62, -0.5, -1.3, 1.35); box(0.5, 0.62, -1.3, 1.35); for (const s of [-1, 1]) { dot(s * 0.58, -1.75, 0.3, 0.24); dot(s * 0.55, -1.7, 0.2, 0.22); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(128 / 48, 200 / 48).rotateX(-Math.PI / 2).translate(0, 0, (100 - 74) / 48).rotateY(Math.PI), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, opacity: 0, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); m.matrixAutoUpdate = false; m.frustumCulled = false; m.visible = false; m.renderOrder = 1; scene.add(m); return m; })();
function updateCsh() { let k = 0; const mx = cshIM.count !== undefined ? 72 : 0, s0 = S.s - 12, s1 = S.s + 48;
  const pose = (x, z, sq, w, l) => { const i = Math.max(1, Math.min(N - 2, sq | 0)), dy = (py[i + 1] - py[i - 1]) / 2, tl = Math.hypot(1, dy), ax = tx[i] / tl, ay = dy / tl, az = tz[i] / tl, lx = tz[i], lz = -tx[i], nx = -ax * ay, ny = 1 / tl, nz = -az * ay, lat = (x - px[i]) * lx + (z - pz[i]) * lz, al = (x - px[i]) * tx[i] + (z - pz[i]) * tz[i], y = py[i] + dy * al + 0.03;
    cshMx.set(lx * w, nx, ax * l, x, 0, ny, ay * l, y, lz * w, nz, az * l, z, 0, 0, 0, 1); }, put = (x, z, sq, w, l) => { if (k >= mx) return; pose(x, z, sq, w, l); cshIM.setMatrixAt(k++, cshMx); };
  if (!S.home || S.state !== 'ready') { const h = Math.max(0, sled.position.y - at(S.s, cshQ).y), q = clamp((h - 0.05) / 0.3, 0, 1); cshAir.visible = false; if (sled.visible && q < 1) put(sled.position.x, sled.position.z, S.s - 0.5, 2.5 * (1 - q * 0.4), 3.9 * (1 - q * 0.4)); if (sled.visible && q > 0 && S.state === 'run') { const e = 1.1 + Math.min(h, 4) * 0.05; pose(sled.position.x, sled.position.z, S.s, e, e); cshAir.matrix.copy(cshMx); cshAir.material.opacity = q * (0.5 - Math.min(h, 4) * 0.05); cshAir.visible = true; } } else cshAir.visible = false;
  for (const m of movers) { if (!m.g || !m.g.visible || m.s < s0 || m.s > s1) continue; const r = (MV[m.kind] || { r: 0.4 }).r, big = m.kind === 'tuktuk' || m.kind === 'scooter'; if (m.g.position.y - py[Math.max(0, Math.min(N - 1, m.s | 0))] > 0.7) continue; put(m.g.position.x, m.g.position.z, m.s, r * (big ? 2.6 : 2.4), big ? r * 4.6 : r * 2.4); }
  for (const st of standers) { if (st.s === undefined || st.s < s0 || st.s > s1 || !st.g.visible || (st.p && st.g.position.distanceToSquared(st.p) > 0.05)) continue; put(st.g.position.x, st.g.position.z, st.s, 0.95, 0.8); }
  for (const m of bbs) { const u = m.userData, h = m.scale.y; if (u.s < s0 || u.s > s1 || !m.visible || h < 0.3 || h > 3.2 || Math.abs(u.lat || 0) > W + 1.3 || cshNo.test(u.f || '')) continue; const w = Math.abs(m.scale.x); put(m.position.x, m.position.z, u.s, Math.min(w * 0.95, 3.2), Math.min(0.9, 0.35 + w * 0.22)); }
  cshIM.count = k; cshIM.instanceMatrix.needsUpdate = true; }
function updateMovers(dt) {
  updateStanders(); updateFolk(dt);
  if (window.__paras) for (const g of window.__paras) { const c = g.userData.c; c[3] += dt * 0.16; g.position.set(c[0] + Math.cos(c[3]) * 14, c[1] + Math.sin(c[3] * 2.3) * 1.5, c[2] + Math.sin(c[3]) * 14); g.rotation.set(0, -c[3], 0.18); }
  if (window.__idlers && (S.home || S.state === 'intro' || S.fin || S.s - CA < 60)) for (const mx of window.__idlers) mx.update(dt);
  for (const m of movers) { const d = m.s0 - S.s, D = m.def;
    if (d > D.act + 45 || S.home || S.state === 'intro') { if (m.fly) { m.fly = null; m.g.rotation.set(0, 0, 0); m.g.visible = true; m.hit = 0; m.t = -1; } if (m.t >= 0 || !m.init) { m.init = 1; mvRest(m); } if (m.mx) m.mx.update(dt); continue; }
    if (m.t < 0) { if (d < D.act && d > -3 && S.state === 'run') { m.t = 0; toast(D.warn); if (m.kind === 'scooter') { blip(520, 0.16, 0.2, 'square'); setTimeout(() => blip(520, 0.22, 0.2, 'square'), 230); } else if (m.kind === 'tuktuk') blip(330, 0.3, 0.18, 'square'); else if (m.kind === 'dog') { blip(300, 0.1, 0.2, 'sawtooth'); setTimeout(() => blip(260, 0.12, 0.2, 'sawtooth'), 160); } } else { if (m.mx) m.mx.update(dt); continue; } }
    if (S.state !== 'run' && !S.fin) { if (m.mx) m.mx.update(dt); continue; }
    m.t += dt; const t = m.t, k = m.kind; m.bump = Math.max(0, m.bump - dt);
    if (m.fly) { /* v60: nobody is left lying in the road. The dog somersaults to the kerb, lands on its feet and barks; the senhora hops aside in a spin; the scooter whirls round like a top and stops upright */
      const f = m.fly; f.t += dt; const u = Math.min(1, f.t / f.T), e = 1 - Math.pow(1 - u, 1.7), aft = f.t - f.T, set = aft > 0 ? Math.exp(-aft * 3) : 0;
      mvSet(m, f.s + (f.s1 - f.s) * e, f.x + (f.x1 - f.x) * e, 4 * f.H * u * (1 - u) + (aft > 0 ? Math.abs(Math.sin(aft * (k === 'dog' ? 10 : 13))) * (k === 'dog' ? 0.2 : 0.1) * set : 0), f.y0 + (f.y1 - f.y0) * e);
      if (k === 'dog' && u < 1) { const a = -6.283 * u * u * (3 - 2 * u), c = D.h * 0.45, ya = m.g.rotation.y; m.g.rotation.x = a; m.g.position.y += c * (1 - Math.cos(a)); m.g.position.x -= c * Math.sin(a) * Math.sin(ya); m.g.position.z -= c * Math.sin(a) * Math.cos(ya); } /* it turns about its middle, not its paws */ m.g.rotation.z = k === 'scooter' ? Math.sin(f.t * 15) * 0.32 * (aft > 0 ? set : 1) : k === 'lady' && aft > 0 ? Math.sin(aft * 13) * 0.09 * set : 0;
      if (aft > 0 && !f.done) { f.done = 1; comicSfx('boing', 260); if (window.__pfx) { const pp = at(f.s1, tmp2); __pfx.puff(pp.x + pp.tz * f.x1, pp.y, pp.z - pp.tx * f.x1, 5, 0.6); } if (k === 'dog') for (const w of [180, 380, 760]) setTimeout(() => blip(270 + Math.random() * 50, 0.1, 0.18, 'sawtooth'), w); else if (k === 'scooter') { blip(520, 0.14, 0.18, 'square'); setTimeout(() => blip(520, 0.24, 0.18, 'square'), 210); } }
      if (m.aW) { m.aW.setEffectiveWeight(0.001); m.aI.setEffectiveWeight(1); } if (m.mx) m.mx.update(dt * (f.done ? 1 : 2.4)); continue; }
    if (k === 'dog') { const ph = t * 1.25 + m.side * Math.PI / 2, x = 1.9 * Math.sin(ph), dir = Math.cos(ph) >= 0 ? 1 : -1; mvSet(m, m.s0, x, Math.abs(Math.sin(t * 9)) * 0.13 + m.bump * 1.5, dir * Math.PI / 2); m.g.rotation.x = Math.sin(t * 9) * 0.12; }
    else if (k === 'lady') { const x = clamp(-m.side * 2.05 + m.side * 1.15 * t, -2.05, 2.05), mov = Math.abs(x) < 2.04 ? 1 : 0; mvSet(m, m.s0, x, m.bump * 0.8, m.side * Math.PI / 2 - Math.PI / 2 + m.bump * 9); if (m.aW) { m.aW.setEffectiveWeight(mov ? 1 : 0.001); m.aI.setEffectiveWeight(mov ? 0.001 : 1); } }
    else if (k === 'scooter') { const q = m.s0 - 7.5 * t, c = carNear(q, 9), tx = c ? -c.side * 1.45 : m.side * 1.2; m.lx = m.lx === undefined || t < dt * 1.5 ? tx : m.lx + (tx - m.lx) * Math.min(1, dt * 1.6); mvSet(m, q, m.lx, 0, Math.PI); m.g.rotation.z = (tx - m.lx) * -0.12 + m.bump; m.g.visible = q > S.s - 45 && q > 4; }
    else if (k === 'tuktuk') { m.pv = (m.pv || 0) * Math.exp(-1.6 * dt); m.po = (m.po || 0) + m.pv * dt; m.hc = (m.hc || 0) - dt; let q = m.s0 + 7 * t + m.po; if (S.state === 'run' && !(S.jy > 0.6) && m.lx !== undefined && Math.abs(m.lx - S.x) < 1.36 && q > S.s - 2.9 && q < S.s + 0.4) { q = S.s - 2.9; m.po = q - m.s0 - 7 * t; m.pv = Math.min(m.pv, 0); } /* v60: it tucks in behind a slow sled, it never drives through it */ const c = carNear(q, 10), tx = c ? -c.side * 1.75 : m.side * 1.1 + Math.sin(t * 0.8) * 0.25; /* v60: it hugs the far wall past a parked car, so there is always a way through */ m.lx = m.lx === undefined || t < dt * 1.5 ? tx : m.lx + (tx - m.lx) * Math.min(1, dt * 1.4); mvSet(m, q, m.lx, Math.abs(Math.sin(t * 13)) * 0.015, 0); m.g.rotation.z = Math.sin(t * 6) * 0.015 + m.bump * 0.5; m.g.visible = q > S.s - 45 && q < LEN - 6; }
    else if (m.jug) { m.jt += dt; const P = 0.62, n = Math.floor(m.jt / P), u = m.jt / P - n, from = n % 2 ? 0.78 : -0.78, x = S.x + from + (-from * 2) * u; if (n !== m.jn) { m.jn = n; { const hq = pushers[from > 0 ? 1 : 0]; if (hq && !hq.rd) hq.fx = { k: n >= 4 ? 'bike' : 'head', t: 0, d: n >= 4 ? 0.75 : 0.34 }; } if (n > 0) { G.combo += 1; addScore(40); popText(['UM!', 'DOIS!', 'TRÊS!', 'QUATRO!'][Math.min(3, n - 1)], '#7dffa0'); blip(520 + n * 110, 0.09, 0.16, 'triangle'); if (navigator.vibrate) navigator.vibrate(8); } }
      if (n >= 4 || S.jy > 0.3) { m.jug = 0; m.kv = 34; m.bs = S.s + 1.5; m.t = 0.001; G.coins += 5; G.combo += 5; addScore(150); S.shake = Math.max(S.shake || 0, 0.45); window.__cheer && window.__cheer(2.2); popText('BICICLETA!  GOLAÇO! +5', '#ffd35a', { big: 1, dur: 2200 }); if (navigator.vibrate) navigator.vibrate([20, 40, 60]); blip(990, 0.2, 0.2, 'triangle'); setTimeout(() => blip(1320, 0.25, 0.2, 'triangle'), 120); }
      else { mvSet(m, S.s - 1.15, clamp(x, -2.3, 2.3), 2.0 + Math.sin(u * Math.PI) * 0.95, 0); m.g.rotation.x = m.jt * 11; m.g.visible = true; } }
    else { m.kv = Math.max(0, m.kv - dt * 9); m.bs = (m.bs === undefined || t < dt * 1.5 ? m.s0 : m.bs) + (6 + m.kv) * dt; mvSet(m, m.bs, 1.6 * Math.sin(t * 1.4 + m.side), 0.22 + Math.abs(Math.sin(t * 4.5)) * (0.55 + m.kv * 0.12), 0); m.g.rotation.x = t * 9; m.g.visible = m.bs > S.s - 45 && m.bs < LEN - 4; }
    if (m.mx) m.mx.update(dt);
    if (S.state !== 'run' || !m.g.visible || m.jug) continue;
    const ds = m.s - S.s, dx = m.x - S.x;
    if (k === 'tuktuk') { const ox = 0.72 + 0.64 - Math.abs(dx), os = 1.55 + 1.3 - Math.abs(ds); if (ox > 0 && os > 0 && !(S.jy > 0.6)) { const fresh = m.hc <= 0; let sd = dx > 0 ? -1 : 1; if (Math.abs(m.x + sd * 1.36) > W - 0.82) sd = -sd; /* always shove towards the open side */ m.hc = 0.5;
        if (ds > 0 && (os < 1.0 || ox > 0.45)) { const rel = Math.max(0, S.v - 7 - m.pv); S.s = Math.min(S.s, m.s - 2.85); S.v = Math.min(S.v, 6.4 + m.pv * 0.8); if (fresh) { m.pv += Math.min(9, rel * 0.7); m.bump = 0.6; S.vx = sd * (ox > 1.0 ? 0.8 : 2.6); S.wob = sd * (ox > 1.0 ? 0.4 : 0.9); S.sqT = 0; S.shake = Math.max(S.shake, Math.min(1, 0.4 + rel * 0.05)); S.bumpV += 3; G.combo = 0; damage(Math.min(D.dmg, 3 + rel * 0.6) * S.diff); popText(rel > 8 ? 'PUM!' : 'BONK!', '#9fd8ff'); comicSfx('bonk'); comicSfx('boing', 230); blip(330, 0.25, 0.16, 'square'); thump(0.4, true); if (rel > 6 && window.__stumble) window.__stumble(); if (window.__starAt) window.__starAt(1.5); if (navigator.vibrate) navigator.vibrate(18); } }
        else { S.x += clamp(clamp(m.x + sd * (0.72 + 0.64), -(W - 0.82), W - 0.82) - S.x, -(0.02 + 9 * dt), 0.02 + 9 * dt); if (S.vx * sd < 0) S.vx = 0; S.scrape = S.v > 0.5; S.scrSd = -sd; if (fresh && Math.abs(S.vx) + Math.abs(dx) > 0) { S.vx = sd * 2.6; S.v *= 0.94; m.lx -= sd * 0.22; m.bump = 0.35; S.wob = sd * 0.5; S.shake = Math.max(S.shake, 0.4); G.combo = 0; damage(3 * S.diff); popText('BONK!', '#9fd8ff'); comicSfx('bonk'); if (window.__pfx) __pfx.hit(0.6, -sd); if (navigator.vibrate) navigator.vibrate(12); } } } }
    else if (!m.hit && !(S.jy > 0.6) && Math.abs(ds) < D.half + 0.9 && Math.abs(dx) < D.r + 0.62) { m.hit = 1; m.bump = 0.5;
      if (k === 'ball') { m.hit = 0; if (!m.goal && !m.jug) { m.goal = 1; setTimeout(() => { m.goal = 0; }, 6000); m.jug = 1; m.jt = 0; m.jn = -1; addScore(100); popText('TOQUE!', '#7dffa0'); blip(660, 0.12, 0.2, 'triangle'); } }
      else { const sd = dx >= 0 ? 1 : -1; const q0 = k === 'dog' ? 2 : 1, x1 = sd * (k === 'scooter' ? 1.8 : 2.12); let s1 = Math.min(LEN - 8, m.s + q0 + S.v * (k === 'scooter' ? 0.75 : 0.5)); const cn = carNear(s1, 4); if (cn && cn.side === sd) s1 = Math.max(m.s, cn.s - cn.half - 1.2); const pm = at(m.s, tmp2), yr = m.g.rotation.y - Math.atan2(pm.tx, pm.tz), y0 = Math.atan2(Math.sin(yr), Math.cos(yr)), y1 = k === 'scooter' ? Math.PI : k === 'dog' ? -sd * Math.PI / 2 : -sd * Math.PI / 2 - Math.PI / 2; m.fly = { t: 0, T: { dog: 0.8, lady: 0.7, scooter: 1.15 }[k] || 0.8, H: { dog: 1.6, lady: 0.75, scooter: 0.3 }[k] || 0.8, s: m.s, x: m.x, s1, x1, y0, y1: y1 + sd * 6.283 * (k === 'scooter' ? 2 : k === 'lady' ? 1 : 0) }; m.g.visible = true;
        S.v *= 0.86; S.vx += -sd * 1.5; S.shake = 0.7; S.sqT = 0; popText({ dog: 'CÃO!', lady: 'DESCULPE!', scooter: 'ZÁS!' }[k] || D.txt, '#ffe14a'); if (window.__star) { const pq = at(m.s, {}); window.__star(pq.x + pq.tz * m.x, pq.y + 1, pq.z - pq.tx * m.x, 1.6); } comicSfx('whistleUp'); comicSfx('boing', 200); addScore(60); damage(D.dmg * 0.4 * S.diff); if (navigator.vibrate) navigator.vibrate(20); } }
  }
}
async function loadWorld() {
  if (/lofi/.test(location.hash)) return;
  for (const nm of ['dog', 'scooter', 'tuktuk', 'lady', 'tman', 'twoman', 'fountain', 'ramp', 'tow', 'pickup', 'para'].concat(DI === 0 ? ['church'] : [])) addModel(nm); // v40: fetch all at once, not one after another
  const free = (q) => { let n = 0; while (carNear(q, 9) && n++ < 6) q += 14; return q; };
  const PLAN = [[140, 'dog', 1], [235, 'ball', 1], [330, 'lady', -1], [500, 'scooter', 1], [600, 'tuktuk', -1], [700, 'dog', -1], [790, 'lady', 1], [880, 'ball', -1], [950, 'scooter', -1], [1080, 'tuktuk', 1], [1170, 'dog', 1], [1260, 'lady', -1], [1350, 'scooter', 1], [1440, 'ball', 1], [1530, 'tuktuk', -1], [1620, 'dog', -1], [1700, 'scooter', -1]];
  const add = (kind, g, s0, side, extra) => { const m = Object.assign({ kind, g, s0, side, def: MV[kind], t: -1 }, extra || {}); g.rotation.order = 'YXZ'; scene.add(g); movers.push(m); mvRest(m); return m; };
  // football: plain code, no download needed
  { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64; const c = cv.getContext('2d'); c.fillStyle = '#f4f4f0'; c.fillRect(0, 0, 128, 64); c.fillStyle = '#1b1b1d'; for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) { c.beginPath(); c.arc(i * 16 + 8, j * 16 + 8, 5.2, 0, 7); c.fill(); }
    const bm = new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(cv) }); for (const [q, k, sd] of PLAN) if (k === 'ball') { const g = new THREE.Group(), b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), bm); b.castShadow = true; g.add(b); add('ball', g, free(q), sd); } }
  for (const nm of ['dog', 'scooter', 'tuktuk']) { if (!(await addModel(nm)) || !(await loadProp(nm, MV[nm].h))) continue; for (const [q, k, sd] of PLAN) if (k === nm) add(nm, inst(nm), nm === 'dog' ? free(q) : q, sd); }
  if (await addModel('lady')) { let tex = null; for (const [q, k, sd] of PLAN) if (k === 'lady') { const g2 = await glbParse('lady'); if (!g2) break; const mdl = g2.scene;
      mdl.traverse((o) => { if (o.isMesh) { if (!tex) { tex = o.material.map; tex.encoding = THREE.LinearEncoding; tex.needsUpdate = true; } o.material = new THREE.MeshLambertMaterial({ map: tex, color: 0xd2d2d2, skinning: true }); o.castShadow = true; o.frustumCulled = false; } });
      const h = new THREE.Group(); h.add(mdl); h.scale.setScalar(1.62); h.position.y = 0.81; const g = new THREE.Group(); g.add(h);
      const fix = (c) => { c.tracks.forEach((t) => { if (/position$/.test(t.name)) for (let i = 3; i < t.values.length; i += 3) { t.values[i] = t.values[0]; t.values[i + 2] = t.values[2]; } }); return c; };
      const mx = new THREE.AnimationMixer(mdl), aW = mx.clipAction(fix(g2.animations.find((a) => a.name === 'walk') || g2.animations[0])), aI = mx.clipAction(fix(g2.animations.find((a) => a.name === 'idle') || g2.animations[0])); aW.play(); aI.play(); aW.setEffectiveWeight(0.001);
      add('lady', g, free(q), sd, { mx, aW, aI }); } }
  // street people in 3D: swap the flat photo cut-outs for models
  const idlers = []; window.__idlers = idlers;
  { const okT = (await addModel('tman')) && (await loadProp('tman', 1.8)), okW = (await addModel('twoman')) && (await loadProp('twoman', 1.78));
    const isP = (f) => /^(lf|lb|tf|tb|cp)\d|^tourists|^group|^carreiro_b/.test(f), isC = (f) => /^cp\d|^carreiro_b|^group/.test(f); let n = 0, nc = 0, ctex = null;
    for (const m of bbs.slice()) { const f = m.userData.f || ''; if (!isP(f)) continue; const u = m.userData; let g = null;
      if (isC(f) && (u.s < 40 || u.s > LEN) && nc < 3 && window.GLBS.carreiro) { const g2 = await glbParse('carreiro'); if (g2) { nc++; const mdl = g2.scene; mdl.traverse((o) => { if (o.isMesh) { if (!ctex) { ctex = window.__ctex || o.material.map; ctex.encoding = THREE.LinearEncoding; ctex.needsUpdate = true; } o.material = new THREE.MeshLambertMaterial({ map: ctex, color: 0xd2d2d2, skinning: true, side: THREE.DoubleSide }); o.castShadow = true; o.frustumCulled = false; cutRopes(o); } });
          const h = new THREE.Group(); h.add(mdl); h.rotation.y = -Math.PI / 2; h.scale.setScalar(1.74); h.position.y = 0.87; g = new THREE.Group(); g.add(h); const mx = new THREE.AnimationMixer(mdl), a = mx.clipAction(g2.animations.find((c) => c.name === 'idle') || g2.animations[0]); a.play(); a.time = nc * 0.6; idlers.push(mx); } }
      else if (isC(f) && (u.s < 40 || u.s > LEN)) { m.visible = false; continue; }
      if (!g) { const nm = (n++ % 2) ? 'twoman' : 'tman'; if (!(nm === 'tman' ? okT : okW)) continue; g = inst(nm); folk(g, nm, (n >> 1) % 8); g.scale.multiplyScalar(0.92 + ((n * 37) % 10) / 70); u.tw = ((n * 53) % 7) / 10 - 0.3; }
      m.visible = false; m.scale.set(0.0001, 0.0001, 0.0001); u.rep = g; scene.add(g); repPut(m); window.__reps = (window.__reps || 0) + 1; standers.push({ g, soft: u.soft }); } }
  // landmarks
  if (DI === 0 && (await addModel('church')) && (await loadProp('church', 30))) { const g = inst('church'), p = at(26, {}); g.position.set(p.x + p.tz * 30, p.y - 1.5, p.z - p.tx * 30); g.rotation.y = Math.atan2(p.tx, p.tz) - Math.PI / 2 + 0.5; scene.add(g); window.__church = g; }
  if ((await addModel('fountain')) && (await loadProp('fountain', 2.3))) for (const [q, sd] of [[215, 1], [560, -1], [760, 1], [1130, -1], [1400, 1], [1660, -1]]) { if (zoneAt(q) || inMk(q) || carNear(q, 7)) continue; const g = inst('fountain'), p = at(q, {}); g.position.set(p.x + p.tz * (W - 0.42) * sd, p.y, p.z - p.tx * (W - 0.42) * sd); g.rotation.y = Math.atan2(p.tx, p.tz) - sd * Math.PI / 2; scene.add(g); cars.push({ s: q, side: sd, w: 0.8, half: 0.75, g, keep: 1 }); }

  // v30: jump ramps, tow-truck ramps, parked banana pick-ups, paragliders
  if ((await addModel('ramp')) && (await loadProp('ramp', 0.95))) for (const q0 of [185, 372, 655, 842, 925, 1225, 1392, 1705]) { const q = free(q0), x = [-1.05, 0, 1.05][((q0 / 37) | 0) % 3]; const g = inst('ramp'), p = at(q + 1.2, {}); g.position.set(p.x + p.tz * x, p.y - 0.03, p.z - p.tx * x); park(g, p, Math.PI, g.userData.size.x * g.scale.x * 1.35, g.userData.size.z * g.scale.x * 1.2); scene.add(g); rampList.push(rampFit({ s: q, x, w: 0.95, big: 0, g0: g }, g)); window.__airCoins(q, x, 0); }
  if ((await addModel('tow')) && (await loadProp('tow', 1.9))) for (const [q0, sd] of [[478, 1], [1045, -1], [1535, 1]]) { const q = free(q0), x = sd * 1.25; const g = inst('tow'), p = at(q + 3, {}); g.position.set(p.x + p.tz * x, p.y, p.z - p.tx * x); park(g, p, 0, g.userData.size.x * g.scale.x * 1.3, g.userData.size.z * g.scale.x * 1.12); scene.add(g); const rr = rampFit({ s: q, x, w: 1.2, big: 1, g }, g); rampList.push(rr); (window.__tows = window.__tows || []).push(rr); window.__airCoins(q, x, 1); }
  setInterval(() => { for (const r of (window.__tows || [])) { const off = (r.s > CB - 60 && r.s < CB + 25) || (r.s > CA - 5 && r.s < CA + 30); r.off = off; r.g.visible = !off; } }, 250);
  if ((await addModel('pickup')) && (await loadProp('pickup', 2.1))) for (const [q0, sd] of [[295, -1], [720, 1], [1150, 1], [1600, -1]]) { const q = free(q0); if (zoneAt(q)) continue; const lat = (W - 1.0) * sd; const g = inst('pickup'), p = at(q, {}); g.position.set(p.x + p.tz * lat, p.y, p.z - p.tx * lat); park(g, p, sd > 0 ? 0 : Math.PI, 2.5, 5.1); scene.add(g); cars.push({ s: q, side: sd, w: 1.5, half: 2.0, g, keep: 1 }); }
  if ((await addModel('para')) && (await loadProp('para', 9))) { window.__paras = []; for (const [q0, sd, h] of [[470, -1, 16], [1040, -1, 22], [1520, -1, 14], [120, 1, 30]]) { const g = inst('para'), p = at(q0, {}); g.userData.c = [p.x + p.tz * 30 * sd, p.y + h, p.z - p.tx * 30 * sd, Math.random() * 6]; scene.add(g); window.__paras.push(g); } }
}
const pC = loadWorld();
{ const done = () => { const el = document.getElementById('load'); if (!el || el.dataset.done) return; el.dataset.done = 1; const b = document.getElementById('ldb'); if (b) b.style.width = '100%'; el.style.opacity = 0; setTimeout(() => el.remove(), 450); };
  let ppl = 0; Promise.all([pB, pC]).then(() => { ppl = 1; }, () => { ppl = 1; }); /* v60: on a slow connection the game used to open after 90 seconds whatever had arrived, with plain stand-in figures pushing the sled. It now waits for the real people, the ramps and the animals */ const t0 = performance.now(), wait = () => { const idle = !LD.tex && !(window.__pend > 0); wait.ok = idle ? (wait.ok || 0) + 1 : 0; if (wait.ok >= 6 || performance.now() - t0 > 60000) { if (window.__texSweep) window.__texSweep(); softCutAll(); renderer.compile(scene, camera); warmUp(() => setTimeout(done, 150)); } else setTimeout(wait, 120); };
  Promise.all([pA, pB, pC]).then(() => setTimeout(wait, 200), done); const cut = () => { if (ppl || performance.now() - t0 > 420000) done(); else setTimeout(cut, 1000); }; setTimeout(cut, 90000); }
// ---------- loop ----------
// ---------- v27: home screen, sections, wardrobe and garage with live 3D preview ----------
{ const st = document.createElement('style'); st.textContent = '#hud,#gs,#toast{font-family:Nunito,system-ui,sans-serif!important}#hpw{left:calc(48px + env(safe-area-inset-left))!important;top:calc(16px + env(safe-area-inset-top))!important;width:104px!important;height:16px!important;border-radius:10px!important;border:2px solid rgba(255,255,255,.9)!important;background:rgba(8,14,28,.55)!important;box-shadow:0 3px 10px rgba(0,0,0,.4),inset 0 2px 4px rgba(0,0,0,.5)}#hpf{border-radius:8px;background:linear-gradient(180deg,#b9ffcf 0%,#4be07f 38%,#1fae55 100%)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.55);transition:width .25s cubic-bezier(.2,.9,.3,1)}#hpf[data-l=mid]{background:linear-gradient(180deg,#ffe9a8,#ffb732 40%,#e08a00)!important}#hpf[data-l=lo]{background:linear-gradient(180deg,#ffb3a8,#ff4a3a 40%,#c81e12)!important}#hph{position:fixed;left:calc(14px + env(safe-area-inset-left));top:calc(9px + env(safe-area-inset-top));width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8a8a,#e0262e 60%,#9c0f18);border:2px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.45);z-index:5;display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;pointer-events:none}body[data-hp=lo] #hph{animation:hpb .55s infinite}@keyframes hpb{50%{transform:scale(1.22)}}body.home #hph,body.hm #hph{display:none}#hud{padding-top:calc(44px + env(safe-area-inset-top))!important;align-items:flex-start}#hud>div{background:rgba(8,14,28,.42);border:1px solid rgba(255,255,255,.22);border-radius:14px;padding:3px 11px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:0 3px 10px rgba(0,0,0,.3)}#time{font-size:17px!important;font-weight:700!important}#time:before{content:\'⏱ \';font-size:13px;opacity:.85}#hud>div:last-child{margin-top:-34px;padding:4px 12px}#kmh{font-size:28px!important;font-weight:800!important}#gs{top:calc(10px + env(safe-area-inset-top))!important}#gsv{font-size:36px;font-weight:900;line-height:1;background:linear-gradient(180deg,#fff 20%,#ffe9a8 55%,#ffb732);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 5px rgba(0,0,0,.55))}#gsm{font-size:13px!important;font-weight:800;color:#fff!important;margin-top:3px}#gsm:not(:empty){display:inline-block;background:linear-gradient(180deg,#ff9d3a,#ff5a2a);padding:2px 10px;border-radius:10px;box-shadow:0 2px 8px rgba(255,90,42,.55);text-shadow:none}#gcn{display:inline-flex;align-items:center;gap:5px;margin-top:5px;padding:3px 11px 3px 5px;border-radius:13px;background:rgba(8,14,28,.5);border:1px solid rgba(255,213,90,.55);color:#ffd35a;font:800 15px Nunito,system-ui;box-shadow:0 2px 8px rgba(0,0,0,.35)}#gcn i{width:17px;height:17px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#ffc23a 55%,#b9770a);box-shadow:0 0 0 1px #8a5a00 inset}#gs>div{display:block}#gs>#gcn{display:inline-flex}#prog{height:5px!important;background:rgba(8,14,28,.45)!important}#bar{background:linear-gradient(90deg,#ffb732,#ffe9a8)!important;box-shadow:0 0 8px #ffb732;border-radius:0 3px 3px 0}#toast{font-weight:800!important}'; document.head.appendChild(st); const h = document.createElement('div'); h.id = 'hph'; h.textContent = '♥'; document.body.appendChild(h); }
const UI = window.__UI = { sec: 'home', tab: 0, pv: {}, ang: 2.5, angV: 0, hop: 0, drag: null, camK: 0, who: 'A', fx: 0 };
{
  const hm = document.createElement('div'); hm.id = 'hm'; hm.dataset.sec = 'home';
  hm.innerHTML = '<div id="hmArt"></div>' +
    '<div id="hmTop"><div class="chip" id="hmWal"></div></div>' +
    '<div id="hmMain" class="zk"><button id="hmPlay" class="tap">PLAY</button>' +
    '<div id="hmNav"><button class="tap" data-go="crs"><b><img src="ui/l46_i_map.webp"></b><span>Map</span></button><button class="tap" data-go="ward"><b><img src="ui/l46_i_hat.webp"></b><span>Wardrobe</span></button><button class="tap" data-go="gar"><b><img src="ui/l46_i_sled.webp"></b><span>Garage</span></button></div></div>' +
    '<div id="pCrs" class="pan"><div class="ph"><button class="bk tap">‹</button><h2>Courses</h2><div class="chip wl"></div></div></div>' +
    '<div id="pShop" class="pan"><div class="ph"><button class="bk tap">‹</button><h2 id="shT"></h2><div class="chip wl"></div></div><div id="shStage"><div id="shHint">drag to turn</div></div>' +
    '<div id="shSheet" class="zk"><div id="shWho"></div><div id="shTabs"></div><div id="shRow"></div><div id="shFoot"><div id="shName"></div><button id="shAct" class="tap"></button></div></div></div>';
  document.body.appendChild(hm);
  for (const ev of ['pointerdown', 'pointerup', 'click', 'touchstart']) hm.addEventListener(ev, (e) => e.stopPropagation());
  { const st = document.createElement('style'); st.textContent = '#shWho{display:flex;gap:8px;margin:0 16px 10px}#shWho button{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:6px 8px;border-radius:14px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:#d5dbea;font:700 13px Nunito,system-ui;transition:transform .2s var(--e),background .2s}#shWho button.on{background:#f6e7c4;color:#1a1408;transform:scale(1.04)}#shWho button.lock{opacity:.6}#shWho img{width:30px;height:30px;border-radius:50%;object-fit:cover}#shWho small{font:800 11px Nunito,system-ui;color:#b98a1a}#shTabs{justify-content:flex-start;overflow-x:auto;scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 86%,transparent);mask-image:linear-gradient(90deg,#000 86%,transparent);padding-right:26px}#shTabs::-webkit-scrollbar{display:none}#shTabs button{flex:1 0 auto;padding:9px 12px;font-size:13px}.sw u.tx{display:flex;align-items:center;justify-content:center;font:800 24px Nunito,system-ui;color:#fff;text-decoration:none;background:#27324d}.sw u.im{background-color:#27324d!important}#shName span{display:block;max-width:190px}#bub{position:fixed;left:50%;top:21%;transform:translate(-50%,0) scale(.4);opacity:0;z-index:9;background:#fff;color:#1a1408;font:800 19px Nunito,system-ui;padding:10px 16px;border-radius:18px;box-shadow:0 8px 22px rgba(0,0,0,.4);pointer-events:none;transition:transform .35s cubic-bezier(.3,1.6,.5,1),opacity .2s;white-space:nowrap}#bub.on{opacity:1;transform:translate(-50%,0) scale(1)}'; document.head.appendChild(st); const b = document.createElement('div'); b.id = 'bub'; document.body.appendChild(b); }
  const faceIn = document.createElement('input'); faceIn.type = 'file'; faceIn.accept = 'image/*'; faceIn.style.display = 'none'; document.body.appendChild(faceIn); let faceW = 'A';
  const facePick = (w) => { faceW = w; faceIn.value = ''; faceIn.click(); };
  faceIn.onchange = () => { const f = faceIn.files && faceIn.files[0]; if (!f) return; const im = new Image(), url = URL.createObjectURL(f); im.onload = () => { const W2 = 300, H2 = 440, c = document.createElement('canvas'); c.width = W2; c.height = H2; const g = c.getContext('2d');
      g.fillStyle = '#c9a26b'; g.fillRect(138, 330, 24, 110); g.strokeStyle = '#8a6a3c'; g.lineWidth = 3; g.strokeRect(138, 330, 24, 110);
      g.save(); g.beginPath(); g.ellipse(150, 180, 132, 168, 0, 0, 6.2832); g.closePath(); g.fillStyle = '#c9a26b'; g.fill(); g.clip(); const sc = Math.max(264 / im.width, 336 / im.height) * 1.0, dw = im.width * sc, dh = im.height * sc; g.drawImage(im, 150 - dw / 2, 180 - dh / 2, dw, dh); g.restore();
      g.beginPath(); g.ellipse(150, 180, 132, 168, 0, 0, 6.2832); g.lineWidth = 14; g.strokeStyle = '#c9a26b'; g.stroke(); g.beginPath(); g.ellipse(150, 180, 139, 175, 0, 0, 6.2832); g.lineWidth = 2; g.strokeStyle = '#8a6a3c'; g.stroke();
      try { localStorage.setItem('mtFace' + faceW, c.toDataURL('image/png')); } catch (_) {} URL.revokeObjectURL(url); window.__faceV = (window.__faceV || 0) + 1; applyCust(UI.pv); bubble('Mask made! It stays on this phone.'); }; im.src = url; };
  let bubT = 0; const bubble = (t) => { const b = $('bub'); b.textContent = t; b.classList.add('on'); clearTimeout(bubT); bubT = setTimeout(() => b.classList.remove('on'), 1300); };
  const tabsFor = (sec, w) => sec === 'ward' ? [['Rider', w === 'A' ? 'mtRA' : 'mtRB', 'mtOwnR', RID, w === 'A' ? 'a' : 'b'], ['Hat', 'mtHat' + w, 'mtOwnH', HAT, 'ht' + w], ['Mask', 'mtMask' + w, 'mtOwnM', MASK, 'mk' + w], ['Top', w === 'A' ? 'mtShirt' : 'mtDress', w === 'A' ? 'mtOwnS' : 'mtOwnD', w === 'A' ? SHIRT : DRESS, w === 'A' ? 's' : 'd'], ['Bottoms', 'mtBot' + w, 'mtOwnBo', BOT, 'bo' + w], ['Shoes', 'mtShoe' + w, 'mtOwnSh', SHOE, 'sh' + w], ['Hair', 'mtHair' + w, 'mtOwnHa', HAIR, 'ha' + w], ['Build', 'mtBld' + w, 'mtOwnBu', BUILD, 'bu' + w]]
    : [['Wicker', GK('mtWick'), 'mtOwnW', WICK, 'w'], ['Cushions', GK('mtCush'), 'mtOwnC', CUSH, 'cu'], ['Throw', GK('mtThrow'), 'mtOwnT', THROW, 'th'], ['Runners', GK('mtRun'), 'mtOwnRu', RUN, 'ru'], ['Upgrades', null, null, UPG, 'up']];
  const TITLE = { ward: 'Wardrobe', gar: 'Garage' };
  const hex = (n) => '#' + ('00000' + n.toString(16)).slice(-6);
  const swHtml = (it, pk) => { const c = it[1]; if (pk === 'a' || pk === 'b') return '<u style="background:url(textures/rp_' + c + '.jpg) center/cover"></u>'; if (pk === 'up') return '<u class="im" style="background:url(textures/up_' + c.slice(-1).toLowerCase() + '.webp) center/104% no-repeat"></u>';
    if (pk[0] === 'm' && pk[1] === 'k') return c ? '<u class="im" style="background:url(textures/mk_' + c + '.webp) center/80% no-repeat"></u>' : '<u class="tx">–</u>';
    if (pk[0] === 'h' && pk[1] === 't') return c ? '<u class="im" style="background:url(textures/hat_' + c + '.webp) center/78% no-repeat"></u>' : '<u class="tx">–</u>';
    if (pk[0] === 'b' && pk[1] === 'u') return '<u class="tx" style="font-size:' + Math.round(15 * c + 3) + 'px;letter-spacing:' + Math.round((c - 1) * 8) + 'px">●</u>';
    const face = pk === 'th' || pk === 'w' || pk === 'cu' || pk === 'ru' ? '' : RID[UI.pv[UI.who === 'A' ? 'a' : 'b']][1];
    if (c == null) return pk === 'th' ? '<u class="tx">–</u>' : pk === 'cu' ? '<u style="background:#efe8d6"></u>' : pk === 'ru' ? '<u style="background:#6d4a2d"></u>' : pk === 'w' ? '<u class="wk"></u>' : '<u style="background:url(textures/rp_' + face + '.jpg) center/cover"></u>';
    if (pk === 'w') return c.w ? '<u class="wk" style="background-blend-mode:normal;background-image:linear-gradient(rgba(243,239,230,.7),rgba(243,239,230,.7)),url(textures/wicker.jpg)"></u>' : '<u class="wk" style="background-color:rgb(' + c.m.map((v) => Math.min(255, 235 * v | 0)).join(',') + ')"></u>'; if (c.f) return '<u style="background:url(textures/fb_' + c.f + '.jpg) center/cover"></u>';
    const col = typeof c === 'number' ? hex(c) : c.c != null ? hex(c.c) : c.w ? '#f2eee4' : 'rgb(' + Math.min(255, 196 * c.m[0] | 0) + ',' + Math.min(255, 168 * c.m[1] | 0) + ',' + Math.min(255, 120 * c.m[2] | 0) + ')'; return '<u style="background:' + col + '"></u>'; };
  const tabNow = () => { const t = tabsFor(UI.sec, UI.who); return t[Math.min(UI.tab, t.length - 1)]; };
  const pvInit = () => { UI.pv = {}; for (const w of ['A', 'B']) for (const t of tabsFor('ward', w)) UI.pv[t[4]] = eqGet(t[1], t[3]); for (const t of tabsFor('gar')) UI.pv[t[4]] = t[1] ? eqGet(t[1], t[3]) : 0; };
  const wallet = () => { const t = '<i></i>' + LS('mtCoins'); $('hmWal').innerHTML = t; hm.querySelectorAll('.wl').forEach((e) => { e.innerHTML = t; }); };
  const coinsFly = (n) => { for (let i = 0; i < n; i++) { const d = document.createElement('i'); d.className = 'cfly'; d.style.left = (30 + Math.random() * 40) + '%'; d.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); d.style.animationDelay = (i * 0.03) + 's'; hm.appendChild(d); setTimeout(() => d.remove(), 1300); } };
  const bayOwn = (i) => i === 0 || CHT() || ((LS('mtOwnBay') >> i) & 1) === 1;
  function whoDraw() { const el = $('shWho'); if (UI.sec === 'ward') el.innerHTML = [['B', 'b', 'Rides on the right'], ['A', 'a', 'Rides on the left']].map(([w, pk, lab]) => '<button class="tap' + (UI.who === w ? ' on' : '') + '" data-w="' + w + '"><img src="textures/rp_' + RID[UI.pv[pk]][1] + '.jpg"><span>' + RID[UI.pv[pk]][0] + '<br><small>' + lab + '</small></span></button>').join('');
    else el.innerHTML = [0, 1, 2].map((i) => '<button class="tap' + (bay() === i ? ' on' : '') + (bayOwn(i) ? '' : ' lock') + '" data-b="' + i + '"><span>Toboggan ' + (i + 1) + (bayOwn(i) ? '' : '<br><small><img class="lk" src="textures/ic_lock.webp">' + BAYC[i] + '</small>') + '</span></button>').join(''); }
  function shopDraw() { const [nm, key, ownK, arr, pk] = tabNow(), cur = UI.pv[pk], coins = LS('mtCoins'), isR = pk === 'a' || pk === 'b', up = pk === 'up', eq = up ? -1 : eqGet(key, arr); whoDraw();
    $('shTabs').innerHTML = tabsFor(UI.sec, UI.who).map((t, i) => '<button class="tap' + (i === UI.tab ? ' on' : '') + '" data-t="' + i + '">' + t[0] + '</button>').join('');
    $('shRow').innerHTML = arr.map((it, i) => '<button class="sw tap' + (i === cur ? ' on' : '') + (!up && CHT() && !ownR(ownK, i, arr) ? ' ez' : '') + '" data-i="' + i + '">' + swHtml(it, pk) + (up ? '<em>' + '●'.repeat(LS(it[1])) + '○'.repeat(3 - LS(it[1])) + '</em>' : i === eq ? '<em class="eq">✓</em>' : own(ownK, i, arr) ? '' : '<em>' + it[2] + '</em>') + '</button>').join('');
    const it = arr[cur], a = $('shAct');
    if (up) { const lv = LS(it[1]), cost = UPC[lv]; $('shName').innerHTML = '<b>' + it[0] + '</b><span>Level ' + lv + ' of 3 · ' + it[2] + '</span>'; a.className = 'tap ' + (lv >= 3 ? 'is' : coins >= cost ? 'buy' : 'no'); a.innerHTML = lv >= 3 ? 'Maxed ✓' : coins >= cost ? 'Upgrade · <i></i>' + cost : 'Need <i></i>' + (cost - coins) + ' more'; }
    else { const o = own(ownK, cur, arr); $('shName').innerHTML = '<b>' + it[0] + '</b><span>' + (isR ? 'Age ' + it[3] + ' · ' + (UI.who === 'A' ? 'left seat' : 'right seat') : it[1] === 'photo' ? 'A cardboard mask of your face. It never leaves your phone. Tap again to change.' : nm) + '</span>';
      a.className = 'tap ' + (cur === eq ? 'is' : o ? 'wear' : coins >= it[2] ? 'buy' : 'no');
      a.innerHTML = cur === eq ? (isR ? 'Seated ✓' : 'Selected ✓') : o ? (isR ? 'Take a seat' : 'Choose') : coins >= it[2] ? 'Buy · <i></i>' + it[2] : 'Need <i></i>' + (it[2] - coins) + ' more'; }
    const row = $('shRow'), on = row.querySelector('.on'); if (on) { const to = on.offsetLeft - row.clientWidth / 2 + on.offsetWidth / 2; if (row.scrollTo) row.scrollTo({ left: to, behavior: 'smooth' }); else row.scrollLeft = to; } wallet(); }
  window.__go = (x) => go(x);
  function go(sec) { UI.sec = sec; hm.dataset.sec = sec; blip(sec === 'home' ? 440 : 620, 0.12, 0.1, 'triangle'); if (sec === 'ward' || sec === 'gar') { UI.tab = 0; UI.who = 'A'; pvInit(); UI.ang = sec === 'gar' ? 2.45 : Math.PI; UI.st = null; UI.angV = 0; $('shT').textContent = TITLE[sec]; hm.dataset.shop = '1'; applyCust(UI.pv); shopDraw(); } else { if (hm.dataset.shop) { applyCust(); } hm.dataset.shop = ''; } if (sec === 'crs') renderCrs(); window.__uiRefresh(); }
  hm.querySelectorAll('[data-go]').forEach((b) => { b.onclick = () => { audioInit(); setMusic(); go(b.dataset.go); }; });
  hm.querySelectorAll('.bk').forEach((b) => { b.onclick = () => go('home'); });
  $('hmPlay').onclick = () => { audioInit(); setMusic(); go('crs'); };
  $('shWho').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; blip(600, 0.08, 0.08, 'triangle');
    if (b.dataset.w) { UI.who = b.dataset.w; if (window.__gest) window.__gest(UI.who === 'A' ? 0 : 1, 0); }
    else { const i = +b.dataset.b; if (!bayOwn(i)) { const coins = LS('mtCoins'); if (coins < BAYC[i]) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); blip(170, 0.2, 0.14, 'square'); bubble('Need ' + (BAYC[i] - coins) + ' more coins'); return; } LS('mtCoins', coins - BAYC[i]); LS('mtOwnBay', LS('mtOwnBay') | (1 << i)); coinsFly(14); bubble('New toboggan bay!'); } LS('mtBay', i); pvInit(); UI.hop = 0.7; applyCust(UI.pv); }
    shopDraw(); };
  $('shTabs').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; UI.tab = +b.dataset.t; blip(560, 0.08, 0.08, 'triangle'); shopDraw(); };
  $('shRow').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const pk = tabNow()[4], ni = +b.dataset.i; if (pk[0] === 'm' && pk[1] === 'k' && MASK[ni][1] === 'photo') { let has = null; try { has = localStorage.getItem('mtFace' + UI.who); } catch (_) {} if (!has || UI.pv[pk] === ni) facePick(UI.who); } if (pk === 'a' && UI.pv.b === ni) UI.pv.b = UI.pv.a; if (pk === 'b' && UI.pv.a === ni) UI.pv.a = UI.pv.b; UI.pv[pk] = ni; blip(700 + ni * 40, 0.1, 0.1, 'triangle');
    if (pk === 'a' || pk === 'b') { if (window.__gest) window.__gest(pk === 'a' ? 0 : 1, ni); bubble(RID[ni][4]); } else if (UI.sec === 'ward') { if (window.__gest) window.__gest(UI.who === 'A' ? 0 : 1, 0); } else UI.hop = 0.45;
    if (pk !== 'up') applyCust(UI.pv); shopDraw(); };
  $('shAct').onclick = () => { const [nm, key, ownK, arr, pk] = tabNow(), cur = UI.pv[pk], it = arr[cur], coins = LS('mtCoins'), nope = () => { const a = $('shAct'); a.classList.remove('shake'); void a.offsetWidth; a.classList.add('shake'); blip(170, 0.2, 0.14, 'square'); }, yay = () => { coinsFly(14); [660, 880, 1100, 1320, 1760].forEach((f, i) => setTimeout(() => blip(f, 0.2, 0.12, 'triangle'), i * 70)); };
    if (pk === 'up') { const k = it[1], lv = LS(k); if (lv >= 3) return; if (coins < UPC[lv]) return nope(); LS('mtCoins', coins - UPC[lv]); LS(k, lv + 1); upLoad(); UI.hop = 0.9; yay(); bubble(it[0] + ' level ' + (lv + 1) + '!'); shopDraw(); return; }
    if (own(ownK, cur, arr)) { if (eqGet(key, arr) !== cur) { eqSet(key, cur); UI.hop = 0.6; blip(880, 0.14, 0.12, 'triangle'); setTimeout(() => blip(1320, 0.2, 0.1, 'triangle'), 80); } }
    else if (coins >= it[2]) { LS('mtCoins', coins - it[2]); LS(ownK, LS(ownK) | (1 << cur)); eqSet(key, cur); UI.hop = 0.9; yay(); }
    else return nope();
    shopDraw(); };
  const st = $('shStage'); st.addEventListener('pointerdown', (e) => { UI.drag = { x: e.clientX, a: UI.ang, lx: e.clientX, t: performance.now() }; st.setPointerCapture(e.pointerId); $('shHint').style.opacity = 0; });
  st.addEventListener('pointermove', (e) => { const d = UI.drag; if (!d) return; UI.ang = d.a - (e.clientX - d.x) * 0.011; const n = performance.now(); UI.angV = -(e.clientX - d.lx) * 0.011 / Math.max(0.008, (n - d.t) / 1000); d.lx = e.clientX; d.t = n; });
  const end = () => { UI.drag = null; }; st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  window.__uiRefresh = wallet;
  const bgL = new THREE.TextureLoader(), BG = { ward: bgL.load('textures/bgb_wardrobe.jpg'), gar: bgL.load('textures/bgb_garage.jpg') }, bg0 = scene.background; let studio = '';
  const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(0,0,0,.6)'); gr.addColorStop(0.6, 'rgba(0,0,0,.28)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const m = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 6.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, fog: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.03, -0.5); m.layers.set(1); sled.add(m); return m; })();
  const setStudio = (k) => { if (k === studio) return; studio = k; plinth.visible = !!k; if (k) { const r = k === 'gar' ? 1.85 : 1.15; plinth.scale.set(r, 1, r); plinth.position.set(0, 0, k === 'gar' ? -0.15 : -0.3); blob.material.opacity = 1; } if (window.__studioVis) window.__studioVis(k); if (k) { sled.traverse((o) => { if (o !== blob) o.layers.enable(1); }); scene.traverse((o) => { if (o.isLight) o.layers.enable(1); }); camera.layers.set(1); const t = BG[k]; t.matrixAutoUpdate = true; const a = camera.aspect, ia = 0.5625; if (a > ia) { t.repeat.set(1, ia / a); t.offset.set(0, (1 - ia / a) * 0.35); } else { t.repeat.set(a / ia, 1); t.offset.set((1 - a / ia) / 2, 0); } scene.background = t; } else { camera.layers.set(0); scene.background = bg0; } };
  const plinth = (() => { const g = new THREE.Group(), tl = new THREE.TextureLoader(), ct = tl.load('textures/g_calcada_wave.jpg'), bt = tl.load('textures/g_cobble_basalt.jpg'); ct.encoding = bt.encoding = THREE.sRGBEncoding; ct.wrapS = ct.wrapT = bt.wrapS = bt.wrapT = THREE.RepeatWrapping; ct.repeat.set(2.4, 2.4); bt.repeat.set(10, 0.4);
    const top = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshLambertMaterial({ map: ct, color: 0x8c877e })); top.rotation.x = -Math.PI / 2; top.position.y = 0.001;
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.1, 0.2, 64, 1, true), new THREE.MeshLambertMaterial({ map: bt, color: 0x8a8580 })); rim.position.y = -0.1;
    const lip = new THREE.Mesh(new THREE.RingGeometry(0.985, 1.04, 64), new THREE.MeshLambertMaterial({ color: 0x5c5650 })); lip.rotation.x = -Math.PI / 2; lip.position.y = 0.003;
    const sh = new THREE.Mesh(new THREE.CircleGeometry(1.45, 48), new THREE.MeshBasicMaterial({ map: blob.material.map, transparent: true, depthWrite: false, opacity: 0.85 })); sh.rotation.x = -Math.PI / 2; sh.position.y = -0.195;
    g.add(sh, rim, top, lip); g.traverse((o) => { o.layers.set(1); o.receiveShadow = true; }); g.visible = false; g.userData.menu = 1; sled.add(g); return g; })();
  window.__plinth = plinth;
  window.__shopCam = (p, dt) => { const shop = UI.sec === 'ward' || UI.sec === 'gar'; UI.camK += ((shop ? 1 : 0) - UI.camK) * Math.min(1, dt * 5); setStudio(shop && S.home ? UI.sec : ''); if (!shop) { if (UI.upSet) { camera.up.set(0, 1, 0); camera.clearViewOffset(); UI.upSet = false; } return false; }
    { const c0 = UI.sec === 'gar' ? 2.45 : Math.PI, lim = UI.sec === 'gar' ? 1.15 : 0.75; if (!UI.drag) { UI.ang += UI.angV * dt; UI.angV *= Math.pow(0.02, dt); if (UI.ang > c0 + lim) { UI.ang += (c0 + lim - UI.ang) * Math.min(1, dt * 9); UI.angV = 0; } if (UI.ang < c0 - lim) { UI.ang += (c0 - lim - UI.ang) * Math.min(1, dt * 9); UI.angV = 0; } } else { const o = UI.ang - c0, m = lim + 0.25; UI.ang = c0 + Math.max(-m, Math.min(m, o)); } }
    const stN = $('shStage').getBoundingClientRect(), vH = innerHeight; if (!UI.st || UI.st.w !== innerWidth || UI.st.h !== vH || stN.bottom < UI.st.bottom - 1) UI.st = { top: stN.top, bottom: stN.bottom, w: innerWidth, h: vH }; const stR = UI.st, vf = Math.max(0.3, (stR.bottom - stR.top) / vH), fitK = Math.max(0.85, Math.min(1.5, 0.5 / vf)) * Math.max(1, 0.5 / camera.aspect); const k = smooth(UI.camK), gar = UI.sec === 'gar', dist = ((gar ? 6.4 : 4.3) * fitK) + (1 - k) * 3.5, hgt = (gar ? 2.8 : 2.15) + (1 - k) * 1.5, th = UI.ang + (1 - k) * 1.2; UI.fx = 0; const tz = gar ? -0.15 : -0.3;
    sled.updateMatrixWorld(); camera.up.set(0, 1, 0).applyQuaternion(sled.getWorldQuaternion(new THREE.Quaternion())); camera.position.set(Math.sin(th) * dist + UI.fx, hgt - 0.8, -Math.cos(th) * dist + tz); sled.localToWorld(camera.position); pv.set(UI.fx, gar ? 0.62 : 0.78, tz); if (window.__gestTick) window.__gestTick(dt); sled.localToWorld(pv); camera.lookAt(pv); camera.fov = 50; camera.setViewOffset(innerWidth, vH, 0, (vH / 2 - (stR.top + stR.bottom) / 2 - (stR.bottom - stR.top) * 0.09) * k, innerWidth, vH); UI.upSet = true;
    if (cplG) { if (UI.hop > 0) { UI.hop -= dt; const e = Math.max(0, UI.hop); cplG.scale.setScalar(1 + Math.sin(e * 22) * 0.07 * Math.min(1, e * 3)); cplG.position.y += Math.abs(Math.sin(e * 11)) * 0.16 * Math.min(1, e * 3); } else cplG.scale.setScalar(1); }
    return true; };
  let was = null; window.__uiTick = () => { const h = !!S.home; if (!h && studio) setStudio(''); if (h !== was) { was = h; document.body.classList.toggle('hm', h); if (h) { const t = window.__homeSec || 'home'; window.__homeSec = null; UI.sec = 'home'; hm.dataset.sec = 'home'; hm.dataset.shop = ''; if (t !== 'home') go(t); else window.__uiRefresh(); } }
    const hw = $('hpw'); if (hw) { if (S.healT > 0) { S.healT -= 0.016; hw.className = 'heal'; } else if (S.hurtT > 0) { S.hurtT -= 0.016; hw.className = 'hurt'; } else if (hw.className) hw.className = ''; } };
}

function resize() { const w = innerWidth, h = innerHeight; const k = Math.min(1, h / 840, w / 380); for (const ch of hud.ov.children) ch.style.zoom = k; document.querySelectorAll('.zk').forEach((e) => { e.style.zoom = k; }); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize(); reset(); setTimeout(resize, 400); setTimeout(resize, 1500);
let footT = 0, last = performance.now(), fpsAcc = 0, fpsN = 0, dtS = 1 / 60;

// ---------- v27: healing pick-ups (bolo do caco, poncha, wicker heart) ----------
const pickList = []; window.__pk = pickList;
{
  const K = (n, hp, f, say) => [n, hp, f, 'textures/pk_' + f + '.webp', say]; const KA = [K('Bolo do caco', 25, 'bolo', 'Warm garlic bread'), K('Maracujá', 20, 'maracuja', 'Passion fruit'), K('Pastel de nata', 25, 'nata', 'Custard tart'), K('Anona', 20, 'anona', 'Custard apple'), K('Bolo de mel', 30, 'mel', 'Honey cake')], KB = [K('Poncha', 35, 'poncha', 'Madeiran punch'), K('Espetada', 35, 'espetada', 'Beef on a laurel stick'), K('Vinho Madeira', 40, 'wine', 'A glass of Madeira'), K('Lapas', 30, 'lapas', 'Grilled limpets')], KC = [K('Coração', 50, 'heart', 'A wicker heart')];  let kn = 0; const pickK = (i) => i % 5 === 4 ? KC[0] : i % 3 === 2 ? KB[(kn++ + DI) % KB.length] : KA[(i + DI * 2) % KA.length];
  /* v60: solid food and a real basket heart, built in food.js. They were small drawings facing the camera */
  const F = window.FOOD(THREE), solid = (f) => { const G = F.make(f), gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: 0xffc070, transparent: true, opacity: 0.24, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); gl.scale.set(2.4, 2.4, 1); G.add(gl); G.material = gl.material; return G; };
  for (let q = 95, i = 0; q < LEN - 40; q += 118, i++) { if (cars.find((c) => Math.abs(c.s - q) < c.half + 4)) q += 9; const k = pickK(i), sp = solid(k[2]); scene.add(sp); pickList.push({ s: q, x: [-1.2, 1.1, 0, 1.3, -0.9][i % 5], k, sp, taken: false, t: 0 }); }
}
/* the food card and its glow are styled in ui/hud.css */
function pkToast(k, plus) { for (const id of ['pkT', 'pkG']) { const o = document.getElementById(id); if (o) o.remove(); } const d = document.createElement('div'); d.id = 'pkT'; d.innerHTML = '<img src="' + k[3] + '" alt=""><span><b>' + k[0] + '!</b><i>' + k[4] + '</i></span><u>' + plus + '</u>'; const g = document.createElement('div'); g.id = 'pkG'; document.body.append(g, d); setTimeout(() => { d.remove(); g.remove(); }, 1750); }
// ---------- v33: animals on the road (cat darts, goat stands, pigeons scatter) ----------
const crit = []; window.__crit = crit;
{ const CK = { cat: ['c_an_cat.webp', 0.38, 'GATO!', 5], goat: ['c_rt_goat.webp', 1.02, 'CABRA!', 9], pig: ['', 0.34, 'XÔ!', 0] }, order = DI === 0 ? ['cat', 'pig'] : DI < 3 ? ['goat', 'cat', 'pig'] : ['pig', 'cat', 'pig', 'pig'];
  let k = 0; for (let q = 175; q < LEN - 60; q += 190 + (k * 37) % 70) { const kind = order[k % order.length], side = k % 2 ? 1 : -1, d = CK[kind], x0 = side * (kind === 'pig' ? 0.35 : kind === 'goat' ? 0.9 : 1.7); k++; if (cars.find((c) => Math.abs(c.s - q) < c.half + 6)) continue; const m = kind === 'pig' ? { position: new THREE.Vector3(), rotation: { z: 0 }, material: { opacity: 1 }, visible: true } /* the pigeons are a real flock now, see FLOCK */ : bb(d[0], d[1], q, x0, side < 0); crit.push({ s: q, x: x0, x0, kind, d, m, st: 0, t: 0, y: 0 }); } }
function updateCrit(dt) { for (const c of crit) { const ds = c.s - S.s; if (c.st && ds > 24) { c.st = 0; c.t = 0; c.x = c.x0; if (c.s0 !== undefined) c.s = c.s0; c.m.rotation.z = 0; c.y = 0; c.m.material.opacity = 1; c.m.visible = true; } if (Math.abs(ds) > 130 || c.s < CA || c.s > CB) { c.m.visible = false; continue; } c.m.visible = c.st !== 4; if (!c.m.visible) continue;
    const run = S.state === 'run', sg = c.x0 > 0 ? -1 : 1;
    if (c.kind === 'cat' && c.st === 0 && run && ds < 17 && ds > 0) c.st = 1;
    if (c.st === 1) { c.x += sg * 5.2 * dt; c.y = Math.abs(Math.sin(c.x * 4)) * 0.12; if (Math.abs(c.x) > 2.5 && c.x * sg > 0) { c.st = 3; c.y = 0; } }
    if (c.kind === 'pig' && c.st === 0 && run && ds < 9 + S.v * 0.5 && ds > -1) { c.st = 2; c.t = 0; popText('XÔ!', '#e8f4ff'); addScore(30); blip(900, 0.08, 0.1, 'triangle'); setTimeout(() => blip(1200, 0.1, 0.08, 'triangle'), 70); }
    if (c.st < 2 && c.kind !== 'pig' && run && Math.abs(ds) < 1.5 && Math.abs(c.x - S.x) < 0.78 + c.d[1] * 0.36 && !(S.jy > 0.6)) { c.st = 2; c.t = 0; if (c.s0 === undefined) c.s0 = c.s; c.vs = S.v * 0.9 + 3; c.vy = 9 + Math.random() * 3; S.sqT = 0; comicSfx('boing', 520); c.vx = (c.x >= S.x ? 1 : -1) * (1.5 + Math.random()); c.bn = 0; comicSfx('whistleUp'); addScore(20); popText(c.d[2], '#ffe14a'); damage(c.d[3] * S.diff); S.shake = Math.max(S.shake || 0, 0.35); blip(c.kind === 'cat' ? 980 : 240, 0.22, 0.2, 'sawtooth'); }
    if (c.st === 2) { c.t += dt; if (c.kind === 'pig') { c.y = c.t * 5; c.x += sg * dt * 2; c.m.material.opacity = Math.max(0, 1 - c.t / 0.7); if (c.t > 0.7) c.st = 4; } else { c.vy -= 20 * dt; c.y += c.vy * dt; c.s += c.vs * dt; c.x += c.vx * dt; if (Math.abs(c.x) > W - 0.3) { c.x = Math.sign(c.x) * (W - 0.3); c.vx = -c.vx * 0.6; } c.m.rotation.z = c.bn < 2 ? c.t * 11 * Math.sign(c.vx) : c.m.rotation.z * 0.8; if (c.y < 0) { c.y = 0; if (c.vy < -2.5 && c.bn < 2) { c.vy = -c.vy * 0.4; c.vs *= 0.5; c.bn++; comicSfx('boing', 420 - c.bn * 80); } else { c.st = 3; c.m.rotation.z = 0; } } } }
    const q = at(c.s, tmp2); c.m.position.set(q.x + q.tz * c.x, q.y + c.y, q.z - q.tx * c.x); } }
window.__pkT = pkToast;
function updatePick(dt) {
  for (const p of pickList) {
    if (p.taken && p.s > S.s + 8) p.taken = false;
    const near = !p.taken && Math.abs(p.s - S.s) < 110 && p.s >= CA && p.s <= CB; p.sp.visible = near || p.t > 0; if (!p.sp.visible) continue;
    if (p.t > 0) { p.t -= dt; const q = at(S.s, tmp2), e = 1 - p.t / 0.35; p.sp.position.set(q.x + q.tz * S.x, q.y + 1.6 + e * 1.6, q.z - q.tx * S.x); p.sp.scale.setScalar(1.1 * (1 + 0.5 * Math.sin(e * 3.1416)) * (1 - e * e * e)); p.sp.rotation.y += dt * 9; p.sp.material.opacity = 0.5 * (1 - e); continue; }
    const q = at(p.s, tmp2); p.sp.material.opacity = 0.24; p.sp.rotation.y = Math.atan2(q.tx, q.tz) + Math.PI + Math.sin(S.time * 2.1 + p.s) * 0.6; p.sp.scale.setScalar(1.1 + Math.sin(S.time * 5 + p.s) * 0.05); p.sp.position.set(q.x + q.tz * p.x, q.y + 1.0 + Math.sin(S.time * 3 + p.s) * 0.12, q.z - q.tx * p.x);
    if (S.state === 'run' && Math.abs(p.s - S.s) < 1.8 && Math.abs(p.x - S.x) < 1.15) { p.taken = true; p.t = 0.35; const b = S.hp; S.hp = Math.min(100, S.hp + p.k[1]); S.healT = 0.7; pkToast(p.k, S.hp > b ? '+' + Math.round(S.hp - b) + ' ♥' : '+50 pts'); if (S.hp === b) addScore(50); blip(520, 0.18, 0.14, 'triangle'); setTimeout(() => blip(780, 0.22, 0.12, 'triangle'), 90); setTimeout(() => blip(1040, 0.3, 0.1, 'triangle'), 180); }
  }
}
window.__ucam = (dt) => updateCamera(dt);  window.__sim = (dt) => { if (S.state === 'run') { step(dt / 2); step(dt / 2); } else if (S.state === 'crash') crashStep(S.crashT < 1.3 ? dt * 0.45 : dt); else if (S.state === 'intro') introStep(dt); else if (S.fin) { finStep(dt); } updateMovers(dt); updateFlyers(dt); }; // test hook: advance the game without drawing
/* v60 film glow: the picture is drawn off screen, its brightest parts (sun, lamps, sea glitter, white walls in sun) are blurred at quarter size and added back.
   If the phone cannot do it, or it ever fails or runs slow, the game draws the plain picture exactly as before. Settings has a Glow switch. */
const FX = { on: false, ok: true, k: 0.65 };
(() => { if (!renderer.capabilities.isWebGL2 || /nofx/.test(location.hash)) { FX.ok = false; return; }
  try { const V = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null), qs = new THREE.Scene(), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; qs.add(quad);
    const mk = (f, u) => new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: 'precision highp float;varying vec2 vUv;uniform sampler2D t;' + f, uniforms: Object.assign({ t: { value: null } }, u), depthTest: false, depthWrite: false, toneMapped: false });
    const mB = mk('uniform vec2 px;void main(){vec3 c=(texture2D(t,vUv+px*vec2(-1.,-1.)).rgb+texture2D(t,vUv+px*vec2(1.,-1.)).rgb+texture2D(t,vUv+px*vec2(-1.,1.)).rgb+texture2D(t,vUv+px*vec2(1.,1.)).rgb)*.25;float l=dot(c,vec3(.2126,.7152,.0722));gl_FragColor=vec4(c*smoothstep(.8,1.,l),1.);}', { px: { value: new THREE.Vector2() } });
    const mG = mk('uniform vec2 d;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { d: { value: new THREE.Vector2() } });
    /* the last step also sharpens, more where the picture is soft and less where edges are already crisp, so nothing gets a halo. It makes up for the picture being drawn a little smaller than the phone's own dots */
    const mC = mk('uniform sampler2D b;uniform float k,sh;uniform vec2 px;void main(){vec3 c=texture2D(t,vUv).rgb,n=texture2D(t,vUv+vec2(0.,px.y)).rgb,s=texture2D(t,vUv-vec2(0.,px.y)).rgb,e=texture2D(t,vUv+vec2(px.x,0.)).rgb,w=texture2D(t,vUv-vec2(px.x,0.)).rgb,lo=min(c,min(min(n,s),min(e,w))),hi=max(c,max(max(n,s),max(e,w))),a=-sqrt(clamp(min(lo,1.-hi)/max(hi,1e-3),0.,1.))*sh;c=clamp((c+(n+s+e+w)*a)/(1.+4.*a),0.,1.);vec3 g=texture2D(b,vUv).rgb*k;gl_FragColor=vec4(c+g*(1.-c*.6),1.);}', { b: { value: null }, k: { value: FX.k }, sh: { value: 0.14 }, px: { value: new THREE.Vector2() } });
    let rt = null, ra = null, rb = null, rm = null, W0 = 0, H0 = 0; const mP = mk('void main(){gl_FragColor=vec4(texture2D(t,vUv).rgb,1.);}', {}); const sz = new THREE.Vector2(), opt = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, depthBuffer: false, stencilBuffer: false };
    const fit = () => { renderer.getDrawingBufferSize(sz); if (sz.x === W0 && sz.y === H0) return; W0 = sz.x; H0 = sz.y; if (rt) { rt.dispose(); ra.dispose(); rb.dispose(); if (rm) { rm.dispose(); rm = null; WETU.gPok.value = 0; } }
      rt = new THREE.WebGLMultisampleRenderTarget(W0, H0, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, stencilBuffer: false }); rt.samples = 4; const w = Math.max(8, W0 >> 2), h = Math.max(8, H0 >> 2); ra = new THREE.WebGLRenderTarget(w, h, opt); rb = new THREE.WebGLRenderTarget(w, h, opt); };
    const pass = (m, src, dst) => { m.uniforms.t.value = src.texture; quad.material = m; renderer.setRenderTarget(dst); renderer.render(qs, qc); };
    let first = true; FX.draw = () => { fit(); const gl = renderer.getContext(); renderer.setRenderTarget(rt); renderer.render(scene, camera);
      if (WETU.gWet.value > 0) { if (!rm) rm = new THREE.WebGLRenderTarget(Math.max(8, W0 >> 1), Math.max(8, H0 >> 1), opt); pass(mP, rt, rm); WETU.gPrev.value = rm.texture; WETU.gPok.value = 1; WETU.gPVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); }
      mB.uniforms.px.value.set(1 / W0, 1 / H0); pass(mB, rt, ra); for (const r of [1, 2.2]) { mG.uniforms.d.value.set(r / ra.width, 0); pass(mG, ra, rb); mG.uniforms.d.value.set(0, r / ra.height); pass(mG, rb, ra); }
      mC.uniforms.b.value = ra.texture; mC.uniforms.k.value = FX.k; mC.uniforms.px.value.set(1 / W0, 1 / H0); mC.uniforms.sh.value = FX.sh !== undefined ? FX.sh : Math.max(0.12, Math.min(0.175, 0.205 - 0.038 * renderer.getPixelRatio())); pass(mC, rt, null);
      if (first) { first = false; if (gl.getError() !== gl.NO_ERROR || gl.isContextLost()) throw new Error('glow not supported'); } };
    FX.on = !LS('mtFx'); } catch (e) { FX.ok = false; FX.on = false; } })();
window.__cam = camera;
function drawFrame() { if (window.__yaw) camera.rotateOnWorldAxis(YAX, window.__yaw); /* test hook: look sideways */ if (FX.on && FX.ok && !S.home) { try { FX.draw(); return; } catch (e) { FX.ok = false; renderer.setRenderTarget(null); } } renderer.render(scene, camera); }
window.__FX = FX;
/* v60: models too far off to see are not drawn. A parked car is 20,000 triangles and a street holds sixty of them; most stood hidden behind houses hundreds of metres away and were still drawn, with their shadows, in every picture.
   Uses the drawing layer, not 'visible', which other parts of the game switch for their own reasons. The list is looked over again every few seconds because cars and people arrive while the game loads */
const FAR = { L: [], n: 0 }, farP = new THREE.Vector3(); window.__far = FAR;
// Everything a run needs goes to the graphics chip while the loading card is still up: the pictures in small batches, then one draw of every material. Before, each new house front and the first burst of confetti held up a frame in the middle of a run.
/* The same picture file is often loaded by several parts of the game (roof tiles, plaster, wicker, stone). Each load used to take its own room on the graphics chip; now every double points at the first one's copy */
const TWIN = new Map();
function twinTex(t) { const im = t.image; if (!im || !im.src || t._live) return false; const P = renderer.properties, a = P.get(t), key = [im.src, t.wrapS, t.wrapT, t.magFilter, t.minFilter, t.anisotropy, t.format, t.type, t.encoding, t.flipY, t.premultiplyAlpha, t.generateMipmaps].join(); const f = TWIN.get(key); if (!f) { TWIN.set(key, t); return false; } if (f === t) return false; const b = P.get(f); if (!b.__webglTexture || a.__webglTexture === b.__webglTexture) return !!b.__webglTexture; if (a.__webglTexture) { renderer.getContext().deleteTexture(a.__webglTexture); renderer.resetState(); } a.__webglInit = true; a.__webglTexture = b.__webglTexture; a.__maxMipLevel = b.__maxMipLevel; a.__currentAnisotropy = b.__currentAnisotropy; a.__version = t.version; window.__twins = (window.__twins || 0) + 1; return true; }
function warmUp(then) {
  if (window.__texSweep) window.__texSweep();
  const list = [], seen = new Set();
  const add = (t) => { if (!t || !t.isTexture || t.isCubeTexture || seen.has(t)) return; seen.add(t); const i = t.image; if (i && (i.tagName || i.data) && (i.tagName !== 'IMG' || i.complete)) list.push(t); };
  const walk = (o) => { if (o.userData.menu) return; /* only seen in the garage and wardrobe */ for (const m of [].concat(o.material || [])) { for (const k in m) add(m[k]); if (m.uniforms) for (const k in m.uniforms) add(m.uniforms[k].value); } o.children.forEach(walk); }; walk(scene);
  let i = 0;
  const step = () => {
    const t0 = performance.now(); while (i < list.length && performance.now() - t0 < 24) { try { if (!twinTex(list[i])) renderer.initTexture(list[i]); } catch (e) { /* it is sent when first drawn instead */ } i++; }
    if (i < list.length) return setTimeout(step, 0);
    warmDraw(); window.__warm = list.length; then();
  };
  step();
}
function softCutAll() { scene.traverse((o) => { if (o.material) for (const m of [].concat(o.material)) softCut(m); }); }
function warmDraw() {
  const mats = new Set(), was = [];
  const walk = (o) => {
    if (o.userData.menu || (!o.visible && !o.material)) return;
    if (o.material) { let fresh = false; for (const m of [].concat(o.material)) { const k = m.uuid + (o.isSkinnedMesh ? 's' : o.isInstancedMesh ? 'i' : ''); if (!mats.has(k)) { mats.add(k); fresh = true; } } was.push([o, o.visible, o.frustumCulled, o.layers.mask]); o.layers.mask = fresh ? 1 : 0; if (fresh) { o.visible = true; o.frustumCulled = false; } }
    for (const c of o.children) walk(c);
  };
  walk(scene); const home = S.home; S.home = false;
  try { drawFrame(); } catch (e) { /* the run draws them as they come */ }
  S.home = home; for (const [o, v, f, l] of was) { o.visible = v; o.frustumCulled = f; o.layers.mask = l; }
}
function farCull() {
  if (FAR.n++ % 300 === 0) { FAR.L.length = 0; scene.traverse((o) => { if (!o.isMesh || o.isInstancedMesh || !o.geometry) return; const g = o.geometry, n = g.index ? g.index.count : g.attributes.position ? g.attributes.position.count : 0; if (n < 1200) return; if (!g.boundingSphere) g.computeBoundingSphere(); const r = g.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis(); if (r > 7 || !(r > 0)) return; for (let p = o; p; p = p.parent) if (p === sled) return; if (o.userData.far0 === undefined) o.userData.far0 = o.layers.mask; o.userData.farD = Math.max(95, Math.min(190, r * 75)); FAR.L.push(o); }); }
  if (FAR.n % 9 !== 1) return; for (const o of FAR.L) o.layers.mask = farP.setFromMatrixPosition(o.matrixWorld).distanceTo(camera.position) > o.userData.farD ? 0 : o.userData.far0;
}
/* Sharpness follows what the device can do. Two faults up to v59: it only sharpened again on screens faster than 60 pictures a second, which iPhones do not give a web page, so one slow moment left the game soft for good; and in Low Power Mode, where the phone itself holds pages at 30, it threw detail away for nothing.
   Every 2.5 s of play: slow = one step softer (and that level is left alone for a while), steady = one step sharper. If going softer changes nothing, the phone is holding the pace itself, so that pace becomes the target and the sharpness comes back. The level reached is remembered for next time. */
const SHARP = (() => { const lo = LITE ? 1 : 1.1, hi = Math.max(lo, Math.min(window.devicePixelRatio || 1, LITE ? 1.5 : 2.25)); return { lo, hi, top: hi, base: 16.7, t: 0, n: 0, skip: 1, good: 0, bad: 0, ms0: 0, clk: 0, fx: false }; })();
function sharpStep(ms, pr, fxOn) { /* returns what to do: a new ratio, 'fxoff', 'fxon' or null */ const Q = SHARP; Q.clk += 2.5; if (Q.wait && Q.clk > Q.wait) { Q.wait = 0; Q.top = Q.hi; }
  if (ms > Q.base * 1.25) { Q.good = 0; if (!Q.ms0) Q.ms0 = ms; if (pr > Q.lo + 0.02) { Q.top = Math.max(Q.lo, pr - 0.1); Q.wait = Q.clk + 75; return Math.max(Q.lo, pr - 0.25); }
    if (fxOn) { Q.fx = true; return 'fxoff'; }
    if (Q.base < 20 && ms > 31 && ms < 36 && ms > Q.ms0 * 0.9) { Q.base = 33.4; Q.top = Q.hi; Q.wait = 0; Q.ms0 = 0; return Q.fx ? 'fxon' : Math.min(Q.hi, 1.75); } return null; }
  if (ms < Q.base * 1.08) { Q.ms0 = 0; if (Q.base > 20 && ms < 20) Q.base = 16.7; if (++Q.good >= 2 && pr < Math.min(Q.hi, Q.top) - 0.02) { Q.good = 0; return Math.min(Q.hi, Q.top, pr + 0.15); } } else Q.good = 0; return null; }
const PRFIX = +(location.hash.match(/[#,]pr=([\d.]+)/) || [0, 0])[1]; if (PRFIX) renderer.setPixelRatio(PRFIX); /* test hook: hold the sharpness still for pictures */
function sharpTick(dt) { const Q = SHARP; if (PRFIX) return; if (S.home || document.hidden) { Q.t = Q.n = 0; Q.skip = 1; return; } Q.t += dt; Q.n++; if (Q.t < 2.5) return; const ms = Q.t / Q.n * 1000; Q.t = Q.n = 0; if (Q.skip) { Q.skip = 0; return; }
  const r = sharpStep(ms, renderer.getPixelRatio(), !!(FX.on && FX.ok)); if (r === 'fxoff') FX.on = false; else if (r === 'fxon') { FX.on = true; Q.fx = false; renderer.setPixelRatio(Math.min(Q.hi, 1.75)); resize(); } else if (r) { renderer.setPixelRatio(r); resize(); LS('mtSharp', r.toFixed(2)); } window.__pr = renderer.getPixelRatio(); }
function frame(now) {
  requestAnimationFrame(frame);
  if (window.__paused) { last = now; return; }
  if (window.__cap) { now = last = (window.__capT = (window.__capT || now) + window.__cap * 1000); last -= window.__cap * 1000; } /* test hook: fixed time step, one frame per release, for filming */
  const dtR = Math.min(0.05, (now - last) / 1000); last = now; dtS += (dtR - dtS) * (Math.abs(dtR - dtS) > 0.03 ? 1 : 0.22); let dt = dtS; if (S.fin && S.finT < 0.5) dt *= 0.35; dt *= FEEL.slow(dtS);
  sharpTick(dtR);
  if (S.state === 'run') { const n = 2; for (let i = 0; i < n; i++) step(dt / n); }
  else if (S.state === 'crash' || S.state === 'crashed') { if (S.state === 'crash') crashStep(S.crashT < 1.3 ? dt * 0.45 : dt); }
  else if (S.state === 'intro') introStep(dt);
  else if (S.fin) { finStep(dt); }
  updateSparks(dt); updateSplinters(dt); updateCamera(dt); musicTick(S.state === 'run' ? S.v : 4);
  if (S.state === 'run' && (S.pushing || S.recover > 0.2 || S.v < 6)) { footT -= dt; if (footT <= 0) { footstep(); footT = clamp(0.5 - S.v * 0.02, 0.22, 0.5); } } updateCabins(now / 1000); for (const m of TSEG) m.visible = Math.abs(m.userData.s - S.s) < (m.userData.r || 170); GT.value = window.__gTo != null ? window.__gTo : now / 1000; AIR.tick(GT.value); FEEL.tick(dt); LEAF.tick(); if (window.__decTick) window.__decTick(); FLOCK.tick(dt, now / 1000);
  farCull(); updateMovers(dt); updateCsh(); updatePick(dt); updateCrit(dt); updateFlyers(dt); if (window.__mkTick) window.__mkTick(dt); if (window.__fwTick) window.__fwTick(dt); if (window.__pfxTick) window.__pfxTick(dt); if (window.__crowdTick) window.__crowdTick(dt); window.__uiTick();
  audioUpdate(S.state === 'run' || S.state === 'crash' ? S.v : 0, S.scrape, S.brake);
  RACE.tick(dt); { const tt = fmt(S.time), kk = Math.round(S.v * 3.6); if (hud.time.__t !== tt) { hud.time.__t = tt; hud.time.textContent = tt; } if (hud.kmh.__t !== kk) { hud.kmh.__t = kk; hud.kmh.textContent = kk; } }
  { const [lo, hi] = limits(S.s); const gl = clamp(1 - (hi - S.x) / 0.3, 0, 1), gr = clamp(1 - (S.x - lo) / 0.3, 0, 1);
    hud.eL.style.opacity = S.state === 'run' ? gl : 0; hud.eR.style.opacity = S.state === 'run' ? gr : 0;
    hud.en.style.width = (S.energy * 100) + '%'; }
  hud.hp.style.width = S.hp + '%'; { const l = S.hp > 55 ? 'hi' : S.hp > 25 ? 'mid' : 'lo'; if (hud.hp.dataset.l !== l) { hud.hp.dataset.l = l; document.body.dataset.hp = l; } }
  hud.bar.style.width = clamp((S.s - CA) / (CB - CA) * 100, 0, 100) + '%';
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) hud.toast.style.opacity = 0; }
  { const hm = !!S.home, hh = hm || S.state === 'intro' || S.fin; if (document.body.classList.contains('home') !== hh) { document.body.classList.toggle('home', hh); gs.style.display = hh ? 'none' : ''; } }
  if (S.fin) confettiStep(dt); if (window.__coinFx) window.__coinFx(dt); if (window.__starFx) window.__starFx(dt);
  if (window.__todStep) window.__todStep(dt); if (window.__setStep) window.__setStep();
  if (window.__flyT) window.__flyT(dtR);
  if (window.__souv) window.__souv();
  drawFrame(); if (window.__cap) window.__paused = true;
  fpsAcc += dt; fpsN++; if (fpsAcc > 1) { window.__fps = Math.round(fpsN / fpsAcc); fpsAcc = 0; fpsN = 0; }
}
requestAnimationFrame(frame);
window.__g = { S, start, at, scene, zones, WT, coinList, CRS, movers, renderer }; window.__CAM = camera; window.__PS = propSrc; window.__dbg = { S, damage, G, lv: () => [CI, CA, CB], at, limits, inp };

// ================= v31: 100 levels, route map, goals, results card =================
{
  const $ = (i) => document.getElementById(i);
  const st = document.createElement('style'); st.textContent = `
  body.home #prog,body.home #enw,body.home #hpw,body.home #hud{opacity:0!important;pointer-events:none}
  #pCrs{background:#0d1524!important}
  #lvMap{flex:1;position:relative;overflow:hidden;min-height:0}
  #lvMapIn{position:absolute;left:0;top:0;width:100%;transition:transform 1s cubic-bezier(.22,1,.36,1);will-change:transform}
  #lvMapIn{height:100%}#lvMapIn img.mp{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 30%;transition:opacity .18s}
  #lvMap:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#0d1524 0,rgba(13,21,36,0) 16%,rgba(13,21,36,0) 80%,#0d1524 100%)}
  .lvPin{position:absolute;transform:translate(-50%,-50%);border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:3px;transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
  .lvPin b{width:38px;height:38px;border-radius:50%;background:#f6e7c4;color:#1a1408;font:800 17px Nunito,system-ui;display:flex;align-items:center;justify-content:center;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,.5)}
  .lvPin span{font:800 11px Nunito,system-ui;color:#fff;background:rgba(13,21,36,.82);padding:3px 8px;border-radius:9px;white-space:nowrap}
  .lvPin.on{transform:translate(-50%,-50%) scale(1.22);z-index:2}.lvPin.on b{background:#ffb93a;animation:lvPulse 1.6s ease-in-out infinite}
  .lvPin.lock b{background:#56607a;color:#c9d0e2;border-color:#8a93ab}
  @keyframes lvPulse{0%,100%{box-shadow:0 4px 12px rgba(0,0,0,.5),0 0 0 0 rgba(255,185,58,.7)}50%{box-shadow:0 4px 12px rgba(0,0,0,.5),0 0 0 12px rgba(255,185,58,0)}}
  #lvSheet{background:linear-gradient(180deg,rgba(20,30,50,.96),#0d1524);border-top:1px solid rgba(255,255,255,.16);border-radius:26px 26px 0 0;padding:12px 0 calc(22px + env(safe-area-inset-bottom));box-shadow:0 -12px 40px rgba(0,0,0,.45);margin-top:-22px;position:relative;z-index:2}
  #lvD{display:flex;gap:8px;overflow-x:auto;padding:2px 16px 10px;scrollbar-width:none}#lvD::-webkit-scrollbar{display:none}
  #lvD button{flex:none;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:#d5dbea;font:700 13px Nunito,system-ui;padding:8px 12px;border-radius:14px;transition:background .2s,transform .2s}
  #lvD button.on{background:#f6e7c4;color:#1a1408;transform:scale(1.04)}#lvD button.lock{opacity:.5}#lvD small{font:800 11px Nunito,system-ui;opacity:.75;margin-left:6px}
  #lvG{display:grid;grid-template-columns:repeat(6,1fr);gap:8px 6px;padding:4px 16px 10px;justify-items:center}
  .lvB{width:48px;border:0;background:none;padding:0;color:#fff;display:flex;flex-direction:column;align-items:center;gap:3px;transition:transform .16s cubic-bezier(.3,1.5,.5,1)}
  .lvB:active{transform:scale(.9)}
  .lvB b{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 17px Playfair,Georgia,serif;font-feature-settings:"lnum";color:#fff2d6;text-shadow:0 1px 1px rgba(60,16,4,.8);background:radial-gradient(circle at 36% 26%,#ee8a58,#c9512a 46%,#96351a 82%);box-shadow:0 0 0 1px #7a2a12,0 0 0 3px #e9bd62,0 0 0 4px #7d5418,inset 0 -5px 8px rgba(60,12,0,.45),inset 0 2px 3px rgba(255,235,210,.5),0 5px 8px 2px rgba(0,0,0,.45)}
  .lvB i{font:normal 9px Nunito,system-ui;letter-spacing:1px;height:13px;margin-top:3px;white-space:nowrap}
  .lvB.done b{background:radial-gradient(circle at 36% 26%,#5fb08a,#25704f 48%,#154632 84%);box-shadow:0 0 0 1px #0f3626,0 0 0 3px #e9bd62,0 0 0 4px #7d5418,inset 0 -5px 8px rgba(0,24,14,.5),inset 0 2px 3px rgba(230,255,240,.45),0 5px 8px 2px rgba(0,0,0,.45);text-shadow:0 1px 1px rgba(0,30,18,.8)}
  .lvB.festa:not(.lock) b{background:radial-gradient(circle at 36% 26%,#5a6bb8,#28336f 48%,#151b45 84%);color:#ffdf8c;font-size:20px}
  .lvB.sel b{box-shadow:0 0 0 1px #7a2a12,0 0 0 3px #ffe39a,0 0 0 5px #a87324,0 0 18px 7px rgba(255,196,84,.55),inset 0 -5px 8px rgba(60,12,0,.4),inset 0 2px 3px rgba(255,235,210,.6);transform:scale(1.06)}
  .lvB.lock b{background:radial-gradient(circle at 36% 26%,#2a3654,#192138 60%,#121829);box-shadow:0 0 0 1px #0c1120,0 0 0 2.5px #55503f,0 0 0 3.5px #1b1a1c,inset 0 -4px 7px rgba(0,0,0,.4),inset 0 1px 2px rgba(255,255,255,.12),0 3px 5px rgba(0,0,0,.35)}
  #lvC{margin:2px 16px 0;padding:12px 14px;border-radius:18px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);display:flex;gap:12px;align-items:center}
  #lvC .tx{flex:1;min-width:0}#lvC h3{margin:0;font:700 19px Playfair,Georgia,serif;color:#f6e7c4}#lvC p{margin:2px 0 6px;font:600 12px Nunito,system-ui;color:#9fb0d0}
  #lvC li{list-style:none;font:600 12.5px Nunito,system-ui;color:#d5dbea;margin:2px 0}#lvC li u{text-decoration:none;color:#56607a;margin-right:6px}#lvC li.ok u{color:#ffc94d}#lvC ul{margin:0;padding:0}
  #lvPlay{flex:none;border:0;border-radius:16px;padding:16px 20px;font:800 17px Nunito,system-ui;color:#1a1408;background:linear-gradient(#ffd35a,#ffab1f);box-shadow:0 5px 0 #b46a00,0 10px 22px rgba(0,0,0,.4);transition:transform .12s}
  #lvPlay:active{transform:translateY(4px);box-shadow:0 1px 0 #b46a00}#lvPlay.lock{background:#3a4460;color:#9aa5c0;box-shadow:none}
  #resP{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .4s}
  #resP.on{opacity:1;pointer-events:auto}
  #resC{width:min(88vw,360px);background:linear-gradient(180deg,#1d2c4a,#0f1830);border:1px solid rgba(255,255,255,.18);border-radius:26px;padding:22px 20px 20px;text-align:center;color:#fff;box-shadow:0 24px 60px rgba(0,0,0,.6);transform:translateY(40px) scale(.92);transition:transform .55s cubic-bezier(.2,1.4,.4,1)}
  #resP.on #resC{transform:none}
  #resC small{font:700 12px Nunito,system-ui;letter-spacing:.14em;text-transform:uppercase;color:#9fb0d0}
  #resC h2{margin:4px 0 6px;font:700 26px Playfair,Georgia,serif;color:#f6e7c4}
  #resS{display:flex;justify-content:center;gap:10px;margin:8px 0 12px}
  #resS i{font:normal 54px/1 Nunito,system-ui;color:#33405f;transform:scale(.3) rotate(-40deg);opacity:0;transition:transform .5s cubic-bezier(.2,1.8,.4,1),opacity .2s,color .2s}
  #resS i:nth-child(2){font-size:66px;margin-top:-8px}
  #resS i.sh{transform:none;opacity:1}#resS i.won{color:#ffc94d;text-shadow:0 0 22px rgba(255,201,77,.65)}
  #resG{margin:0 0 12px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.06);text-align:left}
  #resG div{font:600 13.5px Nunito,system-ui;color:#8fa0c2;margin:4px 0;display:flex;gap:8px}#resG div.ok{color:#fff}#resG div u{text-decoration:none;color:#56607a}#resG div.ok u{color:#ffc94d}
  #resN{display:flex;justify-content:space-around;margin:0 0 14px}#resN div{font:600 11px Nunito,system-ui;color:#9fb0d0;text-transform:uppercase;letter-spacing:.08em}#resN b{display:block;font:800 20px Nunito,system-ui;color:#fff;letter-spacing:0;text-transform:none}
  #resX{font:700 13px Nunito,system-ui;color:#7fd6a0;min-height:16px;margin-bottom:10px}
  #resB{display:flex;gap:8px}#resB button{flex:1;border:0;border-radius:14px;padding:14px 6px;font:800 15px Nunito,system-ui;color:#fff;background:rgba(255,255,255,.12)}
  #resB button.pri{flex:1.7;color:#1a1408;background:linear-gradient(#ffd35a,#ffab1f);box-shadow:0 4px 0 #b46a00}#resB button:active{transform:translateY(3px)}
  `; document.head.appendChild(st);
  const D = window.__DIST;
  const KN = { S: 'Sprint', M: 'Street run', C: 'Coin dash', L: 'Long descent', F: 'Night festa', T: 'Time trial' };
  const pop = (m) => { let n = 0; while (m) { n += m & 1; m >>= 1; } return n; };
  const goals = (i) => { const c = CRS[i], m = c[4]; if (m.g) return m.g; const len = c[2] - c[1], avail = coinList.filter((q) => q.s > c[1] + 14 && q.s < c[2] && !q.h).length, rm = rampList.filter((r) => r.s > c[1] + 30 && r.s < c[2] - 20).length;
    const T = Math.round(len / (14 + 3.2 * c[3]) + 3), gT = ['Finish in ' + fmt(T).replace(/\.\d$/, ''), () => S.time <= T, 't', T], gW = ['No wipeouts', () => S.wipes === 0, 'w'], hN = m.d < 2 ? 2 : 1, gH = ['No more than ' + hN + ' hard hit' + (hN > 1 ? 's' : ''), () => S.hits <= hN, 'h', hN];
    const nC = Math.max(5, Math.round(avail * (m.k === 'C' ? 0.72 : 0.52))), gC = ['Collect ' + nC + ' coins', () => G.coins >= nC, 'c', nC], gJ = ['Land a clean jump', () => (S.cleanJ || 0) >= 1, 'j'];
    let a, b; if (m.k === 'S') { a = gT; b = rm && i % 2 ? gJ : gW; } else if (m.k === 'M') { a = avail > 12 ? gC : gT; b = gH; } else if (m.k === 'C') { a = avail > 12 ? gC : gH; b = gT; } else if (m.k === 'L') { a = gW; b = gT; } else if (m.k === 'T') { a = gT; b = gH; } else { a = avail > 12 ? gC : gT; b = gW; }
    return (m.g = [['Reach the finish', () => true], a, b]); };
  window.__goals = () => [goals(CI), 'Level ' + (CI + 1) + ' · ' + KN[CRS[CI][4].k] + (WETU.gWet.value ? ' after the rain' : '')];
  window.__lvStars = () => { const g = goals(CI); let mask = 0; g.forEach((q, k) => { if (q[1]()) mask |= 1 << k; }); const old = LS('mtG' + CI), nm = mask | old; LS('mtG' + CI, nm); const bonus = (pop(nm) - pop(old)) * 10 + (CRS[CI][4].k === 'F' ? G.coins : 0); if (bonus) LS('mtCoins', LS('mtCoins') + bonus); return { mask, n: pop(mask), best: pop(nm), bonus }; };
  // ---- map screen ----
  const pc = $('pCrs'); pc.querySelector('h2').textContent = 'Route map';
  const mp = document.createElement('div'); mp.id = 'lvMap'; mp.innerHTML = '<div id="lvMapIn"><img class="mp" src="textures/dmap' + DI + '.jpg">' + [].map((p, d) => '<button class="lvPin tap" data-d="' + d + '" style="left:' + p[0] * 100 + '%;top:' + p[1] * 100 + '%"><b>' + (d + 1) + '</b><span>' + D[d] + '</span></button>').join('') + '</div>';
  const sh = document.createElement('div'); sh.id = 'lvSheet'; sh.className = 'zk'; sh.innerHTML = '<div id="lvD"></div><div id="lvG"></div><div id="lvC"><div class="tx"><h3></h3><p></p><ul></ul></div><button id="lvPlay" class="tap">PLAY</button></div>';
  pc.appendChild(mp); pc.appendChild(sh);
  let dSel = 0, lSel = 0;
  const dOf = (i) => CRS[i][4].d, first = (d) => CRS.findIndex((c) => c[4].d === d), starsOf = (i) => pop(LS('mtG' + i)) || LS('mtS' + i);
  function draw() { const u = UNL(), ur = LS('mtUnl');
    $('lvD').innerHTML = D.map((n, d) => { let s = 0, t = 0; CRS.forEach((c, i) => { if (c[4].d === d) { s += starsOf(i); t += 3; } }); return '<button class="tap' + (d === dSel ? ' on' : '') + (first(d) > u ? ' lock' : '') + '" data-d="' + d + '">' + n + '<small>★ ' + s + '/' + t + '</small></button>'; }).join('');
    $('lvG').innerHTML = CRS.map((c, i) => { if (c[4].d !== dSel) return ''; const s = starsOf(i), lock = i > u; return '<button class="lvB' + (lock ? ' lock' : s ? ' done' : '') + (c[4].k === 'F' ? ' festa' : '') + (i === lSel ? ' sel' : '') + (i > ur && !lock ? ' ez' : '') + '" data-i="' + i + '"><b>' + (lock ? '<img src="textures/ic_lock.webp" style="width:14px;opacity:.5">' : c[4].k === 'F' ? '☾' : i + 1) + '</b><i>' + (lock ? '' : SI(s)) + '</i></button>'; }).join('');
    mp.querySelectorAll('.lvPin').forEach((p) => { const d = +p.dataset.d; p.classList.toggle('on', d === dSel); p.classList.toggle('lock', first(d) > u); });
    const c = CRS[lSel], m = c[4], g = goals(lSel), mk = LS('mtG' + lSel), t = LS('mtT' + lSel), lock = lSel > u;
    $('lvC').querySelector('h3').textContent = 'Level ' + (lSel + 1) + ' · ' + KN[m.k]; $('lvC').querySelector('p').textContent = c[0] + ' · ' + (c[2] - c[1]) + ' m' + (window.__wetOf(lSel) ? ' · after the rain' : '') + (t ? ' · best ' + fmt(t) : '');
    $('lvC').querySelector('ul').innerHTML = g.map((q, k) => '<li class="' + ((mk >> k) & 1 ? 'ok' : '') + '"><u>★</u>' + q[0] + '</li>').join('');
    const pb = $('lvPlay'); pb.className = 'tap' + (lock ? ' lock' : ''); pb.textContent = lock ? 'Locked' : 'PLAY';
    { const im = $('lvMapIn').querySelector('img'), sr = 'textures/dmap' + dSel + '.jpg'; if (im.getAttribute('src') !== sr) { im.style.opacity = 0; setTimeout(() => { im.src = sr; im.onload = () => { im.style.opacity = 1; }; }, 180); } }
    if (lock) { const g = GATE(), el = $('lvC').querySelector('p'); if (g && lSel > g.last && LS('mtUnl') > g.last) el.textContent = 'Locked: ' + (g.need - g.s) + ' more ★ needed in ' + D[g.d] + ' (' + g.s + ' of ' + g.need + ')'; else if (g && lSel > g.last) el.textContent = 'Locked: finish every ' + D[g.d] + ' level and earn ' + g.need + ' ★ there (' + g.s + ' so far)'; else el.textContent = 'Locked: finish level ' + lSel + ' first'; }
    const on = $('lvD').querySelector('.on'); if (on && on.scrollIntoView) $('lvD').scrollLeft = Math.max(0, on.offsetLeft - 60); }
  if (!LS('mtGift')) { LS('mtGift', 1); if (LS('mtCoins') < 100) LS('mtCoins', LS('mtCoins') + 100); }
  window.__lvRender = () => { lSel = CI; dSel = dOf(CI); draw(); setTimeout(draw, 350); };
  const pickD = (d) => { dSel = d; const u = UNL(); let i = first(d); for (let k = i; k < CRS.length && CRS[k][4].d === d; k++) if (k <= u) i = k; lSel = i; blip(560, 0.1, 0.1, 'triangle'); draw(); };
  $('lvD').onclick = (e) => { const b = e.target.closest('button'); if (b) pickD(+b.dataset.d); };
  mp.onclick = (e) => { const b = e.target.closest('.lvPin'); if (b) pickD(+b.dataset.d); };
  $('lvG').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; lSel = +b.dataset.i; blip(lSel > UNL() ? 200 : 700, 0.1, 0.1, 'triangle'); draw(); };
  $('lvPlay').onclick = () => { if (lSel > UNL()) { blip(180, 0.2, 0.15, 'square'); return; } window.__play(lSel); };
  // ---- results card ----
  const rp = document.createElement('div'); rp.id = 'resP'; rp.innerHTML = '<div id="resC" class="zk"><small></small><h2></h2><div id="resS"><i>★</i><i>★</i><i>★</i></div><div id="resG"></div><div id="resN"></div><div id="resX"></div><div id="resB"><button data-a="home" class="tap">Home</button><button data-a="map" class="tap">Map</button><button data-a="again" class="tap">Again</button><button data-a="next" class="tap pri">Next level</button></div></div>';
  document.body.appendChild(rp); for (const ev of ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend']) rp.addEventListener(ev, (e) => e.stopPropagation());
  window.__lvResult = (r) => { S.resT = S.finT; if (r.n >= 3) confettiStart(); const c = CRS[CI], g = goals(CI); rp.querySelector('small').textContent = D[c[4].d] + ' · ' + KN[c[4].k]; rp.querySelector('h2').textContent = 'Level ' + (CI + 1) + ' complete';
    $('resG').innerHTML = g.map((q, k) => '<div class="' + ((r.mask >> k) & 1 ? 'ok' : '') + '"><u>★</u>' + q[0] + '</div>').join('');
    $('resN').innerHTML = '<div><b>' + fmt(S.time) + '</b>Time</div><div><b>+' + (G.coins + (r.bonus || 0)) + '</b>Coins</div><div><b>' + G.score + '</b>Score</div>'; $('resX').textContent = [r.bonus ? (CRS[CI][4].k === 'F' ? 'Festa: coins doubled' : 'Star bonus +' + r.bonus + ' coins') : '', r.extra || ''].filter(Boolean).join(' · ');
    const last = CI + 1 >= CRS.length; rp.querySelector('[data-a=next]').style.display = last ? 'none' : '';
    const ss = rp.querySelectorAll('#resS i'); ss.forEach((s) => { s.className = ''; s.style.transitionDelay = '0s'; }); rp.classList.add('on'); void rp.offsetWidth;
    ss.forEach((s, k) => { s.style.transitionDelay = (0.4 + k * 0.32) + 's'; s.classList.add('sh'); if (k < r.n) { s.classList.add('won'); setTimeout(() => { if (!rp.classList.contains('on')) return; blip([784, 988, 1319][k], 0.3, 0.2, 'triangle'); if (navigator.vibrate) navigator.vibrate(18); }, 400 + k * 320); } }); };
  $('resB').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a; rp.classList.remove('on'); S.resT = 0; blip(660, 0.12, 0.12, 'triangle');
    if (a === 'next') { if (CI + 1 > UNL()) leaveTo('crs'); else window.__play(CI + 1); } else if (a === 'again') curtain(start); else leaveTo(a === 'home' ? 'home' : 'crs'); };
}

// ================= v31: time of day (day / golden / night festa) + fireworks =================
{
  const hemi = scene.children.find((o) => o.isHemisphereLight), TODS = {
    day: { sky: [1, 1, 1], fog: HAZE, fn: 60, ff: 1100, hc: 0xeef0ee, hi: 0.8, sc: 0xffe8c8, si: 1.32, ex: 1.05, b: [1, 1, 1], e: 1 },
    gold: { sky: [1.0, 0.74, 0.6], fog: 0xe2b596, fn: 80, ff: 1100, hc: 0xc2cde8, gc: 0xb08458, hi: 0.8, sc: 0xffbc80, si: 2.45, /* v60: shade is lit by the cool sky and sunlight is warmer and stronger, so sunlit walls glow against blue-grey shadow (before, shade was lit warm cream and everything sat at one flat brightness) */ ex: 1.04, b: [1.0, 0.9, 0.78], e: 1, low: 1 },
    night: { sky: [0.1, 0.13, 0.27], fog: 0x0c1430, fn: 35, ff: 520, hc: 0x8fa8ff, hi: 0.52, sc: 0xa9bcff, si: 0.62, ex: 1.0, b: [0.52, 0.56, 0.76], e: 0.5 } };
  let cur = 'day';
  const NL = Math.floor(LEN / 22) * 2, lp = new Float32Array(NL * 3), q = {};
  for (let i = 0; i < NL; i++) { const s = 10 + Math.floor(i / 2) * 22, sd = i % 2 ? 1 : -1; at(s, q); lp[i * 3] = q.x + q.tz * sd * (W + 0.5); lp[i * 3 + 1] = q.y + 3.3; lp[i * 3 + 2] = q.z - q.tx * sd * (W + 0.5); }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3));
  const lamps = new THREE.Points(lg, new THREE.PointsMaterial({ color: 0xffb860, size: 2.6, map: GLOW, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); lamps.frustumCulled = false; lamps.visible = false; scene.add(lamps);
  { /* v60: old Funchal street lanterns in cast iron: stepped foot, collared post, four-sided glass lantern under a pitched cap (were a plain stick with a ball on it, and a second kind that was just a fat white tube) */
    const join = (gs) => { const P = [], Nn = [], I = []; for (const g of gs) { const b = P.length / 3, a = g.attributes; for (let i = 0; i < a.position.count; i++) { P.push(a.position.getX(i), a.position.getY(i), a.position.getZ(i)); Nn.push(a.normal.getX(i), a.normal.getY(i), a.normal.getZ(i)); } const n = g.index ? g.index.count : a.position.count; for (let i = 0; i < n; i++) I.push(b + (g.index ? g.index.getX(i) : i)); } const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); o.setIndex(I); return o; }, cy = (a, b, h, y, n) => { const g = new THREE.CylinderGeometry(a, b, h, n || 8); if (n === 4) g.rotateY(Math.PI / 4); return g.translate(0, y, 0); }, bar = (x, z) => { const g = new THREE.BoxGeometry(0.014, 0.37, 0.014), m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(z * 0.9, 0, -x * 0.9)); g.applyMatrix4(m); return g.translate(x, 3.27, z); };
    const pg = join([cy(0.1, 0.13, 0.16, 0.08), cy(0.07, 0.09, 0.34, 0.33), cy(0.085, 0.085, 0.04, 0.52), cy(0.034, 0.05, 2.35, 1.7), cy(0.06, 0.06, 0.035, 1.25), cy(0.055, 0.055, 0.035, 2.7), cy(0.1, 0.03, 0.18, 2.96), cy(0.125, 0.125, 0.025, 3.07, 4), cy(0.185, 0.185, 0.025, 3.46, 4), cy(0.05, 0.2, 0.15, 3.55, 4), cy(0.045, 0.045, 0.06, 3.65), cy(0.004, 0.02, 0.1, 3.72, 6), bar(0.103, 0.103), bar(-0.103, 0.103), bar(0.103, -0.103), bar(-0.103, -0.103)]), hg = cy(0.158, 0.105, 0.37, 3.27, 4);
    const pmh = new THREE.InstancedMesh(pg, new THREE.MeshLambertMaterial({ color: 0x1d2a26 }), NL), hmh = new THREE.InstancedMesh(hg, new THREE.MeshLambertMaterial({ color: 0xf4e2ba, emissive: 0x8a6428 }), NL), dd = new THREE.Object3D(); for (let i = 0; i < NL; i++) { dd.position.set(lp[i * 3], lp[i * 3 + 1] - 3.3, lp[i * 3 + 2]); at(10 + Math.floor(i / 2) * 22, q); dd.rotation.y = Math.atan2(q.tx, q.tz); dd.updateMatrix(); pmh.setMatrixAt(i, dd.matrix); hmh.setMatrixAt(i, dd.matrix); } pmh.frustumCulled = hmh.frustumCulled = false; pmh.castShadow = pmh.receiveShadow = true; scene.add(pmh, hmh); }
  const lant = new THREE.PointLight(0xffc98a, 0, 30, 1.6); scene.add(lant); window.__lant = lant;
  const BC = [[1, .3, .3], [1, .8, .25], [.3, 1, .5], [.35, .6, 1], [1, .45, .85], [1, 1, 1]], bp = [], bc = [];
  for (let s = 6; s < LEN + 30; s += 11) { at(s, q); for (let k = 0; k <= 8; k++) { const u = k / 8 * 2 - 1, lat = u * (W + 0.3), h = 5.5 - (1 - u * u) * 0.8; bp.push(q.x + q.tz * lat, q.y + h, q.z - q.tx * lat); const c = BC[(k + Math.floor(s / 11)) % 6]; bc.push(c[0], c[1], c[2]); } }
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); bg.setAttribute('color', new THREE.Float32BufferAttribute(bc, 3));
  const bulbs = new THREE.Points(bg, new THREE.PointsMaterial({ size: 0.55, map: GLOW, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); bulbs.frustumCulled = false; bulbs.visible = false; scene.add(bulbs);
  // fireworks
  const FN = 900, fP = new Float32Array(FN * 3).fill(-9999), fV = new Float32Array(FN * 3), fC = new Float32Array(FN * 3), fB = new Float32Array(FN * 3), fL = new Float32Array(FN), fg = new THREE.BufferGeometry();
  fg.setAttribute('position', new THREE.BufferAttribute(fP, 3)); fg.setAttribute('color', new THREE.BufferAttribute(fC, 3));
  const fw = new THREE.Points(fg, new THREE.PointsMaterial({ size: 1.5, map: GLOW, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); fw.frustumCulled = false; fw.visible = false; scene.add(fw);
  let fi = 0, fT = 0;
  function burst(x, y, z, pw) { if (window.__fwPhoto) window.__fwPhoto(x, y, z, pw); const c = BC[Math.floor(Math.random() * 6)], n = 70; for (let k = 0; k < n; k++) { const i = fi++ % FN, a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), sp = pw * (0.75 + Math.random() * 0.35);
      fP[i * 3] = x; fP[i * 3 + 1] = y; fP[i * 3 + 2] = z; fV[i * 3] = Math.sin(b) * Math.cos(a) * sp; fV[i * 3 + 1] = Math.cos(b) * sp; fV[i * 3 + 2] = Math.sin(b) * Math.sin(a) * sp; fB[i * 3] = c[0]; fB[i * 3 + 1] = c[1]; fB[i * 3 + 2] = c[2]; fL[i] = 1.5 + Math.random() * 0.5; }
    fw.visible = true; if (S.fin) { blip(90 + Math.random() * 40, 0.35, 0.16, 'sine'); noiseBurst(900, 0.5, 0.12, 0.4); } }
  function apply(k) { cur = k; window.__todCur = k; const T = TODS[k]; if (window.__skyPhoto) window.__skyPhoto(k); skyDome.material.color.setRGB(T.sky[0], T.sky[1], T.sky[2]); if (window.__gSun) window.__gSun.value = k === 'gold' ? 1 : k === 'night' ? 0.25 : 0.55; scene.fog.color.setHex(T.fog); scene.fog.near = T.fn; scene.fog.far = T.ff; if (hemi) { hemi.color.setHex(T.hc); hemi.intensity = T.hi; } sun.color.setHex(T.sc); sun.intensity = T.si; if (hemi) hemi.groundColor.setHex(T.gc || 0xb9a88c); SUN_DIR.copy(T.low ? SUN_LOW : k === 'night' ? MOON_L : SUN_DAY); NIGHT.visible = k === 'night'; sunGlare.visible = !!T.low; sun.shadow.normalBias = T.low || k === 'night' ? 0.05 : 0; if (window.__pDome) window.__pDome.rotation.y = T.low ? (Math.atan2(SUN_LOW.z, -SUN_LOW.x) - 0.37 * 6.2832) : 0; document.body.classList.toggle('tg', !!T.low); renderer.toneMappingExposure = window.__ex = T.ex;
    const skip = new Set([window.__pDome ? window.__pDome.material : skyDome.material, skyDome.material, lamps.material, bulbs.material, fw.material, coinMesh.material, sparkPts.material, confM.material, slPts.material]);
    scene.traverse((o) => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) { if (skip.has(m) || m.blending === THREE.AdditiveBlending) continue;
      if (m.isMeshBasicMaterial || m.isSpriteMaterial) { if (!m.userData.c0) m.userData.c0 = m.color.clone(); m.color.setRGB(m.userData.c0.r * T.b[0], m.userData.c0.g * T.b[1], m.userData.c0.b * T.b[2]); }
      else if (m.emissive && (m.emissiveMap || m.emissive.r + m.emissive.g + m.emissive.b > 0.05 || m.userData.e0)) { if (!m.userData.e0) m.userData.e0 = m.emissive.clone(); m.emissive.setRGB(m.userData.e0.r * T.e * T.b[0], m.userData.e0.g * T.e * T.b[1], m.userData.e0.b * T.e * T.b[2]); } } });
    if (window.__hfNight) window.__hfNight(k === 'night'); if (window.__winGlow) window.__winGlow.userData.set(k); lamps.visible = k === 'night' || k === 'gold'; lamps.material.opacity = k === 'night' ? 0.9 : 0.42; /* v60: the street lamps are already lit at golden hour, a soft warm glow in the cool shade */ bulbs.visible = k === 'night'; if (window.__arches) window.__arches.visible = k === 'night'; if (k !== 'night') fw.visible = false; }
  window.__tod = (k) => apply(k || cur); /* about one level in four is run just after a shower: every third one of ten, the time trials, and every other festa */ window.__wetOf = (i) => /[#,]wet=1/.test(location.hash) ? 1 : /[#,]wet=0/.test(location.hash) || i === CRS.length - 1 ? 0 : i % 10 === 2 || i % 10 === 6 || i % 20 === 19 ? 1 : 0; window.__todOf = (i) => { const m = CRS[i][4]; return /tod=night/.test(location.hash) ? 'night' : m.k === 'F' ? 'night' : 'gold'; };
  window.__todStep = (dt) => { if (cur !== 'night' || S.home) { if (fw.visible) fw.visible = false; return; } fT -= dt;
    if (fT <= 0) { const p = at(S.s + (S.fin ? 14 + Math.random() * 22 : 70 + Math.random() * 90), q), lat = (Math.random() - 0.5) * (S.fin ? 16 : 70); burst(p.x + p.tz * lat, p.y + (S.fin ? 9 + Math.random() * 8 : 24 + Math.random() * 18), p.z - p.tx * lat, S.fin ? 7 : 13); fT = S.fin ? 0.32 + Math.random() * 0.3 : 1.6 + Math.random() * 1.8; }
    for (let i = 0; i < FN; i++) { if (fL[i] <= 0) continue; fL[i] -= dt; const j = i * 3, dr = Math.pow(0.25, dt); fV[j] *= dr; fV[j + 1] = fV[j + 1] * dr - 2.2 * dt; fV[j + 2] *= dr; fP[j] += fV[j] * dt; fP[j + 1] += fV[j + 1] * dt; fP[j + 2] += fV[j + 2] * dt; const f = clamp(fL[i] / 0.9, 0, 1); fC[j] = fB[j] * f; fC[j + 1] = fB[j + 1] * f; fC[j + 2] = fB[j + 2] * f; if (fL[i] <= 0) fP[j + 1] = -9999; }
    fg.attributes.position.needsUpdate = true; fg.attributes.color.needsUpdate = true; fw.material.size = S.fin ? 0.8 : 2.2; };
}

// ================= v32: Settings =================
{
  const $ = (i) => document.getElementById(i);
  const st = document.createElement('style'); st.textContent = `
  #setBtn{position:fixed;left:calc(14px + env(safe-area-inset-left));top:calc(12px + env(safe-area-inset-top));width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(13,21,36,.6);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);padding:9px;z-index:8;transition:transform .3s cubic-bezier(.3,1.5,.5,1),opacity .3s}
  #setBtn img{width:100%;height:100%;object-fit:contain;display:block}#setBtn:active{transform:rotate(60deg) scale(.92)}
  #hm:not([data-sec=home]) #setBtn{opacity:0;pointer-events:none}
  #setP{position:fixed;inset:0;z-index:40;display:flex;align-items:flex-end;justify-content:center;background:rgba(8,13,24,.55);opacity:0;pointer-events:none;transition:opacity .3s}
  #setP.on{opacity:1;pointer-events:auto}
  #setC{width:min(100vw,460px);max-height:88vh;overflow:auto;background:linear-gradient(180deg,#1d2c4a,#0f1830);border:1px solid rgba(255,255,255,.18);border-bottom:0;border-radius:26px 26px 0 0;padding:18px 18px calc(24px + env(safe-area-inset-bottom));color:#fff;transform:translateY(100%);transition:transform .5s cubic-bezier(.22,1,.36,1);box-shadow:0 -20px 50px rgba(0,0,0,.5)}
  #setP.on #setC{transform:none}
  #setC h2{margin:0 0 12px;font:700 24px Playfair,Georgia,serif;color:#f6e7c4;display:flex;justify-content:space-between;align-items:center}
  #setC h2 button{border:0;background:rgba(255,255,255,.12);color:#fff;width:36px;height:36px;border-radius:50%;font:400 20px Nunito,system-ui}
  .setR{margin:0 0 12px}.setR label{display:block;font:700 12px Nunito,system-ui;letter-spacing:.1em;text-transform:uppercase;color:#9fb0d0;margin:0 0 6px 2px}
  .setR p{margin:6px 2px 0;font:500 12px Nunito,system-ui;color:#8fa0c2}
  .seg{display:flex;gap:4px;padding:4px;border-radius:14px;background:rgba(255,255,255,.08)}
  .seg button{flex:1;border:0;border-radius:11px;padding:11px 4px;background:transparent;color:#fff;font:700 14px Nunito,system-ui;opacity:.7;transition:background .2s,opacity .2s,transform .15s}
  .seg button.on{background:#f6e7c4;color:#1a1408;opacity:1;box-shadow:0 2px 8px rgba(0,0,0,.35)}.seg button:active{transform:scale(.95)}
  #setReset{width:100%;border:1px solid rgba(255,120,110,.5);background:transparent;color:#ff9b90;font:700 14px Nunito,system-ui;padding:12px;border-radius:14px;margin-top:4px}
  `; document.head.appendChild(st);
  const DEF = [['mtSC', 'Camera distance', [['Near', 1], ['Normal', 0], ['Far', 2]], ''], ['mtSJ', 'Steering', [['Touch anywhere', 0], ['Fixed joystick', 1]], 'Drag left or right to steer, up to push, down to brake.'], ['mtSD', 'Play style', [['Standard', 0], ['Relaxed', 1]], 'Relaxed takes 40% less damage from knocks.'], ['mtSM', 'Music', [['On', 0], ['Off', 1]], ''], ['mtSF', 'Sound effects', [['On', 0], ['Off', 1]], ''], ['mtFx', 'Glow', [['On', 0], ['Off', 1]], 'Soft film-style glow round the sun, lamps and sea. Turn it off if the game ever feels less smooth.'], ['mtCheat', 'Cheat sheet', [['Off', 0], ['On', 1]], 'For testing. Opens every level, rider, outfit and toboggan, each stamped EASY UNLOCK so nobody can pretend they earned it. Upgrades still cost coins.']];
  const b = document.createElement('button'); b.id = 'setBtn'; b.className = 'tap'; b.innerHTML = '<img src="textures/ic_cog.webp" alt="Settings">'; document.getElementById('hm').appendChild(b);
  const sp = document.createElement('div'); sp.id = 'setP'; sp.innerHTML = '<div id="setC" class="zk"><h2>Settings<button class="tap">×</button></h2><div id="setRows"></div><button id="setReset" class="tap">Reset all progress</button></div>'; document.body.appendChild(sp);
  for (const ev of ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend']) sp.addEventListener(ev, (e) => e.stopPropagation());
  function apply() { CAMK = [1, 0.8, 1.28][LS('mtSC')] || 1; window.__fixJ = !!LS('mtSJ'); window.__dmK = LS('mtSD') ? 0.6 : 1; window.__sfxOff = !!LS('mtSF'); FX.on = !LS('mtFx'); const mo = !LS('mtSM'); if (MUS.on !== mo) $('mute').click(); }
  function draw() { $('setRows').innerHTML = DEF.map(([k, lab, opts, note]) => '<div class="setR"><label>' + lab + '</label><div class="seg">' + opts.map(([n, v]) => '<button class="tap' + (LS(k) === v ? ' on' : '') + '" data-k="' + k + '" data-v="' + v + '">' + n + '</button>').join('') + '</div>' + (note ? '<p>' + note + '</p>' : '') + '</div>').join(''); }
  b.onclick = (e) => { e.stopPropagation(); audioInit(); draw(); sp.classList.add('on'); blip(620, 0.1, 0.1, 'triangle'); };
  sp.querySelector('h2 button').onclick = () => sp.classList.remove('on'); sp.onclick = (e) => { if (e.target === sp) sp.classList.remove('on'); };
  $('setRows').onclick = (e) => { const t = e.target.closest('button'); if (!t) return; LS(t.dataset.k, +t.dataset.v); apply(); draw(); blip(760, 0.08, 0.1, 'triangle'); };
  let rs = 0; $('setReset').onclick = () => { if (!rs) { rs = 1; $('setReset').textContent = 'Tap again to erase stars, coins and unlocks'; setTimeout(() => { rs = 0; $('setReset').textContent = 'Reset all progress'; }, 4000); return; } try { Object.keys(localStorage).filter((k) => /^mt/.test(k)).forEach((k) => localStorage.removeItem(k)); } catch (_) {} location.reload(); };
  apply();
  let shown = false; window.__setStep = () => { const want = !!window.__fixJ && S.state === 'run' && !S.home; if (want !== shown && !inp.act) { shown = want; if (want) { stick.style.left = '50%'; stick.style.top = (innerHeight - 150) + 'px'; knob.style.transform = ''; } stick.style.display = want ? 'block' : 'none'; stick.style.opacity = want ? 0.75 : 1; } };
}


// ================= v32: pause, cheat marks =================
{
  const st = document.createElement('style'); st.textContent = `
  #pbtn{position:fixed;top:calc(104px + env(safe-area-inset-top));left:calc(16px + env(safe-area-inset-left));z-index:7;width:44px;height:44px;border-radius:16px;border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.3);color:#fff;font:800 15px/1 Nunito,system-ui;letter-spacing:2px;padding:0 0 0 2px;-webkit-tap-highlight-color:transparent}
  body.home #pbtn{display:none}
  #pauseP{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(8,12,26,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font-family:Nunito,system-ui,sans-serif}
  #pauseP.on{display:flex}
  #pauseC{width:min(300px,78vw);padding:22px 20px 18px;border-radius:26px;background:linear-gradient(#1d2a4d,#121a33);border:1px solid rgba(255,255,255,.16);box-shadow:0 18px 50px rgba(0,0,0,.5);text-align:center;animation:pzIn .28s cubic-bezier(.2,1.4,.4,1)}
  @keyframes pzIn{from{transform:scale(.86);opacity:0}to{transform:none;opacity:1}}
  #pauseC h2{margin:0 0 4px;font:400 30px/1.1 Playfair,Georgia,serif;color:#f6e6bd}#pauseC p{margin:0 0 16px;color:#9fb0d8;font-size:13px}
  #pauseC button{display:block;width:100%;margin:9px 0 0;padding:13px;border:0;border-radius:16px;font:700 16px/1 inherit;color:#fff;background:#2a3760;transition:transform .12s}
  #pauseC button:active{transform:scale(.96)}#pauseC button.pri{color:#1a1408;background:linear-gradient(#ffd35a,#ffab1f);box-shadow:0 4px 0 #b46a00}
  .ez{position:relative}.ez::after{content:'EASY UNLOCK';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-16deg);font:800 7px/1 Nunito,system-ui;letter-spacing:.03em;color:#fff;background:#d6336c;padding:2px 4px;border-radius:3px;white-space:nowrap;pointer-events:none;box-shadow:0 1px 3px rgba(0,0,0,.4);z-index:3}
  `; document.head.appendChild(st);
  const pb = document.createElement('button'); pb.id = 'pbtn'; pb.textContent = '❙❙'; pb.setAttribute('aria-label', 'Pause'); document.body.appendChild(pb);
  const pp = document.createElement('div'); pp.id = 'pauseP'; pp.innerHTML = '<div id="pauseC"><h2>Paused</h2><p></p><button data-a="go" class="pri">Resume</button><button data-a="again">Restart level</button><button data-a="map">Route map</button><button data-a="home">Home</button></div>'; document.body.appendChild(pp);
  for (const ev of ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'pointermove', 'touchmove']) { pp.addEventListener(ev, (e) => e.stopPropagation()); pb.addEventListener(ev, (e) => e.stopPropagation()); }
  let wasPlaying = [];
  const setP = (on) => { if (!!window.__paused === on) return; window.__paused = on; pp.classList.toggle('on', on); if (on) { pp.querySelector('p').textContent = 'Level ' + (CI + 1) + ' · ' + window.__DIST[CRS[CI][4].d]; wasPlaying = [BGM, BGM2].filter((a) => !a.paused); wasPlaying.forEach((a) => a.pause()); if (AC && AC.suspend) AC.suspend(); S.steer = 0; S.pushing = false; S.brake = false; } else { if (AC && AC.resume) AC.resume(); wasPlaying.forEach((a) => { const p = a.play(); if (p && p.catch) p.catch(() => {}); }); } };
  pb.onclick = () => { if (S.state === 'run' || S.state === 'intro') setP(true); };
  pp.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a; if (a === 'again') curtain(() => { setP(false); start(); }); else if (a === 'map' || a === 'home') leaveTo(a === 'map' ? 'crs' : 'home'); else setP(false); };
  document.addEventListener('visibilitychange', () => { if (document.hidden && S.state === 'run' && !S.auto) setP(true); });
  window.__pause = setP;
}


// ================= v32: night lantern on the toboggan =================
{ const q = {}, old = window.__todStep; window.__todStep = (dt) => { if (old) old(dt); const L = window.__lant; if (!L) return; const on = window.__todCur === 'night' && !S.home; L.intensity += ((on ? 1.7 : 0) - L.intensity) * Math.min(1, dt * 3); if (L.intensity > 0.02) { at(S.s + 5, q); L.position.set(q.x + q.tz * S.x, q.y + 2.2, q.z - q.tx * S.x); } }; }

if (LS('mtGo') === 1) { LS('mtGo', 0); const w = setInterval(() => { if (!document.getElementById('load')) { clearInterval(w); if (window.__go) window.__go('home'); start(); } }, 200); }


// ---------- ocean ending (after the last level) ----------
window.__ocean = (cb) => {
  if (document.getElementById('oce')) return;
  if (!document.getElementById('oceCss')) { const st = document.createElement('style'); st.id = 'oceCss'; st.textContent = `
#oce{position:fixed;inset:0;z-index:60;background:#fff;overflow:hidden;touch-action:none;animation:oceIn .7s ease-out both}
#oce .sc{position:absolute;inset:0;opacity:0;transition:opacity .55s ease}
#oce .sc.on{opacity:1}
#oce .sc img.bg{position:absolute;left:50%;top:50%;min-width:100%;min-height:100%;width:auto;height:112%;transform-origin:50% 50%;will-change:transform}
#oce .sc.on img.k1{animation:oceK1 3.4s cubic-bezier(.2,.7,.2,1) both}
#oce .sc.on img.k2{animation:oceK2 3.2s cubic-bezier(.15,.8,.2,1) both}
#oce .sc.on img.k3{animation:oceK3 3.8s ease-in-out both}
#oce .sc.on img.k4{animation:oceK4 4.2s cubic-bezier(.2,.7,.2,1) both}
#oce .cap{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top,0px) + 9%);text-align:center;font:900 44px/1 Nunito,system-ui,-apple-system,sans-serif;letter-spacing:.5px;color:#fff;-webkit-text-stroke:2.5px #12364f;paint-order:stroke fill;text-shadow:0 5px 0 rgba(18,54,79,.55),0 14px 28px rgba(0,0,0,.35);transform:scale(.3) rotate(-6deg);opacity:0}
#oce .sc.on .cap{animation:oceCap .7s cubic-bezier(.2,1.6,.4,1) .35s both}
#oce .hat{position:absolute;width:34%;left:33%;bottom:30%;opacity:0;filter:drop-shadow(0 10px 8px rgba(0,30,50,.35))}
#oce .sc.on .hat{animation:oceHat 3s cubic-bezier(.3,1.4,.5,1) .5s both}
#oce .bub{position:absolute;bottom:-4%;width:14px;height:14px;border-radius:50%;border:2px solid rgba(255,255,255,.85);background:radial-gradient(circle at 35% 35%,rgba(255,255,255,.9) 0 18%,rgba(255,255,255,.15) 40%);opacity:0}
#oce .sc.on .bub{animation:oceBub 2.4s ease-in var(--d) infinite}
#oce .cap img{width:min(70vw,300px);filter:drop-shadow(0 10px 14px rgba(0,0,0,.4))}
#oce .cap.t{font-family:Playfair,Georgia,serif;font-style:italic}
#oce .card .lau{position:absolute;width:min(62vw,260px);opacity:0;transform:scale(.6)}
#oce .card.on .lau{animation:oceLau .9s cubic-bezier(.2,1.4,.4,1) .1s both}
#oce .card .tw{position:relative;display:flex;align-items:center;justify-content:center}
#oce .fl{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#oce .fl.go{animation:oceFl .6s ease-out both}
#oce .skip{position:absolute;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);font:700 13px Nunito,system-ui,sans-serif;color:#fff;background:rgba(10,30,50,.45);padding:8px 14px;border-radius:999px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
#oce .card{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;background:linear-gradient(180deg,rgba(6,22,44,0) 0%,rgba(6,22,44,.12) 38%,rgba(6,22,44,.8) 72%);justify-content:flex-end;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 9%);opacity:0;transition:opacity .6s ease;text-align:center;padding:0 22px;box-sizing:border-box}
#oce .card.on{opacity:1}
#oce .card img{width:min(40vw,170px);filter:drop-shadow(0 18px 26px rgba(0,0,0,.5));transform:translateY(40px) scale(.4);opacity:0}
#oce .card.on img{animation:oceTro .9s cubic-bezier(.2,1.5,.4,1) .25s both, oceBob 3s ease-in-out 1.2s infinite}
#oce .card h1{margin:14px 0 4px;font:italic 700 36px/1.05 Playfair,Georgia,serif;color:#ffd35a;text-shadow:0 3px 0 #7a4a00,0 10px 24px rgba(0,0,0,.5);opacity:0}
#oce .card p{margin:0 0 22px;font:600 16px/1.35 Nunito,system-ui,sans-serif;color:#eaf4ff;opacity:0}
#oce .card.on h1{animation:oceUp .6s ease-out .8s both}
#oce .card.on p{animation:oceUp .6s ease-out 1.05s both}
#oce .card button{font:800 18px Nunito,system-ui,sans-serif;color:#3a2400;background:linear-gradient(180deg,#ffe38a,#f5b62e);border:0;border-radius:16px;padding:14px 34px;box-shadow:0 6px 0 #a56a00,0 14px 24px rgba(0,0,0,.4);opacity:0}
#oce .card.on button{animation:oceUp .6s ease-out 1.5s both}
#oce .card button:active{transform:translateY(4px);box-shadow:0 2px 0 #a56a00}
@keyframes oceIn{from{opacity:0}to{opacity:1}}
@keyframes oceK1{from{transform:translate(-50%,-38%) scale(1.25) rotate(-3deg)}to{transform:translate(-50%,-50%) scale(1) rotate(0)}}
@keyframes oceK2{0%{transform:translate(-50%,-60%) scale(1.35)}18%{transform:translate(-50%,-47%) scale(1.06)}26%{transform:translate(-50.8%,-51%) scale(1.08)}34%{transform:translate(-49.4%,-49.4%) scale(1.06)}100%{transform:translate(-50%,-50%) scale(1)}}
@keyframes oceK3{from{transform:translate(-50%,-58%) scale(1.12)}to{transform:translate(-50%,-44%) scale(1.04)}}
@keyframes oceK4{from{transform:translate(-50%,-42%) scale(1.3)}to{transform:translate(-50%,-50%) scale(1)}}
@keyframes oceCap{from{transform:scale(.3) rotate(-6deg);opacity:0}to{transform:scale(1) rotate(-2deg);opacity:1}}
@keyframes oceHat{0%{transform:translateY(-120%) rotate(-40deg) scale(.6);opacity:0}25%{transform:translateY(10%) rotate(12deg) scale(1);opacity:1}40%{transform:translateY(-6%) rotate(-8deg)}60%{transform:translateY(4%) rotate(6deg)}80%{transform:translateY(-2%) rotate(-3deg)}100%{transform:translateY(0) rotate(2deg);opacity:1}}
@keyframes oceBub{0%{transform:translateY(0) scale(.4);opacity:0}15%{opacity:1}100%{transform:translateY(-70vh) translateX(12px) scale(1.2);opacity:0}}
@keyframes oceLau{from{opacity:0;transform:scale(.6) rotate(-20deg)}to{opacity:1;transform:scale(1) rotate(0)}}
@keyframes oceFl{from{opacity:.95}to{opacity:0}}
@keyframes oceTro{from{transform:translateY(40px) scale(.4);opacity:0}to{transform:none;opacity:1}}
@keyframes oceBob{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-8px) rotate(1.5deg)}}
@keyframes oceUp{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}
`; document.head.appendChild(st); }
  const SC = [['end1', 'k1', 'A VOAR!', 2900], ['end2', 'k2', '<img src="textures/st_splash.webp" alt="SPLASH!">', 2700], ['end3', 'k3', 'glub… glub…', 3300], ['end4', 'k4', '<img src="textures/st_bravo.webp" alt="BRAVO!">', 3200]];
  const bubs = () => [8, 22, 37, 55, 68, 81, 90].map((x, j) => '<i class="bub" style="left:' + x + '%;--d:' + (j * 0.33).toFixed(2) + 's;width:' + (8 + (j * 7) % 14) + 'px;height:' + (8 + (j * 7) % 14) + 'px"></i>').join('');
  const o = document.createElement('div'); o.id = 'oce';
  o.innerHTML = SC.map((s, i) => '<div class="sc"><img class="bg ' + s[1] + '" src="textures/' + s[0] + '.jpg" alt="">' + (i === 2 ? bubs() + '<img class="hat" src="ui/home_hat.webp" alt="">' : '') + '<div class="cap' + (s[2][0] === '<' ? '' : ' t') + '">' + s[2] + '</div></div>').join('') +
    '<div class="sc"><img class="bg k4" src="textures/end5.jpg" alt=""><div class="card"><div class="tw"><img class="lau" src="textures/ui_laurel.webp" alt=""><img src="textures/ui_trophy.webp" alt=""></div><h1>Campeões do Monte!</h1><p>All 100 levels, from the church at Monte<br>to the bottom of the bay.</p><button type="button">Continue</button></div></div>' +
    '<div class="fl"></div><div class="skip">Tap to skip</div>';
  document.body.appendChild(o);
  const scs = [...o.querySelectorAll('.sc')], fl = o.querySelector('.fl'), sk = o.querySelector('.skip'); let i = -1, tm = 0, over = false;
  const snd = (n) => { try { if (n === 0) { noiseBurst(900, 0.6, 0.22, 1.1, 'bandpass'); [392, 523, 659, 784].forEach((f, j) => setTimeout(() => blip(f, 0.22, 0.16, 'triangle'), j * 110)); }
    else if (n === 1) { noiseBurst(260, 0.5, 0.5, 1.3, 'lowpass'); noiseBurst(2400, 0.7, 0.22, 0.9, 'highpass'); blip(70, 0.5, 0.35, 'sine'); }
    else if (n === 2) { for (let j = 0; j < 9; j++) setTimeout(() => blip(300 + Math.random() * 500, 0.09, 0.07, 'sine'), j * 260 + Math.random() * 120); }
    else if (n === 3) { [523, 659, 784, 1047].forEach((f, j) => setTimeout(() => blip(f, 0.3, 0.17, 'triangle'), j * 130)); noiseBurst(1800, 0.8, 0.12, 0.6, 'highpass'); }
    else { [523, 659, 784, 1047, 1319, 1568].forEach((f, j) => setTimeout(() => blip(f, 0.5, 0.2, 'triangle'), j * 150)); } } catch (_) {} };
  const go = (n) => { clearTimeout(tm); if (over) return; i = n; scs.forEach((s, j) => s.classList.toggle('on', j === n)); fl.classList.remove('go'); void fl.offsetWidth; if (n === 1 || n === 4) fl.classList.add('go'); snd(n);
    if (n < SC.length) tm = setTimeout(() => go(n + 1), SC[n][3]); else { sk.style.display = 'none'; setTimeout(() => o.querySelector('.card').classList.add('on'), 250); try { confettiStart(); } catch (_) {} } };
  const end = () => { if (over) return; over = true; clearTimeout(tm); o.style.transition = 'opacity .45s ease'; o.style.opacity = '0'; setTimeout(() => { o.remove(); cb && cb(); }, 460); };
  o.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (e.target.tagName === 'BUTTON') return; if (i >= 0 && i < SC.length) go(i + 1); });
  o.querySelector('button').addEventListener('click', (e) => { e.stopPropagation(); end(); });
  window.__oceGo = go;
  const first = o.querySelector('img.bg'); let st0 = false; const begin = () => { if (st0) return; st0 = true; go(0); }; if (first.complete) begin(); else { first.onload = begin; setTimeout(begin, 2500); }
};


// ---------- the end of the pier (final level): a basalt head with a worn coping, two iron bollards and a lamp on each side ----------
if (GD) { const p = at(N - 1.2, {}), g = new THREE.Group(), box = (w, h, d, x, y, z, m, r) => { const ge = new THREE.BoxGeometry(w, h, d), u = ge.attributes.uv, n = ge.attributes.normal; for (let k = 0; k < u.count; k++) u.setXY(k, u.getX(k) * (Math.abs(n.getX(k)) > 0.5 ? d : w) / r, u.getY(k) * (Math.abs(n.getY(k)) > 0.5 ? d : h) / r); const o = new THREE.Mesh(ge, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  box((W + 0.95) * 2, 9, 0.7, 0, -4.62, -0.2, basaltMat, 2.6); box((W + 1) * 2, 0.2, 0.62, 0, -0.03, -0.3, blocksMat, 2);
  const im = new THREE.MeshPhongMaterial({ color: 0x24282b, specular: 0x3a3a3a, shininess: 34 }), prof = [[0.17, 0], [0.17, 0.05], [0.11, 0.09], [0.1, 0.34], [0.17, 0.4], [0.18, 0.47], [0.12, 0.53], [0, 0.55]].map((q) => new THREE.Vector2(q[0], q[1])); for (const x of [-1.7, 1.7]) { const b = new THREE.Mesh(new THREE.LatheGeometry(prof, 18), im); b.position.set(x, 0.07, 0.35); b.castShadow = true; g.add(b); }
  g.position.set(p.x, p.y, p.z); g.rotation.y = Math.atan2(-p.tx, -p.tz); scene.add(g); window.__pierEnd = g; }


// ---------- Mercado dos Lavradores: ride THROUGH the market hall ----------
if (DI === 4 && !GD) {
  const TL = new THREE.TextureLoader(), T = (u, rp) => { const t = TL.load('textures/' + u); if (rp) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = maxAniso; return t; };
  const HM = [], keep = (m) => { HM.push([m, m.color.clone()]); return m; }, B = (map, o) => keep(new THREE.MeshBasicMaterial(Object.assign({ map, side: THREE.DoubleSide, color: 0xc4beb4 }, o || {})));
  const H = 7.4, SH = 3.7, WI = W - 0.12;
  const ribbon = (mat, i0, i1, fn) => { const p = [], u = [], ix = []; for (let i = i0; i <= i1; i++) { const r = fn(i), n = p.length / 3; p.push(r[0], r[1], r[2], r[5], r[6], r[7]); u.push(r[3], r[4], r[8], r[9]); if (i > i0) ix.push(n - 2, n - 1, n, n - 1, n + 1, n); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); const m = new THREE.Mesh(g, mat); scene.add(m); return m; };
  const L = (i, lat, y) => [px[i] + tz[i] * lat, py[i] + y, pz[i] - tx[i] * lat];
  /* v60: the inside of the Mercado dos Lavradores, built. It was four flat strips: cartoon windows, a drawn ceiling and a photo of stalls. Now: bays of plaster wall with steel windows, carved pilasters standing proud, a concrete ledge, a glazed roof with a ridge on riveted trusses, canvas awnings and fruit stands from the shop kit, a marble fish counter, and light from the roof lying on the floor. Everything comes from one picture, textures/hall.webp (tests/hall.py), 2048 x 1024 dots */
  const hallT = T('hall.webp', 1), Lf = (f, lat, y) => { const k = Math.max(0, Math.min(N - 2, Math.floor(f))), t = f - k, a = L(k, lat, y), b = L(k + 1, lat, y); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  const nb = () => ({ p: [], u: [], c: [], i: [] }), qd = (b, P4, r, v) => { const n = b.p.length / 3, U = [[r[0], r[3]], [r[2], r[3]], [r[0], r[1]], [r[2], r[1]]]; for (let k = 0; k < 4; k++) { b.p.push(...P4[k]); b.u.push(U[k][0] / 2048, 1 - U[k][1] / 1024); b.c.push(v, v, v); } b.i.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); };
  const made = (b, mat) => { const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); ge.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); ge.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); ge.setIndex(b.i); const me = new THREE.Mesh(ge, mat); scene.add(me); return me; };
  /* a beam between two points in the hall: [metres along, across, up] each, b wide along the hall, h deep */
  const beam = (b, p, q, w, h, row) => { const len = Math.hypot(q[1] - p[1], q[2] - p[2], q[0] - p[0]), u = [100, row + 4, 100 + len * 200, row + 60], up = Math.abs(q[2] - p[2]) > Math.abs(q[1] - p[1]), pt = (e, a, c) => (up ? Lf(e[0] + a * w / 2, e[1] + c * h / 2, e[2]) : Lf(e[0] + a * w / 2, e[1], e[2] + c * h / 2)); for (const [a0, c0, a1, c1, v] of [[-1, -1, -1, 1, 1], [1, -1, 1, 1, 0.7], [-1, -1, 1, -1, 0.5], [-1, 1, 1, 1, 0.85]]) qd(b, [pt(p, a0, c0), pt(q, a0, c0), pt(p, a1, c1), pt(q, a1, c1)], u, v); };
  const poolT = tex(512, 512, (g, w, h) => { /* light and shade on the floor: darker under the stalls, soft panes of evening light from the roof down the middle */ g.clearRect(0, 0, w, h); for (const [x0, x1] of [[0, 150], [512, 362]]) { const m = g.createLinearGradient(0, x0, 0, x1); m.addColorStop(0, 'rgba(24,14,10,.62)'); m.addColorStop(0.5, 'rgba(24,14,10,.24)'); m.addColorStop(1, 'rgba(24,14,10,0)'); g.fillStyle = m; g.fillRect(0, Math.min(x0, x1), w, 150); } /* drawn tiny and enlarged, which softens it (Safari has no canvas blur) */ const c2 = document.createElement('canvas'); c2.width = c2.height = 26;  const q = c2.getContext('2d'); q.scale(0.65, 0.65); q.fillStyle = 'rgba(255,222,160,.46)'; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const x = 2 + a * 12 + b * 2, y = 12.5 + b * 5.2; q.beginPath(); q.moveTo(x, y); q.lineTo(x + 10, y); q.lineTo(x + 12, y + 4.4); q.lineTo(x + 2, y + 4.4); q.fill(); } g.imageSmoothingEnabled = true; g.drawImage(c2, 0, 0, w, h); });
  const floorT = T('mh_floor.jpg', 1), fruitT = T('mh_fruit.webp'), debT = T('mh_debris.webp');
  const cells = () => !!(fruitT.image && debT.image);
  const halls = [MKZ[0].concat(['mh_s_fruit.webp', 'mh_s_flower.webp']), MKZ[1].concat(['mh_s_fish.webp', 'mh_s_fruit.webp'])], crates = [], glare = [], hb = nb(), rb = nb(), ni = nb(), lamps = [];
  const hallM = new THREE.MeshBasicMaterial({ map: hallT, side: THREE.DoubleSide, vertexColors: true, color: 0xcac4ba }), roofM = hallM.clone(), nightM = new THREE.MeshBasicMaterial({ color: 0x141a2c, side: THREE.DoubleSide, transparent: true, opacity: 0.86 }), poolM = new THREE.MeshBasicMaterial({ map: poolT, side: THREE.DoubleSide, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 });
  const clothM = B(window.__shopKit.at, { alphaTest: 0.5, color: 0xd2ccc2 }); clothM.customProgramCacheKey = () => 'hallcloth'; clothM.onBeforeCompile = (s) => { s.uniforms.gT = GT; s.vertexShader = 'attribute float sw; uniform float gT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  float aph = position.x * 2.7 + position.z * 2.2; transformed += normal * max(sw, 0.0) * (sin(gT * 2.2 + aph) * 0.015 + sin(gT * 0.9 + aph * 0.35) * 0.02);'); };
  for (const [A, Z, sl, sr] of halls) {
    const nB = Math.round((Z - A) / 5), bl = (Z - A) / nB, kit = window.__shopKit, cl = kit.mk(), hp = kit.mk();
    [[-1, sl], [1, sr]].forEach(([sd, f]) => { const fish = f === 'mh_s_fish.webp', flow = f === 'mh_s_flower.webp', wl = (u, y, l) => Lf(A + u, sd * (WI - (l || 0)), y);
      if (!fish) ribbon(B(T(f, 1), { color: 0x9c968c }), A, Z, (i) => { const a = L(i, sd * WI, -0.25), b = L(i, sd * WI, SH); return [a[0], a[1], a[2], (i - A) / 8.6 * -sd, 0, b[0], b[1], b[2], (i - A) / 8.6 * -sd, 1]; });
      else { /* the fish counter: tiled front, marble edge, a sloping bed of ice with the espada and tuna on it, tiles behind */ const t = T(f, 1), rows = [[0.5, -0.2, 0.09, 0], [0.5, 0.86, 0.375, 1], [0.54, 0.86, 0.375, 0], [0.54, 1.0, 0.482, 1], [0.54, 1.0, 0.482, 0], [0.02, 1.34, 0.741, 1], [0, 1.3, 0.75, 0], [0, SH, 0.97, 1]]; for (let k = 0; k < 8; k += 2) { const a = rows[k], c = rows[k + 1]; ribbon(B(t, { color: [0xa09a92, 0xd6d2ca, 0xd0ccc4, 0x8c877e][k / 2] }), A, Z, (i) => { const p = L(i, sd * (WI - a[0]), a[1]), q = L(i, sd * (WI - c[0]), c[1]), u = (i - A) / 5.5 * -sd; return [p[0], p[1], p[2], u, a[2], q[0], q[1], q[2], u, c[2]]; }); } }
      if (flow) for (const [o, sh] of [[0.24, 0.31], [0.5, 0]]) ribbon(B(T('mh_flowers.webp', 1), { alphaTest: 0.5, color: o > 0.3 ? 0xd2ccc2 : 0xa8a298 }), A, Z, (i) => { const a = L(i, sd * (WI - o), -0.08), b = L(i, sd * (WI - o + 0.1), 1.62 + (0.5 - o)); return [a[0], a[1], a[2], (i - A) / 9.2 * -sd + sh, 0, b[0], b[1], b[2], (i - A) / 9.2 * -sd + sh, 1]; });
      for (let k = 0; k < nB; k++) { const a = k * bl;
        for (let j = 0; j < 5; j++) qd(hb, [wl(a + j * bl / 5, SH), wl(a + (j + 1) * bl / 5, SH), wl(a + j * bl / 5, H), wl(a + (j + 1) * bl / 5, H)], [2 + j * 204, 2, 2 + (j + 1) * 204, 766], 1);
        { const y0 = SH + 0.64, y1 = SH + 2.755, x0 = a + bl * 0.206, x1 = a + bl * 0.794; qd(ni, [wl(x0, y0, 0.012), wl(x1, y0, 0.012), wl(x0, y1, 0.012), wl(x1, y1, 0.012)], [700, 700, 701, 701], 1); }
        for (let j = 0; j < 5; j++) { const s0 = a + j * bl / 5, s1 = a + (j + 1) * bl / 5, u0 = (s0 * 204) % 1900, r = (y) => [u0, y, u0 + 200, y + 62]; qd(hb, [wl(s0, SH - 0.06, 0.55), wl(s1, SH - 0.06, 0.55), wl(s0, SH + 0.12, 0.55), wl(s1, SH + 0.12, 0.55)], r(769), 1); qd(hb, [wl(s0, SH + 0.12, 0.55), wl(s1, SH + 0.12, 0.55), wl(s0, SH + 0.12), wl(s1, SH + 0.12)], r(833), 1.05); qd(hb, [wl(s0, SH - 0.06, 0.55), wl(s1, SH - 0.06, 0.55), wl(s0, SH - 0.06), wl(s1, SH - 0.06)], r(833), 0.62); }
        { const p = (u, out, v, dy) => wl(a + u * bl, dy, out); kit.awn(cl, (u, out, v, dy) => p(u, out, v, dy + 3.42), 0.03, 0.97, bl, tuH(A + k * 3.1 + sd), 0, 0.92, 0.36, flow ? [3, 1][k % 2] : fish ? 1 : [0, 1][k % 2]); if (!flow && !fish) { kit.stand(cl, hp, p, 0.03, 0.475, bl, tuH(k * 1.7 + A), 0); kit.stand(cl, hp, p, 0.525, 0.97, bl, tuH(k * 2.9 + A), 0); } } }
      for (let k = 0; k <= nB; k++) { const c = Math.max(0.45, Math.min(Z - A - 0.45, k * bl)), u = [1028, 2, 1276, 766], y0 = SH + 0.12; qd(hb, [wl(c - 0.44, y0, 0.2), wl(c + 0.44, y0, 0.2), wl(c - 0.44, H, 0.2), wl(c + 0.44, H, 0.2)], u, 1.06); for (const e of [-0.44, 0.44]) qd(hb, [wl(c + e, y0, 0), wl(c + e, y0, 0.2), wl(c + e, H, 0), wl(c + e, H, 0.2)], [1030, 2, 1072, 766], e < 0 ? 0.9 : 0.62); } });
    for (let k = 0; k < nB; k++) for (const sd of [-1, 1]) for (let j = 0; j < 5; j++) { const s0 = A + (k + j / 5) * bl, s1 = s0 + bl / 5; qd(rb, [Lf(s0, 0, H + 1.05), Lf(s1, 0, H + 1.05), Lf(s0, sd * WI, H), Lf(s1, sd * WI, H)], [1282 + j * 153, 2, 1282 + (j + 1) * 153, 766], sd > 0 ? 1 : 0.94); }
    for (let k = 0; k <= nB; k++) { const s = A + Math.max(0.1, Math.min(Z - A - 0.1, k * bl)); beam(hb, [s, -WI, H - 0.02], [s, WI, H - 0.02], 0.12, 0.2, 896); beam(hb, [s, 0, H], [s, 0, H + 1], 0.1, 0.1, 896); for (const sd of [-1, 1]) { beam(hb, [s, sd * WI, H + 0.02], [s, 0, H + 0.97], 0.12, 0.14, 896); beam(hb, [s, sd * 1.25, H], [s, 0, H + 0.9], 0.07, 0.08, 896); beam(hb, [s, sd * 1.25, H], [s, sd * 1.25, H + 0.5], 0.07, 0.07, 896); } }
    for (let k = 0; k < nB * 5; k++) beam(hb, [A + k * bl / 5, 0, H + 0.99], [A + (k + 1) * bl / 5, 0.001, H + 0.99], 0.1, 0.12, 896);
    for (let s = A + bl / 2; s < Z; s += bl * 2) for (const l of [-1.5, 1.5]) { lamps.push(Lf(s, l, 5.35)); beam(hb, [s, l, 5.45], [s, l, H], 0.025, 0.025, 896); }
    for (const [b, k] of [[cl, 0], [hp, 1]]) kit.mesh(b, clothM, false);
    ribbon(B(floorT, { color: 0xd8d2c8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), A, Z, (i) => { const a = L(i, -(W - 0.34), 0.035), b = L(i, W - 0.34, 0.035); return [a[0], a[1], a[2], i / 5.2, 0, b[0], b[1], b[2], i / 5.2, 0.87]; });
    ribbon(poolM, A, Z, (i) => { const a = L(i, -(W - 0.34), 0.05), b = L(i, W - 0.34, 0.05); return [a[0], a[1], a[2], (i - A) / 5, 0, b[0], b[1], b[2], (i - A) / 5, 1]; });
    const pl = (f, w, h, i, y, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial(Object.assign({ map: f ? T(f) : null, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xd6d2cc }, o || {}))); m.position.set(px[i], py[i] + y, pz[i]); m.rotation.y = Math.atan2(tx[i], tz[i]); scene.add(m); return m; };
    pl('mh_entrance.webp', 15.1, 15.1, A, 7.45);
    { const sg = tex(1024, 160, (g, w, h) => { g.fillStyle = '#f3ead0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1f4f9a'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#1f4f9a'; g.font = 'bold 74px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MERCADO DOS LAVRADORES', w / 2, h / 2 + 4, w - 60); }); sg.wrapS = THREE.ClampToEdgeWrapping; const m = pl(null, 5.0, 0.78, A, 6.95, { color: 0xe6e6e6, alphaTest: 0, transparent: false, side: THREE.FrontSide }); m.rotation.y += Math.PI; m.material.map = sg; m.position.x -= tx[A] * 0.25; m.position.z -= tz[A] * 0.25; }
    pl('mh_exit.webp', 14.4, 9.8, Z, 4.54, { color: 0xa8a29a });
    glare.push({ s: Z, m: pl(null, 5.3, 7.0, Z + 1, 3.4, { color: 0xffffff, alphaTest: 0, opacity: 0.9, fog: false, depthWrite: false }) });
    /* dressed basalt piers and a worn doorstep at each end: they cover the raw edge where the hall's front meets the street walls and paving */
    { const pb = nb(), st = nb(), q4 = (b, P4, u0, v0, u1, v1, s) => { const n = b.p.length / 3, U = [[u0, v0], [u1, v0], [u0, v1], [u1, v1]]; for (let k = 0; k < 4; k++) { b.p.push(...P4[k]); b.u.push(U[k][0], U[k][1]); b.c.push(s, s, s); } b.i.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); };
      const box = (f0, f1, l0, l1, y0, y1, s) => { const m = 0.4, a = Math.min(l0, l1), b = Math.max(l0, l1); for (const [fa, la, fb, lb, k] of [[f0, a, f0, b, 1], [f0, a, f1, a, 0.8], [f0, b, f1, b, 0.8], [f1, a, f1, b, 0.7]]) q4(pb, [Lf(fa, la, y0), Lf(fb, lb, y0), Lf(fa, la, y1), Lf(fb, lb, y1)], (la + fa) * m, y0 * m, (la + fa) * m + (Math.abs(fb - fa) + Math.abs(lb - la)) * m, y1 * m, s * k); q4(pb, [Lf(f0, a, y1), Lf(f0, b, y1), Lf(f1, a, y1), Lf(f1, b, y1)], 0, 0, (b - a) * m, (f1 - f0) * m, s * 1.15); };
      for (const f of [A - 0.42, Z - 0.42]) { for (const sd of [-1, 1]) { box(f, f + 0.5, sd * 2.5, sd * 3.12, -0.3, 6.35, 1); box(f - 0.1, f + 0.55, sd * 2.42, sd * 3.2, -0.3, 0.42, 1.12); box(f - 0.1, f + 0.55, sd * 2.42, sd * 3.2, 6.05, 6.35, 1.2); }
        for (let k = 0; k < 4; k++) q4(st, [Lf(f - 0.08, -2.6 + k * 1.3, 0.03), Lf(f - 0.08, -1.3 + k * 1.3, 0.03), Lf(f + 0.52, -2.6 + k * 1.3, 0.03), Lf(f + 0.52, -1.3 + k * 1.3, 0.03)], 0.27 + k * 0.01, 0.41, 0.78 + k * 0.01, 0.58, 1.45 + 0.14 * (k % 2)); }
      for (const [b, m] of [[pb, new THREE.MeshLambertMaterial({ map: wBlocks, vertexColors: true, side: THREE.DoubleSide, color: 0xb8aea2 })], [st, new THREE.MeshLambertMaterial({ map: kerbTex, vertexColors: true, side: THREE.DoubleSide, color: 0xc8c0b8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })]]) { const e = made(b, m); e.geometry.computeVertexNormals(); e.receiveShadow = true; e.castShadow = b === pb; } }
    const n = Math.floor((Z - A - 14) / 8); for (let k = 0; k <= n; k++) crates.push({ s: A + 9 + k * 8, x: [-1.35, 1.2, -0.1, 1.45, -1.2, 0.5, -0.6][k % 7], g: null, hit: false });
    [[A + 6, -1], [A + 19, 1], [A + 33, -1], [A + 46, 1]].forEach(([q, sd], k) => bb(['c_pp_folk_woman.webp', 'c_pp_tourist_man.webp', 'lf3.webp', 'c_pp_tourist_woman.webp'][k], [1.64, 1.78, 1.7, 1.68][k], q, sd * (W - 0.55)));
  }
  made(hb, hallM); made(rb, roofM); const niM = made(ni, nightM); niM.visible = false; const lampM = new THREE.PointsMaterial({ color: 0xffc878, size: 1.1, map: GLOW, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  { const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lamps.flat(), 3)); scene.add(new THREE.Points(lg, lampM)); const bm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.12, 12, 8), lampM.userData.globe = new THREE.MeshBasicMaterial({ color: 0xfff0d0 }), lamps.length), o = new THREE.Object3D(); lamps.forEach((p, k) => { o.position.set(p[0], p[1], p[2]); o.updateMatrix(); bm.setMatrixAt(k, o.matrix); }); bm.frustumCulled = false; scene.add(bm); }
  const hemi = scene.children.find((o) => o.isHemisphereLight), hBase = new THREE.Color(), hWarm = new THREE.Color(0xffe9cc); let hallTod = '', hk = 0, hInt = 0;
  const hallLight = () => { const t = window.__todCur; { /* under the glass roof the light on people and sledge turns from the blue shade of the street to the warm white of the hall, and back at the far door */ if (t !== hallTod) hk = 0; let k = 0; for (const [A, Z] of halls) k = Math.max(k, clamp(Math.min(S.s - A + 1, Z + 1 - S.s) / 5, 0, 1)); if (k > 0 || hk > 0) { if (!hk) { hBase.copy(hemi.color); hInt = hemi.intensity; } hemi.color.copy(hBase).lerp(hWarm, k); hemi.intensity = hInt * (1 + 0.12 * k); hk = k; } }
    if (t === hallTod) return; hallTod = t; const n = t === 'night'; niM.visible = n; roofM.color.setHex(n ? 0x2a3046 : 0xcac4ba); hallM.color.setHex(n ? 0x9c8468 : 0xcac4ba); lampM.opacity = n ? 1 : 0.55; lampM.userData.globe.color.setHex(n ? 0xffe9b8 : 0xfff0d0); /* the globes went grey with the rest of the street */ poolM.opacity = n ? 0.5 : 1; for (const [m, c] of HM) m.color.copy(c).multiply(new THREE.Color(n ? 0xb89a78 : 0xffffff)); /* lamplight on the stalls and the floor, not the blue of the street */ for (const q of glare) q.m.material.color.setHex(n ? 0x24335c : 0xffffff); };
  const PN = 110, parts = []; let pi = 0;
  for (let i = 0; i < PN; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: fruitT, transparent: true, depthWrite: false })); sp.visible = false; scene.add(sp); parts.push({ sp, uv: sheetUV(sp.material), t: 0, vx: 0, vy: 0, vz: 0, gy: 0, w: 0 }); }
  const burst = (n, deb) => { if (!cells()) return; const q = at(S.s + 1.2, {}); for (let i = 0; i < n; i++) { const p = parts[pi++ % PN], d = deb && i % 4 === 0, m = p.sp.material; m.map = d ? debT : fruitT; if (d) sheetAt(p.uv, 4, 3, 1 + (Math.random() * 3 | 0)); else sheetAt(p.uv, 4, 4, Math.random() * 16 | 0); m.opacity = 1; m.rotation = Math.random() * 6;
      const lat = S.x + (Math.random() - 0.5) * 1.6, f = S.v * (0.55 + Math.random() * 0.75), sw = (Math.random() - 0.5) * 9; p.sp.position.set(q.x + q.tz * lat, q.y + 0.6 + Math.random() * 0.9, q.z - q.tx * lat); p.gy = q.y + 0.18;
      p.vx = q.tx * f + q.tz * sw; p.vz = q.tz * f - q.tx * sw; p.vy = 3.5 + Math.random() * 6.5; p.w = (Math.random() - 0.5) * 14; p.t = 1.5 + Math.random() * 0.6; const sc = d ? 0.75 : 0.34 + Math.random() * 0.26; p.sp.scale.set(sc, sc, 1); p.sp.visible = true; } };
  window.__mkBurst = burst; window.__mkHalls = halls;
  let ps = 0;
  window.__mkTick = (dt) => { hallLight();
    if (cells()) for (const c of crates) {
      if (!c.g) { /* v60: two real crates of fruit, one stacked askew on the other. It was a flat picture of an empty box with three fruits floating over it */ const kit = window.__shopKit, q = at(c.s, {}), b = kit.mk(), hp = kit.mk(), Y = kit.Y, NO = [-1, -1, -1, -1], h0 = tuH(c.s * 1.3);
        const crate = (y, w, d, h, an, kind) => { const cs = Math.cos(an), sn = Math.sin(an), P = (x, yy, z) => [x * cs + z * sn, y + yy, -x * sn + z * cs], u0 = kind / 8 + 0.004, u1 = kind / 8 + 0.121, sl = (l) => [[u0, Y(1022)], [u0 + l * 0.14, Y(1022)], [u0, Y(962)], [u0 + l * 0.14, Y(962)]];
          for (const s of [-1, 1]) { kit.q4(b, [P(-w, 0, s * d), P(w, 0, s * d), P(-w, h, s * d), P(w, h, s * d)], sl(2 * w), NO); kit.q4(b, [P(s * w, 0, -d), P(s * w, 0, d), P(s * w, h, -d), P(s * w, h, d)], sl(2 * d), NO); }
          kit.q4(b, [P(-w, h - 0.05, d), P(w, h - 0.05, d), P(-w, h - 0.05, -d), P(w, h - 0.05, -d)], [[u0, Y(930)], [u1, Y(930)], [u0, Y(806)], [u1, Y(806)]], NO); for (const z of [-0.55, 0.05, 0.6]) kit.q4(hp, [P(-w * 0.97, h - 0.1, z * d), P(w * 0.97, h - 0.1, z * d), P(-w * 0.97, h + 0.13, z * d), P(w * 0.97, h + 0.13, z * d)], [[u0, Y(1103)], [u1, Y(1103)], [u0, Y(1026)], [u1, Y(1026)]], NO); };
        const kd = Math.floor(h0 * 8); crate(0, 0.5, 0.34, 0.42, (h0 - 0.5) * 0.5, kd); crate(0.45, 0.42, 0.28, 0.36, 0.5 + h0 * 0.7, (kd + 3) % 8); c.g = new THREE.Group(); c.g.add(kit.mesh(b, clothM, false), kit.mesh(hp, clothM, false)); c.g.position.set(q.x + q.tz * c.x, q.y + 0.03, q.z - q.tx * c.x); park(c.g, q, 0, 1.5, 1.2); scene.add(c.g); }
      if (c.hit && c.s > S.s + 8) { c.hit = false; c.g.visible = true; }
      if (!c.hit && S.state === 'run' && Math.abs(c.s - S.s) < 1.7 && Math.abs(c.x - S.x) < 1.05) { c.hit = true; c.g.visible = false; burst(13, true); S.v *= 0.95; S.shake = Math.max(S.shake, 0.22); crunch(0.8); G.coins++; G.combo++; G.comboT = 3.2; addScore(25); }
    }
    if (S.state === 'run') for (const [A, Z] of halls) { if (ps < Z && S.s >= Z && S.s - ps < 5) { burst(26, true); popText('CATRAPUM!'); thump(0.8, true); S.shake = Math.max(S.shake, 0.35); addScore(100); } if (ps < A && S.s >= A && S.s - ps < 5) thump(0.4); }
    ps = S.s;
    for (const g of glare) { g.m.renderOrder = 6; const d = g.s - S.s; g.m.visible = d > -2 && d < 90; g.m.material.opacity = clamp((d - 3) / 30, 0, 0.92) * (hallTod === 'night' ? 0.55 : 1); }
    for (const p of parts) if (p.t > 0) { p.t -= dt; p.vy -= 15 * dt; const o = p.sp.position; o.x += p.vx * dt; o.y += p.vy * dt; o.z += p.vz * dt; if (o.y < p.gy && p.vy < 0) { o.y = p.gy; p.vy *= -0.38; p.vx *= 0.6; p.vz *= 0.6; p.w *= 0.5; } p.sp.material.rotation += p.w * dt; p.sp.material.opacity = Math.min(1, p.t / 0.35); if (p.t <= 0) p.sp.visible = false; }
  };
}


// ---------- landmarks: big photo cut-outs beside the road, stone bridges over it ----------
{
  const LM = [
    [['station', 11, 45, 17, 1], ['bridge', 0, 700, 0, 0]],
    [['aqueduct', 15, 400, -34, 5], ['bridge', 0, 620, 0, 0], ['bridge', 0, 1320, 0, 0]],
    [['bridge', 0, 560, 0, 0], ['aqueduct', 15, 1340, -32, 5]],
    [['se', 30, 455, 16, 0], ['se', 30, 1215, -24, 3], ['mercado', 14, 1690, -32, 5]],
    [['station', 15, 335, -30, 5], ['se', 30, 1015, -26, 6]],
    [['station', 15, 680, -28, 5], ['boats', 2.3, 1225, -6.6, 0.5], ['fort', 15, 1590, -44, 7], ['boats', 2.3, 1700, -6.6, 0.5], ['ship', 42, 1760, -260, 30]],
    [['bridge', 0, 385, 0, 0], ['aqueduct', 15, 690, -34, 5], ['se', 30, 985, -26, 6], ['station', 15, 1290, -28, 5], ['fort', 15, 1590, -44, 7], ['ship', 40, 1850, -170, 3.4]]][GD ? 6 : DI] || [];
  for (const [n, h, s, lat, dy] of LM) {
    if (n === 'bridge') { const m = new THREE.Mesh(new THREE.PlaneGeometry(12.6, 6.13), new THREE.MeshBasicMaterial({ map: new THREE.TextureLoader().load('textures/c_lm_bridge.webp'), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xb8b8b8 })); m.position.set(px[s], py[s] + 2.9, pz[s]); m.rotation.y = Math.atan2(tx[s], tz[s]); scene.add(m); LOWC.push([s, 2.7]); window.__lowc.push(s); continue; }
    const m = bb('c_lm_' + n + '.webp', h, s, lat); m.position.y -= dy; if (h > 20) m.material.fog = true;
  }
}


// ---------- night festa: Christmas light arches over the road + photo firework bursts ----------
{
  const TL = new THREE.TextureLoader(), at2 = TL.load('textures/nt_arch.jpg'), ag = new THREE.Group(); ag.visible = false; scene.add(ag); window.__arches = ag;
  const am = new THREE.MeshBasicMaterial({ map: at2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
  for (let s = 60; s < LEN - 20; s += 70) { if (zoneAt(s) || inMk(s, 10)) continue; const p = at(s, {}), m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), am); m.scale.set(2 * W + 1.6, W + 1.4, 1); m.position.set(p.x, p.y - 0.1, p.z); m.rotation.y = Math.atan2(p.tx, p.tz); ag.add(m); }
  const ft = TL.load('textures/nt_fw6.jpg');
  const pool = []; for (let i = 0; i < 10; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ft, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); sp.visible = false; scene.add(sp); pool.push({ sp, uv: sheetUV(sp.material), t: 0, s: 1 }); }
  let pi = 0;
  window.__fwPhoto = (x, y, z, pw) => { const p = pool[pi++ % pool.length]; sheetAt(p.uv, 3, 2, Math.random() * 6 | 0); p.sp.position.set(x, y, z); p.t = 1.6; p.s = pw * 1.6 + 6; p.sp.visible = true; };
  window.__fwTick = (dt) => { for (const p of pool) if (p.t > 0) { p.t -= dt; const e = 1 - p.t / 1.6, k = p.s * (0.35 + 0.65 * Math.min(1, e * 2.5)); p.sp.scale.set(k, k, 1); p.sp.position.y -= dt * 1.2 * e; p.sp.material.opacity = Math.min(1, p.t / 0.9) * 0.95; if (p.t <= 0) p.sp.visible = false; } };
}


// ---------- one picture sheet shared by many sprites ----------
// Every sprite reads its own square of the sheet. (Copying the sheet for each sprite, as it was, put up to 500 MB of duplicates on the graphics chip and sent them in the middle of a run.)
function sheetUV(m) { const u = { value: new THREE.Vector4(1, 1, 0, 0) }; m.onBeforeCompile = (sh) => { sh.uniforms.uCell = u; sh.vertexShader = 'uniform vec4 uCell;\n' + sh.vertexShader.replace('#include <uv_vertex>', 'vUv = uv * uCell.xy + uCell.zw;'); }; m.customProgramCacheKey = () => 'sheetcell'; return u.value; }
function sheetAt(v, c, r, i) { v.set(1 / c, 1 / r, (i % c) / c, 1 - (Math.floor(i / c) + 1) / r); }

// ---------- w28: photo sprite effects (dust, splinter bursts, sparks, petals) ----------
(function () {
  const L = new THREE.TextureLoader(), A = {};
  [['dust', 'fx_dust.webp', 3, 2, false], ['spl', 'fx_splint.webp', 3, 2, false], ['spk', 'fx_sparks.jpg', 3, 2, true], ['pet', 'fx_petals.webp', 4, 4, false]].forEach(([k, f, c, r, add]) => { const t = L.load('textures/' + f); t.encoding = THREE.sRGBEncoding; A[k] = { t, c, r, add }; });
  const N = 64, P = [];
  for (let i = 0; i < N; i++) { const m = new THREE.SpriteMaterial({ transparent: true, depthWrite: false, opacity: 0, map: A.dust.t }); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 5; scene.add(sp); P.push({ sp, m, life: 0, uv: sheetUV(m) }); }
  let pi = 0;
  function emit(k, x, y, z, o) {
    const a = A[k], q = P[pi++ % N], cell = o.cell != null ? o.cell : Math.floor(Math.random() * a.c * a.r);
    if (!a.t.image) return q; q.m.map = a.t; sheetAt(q.uv, a.c, a.r, cell);
    q.m.blending = a.add ? THREE.AdditiveBlending : THREE.NormalBlending;
    q.sp.position.set(x, y, z); q.vx = o.vx || 0; q.vy = o.vy || 0; q.vz = o.vz || 0; q.g = o.g || 0; q.drag = o.drag || 0;
    q.s0 = o.s0; q.s1 = o.s1; q.life = q.L = o.life; q.op = (o.op || 1) * (k === 'dust' && inMk(S.s, 0) ? 0.3 : 1); /* swept tiles in the market hall: hardly any dust, and it read as soot */ q.rot = Math.random() * 6.28; q.vr = o.vr || 0; q.k = k;
    const dt0 = k !== 'spl'; q.m.depthTest = dt0; q.sp.renderOrder = dt0 ? 5 : 20; q.m.color.setHex(k === 'dust' ? (inMk(S.s, 0) ? 0xc8b49c : window.__todCur === 'night' ? 0x8a8070 : window.__todCur === 'gold' ? (FEEL.sun && FEEL.sun(S.s, S.x) > 0.5 ? 0xe6bf92 : 0x77747a) : 0xb09a7c) : k === 'pet' ? (window.__todCur === 'night' ? 0x8a84a0 : window.__todCur === 'gold' ? 0xf0dcc4 : 0xffffff) : 0xffffff);
    if (k === 'dust' && WETU.gWet.value > 0.3 && !inMk(S.s, 0)) { /* on a wet street nothing raises dust: the runners throw up a fine spray that catches the light and falls straight back */ q.m.color.setHex(window.__todCur === 'night' ? 0x9aaac2 : window.__todCur === 'gold' ? (FEEL.sun && FEEL.sun(S.s, S.x) > 0.5 ? 0xffe6c8 : 0xa4adba) : 0xd2dae2); q.op *= 0.5; q.life = q.L = o.life * 0.55; q.s1 *= 0.62; q.vy += 0.9; q.g = 4; }
    q.sp.visible = true; q.m.rotation = q.rot; q.sp.scale.set(o.s0, o.s0, 1); return q;
  }
  window.__pfxLow = (off, sl) => { const b = base(-1.0), q = emit('dust', b.x + b.nx * off, b.y + 0.14, b.z + b.nz * off, { cell: 2 + Math.floor(Math.random() * 4), vx: b.p.tx * S.v * 0.62 + b.nx * off * 1.4, vy: 0.35 + Math.random() * 0.3, vz: b.p.tz * S.v * 0.62 + b.nz * off * 1.4, drag: 0.8, s0: 0.3, s1: 0.9 + 0.5 * sl, life: 0.55 + Math.random() * 0.25, op: (night() ? 0.12 : 0.26) + 0.24 * sl, vr: (Math.random() - 0.5) * 1.2 }); return q; };
  let spA = 0; window.__pfxP = P; window.__pfxTick = function (dt) { if (WETU.gWet.value > 0.3 && S.state === 'run' && !(S.jy > 0) && S.v > 6 && !inMk(S.s, 0)) { spA += dt * S.v; while (spA > 1.1) { spA -= 1.1; window.__pfxLow((Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.14), clamp((S.v - 6) / 16, 0, 0.8)); } }
    for (const q of P) { if (q.life <= 0) continue; q.life -= dt; if (q.life <= 0) { q.sp.visible = false; continue; }
      const t = 1 - q.life / q.L; q.vy -= q.g * dt; const d = Math.max(0, 1 - q.drag * dt); q.vx *= d; q.vz *= d; q.vy *= q.g ? 1 : d;
      q.sp.position.x += q.vx * dt; q.sp.position.y += q.vy * dt; q.sp.position.z += q.vz * dt;
      const e = 1 - Math.pow(1 - t, 3), sc = q.s0 + (q.s1 - q.s0) * e; q.sp.scale.set(sc, sc, 1);
      q.rot += q.vr * dt; q.m.rotation = q.rot;
      q.m.opacity = q.op * (t < 0.12 ? t / 0.12 : Math.pow(1 - (t - 0.12) / 0.88, q.k === 'pet' ? 0.6 : 1.4)); if (q.k === 'pet') { const cd = q.sp.position.distanceTo(camera.position), c1 = Math.min(1, Math.max(0, (cd - 2.2) / 2.2)); q.m.opacity *= c1 * c1; /* one drifting past the lens looked like a red hat */ } }
  };
  const night = () => window.__todCur === 'night';
  function base(dz) { const p = at(Math.max(0, S.s + (dz || 0)), {}); const nx = p.tz, nz = -p.tx; return { x: p.x + nx * S.x, y: p.y, z: p.z + nz * S.x, p, nx, nz }; }
  const FX = window.__pfx = {
    puff(x, y, z, n, pw) { pw = pw || 0.7; for (let k = 0; k < n; k++) { const a = Math.random() * 6.28; emit('dust', x + Math.cos(a) * 0.3, y + 0.2, z + Math.sin(a) * 0.3, { cell: 2 + Math.floor(Math.random() * 4), vx: Math.cos(a) * 1.6 * pw, vy: 0.5 + Math.random() * 0.8, vz: Math.sin(a) * 1.6 * pw, drag: 2, s0: 0.5 * pw, s1: (1.6 + Math.random()) * pw, life: 0.7 + Math.random() * 0.4, op: night() ? 0.35 : 0.7, vr: (Math.random() - 0.5) * 0.8 }); } },
    dust(n, pw, dz) { const b = base(dz == null ? -2.4 : dz); for (let k = 0; k < n; k++) { const a = Math.random() * 6.28, r = 0.5 + Math.random() * 0.9;
      emit('dust', b.x + Math.cos(a) * r, b.y + 0.55, b.z + Math.sin(a) * r, { cell: 2 + Math.floor(Math.random() * 4), vx: Math.cos(a) * pw * 1.5 + b.p.tx * S.v * 0.25, vy: 0.4 + Math.random() * 0.6, vz: Math.sin(a) * pw * 1.5 + b.p.tz * S.v * 0.25, drag: 1.6, s0: 0.9 * pw, s1: (2.3 + Math.random() * 1.2) * pw, life: 1.0 + Math.random() * 0.6, op: night() ? 0.4 : 0.75, vr: (Math.random() - 0.5) * 0.8 }); } },
    hit(pw, side) { const b = base(0.2), sx = b.x + b.nx * (side || 0) * 1.15, sz = b.z + b.nz * (side || 0) * 1.15;
      emit('spl', sx, b.y + 1.0, sz, { cell: 3 + Math.floor(Math.random() * 3), s0: 0.5, s1: 1.1 + pw * 0.6, life: 0.42, vx: b.p.tx * S.v * 0.8, vz: b.p.tz * S.v * 0.8, vy: 0.5, vr: (Math.random() - 0.5) * 2 });
      FX.dust(Math.min(4, 1 + Math.round(pw * 2)), 0.6 + pw * 0.3, -1.6);
      if (pw > 0.7 && !night()) FX.petals(Math.round(3 + pw * 4), side); },
    sparks(x, y, z, n, pw, vx, vz) { for (let k = 0; k < n; k++) emit('spk', x + (Math.random() - 0.5) * 0.4, y + Math.random() * 0.3, z + (Math.random() - 0.5) * 0.4, { cell: Math.floor(Math.random() * 6), s0: 0.4 * pw, s1: (1.0 + Math.random() * 0.5) * pw, life: 0.2 + Math.random() * 0.08, vy: 0.6, vx: vx || 0, vz: vz || 0 }); },
    spark(left) { const b = base(-1.3), sd = left ? -0.55 : 0.55;
      emit('spk', b.x + b.nx * sd, b.y + 0.12, b.z + b.nz * sd, { cell: Math.floor(Math.random() * 6), s0: 0.35, s1: 0.75 + Math.random() * 0.4, life: 0.16, vx: b.p.tx * S.v * 0.7, vz: b.p.tz * S.v * 0.7 }); },
    petals(n, side) { const b = base(1.2); for (let k = 0; k < n; k++) { const a = (side ? side * 1.57 : 0) + (Math.random() - 0.5) * 2.4;
      emit('pet', b.x + b.nx * (side || 0) * 0.9, b.y + 1 + Math.random() * 0.8, b.z + b.nz * (side || 0) * 0.9, { vx: b.p.tx * S.v * 0.85 + b.nx * Math.sin(a) * 3, vy: 1.5 + Math.random() * 2.5, vz: b.p.tz * S.v * 0.85 + b.nz * Math.sin(a) * 3, g: 3.2, drag: 0.9, s0: 0.22, s1: 0.3, life: 1.6 + Math.random(), vr: (Math.random() - 0.5) * 7 }); } },
    shower(n) { const b = base(4); for (let k = 0; k < n; k++) emit('pet', b.x + (Math.random() - 0.5) * 6, b.y + 4 + Math.random() * 3, b.z + (Math.random() - 0.5) * 6, { vx: (Math.random() - 0.5) * 1.5 + b.p.tx * S.v * 0.6, vy: -0.3, vz: (Math.random() - 0.5) * 1.5 + b.p.tz * S.v * 0.6, g: 0.6, drag: 0.5, s0: 0.25, s1: 0.32, life: 3 + Math.random() * 1.5, vr: (Math.random() - 0.5) * 5 }); }
  };
})();





// ---------- w29: cheering finish crowd (photo cut-outs) + folk dancers on festa nights ----------
(function () {
  const F = ['cr_a0.webp', 'cr_b1.webp', 'cr_a2.webp', 'cr_b0.webp', 'cr_a3.webp', 'cr_b2.webp', 'cr_a1.webp'], cm = [], dn = [];
  let k = 0; const fest = () => window.__todCur === 'night';
  for (let ds = -34; ds < 10; ds += 5.2) for (const sd of [1, -1]) { if (Math.abs(ds) < 3) continue; const m = bb(F[k++ % F.length], 1.72 + Math.random() * 0.08, 0, 0, Math.random() < 0.5); m.userData.c = [ds + (Math.random() - 0.5) * 1.5, sd, 0.4 + Math.random() * 0.3]; m.userData.ph = Math.random() * 6.28; cm.push(m); }
  for (const [ds, sd, f, hh] of [[-14, 1, 'dn_0.webp'], [6, -1, 'dn_1.webp'], [-26, -1, 'dn_0.webp'], [-44, 1, 'c_nt_stall.webp', 2.9], [-62, -1, 'c_nt_stall.webp', 2.9]]) { const m = bb(f, hh || 1.75, 0, 0, sd < 0); m.userData.c = [ds, sd, hh ? 1.2 : 0.6]; m.userData.st = !!hh; m.userData.ph = Math.random() * 6.28; m.visible = false; dn.push(m); }
  let lastCB = -1, tA = 0;
  function place() { lastCB = CB; for (const m of cm.concat(dn)) { const [ds, sd, off] = m.userData.c, s = CB + ds, [lo, hi] = limits(Math.min(s, CB)), lat = sd > 0 ? hi + off : lo - off, p = at(s, {}); m.position.set(p.x + p.tz * lat, p.y - 0.15, p.z - p.tx * lat); m.userData.y0 = m.position.y; m.userData.s = s; } }
  window.__crowdTick = function (dt) {
    if (CB !== lastCB) place();
    const AG = window.__arches; if (AG && AG.visible) for (const m of AG.children) { if (!m.userData.own) { m.material = m.material.clone(); m.userData.own = 1; } const d = m.position.distanceTo(camera.position); m.material.opacity = Math.max(0, Math.min(1, (d - 5) / 16)) * 0.85; }
    tA += dt; const near = S.s > CB - 90 || S.state === 'done', hype = S.state === 'done' ? 1.6 : 1;
    for (const m of dn) m.visible = fest();
    if (!near) return;
    for (const m of cm) { const b = Math.abs(Math.sin(tA * 5.2 * hype + m.userData.ph)); m.position.y = m.userData.y0 + b * 0.09 * hype; }
    for (const m of dn) if (m.visible && !m.userData.st) { const b = Math.abs(Math.sin(tA * 3.6 + m.userData.ph)); m.position.y = m.userData.y0 + b * 0.16; }
  };
})();


// ---------- w30: painted reward badge on the results card ----------
{
  const c = document.getElementById('resC'), bd = document.createElement('div'); bd.id = 'resBd'; bd.innerHTML = '<b></b>'; c.insertBefore(bd, c.firstChild);
  const f0 = window.__lvResult;
  window.__lvResult = (r) => { const k = CRS[CI][4].k, img = CI === CRS.length - 1 ? 9 : k === 'F' ? 5 : r.n >= 3 ? 10 : r.n === 2 ? 2 : 0;
    bd.querySelector('b').style.backgroundImage = 'url(textures/bd_' + img + '.webp)'; bd.classList.remove('go'); f0(r); setTimeout(() => { void bd.offsetWidth; bd.classList.add('go'); blip(1047, 0.35, 0.18, 'triangle'); setTimeout(() => blip(1568, 0.4, 0.14, 'triangle'), 90); }, 400 + Math.max(1, r.n) * 320 + 150); };
}


// ---------- w31: painted night house fronts (lit windows, string lights) ----------
window.__hfNight = (() => { const NM = { chapel: 'chapel', cafe: 'tavern', winelodge: 'tavern', seafood: 'tavern', cream3: 'yellow', bakery: 'yellow' }, T = {}, day = {};
  return (on) => { const aw = window.__shops && window.__shops[1]; if (aw) aw.visible = !on; /* cafe and bakery roll their awnings in at night */ const C = window.__hfC || {}; for (const n in C) { const nb = n.split('~')[0]; if (!NM[nb]) continue; const m = C[n]; if (!day[n]) day[n] = m.map;
    if (on) { const f = NM[nb]; if (!T[f]) { T[f] = new THREE.TextureLoader().load('textures/hfn_' + f + '.webp'); T[f].encoding = day[n].encoding; T[f].wrapS = day[n].wrapS; T[f].wrapT = day[n].wrapT; T[f].anisotropy = day[n].anisotropy; T[f].repeat.copy(day[n].repeat); }
      m.map = T[f]; if (m.emissive) { m.emissive.setHex(0x8a7660); m.emissiveMap = T[f]; } } else { m.map = day[n]; if (m.emissive) { m.emissive.setHex(0x000000); m.emissiveMap = null; } } delete m.userData.e0; m.needsUpdate = true; } }; })();

// ---------- w32: Matthew's Rover 216 GSi (find it in every level, home, pier) ----------
pA.then(async () => {
  if (!(await addModel('rover')) || !(await loadProp('rover', 1.4))) return;
  const RL = 4.35; const mk = () => { const g = inst('rover'); g.scale.setScalar(RL / g.userData.size.z); return g; };
  const rv = mk(); rv.visible = false; scene.add(rv); let cur = null, key = '', got = false;
  const honk = (t0, d) => { if (!AC || window.__sfxOff) return; const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1900; const g = AC.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.2, t0 + 0.02); g.gain.setValueAtTime(0.2, t0 + d - 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d); lp.connect(g); g.connect(AC.destination); for (const f of [415, 523]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(lp); o.start(t0); o.stop(t0 + d + 0.02); } };
  const horn = () => { if (!AC) return; const t = AC.currentTime + 0.01; honk(t, 0.18); honk(t + 0.26, 0.42); };
  // floating 'ROVER' tag above the car so it is easy to spot from a distance
  const tag = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#1f4f9a'; x.strokeStyle = '#fff'; x.lineWidth = 8; const r = 26; x.beginPath(); x.moveTo(r + 6, 6); x.arcTo(250, 6, 250, 96, r); x.arcTo(250, 96, 6, 96, r); x.arcTo(6, 96, 6, 6, r); x.arcTo(6, 6, 250, 6, r); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(108, 96); x.lineTo(128, 124); x.lineTo(148, 96); x.fill(); x.fillStyle = '#fff'; x.font = '900 54px Nunito,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('ROVER', 128, 53); const tx = new THREE.CanvasTexture(c); tx.encoding = THREE.sRGBEncoding; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, depthTest: false, transparent: true, fog: false })); s.scale.set(2.4, 1.2, 1); s.renderOrder = 9; s.visible = false; scene.add(s); return s; })();
  setInterval(() => { const c = window.__rover && window.__rover.get(); if (!c || !rv.visible || S.home || S.state !== 'run') { tag.visible = false; return; } const d = c.s - S.s; tag.visible = d > 3 && d < 140; if (tag.visible) { const b = Math.sin(performance.now() / 260) * 0.25; const k = Math.max(1, d / 22); tag.scale.set(2.4 * k, 1.2 * k, 1); tag.position.set(rv.position.x, rv.position.y + 2.6 + 0.6 * k + b, rv.position.z); } }, 33);
  const pick = () => {
    const L = CB - CA, ok = (c, a, b) => c.g && c.half === CAR_HALF && c.s > a && c.s < b && !c.pier;
    return cars.find((c) => ok(c, CA + L * 0.3, CB - 45)) || cars.find((c) => ok(c, CA + 25, CB - 25)) || null;
  };
  const put = () => {
    if (cur) { cur.g.visible = true; cur.rv = false; } cur = pick(); got = false;
    if (!cur) { rv.visible = false; return; }
    cur.g.visible = false; cur.rv = true; rv.position.copy(cur.g.position); rv.rotation.copy(cur.g.rotation); rv.visible = true;
  };
  window.__rover = { put, get: () => cur, rv };
  // the pier car on the final level (A Grande Descida)
  if (GD) { const q = 1700, sd = -1, p = at(q, {}), lat = (W - CAR_W / 2 - 0.05) * sd, g = mk(); g.position.set(p.x + p.tz * lat, p.y, p.z - p.tx * lat); park(g, p, 0.12 * sd, 2.5, 4.8); scene.add(g); cars.push({ s: q, side: sd, w: CAR_W, half: CAR_HALF, g, pier: true }); window.__rover.pier = g; }
  setInterval(() => {
    const k = CA + ',' + CB; if (k !== key) { key = k; put(); }
    if (!cur) return;
    if (S.s < cur.s - 6) got = false;
    if (!got && S.state === 'run' && S.s > cur.s + 1.5 && S.s < cur.s + 20) { got = true; G.coins += 10; G.combo += 5; window.__cheer && window.__cheer(1.8); addScore(40); popText('A ROVER!  +10', '#9fd0ff', { big: 1, dur: 2800 }); horn(); if (window.__pfx) { try { __pfx.petals(); } catch (e) {} } if (navigator.vibrate) navigator.vibrate([30, 60, 30]); }
  }, 120);
});

// ---------- w34: paraglider pilots in the harness + suspension lines ----------
{ const tx = new THREE.TextureLoader().load('textures/c_pilot.webp'); tx.encoding = THREE.sRGBEncoding;
  const iv = setInterval(() => { const P = window.__paras; if (!P || !P.length || !propSrc.para) return; clearInterval(iv);
    const sz = propSrc.para.userData.size, top = propSrc.para.userData.top, hx = sz.x / 2;
    const hy = top * 0.3, pts = [];
    for (const f of [-0.92, -0.62, -0.3, 0.3, 0.62, 0.92]) { const x = f * hx, y = top * (0.86 - 0.24 * f * f); pts.push(0, hy, 0, x, y, 0); }
    const rope = wires(pts, 0x3a3a3a, 0.012);
    for (const g of P) { const k = g.userData.k || g.scale.x, sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, fog: true }));
      const h = 2.3 / k; sp.scale.set(h * 512 / 467, h, 1); sp.position.set(0, top * 0.13, 0); g.add(sp); { const rp = rope.clone(); rp.onBeforeRender = rope.onBeforeRender; g.add(rp); } }
  }, 500); }


// Picture sizes. Files on disk are saved at the size the game needs and are used as they are; only pictures packed inside 3D models are cut down, to 1024 dots a side (1536 on the toboggan and its riders).
// Up to v59 this rule cut everything to 768, so every house front was shown with a quarter of its detail. The memory for the full pictures came from sharing doubles (twinTex), one sheet per kind of sprite and no spare sizes for the sky.
// LITE: set for a week when a phone has run out of graphics memory (see 'if the graphics chip gives up'); then everything goes back to the old small size.
{ const done = new WeakSet();
  const shrink = (t, max) => { const im = t.image; if (!im || done.has(t) || t._live || (typeof HTMLCanvasElement !== "undefined" && im instanceof HTMLCanvasElement)) return; const w = im.width || 0, h = im.height || 0; if (!w || !h) return; done.add(t); if (Math.max(w, h) <= max) return; const k = max / Math.max(w, h), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); try { c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); } catch (e) { return; } t.image = c; t.needsUpdate = true; };
  const sweep = () => { const keep = new Set(), KEYS = ['map', 'emissiveMap', 'alphaMap', 'normalMap', 'roughnessMap', 'aoMap']; sled.traverse((o) => { for (const m of [].concat(o.material || [])) for (const k of KEYS) if (m[k]) keep.add(m[k]); });
    scene.traverse((o) => { for (const m of [].concat(o.material || [])) for (const k of KEYS) { const t = m[k]; if (!t || !t.image) continue; const file = !!t.image.src; if (keep.has(t)) shrink(t, 1536); else if (!file) shrink(t, LITE ? 768 : 1024); else if (LITE) shrink(t, /\/(g_|wall_|road_|plaster|wicker|runnerwood|mh_floor|pw_)/.test(t.image.src) ? 1024 : 768); } }); };
  window.__texSweep = sweep; sweep(); let n = 0; const iv = setInterval(() => { sweep(); if (++n > 40) clearInterval(iv); }, 700); setInterval(sweep, 6000); }


// w38: popup/toast layout
{ const st = document.createElement('style'); st.textContent = '@keyframes gbig{0%{transform:translateX(-50%) scale(.3) rotate(-6deg);opacity:0}12%{transform:translateX(-50%) scale(1.12) rotate(2deg);opacity:1}20%{transform:translateX(-50%) scale(1) rotate(0)}88%{transform:translateX(-50%) scale(1);opacity:1}100%{transform:translateX(-50%) translateY(-18px) scale(.92);opacity:0}}#toast{top:calc(29% + env(safe-area-inset-top))!important;font-size:16px!important;background:rgba(8,14,28,.55);padding:5px 14px;border-radius:14px;white-space:nowrap}'; document.head.appendChild(st); }



// ================= v44: the toboggan flies off the pier and splashes into the sea =================
{ const /* sea spray: torn sheets of water and hundreds of drops round a little mist (was a cartoon cloud with black outlines) */
    cnv = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); return new THREE.CanvasTexture(c); },
    cT = [0, 1, 2].map((v) => cnv(256, (g, n) => { let q = 17 + v * 91; const r = () => (q = (q * 16807 + 7) % 2147483647) / 2147483647, blob = (x, y, d, a) => { const m = g.createRadialGradient(x, y, 0, x, y, d); m.addColorStop(0, `rgba(255,255,255,${a})`); m.addColorStop(0.5, `rgba(255,255,255,${a * 0.45})`); m.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = m; g.fillRect(x - d, y - d, d * 2, d * 2); }; g.lineCap = 'round';
      blob(128, 128, 118, 0.3); for (let k = 0; k < 46; k++) { const a = r() * 6.283, d = Math.pow(r(), 0.7) * 74; blob(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 12 + r() * 26, 0.1 + r() * 0.24); }
      for (let k = 0; k < 90; k++) { const a = r() * 6.283, d = 24 + r() * 60, l = 6 + r() * 26; g.strokeStyle = `rgba(255,255,255,${0.12 + r() * 0.34})`; g.lineWidth = 0.6 + r() * 2.4 * (1 - d / 96); g.beginPath(); g.moveTo(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); g.lineTo(128 + Math.cos(a + 0.05) * (d + l), 128 + Math.sin(a + 0.05) * (d + l)); g.stroke(); }
      for (let k = 0; k < 150; k++) { const a = r() * 6.283, d = 40 + Math.pow(r(), 0.8) * 80; g.fillStyle = `rgba(255,255,255,${0.25 + r() * 0.6})`; g.beginPath(); g.arc(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 0.4 + r() * 1.7, 0, 6.283); g.fill(); } })),
    fT = cnv(512, (g, n) => { let q = 5; const r = () => (q = (q * 16807 + 7) % 2147483647) / 2147483647, m = g.createRadialGradient(256, 256, 120, 256, 256, 250); m.addColorStop(0, 'rgba(255,255,255,0)'); m.addColorStop(0.62, 'rgba(255,255,255,.12)'); m.addColorStop(0.86, 'rgba(255,255,255,.34)'); m.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = m; g.fillRect(0, 0, n, n); /* a ring of foam: thousands of fine flecks, thickest at the outer lip, broken into patches */
      for (let k = 0; k < 9000; k++) { const a = r() * 6.283, w = Math.pow(r(), 2), pt = 0.5 + 0.5 * Math.sin(a * 7 + 1.3) * Math.sin(a * 3 + w * 9), d = 238 - w * 160 - pt * 14; if (r() > 0.35 + pt * 0.65) continue; g.fillStyle = `rgba(255,255,255,${(1 - w * 0.75) * (0.14 + r() * 0.5)})`; g.beginPath(); g.ellipse(256 + Math.cos(a) * d, 256 + Math.sin(a) * d, 0.6 + r() * 3.4 * (1 - w * 0.5), 0.5 + r() * 1.5, a + 1.57 + (r() - 0.5) * 0.7, 0, 6.283); g.fill(); } }), dT = (() => { /* a water drop: a soft bright bead (was the comic star picture) */ const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(240,250,255,.8)'); gr.addColorStop(1, 'rgba(220,240,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })(); const parts = []; let F = null;
  const spr = (tex, x, y, z, sz, col) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: col || 0xffffff, transparent: true, depthWrite: false, toneMapped: false })); m.position.set(x, y, z); m.scale.setScalar(sz); scene.add(m); return m; };
  window.__pierFly = (done) => { if (!GD && !/[#,]ocean/.test(location.hash)) return done(); if (GD && S.s < N - 5) { S.pier = () => leap(done); return; } leap(done); };
  const leap = (done) => { const p = at(Math.min(S.s, N - 3), {}), x0 = p.x + p.tz * S.x, z0 = p.z - p.tx * S.x; F = { t: 0, ph: 0, x: x0, y: p.y, z: z0, fx: p.tx, fz: p.tz, vf: Math.max(9, S.v), vy: 8.5, px: sled.rotation.x, done, wy: seaL };
    if (S.pcam) F.cp = new THREE.Vector3(x0 - p.tx * 5 + p.tz * 4.4, p.y + 2.4, z0 - p.tz * 5 - p.tx * 4.4); /* carry on from exactly where the swing round the side ended */
    S.v = 0; comicSfx('whistleUp'); };
  window.__flyT = (dt) => { if (window.__seaTick) window.__seaTick(dt);
    for (let i = parts.length - 1; i >= 0; i--) { const q = parts[i]; q.t += dt; if (q.ring) { q.m.visible = q.t > 0; const u = Math.max(0, q.t / q.life); q.m.scale.setScalar(q.s0 * (1 + 2.9 * (1 - Math.pow(1 - u, 2.4)))); q.m.material.opacity = 0.95 * Math.pow(1 - u, 1.3); if (u > 1) { scene.remove(q.m); q.m.material.dispose(); parts.splice(i, 1); } continue; } q.vy -= 14 * dt; q.m.position.x += q.vx * dt; q.m.position.y += q.vy * dt; q.m.position.z += q.vz * dt; q.m.scale.setScalar(q.s0 * (1 + q.t * q.gr)); q.m.material.opacity = Math.max(0, 1 - q.t / q.life); if (q.t > q.life) { scene.remove(q.m); q.m.material.dispose(); parts.splice(i, 1); } }
    if (!F) return; F.t += dt; const sl = F.t < 0.9 ? 0.55 : 1, d = dt * sl;
    if (F.ph === 0) { F.vy -= 13 * d; F.x += F.fx * F.vf * d; F.z += F.fz * F.vf * d; F.y += F.vy * d;
      sled.position.set(F.x, F.y, F.z); F.px += (-Math.atan2(F.vy, F.vf) * 0.85 - F.px) * Math.min(1, d * 7); sled.rotation.set(F.px, Math.atan2(F.fx, F.fz), Math.sin(F.t * 4.2) * 0.1, 'YXZ'); /* nose first: up as it leaves the pier, then tipping over and down into the water, always pointing the way it flies (it used to be turned round and left backwards) */
      const cu = Math.min(1, F.t / 1.9), cw = cu * cu * (3 - 2 * cu), cb = -5 + 6.4 * cw, cs = 4.4 + 1.3 * cw, cx = F.x + F.fx * cb + F.fz * cs, cz = F.z + F.fz * cb - F.fx * cs; /* the camera swings from behind to beside them, so you see their faces as they go in */ if (!F.cp) F.cp = camera.position.clone(); F.cp.lerp(new THREE.Vector3(cx, Math.max(F.wy + 1.7, F.y + 2.4), cz), Math.min(1, dt * (1.4 + F.t * 5))); camera.position.copy(F.cp); { const q = Math.max(0, 1 - F.t * 1.1); camera.lookAt(F.x, F.y + 0.6 + 0.85 * q * q, F.z); }
      if (F.y < F.wy + 0.1) { F.ph = 1; F.t2 = 0; noiseBurst(240, 0.5, 0.55, 1.1, 'lowpass'); noiseBurst(2500, 0.6, 0.26, 0.9, 'highpass'); setTimeout(() => noiseBurst(1500, 0.5, 0.13, 1.3, 'bandpass'), 380); /* water: a deep whump, the spray, then it raining back down */
        const tint = window.__todCur === 'night' ? 0x7e92ac : 0xd4cbbd;
        for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: fT, color: tint, transparent: true, depthWrite: false, toneMapped: false })); m.position.set(F.x, F.wy + 0.1 + k * 0.03, F.z); m.rotation.y = k * 2.1; m.renderOrder = 3; m.scale.setScalar(0.01); scene.add(m); parts.push({ m, ring: 1, t: -k * 0.22, life: 2.6 + k * 0.5, s0: 1.35 - k * 0.2 }); }
        for (let k = 0; k < 44; k++) { const a = k / 44 * 6.283 + Math.random() * 0.4, up = k % 4 === 0, r = up ? Math.random() * 0.5 : 0.7 + Math.random() * 0.7, o = up ? 0.6 + Math.random() : 2.4 + Math.random() * 3.6, m = spr(cT[k % 3], F.x + Math.cos(a) * r, F.wy + 0.2, F.z + Math.sin(a) * r, 1.2, tint); m.material.rotation = Math.random() * 6.283; parts.push({ m, vx: Math.cos(a) * o, vy: up ? 9 + Math.random() * 7 : 5 + Math.random() * 6, vz: Math.sin(a) * o, t: 0, life: 1 + Math.random() * 0.7, s0: up ? 1.5 + Math.random() * 0.8 : 1.1 + Math.random() * 0.9, gr: 1.1 }); }
        for (let k = 0; k < 70; k++) { const a = Math.random() * 6.28, o = 2.5 + Math.random() * 6.5; parts.push({ m: spr(dT, F.x, F.wy + 0.5, F.z, 0.3, tint), vx: Math.cos(a) * o, vy: 7 + Math.random() * 11, vz: Math.sin(a) * o, t: 0, life: 1.6, s0: 0.07 + Math.random() * 0.17, gr: 0 }); }
        S.shake = 1.2; } }
    else { F.t2 += dt; if (F.cp) { F.cp.lerp(new THREE.Vector3(F.x + F.fx * 1.9 + F.fz * 5.4, F.wy + 2, F.z + F.fz * 1.9 - F.fx * 5.4), Math.min(1, dt * 1.8)); camera.position.copy(F.cp); } sled.position.x = F.x; sled.position.z = F.z; { const e = Math.exp(-F.t2 * 2.1); sled.position.y = F.wy - 0.54 - 0.7 * e * Math.sin(Math.min(Math.PI, F.t2 * 4.2)) + 0.07 * Math.sin(F.t2 * 3.4); sled.rotation.x = F.px * e * Math.cos(F.t2 * 4.6); sled.rotation.z = Math.sin(F.t2 * 3.1) * 0.11; } /* under for a moment, then it bobs up and floats like the basket it is */ camera.lookAt(F.x, F.wy + 0.4, F.z);
      if (F.t2 > 1.5 && F.done) { const cb = F.done; F.done = null; cb(); setTimeout(() => { F = null; }, 1200); } } };
}


// ================= v44: road details, reacting people, wall dressings, finish crowd =================
{ const hh = (n) => { const x = Math.sin(n * 91.7 + DI * 13.1) * 43758.5; return x - Math.floor(x); }, TL = new THREE.TextureLoader(), TC = {};
  const tex = (f) => TC[f] || (TC[f] = TL.load('textures/' + f));
  const asphalt = !!(DC.yl || GD), endS = GD ? 1630 : LEN - 12;
  // ---- flat details painted on the road surface (one mesh per picture)
  const DEC = asphalt ? [['rd_manhole', 1.1, 1.1], ['rd_pothole', 1.5, 1.45], ['rd_skid', 2.2, 2.1], ['rd_drain', 0.9, 0.9], ['rd_arrow', 1.0, 1.6], ['rd_boug', 1.6, 1.4]]
    : [['rd_drain', 0.9, 0.9], ['rd_jacaranda', 1.7, 1.6], ['rd_boug', 1.6, 1.4], ['rd_manhole', 1.0, 1.0], ['rd_jacaranda', 1.5, 1.4]];
  const buf = {}, a = {}, b = {}, DONE = [], WEBP = { rd_arrow: 1, rd_boug: 1, rd_jacaranda: 1, rd_skid: 1, rd_pothole: 1 } /* only the petals and paint, lifted off their old squares of paving */;
  let k = 0; for (let q = 30; q < endS; q += 12 + hh(q) * 17) { const d = DEC[k++ % DEC.length], f = d[0], w = d[1] * 1.35, L = d[2] * 1.35, arrow = f === 'rd_arrow'; if (drains.some((z) => Math.abs(z - q) < 1.2 + L / 2)) continue; /* never on top of a drain */
    const x0 = arrow ? (hh(q + 5) < 0.5 ? -1 : 1) * 1.15 : (hh(q + 1) * 2 - 1) * (W - 0.4 - w / 2); at(q - L / 2, a); at(q + L / 2, b);
    const P = (p, x) => [p.x + p.tz * x, p.y + 0.025, p.z - p.tx * x], c = [P(a, x0 - w / 2), P(a, x0 + w / 2), P(b, x0 + w / 2), P(b, x0 - w / 2)];
    if (f === 'rd_boug' || f === 'rd_jacaranda') DONE.push([q, x0, w / 2]); const r = arrow ? 0 : (hh(q + 9) * 4) | 0, U = arrow ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [[0, 1], [1, 1], [1, 0], [0, 0]], o = buf[f] || (buf[f] = { p: [], u: [] });
    for (const i of [0, 1, 2, 0, 2, 3]) { o.p.push(...c[i]); o.u.push(...U[(i + r) % 4]); } }
  for (const f in buf) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(buf[f].p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(buf[f].u, 2)); g.computeVertexNormals();
    const dm = new THREE.MeshLambertMaterial({ color: /manhole|drain/.test(f) ? 0x8c9096 : 0xffffff, map: tex(f + '.webp'), transparent: true, alphaTest: WEBP[f] ? 0.05 : 0.35, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: THREE.DoubleSide });
    const m = new THREE.Mesh(g, dm); m.renderOrder = 1; m.receiveShadow = true; scene.add(m); }
  { /* driving through fallen blossom kicks it into the air */ let last = -1; window.__decTick = () => { const s0 = last; last = S.s; if (S.state !== 'run' || S.home || s0 < 0 || S.s <= s0 || S.s - s0 > 4 || S.jy > 0.15 || S.v < 4) return; for (const [q, x, hw] of DONE) if (q > s0 && q <= S.s && Math.abs(S.x - x) < hw * 0.6 + 0.55 && window.__pfx) window.__pfx.petals(7); }; }
  // ---- pictures fixed flat against a wall, facing the road
  
  const carAt = (q, r) => typeof cars !== 'undefined' && cars.some((c) => Math.abs(c.s - q) < (c.half || 1) + r);
  const wallPic = (f, q, sd, y0, h, lat, asp) => { const p = at(q, {}), m = new THREE.Mesh(new THREE.PlaneGeometry(h * asp, h).translate(0, h / 2, 0), new THREE.MeshLambertMaterial({ map: tex(f + '.webp'), transparent: true, alphaTest: 0.45, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide }));
    m.rotation.y = Math.atan2(-sd * p.tz, sd * p.tx); m.position.set(p.x + p.tz * lat * sd, p.y + y0, p.z - p.tx * lat * sd); m.receiveShadow = true; scene.add(m); return m; };
  window.__wallPic = wallPic;
  const WD = { lamp: ['wd_lamp', 0.9, 384 / 496], balc: ['wd_balcony', 1.5, 512 / 468], azu: ['wd_azulejo', 1.0, 512 / 394], post: ['wd_post', 1.45, 512 / 393], cafe: ['wd_cafe', 2.6, 512 / 492], door: ['wd_door', 2.25, 384 / 569], shut: ['wd_shutter', 1.3, 384 / 502] };
  const run = (q, sd, half, ok) => { for (let o = -Math.ceil(half); o <= Math.ceil(half); o++) { const v = WT[sd][Math.max(0, Math.min(N, (q | 0) + o))] || 0; if (!ok(v)) return false; } return !zoneAt(q | 0) && !zoneAt((q + half) | 0) && !zoneAt((q - half) | 0) && !(typeof inMk === 'function' && inMk(q, 4)); };
  const plainW = (v) => v > 3.2 && v < 3.4, houseW = (v) => v === 0;
  // blank plain walls between houses: gates, tiles, shrine and post box, café fronts, a lamp above
  const PL = DI <= 1 ? ['door', 'azu', 'post', 'door', 'shut'] : DI <= 3 ? ['door', 'cafe', 'azu', 'post', 'shut', 'door'] : ['cafe', 'door', 'azu', 'cafe', 'post', 'shut'];
  let nW = 0; k = 0; for (let q = 30; q < endS - 6; q += 5) { for (const sd of [1, -1]) { const key = PL[k % PL.length], d = WD[key], w = d[1] * d[2]; if (!run(q, sd, w / 2 + 0.4, plainW)) continue; if ((key === 'cafe' || key === 'post' || key === 'door') && carAt(q, 3)) continue; k++;
      const y0 = key === 'azu' ? 1.2 : key === 'shut' ? 1.5 : 0; wallPic(d[0], q, sd, y0, d[1], W - 0.03, d[2]); if (key === 'door' || key === 'azu') { const L = WD.lamp; wallPic(L[0], q + (sd > 0 ? 1.1 : -1.1), sd, 2.25, 0.75, W - 0.03, L[2]); } nW++; } q += 9; }
  // house fronts: wall lamps up high, every so often
  k = 0; for (let q = 60; q < endS - 10; q += 34 + hh(q + 3) * 30) { const sd = hh(q + 7) < 0.5 ? 1 : -1; if (!run(q, sd, 1, houseW) || (typeof lowAt === 'function' && lowAt(q | 0, sd))) continue; if ((k++ % 3) === 2) continue; const d = WD.lamp; wallPic(d[0], q, sd, 2.95, d[1], W - 0.03, d[2]); nW++; }
  window.__nWall = nW;
  // ---- people who react as you shoot past
  const RP = [['tf2', 1.78], ['tf3', 1.7], ['lf1', 1.62], ['tf6', 1.8], ['tf1', 1.72], ['lf0', 1.66], ['tf5', 1.68], ['lf5', 1.68]] /* photo people, swapped for the solid ones when those arrive. They were drawings, the only cartoon figures left in a photographic street */;
  const rps = []; window.__rps = rps; k = (DI * 2) % RP.length;
  for (let q = 90 + DI * 7; q < endS - 20; q += 70 + hh(q + 11) * 55) { let sd = hh(q + 13) < 0.5 ? 1 : -1; const z = zoneAt(q | 0); if (z && z.t === 'open') sd = 1; if (carAt(q, 5) || bbs.some((m) => Math.abs((m.userData.s || -99) - q) < 5 && Math.sign(m.userData.lat || 0) === sd)) continue;
    const e = RP[k++ % RP.length], m = bb(e[0] + '.webp', e[1], q, sd * 2.36, hh(q + 17) < 0.5); m.material.color.setHex(0xd8d8d8); m.userData.soft = 1; rps.push({ m, s: q, sd, t: -1 }); }
  // ---- per frame: a hop of joy as the toboggan comes, and a step back against the wall if it comes close
  const old = window.__starFx;
  window.__starFx = (dt) => { if (old) old(dt);
    for (const r of rps) { const d = r.s - S.s; if (d > 60 || d < -20) { r.t = -1; continue; } const g = r.m.userData.rep || r.m; if (!r.g || r.g !== g) { r.g = g; r.p = g.position.clone(); r.q = at(r.s, {}); r.ry = g.rotation.y; }
      if (r.t < 0 && d < 10 && d > -2 && S.state === 'run') r.t = 0; if (r.t >= 0) r.t += dt;
      const u = Math.max(0, r.t), j = r.t < 0 ? 0 : Math.abs(Math.sin(u * 6.5)) * Math.exp(-u * 1.1), k = clamp(1 - Math.abs(d) / 5, 0, 1) * clamp((S.x * r.sd - 0.7) / 0.9, 0, 1); r.k = (r.k || 0) + (k - (r.k || 0)) * Math.min(1, dt * 9);
      g.position.set(r.p.x + r.q.tz * r.sd * r.k * 0.2, r.p.y + j * 0.2, r.p.z - r.q.tx * r.sd * r.k * 0.2); g.rotation.y = r.ry + (r.t < 0 ? 0 : Math.sin(u * 4) * 0.16 * Math.exp(-u * 0.9)); } };
}


// ================= v60: the souvenir photo =================
/* As on the real run: a photographer waits by the road, snaps you on the way past, and the print is waiting at the bottom. Taken from the riders' side, in mid-air if there is a ramp to do it on. */
{ const PW = 980, PH = 1130, R = { trig: -1, cam: 0, lat: 0, got: false, said: false, w: 0 }, shot = document.createElement('canvas'), shotW = document.createElement('canvas'); shot.width = shotW.width = PW; shot.height = shotW.height = PH; window.__souvR = R;
  const man = bb('c_pp_tourist_man.webp', 1.78, 12, 60), rig = new THREE.Group(), dark = new THREE.MeshPhongMaterial({ color: 0x24262b, specular: 0x55585f, shininess: 40 }), glass = new THREE.MeshPhongMaterial({ color: 0x0c1420, specular: 0xffffff, shininess: 120 }), box = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || dark); o.position.set(x, y, z); o.castShadow = true; rig.add(o); return o; };
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, l = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.015, 1.3, 6), dark); l.position.set(Math.sin(a) * 0.15, 0.62, Math.cos(a) * 0.15); l.rotation.set(-Math.cos(a) * 0.23, 0, Math.sin(a) * 0.23); l.castShadow = true; rig.add(l); }
  box(0.19, 0.13, 0.09, 0, 1.33, 0); box(0.08, 0.05, 0.07, 0, 1.415, 0); box(0.11, 0.07, 0.05, 0, 1.49, -0.01);
  { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.13, 20).rotateX(Math.PI / 2), dark), g = new THREE.Mesh(new THREE.CircleGeometry(0.038, 20), glass); l.position.set(0, 1.33, 0.1); g.position.set(0, 1.33, 0.167); rig.add(l, g); } rig.visible = man.visible = false; scene.add(rig);
  const fl = document.createElement('div'); fl.id = 'sflash'; document.body.appendChild(fl);
  let t0 = 1e9, c0 = -1; const busy = (s, side) => cars.some((c) => !c.dead && c.side === side && c.s + c.half > s - 7 && c.s - c.half < s + 2.5) || bbs.some((m) => m !== man && m.visible && Math.abs(m.userData.lat || 9) < W + 0.6 && Math.sign(m.userData.lat) === side && Math.abs(m.userData.s - s) < 2.2);
  const place = () => { const len = CB - CA; let best = null; c0 = CA; R.got = R.said = false; R.trig = -1; man.visible = rig.visible = false;
    const tryAt = (trig, cam, pts) => { const zn = zoneAt(cam); if (trig < CA + 60 || cam > CB - 25 || (zn && zn.pier)) return; const bend = Math.abs(at(cam, {}).k) + Math.abs(at(trig, {}).k); for (const sd of [1, -1]) if (!busy(cam, sd)) { const v = pts - Math.abs((trig - CA) / len - 0.55) * 2 - bend * 30; if (!best || v > best.v) best = { v, trig, cam, sd }; } };
    for (const r of rampList) if (!r.off) tryAt(r.s + 5.2, r.s + 11.4, 1.2); for (let q = CA + len * 0.3; q < CA + len * 0.8; q += 7) tryAt(q, q + 6, 0);
    if (!best) return; R.trig = best.trig; R.cam = best.cam; R.lat = best.sd;
    const p = at(best.cam, {}), l = best.sd * (W - 0.2), pt = at(best.cam - 0.62, {}), lt = best.sd * (W - 0.05); man.position.set(p.x + p.tz * l, p.y, p.z - p.tx * l); man.userData.s = best.cam; man.userData.lat = l; rig.position.set(pt.x + pt.tz * lt, pt.y, pt.z - pt.tx * lt); rig.rotation.y = Math.atan2(-pt.tx, -pt.tz) + best.sd * 0.3; man.visible = rig.visible = true; };
  const cp = new THREE.Vector3(), cq = new THREE.Quaternion(), face = () => { for (const m of bbs) m.rotation.y = Math.atan2(camera.position.x - m.position.x, camera.position.z - m.position.z); };
  /* one extra frame from the photographer's side, copied off the screen before anyone sees it, then the game's own view goes back exactly as it was */
  const take = (cv, x, y, z, tx, ty, tz, half) => { const f0 = camera.fov, g = window.__ghost, gv = g && g.visible, cw = Math.min(innerWidth, innerHeight * PW / PH), au = renderer.shadowMap.autoUpdate, mv = man.visible, cv0 = coinMesh.visible; let ok = true; cp.copy(camera.position); cq.copy(camera.quaternion);
    camera.position.set(x, y, z); pv.set(tx, ty, tz); camera.lookAt(pv); camera.fov = 2 * Math.atan(half / Math.max(3, camera.position.distanceTo(pv)) * innerHeight / cw) * 57.2958; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    man.visible = rig.visible = coinMesh.visible = false; if (g) g.visible = false; renderer.shadowMap.autoUpdate = false; face();
    try { drawFrame(); const c = renderer.domElement, k = c.width / innerWidth, sw = cw * k, sh = sw * PH / PW; cv.getContext('2d').drawImage(c, (c.width - sw) / 2, (c.height - sh) / 2, sw, sh, 0, 0, PW, PH); } catch (e) { ok = false; }
    renderer.shadowMap.autoUpdate = au; man.visible = rig.visible = mv; coinMesh.visible = cv0; if (g) g.visible = gv; camera.position.copy(cp); camera.quaternion.copy(cq); camera.fov = f0; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); face();
    fl.className = ''; void fl.offsetWidth; fl.className = 'go'; blip(2300, 0.03, 0.2, 'square'); setTimeout(() => blip(1500, 0.04, 0.16, 'square'), 70); return ok; };
  const snap = () => { const p = at(R.cam, {}), l = R.lat * 1.4, q = sled.position; R.got = take(shot, p.x + p.tz * l, p.y + 1.3, p.z - p.tx * l, q.x, q.y + 0.82, q.z, 1.72); };
  /* and the one nobody asked for: everybody in the air on a wipeout */
  const wreck = () => { const q = sled.position, P = []; let lead = S.s; for (const r of ragList) if (r.q && r.q.rd === r) { lead = Math.max(lead, Math.min(r.s, S.s + 9)); const p = at(r.s, {}), v = new THREE.Vector3(p.x + p.tz * r.x, p.y + r.h + 0.35, p.z - p.tx * r.x); if (v.distanceTo(q) < 10) P.push(v); } if (!P.length) return false;
    const c = new THREE.Vector3(); for (const v of P) c.addScaledVector(v, 1 / P.length); c.lerp(q, 0.12); let half = 1.7; for (const v of P) half = Math.max(half, Math.min(2.5, Math.hypot(v.x - c.x, v.z - c.z) * 0.7 + 0.8)); let best = null;
    /* eight places a photographer could stand: the one that sees the most people past the toboggan, faces first, wins. Always from above whoever flies highest and never close to anyone: a comic group shot, no view from underneath */ const top = P.reduce((m, v) => Math.max(m, v.y), q.y);
    for (const [ds, l, h] of [[5.2, 1.7, 2], [5.2, -1.7, 2], [5.4, 0, 2], [6.6, 1.2, 2.2], [6.6, -1.2, 2.2], [7.8, 0.4, 2.4], [-5, 1.7, 2.6], [-5, -1.7, 2.6]]) { const s = (ds > 0 ? lead : S.s) + ds, p = at(clamp(s, 2, LEN + 20), {}), e = new THREE.Vector3(p.x + p.tz * l, Math.max(p.y + h, top + 0.15), p.z - p.tx * l), a = new THREE.Vector3().subVectors(q, e), da = a.length(); let v = ds > 0 ? 0.7 : 0; for (const w of P) { const b = new THREE.Vector3().subVectors(w, e), db = b.length(); if (db < 3.9) v -= 2; v += db < da - 0.5 ? 1 : clamp(a.angleTo(b) / (1.05 / da), 0, 1); }
      if (cars.some((k) => !k.dead && Math.abs(k.s - s) < k.half + 1.2 && k.side * l > 0.5)) v -= 3; if (!best || v > best.v) best = { v, e }; }
    return take(shotW, best.e.x, best.e.y, best.e.z, c.x, c.y, c.z, half + 0.35); };
  window.__souv = () => { if (S.home) return; if (S.state === 'crash' && !R.w && S.crashT > 0.62) { R.w = wreck() ? 1 : 3; return; } if (S.state === 'crashed' && R.w === 1) { R.w = 2; const c = print(shotW, 'Wiped out!'); keep(c, (u) => { if (S.state !== 'crashed') return; const im = document.createElement('img'); im.id = 'ovF'; im.className = 'tap'; im.alt = 'A photo of your wipeout'; im.src = u; hud.ovBody.insertBefore(im, hud.ovBody.firstChild); im.onclick = () => view(u); }); return; }
    if (S.state !== 'run') { if (S.state === 'intro' && t0) { t0 = 0; place(); } return; } R.w = 0; if (S.time < t0 || CA !== c0) place(); t0 = S.time;
    if (R.trig < 0 || R.got) return; if (!R.said && S.s > R.trig - 24 && S.s < R.trig - 8) { R.said = true; toast('Smile for the photo!'); } if (S.s >= R.trig && S.s < R.trig + 2.5) snap(); };
  /* the print: cream paper, the photo, a line of lettering and a postmark */
  const print = (src, line) => { const W1 = 1080, H1 = 1400, c = document.createElement('canvas'), g = c.getContext('2d'), ink = '#1d2c52'; c.width = W1; c.height = H1; g.fillStyle = '#f8f1e1'; g.fillRect(0, 0, W1, H1); for (let i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? 'rgba(120,90,40,.05)' : 'rgba(255,255,255,.3)'; g.fillRect(tuH(i * 1.7) * W1, tuH(i * 3.1 + 5) * H1, 2, 2); }
    g.drawImage(src, 50, 50, PW, PH); g.strokeStyle = 'rgba(29,44,82,.35)'; g.lineWidth = 2; g.strokeRect(50, 50, PW, PH);
    g.fillStyle = ink; g.textBaseline = 'alphabetic'; g.font = '700 74px Playfair,Georgia,serif'; g.fillText(line, 52, 1282); const lv = 'Level ' + (CI + 1); g.font = '800 29px Nunito,sans-serif'; g.fillStyle = '#8d7440'; let x = 54; for (const ch of (lv + '   ' + fmt(S.time)).toUpperCase()) { g.fillText(ch, x, 1338); x += g.measureText(ch).width + 4; }
    const d = new Date(), M = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ']; g.save(); g.translate(905, 1228); g.rotate(-0.17); g.globalAlpha = 0.74; g.strokeStyle = g.fillStyle = ink; g.lineWidth = 5; for (const r of [112, 74]) { g.beginPath(); g.arc(0, 0, r, 0, 6.2832); g.stroke(); }
    g.textAlign = 'center'; g.font = '800 23px Nunito,sans-serif'; const T = 'TOBOGGAN RUN · MONTE · FUNCHAL · '; [...T].forEach((ch, i) => { g.save(); g.rotate(i / T.length * 6.2832 - 1.2); g.fillText(ch, 0, -85); g.restore(); }); g.font = '800 34px Nunito,sans-serif'; g.fillText(d.getDate() + ' ' + M[d.getMonth()], 0, 4); g.font = '800 27px Nunito,sans-serif'; g.fillText(d.getFullYear(), 0, 36);
    g.lineWidth = 4; for (let k = 0; k < 5; k++) { g.beginPath(); for (let u = 0; u <= 25; u++) { const X = -124 - u * 5.6, Y = -44 + k * 22 + Math.sin(u * 0.62) * 6; u ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); } g.restore(); return c; };
  const card = document.getElementById('resC'), th = document.createElement('button'), vw = document.createElement('div'); th.id = 'resF'; th.className = 'tap'; th.innerHTML = '<img alt="Your souvenir photo">'; card.appendChild(th); vw.id = 'snapV'; vw.innerHTML = '<img alt="Your souvenir photo"><div><button class="tap" data-a="x">Close</button><button class="tap pri" data-a="s">Save photo</button></div>'; document.body.appendChild(vw);
  let old = []; const keep = (c, f) => c.toBlob((b) => { if (!b) return; if (old.length > 3) URL.revokeObjectURL(old.shift()[0]); const u = URL.createObjectURL(b); old.push([u, b]); f(u); }, 'image/jpeg', 0.92), view = (u) => { vw.firstChild.src = u; vw.className = 'on'; blip(880, 0.12, 0.12, 'triangle'); };
  const f0 = window.__lvResult; window.__lvResult = (r) => { th.className = 'tap'; f0(r); if (R.got) keep(print(shot, 'Monte, Madeira'), (u) => { th.firstChild.src = u; th.onclick = () => view(u); setTimeout(() => { th.className = 'tap go'; blip(660, 0.12, 0.12, 'triangle'); }, 900); }); };
  vw.onclick = (e) => { const b = e.target.closest('button'); if (b && b.dataset.a === 's') { const k = old.find((o) => o[0] === vw.firstChild.src); if (!k) return; const f = new File([k[1]], 'monte-toboggan.jpg', { type: 'image/jpeg' }); if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(() => {}); else { const a = document.createElement('a'); a.href = k[0]; a.download = 'monte-toboggan.jpg'; a.click(); } return; } if (b || e.target === vw) vw.className = ''; };
}

if (S.auto) setTimeout(start, 400);
})();
