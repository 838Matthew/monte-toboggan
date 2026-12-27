# paint.py KEY.json PICTURE MASK OUT.webp : the old car's colour mask, mended. The mask says where the car takes its colour (red), where glass is (green) and how light or worn the paint is (blue, 128 = plain).
# Paint in the shade was dark blue in the picture and had been taken for black: ragged holes round the lamps once the car is another colour.
# Every point of the picture is found on the model; whatever is blue there and is neither radiator nor wheel nor underside takes the colour. The radiator gets a clean arch.
import json, sys, numpy as np
from PIL import Image, ImageFilter
k, tx, mk, out = sys.argv[1:5]
j = json.loads(json.loads(open(k).read())); P = np.array(j['p'], np.float32).reshape(-1, 3); U = np.array(j['u'], np.float32).reshape(-1, 2); T = np.array(j['i']).reshape(-1, 3); S = 1024
im = np.asarray(Image.open(tx).convert('RGB').resize((S, S), Image.BICUBIC)).astype(np.float32); m = np.asarray(Image.open(mk).convert('RGB')).astype(np.float32)
pos = np.full((S, S, 3), np.nan, np.float32)
for t in T:
    x, y = U[t, 0]*S, U[t, 1]*S; x0, x1 = int(max(0, x.min()-2)), int(min(S-1, x.max()+2)); y0, y1 = int(max(0, y.min()-2)), int(min(S-1, y.max()+2)); q = (y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
    if abs(q) < 1e-6 or x1 < x0 or y1 < y0: continue
    gx, gy = np.meshgrid(np.arange(x0, x1+1)+.5, np.arange(y0, y1+1)+.5); a = ((y[1]-y[2])*(gx-x[2])+(x[2]-x[1])*(gy-y[2]))/q; b = ((y[2]-y[0])*(gx-x[2])+(x[0]-x[2])*(gy-y[2]))/q; c = 1-a-b
    e = 1.6/max(1.0, np.sqrt(abs(q))); M = (a >= -e) & (b >= -e) & (c >= -e); w = pos[y0:y1+1, x0:x1+1]; w[M] = (a[..., None]*P[t[0]]+b[..., None]*P[t[1]]+c[..., None]*P[t[2]])[M]
X, Y, Z = pos[..., 0], pos[..., 1], pos[..., 2]; have = ~np.isnan(X)
soft = np.asarray(Image.fromarray(im.astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))).astype(np.float32); R, B = soft[..., 0], soft[..., 2]; L = soft.mean(-1)
blue = (B-R > 5) & ((B-R)/(L+6) > .10)
wheel = (Y < -.06) & (np.abs(X) > .25) & ((np.hypot(Z-.60, Y+.205) < .165) | (np.hypot(Z+.43, Y+.205) < .165))
arch = np.where(Y < .06, np.abs(X) < .118, np.hypot(X/.118, (Y-.06)/.066) < 1) & (Y > -.17) & (Z > .70)
add = have & blue & ~wheel & (Y > -.24) & (m[..., 1] < 90) & (m[..., 0] < 128) & ~arch
f = lambda q, r: np.asarray(Image.fromarray((q*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32)/255
add = np.clip(f(add, 1.2)*1.5, 0, 1)*have; g = arch & (m[..., 1] < 90) & (L < 92)
o = m.copy(); o[..., 0] = np.maximum(m[..., 0], add*255); o[..., 2] = m[..., 2]*(1-add)+add*np.clip(104+(L-L[have & blue].mean())*.35, 84, 140); o[..., 0] = np.where(g, 0, o[..., 0])
bare = have & (((np.hypot(np.abs(X)-.288, Y-.026) < .047) & (Z > .80)) | ((np.abs(X) > .345) & (Y > .125) & (Y < .21)) | ((np.abs(X)/.066+np.abs(Y-.060)/.020 < 1.1) & (Z > .85)) | ((Y < -.150) & (Y > -.212) & (np.abs(Z-.0) > .885)) | ((Y < -.150) & (Y > -.212) & (np.abs(Z) > .70) & (np.abs(X) > .372)) | ((np.abs(X) > .28) & ((np.hypot(Z-.611, Y+.221) < .148) | (np.hypot(Z+.43, Y+.221) < .148))))   # lamps, mirrors, badge, bumpers and wheels never take the colour
b2 = f(bare.astype(np.float32), .8); o[..., 0] *= 1-b2
gash = have & (np.abs(X) > .26) & (Z < -.250) & (Z > -.325) & (Y > .185) & (Y < .270) & (m[..., 1] < 90)   # the black tear behind the rearmost side window
g2 = np.clip(f(gash.astype(np.float32), .8)*1.3, 0, 1)*have*(m[..., 1] < 90); o[..., 0] = np.maximum(o[..., 0], g2*255); o[..., 2] = o[..., 2]*(1-g2)+110*g2
# the back window: a quarter of it was taken for paint. Its outline, seen from behind (half of it, the other half is the same)
hx = np.array([0, .143, .221, .264, .279]); top = np.interp(np.abs(X), hx, [.325, .319, .300, .243, .164]); low = np.interp(np.abs(X), hx, [.183, .180, .174, .167, .164])
win = have & (Z < -.20) & (Z > -.62) & (Y < top) & (Y > low) & (np.abs(X) < .279); w = f(win.astype(np.float32), .8); o[..., 1] = np.maximum(o[..., 1], w*255); o[..., 0] *= 1-w
Image.fromarray(np.clip(o, 0, 255).astype(np.uint8)).save(out, quality=92, method=6)
print('paint before %.3f, after %.3f of the car' % ((m[..., 0][have] > 128).mean(), (o[..., 0][have] > 128).mean()))
if len(sys.argv) > 5:                                                        # how it will look: the picture in another colour, for view.py
    c = np.array([200, 160, 90], np.float32); a = o[..., :1]/255; Image.fromarray(np.clip(im*(1-a)*.85+a*c*(1+.8*(o[..., 2:]/128-1)), 0, 255).astype(np.uint8)).save(sys.argv[5], quality=92)
    a = m[..., :1]/255; Image.fromarray(np.clip(im*(1-a)*.85+a*c*(1+.8*(m[..., 2:]/128-1)), 0, 255).astype(np.uint8)).save(sys.argv[5].replace('.jpg', '0.jpg'), quality=92)
