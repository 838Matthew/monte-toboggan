import re,os,subprocess,json
D='/tmp/w63/descida/'
def edit(fn,reps):
    s=open(D+fn,encoding='utf8').read()
    for a,b,*n in reps:
        n=n[0] if n else 1; c=s.count(a); assert c==n,(fn,c,a[:90]); s=s.replace(a,b)
    t='/tmp/au/_t.js'; open(t,'w',encoding='utf8').write(s); subprocess.run(['node','-e',f"new Function(require('fs').readFileSync('{t}','utf8'))"],check=True); os.replace(t,D+fn) if os.stat(t).st_dev==os.stat(D).st_dev else open(D+fn,'w',encoding='utf8').write(s)
    if fn=='game.js': open('/tmp/au/g.new.js','w',encoding='utf8').write(s)
FX='''  /* three more faces for each of them, laid over their own and moved with the jaw: a yell (0), seeing stars (1) and a laugh (2). For each head: the middle of the face (x, y), how much of it the picture shows (m), where the picture
     begins (dots), the parting of the lips, the chin, how far back the jaw reaches, and how far it drops for each face (m). Made by tests/rig/faces.py; the pictures are textures/fx_*.webp: the faces, what is beard, how light the beard is */
  const FXD = { sofia: [-0.0018, 0.748, 0.47, 209, 0.674, 0.5809, -0.1152, 0.0312, 0, 0.019], ricardo: [0.0002, 0.7234, 0.52, 199, 0.6414, 0.5311, -0.1561, 0.0311, 0, 0.0149], matilde: [0.0049, 0.7481, 0.47, 252, 0.6648, 0.5687, -0.0811, 0.0288, 0, 0.0086],
    agostinho: [0.0003, 0.6993, 0.56, 231, 0.606, 0.4784, -0.0934, 0.0306, 0, 0.0139], tomas: [-0.0006, 0.7335, 0.5, 206, 0.6697, 0.576, -0.1299, 0.0299, 0.0013, 0.0137], amelia: [0.0004, 0.7564, 0.45, 206, 0.6931, 0.628, -0.0771, 0.0363, 0.0012, 0.0275] };
  const st = (a, b, x) => ss((x - a) / (b - a));
  const face = (nm, mesh) => { const D = FXD[nm]; if (!D) return null; const g = mesh.geometry, P0 = g.attributes.position, N0 = g.attributes.normal, J = g.attributes.skinIndex, W = g.attributes.skinWeight, n = P0.count, A = new Float32Array(n * 4), hb = mesh.skeleton.bones.findIndex((b) => b.name === 'head'), [cx, cy, ht, top, lip, chin, zc] = D, k = 768 / ht;
    for (let i = 0; i < n; i++) { const x = P0.getX(i), y = P0.getY(i), z = P0.getZ(i); let hw = 0; for (let q = 0; q < 4; q++) { const v = i * 4 + q; if (J.array[v] === hb) hw += W.array[v]; } if (hw < 0.02) continue;
      A[i * 4] = ((x - cx) * k + 160) / 320; A[i * 4 + 1] = ((cy - y) * k + 384 - top) / 512; A[i * 4 + 2] = ss((lip - y) / (lip - chin)) * st(zc - 0.01, zc + 0.055, z) * (1 - st(0.012, 0.06, chin - y)) * Math.min(1, hw * 1.6); A[i * 4 + 3] = st(0.12, 0.42, N0.getZ(i)) * st(-0.03, 0, z - zc) * Math.min(1, hw * 2); }
    g.setAttribute('aFx', new THREE.BufferAttribute(A, 4)); const u = mesh.material.userData.fx, sc = { v: 1 }; let sig = null, want = null, busy = 0;
    const F = { e: 0, k: 0, sc, /* which face, and how much of it */
      set(e, k) { this.e = e; this.k = u.uFxT.value ? k : 0; const d = D[7 + e]; u.uFx.value.set(e, d * this.k * sc.v, d * k0, this.k); },
      /* towards a face (-1: their own): the one that is there goes first */
      to(e, dt) { let k = this.k; if (e < 0 || (e !== this.e && k > 0.02)) this.set(this.e, Math.max(0, k - dt * 9)); else this.set(e, Math.min(1, (e !== this.e ? 0 : k) + dt * 11)); },
      /* the pictures, with the beard in the colour of the hair: L is the row of tones for that colour, sd and mid as for the head itself */
      load(s, L, sd, mid) { if (sig === s) return; sig = s; const im = new Image(); im.onload = () => { if (sig !== s) return; const c = document.createElement('canvas'), w = 960, h = 512; c.width = w; c.height = h * 3; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const a = x.getImageData(0, 0, w, h * 3).data, d = new Uint8Array(a.buffer, 0, w * h * 4).slice(); c.width = c.height = 1;
          if (L) for (let i = 0; i < w * h; i++) { const al = a[(i + w * h) * 4] / 255; if (al < 0.03) continue; const j = i * 4, m = a[(i + 2 * w * h) * 4], t = Math.max(0, Math.min(255, (0.5 + (d[j] * 0.3 + d[j + 1] * 0.59 + d[j + 2] * 0.11 - m) / (sd * 9)) * 255)) | 0, sh = Math.max(0.6, Math.min(1.3, Math.sqrt(m / mid))); for (let q = 0; q < 3; q++) d[j + q] += (Math.min(255, L[t * 3 + q] * sh) - d[j + q]) * al; }
          const T = new THREE.DataTexture(d, w, h, THREE.RGBAFormat); T.minFilter = THREE.LinearMipmapLinearFilter; T.magFilter = THREE.LinearFilter; T.generateMipmaps = true; T.needsUpdate = true; if (u.uFxT.value) u.uFxT.value.dispose(); u.uFxT.value = T; }; im.onerror = () => { sig = null; }; im.src = 'textures/fx_' + nm + '.webp'; } };
    const k0 = k / 512; return F; };
'''
SK_OLD="m.customProgramCacheKey = () => 'rider'; m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\\n#ifdef USE_COLOR\\n totalEmissiveRadiance *= vColor;\\n#endif'); }; return m; };"
SK_NEW="""m.customProgramCacheKey = () => 'rider'; const u = m.userData.fx = { uFx: { value: new THREE.Vector4() }, uFxT: { value: null } }; m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, u); /* uFx: which face, how far the jaw is down now, how far the picture is moved for it, how much of it is seen */
    sh.vertexShader = 'attribute vec4 aFx; uniform vec4 uFx; varying vec3 vFx;\\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\\n transformed.yz -= aFx.z * uFx.y * vec2(1.0, 0.18); vFx = vec3(aFx.x, aFx.y + aFx.z * uFx.z, aFx.w);');
    sh.fragmentShader = 'uniform vec4 uFx; uniform sampler2D uFxT; varying vec3 vFx;\\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\\n vec4 fxC = vec4(0.0); if (uFx.w > 0.002) { fxC = texture2D(uFxT, vec2((clamp(vFx.x, 0.002, 0.998) + uFx.x) / 3.0, clamp(vFx.y, 0.002, 0.998))); fxC.a *= vFx.z * uFx.w; diffuseColor.rgb = mix(diffuseColor.rgb, diffuse * fxC.rgb, fxC.a); }').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\\n#ifdef USE_COLOR\\n totalEmissiveRadiance *= vColor;\\n#endif\\n totalEmissiveRadiance = mix(totalEmissiveRadiance, emissive * fxC.rgb, fxC.a);'); }; return m; };"""
edit('riders.js',[(SK_OLD,SK_NEW),("  const HANDUP = {",FX+"  const HANDUP = {"),
 ("return { make, skin };","return { make, skin, face };"),
 ("const make = (nm, i, mesh, G) => {","const make = (nm, i, mesh, G, fc) => {"),
 ("act: null, r: null,\n","act: null, r: null, face: fc, fx: null /* a face somebody asks for: 0, 1, 2, or -1 for their own; null: they decide */, fh: 0, fe: 2, at: 0, hm: 4 + i * 1.3, msk: null,\n"),
 ("t += dt; this.ch = Math.max(0, this.ch - dt);","t += dt; this.ch = Math.max(0, this.ch - dt); if (fc) this.look(dt);"),
 ("tick(dt) { if (!G.parent) return;","""/* what their face says */
      look(dt) { let e = -1; if (this.msk && this.msk.visible) { fc.set(fc.e, 0); return; } if (this.fx !== null) e = this.fx; else if (this.on) { const r = this.r; e = r && r.su > 0.25 ? 1 : (this.dn || 0) > 0.6 ? 1 : 0; }
        else if (S.home) { this.hm -= dt; if (this.hm < 0) { if (this.hm < -1.9) this.hm = 7 + Math.random() * 8; e = 2; } }
        else { const air = S.state === 'run' && S.jy > 0.22; if (air) { if (!(this.at > 0)) this.fe = Math.random() < 0.7 ? 0 : 2; this.at += dt; if (this.at > 0.12) this.fh = 0.25; } else { if (this.at > 0.45) { this.fe = 2; this.fh = 1.5; } /* down again in one piece: they laugh */ this.at = 0; }
          if (S.state === 'run' && (S.shake || 0) > 0.55 && !air) { this.fe = 0; this.fh = Math.max(this.fh, 0.7); } if (this.ch > 0 || this.wv > 0) { if (!(air || this.fh > 0)) this.fe = 2; this.fh = Math.max(this.fh, 0.3); } if (this.fh > 0) { this.fh -= dt; e = this.fe; } }
        fc.to(e, dt); },
      tick(dt) { if (!G.parent) return;"""),
 ("fall(r) { this.on = 1; this.r = r || null; this.ft = 0; }, sit() { this.on = 0; this.r = null; this.act = null;","fall(r) { this.on = 1; this.r = r || null; this.ft = 0; }, sit() { this.on = 0; this.r = null; this.act = null; this.fx = null; this.fh = this.at = 0; if (fc) fc.set(fc.e, 0);")])
edit('game.js',[
 ("const rd = RD[nm] || {}, hk = HEADK[nm] || 1; if (hk !== 1 && rd.nk) headScale(m.geometry, rd, hk); const T = mkTex(m, LITE ? 1024 : POCKET ? 1536 : 2048); RDS.skin(m.material);","const rd = RD[nm] || {}, hk = HEADK[nm] || 1, T = mkTex(m, LITE ? 1024 : POCKET ? 1536 : 2048); RDS.skin(m.material); const fc = RDS.face(nm, m); if (hk !== 1 && rd.nk) { headScale(m.geometry, rd, hk); if (fc) fc.sc.v = hk; }"),
 ("const rig = RDS.make(nm, i, m, G);","const rig = RDS.make(nm, i, m, G, fc);"),
 ("const dyeHair = (a, SZ, H, c, sd, mid) => { const r0 = c >> 16,","const hairLU = (c) => { const r0 = c >> 16,"),
 ("LU = new Float32Array(768), q = MS / SZ, A = H.a, M = H.m;","LU = new Float32Array(768);"),
 ("LU[i * 3 + 2] = b0 * k * (1 - dp * 0.3) * (1 - w) + 238 * w; }\n        for (let y = 0; y < SZ; y++) {","LU[i * 3 + 2] = b0 * k * (1 - dp * 0.3) * (1 - w) + 238 * w; } return LU; };\n      const dyeHair = (a, SZ, H, c, sd, mid) => { const LU = hairLU(c), q = MS / SZ, A = H.a, M = H.m;\n        for (let y = 0; y < SZ; y++) {"),
 ("}, c.hair == null ? null : [R.nm, c.hair]); }","}, c.hair == null ? null : [R.nm, c.hair]); } if (R.rig.face) R.rig.face.load('h' + c.hair, c.hair == null ? null : hairLU(c.hair), ...HTON[R.nm]);"),
 ("R.hat.parent.add(R.msk); }","R.hat.parent.add(R.msk); R.rig.msk = R.msk; }"),
])
