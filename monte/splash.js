/* (c) 2026 Monte Toboggan Run. All rights reserved. */
window.SPLASH=(E)=>{const V=`
    float h2(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
    float vn(vec2 p, float w){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float x1 = mod(i.x + 1.0, w); i.x = mod(i.x, w); return mix(mix(h2(i), h2(vec2(x1, i.y)), f.x), mix(h2(vec2(i.x, i.y + 1.0)), h2(vec2(x1, i.y + 1.0)), f.x), f.y); }`;const X=13.0;const Z=(()=>{const aa=new E.BufferGeometry(),ca=[],da=[],ea=200,fa=28;for(let ia=0;ia<=fa;ia++)for(let ka=0;ka<=ea;ka++)ca.push(ka/ea,ia/fa,0);for(let la=0;la<fa;la++)for(let ma=0;ma<ea;ma++){const na=la*(ea+1)+ma;da.push(na,na+1,na+ea+1,na+1,na+ea+2,na+ea+1);}aa.setAttribute('position',new E.Float32BufferAttribute(ca,3));aa.setIndex(da);return aa;})();const oa=(()=>{const pa=new E.BufferGeometry(),qa=[],ra=[],ua=[],va=1500;let xa=4211;const ya=()=>(xa=(xa*16807)%2147483647)/2147483647;for(let za=0;za<va;za++){const Aa=[ya(),ya(),ya(),ya()];for(const[Ba,Ca]of[[-1,-1],[1,-1],[1,1],[-1,1]]){qa.push(Ba,Ca,0);ra.push(...Aa);}const Da=za*4;ua.push(Da,Da+1,Da+2,Da,Da+2,Da+3);}pa.setAttribute('position',new E.Float32BufferAttribute(qa,3));pa.setAttribute('sd',new E.Float32BufferAttribute(ra,4));pa.setIndex(ua);return pa;})();const Ea=`uniform float uT, uK, uSeed; uniform vec2 uF;`+V;const Fa=(Ga)=>new E.ShaderMaterial({uniforms:Ga,transparent:true,depthWrite:false,side:E.DoubleSide,toneMapped:false,vertexShader:Ea+`
      varying vec2 vP; varying float vAge, vY, vUp; varying vec3 vW, vN;
      const float EM = 0.34;                                                             
      vec3 fly(float a, float v){ float th = a * 6.28318, c = cos(th), s = sin(th);
        float fin = vn(vec2(a * 15.0, uSeed), 15.0) * 0.55 + vn(vec2(a * 42.0, uSeed + 3.0), 42.0) * 0.45; fin *= fin * 1.25;  
        float te = min(uT, EM) * (1.0 - v), t = uT - te, q = te / EM;
        float up = (4.6 + 4.6 * fin * mix(0.35, 1.0, v)) * (1.0 - 0.72 * q), ou = (2.1 + 1.5 * fin) * (1.0 - 0.35 * q), fw = max(0.0, s);
        vec2 d = vec2(c * 0.62, s * 1.05), o = vec2(c, s) * ou + vec2(0.0, 1.0) * (fw * 2.2 - 0.5 * (1.0 - fw)); up *= 0.8 + 0.4 * fw;
        vec2 h = d * (0.75 + 0.5 * q) + o * t; float y = up * t - ${(X/2).toFixed(2)} * t * t;
        return vec3(h.x, y, h.y) * uK; }
      void main(){ float a = position.x, v = position.y; vec3 P = fly(a, v), Pa = fly(a + 0.004, v), Pb = fly(a, v - 0.02);
        vP = vec2(a, v); vAge = uT; vY = P.y; vUp = v; vN = normalize(cross(Pa - P, P - Pb) + vec3(1e-5));
        vec3 R = vec3(uF.y * P.x + uF.x * P.z, P.y, -uF.x * P.x + uF.y * P.z); vec3 n = vN; vN = vec3(uF.y * n.x + uF.x * n.z, n.y, -uF.x * n.x + uF.y * n.z);
        vec4 w = modelMatrix * vec4(R, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:Ea+`
      uniform vec3 uDeep, uFoam, uSun, uSunD; varying vec2 vP; varying float vAge, vY, vUp; varying vec3 vW, vN;
      void main(){ float a = vP.x, v = vP.y;
        float st = v * 3.0 - vAge * 1.6, grow = 1.0 + vAge * 0.8;                            
        float big = vn(vec2(a * 26.0, st * 0.9 + uSeed), 26.0), mid = vn(vec2(a * 96.0, st * 1.5 + 9.0), 96.0), thr1 = vn(vec2(a * 260.0, st * 3.2 + 17.0), 260.0), fine = vn(vec2(a * 720.0, st * 26.0 + 31.0), 720.0), bead = vn(vec2(a * 420.0, v * 46.0 - vAge * 9.0 + 5.0), 420.0);
        float n = big * 0.30 + mid * 0.30 + thr1 * 0.26 + fine * 0.14;
        float thin = clamp(vAge * 0.62 + v * 0.30 - 0.10, 0.0, 1.2), th = mix(0.12, 0.70, thin) + 0.62 * v * v * v * v;   
        float body = smoothstep(th, th + 0.09, n), rim = body * (1.0 - smoothstep(th + 0.05, th + 0.22, n)), spray = smoothstep(0.70, 0.86, bead) * smoothstep(th - 0.20, th - 0.02, n) * smoothstep(0.12, 0.4, thin);
        vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
        N = normalize(N + 1.3 * vec3(mid - 0.5, 0.35 * (thr1 - 0.5), thr1 - 0.5));
        float fr = pow(1.0 - max(0.0, dot(N, V)), 3.0), dif = 0.5 + 0.5 * dot(N, uSunD), sp = pow(max(0.0, dot(reflect(-uSunD, N), V)), 40.0), thr = pow(max(0.0, dot(-V, uSunD)), 3.0);   
        float air = clamp((fine - 0.5) * 1.3 + (thr1 - 0.42) * 1.2 + rim * 0.5 + thin * 0.7 + vUp * 0.45 + 0.12, 0.0, 1.0);   
        vec3 c = mix(uDeep * (0.7 + 0.6 * mid) + uFoam * fr * 0.35, uFoam * (0.40 + 0.75 * dif) * (0.72 + 0.5 * fine), air) + uSun * (sp * 1.6 + thr * 0.3 * (1.0 - air));
        float al = max(body * mix(0.42, 0.92, air), spray * 0.85) * smoothstep(-0.02, 0.14 + 1.3 * smoothstep(0.5, 1.15, vAge), vY) * (1.0 - smoothstep(0.8, 1.3, vAge)) * smoothstep(0.0, 0.05, vAge) * (1.0 - smoothstep(0.80, 0.98, vUp)); 
        if (al < 0.01) discard; gl_FragColor = vec4(c, al);
        #include <tonemapping_fragment>
        #include <encodings_fragment>
      }`});const Ha=(Ia)=>new E.ShaderMaterial({uniforms:Ia,transparent:true,depthWrite:false,side:E.DoubleSide,toneMapped:false,vertexShader:Ea+`
      attribute vec4 sd; varying vec2 vC; varying float vA, vG;
      void main(){ float a = sd.x * 6.28318, c = cos(a), s = sin(a), te = sd.y * sd.y * 0.42, t = uT - te, fw = max(0.0, s), jet = step(0.8, sd.w);
        float up = mix(3.2 + 7.4 * sd.z, 6.5 + 4.5 * sd.z, jet), ou = mix(1.4 + 4.4 * sd.w, 0.7 * sd.z, jet);
        vec3 v0 = vec3(c * ou, up, s * ou + fw * 2.0 * (1.0 - jet)), p0 = vec3(c * 0.5, 0.05, s * 0.8) * (1.0 - 0.6 * jet);
        vec3 P = (p0 + v0 * t - vec3(0.0, ${(X/2).toFixed(2)} * t * t, 0.0)) * uK, Q = (v0 - vec3(0.0, ${X.toFixed(1)} * t, 0.0)) * uK;
        P = vec3(uF.y * P.x + uF.x * P.z, P.y, -uF.x * P.x + uF.y * P.z); Q = vec3(uF.y * Q.x + uF.x * Q.z, Q.y, -uF.x * Q.x + uF.y * Q.z);
        vec4 m = viewMatrix * modelMatrix * vec4(P, 1.0), q = viewMatrix * vec4(Q, 0.0);
        float r = mix(0.0045, 0.021, pow(fract(sd.x * 91.0 + sd.w * 7.0), 5.0)) * (0.7 + 0.3 * uK), sl = length(q.xy); vec2 dr = sl > 0.01 ? q.xy / sl : vec2(0.0, 1.0), nr = vec2(-dr.y, dr.x);
        float len = r + min(0.075, sl * 0.0085); m.xy += dr * position.y * len + nr * position.x * r;
        vC = position.xy; vG = fract(sd.x * 57.0 + sd.y * 13.0); vA = step(0.0, t) * smoothstep(-0.05, 0.02, P.y) * (1.0 - smoothstep(0.85, 1.6, uT)) * (0.55 + 0.45 * sd.y); if (vA < 0.01) m.z = 9.0; gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform vec3 uFoam, uSun, uDeep; varying vec2 vC; varying float vA, vG;
      void main(){ float d = dot(vC, vC); if (d > 1.0) discard; float e = 1.0 - d; vec3 c = mix(mix(uDeep, uFoam, 0.72), uFoam, e) + uSun * smoothstep(0.86, 1.0, vG) * e; gl_FragColor = vec4(c, vA * 0.86 * smoothstep(0.0, 0.8, e));
        #include <tonemapping_fragment>
        #include <encodings_fragment>
      }`});const Ja=()=>{const Ka={uT:{value:0},uK:{value:1},uSeed:{value:0},uF:{value:new E.Vector2(0,1)},uDeep:{value:new E.Color()},uFoam:{value:new E.Color()},uSun:{value:new E.Color()},uSunD:{value:new E.Vector3(0,1,0)}};const La=new E.Group(),Ma=new E.Mesh(Z,Fa(Ka)),Na=new E.Mesh(oa,Ha(Ka));Ma.frustumCulled=Na.frustumCulled=false;Ma.userData.own=Na.userData.own=true;Ma.renderOrder=4;Na.renderOrder=5;La.add(Ma,Na);La.visible=false;La.userData.U=Ka;La.userData.t=-9;return La;};return{make:Ja,start(Oa,Pa){const Qa=Oa.userData.U;Oa.position.set(Pa.x,Pa.y,Pa.z);Qa.uF.value.set(Pa.fx,Pa.fz);Qa.uK.value=Pa.k;Qa.uSeed.value=Pa.seed||0;Qa.uT.value=0;Qa.uSunD.value.copy(Pa.sun).normalize();Oa.userData.t=-(Pa.wait||0);if(Pa.night){Qa.uDeep.value.setRGB(0.030,0.052,0.085);Qa.uFoam.value.setRGB(0.56,0.60,0.64);Qa.uSun.value.setRGB(0.8,0.9,1.0);}else{Qa.uDeep.value.setRGB(0.05,0.25,0.42);Qa.uFoam.value.setRGB(0.84,0.91,0.98);Qa.uSun.value.setRGB(1.0,0.70,0.42);}},tick(Ra,Sa){if(Ra.userData.t<-8)return;const Ta=(Ra.userData.t+=Sa);Ra.visible=Ta>=0&&Ta<1.9;Ra.userData.U.uT.value=Math.max(0,Ta);if(Ta>1.9){Ra.visible=false;Ra.userData.t=-9;}}};};
