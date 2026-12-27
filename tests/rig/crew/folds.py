# folds.py IN.png OUT.png [charts.jpg] : folds, seams and pockets for the two men's linen, which had been cleaned to one flat white.
# Shirt, sleeves and trouser legs are unrolled like a sewing pattern (cm around, cm up; 0 = middle of the back). Folds are drawn there as heights,
# lit from above and a little from the left, and the light and shade goes back into the picture. Nothing is worked out on the phone.
import sys; a_ = sys.argv[1:]
from scipy import ndimage as ndi
s = open('/tmp/crew/arm.py').read(); i = s.index("ang=np.radians"); s = s[:i]; exec(s[:s.rindex('\n')])
P = np.load('/tmp/crew/p3.npy').astype(float); CM = 174.; PX = 10                          # 1 unit = 174 cm; 10 dots a centimetre
im = cv2.imread(a_[0]); H_, W_ = im.shape[:2]; uv = D['TEXCOORD_0']*[W_, H_]; rng = np.random.default_rng(7)
arms = {k: full[:, q].sum(1) for k, q in (('L', range(7, 13)), ('R', range(14, 20)))}; legw = full[:, [0]+list(range(20, 40))].sum(1)
# every dot of the picture finds its place on the man
pos = np.full((H_, W_, 3), np.nan, np.float32); wA = {k: np.zeros((H_, W_), np.float32) for k in 'LR'}; wL = np.zeros((H_, W_), np.float32)
for e in (2.2, .02):
    for t in I:
        x, y = uv[t, 0]-.5, uv[t, 1]-.5; x0, x1 = int(max(0, x.min()-2)), int(min(W_-1, x.max()+3)); y0, y1 = int(max(0, y.min()-2)), int(min(1023, y.max()+3)); q = (y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
        if abs(q) < 1e-6 or x1 < x0 or y1 < y0: continue
        gx, gy = np.meshgrid(np.arange(x0, x1+1), np.arange(y0, y1+1)); a = ((y[1]-y[2])*(gx-x[2])+(x[2]-x[1])*(gy-y[2]))/q; b = ((y[2]-y[0])*(gx-x[2])+(x[0]-x[2])*(gy-y[2]))/q; c = 1-a-b
        m = e/max(1., np.sqrt(abs(q))) if e > 1 else e; M = (a >= -m) & (b >= -m) & (c >= -m)
        if e > 1: M &= np.isnan(pos[y0:y1+1, x0:x1+1, 0])
        if not M.any(): continue
        S = (slice(y0, y1+1), slice(x0, x1+1)); pos[S][M] = (a[..., None]*P[t[0]]+b[..., None]*P[t[1]]+c[..., None]*P[t[2]])[M]
        for d, w in ((wA['L'], arms['L']), (wA['R'], arms['R']), (wL, legw)): d[S][M] = (a*w[t[0]]+b*w[t[1]]+c*w[t[2]])[M]
f3 = im.astype(np.float32); lum = f3.mean(2); cloth = (~np.isnan(pos[..., 0])) & (lum > 150) & (f3.max(2)-f3.min(2) < 34); X, Y, Z = [np.nan_to_num(pos[..., k]) for k in range(3)]
front = np.sign(P[P[:, 1] < -.47][:, 0].mean()-P[(P[:, 1] > -.42) & (P[:, 1] < -.36)][:, 0].mean()); print('front is x', front); X = X*front; PXf = P[:, 0]*front

class Chart:
    def __init__(s, around, lo, hi): s.r = around; s.lo = lo; s.w = int(around*PX); s.h = int((hi-lo)*PX); s.H = np.zeros((s.h, s.w), np.float32); s.line = np.zeros_like(s.H)
    def fold(s, pts, w, d, side=1, ends=(.25, .25)):                       # a soft roll of cloth with a sharp valley under it; w wide and d deep in cm, thinning out at both ends
        p = np.array(pts, float); k = np.linspace(0, 1, len(p)); t = np.linspace(0, 1, 46); q = np.stack([np.interp(t, k, p[:, 0]), np.interp(t, k, p[:, 1])], 1)
        for _ in range(90): q[1:-1] = (q[:-2]+2*q[1:-1]+q[2:])/4
        tp = np.clip(np.minimum(t/max(ends[0], .03), (1-t)/max(ends[1], .3)), 0, 1); tp = tp*tp*(3-2*tp)*(1+.35*np.sin(t*rng.uniform(5, 9)+rng.uniform(0, 6))); g = np.gradient(q, axis=0); g /= np.linalg.norm(g, axis=1, keepdims=True)+1e-9; pad = 5*w
        ux = np.arange(int((q[:, 0].min()-pad)*PX), int((q[:, 0].max()+pad)*PX)); vy = np.arange(max(0, int((q[:, 1].min()-pad-s.lo)*PX)), min(s.h, int((q[:, 1].max()+pad-s.lo)*PX)))
        if not len(ux) or not len(vy): return
        gx, gy = np.meshgrid(ux/PX, vy/PX+s.lo); dx = gx[..., None]-q[:, 0]; dy = gy[..., None]-q[:, 1]; dd = dx*dx+dy*dy; j = dd.argmin(-1); r = np.sqrt(np.take_along_axis(dd, j[..., None], -1)[..., 0]); sg = np.sign(np.take_along_axis(dx, j[..., None], -1)[..., 0]*g[j, 1]-np.take_along_axis(dy, j[..., None], -1)[..., 0]*g[j, 0])*side*r/w
        h = d*(1.18*tp[j])*np.exp(-np.clip(np.abs(np.take_along_axis(dx, j[..., None], -1)[..., 0]*g[j, 0]+np.take_along_axis(dy, j[..., None], -1)[..., 0]*g[j, 1])/w-.2, 0, 9)**2)*(-np.exp(-(r/(w*.62))**2)+.85*np.exp(-((sg-1.55)/1.05)**2)+.22*np.exp(-((sg+1.9)/1.2)**2)); s.H[np.ix_(vy, ux % s.w)] += h
    def seam(s, pts, a=.5, w=.22, close=False):                             # a stitched line: dark, with a puckered light edge
        p = np.array(pts, float); L = np.zeros((s.h, s.w*3), np.float32); q = np.round(np.stack([(p[:, 0]+s.r)*PX, (p[:, 1]-s.lo)*PX], 1)*16).astype(np.int32); cv2.polylines(L, [q], close, 1., max(1, int(w*PX)), cv2.LINE_AA, 4); L = L[:, :s.w]+L[:, s.w:2*s.w]+L[:, 2*s.w:]
        s.line = np.maximum(s.line, a*cv2.GaussianBlur(L, (0, 0), .9)); s.H -= .16*a*cv2.GaussianBlur(L, (0, 0), 4.0)
    def crumple(s, much=1.1, soft=.30):                                      # every fold is bent out of the regular a little, nothing stands twice; and cloth is never quite flat
        def noise(sig, ax=(1, 1)): n = ndi.gaussian_filter(rng.standard_normal((s.h, s.w)), (sig*PX*ax[0], sig*PX*ax[1]), mode=('nearest', 'wrap')); return n/n.std()
        vy, ux = np.mgrid[0:s.h, 0:s.w].astype(np.float32); a, b = noise(2.6)*much*PX+noise(1.1)*much*.32*PX, noise(2.6)*much*PX+noise(1.1)*much*.32*PX
        s.H = ndi.map_coordinates(s.H, [np.clip(vy+a, 0, s.h-1), (ux+b) % s.w], order=1, mode='grid-wrap').astype(np.float32)*np.clip(1+.30*noise(3.2), .35, 1.6); s.H += soft*(.20*noise(2.2, (1.5, .8))+.11*noise(1.0, (1.4, .8))); return s
    def light(s, up=.9, left=.44, k=.80, cav=.34):
        big = np.hstack([s.H, s.H, s.H]); gy, gx = np.gradient(cv2.GaussianBlur(big, (0, 0), 2.1)*PX); sl = -(gy*up+gx*left); ao = cv2.GaussianBlur(big, (0, 0), 9)-big; ao = np.clip(ao, 0, 2)
        t_ = np.tanh(k*sl/.32); o = 1+np.where(t_ > 0, .16, .29)*t_-np.clip(cav*ao/.35, 0, .28); return np.clip(o[:, s.w:2*s.w]-.42*s.line, .46, 1.2)
def J(a): return rng.uniform(-a, a)

# ---- shirt: 96 cm around, from the belt (7.5) to the collar (60)
sh = Chart(96, 4, 62); f0 = 48
sh.seam([(-19, 43.4), (-10, 42.7), (0, 42.5), (10, 42.7), (19, 43.4)], .55)                                                         # yoke
for sd in (-1, 1):
    for k, (u0, v0, u1, v1, w, d) in enumerate(((19, 35, 7, 24, 1.15, .62), (20, 31, 9, 17.5, 1.25, .66), (21, 26.5, 13, 12.5, 1.1, .55), (17.5, 39, 7.5, 33, .9, .40), (23, 21, 19, 11, 1.0, .5))): sh.fold([(sd*(u0+J(.8)), v0+J(1)), (sd*(u0*.62+u1*.38+J(.8)), v0*.6+v1*.4-1.3), (sd*(u1+J(1)), v1+J(1.2))], w, d*(1+J(.15)), -sd, (.12, .55))   # pulled from the armpit down to the waist
u = -46.
while u < 47:                                                                                                                       # blousing out over the belt
    if abs(abs(u)-f0) > 2.6: n = rng.uniform(4.5, 13.5); sl = J(2.6); sh.fold([(u, 7.2), (u+sl*.35, 7.2+n*.45), (u+sl, 7.2+n)], rng.uniform(.55, .95), rng.uniform(.34, .62), 1 if rng.random() > .5 else -1, (.03, .75))
    u += rng.uniform(2.6, 5.6)
for v0 in (11.5, 15.8): 
    for u0 in (-15, 3, 17): sh.fold([(u0-6+J(2), v0+J(1.2)), (u0+J(1), v0-1.4+J(.6)), (u0+6+J(2), v0+J(1.4))], .95, .34, 1, (.5, .5))         # and sagging a little
for u in (f0-1.7, f0+1.7): sh.seam([(u, 7), (u, 54)], .34)                                                                                 # the front: band, buttons, folds, a pocket
for v in range(14, 54, 9): sh.seam([(f0-.25, v), (f0+.25, v)], .85, .7)
sh.seam([(33.5, 42), (33.5, 31), (39, 29.6), (44.5, 31), (44.5, 42), (33.5, 42)], .42); sh.seam([(33.5, 40.2), (44.5, 40.2)], .3)
for sd in (-1, 1):
    for u0, v0, u1, v1, d in ((25, 33, 39, 20, .55), (26, 27, 37, 14, .5), (29, 41, 42, 34, .36)): sh.fold([(sd*u0, v0), (sd*(u0+u1)/2, (v0+v1)/2-1.2+J(.8)), (sd*u1, v1)], 1.15, d, sd, (.15, .55))
# ---- sleeves: 34 cm around, 0 at the shoulder to 56 at the wrist, running down
def sleeve():
    c = Chart(32, 0, 58)
    for v in (2.0,): c.seam([(x, v+.5*np.sin(x/5)) for x in np.linspace(0, 32, 17)], .5)
    for v0, n in ((6.5, 2), (11, 2), (17, 2), (21, 3), (24.2, 3), (27.4, 3), (31, 2), (36, 2), (42, 2)):
        for q in range(n):
            u0 = rng.uniform(0, 32); ln = rng.uniform(7, 13); t = J(2.6) if v0 > 15 else rng.uniform(1.5, 4); near = np.exp(-((v0-24)/7)**2); c.fold([(u0-ln/2, v0+t+J(.5)), (u0, v0-.9+J(.7)), (u0+ln/2, v0-t+J(.5))], .62+.30*near, .30+.36*near, 1 if rng.random() > .35 else -1, (.45, .45))
    for u0 in np.arange(0, 32, 2.9): c.fold([(u0+J(.6), 47.8), (u0+J(1), 45), (u0+J(1.6), 41+J(1.5))], .48, .26, 1 if rng.random() > .5 else -1, (.03, .7))
    c.seam([(0, 48), (32, 48)], .55); return c
sl = {'L': sleeve().crumple(.9), 'R': sleeve().crumple(.9)}
# ---- trousers: each leg 54 cm around, from the waistband (4.5) down to the hem (-75); 13.5 = side seam, -13.5 = inside
def leg():
    c = Chart(54, -78, 10)
    c.seam([(-24, 3.2), (24, 3.2)], .4); c.seam([(13.5, 5), (13.4, -30), (13.5, -76)], .40); c.seam([(-13.5, -14), (-13.5, -76)], .36); c.seam([(x, -72.6) for x in (-27, 0, 27)], .36)      # waistband, seams, hem
    c.seam([(-6.2, -4.6), (5.4, -4.2)], .72, .3); c.seam([(-6.2, -3.4), (5.4, -3.0)], .34); c.seam([(-.6, -5.7), (-.2, -5.7)], .7, .6)                                                    # back pocket with its button
    c.seam([(15.5, 3), (18.8, -9)], .55, .26); c.fold([(16.2, 2), (19.6, -9)], .7, .3, 1, (.1, .3))                                                                                    # side pocket
    for k in range(2): c.fold([(4.4*k+1.6, 3), (4.0*k+1.4, -1.5)], .5, .22, 1, (.03, .8))                                                                                              # dart
    for v0, u1, v1, d, w in ((-15.5, 6, -17.8, .75, 1.05), (-13.2, 3, -12.8, .5, .95), (-19, 4, -23.5, .55, 1.1), (-22.5, 3, -30, .42, 1.1)): c.fold([(-12.5, v0+1.5), (-5+J(.8), v0-1.1+J(.4)), (u1+J(1), v1+J(.8))], w, d*(1+J(.12)), -1, (.06, .55))    # under the seat, from the crotch outwards
    c.fold([(12, -8), (7, -15), (4, -24)], 1.3, .36, 1, (.4, .6)); c.fold([(11, -24), (8.5, -32), (3, -39)], 1.2, .38, 1, (.4, .4))
    for v0, u0, u1, t, d, w in ((-36.5, -9, 5, 2.2, .50, 1.0), (-39.6, -11, 10, .6, .80, 1.05), (-42.3, -3, 12, -1.8, .72, .95), (-43.6, -12, 1, 1.5, .62, .9), (-47.4, -8, 8, 1.4, .55, 1.1), (-51.5, -2, 10, -2.2, .34, 1.1)):          # behind the knee
        c.fold([(u0+J(1.5), v0+t+1.2+J(.6)), ((u0+u1)/2+J(1.5), v0-.5+J(.6)), (u1+J(1.5), v0-t+1.2+J(.6))], w, .68*d*(1+J(.2)), 1, (.4, .45))
    for v0 in (-40, -44.5): c.fold([(20, v0+J(1)), (27, v0+1.6), (34, v0+J(1))], 1.0, .4, 1, (.45, .45))
    for v0, u0, t, d in ((-57, -4, 3, .42), (-62, 5, -3, .5), (-66, -5, 2.4, .62), (-69.4, 4, -2, .66), (-65, 25, 3, .5), (-69, 28, -2.4, .6)): c.fold([(u0-7+J(1), v0+t), (u0+J(1), v0-1.0), (u0+7+J(1), v0-t+J(.6))], 1.0, .62*d, 1, (.45, .45))              # breaking on the shoe
    return c
def pressed(c):
    for u0 in (0, 27): c.H += .20*np.exp(-(((np.arange(c.w)/PX-u0+27) % 54-27)/.55)**2)[None]*np.clip((-20-(np.arange(c.h)/PX+c.lo))/12, 0, 1)[:, None]*np.clip(((np.arange(c.h)/PX+c.lo)+66)/8, 0, 1)[:, None]      # the pressed crease
    return c
lg = {'L': pressed(leg().crumple(1.2)), 'R': pressed(leg().crumple(1.2))}; sh.crumple(1.1)
for u in (-1.7, 1.7): sh.fold([(u, 42.3), (u*1.05, 34), (u*1.3, 24), (u*1.9, 15)], .55, .30, 1 if u < 0 else -1, (.02, .7))               # box pleat below it

def get(c, L, u, v): return ndi.map_coordinates(L, [np.clip((v-c.lo)*PX, 0, c.h-1), ((u % c.r)*PX) % c.w], order=1, mode='grid-wrap').astype(np.float32)
def rings(sel, ys):                                                         # the middle of the body at each height
    o = []
    for y in ys:
        q = sel & (np.abs(P[:, 1]-y) < .012); o.append((np.nan, np.nan) if q.sum() < 12 else ((np.percentile(PXf[q], 3)+np.percentile(PXf[q], 97))/2, (np.percentile(P[q, 2], 3)+np.percentile(P[q, 2], 97))/2))
    o = np.array(o); return [np.interp(ys, ys[~np.isnan(o[:, k])], o[~np.isnan(o[:, k]), k]) for k in (0, 1)]
F = np.ones((H_, W_), np.float32); ys = np.linspace(-.44, .34, 60); tw = (arms['L']+arms['R'] < .3); part = np.zeros((H_, W_), np.uint8)
x0, _ = rings(tw & (P[:, 1] > .02), ys); bt = cloth & (Y > .040) & (Y < .345) & (wA['L'] < .5) & (wA['R'] < .5); th = np.arctan2(Z, -(X-np.interp(Y, ys, x0))); Ls = sh.light(); F[bt] = get(sh, Ls, th/np.pi*48, Y*CM)[bt]; part[bt] = 1
for k, sg in (('L', -1), ('R', 1)):
    x0, z0 = rings(tw & (P[:, 1] < .05) & (P[:, 2]*sg > .0), ys); b = cloth & (Y <= .040) & (Y > -.44) & (Z*sg > 0) & (wA[k] < .5); th = np.arctan2(sg*(Z-np.interp(Y, ys, z0)), -(X-np.interp(Y, ys, x0))); q = get(lg[k], lg[k].light(), th/np.pi*27, Y*CM); F[b] = q[b]; part[b] = 2
    pu, pf, ph = [rest[ix[n]]*[front, 1, 1] for n in (('bone_7', 'bone_8', 'bone_9') if k == 'L' else ('bone_14', 'bone_15', 'bone_16'))]; b = cloth & (wA[k] >= .5); p = np.stack([X, Y, Z], -1)[b]; best = np.full(len(p), 9.); vv = np.zeros(len(p)); ro = np.zeros((len(p), 3)); at0 = 0
    for s0, s1 in ((pu, pf), (pf, ph)):
        d = s1-s0; Ln = np.linalg.norm(d); d /= Ln; t = (p-s0)@d; tc = np.clip(t, -.05 if at0 == 0 else 0, Ln+.03); r = p-s0-tc[:, None]*d; n = np.linalg.norm(r, axis=1); g = n < best; best[g] = n[g]; vv[g] = (at0+tc[g])*CM; ro[g] = r[g]; at0 += Ln
    c = sl[k]; th = np.arctan2(sg*ro[:, 2], -ro[:, 0]); L = c.light(up=-.9); F[b] = get(c, L, th/np.pi*16, vv+2); part[b] = 3
# the seam down the middle of the seat, and the sewn-in sleeve
c0 = np.exp(-(Z/.0016)**2)*(Y < .035)*(Y > -.075)*(X < 0); F -= .30*c0*(part == 2); e = np.maximum(wA['L'], wA['R']); F -= .16*np.exp(-((e-.5)/.10)**2)*(Y > .17)*((part == 1) | (part == 3))
# soft shade: under the shirt where it hangs over the belt, in the hollow of the back, inside the legs and under the seat, down the inside of the sleeve
yc = Y*CM; F *= np.where(part == 2, 1-.24*np.exp(-np.clip(6.6-yc, 0, 99)/2.6), 1); F *= np.where(part == 1, 1-.16*np.exp(-np.clip(yc-7.2, 0, 99)/1.8), 1); F *= np.where((part == 1) & (X < 0), 1-.10*np.exp(-(Z/.016)**2)*np.exp(-((yc-22)/11)**2), 1)
F *= np.where((part == 2) & (X < .02), 1-.17*np.exp(-((yc+15.5)/3.2)**2)*np.exp(-(Z/.065)**2), 1); F *= np.where(part == 2, 1-.20*np.clip((.036-np.abs(Z))/.03, 0, 1)*np.clip((-10-yc)/8, 0, 1), 1)
F = np.where(cloth, F, 1); fade = 1; g = 1+(F-1)*fade
out = np.clip(f3*(g[..., None]**np.array([1.10, 1., .93], np.float32)), 0, 255); lim = np.where(g[..., None] > 1, 250, 255); out = np.minimum(out, np.maximum(lim, f3)); out[~cloth] = f3[~cloth]
cv2.imwrite(a_[1], out.astype(np.uint8)); print('cloth', cloth.mean().round(3), 'shade 1/50/99%', np.percentile(F[cloth], [1, 50, 99]).round(2), {k: int((part == k).sum()) for k in (1, 2, 3)})
if len(a_) > 2: q = [np.flipud(Ls), np.flipud(lg['L'].light()), sl['L'].light(up=-.9)]; h = max(v.shape[0] for v in q); cv2.imwrite(a_[2], np.hstack([np.pad(v, ((0, h-v.shape[0]), (0, 12)))*200 for v in q]).clip(0, 255).astype(np.uint8))
