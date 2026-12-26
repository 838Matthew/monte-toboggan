// riders.js: the two people in the basket, alive. Six riders, each one skin on seventeen bones (tests/rig/rig.py). They sit with their hands on their knees, lean into the bends, look about, point, wave, throw their hands up over the ramps,
// brace when it gets rough, flail when they are thrown out, and swim and cheer at the end. limbs.js does the posing.
window.RIDERS = (THREE, LB, X) => { // X: { S }: the state of the ride
  const P = LB.P, S = X.S, all = window.__rigs = window.__rigs || [], SKIRT = { sofia: 1, amelia: 1 }, ease = (dt, k) => 1 - Math.exp(-dt * k), cl = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (x) => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  window.__wave = (k) => { for (const r of all) if (r.G.parent && (r.seat ? 1 : 0) === k) r.wv = 2.1; };
  window.__cheer = (d) => { for (const r of all) r.ch = Math.max(r.ch, d || 1.6); };
  // the skin of a rider: clean colour where nobody saw them before is kept in the points themselves, and must tint their own light as well
  const skin = (m) => { m.skinning = true; m.vertexColors = true; m.userData.lin = 'rd'; m.customProgramCacheKey = () => 'rider'; m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n#ifdef USE_COLOR\n totalEmissiveRadiance *= vColor;\n#endif'); }; return m; };
  const HANDUP = { ricardo: -0.55, agostinho: -0.4, tomas: -0.2, amelia: -0.2 }; /* how far the hands open when an arm is up */
  const make = (nm, i, mesh, G) => { const B = {}; mesh.skeleton.bones.forEach((b) => { B[b.name] = b; }); const lm = new LB.Limbs(G, B, 'rider'); lm.skirt = SKIRT[nm]; lm.hx = HANDUP[nm] || 0; const pose = {}, tmp = {}, dz = {}; let t = i * 1.7 + 0.4, pn = 0;
    // the head carries hat and mask
    const hat = new THREE.Group(), hpv = new THREE.Group(), hM = new THREE.Matrix4(); hpv.matrixAutoUpdate = false; hpv.add(hat); G.add(hpv); let hM0 = null; const follow = () => { G.updateWorldMatrix(true, false); B.head.updateWorldMatrix(true, false); hM.copy(G.matrixWorld).invert().multiply(B.head.matrixWorld); if (!hM0) hM0 = hM.clone().invert(); hpv.matrix.copy(hM).multiply(hM0); hpv.matrixWorldNeedsUpdate = true; }; follow();
    const add = (k, x, y, z) => { const v = pose[k] || (pose[k] = [0, 0, 0]); v[0] += x; v[1] += y; v[2] += z; };
    const rig = { nm, G, B, lm, hat, on: 0, up: 0, ch: 0, wv: 0, wn: 5 + (i % 3) * 3, pt: 0, br: 0, ln: 0, dip: 0, dv: 0, lift: 0, act: null, r: null,
      fall(r) { this.on = 1; this.r = r || null; this.ft = 0; }, sit() { this.on = 0; this.r = null; this.act = null; lm.home(); follow(); },
      tick(dt) { if (!G.parent) return; const n = performance.now(); if (!(dt > 0)) dt = pn ? Math.min(0.05, (n - pn) / 1000) : 0.016; /* the picture is held, they are not */ pn = n; t += dt; this.ch = Math.max(0, this.ch - dt);
        if (this.act) { const a = this.act; LB.mix(a.p, a.p, 0, pose, lm.restPose); if (a.f) a.f(pose, t, dt, add); lm.to(pose, a.k ? ease(dt, a.k) : 1); follow(); return; }
        if (this.on) { this.ft += dt; const r = this.r, down = r && !r.pre && r.t > 0.35 && Math.abs(r.vh) < 0.4 && r.bn > 0; this.dn = (this.dn || 0) + ((down ? 1 : 0) - (this.dn || 0)) * ease(dt, 6); LB.flail(t, tmp); LB.mix(tmp, P.lie, this.dn, pose, lm.restPose); if (r && r.su > 0) { LB.dazed(t, r.st, r.md, lm.restPose, lm.skirt, dz); LB.mix(pose, dz, ss(r.su), pose, lm.restPose); } lm.to(pose, ease(dt, r && r.su > 0 ? 9 : 16)); follow(); return; } this.dn = 0;
        const run = S.state === 'run', side = this.seat ? -1 : 1; /* the outer side of this seat: 1 left, -1 right */
        // how high the hands go: over a ramp, and when there is something to cheer about
        const air = run && S.jy > 0.22, want = air || this.ch > 0 ? 1 : 0; this.up += (want - this.up) * ease(dt, want ? 9 : 5); this.lift += ((air ? cl(S.jy / 1.2, 0, 1) : 0) - this.lift) * ease(dt, 7);
        // rough road and hard braking: hold on to the basket
        const rough = run && !want && ((S.brake && S.v > 5) || (S.shake || 0) > 0.12 || S.v > 17.5) ? 1 : 0; this.br += (rough - this.br) * ease(dt, rough ? 10 : 2.2);
        // a landing pushes them down into the seat and they bounce back
        if (this.air && !air) this.dv = 3.4; this.air = air; this.dv += (-150 * this.dip - 13 * this.dv) * dt; this.dip += this.dv * dt;
        const card = S.fin && S.resT > 0; /* while the results card is up they wave to you now and then */ if (card && this.wn > 7) this.wn = this.seat ? 0.7 : 3.4; if ((run && !want && !rough && S.v > 4) || (card && !want)) { this.wn -= dt; if (this.wn < 0) { if (card || Math.random() < 0.5) this.wv = 2.1; else this.pt = 1.7; this.wn = card ? 4.5 + Math.random() * 2.4 : 8 + Math.random() * 9; } } this.wv = Math.max(0, this.wv - dt); this.pt = Math.max(0, this.pt - dt);
        const lt = run ? cl(-S.vx * 0.05 - S.steer * 0.12 + (S.bend || 0) * 0.24, -0.36, 0.36) : 0; this.ln += (lt - this.ln) * ease(dt, 5); const ln = this.ln, up = this.up, K = window.__LN || [0.3, 0.3, 0.3];
        LB.mix(P.sit, P.brace, this.br * 0.9 * (1 - up), pose, lm.restPose); if (this.br > 0.01) { /* only the outer hand reaches for the rim: the neighbour sits on the other side */ const z = lm.restPose, o = side > 0 ? 'aR' : 'aL'; for (const q of ['u', 'f']) { const a = pose[o + q], b = z[o + q]; a[0] = b[0]; a[1] = b[1]; a[2] = b[2]; } }
        if (up > 0.004) { LB.mix(P.up, P.fly, this.lift, tmp, lm.restPose); LB.mix(pose, tmp, ss(up), pose, lm.restPose); const w = Math.sin(t * 13) * 0.1 * up, v = Math.sin(t * 11 + 1) * 0.1 * up; pose.aLf[0] += w; pose.aLf[2] += v; pose.aRf[0] += v; pose.aRf[2] -= w; }
        const g = Math.max(this.wv > 0 ? ss(Math.min((2.1 - this.wv) * 4, this.wv * 3)) : 0, 0), pk = this.pt > 0 ? ss(Math.min((1.7 - this.pt) * 4, this.pt * 3)) : 0; if (g > 0 || pk > 0) { const w = g > 0 ? P.wave : P.point, k = (g > 0 ? g : pk) * (1 - up), s = side > 0 ? w : (w._f || (w._f = LB.flip(w))), o = side > 0 ? 'aL' : 'aR'; for (const q of ['u', 'f']) { const a = pose[o + q], b = s[o + q]; for (let c = 0; c < 3; c++) a[c] += (b[c] - a[c]) * k; } if (g > 0) pose[o + 'f'][0] += Math.sin(t * 10) * 0.42 * g; add('head', 0, side * (g > 0 ? 0.35 : 0.2) * k, 0); }
        const sp = run ? cl(S.v / 20, 0, 1) : 0, laugh = this.ch > 0 ? Math.sin(t * 17) * 0.03 : 0;
        add('spine', Math.sin(t * 1.9) * 0.012 + this.dip * 0.9 + laugh, 0, ln * (K[0] + 0.05)); add('chest', this.dip * 0.5 - sp * 0.03, 0, ln * (K[1] + K[2] - 0.05)); add('head', Math.sin(t * 0.9) * 0.05 - this.dip * 0.6 + laugh * 2, Math.sin(t * 0.6) * 0.24 + Math.sin(t * 0.23 + i) * 0.16 - ln * 0.7 + (this.ch > 0 ? Math.sin(t * 9) * 0.1 : 0), -ln * 0.55);
        add('hair', sp * 0.35 + sp * 0.1 * Math.sin(t * 12) + this.lift * 0.4 - this.dip * 2, sp * 0.06 * Math.sin(t * 7.3), -ln * 0.4); lm.to(pose, ease(dt, 18)); follow(); } };
    G.userData.rig = rig; all.push(rig); return rig; };
  return { make, skin };
};
