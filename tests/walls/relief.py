#!/usr/bin/env python3
"""relief.py : how far each part of a planted wall stands out, read from its photo.

The plants along the garden walls are photos laid over a stepped relief. From down the street a hanging bush
still looked like a poster, because nothing stood out sideways. This writes PWH (game.js): for each photo a
grid of 64 x 16 heights, one letter each (0 = the back, z = the front), bottom row first.

    python3 tests/walls/relief.py [pictures.jpg]     prints the line for game.js, and draws the heights to check them
"""
import os, sys
import numpy as np, cv2
T = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'descida', 'textures')
NX, NY = 64, 16
D = '0123456789abcdefghijklmnopqrstuvwxyz'
# the bushes in pw_hedge.webp, found by eye: middle, top (0 = top of the photo), half width, how far out
BUSH = [(0.0, 0.42, 0.05, 0.8), (0.07, 0.45, 0.035, 0.6), (0.20, 0.24, 0.13, 1.0), (0.43, 0.17, 0.105, 1.0), (0.575, 0.44, 0.045, 0.75), (0.665, 0.42, 0.07, 0.7), (0.86, 0.24, 0.10, 1.0)]


def plants(rgb):
    """leaves and flowers against stone: colour, not brightness"""
    h, s, v = cv2.split(cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV))
    m = ((s > 78) & (v > 40) & ~((h > 8) & (h < 26) & (s < 150))).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8))
    return cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((21, 21), np.uint8))


def dome(m, px):
    """a flat shape becomes a cushion: full height px inside its edge"""
    w = m.shape[1]
    d = cv2.distanceTransform(np.hstack([m, m, m]), cv2.DIST_L2, 5)[:, w:2 * w]
    return np.sqrt(np.clip(d / px, 0, 1))


def heights(name):
    im = cv2.imread(os.path.join(T, 'pw_%s.webp' % name), cv2.IMREAD_UNCHANGED)
    rgb = cv2.cvtColor(im[:, :, :3], cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]
    v = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)[:, :, 2].astype(np.float32)
    if name == 'hedge':  # clipped hedge at the back, bushes in front of it, the low white wall flush with the street
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); xx /= W; yy /= H
        h = np.full((H, W), 0.1, np.float32)
        for cx, top, rx, k in BUSH:
            for o in (-1, 0, 1):  # the photo runs round
                e = 1 - ((xx - cx - o) / rx) ** 2 - ((yy - 0.8) / (0.8 - top)) ** 2
                h = np.maximum(h, 0.1 + (k - 0.1) * np.clip(e, 0, 1) ** 0.75)
        fine = cv2.GaussianBlur(v, (0, 0), 7) - cv2.GaussianBlur(v, (0, 0), 45)
        h = h + np.clip(fine / 255, -0.15, 0.2)
        low = np.clip((yy - 0.76) / 0.04, 0, 1)
        h = h * (1 - low) + 0.62 * low
    elif name in ('levada', 'fern'):  # green on green: what stands out catches the light
        lit = np.clip((cv2.GaussianBlur(v, (0, 0), 14) - 62) / 55, 0, 1)
        h = 0.25 + 0.75 * lit * lit * (3 - 2 * lit)
    else:
        m = plants(rgb)
        fine = cv2.GaussianBlur(v, (0, 0), 6) - cv2.GaussianBlur(v, (0, 0), 40)
        h = 0.3 + 0.7 * dome(m, 60) * m + np.clip(fine / 255, -0.12, 0.12)
    h = cv2.GaussianBlur(np.hstack([h, h, h]).astype(np.float32), (0, 0), 9)[:, W:2 * W]
    g = cv2.resize(h, (NX, NY), interpolation=cv2.INTER_AREA)[::-1]
    return np.clip(np.round(g * 35), 0, 35).astype(int), rgb


if __name__ == '__main__':
    out, rows = [], []
    for n in ('boug', 'agap', 'pwall', 'hedge', 'levada', 'fern', 'rock'):
        g, rgb = heights(n)
        out.append("%s: '%s'" % (n, ''.join(D[k] for k in g.ravel())))
        a = cv2.resize(rgb, (700, 300)); b = cv2.resize((g[::-1] * 7).astype(np.uint8), (700, 300))
        rows.append(np.hstack([a, cv2.cvtColor(b, cv2.COLOR_GRAY2RGB)]))
    print('const PWH = { ' + ', '.join(out) + ' };')
    if len(sys.argv) > 1:
        cv2.imwrite(sys.argv[1], cv2.cvtColor(np.vstack(rows), cv2.COLOR_RGB2BGR))
