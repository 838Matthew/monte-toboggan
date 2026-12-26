"""The cardboard mask for a player's own face. python3 mask.py OLD_ART OUT_FRAME OUT_BLANK
Takes the drawn cardboard oval, leaves off the stick, cuts the hole wider so the face is large, and re-cuts every edge sharp at three times the size.
OUT_FRAME has an open hole (the photo goes behind it); OUT_BLANK is the same mask before a photo is chosen, with a face drawn on in felt pen."""
import sys, cv2, numpy as np
from PIL import Image
src = cv2.imread(sys.argv[1])[..., ::-1].astype(np.float32)  # the drawing on its magenta sheet, 2048 square
mag = np.clip((np.minimum(src[..., 0], src[..., 2]) - src[..., 1]) / 150, 0, 1); al0 = 1 - np.clip((mag - 0.25) / 0.5, 0, 1)
solid = cv2.inpaint(src.astype(np.uint8), ((al0 < 0.9) & (cv2.dilate((al0 > 0.9).astype(np.uint8), np.ones((9, 9))) > 0)).astype(np.uint8), 4, cv2.INPAINT_TELEA).astype(np.float32)
xs = np.nonzero((al0 > 0.5).sum(0) > 4)[0]; ys = np.nonzero((al0 > 0.5).sum(1) > 4)[0]; x0, y0, w0 = xs[0] - 4, ys[0] - 4, xs[-1] - xs[0] + 9
W, H = 480, round(480 * 184 / 167); cut = slice(y0, y0 + round(w0 * H / W)), slice(x0, x0 + w0)
big = cv2.resize(np.dstack([solid, al0 * 255]).astype(np.uint8)[cut], (2 * W, 2 * H), interpolation=cv2.INTER_AREA)
gap = (big[..., 3] < 200).astype(np.uint8); nl, lab, stat, _ = cv2.connectedComponentsWithStats(gap)
for l in range(1, nl):  # the two holes for the string
    if stat[l, 4] < 900 and 120 < stat[l, 0] < 2 * W - 120: big[lab == l] = (52, 34, 22, 255)
big[..., 2] = np.minimum(big[..., 2], big[..., 1]); big[..., 0] = np.minimum(big[..., 0], big[..., 1] * 1.45 + 12)  # no pink left at the edges
al = big[..., 3]; hard = (al > 128).astype(np.uint8)
body = cv2.morphologyEx(hard, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (61, 61)))
c0 = round(2 * np.nonzero(body[H])[0].mean()); M = np.float32([[-1, 0, c0], [0, 1, 0]]); body &= cv2.warpAffine(body, M, (2 * W, 2 * H), flags=cv2.INTER_NEAREST) | (np.arange(2 * H)[:, None] < 1.55 * H)  # the oval is even left and right, the stick is not
pts = cv2.approxPolyDP(max(cv2.findContours(body, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea), 7, True); pts = cv2.convexHull(pts)
poly = np.zeros_like(body); cv2.fillPoly(poly, [pts], 1)
hole = (cv2.distanceTransform(cv2.copyMakeBorder(poly, 9, 9, 9, 9, cv2.BORDER_CONSTANT), cv2.DIST_L2, 5)[9:-9, 9:-9] > 74).astype(np.uint8)
hp = cv2.approxPolyDP(max(cv2.findContours(hole, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea), 5, True)[:, 0].astype(np.float32)
rs = np.random.RandomState(3); hp += rs.uniform(-3, 3, hp.shape); hole = np.zeros_like(body); cv2.fillPoly(hole, [np.int32(hp)], 1)
rgb = big[..., :3].astype(np.float32); rgb += 0.35 * (rgb - cv2.GaussianBlur(rgb, (0, 0), 3))
d_in = cv2.distanceTransform(1 - hole, cv2.DIST_L2, 5)
edge = np.clip(1 - np.abs(d_in - 4) / 5, 0, 1)[..., None]; rgb = rgb * (1 - 0.62 * edge) + np.array([84, 56, 36], np.float32) * 0.62 * edge
lip = np.clip(1 - np.abs(d_in - 12) / 5, 0, 1)[..., None]; rgb = rgb * (1 - 0.35 * lip) + np.array([232, 204, 164], np.float32) * 0.35 * lip
soft = lambda m: cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.1)
A = np.clip((al.astype(np.float32) / 255 - 0.5) * 1.6 + 0.5, 0, 1); A = np.where(cv2.dilate(poly, np.ones((9, 9), np.uint8)) > 0, np.maximum(soft(poly), A * (1 - soft(poly))), A)
A[int(1.62 * H):] *= soft(poly)[int(1.62 * H):] > 0.02  # what is left of the stick
def save(rgb, A, f):
    o = np.dstack([np.clip(rgb, 0, 255), np.clip(A, 0, 1) * 255]).astype(np.uint8); pm = o.astype(np.float32); q = pm[..., 3:] / 255; pm[..., :3] *= q; s = cv2.resize(pm, (W, H), interpolation=cv2.INTER_AREA)
    s[..., :3] /= np.maximum(s[..., 3:] / 255, 1e-3); s[s[..., 3] < 1] = (150, 110, 70, 0); Image.fromarray(np.clip(s, 0, 255).astype(np.uint8)).save(f, quality=88, method=6); print(f, W, H)
save(rgb, A * (1 - soft(hole)), sys.argv[2])
print('hole in parts of the picture:', [[round(float(x) / (2 * W), 4), round(float(y) / (2 * H), 4)] for x, y in hp])
# before a photo is chosen: cream paper with a felt-pen face
paper = np.full_like(rgb, (240, 231, 214)); paper += cv2.GaussianBlur(rs.randn(2 * H, 2 * W).astype(np.float32), (0, 0), 1.6)[..., None] * 7
shade = np.clip(1 - cv2.distanceTransform(hole, cv2.DIST_L2, 5) / 26, 0, 1)[..., None]; paper *= 1 - 0.3 * shade
pen = np.zeros((2 * H, 2 * W), np.float32); x0, y0 = (hp.min(0) + hp.max(0)) / 2; s = hp[:, 0].ptp() if hasattr(hp, 'ptp') else np.ptp(hp[:, 0])
def line(P, w):
    P = np.array([[x0 + x * s, y0 + y * s] for x, y in P], np.float32); 
    for i in range(len(P) - 1): cv2.line(pen, tuple(np.int32(P[i])), tuple(np.int32(P[i + 1])), 1.0, int(w * (0.9 + 0.2 * rs.rand())), cv2.LINE_AA)
t = np.linspace(0.12, 0.88, 40) * np.pi; line([(-np.cos(q) * 0.27, 0.13 + np.sin(q) * 0.17) for q in t], 19)
for sx in (-1, 1): cv2.ellipse(pen, (int(x0 + sx * 0.17 * s), int(y0 - 0.16 * s)), (18, 32), 0, 0, 360, 1.0, -1, cv2.LINE_AA)
line([(-0.31, 0.155), (-0.23, 0.125)], 14); line([(0.31, 0.155), (0.23, 0.125)], 14)
pen = cv2.GaussianBlur(pen, (0, 0), 1.2)[..., None]; paper = paper * (1 - pen * 0.9) + np.array([38, 44, 66], np.float32) * pen * 0.9
h = soft(hole)[..., None]; save(rgb * (1 - h) + paper * h, A, sys.argv[3])
