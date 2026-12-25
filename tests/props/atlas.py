# atlas.py DESCIDA_DIR : paints textures/props.webp, the one sheet that the solid roadside props are coloured from (props.js)
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = sys.argv[1]; T = D + '/textures/'; SRC = __import__('os').path.dirname(__import__('os').path.abspath(__file__)) + '/src/'; rs = np.random.RandomState(7); S = 1024
A = np.zeros((S, S, 4), np.uint8)
def noise(h, w, fx, fy, seed=0):
    r = np.random.RandomState(seed).randint(0, 255, (max(2, int(fy)), max(2, int(fx))), np.uint8)
    return np.asarray(Image.fromarray(r).resize((w, h), Image.BICUBIC), np.float32) / 255
def put(x, y, im):
    im = np.asarray(im); h, w = im.shape[:2]
    if im.shape[2] == 3: im = np.dstack([im, np.full((h, w), 255, np.uint8)])
    A[y:y+h, x:x+w] = im
def rgb(c): return np.array(c, np.float32)
def grain(h, w, base, seed, k=1.0):  # timber with the grain along x
    g = 0.5 * noise(h, w, w / 60, h / 2.2, seed) + 0.3 * noise(h, w, w / 22, h / 1.2, seed + 1) + 0.2 * noise(h, w, w / 5, h, seed + 2)
    return rgb(base)[None, None] * (1 + k * (g[..., None] - 0.5) * 1.1)
clip = lambda a: np.clip(a, 0, 255).astype(np.uint8)
# 0,0 256x256 : old oak planks (cart, barrow, stand), eight boards
P = np.zeros((256, 256, 3), np.float32)
for i in range(8):
    b = grain(32, 256, np.array([118, 84, 56]) * (0.82 + 0.34 * rs.rand()), 10 + i * 3); yy = np.arange(32)[:, None, None]
    P[i*32:i*32+32] = b * (0.35 + 0.65 * np.clip(np.minimum(yy, 31 - yy) / 2.2, 0, 1))
put(0, 0, clip(P))
# 256,0 512x256 : barrel staves (across x) with four iron hoops, bung hole
P = np.zeros((256, 512, 3), np.float32)
for i in range(16):
    b = grain(32, 256, np.array([124, 86, 54]) * (0.78 + 0.36 * rs.rand()), 50 + i * 3).transpose(1, 0, 2); xx = np.arange(32)[None, :, None]
    P[:, i*32:i*32+32] = b * (0.4 + 0.6 * np.clip(np.minimum(xx, 31 - xx) / 1.8, 0, 1))
v = np.arange(256) / 255
for c, w in ((0.05, .032), (0.24, .026), (0.76, .026), (0.95, .032)):
    m = np.abs(v - c) < w; n = noise(256, 512, 60, 40, int(c * 100)); e = 1 - np.abs(v - c) / w
    hoop = (np.array([66, 58, 54])[None, None] * (0.75 + 0.5 * n[..., None]) + np.array([46, 16, 2])[None, None] * np.clip(n[..., None] - 0.5, 0, 1) * 1.6) * (0.65 + 0.5 * np.clip(e * 2.5, 0, 1))[:, None, None]
    P[m] = hoop[m]
    sh = np.clip(1 - (np.abs(v - c) - w) / 0.03, 0, 1) * (~m); P *= (1 - 0.35 * sh)[:, None, None]
put(256, 0, clip(P))
# 768,0 256x256 : barrel head, boards inside an iron rim
P = np.zeros((256, 256, 3), np.float32)
for i in range(8):
    b = grain(32, 256, np.array([130, 92, 60]) * (0.8 + 0.32 * rs.rand()), 110 + i * 3); yy = np.arange(32)[:, None, None]
    P[i*32:i*32+32] = b * (0.4 + 0.6 * np.clip(np.minimum(yy, 31 - yy) / 1.8, 0, 1))
Y, X = np.mgrid[0:256, 0:256]; r = np.hypot(X - 127.5, Y - 127.5) / 127.5
P *= (1 - 0.55 * np.clip((r - 0.8) / 0.1, 0, 1))[..., None]; P[r > 0.92] = np.array([64, 55, 50]) * 0.9; P *= (1 - 0.6 * np.clip(1 - np.abs(r - 0.36) / 0.012, 0, 1) * 0)[..., None]
put(768, 0, clip(P))
# 0,256 256x256 cream canvas (one gore of a parasol: u across, v from the tip to the hem) ; 256,256 the green stripe one
for k, x0 in enumerate((0, 256)):
    n = noise(256, 256, 7, 7, 300 + k); f = noise(256, 256, 128, 128, 302 + k); base = np.tile(rgb([232, 220, 192]), (256, 256, 1))
    if k:
        band = (np.arange(256) // 26) % 2 == 1; base[band] = rgb([116, 146, 122])
    base *= (0.86 + 0.18 * n + 0.10 * (f - 0.5))[..., None]
    u = np.abs(np.arange(256) / 255 - 0.5) * 2; base *= (1 - 0.22 * np.clip((u - 0.93) / 0.07, 0, 1))[None, :, None]; vv = np.arange(256) / 255
    base *= (1 - 0.18 * np.clip((0.12 - vv) / 0.12, 0, 1) - 0.12 * (np.abs(vv - 0.86) < 0.006))[:, None, None]
    put(x0, 256, clip(base))
# 512,256 256x256 : espada on ice, pulled square from the photo of the crates
src = Image.open(SRC + 'c_rt_espada.webp').convert('RGB'); w, h = src.size; sx, sy = w / 320, h / 307
q = [(70, 30), (72, 103), (290, 103), (262, 30)]; q = [c for p in q for c in (p[0] * sx, p[1] * sy)]
put(512, 256, np.asarray(src.transform((256, 256), Image.QUAD, q, Image.BICUBIC)))
# 768,256 256x128 : blue fish box side, moulded ribs and a hand hole ; 768,384 256x64 red and white board ; 768,448 128x64 kerb setts ; 896,448 128x64 galvanised
P = np.tile(rgb([22, 92, 172]), (128, 256, 1)) * (0.82 + 0.3 * noise(128, 256, 12, 6, 400))[..., None]
for x in range(0, 256, 32): P[14:114, x:x+3] *= 1.28; P[14:114, x+3:x+6] *= 0.72
P[:12] *= 1.22; P[12:15] *= 0.6; P[112:115] *= 0.6; P[34:52, 104:152] = rgb([6, 22, 44]); P[52:55, 104:152] *= 1.35
P = P * (1 - 0.35 * np.clip(noise(128, 256, 40, 20, 402) - 0.62, 0, 1)[..., None]) ; put(768, 256, clip(P))
Y, X = np.mgrid[0:64, 0:256]; s = ((X + Y) // 32) % 2; P = np.where(s[..., None] == 0, rgb([186, 34, 28]), rgb([226, 220, 208])) * (0.8 + 0.3 * noise(64, 256, 30, 8, 410))[..., None]
ch = noise(64, 256, 60, 16, 411) > 0.86; P[ch] = rgb([120, 100, 80]); put(768, 384, clip(P))
put(768, 448, clip(np.tile(rgb([92, 92, 96]), (64, 128, 1)) * (0.55 + 0.9 * (0.5 * noise(64, 128, 30, 15, 420) + 0.5 * noise(64, 128, 120, 60, 421)))[..., None]))
put(896, 448, clip(np.tile(rgb([150, 156, 158]), (64, 128, 1)) * (0.75 + 0.45 * noise(64, 128, 16, 8, 430))[..., None]))
# 0,512 1024x230 : the washing, straight from the photo with its own outline
wsh = Image.open(SRC + 'c_rt_washing.webp').convert('RGBA'); W, H = wsh.size; c = wsh.crop((int(W * .115), int(H * .11), int(W * .86), int(H * .83))); print('washing', c.size)
put(0, 512, np.asarray(c.resize((1024, 230), Image.LANCZOS)))
# 0,744 .. : eight bunches of flowers cut from the flower stall photo, 128x140 each
fs = Image.open(SRC + 'c_rt_flowerstall.webp').convert('RGBA'); k = fs.width / 420.0
B = [(38, 128, 156, 226), (120, 180, 190, 240), (192, 180, 262, 240), (258, 200, 330, 250), (34, 216, 128, 268), (206, 244, 290, 296), (280, 244, 350, 296), (330, 294, 402, 350)]
for i, b in enumerate(B):
    c = fs.crop([int(v * k) for v in b]); m = Image.new('L', c.size, 0); d = ImageDraw.Draw(m); d.ellipse((1, -c.height * .1, c.width - 2, c.height * 1.18), fill=255); m = m.filter(ImageFilter.GaussianBlur(2))
    a = np.asarray(c).copy(); a[..., 3] = np.minimum(a[..., 3], np.asarray(m)); put(i * 128, 744, np.asarray(Image.fromarray(a).resize((128, 140), Image.LANCZOS)))
# 0,884 128x128 dark green woven chair seat ; 128,884 table top ; 256,884 rope ; 384,884 plain white (tinted by the shape) ; 512,884 terracotta ; 640,884 hessian sack
Y, X = np.mgrid[0:128, 0:128]; wv = 0.6 + 0.4 * (np.sin(X * np.pi / 8) * np.sin(Y * np.pi / 8 + (X // 8 % 2) * np.pi)); put(0, 884, clip(rgb([40, 66, 54])[None, None] * (wv * (0.8 + 0.4 * noise(128, 128, 12, 12, 500)))[..., None]))
r = np.hypot(X - 63.5, Y - 63.5) / 63.5; P = grain(128, 128, [140, 98, 62], 510); P *= (0.6 + 0.4 * np.clip((np.abs((Y % 32) - 16) < 15).astype(np.float32), 0, 1))[..., None]; P *= (1 - 0.5 * (r > 0.94))[..., None]; put(128, 884, clip(P))
put(256, 884, clip(rgb([176, 146, 98])[None, None] * (0.65 + 0.35 * np.sin((X + Y) * np.pi / 6) + 0.2 * (noise(128, 128, 60, 60, 520) - 0.5))[..., None]))
put(384, 884, clip(np.full((128, 128, 3), 236, np.float32) * (0.93 + 0.12 * noise(128, 128, 9, 9, 530))[..., None]))
put(512, 884, clip(rgb([168, 88, 54])[None, None] * (0.75 + 0.45 * noise(128, 128, 14, 40, 540))[..., None]))
put(640, 884, clip(rgb([164, 134, 92])[None, None] * (0.7 + 0.3 * ((X // 3 + Y // 3) % 2) + 0.2 * (noise(128, 128, 20, 20, 550) - 0.5))[..., None]))
# 768,884 256x140 green bananas, from the barrow photo
bw0 = Image.open(SRC + 'c_rt_barrow.webp').convert('RGBA'); w, h = bw0.size; c = bw0.crop((int(w * .22), int(h * .10), int(w * .74), int(h * .44))); print('bananas', c.size)
a = np.asarray(c.convert('RGBA')).copy(); al = a[..., 3:].astype(np.float32) / 255; a = clip(a[..., :3] * al + np.array([34, 44, 14]) * (1 - al)); put(768, 884, np.asarray(Image.fromarray(a).resize((256, 140), Image.LANCZOS)))
# colour under the clear parts, so no light rim shows round the leaves
im = Image.fromarray(A); a = np.asarray(im).astype(np.float32); al = a[..., 3:] / 255; pm = Image.fromarray(clip(a[..., :3] * al)); wt = Image.fromarray(clip(al[..., 0] * 255)); bl = np.asarray(pm.filter(ImageFilter.GaussianBlur(6)), np.float32); bw = np.asarray(wt.filter(ImageFilter.GaussianBlur(6)), np.float32)[..., None] / 255
A[..., :3] = clip(a[..., :3] * al + (1 - al) * np.where(bw > 0.01, bl / np.maximum(bw, 0.01), 60)); Image.fromarray(A).save(T + 'props.webp', quality=88, method=6, exact=True); bg = Image.new('RGB', (S, S), (200, 60, 200)); im = Image.fromarray(A); bg.paste(im, (0, 0), im); bg.save('/tmp/props_atlas.jpg', quality=88)
