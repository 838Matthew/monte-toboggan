# rig.py MODELS_ORIGINAL_DIR OUT_DIR [names]: gives the six seated riders real joints.
# The riders are single closed skins with the hands lying on the thighs. Here the arms are found (a slow spreading of "arm" and "not arm" over the surface that stops at creases and at changes of colour),
# cut free of the lap and the sides, the openings closed, and every point tied to the bones of a small skeleton. In the seated position nothing has moved: the picture is the same as before.
import os, sys, re, io, json, base64, struct
import numpy as np
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]; MAPS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../descida/textures')
L = {  # places on the left side of each body (the bodies are symmetrical), in the model's own measure: x to their left, y up, z forward
 'ricardo':   dict(sh=(.285,.40,-.30), el=(.385,.02,-.27), wr=(.295,-.12,.13), tip=(.23,-.215,.31), hip=(.14,-.27,-.25), kn=(.28,-.25,.22), an=(.25,-.78,.07), toe=(.30,-.90,.40), nk=(0,.50,-.25), hd=(0,.60,-.19), ch=(0,.20,-.29), pe=(0,-.24,-.28), ra=(.085,.065,.038)),
 'agostinho': dict(sh=(.29,.36,-.22), el=(.385,.0,-.21), wr=(.285,-.135,.17), tip=(.22,-.245,.35), hip=(.15,-.28,-.2), kn=(.28,-.27,.25), an=(.25,-.80,.05), toe=(.27,-.92,.35), nk=(0,.44,-.2), hd=(0,.55,-.13), ch=(0,.17,-.21), pe=(0,-.24,-.2), ra=(.085,.068,.04)),
 'tomas':     dict(sh=(.265,.42,-.24), el=(.335,.04,-.23), wr=(.27,-.10,.12), tip=(.225,-.20,.30), hip=(.13,-.25,-.26), kn=(.28,-.24,.26), an=(.25,-.78,.07), toe=(.28,-.90,.40), nk=(0,.53,-.23), hd=(0,.62,-.18), ch=(0,.20,-.24), pe=(0,-.23,-.28), ra=(.08,.058,.034)),
 'amelia':    dict(sh=(.24,.44,-.16), el=(.315,.09,-.12), wr=(.205,-.05,.17), tip=(.115,-.165,.295), hip=(.12,-.22,-.18), kn=(.12,-.26,.24), an=(.095,-.78,.08), toe=(.10,-.92,.33), nk=(0,.56,-.12), hd=(0,.65,-.06), ch=(0,.22,-.13), pe=(0,-.18,-.16), ra=(.08,.065,.042)),
 'matilde':   dict(sh=(.222,.385,-.198), el=(.27,.03,-.192), wr=(.17,-.105,.08), tip=(.065,-.185,.24), hip=(.11,-.25,-.23), kn=(.12,-.25,.23), an=(.11,-.77,.11), toe=(.13,-.91,.37), nk=(0,.48,-.18), hd=(0,.58,-.12), ch=(0,.18,-.17), pe=(0,-.22,-.22), ra=(.085,.052,.032)),
 'sofia':     dict(sh=(.235,.41,-.165), el=(.257,.06,-.175), wr=(.15,-.065,.085), tip=(.035,-.13,.225), hip=(.10,-.22,-.17), kn=(.09,-.23,.26), an=(.065,-.78,.08), toe=(.09,-.90,.30), nk=(0,.50,-.14), hd=(0,.59,-.09), ch=(0,.18,-.12), pe=(0,-.20,-.16), ra=(.065,.05,.03)),
}
SRCNAME = {'sofia': 'r_sofia3'}
def load(name):
    s = open(f'{SRC}/{SRCNAME.get(name, "r_" + name)}.js', encoding='latin1').read(); b = base64.b64decode(re.search(r'["\']([A-Za-z0-9+/=]{1000,})["\']', s).group(1))
    jl = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20+jl]); bo = 28 + jl
    CT = {5121:'u1', 5123:'<u2', 5125:'<u4', 5126:'<f4'}; NC = {'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
    def rd(i):
        a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]; dt = np.dtype(CT[a['componentType']]); c = NC[a['type']]; off = bo + v.get('byteOffset',0) + a.get('byteOffset',0); st = v.get('byteStride',0) or dt.itemsize*c
        if st == dt.itemsize*c: return np.frombuffer(b, dt, a['count']*c, off).reshape(-1, c).copy()
        return np.stack([np.frombuffer(b, dt, c, off + k*st) for k in range(a['count'])])
    pr = [p for m in J['meshes'] for p in m['primitives']][0]; A = pr['attributes']; P = rd(A['POSITION']).astype('f8'); N = rd(A['NORMAL']).astype('f8'); T = rd(A['TEXCOORD_0']).astype('f8'); I = rd(pr['indices']).reshape(-1, 3).astype(np.int64)
    if name == 'sofia': # already on a skeleton of its own: back to a plain shape 1.896 tall, like the others
        # the sitting shape is the bind shape; the file has it in its own small units, y up
        lo, hi = P.min(0), P.max(0); k = 1.896 / (hi[1] - lo[1]); P = (P - (lo + hi) / 2) * k
    mt = J['materials'][pr['material']]; ti = mt['pbrMetallicRoughness'].get('baseColorTexture') or mt.get('emissiveTexture'); im = J['images'][J['textures'][ti['index']]['source']]; v = J['bufferViews'][im['bufferView']]; pic = b[bo + v.get('byteOffset',0):][:v['byteLength']]
    return P, N, T, I, pic, im['mimeType'], J
def seg(P, a, b): # distance to a line piece and how far along it
    a, b = np.asarray(a, 'f8'), np.asarray(b, 'f8'); d = b - a; t = np.clip(((P - a) @ d) / (d @ d), 0, 1); return np.linalg.norm(P - (a + t[:, None] * d), axis=1), t
def seg_v(P, a, b): # from the line to the point, one long
    a, b = np.asarray(a, 'f8'), np.asarray(b, 'f8'); d = b - a; t = np.clip(((P - a) @ d) / (d @ d), 0, 1); v = P - (a + t[:, None] * d); return v / np.linalg.norm(v, axis=1, keepdims=True).clip(1e-9)
FING = {'tomas': [((.31, -.12, .16), (.35, -.20, .275), .02), ((.29, -.12, .18), (.325, -.20, .30), .016)]}
CUFF = {'ricardo': .15, 'tomas': .19}  # where the shorts end
HEM = {'ricardo': .24, 'tomas': .19}  # in front of this the knee is bare: skin against skin, only the creases can tell
nm_ = str; FOLD = {'amelia': True}; VV = {}; LAB = {}
def smooth(a, b, x): x = np.clip((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x)
def arms(name, P, T, I, pic):
    l = L[name]; # weld points that share a place
    key = np.round(P * 20000).astype(np.int64); _, first, W = np.unique(key, axis=0, return_index=True, return_inverse=True); W = W.reshape(-1); F = W[I]
    ok = (F[:,0] != F[:,1]) & (F[:,1] != F[:,2]) & (F[:,0] != F[:,2]); c = P[I].mean(1); e1, e2 = P[I[:,1]] - P[I[:,0]], P[I[:,2]] - P[I[:,0]]; n = np.cross(e1, e2); ar = np.linalg.norm(n, axis=1); n /= np.maximum(ar, 1e-12)[:, None]
    img = np.asarray(Image.open(io.BytesIO(pic)).convert('RGB').resize((1024,1024), Image.BOX)).astype('f4') / 255; uv = T[I].mean(1) % 1; col = img[(uv[:,1] * 1023).astype(int), (uv[:,0] * 1023).astype(int)]
    # neighbours across each edge
    E = np.concatenate([F[:, [0,1]], F[:, [1,2]], F[:, [2,0]]]); fi = np.tile(np.arange(len(F)), 3); keep = np.tile(ok, 3); E = np.sort(E, 1)[keep]; fi = fi[keep]; k = E[:,0] * (W.max() + 1) + E[:,1]; o = np.argsort(k, kind='stable'); k = k[o]; fi = fi[o]
    same = k[1:] == k[:-1]; a, b = fi[:-1][same], fi[1:][same]; dc = c[b] - c[a]; dl = np.linalg.norm(dc, axis=1) + 1e-9; con = ((n[a] * dc).sum(1) / dl + (-(n[b] * dc).sum(1) / dl)) / 2  # > 0: the surface folds inwards here
    cd = np.linalg.norm(col[a] / (col[a].sum(1, keepdims=True) + .15) - col[b] / (col[b].sum(1, keepdims=True) + .15), axis=1) * 3 + np.abs(col[a].sum(1) - col[b].sum(1)) * .25
    g = np.exp(-np.clip(con, 0, 1) * 14 - cd * 9) + 1e-5; g *= .01 / dl.clip(.002)
    out = np.zeros(len(F), 'f8')
    r0, r1, r2 = l['ra']
    for s in (1, -1):
        m = np.array([s, 1, 1]); S, El, Wr, Ti = [np.array(l[q]) * m for q in ('sh', 'el', 'wr', 'tip')]
        d0, t0 = seg(c, S, El); d1, t1 = seg(c, El, Wr); d2, t2 = seg(c, Wr, Ti); q = np.stack([d0 / (r0 + (r1 - r0) * t0), d1 / (r1 + (r2 - r1) * t1), d2 / (r2 * 1.15)], 1); qa = q.min(1); wh = q.argmin(1)
        out_ = (c - S) @ (m * np.array([1, 0, 0])) # outwards from the shoulder
        up = np.array(El - S); up /= np.linalg.norm(up)
        arm = (qa < 1.3) & ((wh > 0) | (t0 > .2)) & ~((wh == 2) & (n[:, 1] < -.1)) & (c[:,0] * s > .0)
        w0 = (seg_v(c, S, El) * n).sum(1); ins = (c[:,0] - (S[0] + (El - S)[0] * t0)) * s; arm &= ~((wh == 0) & (w0 < .25))  # not the side of the chest that the arm touches
        # the top of the hand and the forearm only where the surface faces up or outwards
        arm &= ~((wh == 2) & (d2 > r2 * 1.0) & (n[:,1] < .2)); non = (qa > 2.3) | (c[:,0] * s < .0) | ((wh == 0) & (t0 <= .02))
        non |= (wh == 0) & (t0 > .12) & (w0 < -.3) & (ins < -.35 * r0); non |= (c[:,1] > S[1] + .02) | (np.abs(c[:,0]) < abs(S[0]) - r0 * 1.25) & (c[:,1] > S[1] - .28)
        leg, tl = seg(c, np.array(l['hip']) * m, np.array(l['kn']) * m); non |= (leg < .05) | (c[:,1] < Ti[1] - .07)
        # the hand by its colour: skin against cloth
        ch = np.stack([(col[:,0] - col[:,2]) / (col.sum(1) + .06), (col[:,1] - col[:,2]) / (col.sum(1) + .06)], 1); lit = col.mean(1) > .14; hz = (d2 < r2 * 2.6) & (t1 > .55); ax = np.stack([seg_v(c, S, El), seg_v(c, El, Wr), seg_v(c, Wr, Ti)]); away = np.take_along_axis((ax * n[None]).sum(2), wh[None], 0)[0]  # does the surface face away from the middle of the arm
        sk = np.median(ch[arm & (wh == 2) & lit & (n[:,1] > .4) & (d2 < r2 * 1.6)], 0); cl0 = non & (d2 < r2 * 6) & (d2 > r2 * 2.2) & lit & (c[:,1] > l['kn'][1] - .02) & (np.linalg.norm(ch - sk, axis=1) > .035)
        if cl0.sum() > 40:
            cl = np.median(ch[cl0], 0); u_ = sk - cl; v = ((ch - cl) @ u_) / (u_ @ u_); print(nm_(name), 'skin', sk.round(3), 'cloth', cl.round(3), 'n', cl0.sum())
            sknn = lit & (v > .72) & hz & (c[:,1] > min(Ti[1], Wr[1]) - .03) & (d2 < r2 * 2.1) & ~((name in HEM) & (c[:,2] > HEM.get(name, 9))); clth = (v < .3) & hz & (wh == 2) & (t2 > .12) & (col.mean(1) > .05) & ~((d2 < r2) & (n[:,1] > .5))
            if name == 'amelia': clth |= (col.mean(1) < .13) & (wh == 2) & (t2 > .25) & hz
            if name in ('ricardo', 'agostinho'): clth &= d2 > r2 * 1.3
            if name == 'ricardo': clth[:] = False
            arm = (arm & ~clth) | sknn; non = (non & ~sknn) | clth; VV[name] = (sk, cl)
        for p0, p1, rr in FING.get(name, []): # fingers lying apart from the rest of the hand
            f_ = (seg(c, np.array(p0) * m, np.array(p1) * m)[0] < rr) & (n[:,1] > .1); arm |= f_; non &= ~f_
        arm |= bool(FOLD.get(name)) & (np.minimum(d0 / r0, d1 / r1) < 1.05) & (t0 > .5) & (t1 < .5) & (away > -.2); arm &= ~((away < .1) & (wh == 1) & ~(bool(FOLD.get(name)) & (away > -.2))); non |= (away < -.35) & (d1 > r1 * .45) & ((wh == 1) | (wh == 0) & (t0 > .85))
        x = np.where(arm, 1., 0.); fix = arm | (non & ~arm); D = np.bincount(a, g, len(F)) + np.bincount(b, g, len(F)) + 1e-12
        def Lx(v): d = g * (v[a] - v[b]); return np.bincount(a, d, len(F)) - np.bincount(b, d, len(F))
        fr = ~fix & ok; r = np.where(fr, -Lx(x), 0); z = r / D; p = z.copy(); rz = r @ z
        for it in range(1500):
            Ap = np.where(fr, Lx(p), 0); al = rz / max(p @ Ap, 1e-300); x += al * p; r -= al * Ap; z = r / D; rn = r @ z
            if rn < 1e-16: break
            p = z + (rn / rz) * p; rz = rn
        lab = (x > .5) & (c[:,0] * s > -.02)
        # tidy: small islands take the label of what is round them
        for _ in range(6):
            nb = np.bincount(a, lab[b], len(F)) + np.bincount(b, lab[a], len(F)); ct = np.bincount(a, minlength=len(F)) + np.bincount(b, minlength=len(F)); lab = np.where(nb * 2 > ct, True, np.where(nb * 2 < ct, False, lab))
        out[lab] = s; print(name, 'arm', s, 'faces', lab.sum(), 'seeds', arm.sum(), 'steps', it, flush=True)
    return out, W, F, a, b, c, n

def comps(nf, a, b, use): # connected pieces among the faces marked in use
    lab = np.arange(nf); lab[~use] = -1; m = use[a] & use[b]; a, b = a[m], b[m]
    while True:
        lo = np.minimum(lab[a], lab[b]); n = lab.copy(); np.minimum.at(n, a, lo); np.minimum.at(n, b, lo); n[use] = n[n[use]]
        if (n == lab).all(): return lab
        lab = n
def tidy(name, lab, a, b, c, col): # one piece for each arm, no holes in it
    nf = len(lab)
    if name == 'amelia':
        for s in (1, -1):
            m = np.array([s, 1, 1]); d2, t2 = seg(c, np.array(L[name]['wr']) * m, np.array(L[name]['tip']) * m); lab[(lab == s) & ((col.mean(1) < .13) | (col[:,0] - col[:,2] < .02)) & (t2 > .3)] = 0
    for s in (1, -1):
        k = comps(nf, a, b, lab == s); u, n = np.unique(k[k >= 0], return_counts=True); lab[(lab == s) & (k != u[n.argmax()])] = 0
    k = comps(nf, a, b, lab == 0); u, n = np.unique(k[k >= 0], return_counts=True); big = u[n.argmax()]
    for q in u[(u != big)]:
        f = np.nonzero(k == q)[0]; s = 1 if c[f, 0].mean() > 0 else -1; lab[f] = s if (np.isin(a, f) & (lab[b] == s)).any() or (np.isin(b, f) & (lab[a] == s)).any() else 0
    return lab
CUT = dict.fromkeys(L, .24)
def ears(loop, X): # close a loop with triangles, the best shaped corner first
    v = list(loop); T = []
    def cost(i):
        p, q, r = X[v[i-1]], X[v[i]], X[v[(i+1) % len(v)]]; e1, e2 = p - q, r - q; l1, l2 = np.linalg.norm(e1) + 1e-9, np.linalg.norm(e2) + 1e-9; cs = (e1 @ e2) / l1 / l2; nr = np.cross(r - q, p - q); nr /= np.linalg.norm(nr) + 1e-12
        turn = nr @ NRM[0]  # corners that turn the wrong way come last
        return (np.linalg.norm(r - p) + .02 * max(l1, l2)) * (1 if turn > .1 else 6) + (.02 if cs < -.98 else 0)
    ar = np.zeros(3); m = X[v].mean(0)
    for i in range(len(v)): ar += np.cross(X[v[i]] - m, X[v[(i+1) % len(v)]] - m)
    NRM = [ar / (np.linalg.norm(ar) + 1e-12)]; C = [cost(i) for i in range(len(v))]
    while len(v) > 3:
        i = int(np.argmin(C)); T.append((v[i-1], v[i], v[(i+1) % len(v)])); v.pop(i); C.pop(i); n = len(v)
        for j in (i - 1, i % n): C[j] = cost(j % n)
    T.append(tuple(v)); return T
def refine(T, X, N, B, h, bulge): # smaller triangles inside, then a soft swelling that carries on the curve round the opening
    X = list(X); N = list(N); bd = set(B)
    for _ in range(9):
        E = {}; 
        for t in T:
            for i in range(3): e = tuple(sorted((t[i], t[(i+1) % 3]))); E[e] = np.linalg.norm(X[e[0]] - X[e[1]])
        sp = {e: 1 for e, l in E.items() if l > h and e not in bd}
        if not sp: break
        mid = {}; out = []
        for t in T: # split the longest side only, and only when it is the longest for both neighbours or long enough
            es = [tuple(sorted((t[i], t[(i+1) % 3]))) for i in range(3)]; es = [e for e in es if e in sp]
            if es: e = max(es, key=lambda q: E[q]); mid.setdefault(e, None)
        for t in T:
            es = [(tuple(sorted((t[i], t[(i+1) % 3]))), i) for i in range(3)]; hit = [q for q in es if q[0] in mid]
            for e, _i in hit:
                if mid[e] is None: X.append((X[e[0]] + X[e[1]]) / 2); N.append(N[e[0]] + N[e[1]]); mid[e] = len(X) - 1
            if not hit: out.append(t); continue
            stack = [t]
            for e, _i in hit:
                nxt = []
                for q in stack:
                    done = 0
                    for i in range(3):
                        if tuple(sorted((q[i], q[(i+1) % 3]))) == e: m = mid[e]; nxt += [(q[i], m, q[(i+2) % 3]), (m, q[(i+1) % 3], q[(i+2) % 3])]; done = 1; break
                    if not done: nxt.append(q)
                stack = nxt
            out += stack
        T = out
    X = np.array(X); N = np.array(N); return T, X, N
def relax(T, X, N, fixed, bulge, it=160):
    T = np.array(T); e = np.concatenate([T[:, [0,1]], T[:, [1,2]], T[:, [2,0]]]); i, j = np.concatenate([e[:,0], e[:,1]]), np.concatenate([e[:,1], e[:,0]]); free = ~fixed; d = np.bincount(i, minlength=len(X)).clip(1)[:, None]
    av = lambda v: np.stack([np.bincount(i, v[j, k], len(X)) for k in range(3)], 1) / d
    for k in range(it): N[free] = av(N)[free]
    N /= np.linalg.norm(N, axis=1, keepdims=True).clip(1e-9)
    for k in range(it):
        p = av(X); lift = ((X[j] - p[i]) * N[j]).sum(1)[:, None] * N[j]; l = np.stack([np.bincount(i, lift[:, q], len(X)) for q in range(3)], 1) / d; X[free] = X[free] * .3 + .7 * (p + bulge * l)[free]
    return X
def build(name, P, N, T, I, pic):
    lab, W, F, a, b, c, n = arms(name, P, T, I, pic); img = np.asarray(Image.open(io.BytesIO(pic)).convert('RGB').resize((1024,1024), Image.BOX)).astype('f4') / 255; uv = T[I].mean(1); col = img[(uv[:,1] % 1 * 1023).astype(int), (uv[:,0] % 1 * 1023).astype(int)]
    lab = tidy(name, lab, a, b, c, col); l = L[name]; LAB[name] = lab.copy(); X = np.zeros((W.max() + 1, 3)); X[W] = P; Nw = np.zeros_like(X); np.add.at(Nw, W, N); Nw /= np.linalg.norm(Nw, axis=1, keepdims=True).clip(1e-9); nW = len(X)
    # which seams are cut: all but the ring at the top of the arm
    ex = lab[a] != lab[b]; s_ = np.where(lab[a] != 0, lab[a], lab[b]); mid = (c[a] + c[b]) / 2; low = np.zeros(len(a), bool)
    for s in (1, -1):
        m = np.array([s, 1, 1]); S, El, Wr = [np.array(l[q]) * m for q in ('sh', 'el', 'wr')]; d = El - S; t = ((mid - S) @ d) / (d @ d); low |= (s_ == s) & (t > CUT[name])
    cutp = ex & low; keepv = np.zeros(nW, bool); cutv = np.zeros(nW, bool)
    fa, fb = F[a], F[b]
    def shared(q): # the two corners that a pair of faces share
        m = (fa[q][:, :, None] == fb[q][:, None, :]).any(2); f = fa[q]; o = np.argsort(~m, axis=1, kind='stable')[:, :2]; return np.take_along_axis(f, np.sort(o, 1), 1), np.sort(o, 1)
    if cutp.any(): e, _ = shared(np.nonzero(cutp)[0]); cutv[e.ravel()] = True
    kp = ex & ~low
    if kp.any(): e, _ = shared(np.nonzero(kp)[0]); keepv[e.ravel()] = True
    cutv &= ~keepv
    # the arm gets its own copy of every point on the cut
    arm = lab != 0; F2 = F.copy(); new = np.full(nW, -1); ids = np.nonzero(cutv)[0]; new[ids] = nW + np.arange(len(ids)); M = arm[:, None] & cutv[F]; F2[M] = new[F[M]]; X = np.concatenate([X, X[ids]]); Nw = np.concatenate([Nw, Nw[ids]])
    # the drawn points: the same split
    I2 = I.copy(); P2, N2, T2, W2 = [P], [N], [T], [W.copy()]; armI = M; vs = np.unique(I[armI]); mp = np.full(len(P), -1); mp[vs] = len(P) + np.arange(len(vs)); I2[armI] = mp[I[armI]]; P2.append(P[vs]); N2.append(N[vs]); T2.append(T[vs]); W2.append(new[W[vs]]); nP = len(P) + len(vs)
    # openings: edges that now belong to one face only
    ok = (F2[:,0] != F2[:,1]) & (F2[:,1] != F2[:,2]) & (F2[:,0] != F2[:,2]); De = np.concatenate([F2[ok][:, [0,1]], F2[ok][:, [1,2]], F2[ok][:, [2,0]]]); fo = np.tile(np.nonzero(ok)[0], 3); K = len(X); k1 = De[:,0] * K + De[:,1]; k2 = De[:,1] * K + De[:,0]; open_ = ~np.isin(k1, k2); De, fo = De[open_], fo[open_]
    out_, side = {}, {}
    for (u, v), f in zip(De.tolist(), fo.tolist()): out_.setdefault(v, []).append(u); side[(v, u)] = arm[f]
    loops = []
    while out_: # walk round against the direction of the faces
        st = next(iter(out_)); path = [st]; cur = st
        while True:
            q = out_.get(cur)
            if not q: break
            nx = q.pop();
            if not q: del out_[cur]
            if nx in path[:-1] or nx == st: # a closed ring (or a smaller ring inside the walk)
                i = path.index(nx); ring = path[i:]; loops.append(ring); path = path[:i + 1]; cur = nx
                if len(path) == 1 and cur not in out_: break
                continue
            path.append(nx); cur = nx
        if len(path) > 2: loops.append(path)
    cut2 = [] # an opening that runs half along the arm and half along the body becomes two, one for each
    for lp in loops:
        q = [bool(side.get((lp[i], lp[(i + 1) % len(lp)]), 0)) for i in range(len(lp))]
        if all(q) or not any(q): cut2.append(lp); continue
        st = next(i for i in range(len(lp)) if q[i] != q[i-1]); r = lp[st:] + lp[:st]; q = q[st:] + q[:st]; i = 0
        while i < len(r):
            j = i
            while j < len(r) and q[j] == q[i]: j += 1
            ch = r[i:j] + [r[j % len(r)]]
            if len(ch) > 2: cut2.append(ch)
            i = j
    loops = cut2; owner = []; info = []; fillW, fillP, fillN, fillI = [], [], [], []; Fw = [F2[ok]]; side_ = []
    for lp in loops:
        if len(lp) < 3: continue
        per = sum(np.linalg.norm(X[lp[i]] - X[lp[i-1]]) for i in range(len(lp))); isarm = np.mean([side.get((lp[i-1], lp[i]), 0) for i in range(1, len(lp))]) > .5
        idx = {v: i for i, v in enumerate(lp)}; Xl = X[lp].copy(); Nl = Nw[lp].copy(); T0 = ears(list(range(len(lp))), Xl); B = [tuple(sorted((i, (i + 1) % len(lp)))) for i in range(len(lp))]
        T1, Xr, Nr = refine(T0, Xl, Nl, B, .024 if Xl[:,2].mean() > .02 and per < 1.6 else .05, 0); fx = np.zeros(len(Xr), bool); fx[:len(lp)] = True; Xr = relax(T1, Xr, Nr, fx, .16 if isarm else .42)
        owner.append((len(X), len(X) + len(Xr) - len(lp), (1 if Xr[:,0].mean() > 0 else -1) if isarm else 0)); glob = np.concatenate([lp, len(X) + np.arange(len(Xr) - len(lp))]); T1 = np.array(T1); Fw.append(glob[T1]); X = np.concatenate([X, Xr[len(lp):]]); Nw = np.concatenate([Nw, Nr[len(lp):]])
        fnn = np.cross(Xr[T1[:,1]] - Xr[T1[:,0]], Xr[T1[:,2]] - Xr[T1[:,0]]); Ns = np.zeros_like(Xr); [np.add.at(Ns, T1[:, q], fnn) for q in range(3)]; Ns /= np.linalg.norm(Ns, axis=1, keepdims=True).clip(1e-12)
        fillP.append(Xr[T1].reshape(-1, 3)); fillN.append(Ns[T1].reshape(-1, 3)); fillW.append(glob[T1].reshape(-1)); fillI.append(nP + np.arange(len(T1) * 3).reshape(-1, 3)); nP += len(T1) * 3; info.append((len(lp), round(float(per), 2), 'arm' if isarm else 'body', len(T1))); side_.append(np.full(len(T1), isarm))
    # colours of the parts nobody saw before: what lies round them runs smoothly in, separately for skin, top and trousers or skirt
    l = L[name]; nf_ = np.nonzero(ok & (c[:,1] > l['kn'][1] - .12) & (c[:,1] < l['sh'][1] + .02))[0]; sp_ = X[np.unique(De)]; dseam = np.full(len(F), 9.); Yc = col.mean(1)
    for k in range(0, len(nf_), 2000): q = nf_[k:k + 2000]; dseam[q] = np.sqrt(((c[q][:, None] - sp_[None]) ** 2).sum(2).min(1))
    sk, cl = VV[name]; u_ = sk - cl; ch = np.stack([(col[:,0] - col[:,2]) / (col.sum(1) + .06), (col[:,1] - col[:,2]) / (col.sum(1) + .06)], 1); skin = ((ch - cl) @ u_) / (u_ @ u_)
    mp_ = f'{MAPS}/rm_{name}.webp'
    if os.path.exists(mp_): R = np.round(np.asarray(Image.open(mp_).convert('L').resize((1024, 1024), Image.NEAREST)) / 60).astype(int); k = R[(uv[:,1] % 1 * 1023).astype(int), (uv[:,0] % 1 * 1023).astype(int)]; cls = np.where(k == 1, 1, np.where(k == 2, 2, 0)); cls[(cls > 0) & arm & (c[:,2] > l['wr'][2] + .02)] = 0
    else: cls = np.where(skin > .5, 0, np.where(c[:,1] < l['wr'][1] + .06, 2, 1))
    bare = (c[:,2] > HEM.get(name, 9)) | (name == 'sofia') & (c[:,1] > .2); wst = l['pe'][1] + (.12 if name != 'amelia' else 9); odd = (cls == 0) & ~arm & ~bare & (c[:,1] > wst) & (dseam < .16); cls[(cls == 0) & ~arm & ~bare] = np.where(c[(cls == 0) & ~arm & ~bare][:,1] > wst, 1, 2); # skin colour on the side of a shirt is only the arm that lay there
    cls = np.where((cls == 2) & arm, np.where(skin > .5, 0, 1), cls)
    med = [None] * 3; ref = [None] * 3
    for k in range(3):
        q = nf_[(cls[nf_] == k) & (dseam[nf_] > .03) & (dseam[nf_] < .2)]; q = q[arm[q] | (skin[q] < .45) | (k == 0)]
        if len(q) < 40: continue
        q = q[Yc[q] > np.median(Yc[q]) * .7]; med[k] = np.median(col[q], 0); near = q[np.linalg.norm(ch[q] - np.median(ch[q], 0), axis=1) < .03]; near = near if len(near) else q; ref[k] = near[np.argsort(Yc[near])[int(len(near) * .93)]]
    med = [m if m is not None else med[1] if med[1] is not None else med[2] for m in med]; ref = [q if q is not None else ref[1] if ref[1] is not None else ref[2] for q in ref]; mY = np.array([m.mean() for m in med])
    px_ = (uv % 1 * 1023).astype(int).clip(1, 1022); flat = np.stack([np.abs(img[px_[:,1] + dy, px_[:,0] + dx] - col).max(1) for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0))]).max(0); hd_ = np.nonzero(ok & (c[:,1] > l['nk'][1]) & (flat < .03))[0]; ref[0] = hd_[np.argmax(col[hd_].min(1))]; print(name, 'lightest place on the face', col[ref[0]].round(2))  # the painted colours are made by darkening one spot of the picture, so for skin that spot has to be lighter than any skin
    d2 = np.minimum(seg(c, np.array(l['wr']), np.array(l['tip']))[0], seg(c, np.array(l['wr']) * [-1, 1, 1], np.array(l['tip']) * [-1, 1, 1])[0]); top_ = arm & (n[:,1] > .12) & (d2 < l['ra'][2] * 2.4) & (c[:,2] > l['wr'][2])
    off = (Yc < mY[cls] * .84) | (Yc > mY[cls] * 1.25) | (np.linalg.norm(ch - np.stack([[(m[0] - m[2]) / (m.sum() + .06), (m[1] - m[2]) / (m.sum() + .06)] for m in med])[cls], axis=1) > .035); sel = ok & ~top_ & ((dseam < .02) | (dseam < .075) & off | arm & (dseam < .4) & (Yc < mY[cls] * .8) & (n[:,1] < .35)); sel |= ok & odd; sel |= ok & (name in HEM) & ~arm & bare & (cls == 0) & (dseam < .055); sel &= ~((c[:,1] > l['sh'][1] - .06))
    qs = np.nonzero(sel)[0]; clean = ok & ~sel & (Yc > mY[cls] * np.where(~arm & (cls == 1) & (name in HEM), .42, np.where(arm & (cls == 0), .45, .72))) & ~(top_ & (dseam < .012)); clean |= ok & ~sel & ~arm & bare & (cls == 0) & (Yc > mY[0] * .3)
    Fp = np.concatenate([F2[qs]] + [w.reshape(-1, 3) for w in fillW]); pa = np.concatenate([arm[qs]] + side_).astype(bool); pc = np.concatenate([c[qs]] + [p.reshape(-1, 3, 3).mean(1) for p in fillP]); nx = len(X); sm = [np.zeros((nx, 3)) for _ in range(3)]; ct = np.zeros((nx, 3))
    qc = np.nonzero(clean)[0]
    for k in range(3):
        q = qc[cls[qc] == k]
        for t in range(3): np.add.at(sm[k], F2[q, t], col[q]); np.add.at(ct[:, k], F2[q, t], 1)
    ed = np.concatenate([Fp[:, [0,1]], Fp[:, [1,2]], Fp[:, [2,0]]]); ed = np.unique(np.sort(ed, 1), axis=0); i_, j_ = ed[:,0], ed[:,1]; g_ = 1 / np.linalg.norm(X[i_] - X[j_], axis=1).clip(1e-3)
    def spread(v, fixed, base, eps, it=500): # v (points x 3): fixed points keep their value, the rest take the mean of their neighbours
        D = np.bincount(i_, g_, nx) + np.bincount(j_, g_, nx); e0 = eps * D + 1e-9; x = np.where(fixed[:, None], v, base); fr = np.nonzero(~fixed & (D > 0))[0]
        for _ in range(it): y = np.stack([np.bincount(i_, g_ * x[j_, q], nx) + np.bincount(j_, g_ * x[i_, q], nx) for q in range(3)], 1); x[fr] = (y[fr] + e0[fr, None] * (base[fr] if np.ndim(base) > 1 else base)) / (D[fr] + e0[fr])[:, None]
        return x
    tot = ct.sum(1); kind = spread(ct / tot.clip(1)[:, None], tot > 0, np.zeros(3), 1e-5); lg_ = ok & ~arm & (cls == 0) & (c[:,2] > .1) & (c[:,1] < l['kn'][1] - .04) & (c[:,1] > l['an'][1] + .15); b0 = np.tile(med[0], (nx, 1)); bdy = np.ones(nx, bool); bdy[Fp[pa]] = False
    if name in HEM: b0[bdy] = np.median(col[lg_], 0) * 1.12; print(name, 'leg colour', b0[bdy][0].round(2), 'hand', med[0].round(2))
    shade = [spread(sm[k] / ct[:, k].clip(1)[:, None], ct[:, k] > 0, b0 if k == 0 else med[k], .05 if k == 0 and name in HEM else .002) for k in range(3)]
    pb = (pc[:,2] > CUFF.get(name, 9)) | (name == 'sofia') & (pc[:,1] > .2) & (np.abs(pc[:,0]) > .1); only0 = np.where(pa, pc[:,2] > l['wr'][2] + .015, pb & (pc[:,2] > .1)); two = np.where(pa | pb, 0, 1); oth = two + 1; knee = (name in HEM) & ~pa & (pc[:,1] < l['pe'][1] + .10) & (pc[:,2] > l['hip'][2] + .1); two[knee] = 0; oth[knee] = 2; only0 = only0 & ~knee  # each face is one of two things: skin or top, or top and trousers
    v3 = I2[qs].reshape(-1) if len(qs) else np.zeros(0, int); PP, NN, WW = np.concatenate(P2), np.concatenate(N2), np.concatenate(W2); nb0 = len(PP); PQ = np.concatenate([PP[v3]] + fillP).reshape(-1, 3, 3); NQ = np.concatenate([NN[v3]] + fillN).reshape(-1, 3, 3)
    # where one colour ends and the next begins the triangles are divided along a smooth line, so a cuff has a clean edge
    fv = kind[Fp][np.arange(len(Fp))[:, None], np.arange(3)[None], two[:, None]] - kind[Fp][np.arange(len(Fp))[:, None], np.arange(3)[None], oth[:, None]]; fv[only0] = 1; fv[knee] = (X[Fp[knee]][:, :, 2] - CUFF.get(name, 9)) * 10; fv = np.where(np.abs(fv) < 1e-6, 1e-6, fv)
    oF, oP, oN, oK, oA = [], [], [], [], []; newX, newS, seen, xe = [], [[], [], []], {}, []
    for q in range(len(Fp)):
        g3 = fv[q] > 0; k0 = int(two[q]); k1 = int(oth[q])
        if g3.all() or not g3.any(): oF.append(Fp[q].tolist()); oP.append(PQ[q]); oN.append(NQ[q]); oK.append(k0 if g3[0] else k1); oA.append(pa[q]); continue
        i = int(np.argmax(g3)) if g3.sum() == 1 else int(np.argmin(g3)); j, m_ = (i + 1) % 3, (i + 2) % 3; W3 = Fp[q].tolist(); pt = []
        for h_ in (j, m_):
            t_ = fv[q][i] / (fv[q][i] - fv[q][h_]); ek = (min(W3[i], W3[h_]), max(W3[i], W3[h_]), k0, k1)
            if ek not in seen:
                seen[ek] = nx + len(newX); newX.append(X[W3[i]] * (1 - t_) + X[W3[h_]] * t_); xe.append((W3[i], W3[h_]))
                for z_ in range(3): newS[z_].append(shade[z_][W3[i]] * (1 - t_) + shade[z_][W3[h_]] * t_)
            pt.append((seen[ek], PQ[q][i] * (1 - t_) + PQ[q][h_] * t_, NQ[q][i] * (1 - t_) + NQ[q][h_] * t_))
        co = {0: (W3[i], PQ[q][i], NQ[q][i]), 1: (W3[j], PQ[q][j], NQ[q][j]), 2: (W3[m_], PQ[q][m_], NQ[q][m_])}; ki = k0 if g3[i] else k1; ko = k0 + k1 - ki
        for tri, kk in (((co[0], pt[0], pt[1]), ki), ((pt[0], co[1], co[2]), ko), ((pt[0], co[2], pt[1]), ko)): oF.append([v[0] for v in tri]); oP.append(np.array([v[1] for v in tri])); oN.append(np.array([v[2] for v in tri])); oK.append(kk); oA.append(pa[q])
    if newX: X = np.concatenate([X, np.array(newX)]); Nw = np.concatenate([Nw, np.array([Nw[a_] + Nw[b_] for a_, b_ in xe])]); shade = [np.concatenate([shade[z_], np.array(newS[z_])]) for z_ in range(3)]
    Fp = np.array(oF); kf = np.array(oK); PQ = np.array(oP).reshape(-1, 3); NQ = np.array(oN).reshape(-1, 3); WQ = Fp.reshape(-1); Fw = Fw + [Fp]
    kv = np.repeat(kf, 3); rc = col[ref]; CQ = np.stack([shade[k][WQ] / rc[k].clip(.02) for k in range(3)])[kv, np.arange(len(WQ))].clip(0, 1); TQ = uv[np.array(ref)][kv]
    json.dump([(uv[r] % 1).tolist() for r in ref], open(f'{OUT}/kind_{name}.json', 'w'))  # the spot of the picture used for skin, top and trousers: fills.py reads it
    # points that are the same in every way are kept once
    key = np.round(np.concatenate([PQ * 1e4, NQ * 60, TQ * 1e4, CQ * 255], 1)).astype(np.int64); _, f1, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.reshape(-1); I2 = np.delete(I2, qs, 0)
    P = np.concatenate([PP, PQ[f1]]); N = np.concatenate([NN, NQ[f1]]); T = np.concatenate(T2 + [TQ[f1]]); Wn = np.concatenate([WW, WQ[f1]]); C = np.concatenate([np.ones((nb0, 3)), CQ[f1]]); I = np.concatenate([I2, nb0 + inv.reshape(-1, 3)]); Fw = np.concatenate(Fw)
    used = np.unique(I); rm = np.full(len(P), -1); rm[used] = np.arange(len(used)); I = rm[I]; P, N, T, Wn, C = P[used], N[used], T[used], Wn[used], C[used]; print(name, 'cleaned', len(qs), 'colour classes', np.bincount(kf, minlength=3).tolist())
    # light runs over the closed openings without an edge: near them the surface directions are worked out afresh and evened out
    G_ = Wn[I]; tch = np.zeros(len(X), bool); tch[np.unique(np.concatenate([w for w in fillW]))] = True; tch[WQ] = True; eg = np.concatenate([G_[:, [0,1]], G_[:, [1,2]], G_[:, [2,0]]]); r_ = tch.copy()
    for _ in range(2): r2_ = r_.copy(); r2_[eg[r_[eg[:,0]], 1]] = True; r2_[eg[r_[eg[:,1]], 0]] = True; r_ = r2_
    isA = np.zeros(len(X), bool); isA[F2[arm].ravel()] = True
    for a_, b_, q in owner: isA[a_:b_] = q != 0
    r_ &= ~(isA & (X[:,2] > l['wr'][2])) # the hands stay as they were photographed
    fn = np.cross(P[I[:,1]] - P[I[:,0]], P[I[:,2]] - P[I[:,0]]); Ng = np.zeros_like(X); [np.add.at(Ng, G_[:, q], fn) for q in range(3)]; Ng /= np.linalg.norm(Ng, axis=1, keepdims=True).clip(1e-12); Nf = np.zeros_like(X); np.add.at(Nf, Wn, N); Nf /= np.linalg.norm(Nf, axis=1, keepdims=True).clip(1e-12); Nx = np.where(tch[:, None], Ng, Nf); i_, j_ = eg[:,0], eg[:,1]
    for _ in range(14 if name != 'amelia' else 5):
        s_ = np.stack([np.bincount(i_, Nx[j_, q], len(X)) + np.bincount(j_, Nx[i_, q], len(X)) for q in range(3)], 1); s_ /= (np.bincount(i_, minlength=len(X)) + np.bincount(j_, minlength=len(X))).clip(1)[:, None]; Nx = np.where(r_[:, None], Nx * .4 + .6 * s_, Nx); Nx /= np.linalg.norm(Nx, axis=1, keepdims=True).clip(1e-12)
    # thin spikes left where cloth was cut are drawn in
    far = tch & (X[:,2] < l['wr'][2] - .02) & (X[:,1] > l['wr'][1] + .05); Xs = X.copy(); dg = (np.bincount(i_, minlength=len(X)) + np.bincount(j_, minlength=len(X))).clip(1)[:, None]
    for _ in range(12):
        mn = np.stack([np.bincount(i_, Xs[j_, q], len(X)) + np.bincount(j_, Xs[i_, q], len(X)) for q in range(3)], 1) / dg; dv = np.linalg.norm(Xs - mn, axis=1); mv = far & (dv > .011) & (dv < .07); Xs[mv] = Xs[mv] * .4 + mn[mv] * .6
    P = P + (Xs - X)[Wn]; print(name, 'spikes drawn in', int((np.linalg.norm(Xs - X, axis=1) > .004).sum()), 'most', round(float(np.linalg.norm(Xs - X, axis=1).max()), 3)); X = Xs
    N = np.where(r_[Wn][:, None], Nx[Wn], N)
    print(name, 'openings closed:', info, 'points', len(P), 'triangles', len(I), flush=True)
    # which arm each welded point belongs to
    al = np.zeros(len(X), int); al[F2[arm].ravel()] = np.repeat(lab[arm], 3)
    e = np.concatenate([Fw[:, [0,1]], Fw[:, [1,2]], Fw[:, [2,0]]])
    for lo, hi, q in owner: al[lo:hi] = q
    for k_, (a_, b_) in enumerate(xe): al[nx + k_] = al[a_]
    vc = np.zeros((len(X), 3)); cnt = np.zeros(len(X)); q = np.nonzero(ok)[0]
    for k in range(3): np.add.at(vc, F2[q, k], col[q]); np.add.at(cnt, F2[q, k], 1)
    vc /= cnt.clip(1)[:, None]
    J, Wt = weights(name, X, Nw, e, al, vc); return P, N, T, I, Wn, J, Wt, C
BONES = ['pelvis', 'spine', 'chest', 'head', 'hair', 'uarmL', 'farmL', 'handL', 'uarmR', 'farmR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR']
PAR = [-1, 0, 1, 2, 3, 2, 5, 6, 2, 8, 9, 0, 11, 12, 0, 14, 15]
HAIR = {'sofia': (0, .60, -.21), 'matilde': (0, .78, -.27)}
def joints(name):
    l = L[name]; R = lambda p: (-p[0], p[1], p[2]); pe = np.array(l['pe']); ch = np.array(l['ch']); sp = pe * .55 + ch * .45; c2 = ch * .75 + np.array(l['nk']) * .25
    return np.array([pe, sp, c2, l['hd'], HAIR.get(name, (0, l['hd'][1] + .12, l['hd'][2])), l['sh'], l['el'], l['wr'], R(l['sh']), R(l['el']), R(l['wr']), l['hip'], l['kn'], l['an'], R(l['hip']), R(l['kn']), R(l['an'])], 'f8')
def weights(name, X, Nw, e, al, vc):
    l = L[name]; J = joints(name); nb = len(BONES); n = len(X); seed = np.full(n, -1); r0, r1, r2 = l['ra']; hd = np.array(l['hd']); Q = {b: i for i, b in enumerate(BONES)}
    body = al == 0; y, z, x = X[:,1], X[:,2], X[:,0]; hy = y - hd[1] + .5 * (z - hd[2])
    seed[body & (y < l['pe'][1] + .06) & (z < l['hip'][2] + .05)] = Q['pelvis']; sy = J[1][1]; seed[body & (np.abs(y - sy - .03) < .035) & (z < l['hip'][2] + .16)] = Q['spine']
    seed[body & (y > J[2][1] - .02) & (hy < -.07) & ((np.abs(x) < l['sh'][0] - r0 * 1.15) | (y < l['sh'][1] - r0 * 2.1))] = Q['chest']; seed[body & (hy > .03)] = Q['head']
    dark = (vc.mean(1) < .42) & body & (vc[:,0] - vc[:,2] < .30)
    if name == 'sofia': h = dark & (y < .72) & (y > .36) & ((np.abs(x) > .095) | (z < -.2)); seed[h] = -1; seed[h & (y > .70)] = Q['head']; seed[h & (y < .56)] = Q['hair']
    if name == 'matilde': h = dark & (z < -.255) & (y > .4) & (y < .86); seed[h] = Q['hair']; seed[dark & (z < -.235) & (z > -.262) & (y > .66)] = -1
    for s, S in ((1, 'L'), (-1, 'R')):
        m = np.array([s, 1, 1]); sh, el, wr, tip, hip, kn, an, toe = [np.array(l[k]) * m for k in ('sh', 'el', 'wr', 'tip', 'hip', 'kn', 'an', 'toe')]; me = al == s
        d0, t0 = seg(X, sh, el); d1, t1 = seg(X, el, wr); d2, t2 = seg(X, wr, tip); wh = np.stack([d0 / r0, d1 / r1, d2 / (r2 * 1.3)], 1).argmin(1)
        seed[me] = -1; seed[me & (wh == 0) & (t0 > .3) & (t0 < .84)] = Q['uarm' + S]; seed[me & (wh == 1) & (t1 > .17) & (t1 < .86)] = Q['farm' + S]; seed[me & (wh == 2) & (t2 > .14)] = Q['hand' + S]
        lx = x * s; g0, u0 = seg(X, hip, kn); g1, u1 = seg(X, kn, an); g2, u2 = seg(X, an, toe); sk = name in ('amelia', 'sofia'); half = lx > (.05 if name == 'amelia' else .035 if name == 'sofia' else .0); lw = np.stack([g0, g1, g2], 1).argmin(1); bl = body & half & (y < l['kn'][1] + .22) & (z > l['hip'][2])
        seed[bl & (lw == 0) & (u0 > (.42 if sk else .38)) & (u0 < .84)] = Q['thigh' + S]; seed[bl & (lw >= 1) & (u1 > .2) & (y > an[1] + .05)] = Q['shin' + S]; seed[bl & (lw >= 1) & (y < an[1] - .02)] = Q['foot' + S]
    # everything between spreads smoothly over the surface
    e = np.unique(np.sort(e[e[:,0] != e[:,1]], 1), axis=0); i, j = e[:,0], e[:,1]; g = 1 / np.linalg.norm(X[i] - X[j], axis=1).clip(1e-4); D = np.bincount(i, g, n) + np.bincount(j, g, n) + 1e-9; fr = seed < 0; Wt = np.zeros((n, nb))
    for b in range(nb):
        x_ = (seed == b).astype('f8')
        if not x_.any(): continue
        Lx = lambda v: (lambda d: np.bincount(i, d, n) - np.bincount(j, d, n))(g * (v[i] - v[j])); r = np.where(fr, -Lx(x_), 0); q = r / D; p = q.copy(); rz = r @ q
        for it in range(900):
            if rz < 1e-14: break
            Ap = np.where(fr, Lx(p), 0); al_ = rz / max(p @ Ap, 1e-300); x_ += al_ * p; r -= al_ * Ap; q = r / D; rn = r @ q; p = q + (rn / rz) * p; rz = rn
        Wt[:, b] = np.clip(x_, 0, 1)
    # a crisper change close to the joint than a plain spread would give
    Wt = Wt ** 1.35; Wt /= Wt.sum(1, keepdims=True).clip(1e-9); print(name, 'points per bone', {BONES[b]: int((Wt[:, b] > .5).sum()) for b in range(nb)}, 'loose', int((Wt.sum(1) < .5).sum()), flush=True); return J, Wt
def write(name, P, N, T, I, Wn, J, Wt, C, pic, mime, out):
    w = Wt[Wn]; o = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, o, 1); ww /= ww.sum(1, keepdims=True).clip(1e-9); q = np.round(ww * 255); q[:, 0] += 255 - q.sum(1); assert (q[:, 0] >= 0).all()
    nb = len(BONES); ibm = np.zeros((nb, 16), '<f4'); ibm[:, [0, 5, 10, 15]] = 1; ibm[:, 12:15] = -J
    buf = bytearray(); views, acc = [], []
    def add(d, ct, ty, n, **k):
        while len(buf) % 4: buf.append(0)
        views.append({'buffer': 0, 'byteOffset': len(buf), 'byteLength': len(d)}); buf.extend(d); acc.append({'bufferView': len(views) - 1, 'componentType': ct, 'count': n, 'type': ty, **k}); return len(acc) - 1
    n = len(P); ap = add(P.astype('<f4').tobytes(), 5126, 'VEC3', n, min=P.min(0).tolist(), max=P.max(0).tolist()); an = add((N / np.linalg.norm(N, axis=1, keepdims=True).clip(1e-9)).astype('<f4').tobytes(), 5126, 'VEC3', n); at = add(T.astype('<f4').tobytes(), 5126, 'VEC2', n); aj = add(o.astype('u1').tobytes(), 5121, 'VEC4', n); aw = add((q / 255).astype('<f4').tobytes(), 5126, 'VEC4', n); ac = add(np.round(C * 255).astype('u1').tobytes(), 5121, 'VEC3', n, normalized=True); ai = add(I.astype('<u4').tobytes(), 5125, 'SCALAR', I.size); ab = add(ibm.tobytes(), 5126, 'MAT4', nb)
    while len(buf) % 4: buf.append(0)
    views.append({'buffer': 0, 'byteOffset': len(buf), 'byteLength': len(pic)}); buf.extend(pic)
    while len(buf) % 4: buf.append(0)
    nodes = [{'name': BONES[b], 'translation': (J[b] - (J[PAR[b]] if PAR[b] >= 0 else 0)).tolist(), **({'children': [k for k in range(nb) if PAR[k] == b]} if b in PAR else {})} for b in range(nb)] + [{'name': 'body', 'mesh': 0, 'skin': 0}]
    G = {'asset': {'version': '2.0'}, 'scene': 0, 'scenes': [{'nodes': [0, nb]}], 'nodes': nodes, 'skins': [{'joints': list(range(nb)), 'inverseBindMatrices': ab, 'skeleton': 0}], 'meshes': [{'primitives': [{'attributes': {'POSITION': ap, 'NORMAL': an, 'TEXCOORD_0': at, 'JOINTS_0': aj, 'WEIGHTS_0': aw, 'COLOR_0': ac}, 'indices': ai, 'material': 0}]}], 'materials': [{'pbrMetallicRoughness': {'baseColorTexture': {'index': 0}, 'metallicFactor': 0}}], 'textures': [{'source': 0, 'sampler': 0}], 'samplers': [{}], 'images': [{'bufferView': len(views) - 1, 'mimeType': mime}], 'accessors': acc, 'bufferViews': views, 'buffers': [{'byteLength': len(buf)}]}
    j = json.dumps(G, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); g = struct.pack('<4sII', b'glTF', 2, 28 + len(j) + len(buf)) + struct.pack('<II', len(j), 0x4E4F534A) + j + struct.pack('<II', len(buf), 0x004E4942) + bytes(buf)
    open(f'{out}/r_{name}.glb', 'wb').write(g); open(f'{out}/r_{name}.js', 'w').write('window.GLBS=window.GLBS||{};window.GLBS.r_' + name + '="' + base64.b64encode(g).decode() + '";')
if __name__ == '__main__':
    for nm in (sys.argv[3:] or list(L)):
        P, N, T, I, pic, mime, _ = load(nm); r = build(nm, P, N, T, I, pic); write(nm, *r, pic, mime, OUT)
        json.dump({nm: dict(p=base64.b64encode(P.astype('<f4').tobytes()).decode(), i=base64.b64encode(I.astype('<u4').tobytes()).decode(), l=base64.b64encode((LAB[nm] + 1).astype('u1').tobytes()).decode())}, open(f'{OUT}/lab_{nm}.json', 'w'))  # for looking at the cut
