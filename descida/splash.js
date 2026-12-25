/* The splash: water thrown up when something heavy lands in the sea.
   Three parts, all moved by the graphics chip from one clock, so a splash costs a few draws and no work per drop:
   - the crown: a sheet of water flung outwards. Every point of it is a bit of water that left the surface at its own moment and has been flying since, so it rises, leans out, tears into fingers and falls back the way real water does;
   - the drops: long while they are fast, round when they hang at the top;
   - foam that stays on the water afterwards is drawn by the caller (rings). */
window.SPLASH = (THREE) => {
  const NOISE = `
    float h2(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
    float vn(vec2 p, float w){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float x1 = mod(i.x + 1.0, w); i.x = mod(i.x, w); return mix(mix(h2(i), h2(vec2(x1, i.y)), f.x), mix(h2(vec2(i.x, i.y + 1.0)), h2(vec2(x1, i.y + 1.0)), f.x), f.y); }`;
  const G = 13.0;
  /* the crown: 200 slices round, 28 rows up */
  const crown = (() => { const g = new THREE.BufferGeometry(), p = [], ix = [], A = 200, B = 28; for (let b = 0; b <= B; b++) for (let a = 0; a <= A; a++) p.push(a / A, b / B, 0); for (let b = 0; b < B; b++) for (let a = 0; a < A; a++) { const i = b * (A + 1) + a; ix.push(i, i + 1, i + A + 1, i + 1, i + A + 2, i + A + 1); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); return g; })();
  const drops = (() => { const g = new THREE.BufferGeometry(), c = [], s = [], ix = [], n = 1500; let q = 4211; const r = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let k = 0; k < n; k++) { const v = [r(), r(), r(), r()]; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.push(x, y, 0); s.push(...v); } const i = k * 4; ix.push(i, i + 1, i + 2, i, i + 2, i + 3); } g.setAttribute('position', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('sd', new THREE.Float32BufferAttribute(s, 4)); g.setIndex(ix); return g; })();
  const COMMON = `uniform float uT, uK, uSeed; uniform vec2 uF;` + NOISE;
  const matC = (U) => new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    vertexShader: COMMON + `
      varying vec2 vP; varying float vAge, vY, vUp; varying vec3 vW, vN;
      const float EM = 0.34;                                                             /* water keeps leaving the surface for a third of a second */
      vec3 fly(float a, float v){ float th = a * 6.28318, c = cos(th), s = sin(th);
        float fin = vn(vec2(a * 15.0, uSeed), 15.0) * 0.55 + vn(vec2(a * 42.0, uSeed + 3.0), 42.0) * 0.45; fin *= fin * 1.25;  /* where the lip runs out into fingers */
        float te = min(uT, EM) * (1.0 - v), t = uT - te, q = te / EM;
        float up = (4.6 + 4.6 * fin * mix(0.35, 1.0, v)) * (1.0 - 0.72 * q), ou = (2.1 + 1.5 * fin) * (1.0 - 0.35 * q), fw = max(0.0, s);
        vec2 d = vec2(c * 0.62, s * 1.05), o = vec2(c, s) * ou + vec2(0.0, 1.0) * (fw * 2.2 - 0.5 * (1.0 - fw)); up *= 0.8 + 0.4 * fw;
        vec2 h = d * (0.75 + 0.5 * q) + o * t; float y = up * t - ${(G / 2).toFixed(2)} * t * t;
        return vec3(h.x, y, h.y) * uK; }
      void main(){ float a = position.x, v = position.y; vec3 P = fly(a, v), Pa = fly(a + 0.004, v), Pb = fly(a, v - 0.02);
        vP = vec2(a, v); vAge = uT; vY = P.y; vUp = v; vN = normalize(cross(Pa - P, P - Pb) + vec3(1e-5));
        vec3 R = vec3(uF.y * P.x + uF.x * P.z, P.y, -uF.x * P.x + uF.y * P.z); vec3 n = vN; vN = vec3(uF.y * n.x + uF.x * n.z, n.y, -uF.x * n.x + uF.y * n.z);
        vec4 w = modelMatrix * vec4(R, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: COMMON + `
      uniform vec3 uDeep, uFoam, uSun, uSunD; varying vec2 vP; varying float vAge, vY, vUp; varying vec3 vW, vN;
      void main(){ float a = vP.x, v = vP.y;
        float st = v * 3.0 - vAge * 1.6, grow = 1.0 + vAge * 0.8;                            /* threads of water run up the sheet and pull apart as it widens */
        float big = vn(vec2(a * 26.0, st * 0.9 + uSeed), 26.0), mid = vn(vec2(a * 96.0, st * 1.5 + 9.0), 96.0), thr1 = vn(vec2(a * 260.0, st * 3.2 + 17.0), 260.0), fine = vn(vec2(a * 720.0, st * 26.0 + 31.0), 720.0), bead = vn(vec2(a * 420.0, v * 46.0 - vAge * 9.0 + 5.0), 420.0);
        float n = big * 0.30 + mid * 0.30 + thr1 * 0.26 + fine * 0.14;
        float thin = clamp(vAge * 0.62 + v * 0.30 - 0.10, 0.0, 1.2), th = mix(0.12, 0.70, thin) + 0.62 * v * v * v * v;   /* the sheet thins as it spreads: holes open from the lip down, then only threads and beads are left */
        float body = smoothstep(th, th + 0.09, n), rim = body * (1.0 - smoothstep(th + 0.05, th + 0.22, n)), spray = smoothstep(0.70, 0.86, bead) * smoothstep(th - 0.20, th - 0.02, n) * smoothstep(0.12, 0.4, thin);
        vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
        N = normalize(N + 1.3 * vec3(mid - 0.5, 0.35 * (thr1 - 0.5), thr1 - 0.5));
        float fr = pow(1.0 - max(0.0, dot(N, V)), 3.0), dif = 0.5 + 0.5 * dot(N, uSunD), sp = pow(max(0.0, dot(reflect(-uSunD, N), V)), 40.0), thr = pow(max(0.0, dot(-V, uSunD)), 3.0);   /* glints, and the light coming through it */
        float air = clamp((fine - 0.5) * 1.3 + (thr1 - 0.42) * 1.2 + rim * 0.5 + thin * 0.7 + vUp * 0.45 + 0.12, 0.0, 1.0);   /* air beaten into the water: clear and dark low down, white and broken near the lip */
        vec3 c = mix(uDeep * (0.7 + 0.6 * mid) + uFoam * fr * 0.35, uFoam * (0.40 + 0.75 * dif) * (0.72 + 0.5 * fine), air) + uSun * (sp * 1.6 + thr * 0.3 * (1.0 - air));
        float al = max(body * mix(0.42, 0.92, air), spray * 0.85) * smoothstep(-0.02, 0.14 + 1.3 * smoothstep(0.5, 1.15, vAge), vY) * (1.0 - smoothstep(0.8, 1.3, vAge)) * smoothstep(0.0, 0.05, vAge) * (1.0 - smoothstep(0.80, 0.98, vUp)); /* the lip is never a clean edge: it breaks up into threads before it ends */
        if (al < 0.01) discard; gl_FragColor = vec4(c, al);
        #include <tonemapping_fragment>
        #include <encodings_fragment>
      }` });
  const matD = (U) => new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    vertexShader: COMMON + `
      attribute vec4 sd; varying vec2 vC; varying float vA, vG;
      void main(){ float a = sd.x * 6.28318, c = cos(a), s = sin(a), te = sd.y * sd.y * 0.42, t = uT - te, fw = max(0.0, s), jet = step(0.8, sd.w);
        float up = mix(3.2 + 7.4 * sd.z, 6.5 + 4.5 * sd.z, jet), ou = mix(1.4 + 4.4 * sd.w, 0.7 * sd.z, jet);
        vec3 v0 = vec3(c * ou, up, s * ou + fw * 2.0 * (1.0 - jet)), p0 = vec3(c * 0.5, 0.05, s * 0.8) * (1.0 - 0.6 * jet);
        vec3 P = (p0 + v0 * t - vec3(0.0, ${(G / 2).toFixed(2)} * t * t, 0.0)) * uK, Q = (v0 - vec3(0.0, ${G.toFixed(1)} * t, 0.0)) * uK;
        P = vec3(uF.y * P.x + uF.x * P.z, P.y, -uF.x * P.x + uF.y * P.z); Q = vec3(uF.y * Q.x + uF.x * Q.z, Q.y, -uF.x * Q.x + uF.y * Q.z);
        vec4 m = viewMatrix * modelMatrix * vec4(P, 1.0), q = viewMatrix * vec4(Q, 0.0);
        float r = mix(0.0045, 0.021, pow(fract(sd.x * 91.0 + sd.w * 7.0), 5.0)) * (0.7 + 0.3 * uK), sl = length(q.xy); vec2 dr = sl > 0.01 ? q.xy / sl : vec2(0.0, 1.0), nr = vec2(-dr.y, dr.x);
        float len = r + min(0.075, sl * 0.0085); m.xy += dr * position.y * len + nr * position.x * r;
        vC = position.xy; vG = fract(sd.x * 57.0 + sd.y * 13.0); vA = step(0.0, t) * smoothstep(-0.05, 0.02, P.y) * (1.0 - smoothstep(0.85, 1.6, uT)) * (0.55 + 0.45 * sd.y); if (vA < 0.01) m.z = 9.0; gl_Position = projectionMatrix * m; }`,
    fragmentShader: `uniform vec3 uFoam, uSun, uDeep; varying vec2 vC; varying float vA, vG;
      void main(){ float d = dot(vC, vC); if (d > 1.0) discard; float e = 1.0 - d; vec3 c = mix(mix(uDeep, uFoam, 0.72), uFoam, e) + uSun * smoothstep(0.86, 1.0, vG) * e; gl_FragColor = vec4(c, vA * 0.86 * smoothstep(0.0, 0.8, e));
        #include <tonemapping_fragment>
        #include <encodings_fragment>
      }` });
  const make = () => { const U = { uT: { value: 0 }, uK: { value: 1 }, uSeed: { value: 0 }, uF: { value: new THREE.Vector2(0, 1) }, uDeep: { value: new THREE.Color() }, uFoam: { value: new THREE.Color() }, uSun: { value: new THREE.Color() }, uSunD: { value: new THREE.Vector3(0, 1, 0) } };
    const g = new THREE.Group(), a = new THREE.Mesh(crown, matC(U)), b = new THREE.Mesh(drops, matD(U)); a.frustumCulled = b.frustumCulled = false; a.userData.own = b.userData.own = true; a.renderOrder = 4; b.renderOrder = 5; g.add(a, b); g.visible = false; g.userData.U = U; g.userData.t = -9; return g; };
  return { make,
    /* o: x y z where it lands, fx fz the way it was going, k its size, wait seconds before it starts, night, sun = direction to the light */
    start(g, o) { const U = g.userData.U; g.position.set(o.x, o.y, o.z); U.uF.value.set(o.fx, o.fz); U.uK.value = o.k; U.uSeed.value = o.seed || 0; U.uT.value = 0; U.uSunD.value.copy(o.sun).normalize(); g.userData.t = -(o.wait || 0);
      if (o.night) { U.uDeep.value.setRGB(0.030, 0.052, 0.085); U.uFoam.value.setRGB(0.56, 0.60, 0.64); U.uSun.value.setRGB(0.8, 0.9, 1.0); } else { U.uDeep.value.setRGB(0.05, 0.25, 0.42); U.uFoam.value.setRGB(0.84, 0.91, 0.98); U.uSun.value.setRGB(1.0, 0.70, 0.42); /* lit by the blue overhead, warm only where the sun strikes: in all-warm colours it looked like straw */ } },
    tick(g, dt) { if (g.userData.t < -8) return; const t = (g.userData.t += dt); g.visible = t >= 0 && t < 1.9; g.userData.U.uT.value = Math.max(0, t); if (t > 1.9) { g.visible = false; g.userData.t = -9; } } };
};
