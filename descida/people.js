/* The people of the street: sixteen solid, jointed people, each made from photographs of one person from the front, the back and the side (tests/ppl3).
   They stand in an A-shape in the file, arms a little out from the body, so every pose below says how far an arm hangs from the body and is turned into a joint angle with that person's own standing angle taken off. */
window.FOLKRIG = (() => {
  const DIR = 'models/people/', NM = ['hips', 'chest', 'head', 'armA', 'foreA', 'handA', 'armB', 'foreB', 'handB', 'legA', 'shinA', 'footA', 'legB', 'shinB', 'footB'], PA = { chest: 'hips', head: 'chest', armA: 'chest', foreA: 'armA', handA: 'foreA', armB: 'chest', foreB: 'armB', handB: 'foreB', legA: 'hips', shinA: 'legA', footA: 'shinA', legB: 'hips', shinB: 'legB', footB: 'shinB' }, ID = {}; NM.forEach((n, i) => { ID[n] = i * 3; });
  /* w: a woman; skirt: how far the legs may swing under the cloth; pace: walking speed; idle and act: what suits them while they wait and when the toboggan comes */
  const WHO = {
    avo: { idle: ['hips', 'talk', 'rest'], act: ['wave', 'clap'], pace: 0.8 }, floral: { w: 1, skirt: 0.8, idle: ['talk', 'clasp', 'hips'], act: ['cheer', 'wave', 'clap'] }, avoa: { w: 1, skirt: 0.55, idle: ['clasp', 'talk', 'hips'], act: ['clap', 'wave'], pace: 0.74 }, young: { idle: ['talk', 'rest', 'hips'], act: ['cheer', 'film', 'wave'] },
    hatlady: { w: 1, idle: ['clasp', 'talk'], act: ['film', 'wave', 'clap'] }, bucket: { idle: ['hips', 'talk'], act: ['film', 'wave', 'cheer'], pace: 0.9 }, pack: { idle: ['rest', 'talk'], act: ['film', 'cheer', 'wave'], pace: 1.08 }, yellow: { w: 1, skirt: 0.75, idle: ['talk', 'clasp', 'hips'], act: ['cheer', 'wave', 'film'] },
    folk: { w: 1, skirt: 0.55, idle: ['hips', 'clasp', 'talk'], act: ['wave', 'cheer', 'clap'] }, waiter: { skirt: 0.7, idle: ['hips', 'clasp', 'talk'], act: ['clap', 'wave'] }, farmer: { idle: ['hips', 'talk', 'rest'], act: ['wave', 'clap', 'cheer'], pace: 0.9 }, baker: { skirt: 0.8, idle: ['hips', 'talk'], act: ['wave', 'clap', 'cheer'] },
    father: { idle: ['hips', 'talk', 'rest'], act: ['wave', 'film', 'cheer'] }, mother: { w: 1, idle: ['talk', 'clasp', 'hips'], act: ['cheer', 'wave', 'clap'] }, boy: { kid: 1, idle: ['rest', 'hips'], act: ['cheer'], pace: 0.95 }, girl: { kid: 1, w: 1, skirt: 0.8, idle: ['rest', 'clasp'], act: ['cheer', 'wave'], pace: 0.95 } };
  /* who is out and about where: villagers and trippers at the top, families on the way down, tourists by the harbour, traders at the market, waiters and evening strollers in the old town */
  const CAST = { 0: ['avo', 'hatlady', 'farmer', 'mother', 'girl', 'folk', 'bucket', 'avoa'], 1: ['farmer', 'floral', 'father', 'boy', 'avoa', 'young', 'folk', 'avo'], 2: ['mother', 'boy', 'pack', 'yellow', 'father', 'girl', 'folk', 'young'], 3: ['bucket', 'yellow', 'pack', 'hatlady', 'folk', 'waiter', 'floral', 'boy'], 4: ['baker', 'folk', 'farmer', 'floral', 'bucket', 'avoa', 'hatlady', 'waiter'], 5: ['waiter', 'yellow', 'father', 'mother', 'folk', 'girl', 'pack', 'avo'] };
  const got = {}, wait = {};
  const load = (n) => wait[n] || (wait[n] = Promise.all([fetch(DIR + n + '.bin').then((r) => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }), new Promise((res, rej) => new THREE.TextureLoader().load(DIR + n + '.webp', res, undefined, rej))]).then(([b, map]) => {
    const T = THREE, L = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, L))), N = H.n; let o = 4 + L; const q = new Int16Array(b, o, N * 3), P = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) P[i] = q[i] / 8000; o += N * 6 + (N % 2 ? 2 : 0);
    const uv = new Uint16Array(b, o, N * 2); o += N * 4; const nq = new Int8Array(b, o, N * 4), nr = new Float32Array(N * 3); for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) nr[i * 3 + k] = nq[i * 4 + k] / 127; o += N * 4; const si = new Uint8Array(b, o, N * 4); o += N * 4; const sw = new Uint8Array(b, o, N * 4); o += N * 4; const ix = new Uint16Array(b.slice(o, o + H.i * 2));
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(nr, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2, true)); g.setAttribute('skinIndex', new T.BufferAttribute(new Uint8Array(si), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(new Uint8Array(sw), 4, true)); g.setIndex(new T.BufferAttribute(ix, 1)); g.computeBoundingBox(); g.boundingSphere = new T.Sphere(new T.Vector3(0, g.boundingBox.max.y * 0.52, 0), g.boundingBox.max.y * 0.78);
    map.flipY = false; map.anisotropy = 4; const J = {}; H.names.forEach((k, i) => { J[k] = H.j[i]; }); const an = (s) => Math.atan2(Math.abs(J['hand' + s][0] - J['arm' + s][0]), J['arm' + s][1] - J['hand' + s][1]);
    /* how far out the arms must hang so that the hands rest beside the hips or the skirt and not inside them */
    const wd = new Float32Array(48); for (let i = 0; i < N; i++) { let q = 0; for (let k = 0; k < 4; k++) { const b = si[i * 4 + k]; if (b > 2 && b < 9) q += sw[i * 4 + k]; } if (q > 50) continue; const r = Math.min(47, P[i * 3 + 1] / 0.04 | 0), z = Math.abs(P[i * 3 + 2]); if (z < 0.09) wd[r] = Math.max(wd[r], Math.abs(P[i * 3])); }
    const clear = (s) => { const x = Math.abs(J['arm' + s][0]), y = J['arm' + s][1], r = Math.hypot(J['hand' + s][0] - J['arm' + s][0], J['hand' + s][1] - y); let o = 0.1; for (; o < 0.6; o += 0.01) { let ok = 1; for (const [f, t] of [[0.75, 0.035], [1, 0.03], [1.25, 0.04]]) { const v = (y - Math.cos(o) * r * f) / 0.04 | 0; if (x + Math.sin(o) * r * f - t * r / 0.55 < Math.max(wd[v] || 0, wd[v + 1] || 0)) ok = 0; } if (ok) break; } return o; };
    return (got[n] = { n, g, map, J, mn: [clear('A'), clear('B')], wh: WHO[n], a: [an('A'), an('B')], l1: J.legA[1] - J.shinA[1], l2: J.shinA[1] - J.footA[1], mat: null }); }));
  const ready = (L) => Promise.all(L.map((n) => load(n).catch(() => null))).then(() => L.filter((n) => got[n]));
  /* the same sun, shade and lamplight as the rest of the street */
  const matOf = (p, sun) => p.mat || (p.mat = (() => { const m = new THREE.MeshLambertMaterial({ map: p.map, color: 0xb9b5b0, skinning: true, side: THREE.DoubleSide /* a turned wrist is thin enough to show its inside, which left holes in the hand */ }); m.customProgramCacheKey = () => 'people'; m.onBeforeCompile = (sh) => { sh.uniforms.gSun = sun; sh.fragmentShader = 'uniform float gSun;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(0.34, 0.22, 0.11), vec3(0.31, 0.255, 0.215), smoothstep(0.25, 0.6, gSun)); /* lamplight from the windows behind them at night, a little bounce off the walls by day */`).replace(/\( gl_FrontFacing \)/g, '( true )'); /* every face of a closed body is an outside: the odd one wound the wrong way round showed as a bright or dark triangle */ }; return m; })());
  const sn = Math.sin, PI = Math.PI;
  /* one person. h: fixed numbers between 0 and 1 that give them their own habits */
  const make = (n, sun, h) => { const p = got[n], T = THREE, wh = p.wh, m = new T.SkinnedMesh(p.g, matOf(p, sun)), B = NM.map((k) => { const b = new T.Bone(), q = p.J[k], r = PA[k] ? p.J[PA[k]] : [0, 0, 0]; b.position.set(q[0] - r[0], q[1] - r[1], q[2] - r[2]); return b; }); NM.forEach((k, i) => { if (PA[k]) B[NM.indexOf(PA[k])].add(B[i]); }); m.add(B[0]); m.updateMatrixWorld(true); m.bind(new T.Skeleton(B)); m.castShadow = m.receiveShadow = true;
    const g = new T.Group(), P = { m, B, n, a: p.a, mn: p.mn, l1: p.l1, l2: p.l2, hy: p.J.hips[1], w: !!wh.w, kid: wh.kid || 0, sk: wh.skirt || 1, cur: new Float32Array(45), tgt: new Float32Array(45), e: 0, yaw: 0, t: 0, ph: h[0] * 40, sp: (0.85 + h[1] * 0.35) * (wh.kid ? 1.2 : 1), see: 20 + h[2] * 20, face: (h[3] - 0.5) * 0.9, bend: 0, wk: 1, go: 0, pace: wh.pace || 1, idle: wh.idle[h[0] * wh.idle.length | 0], act0: wh.act[h[3] * wh.act.length | 0], jump: 0, size: 0.97 + h[2] * 0.07, mir: h[1] < 0.5 ? -1 : 1 };
    P.act = P.act0; P.jump = P.act === 'cheer' && (P.kid || h[2] > 0.5) ? 1 : 0; m.scale.set(P.size * P.mir, P.size, P.size); g.add(m); g.userData.folk = P;
    if (P.act === 'film') P.ph0 = phone(B[5]); return g; };
  let pg; const phone = (hand) => { const g = new THREE.Group(); pg = pg || [new THREE.BoxGeometry(0.076, 0.155, 0.009), new THREE.PlaneGeometry(0.068, 0.147), new THREE.MeshLambertMaterial({ color: 0x23262b }), new THREE.MeshBasicMaterial({ color: 0xd9a56a })]; const b = new THREE.Mesh(pg[0], pg[2]), s = new THREE.Mesh(pg[1], pg[3]); s.position.z = -0.0052; s.rotation.y = PI; g.add(b, s); b.position.y = s.position.y = 0.05; g.visible = false; hand.add(g); return g; };
  /* arm(o, side, out, fwd, turn, bend, in): the upper arm hangs `out` from the body and `fwd` forward, the elbow is bent by `bend` with the forearm leaning `in` towards the middle; pm turns the palm inwards (they were photographed with open palms) */
  let cp = null, ck = 1; const put = (i, x, y, z) => { const o = cp.tgt; o[i] += (x - o[i]) * ck; o[i + 1] += (y - o[i + 1]) * ck; o[i + 2] += (z - o[i + 2]) * ck; };
  const arm = (s, out, fwd, bend, inn, tw, hz, pm) => { const A = s === 'A', k = A ? 1 : -1, a = cp.a[A ? 0 : 1], lo = a * 0.62; if (out < lo) { inn += (lo - out) * 1.15; out = lo; } /* they were photographed with their arms held away: pressed flat against the body the shoulder swelled up */ put(ID['arm' + s], -fwd, 0, k * (out - a)); put(ID['fore' + s], -bend, k * (tw || 0), -k * inn); put(ID['hand' + s], 0, -k * (pm || 0), k * (hz || 0)); };
  const hang = (s, f) => { const o = Math.max(0.15, cp.mn[s === 'A' ? 0 : 1]); arm(s, o, f, 0.24, 0.02 + (o - 0.15) * 0.35, -0.55, 0, 0.6); };
  const POSE = {
    rest(t) { hang('A', 0.03 * sn(t)); hang('B', -0.03 * sn(t)); },
    hips(t) { hang('A', 0.03 * sn(t)); arm('B', 0.82, -0.18, 0.3, 1.62); },
    clasp(t) { arm('A', 0.13, 0.2, 0.86, 0.56, 0, 0, 0.9); arm('B', 0.13, 0.24, 0.8, 0.56, 0, 0, 0.9); },
    talk(t) { const a = sn(t * 2.3) * 0.5 + sn(t * 3.7) * 0.3, g = Math.max(0, sn(t * 0.7)), k = ck; POSE.rest(t); ck = k * g; arm('A', 0.24 + 0.08 * a, 0.28, 1.35 + 0.35 * a, 0.12 - 0.25 * a); ck = k; },
    wave(t) { const a = sn(t * 8.5); hang('A', 0); arm('B', 1.95 + 0.06 * a, 0.12, 0, -0.85 + 0.4 * a, 0, 0.18 * a); },
    cheer(t) { const a = sn(t * 9), b = sn(t * 4.5); arm('A', 2.42 + 0.14 * a, 0.18 + 0.1 * b, 0, -0.18 + 0.2 * a, 0, 0.15 * a); arm('B', 2.42 - 0.14 * a, 0.18 - 0.1 * b, 0, -0.18 - 0.2 * a, 0, -0.15 * a); },
    clap(t) { const a = Math.abs(sn(t * 8)), q = 0.55 - 0.3 * a; arm('A', 0.16, 0.42, 1.5, q, 0, 0, 1.35); arm('B', 0.16, 0.42, 1.5, q, 0, 0, 1.35); },
    /* bent to a camera on its tripod, both hands on it */
    snap() { arm('A', 0.28, 0.75, 0.95, 0.42); arm('B', 0.28, 0.75, 0.95, 0.42); },
    film(t) { const a = sn(t * 1.7) * 0.03; arm('A', 0.3, 0.95 + a, 1.05, 0.22); arm('B', 0.3, 0.72 + a, 1.3, 0.45); },
    /* arms flung wide and paddling at the air */
    fling(t) { const a = sn(t * 26); arm('A', 1.75 + 0.45 * a, 0.2 + 0.4 * sn(t * 19), 0.25, -0.3); arm('B', 1.75 - 0.45 * a, 0.2 - 0.4 * sn(t * 19), 0.25, -0.3); },
  };
  const qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
  /* d: how far away the toboggan is (metres ahead, minus when it has gone by), ang: where it is, seen from them */
  const tick = (p, dt, d) => { const o = p.tgt, t = (p.t += dt * p.sp) + p.ph; o.fill(0); cp = p; ck = 1; const want = d.on && d.s < p.see && d.s > -14 ? 1 : 0; p.e += (want - p.e) * Math.min(1, dt * (want ? 4.5 : 1.8));
    POSE[p.go > 0.4 ? 'rest' : p.idle](t); if (p.e > 0.01) { ck = p.e; (POSE[p.act] || POSE.wave)(t); ck = 1; }
    /* weight moves from foot to foot, the chest breathes, the head looks about, and once the toboggan is in sight they watch it all the way past */
    const sh = sn(t * 0.55) * (p.still ? 0.2 : 1), br = sn(t * 1.6), look = Math.max(p.e, d.on && d.s < 60 && d.s > -30 ? 0.6 : 0), a = Math.max(-1.7, Math.min(1.7, d.ang)); p.yaw += (a * look + (1 - look) * (p.face + 0.35 * sn(t * 0.31)) - p.yaw) * Math.min(1, dt * 6);
    const j = p.jump ? Math.abs(sn(t * 6.2)) * p.e : 0, f = p.go, u = t * 5.2 / p.sp * p.wk, st = 0.045 * sh * (1 - p.e) * (1 - f); put(0, 0, p.yaw * 0.2, st + 0.03 * sn(t * 4.5) * p.e); put(3, p.bend + (p.still ? 0.2 : 0) + 0.015 * br - 0.05 * p.e + 0.03 * f, p.yaw * 0.3 + 0.09 * sn(u) * f, -1.5 * st); put(6, -0.03 - p.bend * 0.6 + 0.04 * sn(t * 0.9), p.yaw * 0.5, 0.05 * sn(t * 0.43));
    for (const [s, q, k] of [['A', 0, 1], ['B', PI, -1]]) { const L = ID['leg' + s], K = ID['shin' + s], F = ID['foot' + s]; let lg = 0, kn = 0; o[L + 2] = -st;
      if (st * k < 0) { kn += Math.abs(st) * 3.2; lg -= Math.abs(st) * 1.6; } /* the leg that carries no weight goes soft */
      if (p.jump) { const c = (1 - Math.min(1, j * 2.5)) * p.e; lg -= 0.42 * c; kn += 0.8 * c; }
      if (f) { const y = u + q; lg += (-0.44 * sn(y) - 0.04) * f * p.sk; kn += (0.1 + 0.85 * Math.max(0, sn(y - 1.9))) * f * (0.4 + 0.6 * p.sk); if (p.e < 0.5) o[ID['arm' + s]] += 0.4 * sn(y) * f; }
      if (p.fly > 0) { lg += ((k > 0 ? -0.95 : -0.35) * p.sk - lg) * p.fly; kn += ((k > 0 ? 1.3 : 0.9) - kn) * p.fly; o[L + 2] = k * 0.22 * p.sk * p.fly; }
      if (p.sq > 0) { lg -= 0.62 * p.sq; kn += 1.15 * p.sq; }
      o[L] = lg; o[K] = kn; o[F] = -(lg + kn) * (1 - 0.55 * f) * (p.fly > 0 ? 0.3 : 1); }
    if (p.fly > 0) { ck = p.fly; POSE.fling(p.t); ck = 1; o[6] = -0.2 * p.fly; }
    const c = p.cur, kk = Math.min(1, dt * (p.fly > 0 || p.sq > 0 ? 24 : 11)); for (let i = 0; i < 45; i++) c[i] += (o[i] - c[i]) * kk; for (let i = 0; i < 15; i++) p.B[i].rotation.set(c[i * 3], c[i * 3 + 1], c[i * 3 + 2]);
    /* the hips sink by as much as the straighter leg has shortened, so the feet stay on the ground */
    const hgt = (s) => { const x = c[ID['leg' + s]], z = c[ID['leg' + s] + 2] + c[2], y = x + c[ID['shin' + s]]; return (p.l1 * Math.cos(x) + p.l2 * Math.cos(y)) * Math.cos(z); }; const dn = p.l1 + p.l2 - Math.max(hgt('A'), hgt('B')); p.B[0].position.y = p.hy - dn * (1 - Math.max(0, p.fly || 0)) + j * 0.17;
    if (p.ph0) { p.ph0.visible = p.e > 0.35; qa.set(0, 0, 0, 1); for (const n of [0, 1, 3, 4, 5]) qa.multiply(p.B[n].quaternion); p.ph0.quaternion.copy(qa.conjugate()).multiply(qb.setFromAxisAngle(UP, p.yaw * 0.5)); } };
  /* quick little steps or long ones: so many a second that the feet do not slide at v metres a second */
  const stride = (p, v) => { p.wk = v * PI / (5.2 * 2 * (p.l1 + p.l2) * p.size * sn(0.44 * p.sk)); };
  return { stride, WHO, CAST, NM, ID, POSE, got, load, ready, make, tick };
})();
