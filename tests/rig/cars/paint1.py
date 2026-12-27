# paint1.py KEY.json PICTURE MASK OUT.webp : the saloon's colour mask, mended (paint.py does the old car's). Red = takes the car's colour, green = glass, blue = how light the paint is there (128 = plain).
# The door handles, the ends of the bumpers and the mudflaps were half painted, the air vent behind the rear window was a ragged black blot, and one side of each rear wheel arch was left grey.
import json, sys, numpy as np
from PIL import Image, ImageFilter
k, tx, mk, out = sys.argv[1:5]
j = json.loads(json.loads(open(k).read())); P = np.array(j['p'], np.float32).reshape(-1, 3); N = np.array(j['n'], np.float32).reshape(-1, 3); U = np.array(j['u'], np.float32).reshape(-1, 2); T = np.array(j['i']).reshape(-1, 3); S = 1024
im = np.asarray(Image.open(tx).convert('RGB').resize((S, S), Image.BICUBIC)).astype(np.float32); m = np.asarray(Image.open(mk).convert('RGB')).astype(np.float32)
pos = np.full((S, S, 6), np.nan, np.float32); PN = np.concatenate([P, N], 1)
for t in T:
    x, y = U[t, 0]*S, U[t, 1]*S; x0, x1 = int(max(0, x.min()-2)), int(min(S-1, x.max()+2)); y0, y1 = int(max(0, y.min()-2)), int(min(S-1, y.max()+2)); q = (y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
    if abs(q) < 1e-6 or x1 < x0 or y1 < y0: continue
    gx, gy = np.meshgrid(np.arange(x0, x1+1)+.5, np.arange(y0, y1+1)+.5); a = ((y[1]-y[2])*(gx-x[2])+(x[2]-x[1])*(gy-y[2]))/q; b = ((y[2]-y[0])*(gx-x[2])+(x[0]-x[2])*(gy-y[2]))/q; c = 1-a-b
    e = 1.6/max(1.0, np.sqrt(abs(q))); M = (a >= -e) & (b >= -e) & (c >= -e); w = pos[y0:y1+1, x0:x1+1]; w[M] = (a[..., None]*PN[t[0]]+b[..., None]*PN[t[1]]+c[..., None]*PN[t[2]])[M]
X, Y, Z = pos[..., 0], pos[..., 1], pos[..., 2]; have = ~np.isnan(X); nx = np.abs(pos[..., 3]); ax = np.abs(X); L = im.mean(-1)
box = lambda v, a, b: (v > a) & (v < b)
handle = (ax > .33) & box(Y, .052, .079) & (box(Z, -.412, -.336) | box(Z, -.098, -.014))
bumper = box(Y, -.146, -.084) & ((Z < -.862) | (Z > .862) | ((ax > .372) & ((Z < -.770) | (Z > .768))))
under = (Y < -.146) & (((Z < -.80) & (nx < .55)) | ((Z > .80) & (nx < .55)))
flap = (Y < -.18) & (box(Z, -.80, -.60) | box(Z, .38, .47)) & (nx < .6)
bare = have & (handle | bumper | under | flap)
vent = have & (nx > .6) & (ax > .24) & box(Z, -.61, -.475) & box(Y, .130, .187)
ra = np.hypot(Z+.469, Y+.211); rf = np.hypot(Z-.60, Y+.211)
lip = have & (ax > .33) & (Y > -.20) & (box(ra, .152, .215) | box(rf, .152, .215)) & (L > 92) & (nx > .35) & ~bare
f = lambda q, r: np.asarray(Image.fromarray((q*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32)/255
o = m.copy(); add = np.clip(f((vent | lip).astype(np.float32), 1.0)*1.3, 0, 1)*have; o[..., 0] = np.maximum(o[..., 0], add*255); o[..., 1] *= 1-add
ref = np.where(vent, 122, np.clip(104+(L-150)*.3, 84, 134)); o[..., 2] = o[..., 2]*(1-add)+ref*add
o[..., 0] *= 1-np.clip(f(bare.astype(np.float32), .7), 0, 1)
Image.fromarray(np.clip(o, 0, 255).astype(np.uint8)).save(out, quality=92, method=6)
for n, q in (('handles', handle), ('bumpers', bumper), ('underneath', under), ('flaps', flap), ('vent', vent), ('arch lips', lip)): print(n, int((q & have).sum()))
