"""python3 cushions.py SHEET.png GEO.npz: says again which parts of the toboggan's paint sheet are cushion (textures/rm_tob.webp).
Goes triangle by triangle: pale cloth inside the space where the cushions lie is cushion, everything outside that space is wicker,
so no wicker colour runs along the seams, no cushion colour on the ropes. GEO: V = x y z u v per corner in the toboggan's own metres, F = triangles."""
import cv2, numpy as np, sys, os, subprocess
R = os.path.dirname(os.path.abspath(__file__)) + '/../../descida/textures/rm_tob.webp'; N = 1024
s = cv2.resize(cv2.imread(sys.argv[1]), (N, N), interpolation=cv2.INTER_AREA); m = np.round(cv2.imread(R)[:, :, 0] / 60).astype(np.uint8); g = np.load(sys.argv[2]); V, F = g['V'], g['F']
h = cv2.cvtColor(cv2.GaussianBlur(s, (3, 3), 0), cv2.COLOR_BGR2HSV); C = V[F].mean(1); box = (np.abs(C[:, 0]) < 0.478) & (C[:, 1] > 0.5) & (C[:, 1] < 1.09) & (C[:, 2] > -0.985) & (C[:, 2] < 0.12)
T = (V[F][:, :, 3:5] % 1.0001 * N); inside = np.zeros((N, N), np.uint8); outside = np.zeros((N, N), np.uint8)
for t, b in zip(np.round(T * 16).astype(np.int32), box): cv2.fillConvexPoly(inside if b else outside, t, 1, shift=4)
cloth = ((h[:, :, 1] < 84) & (h[:, :, 2] > 88)).astype(np.uint8); n0 = int((m == 2).sum())
c = ((inside == 1) & (cloth == 1)).astype(np.uint8); c = cv2.morphologyEx(cv2.morphologyEx(c, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)), cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)) & inside
c |= ((m == 2) & (inside == 1)).astype(np.uint8); q, L, st, _ = cv2.connectedComponentsWithStats(c); c = (st[:, 4] > 120)[L].astype(np.uint8) & (L > 0)
w = cv2.dilate(c, np.ones((5, 5), np.uint8)) & (1 - outside) & (1 - (inside & (1 - c))); m[(m == 2)] = 1; m[(c | w) == 1] = 2; print('cushion', n0, 'to', int((m == 2).sum()))
cv2.imwrite('/tmp/rm_tob.png', cv2.merge([m * 60] * 3)); subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', '/tmp/rm_tob.png', '-c:v', 'libwebp', '-lossless', '1', '-pix_fmt', 'bgra', R], check=True); b = np.round(cv2.imread(R)[:, :, 0] / 60); print('saved', os.path.getsize(R), 'bytes, same', float((b == m).mean()))
