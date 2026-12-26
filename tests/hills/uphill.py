"""The hills above Funchal, as one sharp picture for the home screen, the opening shot and every look back up the road.

    python3 -I uphill.py UP_DAY.jpg OUT.webp [preview.jpg]

UP_DAY.jpg is the photo-like view up the valley (gemini/b13/up_day.jpg, 2576 x 1288). The painted sheet all round the
horizon has 17 dots for a degree; a phone shows 50, so on the home screen the hills were a green blur. This picture has 45.
The clouds at the top melt into whatever sky the game has at that moment, the rest is only made a little warmer: the
game multiplies it with the colour of the light, as it does with the painted sheet.
"""
import sys
import cv2
import numpy as np

W, H = 2048, 1024


def ease(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def main(src, out, prev=None):
    im = cv2.resize(cv2.imread(src), (W, H), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    lum = im @ np.float32([.114, .587, .299])
    sat = im.max(2) - im.min(2)
    yy = np.linspace(0, 1, H, dtype=np.float32)[:, None]
    # how much a dot is cloud: light, nearly grey, and high up in the picture
    cl = ease(.42, .72, cv2.GaussianBlur(lum, (0, 0), 3)) * (1 - ease(.10, .22, cv2.GaussianBlur(sat, (0, 0), 3))) * (1 - ease(.20, .30, yy))
    cl = cv2.GaussianBlur(cl.astype(np.float32), (0, 0), 4)
    # the clouds thin out upwards, unevenly: a level edge would look like a cut
    wave = cv2.GaussianBlur(np.random.default_rng(4).random((1, W), np.float32), (0, 0), 90)[0]
    wave = (wave - wave.min()) / (wave.max() - wave.min())
    lift = (.045 * wave)[None, :]
    alpha = 1 - cl * (1 - ease(.0, .17, yy - lift))
    alpha *= ease(0, .05, yy)
    # evening: the lit sides warmer, the shaded ones deeper and a little blue, and air between us and the far ridge
    g = im.copy()
    k = ease(.12, .62, lum)[..., None]
    g = g * (np.float32([1.10, .97, .90]) * (1 - k) + np.float32([1.02, 1.03, 1.04]) * k)
    m = g.mean(2, keepdims=True)
    g = np.clip(m + (g - m) * .80, 0, 1) ** .86
    air = .16 + .34 * (1 - ease(.12, .60, yy))
    g = g * (1 - air[..., None]) + np.float32([.93, .92, .94]) * air[..., None]
    rgba = np.dstack([np.clip(g, 0, 1), alpha])
    cv2.imwrite(out, (rgba * 255 + .5).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82])
    if prev:
        sky = np.float32([.45, .55, .92]) * np.ones_like(g)
        cv2.imwrite(prev, ((g * alpha[..., None] + sky * (1 - alpha[..., None])) * np.float32([.60, .74, 1]) * 255).astype(np.uint8))


main(*sys.argv[1:])
