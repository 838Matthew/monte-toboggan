const TOON = /toon/.test(location.hash);
function skyTexLate(phi) {
  const c = document.createElement('canvas'); c.width = 4096; c.height = 1024; const g = c.getContext('2d');
  let gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#4f8fcf'); gr.addColorStop(1, '#b9d3ea'); g.fillStyle = gr; g.fillRect(0, 0, 4096, 512);
  gr = g.createLinearGradient(0, 512, 0, 1024); gr.addColorStop(0, '#7c9a86'); gr.addColorStop(0.5, '#3f5a36'); gr.addColorStop(1, '#2c4027'); g.fillStyle = gr; g.fillRect(0, 512, 4096, 512);
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping;
  const xc = ((phi / (Math.PI * 2)) % 1 + 1) % 1 * 4096;
  const b = new Image(); b.onload = () => { // uphill side: green terraced mountain rising above the horizon
    for (const [base, amp, col, ph] of [[70, 46, '#8fa9b4', 0.3], [44, 34, '#6f927c', 1.7], [20, 22, '#4f7650', 4.1]]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, 514); for (let x = 0; x <= 4096; x += 8) { const u = x / 4096 * Math.PI * 2; g.lineTo(x, 512 - base - amp * (0.5 + 0.5 * Math.sin(u * 3 + ph)) - amp * 0.4 * Math.sin(u * 7 + ph * 2) - amp * 0.18 * Math.sin(u * 17 + ph * 3)); } g.lineTo(4096, 514); g.fill(); }
    for (let i = 0; i < 14; i++) { const x = (i * 311 + 90) % 4096, y = 110 + (i * 53) % 190, rx = 150 + (i * 37) % 160, cg = g.createRadialGradient(x, y, 4, x, y, rx); cg.addColorStop(0, 'rgba(255,255,255,.75)'); cg.addColorStop(1, 'rgba(255,255,255,0)'); g.save(); g.translate(0, y * 0.62); g.scale(1, 0.38); g.fillStyle = cg; for (const o of [-4096, 0, 4096]) { g.translate(o, 0); g.fillRect(x - rx, y - rx, rx * 2, rx * 2); g.translate(-o, 0); } g.restore(); }
    const a = new Image(); a.onload = () => { // downhill side: Funchal, marina and the sea, horizon at eye level
      const w = 1700, k = document.createElement('canvas'); k.width = w; k.height = 1024; const q = k.getContext('2d');
      q.drawImage(a, 0, 0, a.width, a.height * 0.5, 0, 150, w, 362); q.drawImage(a, 0, a.height * 0.5, a.width, a.height * 0.5, 0, 512, w, 250);
      let m = q.createLinearGradient(0, 932, 0, 1024); m.addColorStop(0, 'rgba(46,66,40,0)'); m.addColorStop(1, 'rgba(46,66,40,1)'); q.fillStyle = '#34482c'; q.fillRect(0, 762, w, 262); m = q.createLinearGradient(0, 700, 0, 764); m.addColorStop(0, 'rgba(52,72,44,0)'); m.addColorStop(1, 'rgba(52,72,44,1)'); q.fillStyle = m; q.fillRect(0, 700, w, 64);
      q.globalCompositeOperation = 'destination-out'; q.fillStyle = '#000'; q.fillRect(0, 0, w, 170); m = q.createLinearGradient(0, 170, 0, 330); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = m; q.fillRect(0, 170, w, 160); for (const [x0, x1] of [[0, 220], [w, w - 220]]) { m = q.createLinearGradient(x0, 0, x1, 0); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = m; q.fillRect(Math.min(x0, x1), 0, 220, 1024); }
      for (const off of [-4096, 0, 4096]) g.drawImage(k, xc - w / 2 + off, 0);
      t.needsUpdate = true; };
    a.src = 'textures/view_pano.jpg'; t.needsUpdate = true; };
  b.src = 'textures/terraces.jpg';
  return t;
}
let TP = !/fp/.test(location.hash);
(() => {
'use strict';
// ---------- constants ----------
const W = 2.6;            // half road width (m)
const WALL_H = 2.4;
const LEN = 1800;         // course length (m)
const EXTRA = 80;
const SEED = 7;
const P = buildPath(SEED, LEN, EXTRA);
const CRS = [['Monte Gardens', 0, 430, 0.8], ['Caminho do Monte', 420, 1000, 0.95], ['Marina View', 990, 1800, 1.05], ['The Full Descent', 0, 1800, 1.0], ['Carreiro Challenge', 0, 1800, 1.25]];
let CI = 0, CA = 0, CB = 430;
const { N, px, py, pz, tx, tz, ka, rnd, R } = P;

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

const LD = { n: 0, tot: 30, tex: 1 }; const ldTick = () => { LD.n++; const b = document.getElementById('ldb'); if (b) b.style.width = Math.min(96, 6 + LD.n / LD.tot * 90) + '%'; };
THREE.DefaultLoadingManager.onStart = () => { LD.tex = 1; }; THREE.DefaultLoadingManager.onLoad = () => { LD.tex = 0; };
// ---------- renderer / scene ----------
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const maxAniso = renderer.capabilities.getMaxAnisotropy();
const scene = new THREE.Scene();
const HAZE = 0xcfd9e0;
scene.fog = new THREE.Fog(HAZE, 60, 1100);
{
  const c = document.createElement('canvas'); c.width = 4; c.height = 256;
  const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#5f9bd0'); gr.addColorStop(0.55, '#a9cbe6'); gr.addColorStop(1, '#e6e2d6');
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  scene.background = new THREE.CanvasTexture(c);
}
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(1900, 24, 16), new THREE.MeshBasicMaterial({ map: skyTexLate(Math.atan2((px[N] - px[0]) * 0.64 + (pz[N] - pz[0]) * 0.77, (pz[N] - pz[0]) * 0.64 - (px[N] - px[0]) * 0.77) + (+(location.hash.match(/ph=([-\d.]+)/) || [0, 0])[1])), side: THREE.BackSide, fog: false, depthWrite: false })); skyDome.renderOrder = -1; scene.add(skyDome);
const camera = new THREE.PerspectiveCamera(72, 1, 0.05, 2500);
camera.rotation.order = 'YXZ';
scene.add(camera);

scene.add(new THREE.HemisphereLight(0xe6f1ff, 0xb9a88c, 0.8));
if (TOON) { scene.fog = new THREE.Fog(0xbfe6ff, 70, 420); }
const sun = new THREE.DirectionalLight(0xfff1d8, 1.3);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
const sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 34; sc.bottom = -34; sc.near = 1; sc.far = 160;
sun.shadow.bias = -0.0006;
scene.add(sun); scene.add(sun.target);
const SUN_DIR = new THREE.Vector3(0.55, 0.78, 0.3).normalize();

// ---------- procedural textures (PLACEHOLDER quality) ----------
function tex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = maxAniso;
  return t;
}
const grey = (v) => `rgb(${v | 0},${(v * 0.98) | 0},${(v * 0.95) | 0})`;
function speckle(g, w, h, n, amt) {
  for (let i = 0; i < n; i++) {
    const v = Math.random() < 0.5 ? 0 : 255;
    g.fillStyle = `rgba(${v},${v},${v},${Math.random() * amt})`;
    g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
}
const flatTex = (c) => { const k = document.createElement('canvas'); k.width = k.height = 8; const g = k.getContext('2d'); g.fillStyle = c; g.fillRect(0, 0, 8, 8); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, 0, 8, 1); g.fillRect(0, 0, 1, 8); const t = new THREE.CanvasTexture(k); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; return t; };
const imgTex = (u) => { if (TOON) return flatTex(u.includes('road') ? '#34343d' : u.includes('stone') ? '#c9b79a' : u.includes('roof') ? '#e0663a' : '#ffffff'); const t = new THREE.TextureLoader().load(u); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = maxAniso; return t; };
const stoneTex = imgTex('textures/stone.jpg'), plCream = imgTex('textures/plaster_cream.jpg'), plOchre = imgTex('textures/plaster_ochre.jpg'), plTerra = imgTex('textures/plaster_terra.jpg'), facadeTex = imgTex('textures/facade.jpg'), foliageTex = imgTex('textures/foliage.jpg'), skyTex = imgTex('textures/sky.jpg'), roadTex = imgTex('textures/road_basalt.jpg'), canopyTex = imgTex('textures/canopy.jpg'), bougTex = imgTex('textures/boug.jpg'), wBasalt = imgTex('textures/wall_basalt.jpg'), viewTex = imgTex('textures/funchal.jpg'), roofImg = imgTex('textures/roof.jpg'), wBlocks = imgTex('textures/wall_blocks.jpg'), wMossy = imgTex('textures/wall_mossy.jpg'), wRubble = imgTex('textures/wall_rubble.jpg'), wAzul = imgTex('textures/wall_azulejo.jpg'), plY = imgTex('textures/pl_yellow.jpg'), plP = imgTex('textures/pl_pink.jpg'), plG = imgTex('textures/pl_green.jpg'), plB = imgTex('textures/pl_blue.jpg'), plW = imgTex('textures/pl_white.jpg'), kerbTex = imgTex('textures/road_kerb.jpg'), plinthTex = imgTex('textures/wall_plinth.jpg'), fTex = ['f_white', 'f_blue', 'f_pink', 'f_yellow'].map((n) => imgTex('textures/' + n + '.jpg'));
roadTex.repeat.set(1.4, 1.4); const basaltMat = new THREE.MeshLambertMaterial({ map: wBasalt, side: THREE.DoubleSide }), viewMat = new THREE.MeshBasicMaterial({ map: viewTex, side: THREE.DoubleSide, color: 0xc4c8cc });
const M = (map, extra) => new THREE.MeshLambertMaterial(Object.assign({ map, side: THREE.DoubleSide }, extra || {}));
const wallMats = [M(wRubble), M(plW), M(plY), M(plP), M(plG), M(plB), M(wAzul), M(plCream)];
const mossyMat = M(wMossy), blocksMat = M(wBlocks), grassMat = M(canopyTex, { color: 0xa9c08a }), slopeMat = M(canopyTex, { color: 0x7f9a68 }), kerbMat = M(kerbTex, { color: 0xd0d0d0 });
const roadMat = TOON ? M(roadTex) : M(roadTex, { color: 0xb4b4bc });
const winTex = tex(256, 384, (g, w, h) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); speckle(g, w, h, 1200, 0.1);
  const shut = ['#4f6b4a', '#6b4a3a', '#46566b'];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const x = 22 + c * 80, y = 50 + r * 76, sc = shut[(r + c) % 3];
    g.fillStyle = '#2d3646'; g.fillRect(x, y, 34, 52); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x + 3, y + 3, 12, 20);
    g.fillStyle = sc; g.fillRect(x - 14, y, 12, 52); g.fillRect(x + 36, y, 12, 52);
    g.fillStyle = '#c9c3b4'; g.fillRect(x - 3, y + 52, 40, 5);
  }
});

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
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.frustumCulled = false; scene.add(mesh);
  }
  buckets.clear();
}
// road
strip(bucket(roadMat), 0, N, (i) => {
  const nx = tz[i], nz = -tx[i];
  return [px[i] + nx * W, py[i], pz[i] + nz * W, W * 2 / 3, i / 3,
          px[i] - nx * W, py[i], pz[i] - nz * W, 0, i / 3];
});
const zones = [{ a: 0, b: 200, t: 'garden' }, { a: 262, b: 345, t: 'open' }, { a: 430, b: 520, t: 'open' }, { a: 640, b: 725, t: 'open' }, { a: 850, b: 920, t: 'open' }, { a: 1000, b: 1090, t: 'open' }, { a: 1240, b: 1325, t: 'open' }, { a: 1480, b: 1570, t: 'open' }, { a: 1690, b: 1775, t: 'open' }];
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
const wallH = (i, side) => { const z = zoneAt(i); if (!z) return WALL_H; if (z.t === 'garden') return 1.35; return z.side === side ? 0.95 : WALL_H; };
// kerbs
for (const side of [1, -1]) strip(bucket(kerbMat), 0, N, (i) => { const nx = tz[i] * side, nz = -tx[i] * side; return [px[i] + nx * (W - 0.34), py[i] + 0.05, pz[i] + nz * (W - 0.34), i / 1.3, 0.4, px[i] + nx * W, py[i] + 0.09, pz[i] + nz * W, i / 1.3, 0.62]; });
// street edges: house fronts stand directly on the street; low walls at gardens and viewpoints; planted walls between houses
const lowAt = (i, side) => { const z = zoneAt(i); return !!(z && (z.t === 'garden' || z.side === side)); };
const WT = { 1: new Float32Array(N + 2), '-1': new Float32Array(N + 2) }, extraTrees = [];
{
  const fMats = fTex.map((t) => M(t)), gCols = [0xf0f0ec, 0xd3dfe6, 0xe9c4bd, 0xe6c878], gMats = gCols.map((c) => M(plW, { color: c }));
  const roofMat = M(roofImg), plinthMats = [0xffffff, 0xf6e6b8, 0xf3cfc6, 0xd9e6ee].map((c) => M(plinthTex, { color: c }));
  const quad = (b, P, U) => { const n = b.p.length / 3; for (let k = 0; k < 4; k++) { b.p.push(P[k][0], P[k][1], P[k][2]); b.u.push(U[k][0], U[k][1]); } b.i.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); };
  const DEP = 7, hm = (n) => M(imgTex('textures/h_' + n + '.jpg')), HD = [{ m: fMats[0], h: 10.4, w: 11, g: 0 }, { m: fMats[3], h: 10.4, w: 11, g: 3 }, { m: hm('white'), h: 7.1, w: 8, g: 0 }, { m: hm('blue'), h: 7.2, w: 8, g: 1 }, { m: hm('pink'), h: 7, w: 8, g: 2 }, { m: hm('yellow'), h: 6.9, w: 8, g: 3 }, { m: hm('cottage'), h: 4.5, w: 5, g: 0 }, { m: hm('shop'), h: 4.6, w: 6, g: 0 }, { m: hm('chapel'), h: 6.6, w: 7, g: 0, nf: 1 }, { m: hm('garage'), h: 4.7, w: 5, g: 0 }, { m: hm('gate'), h: 4.6, w: 5, g: 0 }, { m: hm('shrine'), h: 4.6, w: 5, g: 0, nf: 1 }, { m: hm('white'), h: 7.1, w: 8, g: 0 }, { m: hm('yellow'), h: 6.9, w: 8, g: 3 }, { m: hm('pink'), h: 7, w: 8, g: 2 }];
  for (const side of [1, -1]) {
    const P = (i, lat, y) => [px[i] + tz[i] * side * lat, y, pz[i] - tx[i] * side * lat];
    const wall = (m, i0, i1, hOf, capM) => {
      strip(bucket(m), i0, i1, (i) => { const hh = hOf(i), a = P(i, W, py[i] - 0.3), b = P(i, W, py[i] + hh); return [a[0], a[1], a[2], i / 2.6, 0, b[0], b[1], b[2], i / 2.6, m.userData.fit ? 1 : hh / 2.6]; });
      strip(bucket(capM), i0, i1, (i) => { const hh = hOf(i), a = P(i, W - 0.07, py[i] + hh + 0.02), b = P(i, W + 0.5, py[i] + hh + 0.02); return [a[0], a[1], a[2], i / 2, 0, b[0], b[1], b[2], i / 2, 0.22]; });
      strip(bucket(capM), i0, i1, (i) => { const hh = hOf(i), a = P(i, W - 0.07, py[i] + hh + 0.02), b = P(i, W - 0.07, py[i] + hh - 0.12); return [a[0], a[1], a[2], i / 2, 0.1, b[0], b[1], b[2], i / 2, 0]; });
      for (let i = i0; i <= i1; i++) WT[side][i] = hOf(i);
    };
    let i = 0;
    while (i < N - 2) {
      if (lowAt(i, side)) {
        let j = i; while (j < N - 2 && lowAt(j, side)) j++;
        const zz = zoneAt(i), g = zz.t === 'garden', m = g ? mossyMat : basaltMat, i0 = Math.max(0, i - 1), i1 = Math.min(N - 1, j + 1), hOf = (q) => (g ? (q < 30 ? 0.36 : 1.35) : 0.95);
        wall(m, i0, i1, hOf, blocksMat);
        strip(bucket(m), i0, i1, (q) => { const a = P(q, W + 0.5, py[q] + hOf(q)), b = P(q, W + 0.5, py[q] - 2.5); return [a[0], a[1], a[2], q / 2.6, 1, b[0], b[1], b[2], q / 2.6, 0]; });
        const a = g ? (side < 0 ? 5 : 16) : 3, ya = g ? -0.15 : -1.3, vd = clamp((i1 - i0) * 1.5, 130, 300);
        strip(bucket(g ? grassMat : slopeMat), i0, i1, (q) => { const A = P(q, W + 0.4, py[q] + ya), B = P(q, W + a, py[q] + ya - (g ? 0.2 : 0.6)); return [A[0], A[1], A[2], q / 6, 0, B[0], B[1], B[2], q / 6, a / 6]; });
        strip(bucket(slopeMat), i0, i1, (q) => { const A = P(q, W + a, py[q] + ya - (g ? 0.2 : 0.6)), B = P(q, W + 34, py[q] - 19); return [A[0], A[1], A[2], q / 8, 0, B[0], B[1], B[2], q / 8, 3]; });
        i = j; continue;
      }
      const hd = HD[(rnd() * HD.length) | 0]; let step = hd.w; for (let q = 1; q <= step; q++) if (lowAt(i + q, side)) { step = q; break; }
      const i0 = i, i1 = Math.min(i + step, N - 1);
      if (step < hd.w * 0.75 || rnd() < 0.1) {
        // planted garden wall between houses
        const pm = plinthMats[(rnd() * 4) | 0], m = rnd() < 0.5 ? pm : wallMats[rnd() < 0.5 ? 0 : 6]; pm.userData.fit = true; const H = 3.3;
        wall(m, i0, i1, () => H, blocksMat);
        strip(bucket(slopeMat), i0, i1, (q) => { const A = P(q, W + 0.45, py[q] + H - 0.25), B = P(q, W + 9, py[q] + H + 0.4); return [A[0], A[1], A[2], q / 6, 0, B[0], B[1], B[2], q / 6, 1.5]; });
        strip(bucket(slopeMat), i0, i1, (q) => { const A = P(q, W + 9, py[q] + H + 0.4), B = P(q, W + 9, py[q] - 6); return [A[0], A[1], A[2], q / 6, 0, B[0], B[1], B[2], q / 6, 1.5]; });
        for (const ie of [i0, i1]) quad(bucket(slopeMat), [P(ie, W + 0.45, py[ie] - 3), P(ie, W + 9, py[ie] - 3), P(ie, W + 0.45, py[ie] + H - 0.2), P(ie, W + 9, py[ie] + H + 0.4)], [[0, 0], [1.5, 0], [0, 1], [1.5, 1]]);
        for (let q = i0 + 2; q < i1 - 1; q += 4) extraTrees.push({ s: q, side, off: R(1.6, 5), sc: R(0.6, 1.0), dy: H });
      } else {
        const ti = hd.g, top = py[(i0 + i1) >> 1] + hd.h, flip = hd.nf ? false : rnd() < 0.5;
        strip(bucket(hd.m), i0, i1, (q) => { let u = (q - i0) / (i1 - i0); if (flip) u = 1 - u; const a = P(q, W, py[q] - 0.25), b = P(q, W, top); return [a[0], a[1], a[2], u, 0, b[0], b[1], b[2], u, 1]; });
        strip(bucket(roofMat), i0, i1, (q) => { const a = P(q, W - 0.25, top - 0.12), b = P(q, W + DEP * 0.6, top + 2.4); return [a[0], a[1], a[2], q / 3, 0, b[0], b[1], b[2], q / 3, 1.6]; });
        for (const ie of [i0, i1]) { const b = bucket(gMats[ti]); quad(b, [P(ie, W, py[ie] - 3), P(ie, W + DEP, py[ie] - 3), P(ie, W, top), P(ie, W + DEP, top)], [[0, 0], [2, 0], [0, 3], [2, 3]]); quad(b, [P(ie, W, top), P(ie, W + DEP * 0.6, top), P(ie, W, top), P(ie, W + DEP * 0.6, top + 2.4)], [[0, 0], [1, 0], [0, 0], [1, 0.8]]); }
      }
      i += step;
    }
  }
  flush();
}

let palmDepth = null;
// ---------- trees (Monte gardens) + bougainvillea ----------
{
  const trees = [];
  for (const z of zones) if (z.t === 'garden') for (const side of [1, -1]) { let q = z.a + 4; while (q < z.b) { if (side > 0 || (rnd() < 0.3 && q > 40)) trees.push({ s: q, side, off: side > 0 ? R(2.5, 12) : R(1.4, 3.2), sc: side > 0 ? R(0.8, 1.5) : R(0.5, 0.8), dy: 0 }); q += R(6, 11); } }
  for (const t of extraTrees) trees.push(t);
  const d = new THREE.Object3D(), c = new THREE.Color();
  { const TT = [['palm.png', 0.77, 9.5], ['t_jac.png', 0.9, 7.5], ['t_plane.png', 0.72, 10.5], ['palm.png', 0.77, 10], ['t_dragon.png', 0.98, 5.5], ['t_cyp.png', 0.21, 9], ['p_fern.png', 0.99, 4.6], ['p_clump.png', 1.12, 7.5]].map((a) => { const pt = new THREE.TextureLoader().load('textures/' + a[0]); pt.encoding = THREE.sRGBEncoding; return { w: a[1], h: a[2], m: new THREE.MeshLambertMaterial({ map: pt, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xffffff }), d: new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: pt, alphaTest: 0.5 }) }; });
    const pg = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0); let ti = 0;
    for (const t of trees) { const p = at(t.s, {}), lat = (W + t.off) * t.side, T = TT[(ti++ * 5 + (t.s | 0)) % TT.length], h = T.h * t.sc;
      const g = new THREE.Group(); for (let k = 0; k < 2; k++) { const m = new THREE.Mesh(pg, T.m); m.scale.set(h * T.w, h, 1); m.rotation.y = k * Math.PI / 2 + t.s; m.castShadow = true; m.customDepthMaterial = T.d; g.add(m); }
      g.position.set(p.x + p.tz * lat, p.y + (t.dy || 0) - 0.4, p.z - p.tx * lat); scene.add(g); } }
  const bg = []; for (let q = 8; q < LEN; q += R(4, 10)) for (const side of [1, -1]) if (rnd() < 0.35) bg.push({ s: q, side });
  const bm = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshLambertMaterial({ map: bougTex, color: 0xffffff }), bg.length);
  const pk = [0xc2185b, 0xe0457b, 0xb0267f];
  bg.forEach((b, k) => { const p = at(b.s, {}), lat = W * b.side, hh = WT[b.side][b.s | 0] || -60; d.position.set(p.x + p.tz * lat, p.y + hh + 0.15, p.z - p.tx * lat); const sc = R(0.3, 0.65); d.scale.set(sc * 1.6, sc * 0.7, sc * 1.1); d.rotation.set(0, rnd() * 6, 0); d.updateMatrix(); bm.setMatrixAt(k, d.matrix); bm.setColorAt(k, c.setHSL(0.92, 0.25, 0.75 + rnd() * 0.2)); });
  bm.castShadow = true; bm.frustumCulled = false; scene.add(bm);
}

// ---------- power lines ----------
{
  const pts = [];
  for (let s = 40; s < N - 10; s += 65) {
    const p = at(s, {});
    const nx = p.tz, nz = -p.tx;
    for (let w = 0; w < 3; w++) {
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
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x1e1e1e })); l.frustumCulled = false; scene.add(l);
}

// ---------- drains (bump strips) ----------
const drains = [];
{
  let s = 45;
  while (s < LEN - 20) { drains.push(s); s += R(34, 70); }
  const geo = new THREE.BoxGeometry(0.45, 0.03, W * 2);
  const im = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ color: 0x2a2a2c }), drains.length);
  const d = new THREE.Object3D();
  drains.forEach((s, k) => {
    const p = at(s, {}); d.position.set(p.x, p.y + 0.02, p.z); d.rotation.set(0, Math.atan2(-p.tz, p.tx), 0); d.updateMatrix(); im.setMatrixAt(k, d.matrix);
  });
  im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
}

// ---------- parked cars ----------
const CAR_W = 1.7, CAR_HALF = 2.2;
const carGroups = [];
const cars = [];
{
  const colours = [0xa13b2e, 0x2f4d6b, 0xd9d6cf, 0x3a3d40, 0x6b7a63, 0xb8a46a];
  const bodyG = new THREE.BoxGeometry(4.2, 0.75, CAR_W), cabG = new THREE.BoxGeometry(2.2, 0.62, CAR_W - 0.12);
  const wheelG = new THREE.CylinderGeometry(0.32, 0.32, 0.25, 10); wheelG.rotateX(Math.PI / 2);
  const glass = new THREE.MeshLambertMaterial({ color: 0x232a30 }), tyre = new THREE.MeshLambertMaterial({ color: 0x151515 });
  let s = 110;
  while (s < LEN - 60) {
    const side = rnd() < 0.5 ? -1 : 1;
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

// ---------- start / finish gantry ----------
function gantry(s, label) {
  const p = at(s, {}), nx = p.tz, nz = -p.tx, phi = Math.atan2(-p.tz, p.tx);
  const c = document.createElement('canvas'); c.width = 512; c.height = 96;
  const g = c.getContext('2d'); g.fillStyle = '#1b1b1d'; g.fillRect(0, 0, 512, 96);
  for (let i = 0; i < 32; i++) for (let j = 0; j < 6; j++) { g.fillStyle = (i + j) % 2 ? '#f2f2f2' : '#1b1b1d'; g.fillRect(i * 16, j * 16, 16, 16); }
  const t = new THREE.CanvasTexture(c);
  const banner = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.9, W * 2), new THREE.MeshBasicMaterial({ map: t }));
  banner.position.set(p.x, p.y + 5.2, p.z); banner.rotation.y = phi; scene.add(banner);
  const postG = new THREE.BoxGeometry(0.25, 5.4, 0.25), pm = new THREE.MeshLambertMaterial({ color: 0xeeeeee });
  for (const sd of [1, -1]) { const m = new THREE.Mesh(postG, pm); m.position.set(p.x + nx * sd * (W + 0.1), p.y + 2.7, p.z + nz * sd * (W + 0.1)); scene.add(m); }
}
gantry(LEN, 'finish');

// ---------- hillside, Funchal, sea ----------
const seaY = py[N] - 45;
const samp = []; for (let j = 0; j < N; j += 3) samp.push(j);
function terrainH(x, z) { let h = 1e9; for (const j of samp) { const v = py[j] - 9 - 0.55 * Math.hypot(px[j] - x, pz[j] - z); if (v < h) h = v; } return h; }
let shipSpot = null;
{
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let j = 0; j < N; j += 5) { x0 = Math.min(x0, px[j]); x1 = Math.max(x1, px[j]); z0 = Math.min(z0, pz[j]); z1 = Math.max(z1, pz[j]); }
  const PAD = 480, CELL = 16; x0 -= PAD; z0 -= PAD; x1 += PAD; z1 += PAD;
  const nx = Math.ceil((x1 - x0) / CELL) + 1, nz = Math.ceil((z1 - z0) / CELL) + 1;
  const pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), dm = new Float32Array(nx * nz), H = new Float32Array(nx * nz);
  const idx = [], c = new THREE.Color();
  for (let gz = 0; gz < nz; gz++) for (let gx = 0; gx < nx; gx++) {
    const x = x0 + gx * CELL, z = z0 + gz * CELL; let h = 1e9, d0 = 1e9;
    for (const j of samp) { const d = Math.hypot(px[j] - x, pz[j] - z); const v = py[j] - 9 - 0.55 * d; if (v < h) h = v; if (d < d0) d0 = d; }
    h += (Math.sin(x * 0.021) * Math.cos(z * 0.017) + Math.sin(x * 0.05 + z * 0.043) * 0.5) * 3;
    const k = gz * nx + gx; H[k] = h; dm[k] = d0; pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
    const rel = h - seaY, t = Math.random();
    if (rel < 3) c.setHex(0xc9b88f); else c.setHSL(0.24 - Math.min(rel, 200) * 0.0003 - t * 0.04, 0.32, 0.3 + t * 0.07);
    col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
    if (gx > 0 && gz > 0) { idx.push(k - nx - 1, k - nx, k - 1, k - nx, k, k - 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  const tm = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); tm.frustumCulled = false;
  // houses
  const hs = [];
  for (let gz = 1; gz < nz - 1; gz++) for (let gx = 1; gx < nx - 1; gx++) {
    const k = gz * nx + gx; if (H[k] < seaY + 4 || dm[k] < 24 || rnd() > 0.4) continue;
    hs.push({ x: pos[k * 3] + R(-5, 5), z: pos[k * 3 + 2] + R(-5, 5), y: H[k], w: R(7, 13), d: R(7, 12), h: R(5, 9), a: rnd() * 6.28 });
  }
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const bm = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ color: 0xffffff }), hs.length), rm = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ color: 0xffffff }), hs.length);
  const d = new THREE.Object3D(), cc = new THREE.Color(), pal = [0xf1ece0, 0xe8dcc2, 0xe3c196, 0xe6b9a2, 0xf6f3ea], rp = [0xb5532f, 0xa84a2a, 0xc0603a];
  hs.forEach((hh, k) => {
    d.position.set(hh.x, hh.y + hh.h / 2 - 2, hh.z); d.rotation.set(0, hh.a, 0); d.scale.set(hh.w, hh.h + 4, hh.d); d.updateMatrix(); bm.setMatrixAt(k, d.matrix); bm.setColorAt(k, cc.setHex(pal[(rnd() * pal.length) | 0]));
    d.position.y = hh.y + hh.h + 0.4; d.scale.set(hh.w + 0.8, 0.9, hh.d + 0.8); d.updateMatrix(); rm.setMatrixAt(k, d.matrix); rm.setColorAt(k, cc.setHex(rp[(rnd() * 3) | 0]));
  });
  
  // ship spot: deep water cell nearest the start of the course
  let bd = 1e9; for (let gz = 0; gz < nz; gz += 2) for (let gx = 0; gx < nx; gx += 2) { const k = gz * nx + gx; if (H[k] < seaY - 12) { const dd = Math.hypot(pos[k * 3] - px[0], pos[k * 3 + 2] - pz[0]); if (dd < bd && dd > 300) { bd = dd; shipSpot = [pos[k * 3], pos[k * 3 + 2]]; } } }
}
{
  const m = new THREE.Mesh(new THREE.PlaneGeometry(14000, 14000), new THREE.MeshBasicMaterial({ color: 0x2f78a6 }));
  m.rotation.x = -Math.PI / 2; m.position.set(px[N] * 0.5, seaY, pz[N] * 0.5);
  if (shipSpot) {
    const g = new THREE.Group(), hull = new THREE.MeshLambertMaterial({ color: 0xf4f4f1 }), dark = new THREE.MeshLambertMaterial({ color: 0x1d2b3a });
    const bx = (w, h, dd, mat, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), mat); o.position.set(x, y, z); g.add(o); };
    bx(190, 14, 30, dark, 0, 7, 0); bx(180, 26, 28, hull, 0, 27, 0); bx(90, 10, 22, hull, 10, 45, 0); bx(14, 12, 10, new THREE.MeshLambertMaterial({ color: 0xc33 }), -30, 56, 0);
    g.position.set(shipSpot[0], seaY, shipSpot[1]); g.rotation.y = 0.9;
  }
}

// ---------- cable cars (Funchal to Monte, overhead) ----------
const cabins = [];
{
  const A = at(8, {}), B = at(1580, {});
  const ax = A.x, ay = A.y + 24, az = A.z, bx = B.x, by = B.y + 36, bz = B.z;
  const len = Math.hypot(bx - ax, by - ay, bz - az), ux = (bx - ax) / len, uy = (by - ay) / len, uz = (bz - az) / len;
  const sx = -uz, sz = ux; // sideways
  const pts = [];
  for (const off of [-1.4, 1.4]) pts.push(ax + sx * off, ay, az + sz * off, bx + sx * off, by, bz + sz * off);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  scene.add(Object.assign(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x2a2a2a })), { frustumCulled: false }));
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
  { const ld = new THREE.TextureLoader(), cm2 = new THREE.MeshBasicMaterial({ map: ld.load('textures/cabin.png'), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xd0d0d0, fog: false });
    for (const c of cabins) { while (c.g.children.length) c.g.remove(c.g.children[0]); const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 6.6).translate(0.5, -3.1, 0), cm2); c.g.add(m); } }
  var CC = { ax, ay, az, ux, uy, uz, len, sx, sz };
}
function updateCabins(time) {
  for (const c of cabins) {
    let u = (c.t0 + c.dir * time * 5 / CC.len) % 1; if (u < 0) u += 1;
    c.g.position.set(CC.ax + CC.ux * CC.len * u + CC.sx * c.off, CC.ay + CC.uy * CC.len * u, CC.az + CC.uz * CC.len * u + CC.sz * c.off);
    c.g.rotation.y = Math.atan2(camera.position.x - c.g.position.x, camera.position.z - c.g.position.z);
  }
}

// ---------- first-person rig (PLACEHOLDER shapes) ----------
const rig = new THREE.Group(); camera.add(rig);
const wicker = new THREE.MeshLambertMaterial({ color: 0x9c6c3c }), wickerD = new THREE.MeshLambertMaterial({ color: 0x6f4a26 });
const trouser = new THREE.MeshLambertMaterial({ color: 0xe9e6dc }), shoe = new THREE.MeshLambertMaterial({ color: 0x5a3a22 });
const white = new THREE.MeshLambertMaterial({ color: 0xf1f1ec }), skin = new THREE.MeshLambertMaterial({ color: 0xc89472 });
const rope = new THREE.MeshLambertMaterial({ color: 0xcdb98a });
function box(w, h, d, m, x, y, z) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); rig.add(o); return o; }
// basket (modelled on reference photos: low rectangular willow box, grey-brown wooden rim, floral cushions, straps)
const wickTex = tex(256, 256, (g, w, h) => {
  g.fillStyle = '#3d3026'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 16) { g.fillStyle = (x / 16) % 2 ? '#5a4833' : '#4a3a2a'; g.fillRect(x + 1, 0, 14, h); }
  for (let y = 0; y < h; y += 10) for (let x = 0; x < w; x += 16) {
    const over = ((x / 16) + (y / 10)) % 2 === 0, v = 95 + Math.random() * 55;
    if (over) { g.fillStyle = `rgb(${v},${v * 0.82 | 0},${v * 0.6 | 0})`; g.fillRect(x - 3, y + 1, 22, 8); }
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x - 3, y + 9, 22, 1);
  }
  speckle(g, w, h, 1200, 0.12);
});
const woodTex = tex(128, 128, (g, w, h) => {
  g.fillStyle = '#7b6a55'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '40,30,20' : '170,150,125'},${Math.random() * 0.25})`; g.fillRect(0, Math.random() * h, w, 1 + Math.random() * 2); }
  speckle(g, w, h, 400, 0.2);
});
const floralTex = tex(128, 128, (g, w, h) => {
  g.fillStyle = '#efe6d8'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) {
    const x = Math.random() * w, y = Math.random() * h, k = Math.random();
    g.fillStyle = k < 0.45 ? '#c5322b' : k < 0.7 ? '#e0a63a' : '#6f9a54';
    g.beginPath(); g.ellipse(x, y, 5 + Math.random() * 7, 3 + Math.random() * 5, Math.random() * 3, 0, 6.3); g.fill();
  }
});
function wm(tx, rx, ry, base) { const t = tx.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshLambertMaterial({ map: t, color: base || 0xffffff }); }
const wickM = (rx, ry) => wm(wickTex, rx, ry), woodM = wm(woodTex, 1, 1, 0xd9a066), floralM = wm(floralTex, 1.2, 1.2), strap = new THREE.MeshLambertMaterial({ color: 0x3b2a1e }), metal = new THREE.MeshLambertMaterial({ color: 0x2a2a2a });
const TOP = -0.47;
// wicker walls: front + two sides (outer and inner face visible)
box(1.3, 0.5, 0.05, wickM(3, 1.2), 0, TOP - 0.25, -1.1);
box(0.05, 0.5, 1.5, wickM(3.5, 1.2), -0.64, TOP - 0.25, -0.35);
box(0.05, 0.5, 1.5, wickM(3.5, 1.2), 0.64, TOP - 0.25, -0.35);
// wooden rim frame
box(1.38, 0.06, 0.12, woodM, 0, TOP, -1.1);
box(0.05, 0.04, 1.62, woodM, -0.67, TOP, -0.3);
box(0.05, 0.04, 1.62, woodM, 0.67, TOP, -0.3);
// leather straps and corner brackets
for (const x of [-0.42, 0.42]) box(0.05, 0.52, 0.07, strap, x, TOP - 0.25, -1.12);
for (const x of [-0.66, 0.66]) box(0.08, 0.08, 0.14, metal, x, TOP + 0.02, -1.1);
// floral seat bolsters either side of the seat
box(0.14, 0.3, 0.7, floralM, -0.53, TOP + 0.1, -0.5);
box(0.14, 0.3, 0.7, floralM, 0.53, TOP + 0.1, -0.5);
// seat cushion edge visible at the bottom of the view
box(1.0, 0.1, 0.5, floralM, 0, TOP - 0.1, 0.35);
// legs + feet
const legL = box(0.09, 0.08, 0.85, trouser, -0.17, -0.5, -0.55), legR = box(0.09, 0.08, 0.85, trouser, 0.17, -0.5, -0.55);
box(0.11, 0.08, 0.26, shoe, -0.17, -0.5, -1.05); box(0.11, 0.08, 0.26, shoe, 0.17, -0.5, -1.05);
// carreiro forearms + ropes
const arms = [];
for (const sd of [-1, 1]) {
  const grp = new THREE.Group(); grp.position.set(sd * 0.82, -0.22, -0.3); rig.add(grp);
  const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.9, 8), white); fore.rotation.x = Math.PI / 2 + 0.12; fore.position.set(sd * 0.04, 0.07, 0.55); grp.add(fore);
  const hand = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), skin); grp.add(hand);
  const rp = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.8, 5), rope);
  rp.position.set(sd * -0.15, -0.1, -0.38); rp.rotation.set(Math.PI / 2 - 0.3, 0, sd * -0.35); grp.add(rp);
  arms.push(grp);
}
// small vertical offset so rig seems fixed in the sledge
rig.position.y = -0.02;

// ---------- sparks ----------
const SPN = 90;
const sparkPos = new Float32Array(SPN * 3).fill(-9999), sparkVel = new Float32Array(SPN * 3), sparkLife = new Float32Array(SPN);
const sparkGeo = new THREE.BufferGeometry(); sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
const sparkPts = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ color: 0xffb040, size: 0.09, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
sparkPts.frustumCulled = false; scene.add(sparkPts);
let sparkIdx = 0;
function spark(x, y, z, vx, vy, vz) {
  const i = sparkIdx++ % SPN;
  sparkPos[i * 3] = x; sparkPos[i * 3 + 1] = y; sparkPos[i * 3 + 2] = z;
  sparkVel[i * 3] = vx; sparkVel[i * 3 + 1] = vy; sparkVel[i * 3 + 2] = vz; sparkLife[i] = 0.35 + Math.random() * 0.3;
}
function updateSparks(dt) {
  for (let i = 0; i < SPN; i++) {
    if (sparkLife[i] <= 0) { sparkPos[i * 3 + 1] = -9999; continue; }
    sparkLife[i] -= dt; sparkVel[i * 3 + 1] -= 9 * dt;
    sparkPos[i * 3] += sparkVel[i * 3] * dt; sparkPos[i * 3 + 1] += sparkVel[i * 3 + 1] * dt; sparkPos[i * 3 + 2] += sparkVel[i * 3 + 2] * dt;
  }
  sparkGeo.attributes.position.needsUpdate = true;
}

// ---------- splinters ----------
const SLN = 140;
const slPos = new Float32Array(SLN * 3).fill(-9999), slVel = new Float32Array(SLN * 3), slLife = new Float32Array(SLN), slGnd = new Float32Array(SLN);
const slGeo = new THREE.BufferGeometry(); slGeo.setAttribute('position', new THREE.BufferAttribute(slPos, 3));
const slPts = new THREE.Points(slGeo, new THREE.PointsMaterial({ color: 0xa8743c, size: 0.2, depthWrite: false, fog: false })); slPts.frustumCulled = false; scene.add(slPts);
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
const BGM = new Audio(); BGM.loop = true; BGM.volume = 0.45; BGM.preload = 'auto'; BGM.addEventListener('loadedmetadata', () => (BGM.ok = true)); BGM.addEventListener('error', () => (BGM.ok = false)); BGM.src = 'audio/ride.mp3';
const BGM2 = new Audio(); BGM2.loop = true; BGM2.volume = 0.6; BGM2.preload = 'auto'; BGM2.addEventListener('loadedmetadata', () => (BGM2.ok = true)); BGM2.src = 'audio/menu.mp3';
function setMusic(ride) { const a = ride ? BGM : BGM2, b = ride ? BGM2 : BGM; if (!b.paused) b.pause(); if (a.ok && a.paused) { if (ride) a.currentTime = 0; a.play().catch(() => {}); } }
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
  if (!AC) return; const t = AC.currentTime, s = AC.createBufferSource(); s.buffer = A.buf; s.loop = true;
  const f = AC.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq; f.Q.value = q; const g = AC.createGain();
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); s.connect(f); f.connect(g); g.connect(AC.destination); s.start(t, Math.random()); s.stop(t + dur + 0.02);
}
function footstep() { noiseBurst(500 + Math.random() * 300, 1.2, 0.35, 0.07); noiseBurst(120, 1, 0.3, 0.09, 'lowpass'); }
function crunch(vol) { noiseBurst(2200, 0.7, 0.5 * vol, 0.22, 'highpass'); noiseBurst(700, 0.8, 0.5 * vol, 0.35); }
function thump(vol, noisy) {
  if (!AC) return; const t = AC.currentTime;
  const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.2);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.3);
  if (noisy) {
    const s = AC.createBufferSource(); s.buffer = A.buf; const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    const g2 = AC.createGain(); g2.gain.setValueAtTime(vol * 0.8, t); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    s.connect(f); f.connect(g2); g2.connect(AC.destination); s.start(t); s.stop(t + 0.2);
  }
}

// ---------- input ----------
const inp = { l: 0, r: 0, b: 0, sw: 0, p: 0, d: 0 };
const stick = document.createElement('div');
stick.style.cssText = 'position:fixed;width:150px;height:150px;margin:-75px 0 0 -75px;border-radius:50%;border:2px solid rgba(255,255,255,.55);background:rgba(255,255,255,.08);pointer-events:none;display:none;z-index:6';
stick.innerHTML = '<div style="position:absolute;left:50%;top:6px;transform:translateX(-50%);font:11px system-ui;color:#fff;opacity:.8">PUSH</div><div style="position:absolute;left:50%;bottom:6px;transform:translateX(-50%);font:11px system-ui;color:#fff;opacity:.8">BRAKE</div><div class="k" style="position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 2px 8px #0008"></div>';
document.body.appendChild(stick); const knob = stick.querySelector('.k');
function hold(el, key, plain) {
  let x0 = 0, y0 = 0;
  const on = (e) => { e.preventDefault(); if (plain) { inp[key] = 1; el.classList.add('on'); } else { x0 = e.clientX; y0 = e.clientY; inp.act = 1; stick.style.left = x0 + 'px'; stick.style.top = y0 + 'px'; stick.style.display = 'block'; knob.style.transform = ''; } try { el.setPointerCapture(e.pointerId); } catch (_) {} };
  const mv = (e) => { if (plain || !inp.act) return; let dx = clamp(e.clientX - x0, -70, 70), dy = clamp(e.clientY - y0, -70, 70); const dz = (v) => Math.sign(v) * Math.max(0, Math.abs(v) - 8) / 62;
    inp.sw = clamp(dz(dx), -1, 1) * -1; inp.b = dy > 28 ? 1 : 0; inp.p = dy < -28 ? 1 : 0; knob.style.transform = `translate(${dx * 0.7}px,${dy * 0.7}px)`; };
  const off = () => { if (plain) { inp[key] = 0; el.classList.remove('on'); return; } inp.act = 0; inp.sw = 0; inp.b = 0; inp.p = 0; stick.style.display = 'none'; };
  el.addEventListener('pointerdown', on); el.addEventListener('pointermove', mv);
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => el.addEventListener(n, off));
}
hold(document.getElementById('padL'), 'l'); hold(document.getElementById('padR'), 'r'); 
const keys = {};
addEventListener('keydown', e => { keys[e.code] = 1; if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowDown'].includes(e.code)) e.preventDefault(); if (S.state === 'ready' && (e.code === 'Space' || e.code === 'Enter')) start(); else if (S.state === 'crashed' && e.code === 'Enter') resume(); });
addEventListener('keyup', e => { keys[e.code] = 0; });
['gesturestart', 'contextmenu'].forEach(n => addEventListener(n, e => e.preventDefault()));

// ---------- state ----------
const S = { state: 'ready', s: 0, x: 0, vx: 0, v: 0, time: 0, hits: 0, steer: 0, bumpY: 0, bumpV: 0, roll: 0, shake: 0, scrape: false, brake: false,
  yaw: 0, pitch: 0, nextDrain: 0, ax: 0, energy: 1, recover: 0, pushing: false, hp: 100, cp: 0, drift: false, diff: 1, crashT: 0, crashRoll: 0, spin: 0, penalty: 0, best: null, auto: /auto/.test(location.hash) };
try { S.best = parseFloat(localStorage.getItem('monte-best')) || null; } catch (_) {}
const $ = (id) => document.getElementById(id);
const hud = { time: $('time'), kmh: $('kmh'), bar: $('bar'), toast: $('toast'), ov: $('ov'), ovTitle: $('ovTitle'), ovBody: $('ovBody'), go: $('go'), hp: $('hpf'), eL: $('edgeL'), eR: $('edgeR'), en: $('en') };
let toastT = 0;
function toast(m) { hud.toast.textContent = m; hud.toast.style.opacity = 1; toastT = 1.1; }
const fmt = (t) => { const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); };

function reset() {
  if (window.__gReset) window.__gReset(); Object.assign(S, { fin: false, finT: 0, wipes: 0, introT: 0, s: CA + 12, x: 0, vx: 0, v: 0, time: 0, hits: 0, steer: 0, bumpY: 0, bumpV: 0, roll: 0, shake: 0, scrape: false, nextDrain: 0, ax: 0, energy: 1, recover: 0, pushing: false, hp: 100, cp: 0, drift: false, crashT: 0, crashRoll: 0, spin: 0, penalty: 0 });
  const p = at(12); S.yaw = Math.atan2(-p.tx, -p.tz); S.pitch = 0;
}
function start() {
  audioInit(); setMusic(true); reset(); S.home = false; $('toHome').style.display = 'none'; hud.ov.classList.add('played'); hud.ov.classList.remove('home'); { const m = location.hash.match(/s=(\d+)/); if (m) { S.s = +m[1]; } } hud.ov.classList.add('hide'); if (/s=\d+/.test(location.hash) || S.auto || !TP) { S.state = 'run'; S.v = 5; toast('Go!'); } else { S.state = 'intro'; S.introT = 0; S.v = 0; }
}
document.querySelectorAll('#diff button').forEach(b => b.addEventListener('click', () => { S.diff = parseFloat(b.dataset.d); document.querySelectorAll('#diff button').forEach(x => x.classList.toggle('sel', x === b)); }));
$('mute').addEventListener('click', () => { MUS.on = !MUS.on; BGM.muted = BGM2.muted = !MUS.on; $('mute').textContent = MUS.on ? '♪' : '–'; });
hud.go.addEventListener('click', () => { if (S.state === 'crashed') resume(); else start(); });
function finish() {
  LS('mtRuns', LS('mtRuns') + 1); LS('mtCoins', LS('mtCoins') + G.coins); applyCust(); S.state = 'done'; S.fin = true; S.finT = 0; S.v = Math.min(S.v, 10); popText('CHEGADA!', '#ffd35a'); confettiStart(); [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => blip(f, 0.45, 0.2, 'triangle'), i * 140));
  const stars = S.wipes === 0 && S.hits <= 2 ? 3 : S.wipes <= 1 ? 2 : 1;
  let line = 'Time ' + fmt(S.time) + ' · ' + S.hits + ' hard hit' + (S.hits === 1 ? '' : 's'); const bk = 'mtT' + CI, pb = LS(bk);
  if (!pb || S.time < pb) { LS(bk, S.time.toFixed(2)); line += pb ? '\nNew best! (was ' + fmt(pb) + ')' : '\nFirst time set!'; } else line += '\nBest ' + fmt(pb);
  if (stars > LS('mtS' + CI)) LS('mtS' + CI, stars); let unl = ''; if (CI + 1 < CRS.length && LS('mtUnl') < CI + 1) { LS('mtUnl', CI + 1); unl = '\n🔓 New course: ' + CRS[CI + 1][0]; }
  if (window.__gFinish) window.__gFinish();
  setTimeout(() => { hud.ovTitle.style.color = '#ffd35a'; hud.ovTitle.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars); hud.ovBody.textContent = 'Livramento reached!\n' + line + '\nScore ' + G.score + ' · best ' + G.best + '\n+' + G.coins + ' coins banked · wallet ' + LS('mtCoins') + unl + (LS('mtRuns') === 5 ? '\nOutfits unlocked!' : LS('mtRuns') === 10 ? '\nToboggan styles unlocked!' : ''); hud.go.textContent = 'Ride again'; hud.ov.classList.remove('hide'); S.state = 'ready'; setMusic(false); $('toHome').style.display = ''; }, 5200);
}

// ---------- physics ----------
const tmp = {};
function limits(s) {
  let hi = W - 0.65, lo = -(W - 0.65);
  for (const c of cars) {
    const ds = Math.abs(s - c.s); if (ds > c.half + 1.6) continue;
    const t = clamp((c.half + 1.5 - ds) / 1.5, 0, 1), lim = W - c.w - 0.6;
    if (c.side > 0) hi = hi - t * (hi - lim); else lo = lo + t * (-lim - lo);
  }
  return [lo, hi];
}
function step(dt) {
  const p = at(S.s, tmp);
  // input
  let l = inp.l || keys.ArrowLeft || keys.KeyA, r = inp.r || keys.ArrowRight || keys.KeyD, b = inp.b || keys.Space || keys.ArrowDown || keys.KeyS;
  if (S.auto) { // simple autopilot for testing
    const ahead = at(S.s + 14, {}); const kk = Math.abs(ahead.k) + Math.abs(p.k);
    b = S.v > 15 && kk > 0.05 ? 1 : 0; const want = -S.x * 0.9 - S.vx * 0.5 - (p.k + ahead.k) * 10 * (S.v / 16);
    l = want > 0.15 ? 1 : 0; r = want < -0.15 ? 1 : 0;
  }
  const target = clamp((l ? 1 : 0) - (r ? 1 : 0) + (inp.sw || 0), -1, 1);
  S.steer += (target - S.steer) * Math.min(1, dt * 4.5);
  S.brake = !!b;
  const pu = (inp.p || keys.ShiftLeft || keys.KeyW) && !b && S.energy > 0.02;
  S.pushing = !!pu;
  S.energy = clamp(S.energy + (pu ? -0.4 : 0.12) * dt, 0, 1);
  S.recover = Math.max(0, S.recover - dt);
  // longitudinal
  const gf = (2.4 + 1.2 * clamp((S.s - CA) / (CB - CA), 0, 1)) * S.diff;
  const dr = false; S.drift = !!dr;
  let a = 9.8 * p.slope * gf - 0.3 - 0.0075 * S.v * S.v - (dr ? 0.5 : 0);
  if (b && S.v > 0.1) a -= 11;
  if (S.scrape) a -= 2.4;
  if (pu) a += 7; if (S.recover > 0) a += 5 * Math.min(1, S.recover);
  S.v = Math.max(0, S.v + a * dt);
  if (S.v < 0.8 && !b && p.slope > 0.02) S.v += 1.0 * dt; // carreiros give it a push when it stalls
  // lateral
  const grip = Math.min(1, S.v / 3);
  const cent = (dr ? 0.5 : 0.62) * S.v * S.v * p.k;
  const ax = cent + (dr ? 10 : 11.5) * S.steer * grip - 0.5 * S.x;
  S.ax += (ax - S.ax) * Math.min(1, dt * 8);
  S.vx += ax * dt; S.vx *= Math.exp(-(dr ? 0.45 : 2.2 + (b ? 1.2 : 0)) * dt);
  S.x += S.vx * dt;
  S.s += S.v * dt; S.time += dt; gameplay(dt);
  // walls / cars
  const [lo, hi] = limits(S.s); S.scrape = false;
  if (S.x > hi) { S.x = hi; if (S.vx > 0) hit(S.vx, 1); S.scrape = S.v > 0.5; }
  if (S.x < lo) { S.x = lo; if (S.vx < 0) hit(-S.vx, -1); S.scrape = S.v > 0.5; }
  if (S.brake && S.v > 4 && Math.random() < 0.5) { const cp = at(S.s, tmp2), nx = cp.tz, nz = -cp.tx, sd = Math.floor(S.time * 2) % 2 ? 0.55 : -0.55;
    spark(cp.x + nx * (S.x + sd) - cp.tx * 1.3, cp.y + 0.05, cp.z + nz * (S.x + sd) - cp.tz * 1.3, -cp.tx * S.v * 0.15 + (Math.random() - 0.5), 0.8 + Math.random() * 1.5, -cp.tz * S.v * 0.15 + (Math.random() - 0.5)); }
  if (S.scrape && S.v > 2) { // sparks
    const cp = at(S.s, tmp2); const side = S.x > 0 ? 1 : -1, nx = cp.tz, nz = -cp.tx;
    for (let k = 0; k < 2; k++) spark(cp.x + nx * (S.x + side * 0.55) + cp.tx * 0.5, cp.y + 0.15, cp.z + nz * (S.x + side * 0.55) + cp.tz * 0.5,
      -cp.tx * S.v * 0.3 + (Math.random() - 0.5) * 2 - nx * side * 1.0, 1 + Math.random() * 2.5, -cp.tz * S.v * 0.3 + (Math.random() - 0.5) * 2 - nz * side * 1.0);
    S.shake = Math.max(S.shake, 0.25);
  }
  // checkpoints
  if (S.s - CA >= (S.cp + 1) * 300 && S.cp < 5) { S.cp++; S.hp = Math.min(100, S.hp + 20); toast('Checkpoint · +20 health'); }
  if (S.scrape && S.v > 3) damage(1.6 * dt * S.diff);
  // drains
  while (S.nextDrain < drains.length && S.s >= drains[S.nextDrain]) {
    S.nextDrain++; const q = clamp(S.v / 16, 0.2, 1.4);
    S.bumpV += 1.8 * q; S.v *= 0.985; S.vx += (Math.random() - 0.5) * 0.5 * q; thump(0.35 * q, false);
  }
  // camera spring
  S.bumpV += (-170 * S.bumpY - 13 * S.bumpV) * dt; S.bumpY += S.bumpV * dt;
  S.shake = Math.max(0, S.shake - dt * 1.2);
  if (S.s >= CB && S.state === 'run') finish();
}
const tmp2 = {};
function damage(d) { S.hp = Math.max(0, S.hp - d * 2.3); if (S.hp <= 0 && S.state === 'run') crash(); }
function crash() {
  S.state = 'crash'; S.crashT = 0; S.spin = 9; S.shake = 1; thump(1, true); crunch(1); S.wipes++; S.lostC = Math.min(G.coins, Math.max(5, Math.ceil(G.coins * 0.3))); G.coins -= S.lostC; if (S.lostC && window.__coinScatter) window.__coinScatter(S.lostC); if (S.lostC) setTimeout(() => popText('−' + S.lostC + ' coins', '#ff6a5a'), 500);
  splinters(40, 1.6);
  if (window.__launchAll) window.__launchAll(1);
  toast('WIPEOUT!');
}
function hit(speed, side) {
  if (window.__gHit) window.__gHit();
  const loss = Math.min(0.35, 0.04 + speed * 0.045);
  S.v *= 1 - loss; S.recover = 1.6; S.vx = -side * speed * 0.25;
  if (speed > 2 && window.__stumble && S.state === 'run') window.__stumble();
  if (speed > 1.2) { damage(speed * speed * 1.1 * S.diff); splinters(Math.min(24, 4 + speed * 4), 0.6 + speed * 0.2); crunch(Math.min(1, speed * 0.25)); S.hits++; S.shake = Math.min(1, 0.4 + speed * 0.12); S.bumpV += 1.2; thump(Math.min(0.9, 0.3 + speed * 0.15), true); toast(speed > 3 ? 'Hard hit!' : 'Scrape'); }
}


// ---------- gameplay juice: coins, boost pads, near misses, combo score ----------
const G = { score: 0, combo: 0, comboT: 0, boost: 0, coins: 0, best: 0, lastS: 0 };
try { G.best = +localStorage.getItem('mtBest') || 0; } catch (_) {}
const coinList = [], padList = [];
{
  const gm = new THREE.CylinderGeometry(0.27, 0.27, 0.05, 20); gm.rotateX(Math.PI / 2); const coinT = new THREE.TextureLoader().load('textures/coin0.png'); coinT.encoding = THREE.sRGBEncoding; const coinF = new THREE.MeshBasicMaterial({ map: coinT, color: 0xfff0c8 });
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
  window.__coinFx = (dt) => { for (const f of flyC) { if (f.t > 3.4) { if (f.m.visible) f.m.visible = false; continue; } f.t += dt; f.vy -= 19 * dt; const q = f.m.position; q.x += f.vx * dt; q.y += f.vy * dt; q.z += f.vz * dt; if (q.y < f.gy + 0.27) { q.y = f.gy + 0.27; if (f.vy < -2.5) blip(2100, 0.05, 0.03, 'triangle'); f.vy = Math.abs(f.vy) * 0.58; f.vx *= 0.82; f.vz *= 0.82; } f.m.rotation.y += dt * 13; f.m.visible = f.t < 2.2 || Math.floor(f.t * 14) % 2 === 0; } };
  var coinMesh = new THREE.InstancedMesh(gm, [new THREE.MeshLambertMaterial({ color: 0xffc23a, emissive: 0x7a4a00 }), coinF, coinF], coinList.length); coinMesh.frustumCulled = false; scene.add(coinMesh);
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 128; const g = cv.getContext('2d');
  g.fillStyle = 'rgba(255,140,30,.0)'; g.fillRect(0, 0, 64, 128);
  for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(255,${170 + i * 25},60,${0.95 - i * 0.2})`; g.beginPath(); g.moveTo(32, 12 + i * 38); g.lineTo(60, 44 + i * 38); g.lineTo(46, 44 + i * 38); g.lineTo(32, 28 + i * 38); g.lineTo(18, 44 + i * 38); g.lineTo(4, 44 + i * 38); g.closePath(); g.fill(); }
  const pm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide });
  for (let q = 120; q < LEN - 60; q += 150) {
    const p = at(q, {}), x = [-1.1, 0, 1.1][((q / 150) | 0) % 3]; if (cars.find((c) => Math.abs(c.s - q) < c.half + 4)) continue;
    const m = decal(new THREE.PlaneGeometry(1.7, 4), pm, q, x);
    scene.add(m); padList.push({ s: q, x, used: false, m });
  }
}

function decal(geo, material, sq, lat, yaw) {
  const p = at(sq, {}), n = new THREE.Vector3(p.tz, 0, -p.tx), f = new THREE.Vector3(p.tx, -p.slope, p.tz).normalize(), up = new THREE.Vector3().crossVectors(f, n).normalize();
  const m = new THREE.Mesh(geo, material); const b = new THREE.Matrix4().makeBasis(n, f, up); m.quaternion.setFromRotationMatrix(b); if (yaw) m.rotateZ(yaw);
  m.position.set(p.x + p.tz * lat, p.y, p.z - p.tx * lat).addScaledVector(up, 0.045); m.renderOrder = 2; return m;
}
{
  const ldr = new THREE.TextureLoader(), mk2 = (u) => new THREE.MeshBasicMaterial({ map: ldr.load(u), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, side: THREE.DoubleSide, color: 0xcfcfcf });
  const mh = mk2('textures/manhole.png'), gr = mk2('textures/grate.png');
  for (let q = 55; q < LEN - 20; q += 83) { if (cars.find((c) => Math.abs(c.s - q) < c.half + 3)) continue; scene.add(decal(new THREE.PlaneGeometry(1.0, 1.0), mh, q, ((q * 7) % 3) - 1.2, q)); }
  for (let q = 95; q < LEN - 20; q += 61) { const sd = (q / 61) % 2 ? 1 : -1; scene.add(decal(new THREE.PlaneGeometry(1.1, 0.75), gr, q, sd * (W - 0.8), 0)); }
}
const gs = document.createElement('div'); gs.style.cssText = 'position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translateX(-50%);z-index:6;text-align:center;color:#fff;font:800 28px system-ui;text-shadow:0 2px 8px #000a;pointer-events:none;transition:transform .12s';
gs.innerHTML = '<div id="gsv">0</div><div id="gsm" style="font-size:14px;color:#ffd35a"></div>'; document.body.appendChild(gs);
const gsv = gs.querySelector('#gsv'), gsm = gs.querySelector('#gsm');
const gstyle = document.createElement('style'); gstyle.textContent = '@keyframes gpop{0%{transform:translate(-50%,0) scale(.6);opacity:0}20%{transform:translate(-50%,-10px) scale(1.25);opacity:1}100%{transform:translate(-50%,-70px) scale(1);opacity:0}}'; document.head.appendChild(gstyle);
function popText(t, col) { const d = document.createElement('div'); d.textContent = t; d.style.cssText = `position:fixed;left:50%;top:38%;z-index:6;font:900 30px system-ui;color:${col || '#ffd35a'};text-shadow:0 3px 10px #000b;pointer-events:none;animation:gpop .9s ease-out forwards`; document.body.appendChild(d); setTimeout(() => d.remove(), 950); }
function blip(f, d, v, type) { if (!AC) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.5, t + d * 0.7); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02); }
const mult = () => Math.min(8, 1 + Math.floor(G.combo / 5));
function addScore(n) { G.score += n * mult(); gsv.textContent = G.score; gs.style.transform = 'translateX(-50%) scale(1.15)'; setTimeout(() => { gs.style.transform = 'translateX(-50%)'; }, 110); gsm.textContent = G.combo > 2 ? 'x' + mult() + ' · combo ' + G.combo : ''; }
window.__gReset = () => { G.score = 0; G.combo = 0; G.boost = 0; G.coins = 0; gsv.textContent = '0'; gsm.textContent = ''; coinList.forEach((c) => { c.taken = false; c.dx = 0; }); padList.forEach((p) => (p.used = false)); G.lastS = 0; };
window.__gResume = () => { G.combo = 0; G.boost = 0; coinList.forEach((c) => { if (c.s > S.s) c.taken = false; }); padList.forEach((p) => { if (p.s > S.s) p.used = false; }); G.lastS = S.s; };
window.__gHit = () => { if (G.combo > 3) popText('COMBO LOST', '#ff7a6a'); G.combo = 0; gsm.textContent = ''; };
window.__gFinish = () => { if (G.score > G.best) { G.best = G.score; try { localStorage.setItem('mtBest', G.best); } catch (_) {} } };
const cdummy = new THREE.Object3D(), gcn = document.createElement('div'); gcn.style.cssText = 'font:800 16px system-ui;color:#ffd35a;text-shadow:0 1px 4px #000;transition:transform .1s;margin-top:2px'; gs.appendChild(gcn);
function gameplay(dt) {
  G.comboT -= dt; if (G.comboT <= 0 && G.combo > 0) { G.combo = 0; gsm.textContent = ''; }
  if (G.boost > 0) { G.boost -= dt; if (S.v < 38) S.v += 12 * dt; S.shake = Math.max(S.shake, 0.15); }
  // coins
  for (let i = 0; i < coinList.length; i++) {
    const c = coinList[i]; const near = Math.abs(c.s - S.s) < 90;
    if (c.taken && c.tk < 0.3) { c.tk += dt; const p = at(S.s, tmp2); cdummy.position.set(p.x + p.tz * S.x, p.y + 1.0 + c.tk * 7, p.z - p.tx * S.x); cdummy.rotation.set(0, S.time * 30, 0); const k = 1 + c.tk * 2.5; cdummy.scale.set(k, k, k); cdummy.updateMatrix(); coinMesh.setMatrixAt(i, cdummy.matrix); c.vis = true; continue; }
    if (c.taken || !near) { if (c.vis) { cdummy.scale.set(0, 0, 0); cdummy.updateMatrix(); coinMesh.setMatrixAt(i, cdummy.matrix); c.vis = false; } continue; }
    if (S.state === 'run' && Math.abs(c.s - S.s) < 5.5 && Math.abs(c.x + (c.dx || 0) - S.x) < 1.6) c.dx = (c.dx || 0) + (S.x - c.x - (c.dx || 0)) * Math.min(1, dt * 8);
    const cx = c.x + (c.dx || 0), p = at(c.s, tmp2); cdummy.position.set(p.x + p.tz * cx, p.y + 0.75 + Math.sin(S.time * 4 + c.ph) * 0.08, p.z - p.tx * cx); cdummy.rotation.set(0, Math.atan2(p.tx, p.tz) + S.time * 4 + c.ph, 0); cdummy.scale.set(1, 1, 1); cdummy.updateMatrix(); coinMesh.setMatrixAt(i, cdummy.matrix); c.vis = true;
    if (S.state === 'run' && Math.abs(c.s - S.s) < 1.6 && Math.abs(cx - S.x) < 1.05) { c.taken = true; c.tk = 0; G.coins++; G.combo++; G.comboT = 3.2; addScore(10); const f0 = 700 + Math.min(G.combo, 14) * 55; blip(f0, 0.14, 0.12); setTimeout(() => blip(f0 * 1.5, 0.16, 0.1), 55); for (let k = 0; k < 3; k++) spark(cdummy.position.x, cdummy.position.y, cdummy.position.z, (Math.random() - 0.5) * 3, 2 + Math.random() * 2, (Math.random() - 0.5) * 3); gcn.style.transform = 'scale(1.45)'; setTimeout(() => (gcn.style.transform = ''), 110); if (G.combo % 5 === 0) popText('x' + mult() + ' COMBO!', '#7dffb0'); }
  }
  if (gcn.__n !== G.coins) { gcn.__n = G.coins; gcn.textContent = '● ' + G.coins; }
  coinMesh.instanceMatrix.needsUpdate = true;
  // boost pads
  for (const pd of padList) if (!pd.used && S.state === 'run' && Math.abs(pd.s - S.s) < 1.8 && Math.abs(pd.x - S.x) < 1.05) { pd.used = true; G.boost = 1.4; S.v = Math.min(36, S.v + 5); S.bumpV += 1.5; addScore(25); popText('BOOST!', '#ffb13a'); blip(220, 0.5, 0.18, 'sawtooth'); }
  // near misses on parked cars
  for (const c of cars) if (!c.nm && G.lastS < c.s && S.s >= c.s && S.state === 'run') { c.nm = true; const lim = W - c.w - 0.6, edge = c.side * lim, gap = c.side > 0 ? edge - S.x : S.x - edge; if (gap < 0.55 && gap > -0.05 && S.recover <= 0) { G.combo += 2; G.comboT = 3.2; addScore(50); popText('CLOSE CALL!', '#ffd35a'); blip(900, 0.25, 0.14, 'triangle'); } }
  G.lastS = S.s;
}

// ---------- camera ----------
const pv = new THREE.Vector3();

// ---------- third-person sled with riders and pushers (stylised) ----------
const sled = new THREE.Group(); sled.scale.setScalar(1.1); scene.add(sled);
const mat = (c) => new THREE.MeshLambertMaterial({ color: c });
const cWhite = mat(0xf6f3ea), cSkin = mat(0xe0a47c), cStraw = mat(0xe3c46a), cRibbon = mat(0xb02a2a), cBasket = mat(0xc08a4a), cWood = mat(0x7a4f2a), cRed = mat(0xd0394a), cBlue = mat(0x2f6fbd), cDark = mat(0x3a2a22), cHair = mat(0x4a3020), cBlond = mat(0xd9b46a);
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
const bbT = {}, pylM = [], finBB = [];
function bb(file, h, s, lat, flip) { const p = at(s, {}), m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, color: 0xcacaca }));
  const set = (t) => m.scale.set((flip ? -1 : 1) * h * t.image.width / t.image.height, h, 1), c = bbT[file] || (bbT[file] = { q: [] }); if (!c.t) c.t = new THREE.TextureLoader().load('textures/' + file, (t) => { c.ok = 1; c.q.forEach((f) => f(t)); }); m.material.map = c.t; c.ok ? set(c.t) : c.q.push(set);
  m.position.set(p.x + p.tz * lat, p.y - (Math.abs(lat) > W ? 0.15 : 0), p.z - p.tx * lat); m.userData.f = file; m.userData.s = s; m.userData.lat = lat; scene.add(m); bbs.push(m); return m; }
for (const [x, y, z] of pyl) { const m = bb('pylon.png', 46, 0, 0); m.position.set(x, y - 44, z); m.material.fog = false; pylM.push(m); }
[['stack.png', 2.9, 5, 4.3], ['stack.png', 2.9, 17, 4.9, 1], ['stack.png', 2.7, 1.5, -4.2], ['kiosk.png', 3.7, 23, 6.4], ['cart.png', 2.7, 26, -4.4], ['bench.png', 0.95, 19.5, -3.6],
 ['group.png', 1.86, 8, -3.9], ['group.png', 1.86, 14, 4.6, 1], ['tf0.png', 1.8, 9.5, 3.5], ['tf1.png', 1.72, 10.6, 3.9], ['tf2.png', 1.78, 12.4, 3.4], ['tf3.png', 1.7, 15.5, 3.5], ['tf4.png', 1.8, 16.6, -3.5], ['tf5.png', 1.68, 13.2, -3.4], ['tf6.png', 1.8, 18.6, 3.7], ['tf7.png', 1.7, 20.5, -3.4],
 ['tb0.png', 1.8, 4.2, 1.5], ['tb1.png', 1.72, 3.4, 0.4], ['tb3.png', 1.7, 6, -2.0], ['tb5.png', 1.68, 22, 3.4], ['tourists.png', 1.8, 11.2, -3.5, 1], ['cp0.png', 1.84, 6.4, 3.4], ['cp2.png', 1.82, 21.5, -3.5], ['carreiro_b.png', 1.82, 24, 3.5], ['cp1.png', 1.82, 27.5, 3.3], ['cp5.png', 1.82, 2.6, 3.2], ['cp4.png', 1.8, 30, -3.3], ['lb1.png', 1.62, 5.2, -3.3], ['lb5.png', 1.62, 7.4, 2.4, 1], ['lb2.png', 1.36, 4.8, 2.2], ['lf4.png', 1.6, 17.8, 4.6], ['sf4.png', 0.42, 12, 4.4], ['sf5.png', 0.45, 24.5, -3.6],
 ['cp0.png', 1.84, LEN + 6, 2.3], ['cp3.png', 1.84, LEN + 6.5, -2.35, 1], ['lf1.png', 1.62, LEN + 12.5, -2.3], ['lf6.png', 1.74, LEN + 18, 2.3], ['lf2.png', 1.36, LEN + 22, -2.25], ['cp1.png', 1.82, LEN + 28, -2.3],
 ['tf2.png', 1.78, LEN + 9, 2.25], ['tf3.png', 1.7, LEN + 11, 2.3], ['tf0.png', 1.8, LEN + 14, -2.25], ['tf5.png', 1.68, LEN + 16, -2.3], ['group.png', 1.86, LEN + 20, 2.1], ['tf6.png', 1.8, LEN + 24, -2.2], ['tf1.png', 1.72, LEN + 26, -2.3], ['stack.png', 2.9, LEN + 30, 1.9], ['tf7.png', 1.7, LEN + 33, 2.2], ['tf4.png', 1.8, LEN + 36, -2.3]
].forEach((a) => { const m = bb(...a); if (a[2] > LEN) finBB.push([m, a[2] - LEN, a[3]]); });
{ const hh = (n) => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); }, K = [['lf0.png', 1.66], ['sf3.png', 0.95], ['lf1.png', 1.62], ['sf4.png', 0.42], ['lf3.png', 1.7], ['sf2.png', 1.15], ['lf4.png', 1.6], ['cp4.png', 1.8], ['lf5.png', 1.68], ['sf5.png', 0.45], ['lf6.png', 1.74], ['lf2.png', 1.36], ['lf7.png', 1.64], ['cp3.png', 1.84]];
  let k = 0; for (let q = 64; q < LEN - 30; q += 30 + hh(q) * 34) { const side = hh(q + 3) < 0.5 ? 1 : -1, kk = K[k++ % K.length]; if (typeof cars !== 'undefined' && cars.find((c) => Math.abs(c.s - q) < c.half + 4)) continue; bb(kk[0], kk[1], q, side * 2.38, hh(q + 7) < 0.5); }
  const SH = [['p_agap.png', 1.15], ['p_hyd.png', 1.35], ['p_strel.png', 1.3], ['p_orange.png', 2.7], ['p_hyd.png', 1.2], ['p_agap.png', 1.0]];
  k = 0; for (let q = 3; q < 198; q += 3.2 + hh(q) * 3.5) { const side = k % 2 ? 1 : -1, sh = SH[k++ % SH.length], m = bb(sh[0], sh[1], q, side * (W + 0.75 + hh(q + 1) * 1.2), hh(q + 2) < 0.5); m.position.y += 0.25; } }
const tmpF = {};
function finCam(p) { const e = smooth(S.finT / 3.2), f = -4.7 + e * 11.2, h = 3.3 + Math.sin(e * Math.PI) * 0.5 - e * 1.5 + Math.sin(S.finT * 0.8) * 0.06, lat = clamp(S.x + (S.x > 0 ? -1 : 1) * Math.sin(e * Math.PI) * 1.9, -2.1, 2.1) * (1 - e * 0.0) + 0, c = at(clamp(S.s + f, 0, N - 3), tmpF);
  camera.position.set(c.x + c.tz * lat, p.y + h, c.z - c.tx * lat); const e2 = smooth(S.finT / 0.9); pv.set(p.x + p.tz * S.x + p.tx * 7.4 * (1 - e2), p.y + 0.95 * e2 - p.slope * 7.4 * (1 - e2), p.z - p.tx * S.x + p.tz * 7.4 * (1 - e2)); camera.lookAt(pv); }
// finish arch + confetti
{ const p = at(LEN, {}), cv = document.createElement('canvas'); cv.width = 1024; cv.height = 192; const g = cv.getContext('2d'); g.fillStyle = '#b3261e'; g.fillRect(0, 0, 1024, 192);
  for (let i = 0; i < 32; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#fff' : '#17191c'; g.fillRect(i * 32, j ? 160 : 0, 32, 32); }
  g.fillStyle = '#ffe9a8'; g.font = '900 104px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('★ CHEGADA ★', 512, 100);
  const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; const ang = Math.atan2(-p.tx, -p.tz), grp = new THREE.Group();
  for (const r of [0, Math.PI]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.0), new THREE.MeshBasicMaterial({ map: t })); m.rotation.y = r; m.position.y = 4.1; grp.add(m); }
  for (const x of [-2.62, 2.62]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 4.7, 8), new THREE.MeshLambertMaterial({ color: 0xf2efe6 })); m.position.set(x, 2.3, 0); m.castShadow = true; grp.add(m); }
  grp.position.set(p.x, p.y, p.z); grp.rotation.y = ang; scene.add(grp); window.__arch = grp; }
const CONF = 420, confG = new THREE.BufferGeometry(), confP = new Float32Array(CONF * 3), confV = new Float32Array(CONF * 3), confC = new Float32Array(CONF * 3);
{ const cols = [[1, .82, .2], [1, .25, .3], [.2, .8, .5], [.3, .6, 1], [1, 1, 1], [1, .5, .8]]; for (let i = 0; i < CONF; i++) { const c = cols[i % cols.length]; confC.set(c, i * 3); } }
confG.setAttribute('position', new THREE.BufferAttribute(confP, 3)); confG.setAttribute('color', new THREE.BufferAttribute(confC, 3));
const confM = new THREE.Points(confG, new THREE.PointsMaterial({ size: 0.11, vertexColors: true, fog: false })); confM.frustumCulled = false; confM.visible = false; scene.add(confM);
function confettiStart() { for (let i = 0; i < CONF; i++) { const q = at(CB + 1 + Math.random() * 24, tmpF), lat = (Math.random() - 0.5) * 5; confP[i * 3] = q.x + q.tz * lat; confP[i * 3 + 1] = q.y + 2.5 + Math.random() * 6; confP[i * 3 + 2] = q.z - q.tx * lat; confV[i * 3] = (Math.random() - 0.5) * 1.6; confV[i * 3 + 1] = 2 + Math.random() * 3.5; confV[i * 3 + 2] = (Math.random() - 0.5) * 1.6; } confM.visible = true; }
function confettiStep(dt) { if (!confM.visible) return; for (let i = 0; i < CONF; i++) { const j = i * 3; confV[j + 1] = Math.max(-1.3, confV[j + 1] - 5 * dt); confP[j] += (confV[j] + Math.sin(S.finT * 5 + i) * 0.6) * dt; confP[j + 1] += confV[j + 1] * dt; confP[j + 2] += (confV[j + 2] + Math.cos(S.finT * 4 + i) * 0.6) * dt; } confG.attributes.position.needsUpdate = true; }
const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
function orbitCam(p, th, dist, hgt, e) { const bx = -p.tx, bz = -p.tz, c = Math.cos(th), s = Math.sin(th), dx = bx * c - bz * s, dz = bx * s + bz * c, sx = p.x + p.tz * S.x, sz = p.z - p.tx * S.x;
  camera.position.set(sx + dx * dist, p.y + hgt, sz + dz * dist); pv.set(sx + p.tx * 7.4 * e, p.y + 1.0 * (1 - e) - p.slope * 7.4 * e, sz + p.tz * 7.4 * e); camera.lookAt(pv); }
const TA = 0, TO = 2.8, TI = TA + TO; S.home = true;
const cabFrame = document.createElement('div'); cabFrame.style.cssText = 'position:fixed;inset:0;z-index:4;pointer-events:none;opacity:0;transition:opacity .5s;border:22px solid #17191c;border-top-width:calc(40px + env(safe-area-inset-top));border-bottom-width:90px;border-radius:46px;box-shadow:inset 0 0 0 3px #3a3e44,inset 0 0 60px rgba(0,0,0,.45)';
cabFrame.innerHTML = '<div style="position:absolute;left:0;right:0;bottom:-70px;text-align:center;font:600 13px system-ui;letter-spacing:.14em;color:#cfd3d8">TELEFÉRICO · FUNCHAL → MONTE</div><div style="position:absolute;left:0;right:0;top:46%;height:5px;background:#2a2d31;box-shadow:0 2px 0 #4a4e55"></div><div id="skipI" style="position:absolute;right:6px;top:8px;font:12px system-ui;color:#fff;opacity:.7">tap to skip</div>'; document.body.appendChild(cabFrame);
function introStep(dt) { const t0 = S.introT; S.introT += dt; const cue = (t, s, c) => { if (t0 < t && S.introT >= t) { popText(s, c || '#ffffff'); blip(440, 0.25, 0.16, 'triangle'); } };
  cue(0.15, '3'); cue(1.0, '2'); cue(1.85, '1');
  cabFrame.style.opacity = S.introT < TA - 1.6 ? 1 : 0;
  if (S.introT >= TI) { S.state = 'run'; S.v = 5; popText('VAI!', '#7dffb0'); blip(880, 0.5, 0.2, 'triangle'); } }
addEventListener('pointerdown', () => { if (S.state === 'intro' && S.introT > 0.5) { S.introT = Math.max(S.introT, TI - 0.1); cabFrame.style.opacity = 0; } });
const va = new THREE.Vector3(), vb = new THREE.Vector3(), vc = new THREE.Vector3();
function homeCam(t) { const d = 26 + Math.sin(t * 0.13) * 6; camera.position.set(CC.ax + CC.ux * d - CC.sx * 7, CC.ay + CC.uy * d + 1.5 + Math.sin(t * 0.4) * 0.3, CC.az + CC.uz * d - CC.sz * 7);
  pv.set(camera.position.x + CC.ux * 100 + CC.sx * (52 + Math.sin(t * 0.21) * 10), camera.position.y - 24, camera.position.z + CC.uz * 100 + CC.sz * (52 + Math.sin(t * 0.21) * 10)); camera.lookAt(pv); camera.fov = 78; camera.updateProjectionMatrix(); }
function introCam(p) { const t = S.introT;
  if (t >= TA) { const e = smooth((t - TA) / TO); orbitCam(p, (1 - e) * 0.3, 4.7 + (1 - e) * 2.6, 3.3 + (1 - e) * 0.5, 1); return; }
  const k = smooth(t / (TA - 0.4)), d = 170 * (1 - k) + 14, sw = Math.sin(t * 1.7) * 0.25;
  va.set(CC.ax + CC.ux * d + CC.sx * 1.4, CC.ay + CC.uy * d - 3.2 + sw * 0.3 - k * 8, CC.az + CC.uz * d + CC.sz * 1.4);
  vb.set(p.x, p.y + 4 - k * 3, p.z); orbitCam(p, 2.5, 7.2, 2.0, 0); vc.copy(camera.position);
  const m = smooth((t - (TA - 2.2)) / 2.2); camera.position.lerpVectors(va, vc, m); pv.lerp(vb, 1 - m); camera.lookAt(pv); camera.rotation.z += sw * 0.03 * (1 - m); }
// unlocks: outfits after 5 finished runs, toboggan styles after 10
const OUT = [['Holiday', 0x8fa6c4, 0xd9846e], ['Riviera', 0xf2efe6, 0x6fb7c9], ['Garden', 0x2f5a44, 0xf2c14e], ['Festa', 0xb03030, 0x2a3566], ['Black tie', 0x24262a, 0xffffff]], TOB = [['Classic', 0xc4b096, 0xc8c8c8], ['Dark stain', 0x7a6450, 0xd89090], ['Whitewash', 0xf2eee4, 0x8fb4e0], ['Gold', 0xe0bc5c, 0xf0d070]];
const LS = (k, v) => { try { if (v === undefined) return +localStorage.getItem(k) || 0; localStorage.setItem(k, v); } catch (_) {} return 0; };
const cust = document.createElement('div'); cust.id = 'cust'; cust.innerHTML = '<button id="cOut"></button><button id="cTob"></button>'; hud.ov.insertBefore(cust, hud.go);
const PO = [0, 100, 200, 350, 500], PT = [0, 300, 600, 1000], own = (k, i) => i === 0 || ((LS(k) >> i) & 1) === 1;
cust.insertAdjacentHTML('afterbegin', '<div id="wal" style="font:700 16px system-ui;color:#ffd35a;text-shadow:0 1px 6px #000"></div>');
function applyCust() { const oi = LS('mtOut') % OUT.length, ti = LS('mtTob') % TOB.length, o = OUT[oi], b = TOB[ti], n = LS('mtRuns'), no = (oi + 1) % OUT.length, nt = (ti + 1) % TOB.length; man.topM.color.setHex(o[1]); woman.topM.color.setHex(o[2]); tWick.color.setHex(b[1]); tFlor.color.setHex(b[2]); if (window.__paintCouple) window.__paintCouple(oi, ti);
  $('wal').textContent = '● ' + LS('mtCoins') + ' coins';
  $('cOut').textContent = n >= 5 ? '👕 ' + o[0] + ' · next: ' + OUT[no][0] + (own('mtOwnO', no) ? '' : ' (' + PO[no] + ' coins)') : '🔒 Outfits · ' + n + '/5 runs';
  $('cTob').textContent = n >= 10 ? '🛷 ' + b[0] + ' · next: ' + TOB[nt][0] + (own('mtOwnT', nt) ? '' : ' (' + PT[nt] + ' coins)') : '🔒 Toboggan styles · ' + n + '/10 runs'; $('cOut').style.opacity = n >= 5 ? 1 : 0.6; $('cTob').style.opacity = n >= 10 ? 1 : 0.6; }
function cyc(key, ownK, arr, pr, need) { if (LS('mtRuns') >= need) { const i = (LS(key) + 1) % arr.length, w = LS('mtCoins'); if (own(ownK, i)) LS(key, i); else if (w >= pr[i]) { LS('mtCoins', w - pr[i]); LS(ownK, LS(ownK) | (1 << i)); LS(key, i); blip(880, 0.3, 0.2, 'triangle'); } else { LS(key, 0); applyCust(); $('wal').textContent = 'Need ' + (pr[i] - w) + ' more coins for ' + arr[i][0]; return; } } applyCust(); }
$('cOut').onclick = () => cyc('mtOut', 'mtOwnO', OUT, PO, 5); $('cTob').onclick = () => cyc('mtTob', 'mtOwnT', TOB, PT, 10);
{ const m = location.hash.match(/runs=(\d+)/); if (m) LS('mtRuns', +m[1]); const c = location.hash.match(/coins=(\d+)/); if (c) LS('mtCoins', +c[1]); } applyCust();
const crsEl = document.createElement('div'); crsEl.id = 'crs'; hud.ov.insertBefore(crsEl, cust);
const homeBtn = document.createElement('button'); homeBtn.id = 'toHome'; homeBtn.textContent = 'Courses'; homeBtn.style.display = 'none'; hud.go.insertAdjacentElement('afterend', homeBtn);
function setCourse(i) { CI = i; CA = CRS[i][1]; CB = CRS[i][2]; S.diff = CRS[i][3]; LS('mtCrs', i); const p = at(CB, {}); if (window.__arch) { window.__arch.position.set(p.x, p.y, p.z); window.__arch.rotation.y = Math.atan2(-p.tx, -p.tz); }
  for (const [m, ds, lat] of finBB) { const q = at(CB + ds, {}); m.position.set(q.x + q.tz * lat, q.y, q.z - q.tx * lat); m.userData.s = CB + ds; if (m.userData.rep) repPut(m); } renderCrs(); }
function renderCrs() { const u = LS('mtUnl'); crsEl.innerHTML = CRS.map((c, i) => { const lock = i > u, t = LS('mtT' + i), st = LS('mtS' + i); return '<button data-i="' + i + '" class="' + (i === CI ? 'sel' : '') + (lock ? ' lock' : '') + '"><b>' + (lock ? '🔒' : i + 1) + '</b><span>' + c[0] + '<i>' + (c[2] - c[1]) + ' m' + (i === 4 ? ' · hard' : i === 0 ? ' · easy' : '') + '</i></span><em>' + (lock ? 'Finish course ' + i : (t ? fmt(t) + ' ' : '') + '★'.repeat(st) + '☆'.repeat(3 - st)) + '</em></button>'; }).join(''); }
crsEl.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; if (i > LS('mtUnl')) { blip(180, 0.2, 0.15, 'square'); return; } blip(660, 0.12, 0.12, 'triangle'); setCourse(i); reset(); });
homeBtn.addEventListener('click', () => { S.home = true; S.fin = false; homeBtn.style.display = 'none'; hud.ovTitle.style.color = ''; hud.ovBody.textContent = 'Pick a course. Beat your best time.'; hud.go.textContent = 'PLAY'; renderCrs(); applyCust(); reset(); });
{ const m = location.hash.match(/unl=(\d+)/); if (m) LS('mtUnl', +m[1]); const c = location.hash.match(/crs=(\d+)/); setCourse(c ? +c[1] : Math.min(LS('mtCrs'), LS('mtUnl'), CRS.length - 1)); if (/s=\d+/.test(location.hash) && !c) setCourse(3); }
let animT = 0, pushAmt = 0, pushHold = 0, sRoll = 0, sPitch = 0, sSlip = 0;

const ragList = [];
function launch(q, power, lag) {
  if (q.rd) return; const p = at(S.s, tmp2); scene.attach(q.g);
  const r = { q, o: q.g, s: S.s + q.g.position.z * 0.0 - 0.8 + (lag || 0), x: S.x + (Math.random() - 0.5) * 0.8, h: 0.9, vs: S.v * (0.55 + Math.random() * 0.35), vx: (Math.random() - 0.5) * 7 * power, vh: (4 + Math.random() * 6) * power, wx: (Math.random() - 0.3) * 14 * power, wz: (Math.random() - 0.5) * 12 * power, ax: 0, az: 0, t: 0, back: 0, full: power > 0.9, wy: (Math.random() - 0.5) * 6 * power };
  q.rd = r; ragList.push(r);
}
window.__launchAll = (pw) => { (HD ? [pushers[0], pushers[1]] : [pushers[0], pushers[1], man, woman]).forEach((q, i) => launch(q, pw * (0.8 + i * 0.12), i * 0.3)); const z = zoneAt(Math.round(S.s)); if (pw >= 1 && z && z.t === 'open') { for (const r of ragList) if (r.full) { r.edge = true; r.x = Math.min(r.x, 0.6); r.vx = -(3.2 + Math.random() * 3); r.vh = 6.5 + Math.random() * 3; r.vs *= 0.6; } setTimeout(() => popText('OVER THE EDGE!', '#ffb13a'), 350); blip(900, 0.9, 0.12, 'sine'); } };
window.__stumble = () => { const q = pushers[Math.random() < 0.5 ? 0 : 1]; if (!q.rd && S.state === 'run') { launch(q, 0.45, 0); toast(['Whoops!', 'Ouch!', 'Mind your feet!'][(Math.random() * 3) | 0]); } };
function reattach(q) { sled.add(q.g); q.g.rotation.set(0, 0, 0); q.g.scale.set(1, 1, 1); q.rd = null; }
window.__reattachAll = () => { for (const r of ragList.splice(0)) reattach(r.q); };
function updateRag(dt) {
  for (let i = ragList.length - 1; i >= 0; i--) { const r = ragList[i]; r.t += dt;
    if (r.back > 0 || (!r.full && r.t > 1.7)) { // hop back on after a comic fall
      if (!r.back) r.back = 0.001; r.back += dt; const k = Math.min(1, r.back / 0.5), tgt = new THREE.Vector3(); sled.localToWorld(tgt.set(r.q === pushers[0] ? -0.45 : 0.45, 0.15, -1.2));
      r.o.position.lerp(tgt, k); r.o.rotation.x *= 0.8; r.o.rotation.z *= 0.8; if (k >= 1) { reattach(r.q); ragList.splice(i, 1); } continue; }
    r.vh -= 22 * dt; r.h += r.vh * dt;
    if (r.over) { if (r.h < -16) { r.h = -16; r.vh = 0; r.vs = 0; r.vx = 0; } } else if (r.h < 0) { r.h = 0; if (r.vh < -3) { r.vh = -r.vh * 0.38; r.vx *= 0.8; } else r.vh = 0; }
    const gnd = r.h <= 0.01; const fr = gnd ? 1.1 : 0.15; r.vs *= Math.exp(-fr * dt); r.vx *= Math.exp(-fr * dt); r.wx *= Math.exp(-(gnd ? 1.8 : 0.2) * dt); r.wz *= Math.exp(-(gnd ? 1.8 : 0.2) * dt);
    r.s += r.vs * dt; r.x += r.vx * dt; const lim = W - 0.25; if (r.edge && r.x < -lim && r.h > 0.5) r.over = true; if (!r.over && Math.abs(r.x) > lim) { r.x = Math.sign(r.x) * lim; r.vx *= -0.5; }
    r.ax += r.wx * dt; r.az += r.wz * dt;
    const pp = at(r.s, tmp2); r.o.position.set(pp.x + pp.tz * r.x, pp.y + r.h, pp.z - pp.tx * r.x);
    r.o.rotation.set(r.ax, Math.atan2(pp.tx, pp.tz) + r.t * r.wy * 0.2, r.az, 'YXZ');
    r.q.legs.forEach((l, k) => { l.rotation.x = Math.sin(r.t * 13 + k * 2) * 1.2 * Math.exp(-r.t * 0.4); }); r.q.arms.forEach((a, k) => { a.rotation.x = -1.5 + Math.sin(r.t * 11 + k * 3) * 1.3 * Math.exp(-r.t * 0.4); a.rotation.z = (k ? 1 : -1) * 1.0; });
    if (r.full && S.state === 'run' && r.t > 0.2) { reattach(r.q); ragList.splice(i, 1); }
  }
}
function updateSled(dt, p) {
  const nx = p.tz, nz = -p.tx; const fx = p.tx, fz = p.tz;
  const gy = p.y;
  sled.position.set(p.x + nx * S.x, gy, p.z + nz * S.x);
  sPitch += (Math.atan(p.slope) * 0.9 - sPitch) * Math.min(1, dt * 6); sRoll += (clamp(-S.ax * 0.008, -0.1, 0.1) - sRoll) * Math.min(1, dt * 4);
  sSlip += (clamp(-p.k * S.v * 0.55, -0.42, 0.42) - sSlip) * Math.min(1, dt * 3.5);
  if (Math.abs(sSlip) > 0.16 && S.state === 'run' && Math.random() < 0.5) { const sd = sSlip > 0 ? -0.5 : 0.5; spark(p.x + nx * (S.x + sd) - fx * 1.0, p.y + 0.05, p.z + nz * (S.x + sd) - fz * 1.0, (Math.random() - 0.5) * 2, 0.6 + Math.random(), (Math.random() - 0.5) * 2); }
  sled.rotation.set(sPitch, sSlip + Math.atan2(fx, fz) + clamp(Math.atan2(S.vx, Math.max(S.v, 3)), -0.3, 0.3) * -0.9, sRoll, 'YXZ');
  if (S.state === 'crash' || S.state === 'crashed') { S.spin *= Math.exp(-0.55 * dt); S.crashRoll += S.spin * dt * 0.6; sled.rotation.z = S.crashRoll; sled.rotation.x += Math.sin(S.crashT * 3) * 0.3; sled.position.y += Math.abs(Math.sin(S.crashT * 4.2)) * 0.9 * Math.exp(-S.crashT * 0.9); }
  updateRag(dt);
  pushHold = (S.pushing || S.v < 4) ? 0.6 : pushHold - dt; const tgt = (S.pushing || S.v < 4 || pushHold > 0) ? 1 : 0; pushAmt += (tgt - pushAmt) * Math.min(1, dt * (tgt > pushAmt ? 3 : 1.6));
  animT += dt * (4 + Math.min(S.v, 20) * 0.25);
  const run = pushAmt, amp = clamp(S.v / 4, 0.12, 1), L = (a, b) => a + (b - a) * run;
  pushers.forEach((q, i) => {
    if (q.mx) { const rg = q.rd ? 1 : run; q.aRun.setEffectiveWeight(Math.max(rg, 0.001)); q.aIdle.setEffectiveWeight(1 - rg); q.aRun.timeScale = q.rd ? 2.4 : clamp(0.75 + S.v * 0.045, 0.75, 1.7); q.mx.update(dt);
      if (!q.rd) { qT.setFromAxisAngle(zAx, 1.1 + rg * PP[0]); q.sh.forEach((b) => b && b.quaternion.copy(qT)); qT.setFromAxisAngle(zAx, 0.38 - rg * 0.3); q.el.forEach((b) => b && b.quaternion.copy(qT)); } }
    if (q.rd) return; const sd = i ? 1 : -1, br = S.brake && S.v > 2 && run < 0.3 ? 1 : 0, ph = animT * 1.4 + i * Math.PI;
    q.g.position.set(clamp(sd * L(q.mx ? 0.58 : 0.52, q.mx ? 0.5 : 0.8), -(W - 0.3) - S.x, (W - 0.3) - S.x), L(0.12, 0) + (q.mx ? 0 : Math.abs(Math.sin(ph)) * 0.06 * run * amp), L(q.mx ? -1.2 : -1.08, q.mx ? PP[2] : -1.95));
    q.g.rotation.set((q.mx ? L(0.1, PP[1]) : L(0.16, 0.5)) - br * 0.3, 0, sd * -0.05 * run);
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
const vbtn = document.createElement('button'); vbtn.textContent = 'VIEW'; vbtn.style.cssText = 'position:fixed;top:calc(52px + env(safe-area-inset-top));right:14px;z-index:7;background:#0006;color:#fff;border:1px solid #fff6;border-radius:12px;font:12px system-ui;padding:6px 10px';
vbtn.onclick = (e) => { e.stopPropagation(); TP = !TP; }; vbtn.addEventListener('pointerdown', (e) => e.stopPropagation()); document.body.appendChild(vbtn);
function updateCamera(dt) {
  rig.visible = !TP; skyDome.position.copy(camera.position);
  if (!TP && (S.state === 'crash' || S.state === 'crashed')) { crashCam(dt); return; }
  const p = at(S.s, tmp), p2 = at(S.s + 7, {});
  let fx = p.tx * 0.5 + p2.tx * 0.5, fz = p.tz * 0.5 + p2.tz * 0.5;
  let want = Math.atan2(-fx, -fz) + clamp(Math.atan2(S.vx, Math.max(S.v, 2)), -0.5, 0.5) * 0.8;
  let d = want - S.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); S.yaw += d * Math.min(1, dt * 5);
  S.pitch += (-Math.atan(p.slope) * 1.0 - S.pitch) * Math.min(1, dt * 4);
  const nx = p.tz, nz = -p.tx;
  const rough = (Math.sin(S.s * 37) * 0.006 + Math.sin(S.s * 91) * 0.004) * Math.min(S.v / 16, 1.5);
  const sh = S.shake * 0.05;
  camera.position.set(p.x + nx * S.x + (Math.random() - 0.5) * sh, p.y + 1.02 + S.bumpY * 0.08 + rough + (Math.random() - 0.5) * sh, p.z + nz * S.x + (Math.random() - 0.5) * sh);
  const rollT = clamp(-S.ax * 0.011, -0.12, 0.12);
  S.roll += (rollT - S.roll) * Math.min(1, dt * 6);
  camera.rotation.set(S.pitch + S.bumpY * 0.05, S.yaw, S.roll + (Math.random() - 0.5) * S.shake * 0.02);
  sled.visible = TP; if (TP) {
    updateSled(dt, p);
    const fxx = -Math.sin(S.yaw), fzz = -Math.cos(S.yaw), back = 4.7 + Math.min(S.v, 25) * 0.04;
    camera.position.set(p.x + nx * S.x - fxx * back, p.y + 3.75 + S.bumpY * 0.04 + Math.sin(S.s * 3.1) * 0.015 * Math.min(S.v / 15, 2), p.z + nz * S.x - fzz * back);
    camera.rotation.set(S.pitch - 0.34, S.yaw, S.roll * 0.5);
    if (S.home) homeCam(performance.now() / 1000); else if (S.state === 'intro') introCam(p);
    else if (S.fin) finCam(p);
    if (/sidecam/.test(location.hash)) { const sd = S.x > 0 ? -1 : 1; camera.position.set(sled.position.x + nx * 2.3 * sd - p.tx * 2.2, p.y + 1.3, sled.position.z + nz * 2.3 * sd - p.tz * 2.2); camera.lookAt(sled.position.x - p.tx * 1.0, p.y + 0.9, sled.position.z - p.tz * 1.0); }
    const sl = document.getElementById('streaks'); if (sl) sl.style.opacity = clamp((S.v - 12) / 18 + G.boost, 0, 0.95);
  }
  { const asp = camera.aspect, base = 68 + Math.min(S.v, 28) * 0.7 + G.boost * 12, want = asp < 1 ? Math.min(104, base * (1 + (1 - asp) * 0.75)) : base; camera.fov += (want - camera.fov) * Math.min(1, dt * 3); } camera.updateProjectionMatrix();
  for (const m of bbs) m.rotation.y = Math.atan2(camera.position.x - m.position.x, camera.position.z - m.position.z);
  // carreiros lean with steering
  arms[0].position.x = -0.82 + S.steer * 0.1; arms[1].position.x = 0.82 + S.steer * 0.1;
  arms[0].position.y = arms[1].position.y = -0.22 + S.bumpY * 0.05;
  arms[0].position.z = arms[1].position.z = -0.3 + (S.pushing || S.recover > 0 ? -0.18 : 0);
  // sun follows the sledge (keeps shadows sharp)
  sun.target.position.set(camera.position.x, camera.position.y - 1, camera.position.z);
  sun.position.copy(sun.target.position).addScaledVector(SUN_DIR, 70);
}

function crashCam(dt) {
  const p = at(S.s, tmp), nx = p.tz, nz = -p.tx, t = S.crashT;
  S.spin *= Math.exp(-0.55 * dt); S.crashRoll += S.spin * dt;
  const h = 0.3 + Math.abs(Math.sin(t * 4.2)) * 0.9 * Math.exp(-t * 0.9);
  camera.position.set(p.x + nx * S.x, p.y + h, p.z + nz * S.x);
  S.yaw += Math.sin(t * 2.3) * 0.9 * dt;
  camera.rotation.set(Math.sin(t * 3) * 0.5 * Math.exp(-t * 0.5) - 0.2, S.yaw, S.crashRoll);
  sun.target.position.copy(camera.position); sun.position.copy(sun.target.position).addScaledVector(SUN_DIR, 70);
}
function crashStep(dt) {
  S.crashT += dt; S.v *= Math.exp(-1.0 * dt); S.s += S.v * dt;
  S.x += S.vx * dt; S.vx *= Math.exp(-1.2 * dt); const [lo, hi] = limits(S.s); S.x = clamp(S.x, lo, hi);
  if (Math.random() < dt * 14 && S.v > 2) splinters(2, 0.5);
  for (let k = 0; k < 2 && S.v > 3; k++) { const p = at(S.s, tmp2); spark(p.x + p.tz * S.x, p.y + 0.1, p.z - p.tx * S.x, (Math.random() - 0.5) * 3, 1 + Math.random() * 2, (Math.random() - 0.5) * 3); }
  if (S.crashT > 2.8 && S.state === 'crash') {
    S.state = 'crashed'; hud.ovTitle.style.color = ''; hud.ovTitle.textContent = 'Wiped out';
    hud.ovBody.textContent = (S.lostC ? 'You dropped ' + S.lostC + ' coins.\n' : '') + 'Back on from checkpoint ' + S.cp + ' (+8 s penalty, half health).'; hud.go.textContent = 'Carry on'; hud.ov.classList.remove('hide');
  }
}
function resume() {
  S.s = CA + Math.max(12, S.cp * 300); S.x = 0; S.vx = 0; S.v = 6; S.hp = 50; S.time += 8; S.state = 'run'; S.crashRoll = 0; S.spin = 0; S.nextDrain = drains.findIndex(d => d > S.s); if (S.nextDrain < 0) S.nextDrain = drains.length; S.shake = 0;
  if (window.__reattachAll) window.__reattachAll(); if (window.__gResume) window.__gResume(); hud.ov.classList.add('hide'); S.yaw = Math.atan2(-at(S.s).tx, -at(S.s).tz); toast('Go!');
}
// ---------- generated 3D props (Higgsfield Rodin), loaded async; procedural stand-ins stay until they arrive ----------
const propSrc = {};
function loadProp(name, height) {
  return new Promise((res) => {
    const raw = window.GLBS && window.GLBS[name]; if (!raw) { res(null); return; }
    const bin = atob(raw), buf = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    new THREE.GLTFLoader().parse(buf.buffer, '', (gl) => {
      const m = gl.scene, b = new THREE.Box3().setFromObject(m), c = b.getCenter(new THREE.Vector3());
      m.traverse((o) => { if (o.isMesh) { const old = o.material, tx = old.emissiveMap || old.map; if (tx) { tx.encoding = THREE.LinearEncoding; tx.needsUpdate = true; } o.material = new THREE.MeshBasicMaterial({ map: tx || null, color: tx ? 0xb4b4b4 : 0x888888, side: THREE.DoubleSide }); o.castShadow = true; } });
      m.position.set(-c.x, -b.min.y, -c.z);
      const g = new THREE.Group(); g.add(m); g.userData.k = height / (b.max.y - b.min.y); g.userData.size = b.getSize(new THREE.Vector3()); g.userData.top = (b.max.y - b.min.y); g.scale.setScalar(g.userData.k);
      propSrc[name] = g; ldTick(); res(g);
    }, () => res(null));
  });
}
const inst = (n) => propSrc[n].clone(true);
async function loadProps() {
  await Promise.all([loadProp('car1', 1.5), loadProp('car2', 1.5), loadProp('bin', 1.1), loadProp('palm', 9), loadProp('banana', 3.4), loadProp('lamp', 8.5), loadProp('cabin', 3.2)]);
  const place = (g, p, lat, yaw, y0) => { g.position.set(p.x + p.tz * lat, (y0 === undefined ? p.y : y0), p.z - p.tx * lat); g.rotation.y = yaw; scene.add(g); return g; };
  // cars
  if (propSrc.car1 && propSrc.car2) cars.forEach((c, i) => {
    scene.remove(carGroups[i]);
    const g = inst(i % 2 ? 'car2' : 'car1'), k = g.userData.k, p = at(c.s, {}), lat = (W - CAR_W / 2 - 0.02) * c.side;
    const inner = g.children[0]; // already centred; length axis is z
    place(g, p, lat, Math.atan2(p.tx, p.tz) + (i % 3 === 0 ? Math.PI : 0));
    g.scale.setScalar(4.2 / g.userData.size.z);
  });
  // bins as small obstacles
  if (propSrc.bin) { let q = 70; while (q < LEN - 40) { const z = zoneAt(q); if (!z) { const side = rnd() < 0.5 ? -1 : 1, p = at(q, {}), g = inst('bin'); place(g, p, (W - 0.4) * side, rnd() * 6.28); cars.push({ s: q, side, w: 0.85, half: 0.6 }); } q += R(90, 160); } }
  // palms + bananas in gardens and on open-view sides
  const green = [];
  for (const z of zones) for (let q = z.a + 3; q < z.b; q += R(7, 12)) {
    if (z.t === 'garden') { green.push([q, rnd() < 0.5 ? 1 : -1, R(2, 5), rnd() < 0.5 ? 'palm' : 'banana']); }
    else { green.push([q, z.side, R(1.0, 2.4), rnd() < 0.5 ? 'palm' : 'banana']); }
  }
  for (const [q, side, off, nm] of green) if (propSrc[nm]) { const p = at(q, {}), g = inst(nm); g.scale.multiplyScalar(R(0.8, 1.2)); place(g, p, (W + off) * side, rnd() * 6.28, p.y - 0.4); }
  // lamp poles with arm over the road
  if (propSrc.lamp) { let q = 60, side = 1; while (q < LEN) { const p = at(q, {}), g = inst('lamp'); place(g, p, (W + 0.35) * side, Math.atan2(p.tx, p.tz) + (side > 0 ? 0 : Math.PI) + Math.PI / 2 * 0, p.y - 0.2); q += 65; side = -side; } }
  // cable cabins
  if (0) for (const c of cabins) { while (c.g.children.length) c.g.remove(c.g.children[0]); const m = inst('cabin'); m.position.y = -m.userData.top * m.userData.k; c.g.add(m); }
}
const pA = loadProps();
// ---------- v19: generated 3D couple-in-toboggan and animated carreiros (procedural ones stay as fallback; #lofi keeps them) ----------
let HD = 0, cplG = null; const PP = [0.6, 0.5, -2.12]; window.__PP = PP; const qT = new THREE.Quaternion(), zAx = new THREE.Vector3(0, 0, 1);
const addScript = (u) => new Promise((res) => { const e = document.createElement('script'); e.src = u; e.onload = () => { ldTick(); res(1); }; e.onerror = () => { ldTick(); res(0); }; document.head.appendChild(e); });
const glbParse = (name) => new Promise((res) => { const raw = window.GLBS && window.GLBS[name]; if (!raw) return res(null); const bin = atob(raw), buf = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i); new THREE.GLTFLoader().parse(buf.buffer, '', (g) => { ldTick(); res(g); }, () => { ldTick(); res(null); }); });
const TOBX = [null, { m: [0.5, 0.44, 0.4] }, { w: 0.82 }, { m: [1.28, 1.1, 0.48] }];
function repPut(m) { const g = m.userData.rep, u = m.userData, q = at(u.s, {}); g.position.copy(m.position); g.rotation.y = Math.atan2(q.tx, q.tz) + Math.PI + Math.sign(u.lat || 1) * (0.55 + (u.tw || 0)); }
function cutRopes(o) { // the photo had him holding ropes: drop the faces that join a forearm/hand to the body, they stretch when the arms move
  const geo = o.geometry, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight, ix = geo.index; if (!si || !ix) return;
  const F = (b) => (b >= 7 && b <= 12) || (b >= 14 && b <= 19), LB = (b) => b <= 2 || b >= 20; let n = 0;
  const bad = (v) => { let a = 0, l = 0; for (let k = 0; k < 4; k++) { const w = sw.array[v * 4 + k], b = si.array[v * 4 + k]; if (F(b)) a += w; else if (LB(b)) l += w; } return a > 0.2 && l > 0.2 ? 2 : a > l ? 1 : l > 0.5 ? -1 : 0; };
  for (let i = 0; i < ix.count; i += 3) { const d = [bad(ix.getX(i)), bad(ix.getX(i + 1)), bad(ix.getX(i + 2))]; if (d.includes(2) || (d.includes(1) && d.includes(-1))) { ix.setX(i + 1, ix.getX(i)); ix.setX(i + 2, ix.getX(i)); n++; } }
  ix.needsUpdate = true; window.__cut = n; }
async function loadHD() {
  if (/lofi/.test(location.hash)) return;
  await addScript('models/couple.js'); const gl = await glbParse('couple');
  if (gl) {
    let mesh = null; gl.scene.traverse((o) => { if (o.isMesh && !mesh) mesh = o; });
    const old = mesh.material, tx = old.emissiveMap || old.map, base = tx.image, SZ = 2048;
    const cv = document.createElement('canvas'); cv.width = cv.height = SZ; const cx = cv.getContext('2d'); cx.drawImage(base, 0, 0, SZ, SZ);
    const ct = new THREE.CanvasTexture(cv); ct.flipY = tx.flipY; ct.anisotropy = maxAniso;
    mesh.material = new THREE.MeshLambertMaterial({ map: ct, color: 0xdcdcdc, side: THREE.DoubleSide }); mesh.castShadow = true;
    const b = new THREE.Box3().setFromObject(gl.scene), c = b.getCenter(new THREE.Vector3()); gl.scene.position.set(-c.x, -b.min.y, -c.z);
    cplG = new THREE.Group(); cplG.add(gl.scene); const h = new THREE.Group(); h.add(cplG); h.scale.setScalar(1.1); h.position.set(0, 0, -0.02);
    sled.children.forEach((ch) => { if (ch !== pushers[0].g && ch !== pushers[1].g) ch.visible = false; }); sled.add(h); HD = 1;
    let mk = null, src = null;
    window.__paintCouple = (oi, ti) => {
      const go = () => { cx.drawImage(base, 0, 0, SZ, SZ); if (oi || ti) { if (!src) src = cx.getImageData(0, 0, SZ, SZ); const d = cx.getImageData(0, 0, SZ, SZ), a = d.data, s0 = src.data, m = mk, o = OUT[oi], tb = TOBX[ti];
          const c1 = [(o[1] >> 16) / 255, ((o[1] >> 8) & 255) / 255, (o[1] & 255) / 255], c2 = [(o[2] >> 16) / 255, ((o[2] >> 8) & 255) / 255, (o[2] & 255) / 255];
          for (let i = 0; i < a.length; i += 4) { const ms = m[i], md = m[i + 1], mw = m[i + 2]; if (ms + md + mw < 24) continue; const r = s0[i], g = s0[i + 1], bl = s0[i + 2], L = Math.max(r, g, bl);
            let R2 = r, G2 = g, B2 = bl;
            if (oi && ms > 24) { const k = ms / 255, f = Math.min(1.12, L / 215) * 255; R2 += (c1[0] * f - R2) * k; G2 += (c1[1] * f - G2) * k; B2 += (c1[2] * f - B2) * k; }
            if (oi && md > 24) { const k = md / 255, f = Math.min(1.12, L / 225) * 255; R2 += (c2[0] * f - R2) * k; G2 += (c2[1] * f - G2) * k; B2 += (c2[2] * f - B2) * k; }
            if (tb && mw > 24) { const k = mw / 255; if (tb.m) { R2 += (Math.min(255, r * tb.m[0]) - R2) * k; G2 += (Math.min(255, g * tb.m[1]) - G2) * k; B2 += (Math.min(255, bl * tb.m[2]) - B2) * k; } else { const w = Math.min(255, (r * 0.5 + g * 0.4 + bl * 0.1) * 1.55 + 18) , kk = k * tb.w; R2 += (w - R2) * kk; G2 += (w * 0.98 - G2) * kk; B2 += (w * 0.93 - B2) * kk; } }
            a[i] = R2; a[i + 1] = G2; a[i + 2] = B2; }
          cx.putImageData(d, 0, 0); } ct.needsUpdate = true; };
      if (!(oi || ti) || mk) return go();
      const im = new Image(); im.onload = () => { const c2 = document.createElement('canvas'); c2.width = c2.height = SZ; const x2 = c2.getContext('2d'); x2.drawImage(im, 0, 0, SZ, SZ); mk = x2.getImageData(0, 0, SZ, SZ).data; go(); }; im.src = 'textures/couple_mask.png';
    };
    window.__paintCouple(LS('mtOut') % OUT.length, LS('mtTob') % TOB.length);
  }
  await addScript('models/carreiro.js');
  for (const q of pushers) { const g2 = await glbParse('carreiro'); if (!g2) break; const m = g2.scene;
    m.traverse((o) => { if (o.isMesh) { const tx = o.material.map; if (tx) { tx.encoding = THREE.LinearEncoding; tx.needsUpdate = true; } o.material = new THREE.MeshLambertMaterial({ map: tx, color: 0xd2d2d2, skinning: true, side: THREE.DoubleSide }); o.castShadow = true; o.frustumCulled = false; cutRopes(o); } });
    q.g.children.forEach((ch) => { ch.visible = false; }); const h = new THREE.Group(); h.add(m); h.rotation.y = -Math.PI / 2; h.scale.setScalar(1.74); h.position.y = 0.87; q.g.add(h);
    const fix = (c) => { c.tracks.forEach((t) => { if (/position$/.test(t.name)) for (let i = 3; i < t.values.length; i += 3) { t.values[i] = t.values[0]; t.values[i + 2] = t.values[2]; } }); return c; };
    const mx = new THREE.AnimationMixer(m), clip = (n) => fix(g2.animations.find((a) => a.name === n) || g2.animations[0]);
    q.aRun = mx.clipAction(clip('run')); q.aIdle = mx.clipAction(clip('idle')); q.aRun.play(); q.aIdle.play(); if (q === pushers[1]) q.aRun.time = 0.58;
    q.sh = [m.getObjectByName('bone_7'), m.getObjectByName('bone_14')]; q.el = [m.getObjectByName('bone_8'), m.getObjectByName('bone_15')]; q.mx = mx; }
}
const pB = loadHD();
// ---------- v20: moving things to dodge (dog, walker, scooter, tuk-tuk, football) and landmarks (Monte church, fountains) ----------
const movers = [], MV = { dog: { h: 0.7, r: 0.4, half: 0.55, dmg: 8, act: 55, txt: 'WOOF!', warn: 'Dog on the road!' }, lady: { h: 1.62, r: 0.36, half: 0.4, dmg: 11, act: 50, txt: 'DESCULPE!', warn: 'Mind the senhora!' },
  scooter: { h: 1.72, r: 0.4, half: 1.0, dmg: 18, act: 100, txt: 'BEEP BEEP!', warn: 'Scooter coming up!' }, tuktuk: { h: 1.95, r: 0.68, half: 1.5, dmg: 14, act: 60, txt: 'HONK!', warn: 'Overtake the tuk-tuk!' }, ball: { h: 0.44, r: 0.3, half: 0.35, dmg: 0, act: 55, warn: 'Kick the ball!' } };
function carNear(q, pad) { return cars.find((c) => Math.abs(c.s - q) < c.half + pad); }
function mvSet(m, q, x, y, yaw) { const p = at(clamp(q, 2, LEN + 30), tmp2); m.g.position.set(p.x + p.tz * x, p.y + (y || 0), p.z - p.tx * x); m.g.rotation.set(0, Math.atan2(p.tx, p.tz) + yaw, 0); m.s = q; m.x = x; }
function mvRest(m) { m.t = -1; m.hit = 0; m.nm = 0; m.bump = 0; m.kv = 0; m.g.visible = true; const k = m.kind; if (k === 'dog') mvSet(m, m.s0, m.side * 1.9, 0, -m.side * Math.PI / 2); else if (k === 'lady') { mvSet(m, m.s0, -m.side * 2.05, 0, m.side * Math.PI / 2 - Math.PI / 2); } else if (k === 'scooter') mvSet(m, m.s0, m.side * 1.2, 0, Math.PI); else if (k === 'tuktuk') mvSet(m, m.s0, m.side * 1.1, 0, 0); else mvSet(m, m.s0, 0, 0.22, 0); }
function updateMovers(dt) {
  if (window.__idlers && (S.home || S.state === 'intro' || S.fin || S.s - CA < 60)) for (const mx of window.__idlers) mx.update(dt);
  for (const m of movers) { const d = m.s0 - S.s, D = m.def;
    if (d > D.act + 45 || S.home || S.state === 'intro') { if (m.t >= 0 || !m.init) { m.init = 1; mvRest(m); } if (m.mx) m.mx.update(dt); continue; }
    if (m.t < 0) { if (d < D.act && d > -3 && S.state === 'run') { m.t = 0; toast(D.warn); if (m.kind === 'scooter') { blip(520, 0.16, 0.2, 'square'); setTimeout(() => blip(520, 0.22, 0.2, 'square'), 230); } else if (m.kind === 'tuktuk') blip(330, 0.3, 0.18, 'square'); else if (m.kind === 'dog') { blip(300, 0.1, 0.2, 'sawtooth'); setTimeout(() => blip(260, 0.12, 0.2, 'sawtooth'), 160); } } else { if (m.mx) m.mx.update(dt); continue; } }
    if (S.state !== 'run' && !S.fin) { if (m.mx) m.mx.update(dt); continue; }
    m.t += dt; const t = m.t, k = m.kind; m.bump = Math.max(0, m.bump - dt);
    if (k === 'dog') { const ph = t * 1.25 + m.side * Math.PI / 2, x = 1.9 * Math.sin(ph), dir = Math.cos(ph) >= 0 ? 1 : -1; mvSet(m, m.s0, x, Math.abs(Math.sin(t * 9)) * 0.13 + m.bump * 1.5, dir * Math.PI / 2); m.g.rotation.x = Math.sin(t * 9) * 0.12; }
    else if (k === 'lady') { const x = clamp(-m.side * 2.05 + m.side * 1.15 * t, -2.05, 2.05), mov = Math.abs(x) < 2.04 ? 1 : 0; mvSet(m, m.s0, x, m.bump * 0.8, m.side * Math.PI / 2 - Math.PI / 2 + m.bump * 9); if (m.aW) { m.aW.setEffectiveWeight(mov ? 1 : 0.001); m.aI.setEffectiveWeight(mov ? 0.001 : 1); } }
    else if (k === 'scooter') { const q = m.s0 - 7.5 * t, c = carNear(q, 9), tx = c ? -c.side * 1.45 : m.side * 1.2; m.lx = m.lx === undefined || t < dt * 1.5 ? tx : m.lx + (tx - m.lx) * Math.min(1, dt * 1.6); mvSet(m, q, m.lx, 0, Math.PI); m.g.rotation.z = (tx - m.lx) * -0.12 + m.bump; m.g.visible = q > S.s - 45 && q > 4; }
    else if (k === 'tuktuk') { const q = m.s0 + 7 * t, c = carNear(q, 10), tx = c ? -c.side * 1.3 : m.side * 1.1 + Math.sin(t * 0.8) * 0.25; m.lx = m.lx === undefined || t < dt * 1.5 ? tx : m.lx + (tx - m.lx) * Math.min(1, dt * 1.4); mvSet(m, q, m.lx, Math.abs(Math.sin(t * 13)) * 0.015, 0); m.g.rotation.z = Math.sin(t * 6) * 0.015 + m.bump * 0.5; m.g.visible = q > S.s - 45 && q < LEN - 6; }
    else { m.kv = Math.max(0, m.kv - dt * 9); m.bs = (m.bs === undefined || t < dt * 1.5 ? m.s0 : m.bs) + (6 + m.kv) * dt; mvSet(m, m.bs, 1.6 * Math.sin(t * 1.4 + m.side), 0.22 + Math.abs(Math.sin(t * 4.5)) * (0.55 + m.kv * 0.12), 0); m.g.rotation.x = t * 9; m.g.visible = m.bs > S.s - 45 && m.bs < LEN - 4; }
    if (m.mx) m.mx.update(dt);
    if (S.state !== 'run' || !m.g.visible) continue;
    const ds = m.s - S.s, dx = m.x - S.x;
    if (!m.hit && Math.abs(ds) < D.half + 0.9 && Math.abs(dx) < D.r + 0.62) { m.hit = 1; m.bump = 0.5;
      if (k === 'ball') { m.kv = 22; m.hit = 0; if (!m.goal) { m.goal = 1; setTimeout(() => { m.goal = 0; }, 1500); addScore(150); popText('GOLO!', '#7dffa0'); blip(660, 0.12, 0.2, 'triangle'); setTimeout(() => blip(990, 0.2, 0.2, 'triangle'), 110); } }
      else { S.v *= 0.6; S.vx += (dx > 0 ? -1 : 1) * 3; S.shake = 1; popText(D.txt, '#ff6a4a'); blip(140, 0.25, 0.3, 'sawtooth'); G.combo = 0; if (window.__stumble) window.__stumble(); damage(D.dmg * S.diff); } }
    else if (!m.hit && !m.nm && ds < -D.half - 0.6) { m.nm = 1; if (k !== 'ball' && Math.abs(dx) < D.r + 1.45 && S.recover <= 0) { G.combo += 2; G.comboT = 3.2; addScore(50); popText('CLOSE CALL!', '#ffd35a'); blip(880, 0.1, 0.15, 'triangle'); } }
  }
}
async function loadWorld() {
  if (/lofi/.test(location.hash)) return;
  const free = (q) => { let n = 0; while (carNear(q, 9) && n++ < 6) q += 14; return q; };
  const PLAN = [[140, 'dog', 1], [235, 'ball', 1], [330, 'lady', -1], [500, 'scooter', 1], [600, 'tuktuk', -1], [700, 'dog', -1], [790, 'lady', 1], [880, 'ball', -1], [950, 'scooter', -1], [1080, 'tuktuk', 1], [1170, 'dog', 1], [1260, 'lady', -1], [1350, 'scooter', 1], [1440, 'ball', 1], [1530, 'tuktuk', -1], [1620, 'dog', -1], [1700, 'scooter', -1]];
  const add = (kind, g, s0, side, extra) => { const m = Object.assign({ kind, g, s0, side, def: MV[kind], t: -1 }, extra || {}); scene.add(g); movers.push(m); mvRest(m); return m; };
  // football: plain code, no download needed
  { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64; const c = cv.getContext('2d'); c.fillStyle = '#f4f4f0'; c.fillRect(0, 0, 128, 64); c.fillStyle = '#1b1b1d'; for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) { c.beginPath(); c.arc(i * 16 + 8, j * 16 + 8, 5.2, 0, 7); c.fill(); }
    const bm = new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(cv) }); for (const [q, k, sd] of PLAN) if (k === 'ball') { const g = new THREE.Group(), b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), bm); b.castShadow = true; g.add(b); add('ball', g, free(q), sd); } }
  for (const nm of ['dog', 'scooter', 'tuktuk']) { if (!(await addScript('models/' + nm + '.js')) || !(await loadProp(nm, MV[nm].h))) continue; for (const [q, k, sd] of PLAN) if (k === nm) add(nm, inst(nm), nm === 'dog' ? free(q) : q, sd); }
  if (await addScript('models/lady.js')) { let tex = null; for (const [q, k, sd] of PLAN) if (k === 'lady') { const g2 = await glbParse('lady'); if (!g2) break; const mdl = g2.scene;
      mdl.traverse((o) => { if (o.isMesh) { if (!tex) { tex = o.material.map; tex.encoding = THREE.LinearEncoding; tex.needsUpdate = true; } o.material = new THREE.MeshLambertMaterial({ map: tex, color: 0xd2d2d2, skinning: true }); o.castShadow = true; o.frustumCulled = false; } });
      const h = new THREE.Group(); h.add(mdl); h.scale.setScalar(1.62); h.position.y = 0.81; const g = new THREE.Group(); g.add(h);
      const fix = (c) => { c.tracks.forEach((t) => { if (/position$/.test(t.name)) for (let i = 3; i < t.values.length; i += 3) { t.values[i] = t.values[0]; t.values[i + 2] = t.values[2]; } }); return c; };
      const mx = new THREE.AnimationMixer(mdl), aW = mx.clipAction(fix(g2.animations.find((a) => a.name === 'walk') || g2.animations[0])), aI = mx.clipAction(fix(g2.animations.find((a) => a.name === 'idle') || g2.animations[0])); aW.play(); aI.play(); aW.setEffectiveWeight(0.001);
      add('lady', g, free(q), sd, { mx, aW, aI }); } }
  // street people in 3D: swap the flat photo cut-outs for models
  const idlers = []; window.__idlers = idlers;
  { const okT = (await addScript('models/tman.js')) && (await loadProp('tman', 1.8)), okW = (await addScript('models/twoman.js')) && (await loadProp('twoman', 1.78));
    const isP = (f) => /^(lf|lb|tf|tb|cp)\d|^tourists|^group|^carreiro_b/.test(f), isC = (f) => /^cp\d|^carreiro_b|^group/.test(f); let n = 0, nc = 0, ctex = null;
    for (const m of bbs.slice()) { const f = m.userData.f || ''; if (!isP(f)) continue; const u = m.userData; let g = null;
      if (isC(f) && (u.s < 40 || u.s > LEN) && nc < 3 && window.GLBS.carreiro) { const g2 = await glbParse('carreiro'); if (g2) { nc++; const mdl = g2.scene; mdl.traverse((o) => { if (o.isMesh) { if (!ctex) { ctex = o.material.map; ctex.encoding = THREE.LinearEncoding; ctex.needsUpdate = true; } o.material = new THREE.MeshLambertMaterial({ map: ctex, color: 0xd2d2d2, skinning: true, side: THREE.DoubleSide }); o.castShadow = true; o.frustumCulled = false; cutRopes(o); } });
          const h = new THREE.Group(); h.add(mdl); h.rotation.y = -Math.PI / 2; h.scale.setScalar(1.74); h.position.y = 0.87; g = new THREE.Group(); g.add(h); const mx = new THREE.AnimationMixer(mdl), a = mx.clipAction(g2.animations.find((c) => c.name === 'idle') || g2.animations[0]); a.play(); a.time = nc * 0.6; idlers.push(mx); } }
      else if (isC(f) && (u.s < 40 || u.s > LEN)) { m.visible = false; continue; }
      if (!g) { const nm = (n++ % 2) ? 'twoman' : 'tman'; if (!(nm === 'tman' ? okT : okW)) continue; g = inst(nm); g.scale.multiplyScalar(0.95 + ((n * 37) % 10) / 90); u.tw = ((n * 53) % 7) / 10 - 0.3; }
      m.visible = false; m.scale.set(0.0001, 0.0001, 0.0001); u.rep = g; scene.add(g); repPut(m); window.__reps = (window.__reps || 0) + 1; } }
  // landmarks
  if ((await addScript('models/church.js')) && (await loadProp('church', 30))) { const g = inst('church'), p = at(26, {}); g.position.set(p.x + p.tz * 30, p.y - 1.5, p.z - p.tx * 30); g.rotation.y = Math.atan2(p.tx, p.tz) - Math.PI / 2 + 0.5; scene.add(g); window.__church = g; }
  if ((await addScript('models/fountain.js')) && (await loadProp('fountain', 2.3))) for (const [q, sd] of [[215, 1], [560, -1], [760, 1], [1130, -1], [1400, 1], [1660, -1]]) { if (zoneAt(q) || carNear(q, 7)) continue; const g = inst('fountain'), p = at(q, {}); g.position.set(p.x + p.tz * (W - 0.42) * sd, p.y, p.z - p.tx * (W - 0.42) * sd); g.rotation.y = Math.atan2(p.tx, p.tz) - sd * Math.PI / 2; scene.add(g); cars.push({ s: q, side: sd, w: 0.8, half: 0.75 }); }
}
const pC = loadWorld();
{ const done = () => { const el = document.getElementById('load'); if (!el || el.dataset.done) return; el.dataset.done = 1; const b = document.getElementById('ldb'); if (b) b.style.width = '100%'; el.style.opacity = 0; setTimeout(() => el.remove(), 450); };
  const t0 = performance.now(), wait = () => { if (!LD.tex || performance.now() - t0 > 60000) done(); else setTimeout(wait, 120); };
  Promise.all([pA, pB, pC]).then(() => setTimeout(wait, 200), done); setTimeout(done, 90000); }
// ---------- loop ----------
function resize() { const vp = document.getElementById('vhp'), sa = (navigator.standalone || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches), w = innerWidth, h = sa && vp ? Math.max(innerHeight, vp.offsetHeight) : innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize(); reset(); setTimeout(resize, 400); setTimeout(resize, 1500);
let footT = 0, last = performance.now(), fpsAcc = 0, fpsN = 0;
function frame(now) {
  requestAnimationFrame(frame);
  let dt = Math.min(0.05, (now - last) / 1000); last = now; if (S.fin && S.finT < 0.5) dt *= 0.35;
  if (S.state === 'run') { const n = 2; for (let i = 0; i < n; i++) step(dt / n); }
  else if (S.state === 'crash' || S.state === 'crashed') { if (S.state === 'crash') crashStep(S.crashT < 1.3 ? dt * 0.45 : dt); }
  else if (S.state === 'intro') introStep(dt);
  else if (S.fin) { S.finT += dt; S.v = Math.max(0, S.v - 3 * dt); S.s = Math.min(S.s + S.v * dt, N - 3); }
  updateSparks(dt); updateSplinters(dt); updateCamera(dt); musicTick(S.state === 'run' ? S.v : 4);
  if (S.state === 'run' && (S.pushing || S.recover > 0.2 || S.v < 6)) { footT -= dt; if (footT <= 0) { footstep(); footT = clamp(0.5 - S.v * 0.02, 0.22, 0.5); } } updateCabins(now / 1000);
  updateMovers(dt);
  audioUpdate(S.state === 'run' || S.state === 'crash' ? S.v : 0, S.scrape, S.brake);
  hud.time.textContent = fmt(S.time); hud.kmh.textContent = Math.round(S.v * 3.6);
  { const [lo, hi] = limits(S.s); const gl = clamp(1 - (hi - S.x) / 0.7, 0, 1), gr = clamp(1 - (S.x - lo) / 0.7, 0, 1);
    hud.eL.style.opacity = S.state === 'run' ? gl : 0; hud.eR.style.opacity = S.state === 'run' ? gr : 0;
    hud.en.style.width = (S.energy * 100) + '%'; }
  hud.hp.style.width = S.hp + '%'; hud.hp.style.background = S.hp > 55 ? '#fff' : S.hp > 25 ? '#f0b040' : '#ff4a3a';
  hud.bar.style.width = clamp((S.s - CA) / (CB - CA) * 100, 0, 100) + '%';
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) hud.toast.style.opacity = 0; }
  { const hm = !!S.home, hh = hm || S.state === 'intro'; if (document.body.classList.contains('home') !== hh) { document.body.classList.toggle('home', hh); gs.style.display = vbtn.style.display = hh ? 'none' : ''; } if (hud.ov.classList.contains('home') !== hm) hud.ov.classList.toggle('home', hm);
    const cab = S.state === 'intro' && S.introT < TA; for (const m of pylM) m.visible = !cab || Math.hypot(m.position.x - camera.position.x, m.position.z - camera.position.z) > 70; }
  if (S.fin) confettiStep(dt); if (window.__coinFx) window.__coinFx(dt);
  renderer.render(scene, camera);
  fpsAcc += dt; fpsN++; if (fpsAcc > 1) { window.__fps = Math.round(fpsN / fpsAcc); fpsAcc = 0; fpsN = 0; }
}
requestAnimationFrame(frame);
window.__g = { S, start, at }; window.__dbg = { S, damage, G };
if (S.auto) setTimeout(start, 400);
})();
