"""Cleans the masks that say which part of a car's picture is paint (red), glass (green) or neither; blue is the light and dark of the picture.
The first masks had small holes in the doors, which showed as black spots on light cars. A small, compact hole inside a painted panel is filled with the paint round it;
long thin gaps stay, because those are the real joints of the doors.
usage: python3 carfix.py IN.webp OUT.webp largest_hole"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
src, out, big = sys.argv[1], sys.argv[2], int(sys.argv[3])
m = np.asarray(Image.open(src).convert('RGB')).astype(np.uint8).copy()
r, g, b = (m[..., i].astype(np.float32) / 255 for i in range(3))
paint = r > 0.6
lab, n = N.label(~paint)
box = N.find_objects(lab)
fill = np.zeros_like(paint)
for i, sl in enumerate(box, 1):
    h, w = (s.stop - s.start for s in sl)
    if max(h, w) > 60: continue
    c = lab[sl] == i; a = int(c.sum())
    if a > big or a < 2: continue
    if g[sl][c].max() > 0.3: continue
    if a / (h * w) < 0.32 or (min(h, w) <= 2 and max(h, w) > 7): continue
    fill[sl] |= c
fill = N.binary_dilation(fill, iterations=2) & (N.binary_closing(paint, iterations=2) | fill) & (g < 0.3)
# the light and dark of the panel, taken from the paint round each hole
w8 = (paint & ~fill).astype(np.float32)
soft = N.gaussian_filter(b * w8, 9) / np.maximum(N.gaussian_filter(w8, 9), 1e-4)
b2 = np.where(fill, soft, b); r2 = np.where(fill, 1.0, r)
# panels the first mask was not sure of (half paint, half rust) are paint; the joints of the doors lose one dot on each side
near = N.binary_closing(paint | fill, iterations=8)
r2 = np.where(near & (r2 > 0.2) & (g < 0.3), 1.0, r2)
seam = N.binary_closing(paint | fill, iterations=3) & (r2 < 0.6) & (g < 0.3)
thin = seam & N.binary_dilation(r2 > 0.6) & N.binary_dilation(seam & ~N.binary_dilation(r2 > 0.6))
r2 = np.where(thin, 1.0, r2); b2 = np.where(thin, soft * 0.8, b2)
m[..., 0] = np.clip(r2 * 255, 0, 255); m[..., 2] = np.clip(b2 * 255, 0, 255)
Image.fromarray(m).save(out, quality=90, method=6)
print(out, int(fill.sum()), 'dots filled')
