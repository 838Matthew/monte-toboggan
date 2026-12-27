# dust.py OUT.webp [look.jpg] : six puffs of road dust, 256 each, 3 x 2. Every one a different cloud of noise, lit from above left through its own thickness, thin at the rim, fading out towards the road.
import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
rng = np.random.default_rng(11); S = 256; K = 2; n = S*K; y, x = np.mgrid[-1:1:n*1j, -1:1:n*1j]
def fbm(base, oct=5, rough=.54, seed=0):
    r = np.random.default_rng(seed); o = np.zeros((n, n)); a = 1.; t = 0.
    for k in range(oct): g = r.standard_normal((max(4, int(base*2**k)),)*2); o += a*nd.zoom(g, n/g.shape[0], order=3, mode='nearest')[:n, :n]; t += a*a; a *= rough
    return o/np.sqrt(t)
cells = []
for c in range(6):
    sd = 100+c*17; w1, w2 = fbm(3, 4, .5, sd), fbm(3, 4, .5, sd+1); X, Y = x+.13*w1, y+.13*w2
    blobs = np.zeros((n, n))                                                 # a few soft heaps beside one another, low and wide
    for b in range(7): cx, cy = rng.uniform(-.50, .50), rng.uniform(-.16, .30); rx, ry = rng.uniform(.26, .46), rng.uniform(.20, .36); blobs += np.exp(-(((X-cx)/rx)**2+((Y-cy)/ry)**2)*1.25)
    d = np.clip(blobs*.62+.34*fbm(5, 6, .62, sd+2)*np.clip(blobs, 0, 1)-.36, 0, 1.3)+.20*np.clip(blobs, 0, 1.4)**1.3*np.clip(.75+.45*fbm(4, 5, .6, sd+3), 0, 2); rim = np.clip((1-np.hypot(x*1.03, y*1.03))/.30, 0, 1); d *= rim*rim*(3-2*rim)*np.clip((.86-y)/.40, 0, 1)
    d = nd.gaussian_filter(d, 1.6); th = np.zeros_like(d)                    # how much dust the light has to come through
    for k in range(1, 15): s = k*K*3.4; th += nd.shift(d, (s*.86, s*.50), order=1)
    lit = np.exp(-th*.085); al = 1-np.exp(-d*1.0); v = .52+.52*lit; v = nd.gaussian_filter(v, 1.2); q = np.dstack([v, v*.985, v*.96, al*.86]); cells.append(q.reshape(S, K, S, K, 4).mean((1, 3)))
im = np.vstack([np.hstack(cells[:3]), np.hstack(cells[3:])]); im = (np.clip(im, 0, 1)*255+.5).astype(np.uint8); Image.fromarray(im, 'RGBA').save(sys.argv[1], quality=82, alpha_quality=88, method=6, exact=True)
print('alpha middle', [int(c[..., 3].max()*255) for c in cells], 'at the edge', max(im[0, :, 3].max(), im[:, 0, 3].max(), im[255:257, :, 3].max(), im[:, 255:257, 3].max()))
if len(sys.argv) > 2: b = np.array([92, 82, 74.]); a = im[..., 3:]/255.; Image.fromarray((b*(1-a)+im[..., :3]*np.array([.90, .75, .57])*a).astype(np.uint8)).save(sys.argv[2], quality=90)
