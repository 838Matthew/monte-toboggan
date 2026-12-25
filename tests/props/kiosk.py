# Paints textures/kiosk.webp for the solid ticket kiosk in props.js, from the photo in src/kiosk.webp:  python3 kiosk.py DESCIDA_DIR
import sys, os
import numpy as np
from PIL import Image, ImageFilter
D = sys.argv[1]; here = os.path.dirname(os.path.abspath(__file__))
src = Image.open(here + '/src/kiosk.webp').convert('RGBA'); P = np.asarray(src).copy()
A = Image.new('RGBA', (1024, 1024), (40, 62, 50, 255))
up = lambda x: 14 + abs(x - 326) * 176 / 326          # the line of the roof edge
# the front wall, with plain boards where the carved gable board was: that board is a piece of its own, in front of the wall
W = P[..., :3].copy(); patch = P[118:180, 253:402, :3]
for x in range(81, 571):
    for y in range(0, 185): yy = y % 124; W[y, x] = patch[yy if yy < 62 else 123 - yy, (x - 253) % 149]
    for y in range(0, 186):
        t = min(1, max(0, y - up(x) - 40) / 95); W[y, x] = (W[y, x] * (0.42 + 0.58 * t * t * (3 - 2 * t))).astype(np.uint8)   # shade under the eaves
A.paste(Image.fromarray(W[40:588, 81:571]), (0, 0))
# the carved board and the tile edge, cut out
B = P[0:235, 0:652].copy(); L = B[..., :3].astype(int) @ np.array([30, 59, 11]) // 100
for x in range(652):
    for y in range(235):
        d = y - up(x); keep = d < 40 or (d < 63 and L[y, x] < 100)
        if abs(x - 326) < 13 and y < 97: keep = d < 30 or int(B[y, x, 1]) > int(B[y, x, 0]) + 6
        if y > 232: keep = False
        if not keep: B[y, x, 3] = 0
al = Image.fromarray(B[..., 3]).filter(ImageFilter.MedianFilter(5)); B[..., 3] = np.asarray(al)
m = B[..., 3] < 128; col = B[..., :3].copy(); col[m] = (38, 62, 50); B[..., :3] = col
A.paste(Image.fromarray(B), (0, 556))
A.paste(src.crop((69, 588, 582, 702)).convert('RGB'), (0, 796))
A.paste(src.crop((81, 190, 172, 588)).convert('RGB'), (500, 0))
A.paste(Image.open(D + '/textures/roof.jpg').convert('RGB').resize((360, 360), 1), (652, 0))
aw = src.crop((178, 204, 476, 251)); bg = Image.new('RGBA', aw.size, (150, 74, 48, 255)); bg.alpha_composite(aw); A.paste(bg.convert('RGB'), (662, 370))
A.paste(src.crop((460, 312, 531, 430)).convert('RGB'), (662, 430))
A.paste(src.crop((573, 284, 621, 474)).convert('RGB'), (750, 430))
A.paste(src.crop((209, 464, 443, 475)).convert('RGB'), (662, 640))
A.resize((768, 768), 1).save(D + '/textures/kiosk.webp', quality=90, exact=True)
