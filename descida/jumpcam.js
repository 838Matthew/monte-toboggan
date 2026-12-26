/* jumpcam.js: at the top of a big jump the camera cuts to a place down the road and looks back at the whole flying toboggan: the two in front with their arms up, the two men hanging on behind, and the street under them. Everything goes slowly
   for a moment, and then it is back behind them, long before they come down. Always all four of them, never a face by itself.
   Now and then only, so that it stays a surprise. */
window.JUMPCAM = (THREE, X) => { /* X: { S, at, W, sled, low, rigs, start, end } */
  const S = X.S, HOLD = 1.15 /* seconds on the screen */, SLOW = 0.22, GAP = 40, p = new THREE.Vector3(), l = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), m = new THREE.Matrix4();
  let fov = 0, t = -1, last = -99, clock = 0, sk = 1, side = 1, wait = false;
  const heads = () => X.rigs().filter((r) => r.G.parent && !r.on);
  return { get on() { return t >= 0; }, get fov() { return t >= 0 ? fov : 0; },
    /* the toboggan has just left a big ramp */
    go() { if (clock - last < GAP || S.v < 9 || heads().length < 2) return; for (const b of X.low) if (Math.abs(b[0] - S.s - 7) < 9) return; /* nothing hangs over the road here */ wait = true; },
    /* how fast time goes; dt = real seconds */
    slow(dt) { clock += dt; if (S.home || S.state === 'intro') { last = -99; } if (S.state !== 'run' || !(S.jy > 0)) { wait = false; t = -1; }
      if (wait && S.airT > 0.24) { wait = false; t = 0; last = clock; side = S.x > 0.2 ? -1 : S.x < -0.2 ? 1 : -side; heads().forEach((r) => { r.ch = 1.6; }); X.start(); }
      if (t >= 0) { t += dt; if (t > HOLD) { t = -1; X.end(); } } const w = t >= 0 ? SLOW : 1; sk = w < sk ? w : sk + (w - sk) * Math.min(1, dt * 5); return sk > 0.985 ? 1 : sk; },
    /* places the camera; true while the picture is its own */
    cam(c) { if (t < 0) return false; const tall = c.aspect < 1, k = t / HOLD, d = (tall ? 5.3 : 5.8) - 0.5 * k, f = X.at(S.s + d, {}), g = X.sled.position; fov = tall ? 47 : 36;
      /* further down the road and to the side with more room, as high as their heads, drifting slowly across */ const x = side * (1.25 - 0.35 * k); p.set(f.x + f.tz * x, g.y + 1.75, f.z - f.tx * x); l.set(g.x, g.y + (tall ? 0.95 : 0.85), g.z); m.lookAt(p, l, up); c.position.copy(p); c.quaternion.setFromRotationMatrix(m); c.rotateZ(side * 0.035); c.updateMatrixWorld(); return true; } };
};
