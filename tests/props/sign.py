# sign.py IN OUT : the board over the window of the ticket office says "BILHETES · TICKETS" and nothing else (the photo had the name of the real company on it)
# works on the photo (652 x 709) and on the painted sheet (768 x 768)
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFont
a = Image.open(sys.argv[1]); k = 1. if a.size == (652, 709) else .75; ox, oy = (0, 0) if k == 1. else (81, 40)
c = lambda x, y: ((x - ox) * k, (y - oy) * k)
x0, y0 = c(242.5, 274); x1, y1 = c(410.5, 286.5); X0, Y0, X1, Y1 = [int(round(v)) for v in (x0, y0, x1, y1)]
A = np.asarray(a.convert('RGB')).astype('f4').copy(); b = A[Y0:Y1, X0:X1]
# the bare board: in every column the light parts of the row above and below the letters
top = np.median(A[Y0 - 1:Y0 + 1, X0:X1], 0); bot = np.median(A[Y1 - 1:Y1 + 1, X0:X1], 0); lum = lambda v: v.sum(-1, keepdims=True)
base = np.median(np.r_[top, bot][lum(np.r_[top, bot])[:, 0] > np.median(lum(np.r_[top, bot]))], 0); rng = np.random.default_rng(3); t = np.linspace(-1, 1, Y1 - Y0)[:, None, None]
b[:] = base * (1.015 - .03 * t) + rng.normal(0, 1.6, b.shape[:2] + (1,))
S = 8; w, h = X1 - X0, Y1 - Y0; m = Image.new('L', (w * S, h * S), 0); d = ImageDraw.Draw(m)
f = ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', int(h * S * 1.02)); txt = 'BILHETES  \u00b7  TICKETS'
bb = d.textbbox((0, 0), txt, font=f); d.text(((w * S - bb[2] - bb[0]) / 2, (h * S - bb[3] - bb[1]) / 2), txt, font=f, fill=235); m = np.asarray(m.resize((w, h), Image.LANCZOS)).astype('f4')[..., None] / 255
b[:] = b * (1 - m) + np.array([44, 38, 33]) * m; o = Image.fromarray(np.clip(A, 0, 255).astype('u1'))
if a.mode == 'RGBA': o.putalpha(a.getchannel('A'))
o.save(sys.argv[2], **({'quality': 90, 'method': 6} if sys.argv[2].endswith('webp') else {}))
