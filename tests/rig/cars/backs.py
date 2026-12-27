# backs.py OUT.webp : the backs of the two parked cars and their number plates, 1024 x 1024, painted three times as large and brought down.
# Top 448 rows: the saloon (car1); next 448: the old one (car2); last 128: eight plates, 256 x 64 each.
# Colours are stored already multiplied by their cover (alpha): the shader does paint * (1 - a) + picture.
# One unit of the model is 1219 px; x runs +0.42 (left, seen from behind) to -0.42, y from 0.1975 down to -0.17.
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
K = 3
F = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'

class Sheet:
    def __init__(s, w, h): s.w, s.h = w, h; s.c = np.zeros((h*K, w*K, 3), np.float32); s.a = np.zeros((h*K, w*K), np.float32)
    def mask(s, draw, blur=0, clip=None):
        m = Image.new('L', (s.w*K, s.h*K)); draw(ImageDraw.Draw(m))
        if blur: m = m.resize((s.w, s.h), Image.BOX).filter(ImageFilter.GaussianBlur(blur)).resize((s.w*K, s.h*K), Image.BILINEAR)
        m = np.asarray(m, np.float32)/255
        return m*clip if clip is not None else m
    def lay(s, m, col, op=1.0):
        col = np.asarray(col, np.float32); m = m*op
        s.c = s.c*(1-m[..., None]) + (col if col.ndim == 3 else col[None, None])*m[..., None]; s.a = s.a*(1-m)+m
    def out(s):
        q = np.dstack([np.clip(s.c, 0, 1), np.clip(s.a, 0, 1)]); q = q.reshape(s.h, K, s.w, K, 4).mean((1, 3)); return (q*255+.5).astype(np.uint8)

def rr(x0, y0, x1, y1, r): return lambda d: d.rounded_rectangle([x0*K, y0*K, x1*K, y1*K], r*K, fill=255)
def ln(p, w): return lambda d: d.line([(x*K, y*K) for x, y in p], fill=255, width=round(w*K), joint='curve')
def el(cx, cy, rx, ry): return lambda d: d.ellipse([(cx-rx)*K, (cy-ry)*K, (cx+rx)*K, (cy+ry)*K], fill=255)
def fall(s, y0, y1, stops):
    t = np.clip((np.arange(s.h*K)/K-y0)/(y1-y0), 0, 1); X = [q[0] for q in stops]
    return np.repeat(np.stack([np.interp(t, X, [q[1][k] for q in stops]) for k in range(3)], 1)[:, None], s.w*K, 1).astype(np.float32)
CHR = [(0, (.62, .60, .58)), (.18, (.95, .93, .88)), (.42, (.72, .72, .73)), (.52, (.20, .19, .20)), (.66, (.42, .38, .35)), (.86, (.80, .74, .66)), (1, (.30, .28, .28))]

def chrome(s, x0, y0, x1, y1, r, shadow=True):
    if shadow: s.lay(s.mask(rr(x0-2, y0+1, x1+2, y1+5, r+2), 3), (0, 0, 0), .55)
    s.lay(s.mask(rr(x0, y0, x1, y1, r)), fall(s, y0, y1, CHR))
def gap(s, p, w=3.2):
    s.lay(s.mask(ln(p, w*3.4), 3.2), (0, 0, 0), .38)                       # the panels turn in towards the gap
    s.lay(s.mask(ln([(x, y+w*.95) for x, y in p], 1.5), .6), (1, .96, .88), .30)   # the lower edge catches the light
    s.lay(s.mask(ln(p, w)), (.012, .012, .014), .93)
def lens(s, x0, y0, x1, y1, r, col, clip=None):
    m = s.mask(rr(x0, y0, x1, y1, r), clip=clip); c = np.array(col, np.float32)
    s.lay(m, fall(s, y0, y1, [(0, c*.62), (.22, c*1.12), (.55, c*.86), (1, c*.42)]))
    for y in np.arange(y0+5, y1-2, 6.0): s.lay(s.mask(ln([(x0+2, y), (x1-2, y)], 1.3), clip=m), (0, 0, 0), .26)       # ribs in the glass
    for x in np.arange(x0+7, x1-3, 9.0): s.lay(s.mask(ln([(x, y0+2), (x, y1-2)], 1.0), clip=m), (0, 0, 0), .16)
    s.lay(s.mask(rr(x0+4, y0+4, x1-4, y0+4+(y1-y0)*.17, 3), 1.2, m), (1, .93, .84), .42)

def saloon():
    s = Sheet(1024, 448); L = (.80, .035, .02); A = (.93, .40, .04); Wt = (.86, .85, .80)
    s.lay(s.mask(lambda d: d.rectangle([40*K, 296*K, 984*K, 352*K], fill=255), 16), (0, 0, 0), .34)          # shade above the bumper
    s.lay(s.mask(ln([(66, 150), (958, 150)], 3), 1.0), (1, .97, .9), .34); s.lay(s.mask(ln([(66, 156), (958, 156)], 7), 3), (0, 0, 0), .26)   # a crease from side to side
    gap(s, [(272, 96), (272, 312), (286, 326), (738, 326), (752, 312), (752, 96)])
    for sg in (0, 1):
        f = (lambda a, b: (1024-b, 1024-a)) if sg else (lambda a, b: (a, b))
        x0, x1 = f(68, 256); chrome(s, x0, 180, x1, 294, 11)
        s.lay(s.mask(rr(x0+6, 186, x1-6, 288, 7)), (.03, .02, .02))
        for a, b, c in ((76, 122, A), (125, 204, L), (207, 248, Wt)): p, q = f(a, b); lens(s, p, 188, q, 286, 4, c)
    s.lay(s.mask(rr(372, 202, 652, 300, 9), 2), (0, 0, 0), .5); s.lay(s.mask(rr(378, 206, 646, 296, 7)), (0, 0, 0), .52)       # hollow for the plate
    s.lay(s.mask(ln([(384, 295), (640, 295)], 2), .5), (1, .95, .86), .4)
    chrome(s, 430, 206, 594, 222, 5)                                       # light over the plate
    s.lay(s.mask(el(512, 182, 10, 10)), fall(s, 172, 192, CHR)); s.lay(s.mask(el(512, 182, 6.5, 6.5)), (.16, .15, .15)); s.lay(s.mask(rr(510.5, 177, 513.5, 187, 1)), (.01, .01, .01))   # lock
    f1 = ImageFont.truetype(F, 21*K); m = lambda dx: s.mask(lambda d: d.text(((672+dx)*K, (268+dx)*K), '1300', font=f1, fill=255))
    s.lay(m(1.2), (0, 0, 0), .6); s.lay(m(0), fall(s, 270, 292, CHR))
    s.lay(s.mask(el(326, 276, 27, 19), .6), (.05, .05, .05)); s.lay(s.mask(el(326, 276, 25, 17)), (.88, .86, .79)); ft = ImageFont.truetype(F, 24*K); s.lay(s.mask(lambda d: d.text((326*K, 276*K), 'P', font=ft, fill=255, anchor='mm')), (.05, .05, .05))
    s.lay(s.mask(rr(33, 352, 991, 414, 8)), fall(s, 352, 414, CHR)); s.lay(s.mask(rr(33, 372, 991, 394, 3)), fall(s, 372, 394, [(0, (.10, .10, .10)), (.3, (.045, .045, .05)), (1, (.015, .015, .015))]))   # bumper with its rubber
    for x in (292, 732): s.lay(s.mask(rr(x-15, 346, x+15, 420, 6), 2), (0, 0, 0), .5); s.lay(s.mask(rr(x-12, 348, x+12, 418, 6)), fall(s, 348, 418, CHR)); s.lay(s.mask(rr(x-6, 352, x+6, 414, 4)), (.03, .03, .03))
    return s.out()

def old():
    s = Sheet(1024, 448)
    s.lay(s.mask(lambda d: d.rectangle([60*K, 384*K, 964*K, 430*K], fill=255), 16), (0, 0, 0), .34)
    left = [(246+92*q**2.2, 50+300*q) for q in np.linspace(0, .94, 24)]; (ax, ay), (bx, by), (cx, cy) = left[-1], (left[-1][0]+36, left[-1][1]+54), (398, 386); by = 386
    arc = [((1-q)**2*ax+2*q*(1-q)*bx+q*q*cx, (1-q)**2*ay+2*q*(1-q)*by+q*q*cy) for q in np.linspace(0, 1, 14)][1:]
    half = left+arc; gap(s, half+[(1024-x, y) for x, y in half[::-1]])
    for a in (404, 620): chrome(s, a-7, 60, a+7, 112, 5)                    # the hinges
    for x in (125, 899):
        s.lay(s.mask(el(x, 320, 55, 55), 4), (0, 0, 0), .55); s.lay(s.mask(el(x, 317, 51, 51)), fall(s, 266, 368, CHR)); s.lay(s.mask(el(x, 317, 41, 41)), (.02, .01, .01))
        m = s.mask(el(x, 317, 38, 38)); s.lay(m, fall(s, 279, 355, [(0, (.42, .015, .01)), (.3, (.88, .05, .03)), (.6, (.62, .025, .015)), (1, (.28, .01, .01))]))
        for r in (30, 22, 14, 7): s.lay(np.clip(s.mask(el(x, 317, r, r))-s.mask(el(x, 317, r-1.6, r-1.6)), 0, 1), (0, 0, 0), .34)
        s.lay(s.mask(el(x-10, 300, 15, 7), 2, m), (1, .92, .84), .6)
    for x in (273, 751): s.lay(s.mask(el(x, 352, 20, 20), 2), (0, 0, 0), .5); s.lay(s.mask(el(x, 350, 18, 18)), fall(s, 332, 368, CHR)); s.lay(s.mask(el(x, 350, 12.5, 12.5)), fall(s, 338, 363, [(0, (.9, .42, .06)), (1, (.45, .16, .02))]))
    chrome(s, 438, 244, 586, 266, 9); s.lay(s.mask(rr(452, 262, 572, 270, 4), 2), (0, 0, 0), .5)     # the handle
    s.lay(s.mask(rr(402, 292, 622, 366, 8), 2), (0, 0, 0), .5); chrome(s, 452, 284, 572, 302, 7)           # light over the plate
    return s.out()

def plates():
    s = Sheet(1024, 128); N = ['MA·27·41', 'MB·08·63', 'MA·71·19', 'MD·15·90', 'MA·44·52', 'MC·36·07', 'MB·59·28', 'MA·12·84']
    ft = ImageFont.truetype(F, 47*K)
    for i, n in enumerate(N):
        x, y = (i % 4)*256, i//4*64
        s.lay(s.mask(rr(x+1, y+1, x+255, y+63, 7)), (.022, .022, .026)); fr = s.mask(rr(x+5, y+5, x+251, y+59, 5))-s.mask(rr(x+7.5, y+7.5, x+248.5, y+56.5, 4)); s.lay(np.clip(fr, 0, 1), (.74, .72, .66))
        s.lay(s.mask(lambda d: d.text(((x+128)*K, (y+33)*K), n, font=ft, fill=255, anchor='mm')), (.90, .88, .81))
    return s.out()

from multiprocessing import Pool
with Pool(3) as pool: q = np.concatenate([w.get() for w in [pool.apply_async(f) for f in (saloon, old, plates)]]); Image.fromarray(q, 'RGBA').save(sys.argv[1], quality=88, alpha_quality=90, method=6, exact=True)
if len(sys.argv) > 2:
    P = (.50, .27, .06); a = q[..., 3:]/255.; Image.fromarray((np.clip((np.array([.60, .75, .82])*(1-a)+q[..., :3]/255.), 0, 1)*255).astype(np.uint8)).save(sys.argv[2], quality=90)
print(q.shape)
