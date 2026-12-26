/* act.js: a fall as a piece of comedy. Nothing in here is left to chance: who does what, when, and where he stands while he does it has been written down beforehand, like a sketch on a stage.
   Up to v73 everybody was thrown about by the laws of nature, and that was only ever untidy. A joke needs an order: they see it coming; one thing goes wrong, and you see exactly which; everybody holds still for as long as it takes to laugh; and
   then one small thing more.
   The camera stands down the road, looks back up it and stays where it is. All of it is worked out from the time since the blow, so any moment of it can be looked at by itself.
   Lengths are metres in the street's own frame: s down the road, x across it (to the left when you look down it), h up from the paving. A body with no turn looks down the road, which is at you.
   STAGED(THREE, X): X = { S, at, W, LB, cars, ramps, movers, sled, end, limits, rig(q), hat(kind), scene, puff(s, x, n, size), cue(name, x) } */
window.STAGED = (THREE, X) => {
  const { S, at, W, LB } = X, V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion(), PI = Math.PI, cl = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
  /* how something gets from one moment to the next */
  const E = { lin: (k) => k, io: (k) => k * k * (3 - 2 * k), out: (k) => 1 - Math.pow(1 - k, 3), in: (k) => k * k, fall: (k) => k * k * k, snap: (k) => { const q = 1 - k; return 1 - q * q * q * q * q; }, back: (k) => { const q = k - 1; return 1 + 2.9 * q * q * q + 1.9 * q * q; }, cut: (k) => k < 1 ? 0 : 1 };
  /* a value over time: [[when, what, how it gets there], ...] */
  const val = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return mix(K[i - 1][1], K[i][1], E[K[i][2] || 'io']((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
  const pose = (K, t, o, z) => { let i = 1; while (i < K.length && t >= K[i][0]) i++; if (i >= K.length || t <= K[0][0]) { const p = K[i >= K.length ? K.length - 1 : 0][1]; return LB.mix(p, p, 0, o, z); } return LB.mix(K[i - 1][1], K[i][1], E[K[i][2] || 'io']((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), o, z); };

  /* ---------- the body as it is built: once for everybody ---------- */
  const HL = 0, HR = 1, SL = 2, SR = 3, HD = 4, EL = 5, HL2 = 6, ER = 7, HR2 = 8, KL = 9, AL = 10, KR = 11, AR = 12, N = 13;
  const NM = ['thighL', 'thighR', 'uarmL', 'uarmR', '', 'farmL', 'handL', 'farmR', 'handR', 'shinL', 'footL', 'shinR', 'footR'], RAD = [0.125, 0.125, 0.105, 0.105, 0.115, 0.05, 0.045, 0.05, 0.045, 0.065, 0.085, 0.065, 0.085];
  const LIMBS4 = [['aL', SL, EL, HL2, 1], ['aR', SR, ER, HR2, 1], ['lL', HL, KL, AL, 0], ['lR', HR, KR, AR, 0]];
  const v1 = V(), v2 = V(), v3 = V(), v4 = V(), v5 = V(), v6 = V(), q1 = Q(), q2 = Q(), q3 = Q(), q4 = Q(), e1 = new THREE.Euler(), m1 = new THREE.Matrix4(), sc1 = V(), P0 = {}, P1 = {}, J = []; for (let i = 0; i < N; i++) J.push(V());
  const eul = (r, o) => o.setFromEuler(e1.set(r[0], r[1], r[2], 'YXZ'));
  const built = new WeakMap();
  function build(L, k) { let B = built.get(L); if (B && B.k === k) return B; const P = (n) => L.pos[n].clone().multiplyScalar(k); B = { k, z: L.restPose, skirt: !!L.skirt, pel: P('pelvis'), sp: P('spine'), ch: P('chest'), hd: P('head') }; B.r = NM.map((n) => n ? P(n) : V()); B.r[HD].copy(B.hd).add(v1.set(0, 0.13 * k, 0.03 * k)); const D = (a, b) => B.r[a].distanceTo(B.r[b]); B.u = v1.copy(B.r[SL]).add(B.r[SR]).distanceTo(v2.copy(B.r[HL]).add(B.r[HR])) / 2 / 0.52; B.rad = RAD.map((v) => v * B.u); B.len = { aL: [D(SL, EL), D(EL, HL2)], aR: [D(SR, ER), D(ER, HR2)], lL: [D(HL, KL), D(KL, AL)], lR: [D(HR, KR), D(KR, AR)] }; built.set(L, B); return B; }

  /* ---------- the street ---------- */
  const rise = (s) => (at(cl(s + 0.6, 0, X.end), P0).y - at(cl(s - 0.6, 0, X.end), P1).y) / 1.2;
  const spot = (s, x, h, o) => { const p = at(cl(s, 0, X.end), P0); return o.set(p.x + p.tz * x, p.y + h, p.z - p.tx * x); };
  /* looks down the road; lie: how far it lies on the slope and does not stand upright on it */
  const down = (s, lie, o) => { const p = at(cl(s, 0, X.end), P0), a = Math.atan2(p.tx, p.tz); return o.setFromEuler(e1.set(-Math.atan(rise(s)) * lie, a, 0, 'YXZ')); };

  /* ---------- setting a body down ----------
     a.o: { s, x, h, T: [x, y, z] turn, lie, sq: squeezed to, ax: along which of its own axes, flat: how flat the soles stand } and the pose a.p */
  const DP = Q(), DS = Q(), DC = Q(), W1 = Q();
  function lowest(B, q, p, sl, tx, tz, hips) { DP.copy(q).multiply(eul(p.pelvis || B.z.pelvis, q4)); DS.copy(DP).multiply(eul(p.spine, q4)); DC.copy(DS).multiply(eul(p.chest, q4)); q3.copy(DC).multiply(eul(p.head, q4)); v2.copy(B.sp).sub(B.pel).applyQuaternion(DP); v3.copy(B.ch).sub(B.sp).applyQuaternion(DS).add(v2);
    for (const i of [SL, SR]) J[i].copy(B.r[i]).sub(B.ch).applyQuaternion(DC).add(v3); J[HD].copy(B.r[HD]).sub(B.hd).applyQuaternion(q3).add(v1.copy(B.hd).sub(B.ch).applyQuaternion(DC)).add(v3); for (const i of [HL, HR]) J[i].copy(B.r[i]).sub(B.pel).applyQuaternion(DP);
    for (const [n, a, j, e, arm] of LIMBS4) { const u = p[n + 'u'], f = p[n + 'f'], L = B.len[n], D = arm ? DC : DP; J[j].set(u[0], u[1], u[2]).normalize().multiplyScalar(L[0]).applyQuaternion(D).add(J[a]); J[e].set(f[0], f[1], f[2]).normalize().multiplyScalar(L[1]).applyQuaternion(D).add(J[j]); }
    let y = 1e9; for (let i = 0; i < (hips ? 2 : N); i++) y = Math.min(y, J[i].y - sl * (J[i].x * tx + J[i].z * tz) - B.rad[i]); return y; }
  function set(a, o, p) { const B = a.B, L = a.L, r = a.r, sl = rise(o.s), sq = o.sq || 1, w = 1 / Math.sqrt(sq); down(o.s, o.lie || 0, W1); q1.copy(W1).multiply(eul(o.T || [0, 0, 0], q2)); const g = at(cl(o.s, 0, X.end), {});
    if (o.flat > 0) { /* the soles flat on the road, whatever the legs do */ p.footL[0] = p.footL[1] = p.footL[2] = p.footR[0] = p.footR[1] = p.footR[2] = 0; L.pose(p); down(o.s, 1, q2); q2.premultiply(q3.copy(q1).conjugate()); for (const [f, h, k] of [['footL', 'shinL', 1], ['footR', 'shinR', -1]]) { q3.copy(L.D[h]).conjugate().multiply(q2).multiply(eul([a.sole || 0, 0.16 * k, 0], q4)); if (q3.w < 0) q3.set(-q3.x, -q3.y, -q3.z, -q3.w); q4.set(0, 0, 0, 1).slerp(q3, o.flat); e1.setFromQuaternion(q4, 'YXZ'); p[f][0] = e1.x; p[f][1] = e1.y; p[f][2] = e1.z; } }
    const low = lowest(B, q1, p, sl, g.tx, g.tz, o.on /* sits on something: his seat counts, not his heels */); a.pel = (a.pel || V()).set(g.x + g.tz * o.x, g.y + o.h - low * sq, g.z - g.tx * o.x); if (o.hip) a.pel.copy(o.hip);
    if (o.ax === 'z') sc1.set(w, w, sq); else sc1.set(w, sq, w); v1.copy(B.pel).multiply(sc1).applyQuaternion(q1); v2.copy(a.pel).sub(v1); m1.compose(v2, q1, sc1.multiplyScalar(B.k)).multiply(a.rel); m1.decompose(r.o.position, r.o.quaternion, r.o.scale);
    r.tp = p; r.s = o.s; r.x = o.x; r.h = Math.max(0, o.h); r._gy = g.y; shades(a, o, sl, g); }
  /* the dark patches under them, as tumble.js has them: where, and how high above the road */
  const SH = [[HL, HR], [SL, SR], [HL, SR], [HD, HD], [KL, KL], [KR, KR], [AL, AL], [AR, AR], [EL, EL], [ER, ER], [HL2, HL2], [HR2, HR2]];
  function shades(a, o, sl, g) { const c = a.r.tb.sh; for (let i = 0; i < SH.length; i++) { const u = J[SH[i][0]], w = J[SH[i][1]], x = (u.x + w.x) / 2, y = (u.y + w.y) / 2, z = (u.z + w.z) / 2; c[i * 3] = a.pel.x + x; c[i * 3 + 1] = a.pel.z + z; c[i * 3 + 2] = Math.max(0, a.pel.y + y - g.y - sl * (x * g.tx + z * g.tz) - a.B.rad[SH[i][0]]); } }

  /* ---------- the poses ----------
     x to its own left, y up, z the way it looks. Each has to be readable as a black shape on a white wall */
  const b2 = LB.both, POSE = {
    grip: b2({ spine: [-0.3, 0, 0], chest: [-0.22, 0, 0], head: [-0.3, 0, 0], aLu: [0.72, -0.62, 0.22], aLf: [0.28, -0.62, 0.72] }),
    seated: b2({ spine: [-0.06, 0, 0], chest: [-0.06, 0, 0], head: [-0.05, 0, 0], aLu: [0.5, -0.8, 0.35], aLf: [0.05, -0.12, 1] }),
    rocket: b2({ spine: [-0.1, 0, 0], chest: [-0.12, 0, 0], head: [-0.2, 0, 0], aLu: [0.45, 0.9, 0.05], aLf: [0.3, 1, 0.05], lLu: [0.16, -1, 0.02], lLf: [0.1, -1, -0.12], footL: [0.6, 0, 0] }),
    pencil: b2({ spine: [-0.05, 0, 0], chest: [-0.05, 0, 0], head: [0.1, 0, 0], aLu: [0.24, 1, 0.12], aLf: [0.12, 1, 0.08], lLu: [0.07, -1, 0.1], lLf: [0.03, -1, 0.02], footL: [0.5, 0, 0] }),
    crouch: b2({ pelvis: [0.42, 0, 0], spine: [0.34, 0, 0], chest: [0.2, 0, 0], head: [-0.62, 0, 0], aLu: [0.72, -0.12, 0.7], aLf: [0.35, 0.1, 1], lLu: [0.42, -0.1, 0.9], lLf: [0.06, -0.86, -0.52] }),
    tada: b2({ pelvis: [-0.04, 0, 0], spine: [-0.13, 0, 0], chest: [-0.16, 0, 0], head: [0.3, 0, 0], aLu: [0.86, 0.5, 0.04], aLf: [0.34, 0.94, 0.08], lLu: [0.035, -1, 0.02], lLf: [0.02, -1, -0.02] }),
    uhoh: b2({ pelvis: [0, 0, 0], spine: [-0.12, 0, 0], chest: [-0.16, 0, 0], head: [-0.8, 0, 0], aLu: [0.8, 0.5, 0.08], aLf: [0.6, 0.9, 0.2], lLu: [0.05, -1, 0.06], lLf: [0.03, -1, -0.06] }),
    oh: b2({ pelvis: [0, 0, 0], spine: [0.02, 0, 0], chest: [0.02, 0, 0], head: [0.06, 0, 0], aLu: [0.86, -0.3, 0.12], aLf: [0.72, 0.62, 0.3], lLu: [0.05, -1, 0.06], lLf: [0.03, -1, -0.06] }) };
  /* flat on the road under somebody, his chin on the stones, looking at you from under her: one above the other, that is the picture */
  const RUG = b2({ spine: [-0.06, 0, 0], chest: [-0.26, 0, 0], head: [-1.12, 0, 0], aLu: [0.98, 0.16, 0.2], aLf: [0.12, 1, 0.08], lLu: [0.24, -1, 0.02], lLf: [0.16, -1, -0.04], footL: [1, 0, 0] });
  const TOP = (skirt) => { const s = skirt ? 0.06 : 0.2; return b2({ spine: [0.03, 0, 0], chest: [0, 0, 0], head: [0.02, 0, 0], aLu: [0.3, -0.88, 0.3], aLf: [-0.12, -0.5, 0.88], lLu: [s, -0.14, 1], lLf: [s * 0.5, -0.42, 1], footL: [-0.15, 0, 0] }); };
  const MAN = { stand: b2({ aLu: [0.24, -0.86, 0.42], aLf: [0.02, -0.36, 0.93], lLu: [0.1, -1, 0], lLf: [0.05, -1, -0.03] }), hang: b2({ spine: [0.1, 0, 0], chest: [0.05, 0, 0], head: [-0.62, 0, 0], aLu: [0.42, -0.62, 0.62], aLf: [-0.05, -0.12, 0.98], lLu: [0.14, -1, -0.1], lLf: [0.08, -1, -0.35], footL: [0.5, 0, 0] }), bend: b2({ pelvis: [0.25, 0, 0], spine: [0.2, 0, 0], head: [-0.35, 0, 0], aLu: [0.3, -0.6, 0.72], aLf: [0.05, 0.05, 1], lLu: [0.2, -0.6, 0.75], lLf: [0.05, -0.85, -0.5] }), ouch: b2({ spine: [0.1, 0, 0], chest: [0.06, 0, 0], head: [0.16, 0, 0], aLu: [0.78, 0.35, 0.48], aLf: [-0.72, 0.66, -0.1], lLu: [0.12, -1, 0.08], lLf: [0.06, -1, -0.12] }) };
  const turned = (p, k) => { const o = {}; for (const n in p) o[n] = p[n]; for (const n in k) o[n] = k[n].map((v, i) => v + ((p[n] || [0, 0, 0])[i] || 0)); return o; };

  /* ---------- where it is played ----------
     The toboggan has stopped dead at S.s. A few metres further down there has to be a free piece of road for the actors, and beyond that a place for the camera from which you see both */
  const solid = (s, x, r) => { let v = 0; for (const c of X.cars) if (!c.dead && !c.pier && Math.abs(c.s - s) < c.half + r && x * c.side > W - c.w - r) v++; for (const q of X.ramps) if (!q.off && s > q.s - r && s < q.s + q.len + r && Math.abs(x - q.cx) < q.hw + r) v++; return v; };
  const aim = (s, x, s1, x1) => { spot(s, x, 0, v1); spot(s1, x1, 0, v2); const p = at(cl(s, 0, X.end), P0), a = v2.x - v1.x, b = v2.z - v1.z; return Math.atan2(a * p.tz - b * p.tx, -(a * p.tx + b * p.tz)); }; /* how far to the left of straight up the road */
  function place() { let best = null; const s0 = S.s, x0 = A.x0; for (let d = 5.6; d <= 10.4; d += 0.6) for (const x of [0, 0.5, -0.5, 1, -1]) for (const cx of [0.4, -0.4, 1, -1, 1.5, -1.5]) for (const e of [5.2, 4.7]) { const s = s0 + 1.35 + d, c = s + e; if (c > X.end - 3) continue; const a = aim(c, cx, s, x), b = aim(c, cx, s0, x0), g = Math.abs(a - b); let v = Math.abs(d - 7) * 0.12 + Math.abs(x) * 0.25 + Math.abs(cx) * 0.1 + (g < 0.13 ? (0.13 - g) * 22 : g > 0.24 ? (g - 0.24) * 14 : 0) + (5.2 - e) * 0.5;
        v += solid(s, x, 0.55) * 4 + solid(s, x + 0.8, 0.25) * 1.5 + solid(s, x - 0.8, 0.25) * 1.5 + solid(c, cx, 0.7) * 5; for (let k = 1; k < 6; k++) v += solid(mix(c, s, k / 6), mix(cx, x, k / 6), 0.2) * 1.2 + solid(mix(s, s0 + 1.6, k / 6), mix(x, x0, k / 6), 0.15) * 0.5; if (!best || v < best.v) best = { v, s, x, c, cx, a, b }; } return best; }

  /* ---------- the running order ---------- */
  const A = { on: 0, t: 0, len: 6.6, X, fov: 0 }, NOSE = 1.25 * 1.1, H1 = [0, 0, 0];
  /* the first sketch: "And... perfect!"
     The basket stops dead and stands up on its nose. The two men still have hold of it and look over the edge. The two riders look at each other. Then they are gone, straight up. Nobody in the picture; the men look up. He comes down on both
     feet, dead centre, arms in the air: perfect. The men look up again; he has not seen it yet. A shadow grows round him; he looks up; and she comes down on top of him, still sitting as she sat. Everything stops. She looks left; she looks
     right: where is he? Last of all, slowly, a straw hat, onto her head */
  const T = { up: 0.3, look: 0.62, dip: 1.02, go: 1.2, drop: 1.52, thud: 1.86, one: 2.42, ta: 2.72, seen: 3.1, dark: 3.12, uh: 3.42, you: 3.78, two: 4.16, left: 4.9, right: 5.36, front: 5.82, hat: 6.36, tap: 6.74, end: 7.5, shot: 4.125 };
  const TILT = [[0, 0], [T.up, 1.1, 'out'], [0.46, 0.94], [0.62, 1.0], [0.82, 1.04], [T.dip - 0.04, 0.97], [T.dip + 0.1, 0.78, 'out'], [T.go + 0.03, 1.12, 'in'], [T.drop, 0.96, 'out'], [T.thud, 0, 'in'], [T.thud + 0.09, 0.09, 'out'], [T.thud + 0.18, 0, 'in']];
  A.T = T;
  /* the toboggan at time t: stands on its nose, which stays where it is */
  const sledAt = (t, pos, q) => { const s = S.s, a = val(TILT, t); down(s, 1, q); spot(s + NOSE, A.x0, 0.03, pos); q2.setFromEuler(e1.set(a, 0, val([[0, A.yaw || 0], [0.25, 0, 'out']], t) * 0.4, 'YXZ')); q.multiply(q2); v1.set(0, 0.03, NOSE).applyQuaternion(q); pos.sub(v1); };
  const ps = V(), qs = Q(), one = V().set(1, 1, 1), M = new THREE.Matrix4(), tmpP = {};

  function begin(cast) { const men = [], two = []; A.x0 = S.x; { const [a, b] = X.limits(S.s); A.x0 = cl(S.x, a, b); } A.t = 0; A.cue = 0; A.on = 1; A.done = 0; const P = A.pl = place(); if (!P || P.v > 6) { A.on = 0; return false; } X.sled.updateMatrixWorld(true); const inv = M.copy(X.sled.matrixWorld).invert().clone(), sk = X.sled.scale.x; A.ks = sk;
    for (const q of cast) { const L = q.seat ? (X.rig(q) || {}).lm : q.lm; if (!L) { A.on = 0; return false; } const r = q.rd = { q, o: q.g, full: true, act: 1, tb: { sh: new Float32Array(SH.length * 3) }, tp: null, t: 0, bn: 0, su: 0, pre: 0, vs: 0, vx: 0, vh: 0, h: 0, s: S.s, x: S.x, k0: q.g.scale.x || 1 }; L.root.updateWorldMatrix(true, true); const k = L.root.getWorldScale(sc1).x, a = { r, q, L, B: build(L, k), p: {}, rel: new THREE.Matrix4().copy(L.root.matrixWorld).invert().multiply(q.g.matrixWorld), in: null, rg: q.seat ? X.rig(q) : null };
      /* where his hips are in the basket */ v1.setFromMatrixPosition(L.B.pelvis.matrixWorld).applyMatrix4(inv); a.in = v1.clone(); r.a = a; X.list.push(r); (q.seat ? two : men).push(a); }
    two.sort((a, b) => b.in.x - a.in.x); /* who comes down first and ends up underneath: a man, if there is one */ let u = two[0].B.skirt && !two[1].B.skirt ? 1 : !two[0].B.skirt && two[1].B.skirt ? 0 : Math.random() < 0.5 ? 0 : 1; A.a = two[u]; A.b = two[1 - u]; men.sort((a, b) => b.in.x - a.in.x); A.men = men; for (const a of [A.a, A.b]) { a.rg.on = 1; a.rg.r = a.r; a.rg.act = null; X.scene.attach(a.q.g); } for (const m of men) X.scene.attach(m.q.g);
    A.hidden = []; for (const m of X.movers) if (m.g && m.g.visible && m.s > S.s - 5 && m.s < P.c + 1.5) { m.g.visible = false; A.hidden.push(m.g); } for (const m of X.standers) if (m.g && m.g.visible && m.s > S.s - 5 && m.s < P.c + 1.5) { m.g.visible = false; A.hidden.push(m.g); } if (X.coins && X.coins.visible) { X.coins.visible = false; A.hidden.push(X.coins); } /* nothing glitters behind the actors */
    /* what it ran into belongs in the first picture: beside a parked car the camera steps out to the other side, and has it at the edge */
    A.car = null; for (const c of X.cars) if (!c.dead && !c.pier && c.s - c.half > S.s && c.s - c.half < S.s + 4 && Math.abs(c.side * (W - c.w / 2) - A.x0) < c.w / 2 + 0.9) A.car = c; A.x1 = A.car ? -A.car.side * 1.35 : mix(A.x0, P.cx, 0.35); A.s1 = A.car ? 5.7 : 4.9;
    if (!A.hat) { A.hat = X.hat('boater'); A.hat.matrixAutoUpdate = false; } A.hat.visible = false; X.scene.add(A.hat); sample(0); return true; }
  function end() { if (!A.on) return; A.on = 0; if (A.hat) X.scene.remove(A.hat); for (const g of A.hidden || []) g.visible = true; A.hidden = []; for (const a of [A.a, A.b]) if (a && a.rg) a.rg.fx = null; }

  const inBasket = (a, t, o, p) => { sledAt(t, ps, qs); o.hip = (a.hip || (a.hip = V())).copy(a.in).multiplyScalar(A.ks).applyQuaternion(qs).add(ps); o.s = S.s; o.x = A.x0; o.h = 0; const tilt = val(TILT, t); o.T = [tilt, 0, 0]; o.lie = 1; return o; };
  const life = (p, t, k) => { p.chest[0] += Math.sin(t * 5.2) * 0.018 * k; p.head[2] += Math.sin(t * 2.3) * 0.02 * k; };
  /* over the heads of the two men and down the road, from where he sat */
  const ahead = (r, up, x, o) => { const k = E.out(cl(up / 1.15, 0, 1)), s = S.s + r.in.z * A.ks + 0.9; spot(s, A.x0 + r.in.x, 0, v3); spot(mix(s, A.pl.s, k), mix(A.x0 + r.in.x, x, k), 0, v4); o.hip.x += v4.x - v3.x; o.hip.z += v4.z - v3.z; };
  function sample(t) { const P = A.pl, a = A.a, b = A.b, sa = a.in.x > b.in.x ? 1 : -1, g = 26;
    X.sled.scale.setScalar(A.ks); sledAt(t, X.sled.position, X.sled.quaternion); X.sled.updateMatrixWorld();
    /* the two riders. sg: on which side he sits (+1: the left) */
    for (const [r, sg, first] of [[a, sa, 1], [b, -sa, 0]]) { const z = r.B.z, p = r.p; let o = { s: S.s, x: 0, h: 0, T: [0, 0, 0] };
      if (t < T.go) { const look = turned(POSE.grip, { head: [0.12, -1.05 * sg, 0], chest: [0, -0.22 * sg, 0] }); pose([[0, POSE.seated], [0.12, turned(POSE.seated, { spine: [0.5, 0, 0], chest: [0.3, 0, 0], head: [0.35, 0, 0] }), 'out'], [T.up, POSE.grip, 'back'], [T.look, POSE.grip], [T.look + 0.11, look, 'back'], [T.go, look]], t, p, z); inBasket(r, t, o, p); r.last = t; }
      else if (first) { /* he */ const up = t - T.go, fly = t < T.one - 0.34; if (fly) { inBasket(r, T.go, o, p); const h0 = o.hip.y; o.hip.y = h0 + 15 * up - 9 * up * up; ahead(r, up, P.x, o); o.T = [val([[0, 1.05], [0.05, 0.7], [0.22, -0.08, 'out']], up), 0, 0]; o.lie = 0; o.sq = val([[0, 1], [0.05, 1.22], [0.3, 1.05]], up); pose([[0, POSE.grip], [0.1, POSE.rocket, 'out']], up, p, z); }
        else { o.s = P.s; o.x = P.x; const f = T.one - t; o.h = f > 0 ? 14 * f + 13 * f * f : 0; o.flat = val([[T.one - 0.05, 0], [T.one, 1]], t); o.sq = val([[T.one - 0.3, 1.12], [T.one, 1.1], [T.one + 0.05, 0.8, 'out'], [T.one + 0.16, 0.92], [T.ta - 0.1, 1.05], [T.ta, 1]], t);
          const c = POSE.crouch, ta = POSE.tada, uh = POSE.uhoh; pose([[T.one - 0.3, POSE.pencil], [T.one, POSE.pencil], [T.one + 0.07, c, 'out'], [T.one + 0.17, c], [T.ta, ta, 'back'], [T.uh - 0.02, turned(ta, { chest: [-0.03, 0, 0] })], [T.uh + 0.15, uh, 'back'], [T.you - 0.02, uh], [T.you + 0.13, POSE.oh, 'back'], [T.two, turned(POSE.oh, { aLu: [0, -0.1, 0], aRu: [0, -0.1, 0] })]], Math.min(t, T.two), p, z); life(p, t, 1);
          if (t >= T.two) { /* and now he is the ground */ const k = E.out(cl((t - T.two) / 0.075, 0, 1)), w = t - T.two; LB.mix(LB.mix(p, p, 0, tmpP, z), RUG, k, p, z); o.T = [PI / 2 * k, 0, 0]; o.lie = k; o.flat = 1 - k; o.s = P.s - 0.12 * k; o.ax = k > 0.5 ? 'z' : 'y'; const jolt = Math.exp(-w * 9) * Math.abs(Math.cos(w * 13)); o.sq = k < 1 ? 1 - 0.45 * k : 1 - 0.32 * Math.exp(-w * 10); if (k >= 1) { p.lLf[2] -= 0.8 * jolt; p.lRf[2] -= 0.62 * jolt; p.head[0] -= 0.2 * jolt; p.aLf[2] -= 0.5 * jolt; p.aRf[2] -= 0.4 * jolt; const n = t - T.tap; if (n > 0 && n < 0.72) p.aRf[2] -= 0.42 * Math.abs(Math.sin(n / 0.24 * PI)); /* all right, he gives up: three taps on the road */ } } } }
      else { /* she */ const up = t - T.go; pose([[0, POSE.grip], [T.go, POSE.grip], [T.go + 0.12, POSE.seated, 'out']], t, p, z); if (t < T.two - 0.42) { inBasket(r, T.go, o, p); const h0 = o.hip.y; o.hip.y = h0 + 12.6 * up - 6 * up * up; ahead(r, up, P.x, o); o.T = [1.05, 0, 0]; /* as she sat: leaning towards you */ o.lie = 0; if (up > 0.8) o.hip.y += 30; }
        else { const f = T.two - t, w = t - T.two, top = TOP(r.B.skirt); o.s = P.s - 0.2; o.x = P.x; const seat = 0.23 * A.a.B.u; /* how thick he is */ const hop = w > 0.07 && w < 0.33 ? Math.sin((w - 0.07) / 0.26 * PI) * 0.26 : w > 0.33 && w < 0.49 ? Math.sin((w - 0.33) / 0.16 * PI) * 0.07 : 0; o.lie = 0;
          if (f > 0) { o.h = 1.42 + 15 * f + 12 * f * f; o.T = [0, 0, 0]; o.sq = 1.1; LB.mix(POSE.seated, POSE.seated, 0, p, z); } else { const k = cl(w / 0.075, 0, 1); o.h = mix(1.42, 0, E.lin(k)); o.sit = seat * k; o.on = k > 0.5; o.sq = val([[0, 1.1], [0.09, 0.8, 'out'], [0.2, 1.06], [0.33, 1], [0.37, 0.94], [0.46, 1]], w); o.h = o.h * (1 - k) + hop; pose([[0, POSE.seated], [0.08, turned(top, { head: [0.45, 0, 0], spine: [0.2, 0, 0], aLf: [0, 0.5, 0], aRf: [0, 0.5, 0] }), 'out'], [0.3, turned(top, { head: [-0.15, 0, 0] })], [0.5, top], [T.left - T.two, top], [T.left - T.two + 0.13, turned(top, { head: [0.08, 0.95, 0], chest: [0, 0.18, 0] }), 'back'], [T.right - T.two, turned(top, { head: [0.08, 0.95, 0], chest: [0, 0.18, 0] })], [T.right - T.two + 0.16, turned(top, { head: [0.08, -0.95, 0], chest: [0, -0.18, 0] }), 'back'], [T.front - T.two, turned(top, { head: [0.08, -0.95, 0], chest: [0, -0.18, 0] })], [T.front - T.two + 0.14, top, 'back']], w, p, z); life(p, t, cl(w - 0.5, 0, 1)); if (t > T.hat) { const n = t - T.hat; p.head[0] += 0.22 * Math.exp(-n * 9) * Math.cos(n * 16); } } } }
      set(r, o, p); if (o.sit) { /* on his back, not on the road */ const dy = o.sit; r.r.o.position.y += dy; r.pel.y += dy; } }
    /* what their faces say */ a.rg.fx = t < T.one ? 0 : t < T.uh ? 2 : t < T.two + 0.25 ? 0 : -1; b.rg.fx = t < T.two + 0.5 ? 0 : -1;
    /* the two men, who do everything together */
    A.men.forEach((m, i) => { const sg = i ? -1 : 1, p = m.p, o = { s: S.s, x: A.x0 + 0.5 * sg, h: 0, T: [0, 0, 0] }, G = MAN, st = G.stand, look = (y, k) => turned(st, { head: [y, 0, 0], chest: [y * 0.25, 0, 0] }); const air = t < T.thud;
      if (air) { sledAt(t, ps, qs); v1.set(0.42 * sg, 0.9 * m.B.u / A.ks, -1.42).multiplyScalar(A.ks).applyQuaternion(qs).add(ps); const lift = cl(val(TILT, t) / 0.5, 0, 1), k = Math.sin(t * 17 + i * 2) * lift; pose([[0, st], [0.14, G.hang], [T.go + 0.02, G.hang], [T.go + 0.16, turned(G.hang, { head: [-0.62, 0, 0], chest: [-0.2, 0, 0] }), 'out'], [T.drop, turned(G.hang, { head: [-0.62, 0, 0], chest: [-0.2, 0, 0] })], [T.thud, turned(G.hang, { head: [0.1, 0, 0] })]], t, p, m.B.z); p.lLu[2] += 0.35 * k; p.lRu[2] -= 0.35 * k; o.s = S.s - 1.42 * A.ks; if (lift > 0.02) { o.hip = (m.hip || (m.hip = V())).copy(v1); spot(o.s, o.x, 0.94 * m.B.u, v3); o.hip.lerp(v3, 1 - lift); o.T = [val(TILT, t) * 0.86, 0, 0]; } }
      else { const w = t - T.thud; o.s = S.s - 1.42 * A.ks; pose([[0, G.bend], [0.08, turned(G.bend, { pelvis: [0.15, 0, 0] }), 'out'], [0.3, st, 'back'], [0.38, st], [0.5, look(-0.62), 'back'], [T.one - 0.12 - T.thud, look(-0.62)], [T.one - T.thud + 0.02, look(0.16), 'in'], [T.seen - T.thud, look(0.05)], [T.seen - T.thud + 0.14, look(-0.62), 'back'], [T.two - 0.1 - T.thud, look(-0.62)], [T.two - T.thud + 0.01, look(0.1), 'in'], [T.two - T.thud + 0.16, G.ouch, 'back'], [9, G.ouch]], w, p, m.B.z); o.flat = 0; }
      set(m, o, p); }); }
  /* the dark patches on the road. put(x, z, s, across, along, how dark). Hers is there long before she is */
  const WD = [0.62, 0.66, 0.6, 0.42, 0.32, 0.32, 0.3, 0.3, 0.24, 0.24, 0.22, 0.22];
  function shade(put) { for (const a of [A.a, A.b, ...A.men]) { const c = a.r.tb.sh; for (let i = 0; i < WD.length; i++) { const e = 1 - cl(c[i * 3 + 2] / 0.55, 0, 1), w = WD[i] * (1.35 - 0.35 * e); if (e > 0.06) put(c[i * 3], c[i * 3 + 1], a.r.s, w, w, e * e * 0.85); } }
    const k = cl((A.t - T.dark) / (T.two - T.dark), 0, 1); if (k > 0 && k < 1) { const g = E.io(k), w = 0.7 + 1.5 * g; spot(A.pl.s, A.pl.x, 0, v1); for (let i = 0; i < 2; i++) put(v1.x, v1.z, A.pl.s, w * (1 - i * 0.25), w * (1 - i * 0.25), 0.25 + 0.6 * g); } }
  /* the hat: after the heads have moved */
  const hm = new THREE.Matrix4(), hq = Q(), hp = V(), hs = V();
  function hat(t) { const h = A.hat, b = A.b; if (!A.on || t < T.hat - 1.5) { h.visible = false; return; } const w = b.rg.hat, on = w.children.length ? 0.1 : 0; w.parent.updateWorldMatrix(true, false); hm.copy(w.parent.matrixWorld).multiply(m1.compose(v1.copy(w.position).setY(w.position.y + on), eul([-0.1, 0, 0.07], q1), v2.copy(w.scale).multiplyScalar(on ? 0.9 : 1.02))); hm.decompose(hp, hq, hs); const f = T.hat - t; if (f > 0) { /* like a leaf: from side to side */ const p = at(cl(A.pl.s, 0, X.end), P0), sw = Math.sin(f * 5.2) * Math.min(1, f * 2.2) * 0.42; hp.y += 1.75 * f + 0.9 * f * f; hp.x += p.tz * sw; hp.z -= p.tx * sw; hq.premultiply(q1.setFromAxisAngle(v1.set(p.tx, 0, p.tz), Math.cos(f * 5.2) * Math.min(1, f * 2.2) * 0.55)); } else hp.y += 0.02 * Math.exp(f * 10) * Math.cos(f * 30); h.matrix.compose(hp, hq, hs); h.matrixWorldNeedsUpdate = true; h.visible = true; }

  /* ---------- the camera ---------- */
  const c1 = V(), c2 = V(); let low = 0; /* the card comes up from below: the picture makes room for it, so that the two of them stay in sight */
  function cam(c, t, dt, tall) { tall = tall || c.aspect < 1; low += ((S.state === 'crashed' ? 1 : 0) - low) * (S.state === 'crashed' ? 1 - Math.exp(-(dt || 0) * 5) : 1); const P = A.pl, k = E.io(cl((t - T.go - 0.08) / 0.72, 0, 1)), s1 = S.s + 1.3 + A.s1, x1 = A.x1; spot(mix(s1, P.c, k), mix(x1, P.cx, k), mix(1.75, 1.7, k), c.position); let q = 0; for (const [h, v] of [[T.thud, 0.35], [T.one, 0.3], [T.two, 1]]) if (t > h) q += v * Math.exp(-(t - h) * 9) * Math.cos((t - h) * 46) * 0.05; c.position.y += q;
    /* what it looks at: the basket first, then half way between the stage and the basket behind it */ spot(S.s + 1.0, A.x0 + (A.car ? A.car.side * 0.3 : 0), 1.62, c1); const w = 0.36; spot(P.s, P.x, 1.32, c2); v3.copy(c2).sub(c.position); spot(S.s, A.x0, 1.32, v4); v4.sub(c.position); const l = Math.hypot(v3.x, v3.z), m = Math.hypot(v4.x, v4.z); c2.set(c.position.x + v3.x * (1 - w) + v4.x * w * l / m, c2.y, c.position.z + v3.z * (1 - w) + v4.z * w * l / m); c1.lerp(c2, k); if (tall) c1.y -= 1.0 * low; c.up.set(0, 1, 0); c.lookAt(c1); if (!tall && low > 0.001) { /* a wide screen: the card stands at the right */ c1.addScaledVector(v1.set(1, 0, 0).applyQuaternion(c.quaternion), 1.0 * low); c.lookAt(c1); } A.fov = tall ? mix(50, 47, k) : mix(38, 34, k); }

  /* where the photographer stood */
  function shot() { const P = A.pl; return { p: spot(mix(P.c, P.s, 0.12), mix(P.cx, P.x, 0.12), 1.62, V()), q: spot(P.s, P.x, 1.52, V()), half: 1.36 }; }

  /* what is heard, and the dust */
  const CUES = [[0.02, 'stop'], [T.look, 'look'], [T.dip, 'creak'], [T.go, 'go'], [T.thud, 'thud'], [T.one - 0.5, 'fall'], [T.one, 'one'], [T.ta - 0.15, 'tada'], [T.uh, 'uh'], [T.two - 0.55, 'fall'], [T.two, 'two'], [T.two + 0.33, 'pat'], [T.left, 'eye'], [T.right, 'eye'], [T.hat, 'hat']];
  function tick(dt) { if (!A.on) return; A.t += dt; while (A.cue < CUES.length && A.t >= CUES[A.cue][0]) { X.cue(CUES[A.cue][1], A); A.cue++; } sample(A.t); }
  /* straight to the last picture */
  function skip() { if (!A.on || A.t > T.end - 0.4) return false; A.cue = CUES.length; A.t = T.end - 0.02; return true; }
  Object.assign(A, { skip, shot, shade, begin, end, tick, sample, cam, hatAt: hat, place, TILT, POSE, MAN }); return A;
};
