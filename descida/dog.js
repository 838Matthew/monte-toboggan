/* The street dogs. The scanned dog came as a statue that slid across the road. Here its legs, tail, neck and ears are moved inside the picture chip:
   a trot with the legs in diagonal pairs, each paw standing still on the road while it carries weight, and a short coat made of thin layers over the skin.
   DOGRIG(mesh, lighter shape, which dog) gives back tick(dt, { v speed m/s, look turn of the head, tuck 0..1 legs drawn up, near metres to the camera }). */
window.DOGRIG = (() => {
  const RIG = `
uniform vec4 dgA; uniform vec4 dgB;
void dgX(inout vec3 p, inout vec3 n, vec2 c, float a) { float s = sin(a), k = cos(a); vec2 q = p.yz - c; p.yz = c + vec2(k * q.x - s * q.y, s * q.x + k * q.y); n.yz = vec2(k * n.y - s * n.z, s * n.y + k * n.z); }
void dgY(inout vec3 p, inout vec3 n, vec2 c, float a) { float s = sin(a), k = cos(a); vec2 q = p.xz - c; p.xz = c + vec2(k * q.x + s * q.y, -s * q.x + k * q.y); n.xz = vec2(k * n.x + s * n.z, -s * n.x + k * n.z); }
void dgRig(inout vec3 p, inout vec3 n) {
  vec3 o = p; float sd = o.x > 0.0 ? 1.0 : -1.0, leg = smoothstep(0.02, -0.3, o.y), fr = smoothstep(0.2, 0.34, o.z) * leg, hd = smoothstep(-0.12, -0.28, o.z) * leg;
  float ph = dgA.x + (sd > 0.0 ? 0.0 : 3.14159), go = dgA.y, tk = dgA.w;
  if (fr > 0.0) { float th = ph, f = go * 0.5 * sin(th) + tk * 0.7, b = go * 1.15 * max(0.0, cos(th)) + tk * 1.7; dgX(p, n, vec2(-0.47, 0.42), b * smoothstep(-0.38, -0.54, o.y)); dgX(p, n, vec2(0.02, 0.43), -f * fr); }
  if (hd > 0.0) { float th = ph + 3.14159, f = go * 0.46 * sin(th) + tk * 0.9, b = go * 0.8 * max(0.0, cos(th)) + tk * 1.2; dgX(p, n, vec2(-0.42, -0.55), b * smoothstep(-0.34, -0.5, o.y)); dgX(p, n, vec2(0.05, -0.4), -f * hd); }
  float tl = smoothstep(-0.48, -0.7, o.z) * smoothstep(0.08, 0.24, o.y); if (tl > 0.0) { dgX(p, n, vec2(0.3, -0.54), dgB.z * tl); dgY(p, n, vec2(0.0, -0.52), dgA.z * tl * (1.0 + 0.5 * smoothstep(0.4, 0.68, o.y))); }
  float nk = smoothstep(0.32, 0.56, o.z) * smoothstep(0.06, 0.32, o.y); if (nk > 0.0) { float ear = smoothstep(0.6, 0.5, o.y) * smoothstep(0.44, 0.5, o.y) * smoothstep(0.14, 0.2, abs(o.x - (o.z - 0.55) * 0.0)); p.y += ear * go * 0.02 * sin(ph * 2.0); dgX(p, n, vec2(0.2, 0.42), dgB.y * nk); dgY(p, n, vec2(0.0, 0.42), dgB.x * nk); }
  p.x += go * 0.012 * sin(dgA.x) * smoothstep(-0.3, 0.1, o.y);
}
`;
  const FURV = `attribute float aSh; varying float vSh; varying vec3 vDg; varying float vDd;\n`;
  /* four coats: sandy as scanned, dark brown, white with sandy patches, grey */
  const COAT = [[0.86, 0.80, 0.72, 0.0, 0.0], [0.30, 0.19, 0.12, 0.82, 0.0], [0.80, 0.77, 0.71, 0.9, 1.0], [0.40, 0.38, 0.37, 0.85, 0.35]];
  const COATF = `
{ float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); /* the scan left dark flecks on the hips and back: only the face, ears and paws may be dark */ float bd = smoothstep(0.42, 0.3, vDg.z) * smoothstep(-0.62, -0.5, vDg.y); float l2 = max(l, 0.42); diffuseColor.rgb = mix(diffuseColor.rgb, l < 0.42 ? vec3(0.50, 0.35, 0.21) : diffuseColor.rgb, bd * smoothstep(0.42, 0.32, l)); l = mix(l, l2, bd); vec3 g = mix(vec3(l), diffuseColor.rgb, 0.78) * 0.9; float w = dgC.w * smoothstep(0.10, 0.34, l);
  vec3 q = vDg * vec3(3.1, 3.7, 2.6) + 4.7; float pt = smoothstep(0.1, 0.35, sin(q.x + 1.7 * sin(q.z * 1.3)) * sin(q.y * 1.1 + q.z) + 0.35 * sin(q.z * 2.3 + q.x)); w *= 1.0 - pt * dgP;
  diffuseColor.rgb = mix(g, dgC.rgb * (0.55 + l * 0.75), w); }
`;
  let base = null, fur = null, dep = null;
  const depth = (u) => { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.onBeforeCompile = (s) => { s.uniforms.dgA = u.dgA; s.uniforms.dgB = u.dgB; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + RIG).replace('#include <begin_vertex>', 'vec3 transformed = position; { vec3 dn = vec3(0.0, 1.0, 0.0); dgRig(transformed, dn); }'); }; m.customProgramCacheKey = () => 'dogD'; return m; };
  const skin = (src, u, furry) => {
    const m = new THREE.MeshLambertMaterial({ map: src.map, transparent: !!furry, depthWrite: !furry });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + RIG + (furry ? FURV : 'varying vec3 vDg;\n'))
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(normal); vec3 dgp = position; vDg = position;\n' + (furry ? 'vSh = aSh; { float len = 0.052 * (1.0 - 0.8 * smoothstep(0.56, 0.68, position.z)) * (1.0 - 0.75 * smoothstep(-0.35, -0.5, position.y)) * (1.0 + 0.9 * smoothstep(-0.55, -0.7, position.z) * smoothstep(0.1, 0.25, position.y)); dgp += normal * len * aSh + vec3(0.0, -0.55, -0.8) * len * aSh * aSh; }\n' : '') + 'dgRig(dgp, objectNormal);\n')
        .replace('#include <begin_vertex>', 'vec3 transformed = dgp;');
      if (furry) s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvDd = -mvPosition.z;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 dgC; uniform float dgP; varying vec3 vDg;' + (furry ? 'varying float vSh; varying float vDd;\nfloat dgh(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }' : ''))
        .replace('#include <map_fragment>', '#include <map_fragment>' + COATF + (furry ? '{ vec3 c = vDg * 62.0; vec3 e = floor(c); float h = dgh(e), r = length(fract(c) - 0.5), a = step(vSh, 0.25 + 0.75 * h) * smoothstep(0.72 - 0.5 * vSh, 0.4 - 0.3 * vSh, r); float av = (1.0 - vSh) * 0.42; a = mix(a, av, smoothstep(5.0, 13.0, vDd)); diffuseColor.a *= a; diffuseColor.rgb *= mix(0.7, 1.22, vSh) * (0.88 + 0.24 * h); if (diffuseColor.a < 0.02) discard; }' : 'diffuseColor.rgb *= 0.82;'));
    };
    m.customProgramCacheKey = () => 'dog' + (furry ? 'F' : 'B'); return m; };
  const shells = (g, K) => { const n = g.attributes.position.count, I = g.index.array, map = new Int32Array(n).fill(-1), list = []; for (const i of I) if (map[i] < 0) { map[i] = list.length; list.push(i); } const v = list.length, P = new Float32Array(v * K * 3), Q = new Float32Array(v * K * 3), U = new Float32Array(v * K * 2), H = new Float32Array(v * K), X = new Uint32Array(I.length * K), A = g.attributes;
    for (let k = 0; k < K; k++) { for (let j = 0; j < v; j++) { const i = list[j], w = k * v + j; P[w * 3] = A.position.getX(i); P[w * 3 + 1] = A.position.getY(i); P[w * 3 + 2] = A.position.getZ(i); Q[w * 3] = A.normal.getX(i); Q[w * 3 + 1] = A.normal.getY(i); Q[w * 3 + 2] = A.normal.getZ(i); U[w * 2] = A.uv.getX(i); U[w * 2 + 1] = A.uv.getY(i); H[w] = (k + 1) / K; } for (let j = 0; j < I.length; j++) X[k * I.length + j] = map[I[j]] + k * v; }
    const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(P, 3)); b.setAttribute('normal', new THREE.BufferAttribute(Q, 3)); b.setAttribute('uv', new THREE.BufferAttribute(U, 2)); b.setAttribute('aSh', new THREE.BufferAttribute(H, 1)); b.setIndex(new THREE.BufferAttribute(X, 1)); g.computeBoundingSphere(); b.boundingSphere = g.boundingSphere.clone(); b.boundingSphere.radius *= 1.1; return b; };
  let sg = null;
  return (mesh, light, id) => {
    const c = COAT[id % 4], u = { dgA: { value: new THREE.Vector4(id * 1.7, 0, 0, 0) }, dgB: { value: new THREE.Vector4() }, dgC: { value: new THREE.Vector4(c[0], c[1], c[2], c[3]) }, dgP: { value: c[4] } }, src = mesh.material;
    mesh.material = skin(src, u, 0); mesh.customDepthMaterial = depth(u); mesh.castShadow = true;
    const f = new THREE.Mesh(sg || (sg = shells(light, 7)), skin(src, u, 1)); f.renderOrder = 2; f.visible = false; mesh.add(f);
    let ph = id * 1.7, go = 0, tk = 0, lk = 0, wt = id, t = 0;
    return { mesh, fur: f, u, tick(dt, o) { t += dt; const g = Math.min(1, o.v / 1.1), k = Math.min(1, dt * 9); go += (g - go) * k; tk += ((o.tuck || 0) - tk) * Math.min(1, dt * 12); lk += ((o.look || 0) - lk) * Math.min(1, dt * 5); ph += dt * (o.tuck ? 26 : o.v / (0.17 * Math.max(0.35, go))); wt += dt * (go > 0.4 ? 9 : 13);
      u.dgA.value.set(ph % 6.28318, Math.max(go, o.tuck ? 0.6 : 0), Math.sin(wt) * (go > 0.4 ? 0.3 : 0.55), tk); u.dgB.value.set(lk, go * 0.05 * Math.sin(ph * 2) + (o.v < 0.2 ? 0.03 * Math.sin(t * 9) : 0) + 0.06 * go, -0.18 * go, 0); f.visible = o.near < 26; } };
  };
})();
