/* closeup.js: at the top of a big jump the camera cuts to the front of the flying toboggan and runs in on the two faces. Everything goes slowly, one of them yells and the other laughs, and then it is back behind them, long before they come down.
   Now and then only, so that it stays a surprise. */
window.CLOSEUP = (THREE, X) => { /* X: { S, at, W, sled, low, rigs } */
  const S = X.S, HOLD = 1.3 /* seconds on the screen */, SLOW = 0.2, GAP = 40, p = new THREE.Vector3(), q = new THREE.Vector3(), l = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), m = new THREE.Matrix4();
  let fov = 0, t = -1, last = -99, clock = 0, sk = 1, side = 1, wait = false;
  const heads = () => X.rigs().filter((r) => r.G.parent && !r.on);
  return { get on() { return t >= 0; }, get fov() { return t >= 0 ? fov : 0; },
    /* the toboggan has just left a big ramp */
    go() { if (clock - last < GAP || S.v < 9 || heads().length < 2) return; for (const b of X.low) if (Math.abs(b[0] - S.s - 7) < 9) return; /* nothing hangs over the road here */ wait = true; },
    /* how fast time goes; dt = real seconds */
    slow(dt) { clock += dt; if (S.home || S.state === 'intro') { last = -99; } if (S.state !== 'run' || !(S.jy > 0)) { wait = false; t = -1; }
      if (wait && S.airT > 0.24) { wait = false; t = 0; last = clock; side = -side; const h = heads(); h.forEach((r, i) => { r.fe = (i === 0) === (side > 0) ? 0 : 2; }); X.start(); }
      if (t >= 0) { t += dt; if (t > HOLD) { t = -1; X.end(); } } const w = t >= 0 ? SLOW : 1; sk = w < sk ? w : sk + (w - sk) * Math.min(1, dt * 5); return sk > 0.985 ? 1 : sk; },
    /* places the camera; true while it is up to the close-up */
    cam(c) { if (t < 0) return false; const h = heads(); if (h.length < 2) return false; l.set(0, 0, 0); for (const r of h) { r.B.head.updateWorldMatrix(true, false); l.add(q.setFromMatrixPosition(r.B.head.matrixWorld)); } l.multiplyScalar(1 / h.length); l.y += 0.05;
      const f = X.at(S.s, {}), k = t / HOLD, z = Math.min(1, t / 0.45), e = 1 - (1 - z) * (1 - z) * (1 - z) /* it is close at once and runs in the last bit: from further off there was a lorry in the picture first, and by the time you saw the faces it was over */, cl = c.aspect < 1 ? 40 : 28 /* a long lens: a wide one so near makes a face all nose */, tn = Math.tan(cl * Math.PI / 360), d = Math.max(0.62 / (tn * c.aspect), 0.7 / tn) * (1.04 - 0.08 * k), a = side * (0.34 - 0.2 * k);
      p.set(l.x + (f.tx * Math.cos(a) + f.tz * Math.sin(a)) * d, l.y + 0.12 - 0.05 * k, l.z + (f.tz * Math.cos(a) - f.tx * Math.sin(a)) * d); fov = cl * (1.2 - 0.38 * e); l.y += 0.13; /* the faces just under the middle, their hands and the sky above */ m.lookAt(p, l, up); c.position.copy(p); c.quaternion.setFromRotationMatrix(m); c.rotateZ(side * (0.05 + 0.03 * k)); c.updateMatrixWorld(); return true; } };
};
