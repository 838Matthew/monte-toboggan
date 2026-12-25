# face.py CARREIRO.js PHOTO1 PHOTO2 OUT.js [test picture] : gives the carreiro a real face. His scan had about 55 pixels for the whole face; here the photograph is laid over the front of the head
# (moved so that eyes, nose, mouth and chin sit on his own), its edge melts into the old picture, and it gets a place of its own under the old sheet (1024 x 1280).
# The second photograph lies 256 to the right of the first: the game moves the second man's picture places over by a quarter (FACE2).
import sys, re, io, json, base64, struct
from load import *; from ras import *
SRC, PHO, PH2, OUT = sys.argv[1:5]; s, m, b, J, bo, rd = load(SRC); pr = J['meshes'][0]['primitives'][0]; A = pr['attributes']; P = rd(A['POSITION']).astype('f8'); U = rd(A['TEXCOORD_0']).astype('f8'); N = rd(A['NORMAL']).astype('f8'); JN = rd(A['JOINTS_0']); WT = rd(A['WEIGHTS_0']); I = rd(pr['indices']).reshape(-1, 3).astype('i8')
v0 = J['bufferViews'][J['images'][0]['bufferView']]; tex = np.asarray(Image.open(io.BytesIO(b[bo + v0.get('byteOffset', 0):][:v0['byteLength']])).convert('RGB')).astype('f4')
q = 1.05; R = 700; hd = np.nonzero(P[I][:, :, 1].min(1) > .29)[0]; old, zb, tid = raster(P, U, N, I[hd], tex, 0, -.1, .1, .30, .50, R, 1)
M_ = np.array([[245,281],[365,279],[303,350],[305,378],[262,430],[348,430],[305,432],[308,512],[160,350],[485,345],[203,480],[440,475],[172,265],[462,262],[305,176],[215,215],[400,213],[245,258],[365,256]], 'f8') * q  # on him
F1 = np.array([[277,314],[401,314],[340,372],[341,398],[280,440],[409,440],[342,446],[347,536],[190,350],[497,350],[227,482],[462,480],[195,258],[482,255],[342,203],[240,222],[445,220],[272,290],[405,290]], 'f8') * q  # in the photograph of the man with the moustache
F2 = np.array([[257,250],[360,252],[308,305],[308,322],[262,362],[352,362],[308,358],[308,438],[183,300],[437,300],[212,395],[408,395],[190,215],[425,215],[308,163],[225,180],[395,180],[252,230],[362,230]], 'f8') * q  # and of his friend
def tps(src, dst, pts, lam=60.): # a soft bend that takes src onto dst
    K = lambda a, c: (lambda r2: np.where(r2 > 0, r2 * np.log(r2 + 1e-12), 0))(((a[:, None] - c[None]) ** 2).sum(2)); n = len(src); L = np.zeros((n + 3, n + 3)); L[:n, :n] = K(src, src) + lam * np.eye(n); L[:n, n:] = np.c_[np.ones(n), src]; L[n:, :n] = L[:n, n:].T
    w = np.linalg.solve(L, np.r_[dst, np.zeros((3, 2))]); return K(pts, src) @ w[:n] + np.c_[np.ones(len(pts)), pts] @ w[n:]
gx, gy = np.meshgrid(np.arange(R) + .5, np.arange(R) + .5)
poly = (np.array([[172,250],[200,212],[250,190],[305,184],[360,190],[410,212],[465,248],[470,300],[466,352],[455,400],[440,462],[405,500],[310,520],[220,502],[196,465],[180,402],[168,355],[166,300]]) * q).astype('i4')
mk = np.zeros((R, R), 'f4'); cv2.fillPoly(mk, [poly], 1.); mk = np.clip((cv2.GaussianBlur(mk, (0, 0), 9) - .5) * 2, 0, 1); mk = mk * mk * (3 - 2 * mk)
def fit(pic, box, F_, back): # the photograph moved onto his face, its colours led over into his own skin at the edge; the corners of the mouth go up a little, they are good-humoured men
    ph = np.asarray(Image.open(pic).convert('RGB').crop(box).resize((R, R), 3)).astype('f4'); w0 = 1 - cv2.dilate(back(ph).astype('u1'), np.ones((9, 9), 'u1')).astype('f4'); fillc = ph * w0[..., None]
    for sg in (6, 14, 30, 60): wb = cv2.GaussianBlur(w0, (0, 0), sg); bl = cv2.GaussianBlur(ph * w0[..., None], (0, 0), sg) / np.maximum(wb, 1e-6)[..., None]; hit = (w0 < .5) & (fillc.sum(2) == 0) & (wb > .02); fillc[hit] = bl[hit]  # what is behind him never reaches the skin
    Ms = M_.copy(); Ms[4] += [-7, -9]; Ms[5] += [7, -9]; Ms[6] += [0, 2]; mp = tps(Ms / R, F_ / R, np.c_[gx.ravel(), gy.ravel()] / R, 1e-4).reshape(R, R, 2) * R; new = cv2.remap(fillc, mp[..., 0].astype('f4'), mp[..., 1].astype('f4'), cv2.INTER_CUBIC)
    ring = (mk > .02) & (mk < .6) & (gy > 330) & (tid >= 0); full = mk > .9; go = np.median(old[ring], 0) / np.median(new[ring], 0); print('old edge', np.median(old[ring], 0), 'photo edge', np.median(new[ring], 0), 'gain', go)
    lo = lambda a, w: cv2.GaussianBlur(a * w[..., None], (0, 0), 26) / np.maximum(cv2.GaussianBlur(w, (0, 0), 26), 1e-3)[..., None]; w_ = (tid >= 0).astype('f4'); g_ = np.clip(lo(old, w_) / np.maximum(lo(new, w_), 1), .6, 1.5); edge = np.clip(1 - (cv2.GaussianBlur(mk, (0, 0), 16) - .45) / .45, 0, 1)[..., None]  # at the edge the colour of his own skin, in the middle the photograph's
    mid = np.full(3, (go.mean() * .5 + .5)); new2 = new * (mid * (1 - edge) + g_ * edge); return old * (1 - mk[..., None]) + new2 * mk[..., None]
outs = [fit(PHO, (820, 120, 1220, 520), F1, lambda p: np.minimum(p[..., 0], p[..., 2]) - p[..., 1] > 34), fit(PH2, (440, 90, 840, 490), F2, lambda p: (p.min(2) > 185) & (p.max(2) - p.min(2) < 22))]
# which faces of the mesh use it
X0, Y0, S = 140 * q, 168 * q, 366 * q; px = np.c_[(.1 - P[:, 2]) / .2 * R, (.50 - P[:, 1]) / .2 * R]; vis = np.unique(tid[(mk > .004) & (tid >= 0)]); FN = np.cross(P[I[hd, 1]] - P[I[hd, 0]], P[I[hd, 2]] - P[I[hd, 0]]); FN /= np.linalg.norm(FN, axis=1, keepdims=True) + 1e-12
if (FN * N[I[hd, 0]]).sum(1).mean() < 0: FN = -FN
inn = ((px[I[hd]] > [X0, Y0]) & (px[I[hd]] < [X0 + S, Y0 + S])).all((1, 2)); sel = np.zeros(len(hd), bool); sel[vis] = True; dep = zb[np.clip(px[:, 1].astype(int), 0, R - 1), np.clip(px[:, 0].astype(int), 0, R - 1)]; seen = (P[:, 0] > dep - .006)[I[hd]].all(1); sel |= seen & (mk[np.clip(px[I[hd], 1].mean(1).astype(int), 0, R - 1), np.clip(px[I[hd], 0].mean(1).astype(int), 0, R - 1)] > .3); sel &= inn & (FN[:, 0] > .10) & seen; print('faces', sel.sum())
TS = 256; WM = np.array([[TS / S, 0, -X0 * TS / S], [0, TS / S, -Y0 * TS / S]]); hole = cv2.warpAffine((tid < 0).astype('u1'), WM, (TS, TS)); pcs = [cv2.inpaint(np.clip(cv2.warpAffine(o_, WM, (TS, TS), flags=cv2.INTER_AREA), 0, 255).astype('u1'), hole, 4, cv2.INPAINT_TELEA) for o_ in outs]
sheet = np.zeros((1280, 1024, 3), 'u1'); sheet[:1024] = tex.astype('u1'); sheet[1024:] = np.median(tex, (0, 1)).astype('u1'); sheet[1024:, :TS] = pcs[0]; sheet[1024:, TS:2*TS] = pcs[1]
U2 = U * [1, .8]; I2 = I.copy(); f = hd[sel]; vs = np.unique(I[f]); nid = np.full(len(P), -1); nid[vs] = len(P) + np.arange(len(vs)); I2[f] = nid[I[f]]; Uf = np.c_[(px[vs, 0] - X0) / S * TS / 1024, (1024 + (px[vs, 1] - Y0) / S * TS) / 1280]
P2, N2, UU, J2, W2 = np.r_[P, P[vs]], np.r_[N, N[vs]], np.r_[U2, Uf], np.r_[JN, JN[vs]], np.r_[WT, WT[vs]]
# back into a file like the one it came from
blob = bytearray(b[bo:]); A.pop('TANGENT', None)
def add(a, kind, ct, i=None):
    while len(blob) % 4: blob.append(0)
    J['bufferViews'].append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': a.nbytes}); blob.extend(a.tobytes()); d = {'bufferView': len(J['bufferViews']) - 1, 'componentType': ct, 'count': len(a), 'type': kind}
    if kind == 'VEC3': d['min'], d['max'] = a.min(0).tolist(), a.max(0).tolist()
    J['accessors'][i] = d
add(P2.astype('<f4'), 'VEC3', 5126, A['POSITION']); add(N2.astype('<f4'), 'VEC3', 5126, A['NORMAL']); add(UU.astype('<f4'), 'VEC2', 5126, A['TEXCOORD_0']); add(J2, 'VEC4', J['accessors'][A['JOINTS_0']]['componentType'], A['JOINTS_0']); add(W2.astype('<f4'), 'VEC4', 5126, A['WEIGHTS_0']); add(I2.reshape(-1).astype('<u2' if len(P2) < 65536 else '<u4'), 'SCALAR', 5123 if len(P2) < 65536 else 5125, pr['indices'])
im = io.BytesIO(); Image.fromarray(sheet).save(im, 'PNG'); 
while len(blob) % 4: blob.append(0)
J['bufferViews'].append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': len(im.getvalue())}); blob.extend(im.getvalue()); J['images'][0] = {'bufferView': len(J['bufferViews']) - 1, 'mimeType': 'image/png'}; J['buffers'][0]['byteLength'] = len(blob)
while len(blob) % 4: blob.append(0)
js = json.dumps(J).encode(); js += b' ' * (-len(js) % 4); g = struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(blob)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(blob), 0x004E4942) + bytes(blob)
open(OUT, 'w', encoding='latin1').write(s[:m.start(1)] + base64.b64encode(g).decode() + s[m.end(1):]); Image.fromarray(sheet).save('/tmp/cface/sheet.png')
if len(sys.argv) > 5:
    t2 = sheet.astype('f4'); L_ = []; U3 = UU.copy(); U3[U3[:, 1] > .8, 0] += .25
    for th, u_ in ((0, UU), (.6, UU), (0, U3), (-.6, U3)): c, s_ = np.cos(th), np.sin(th); Pr = P2.copy(); Pr[:, 0], Pr[:, 2] = P2[:, 0] * c + P2[:, 2] * s_, -P2[:, 0] * s_ + P2[:, 2] * c; L_.append(raster(Pr, u_, N2, I2[hd], t2, 0, -.1, .1, .30, .50, R, 1)[0])
    Image.fromarray(np.hstack(L_).clip(0, 255).astype('u1')).save(sys.argv[5], quality=93)
