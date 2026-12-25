# hen.py PICTURE OUT_DIR: a solid hen from one photograph taken from the side. Her outline is swelled up into a body (round in the belly, thin in the tail), the open wing is cut out of the third
# pose and laid flat, legs are made in hens.js. Writes hen.webp (one sheet: body above, wing below) and hen.bin (places, directions, picture places, how far each point follows the neck).
import sys, json, struct
import numpy as np, cv2
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]; im = np.asarray(Image.open(SRC).convert('RGB')).astype('f4') / 255; k = 2576 / 1500
def cut(x0, y0, x1, y1): return im[int(y0*k):int(y1*k), int(x0*k):int(x1*k)].copy()
def key(a): # green out, no green edge
    sp = a[..., 1] - np.maximum(a[..., 0], a[..., 2]); al = np.clip(1 - (sp - .10) / .22, 0, 1); a[..., 1] = np.minimum(a[..., 1], (a[..., 0] + a[..., 2]) / 2 * 1.12); return a, al
def bleed(a, al): # colours run on outside the edge, so the small sizes of the picture have no rim
    m = cv2.erode((al > .9).astype('u1'), np.ones((5, 5), 'u1')).astype('f4'); c = a * m[..., None]; w = m.copy(); out = a.copy(); have = m > 0
    for s in (3, 7, 15, 31, 61, 121):
        cb = cv2.blur(c, (s, s)); wb = cv2.blur(w, (s, s)); f = (~have) & (wb > 1e-4); out[f] = (cb / np.maximum(wb, 1e-6)[..., None])[f]; have |= f
    return out
A, aA = key(cut(40, 325, 385, 655)); H, W = aA.shape; Y, X = np.mgrid[0:H, 0:W]
aA[(Y > 398) & (X < 296)] = 0; aA[(Y > 430) & (X >= 296)] = 0; aA[(Y > 398 + (X - 270) * .55) & (X < 330)] = 0
n, lab, st, _ = cv2.connectedComponentsWithStats((aA > .4).astype('u1')); big = 1 + st[1:, 4].argmax(); aA[lab != big] = 0
B, aB = key(cut(755, 205, 1105, 625)); poly = np.array([[222,322],[236,270],[262,205],[286,160],[300,128],[330,90],[385,22],[440,10],[505,50],[532,130],[505,215],[478,285],[462,345],[405,378],[352,362],[315,338],[270,330]], np.int32)
pm = np.zeros(aB.shape, 'u1'); cv2.fillPoly(pm, [poly], 1, cv2.LINE_AA); aB *= pm
# the wing turned so that its bones run to the right and its flight feathers hang down
R0 = np.array([226., 318.]); d = np.array([.50, -.866]); q = np.array([.866, .50]); SP, CH0, CH1 = 394., -34., 236.; WS = .52; ww, wh = int(SP * WS), int((CH1 - CH0) * WS)
M = np.array([[d[0] / WS, q[0] / WS, R0[0] + q[0] * CH0], [d[1] / WS, q[1] / WS, R0[1] + q[1] * CH0]]); f = cv2.WARP_INVERSE_MAP | cv2.INTER_AREA
wg = cv2.warpAffine(bleed(B, aB), M, (ww, wh), flags=cv2.WARP_INVERSE_MAP | cv2.INTER_CUBIC); wa = cv2.warpAffine(aB, M, (ww, wh), flags=cv2.WARP_INVERSE_MAP | cv2.INTER_LINEAR)
BS = 500 / W; bw, bh = 500, int(432 * BS); S = np.zeros((512, 512, 4), 'f4'); body = cv2.resize(bleed(A, aA)[:432], (bw, bh), interpolation=cv2.INTER_AREA); S[4:4+bh, 6:6+bw, :3] = body; S[4:4+bh, 6:6+bw, 3] = 1
WY = 4 + bh + 4; print('body', bw, bh, 'wing', ww, wh, 'from', WY); assert WY + wh <= 512; S[WY:WY+wh, 4:4+ww, :3] = np.clip(wg, 0, 1); S[WY:WY+wh, 4:4+ww, 3] = np.clip(wa, 0, 1)
# plain patches for legs and thighs
leg = A[455:475, 215:232].reshape(-1, 3); leg = np.median(leg, 0); S[WY:WY+40, 300:340] = [*(leg * 1.02), 1]; th = A[400:440, 225:285]; S[WY:WY+60, 350:440, :3] = cv2.resize(th, (90, 60)); S[WY:WY+60, 350:440, 3] = 1
Image.fromarray((np.clip(S, 0, 1) * 255).astype('u1'), 'RGBA').save(OUT + '/hen.webp', quality=90, method=6, exact=True)
# the swelling: a skin stretched over the outline and blown up
g = 4; m = cv2.resize(aA, (W // g, H // g), interpolation=cv2.INTER_AREA) > .5; m = np.pad(m, 1); u = np.zeros(m.shape, 'f8')
for _ in range(6000): u[1:-1, 1:-1] = np.where(m[1:-1, 1:-1], (u[:-2, 1:-1] + u[2:, 1:-1] + u[1:-1, :-2] + u[1:-1, 2:] + 1) / 4, 0)
z = np.sqrt(2 * u) * g; xs = (np.arange(m.shape[1]) - .5) * g; sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); ys = (np.arange(m.shape[0]) - .5) * g
fat = .98 * (1 - sm(380, 520, xs))[None] + .30 * sm(380, 520, xs)[None]; z = z * fat; z = 105 * np.tanh(z / 105) if z.max() > 0 else z; z = cv2.GaussianBlur(z.astype('f4'), (0, 0), 1.6) * (0.25 + .75 * cv2.GaussianBlur(m.astype('f4'), (0, 0), 1.2)); comb = cv2.GaussianBlur((((A[..., 0] - A[..., 1]) > .34) & (np.abs(A[..., 1] - A[..., 2]) < .13) & (Y < 95)).astype('f4'), (0, 0), 5); comb = cv2.resize(np.clip(comb * 1.6, 0, 1), (W // g, H // g), interpolation=cv2.INTER_AREA); z = z * (1 - .72 * np.pad(comb, 1)); print('half width', round(float(z.max()), 1), 'px')
mm = .42 / 530; P, N, U, Wn, I = [], [], [], [], []
samp = lambda a, x, y: float(cv2.remap(a.astype('f4'), np.array([[x / g + .5]], 'f4'), np.array([[y / g + .5]], 'f4'), cv2.INTER_LINEAR)[0, 0])
# both halves share one row of points exactly on the outline, so there is no seam down the back: small squares at the head and comb, larger ones over the body, cut along the outline
F = cv2.GaussianBlur(np.pad(aA[:432], 8), (0, 0), 1.6); edge = cv2.GaussianBlur(np.pad(aA[:432], 8), (0, 0), 7); at = lambda a, x, y: float(cv2.remap(a, np.array([[x + 8]], 'f4'), np.array([[y + 8]], 'f4'), cv2.INTER_LINEAR)[0, 0])
gx = [-6. + 7 * i for i in range(27)]; gx += [gx[-1] + 14 * i for i in range(1, 34) if gx[-1] + 14 * i < W + 14]; gy = [-6. + 7 * i for i in range(22)]; gy += [gy[-1] + 14 * i for i in range(1, 30) if gy[-1] + 14 * i < 432 + 8]
ins = [[at(F, x, y) > .5 for x in gx] for y in gy]; rim = {}; idx = {}
def put(x, y, h, nn): nn = nn / (np.linalg.norm(nn) + 1e-9); P.append([h * mm, (530 - y) * mm, (300 - x) * mm]); N.append(nn.tolist()); U.append([(6 + x * BS) / 512, (4 + y * BS) / 512]); Wn.append(float(1 - sm(110, 235, x + max(0, y - 230) * .9))); return len(P) - 1
def corner(i, j, sd):
    if (i, j, sd) not in idx:
        x, y = gx[i], gy[j]; h = max(1.5, samp(z, x, y)); dx = (samp(z, x + 6, y) - samp(z, x - 6, y)) / 12; dy = (samp(z, x, y + 6) - samp(z, x, y - 6)) / 12; idx[i, j, sd] = put(x, y, sd * h, np.array([sd * 1., dy, dx]))
    return idx[i, j, sd]
def cross(a, b): # the place on the side from a to b where the outline passes
    key_ = (min(a, b), max(a, b))
    if key_ not in rim:
        p, r = np.array([gx[a[0]], gy[a[1]]]), np.array([gx[b[0]], gy[b[1]]])
        if not ins[a[1]][a[0]]: p, r = r, p
        for _ in range(9): c = (p + r) / 2; p, r = (c, r) if at(F, *c) > .5 else (p, c)
        x, y = (p + r) / 2; rim[key_] = put(x, y, 0, np.array([0., at(edge, x, y + 3) - at(edge, x, y - 3), at(edge, x + 3, y) - at(edge, x - 3, y)]))
    return rim[key_]
for j in range(len(gy) - 1):
    for i in range(len(gx) - 1):
        c4 = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]; k4 = [ins[b][a] for a, b in c4]
        if not any(k4): continue
        for sd in (1, -1):
            poly_ = []
            for q in range(4):
                if k4[q]: poly_.append(corner(*c4[q], sd))
                if k4[q] != k4[(q + 1) % 4]: poly_.append(cross(c4[q], c4[(q + 1) % 4]))
            for q in range(1, len(poly_) - 1): I += [poly_[0], poly_[q], poly_[q + 1]] if sd < 0 else [poly_[0], poly_[q + 1], poly_[q]]
us = np.unique(I); rm = np.full(len(P), -1); rm[us] = np.arange(len(us)); I = rm[I]; P, N, U, Wn = [np.array(v)[us] for v in (P, N, U, Wn)]
head = json.dumps({'n': len(P), 'i': len(I), 'wing': [4 / 512, WY / 512, (4 + ww) / 512, (WY + wh) / 512, SP * mm, CH0 * mm, CH1 * mm], 'leg': [320 / 512, (WY + 20) / 512], 'thigh': [350 / 512, WY / 512, 440 / 512, (WY + 60) / 512]}).encode(); head += b' ' * (-(len(head) + 4) % 4)
open(OUT + '/hen.bin', 'wb').write(struct.pack('<I', len(head)) + head + np.round(P * 20000).astype('<i2').tobytes() + b'\0' * (-(len(P) * 6) % 4) + (np.round(U * 65535).astype('<u2')).tobytes() + np.round(np.c_[N, Wn] * 127).astype('i1').tobytes() + I.astype('<u2').tobytes()); print('points', len(P), 'triangles', len(I) // 3)
