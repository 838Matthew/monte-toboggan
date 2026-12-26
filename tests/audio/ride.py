"""python3 ride.py OUT: the recording of ride.js as a picture (whole mix, music, effects with names) and in numbers"""
import json, sys, numpy as np, cv2
from scipy.signal import lfilter, stft
O = sys.argv[1]; J = json.load(open(O + '.json')); sr = J['sr']; x = np.fromfile(O + '.raw', np.int16).reshape(-1, 6).astype(np.float32) / 32768
def kw(y):  # K-weighting (BS.1770), good enough at 44.1 and 48 kHz
    y = lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585], y, axis=0); return lfilter([1, -2, 1], [1, -1.99004745483398, 0.99007225036621], y, axis=0)
def short(y, w=0.4, h=0.1):  # loudness every tenth of a second
    e = (kw(y) ** 2).sum(1); c = np.concatenate([[0], np.cumsum(e)]); n, m = int(w * sr), int(h * sr); i = np.arange(0, len(y) - n, m); return -0.691 + 10 * np.log10((c[i + n] - c[i]) / n + 1e-9)
def gated(l): a = l[l > -70]; g = 10 * np.log10(np.mean(10 ** (a / 10))) - 10 if len(a) else -99; a = a[a > g]; return 10 * np.log10(np.mean(10 ** (a / 10))) if len(a) else -99
mix, mu, fx = short(x[:, 0:2]), short(x[:, 2:4]), short(x[:, 4:6])
print('seconds %.0f  loudness: mix %.1f  music %.1f  effects %.1f LUFS; effects p50 %.1f p95 %.1f max %.1f; peak mix %.2f fx %.2f; clipped %d' % (len(x) / sr, gated(mix), gated(mu), gated(fx), np.percentile(fx, 50), np.percentile(fx, 95), fx.max(), abs(x[:, :2]).max(), abs(x[:, 4:]).max(), (abs(x[:, 0]) > 0.999).sum()))
C = {}
for t, n, v, s, p in J['ev']: C[n.rstrip('0123456789') if n[0] != '#' else '#notes'] = C.get(n if n[0] != '#' else '#notes', 0) + 1
print(C)
# how loud each named sound stands out: effects 0.25 s after it against just before it
H = 150; T = min(len(x) / sr, float(sys.argv[2]) if len(sys.argv) > 2 else 60); PX = 26; Wd = int(T * PX); im = []
for a in (0, 4):
    f, t, Z = stft(x[:int(T * sr), a:a + 2].mean(1), sr, nperseg=2048, noverlap=2048 - 512); D = 20 * np.log10(abs(Z) + 1e-6); fr = np.geomspace(60, 14000, H); D = D[np.clip(np.searchsorted(f, fr), 0, len(f) - 1)][::-1]; g = np.clip((D + 95) / 70 * 255, 0, 255).astype(np.uint8); im += [cv2.applyColorMap(cv2.resize(g, (Wd, H), interpolation=cv2.INTER_AREA), cv2.COLORMAP_INFERNO)]
L = np.full((110, Wd, 3), 30, np.uint8)
for l, c in ((mu, (220, 160, 60)), (fx, (80, 120, 255)), (mix, (230, 230, 230))):
    p = [(int(i * 0.1 * PX), int(np.clip(-l[i] * 2 - 10, 0, 109))) for i in range(min(len(l), int(T * 10)))]; cv2.polylines(L, [np.array(p)], False, c, 1, cv2.LINE_AA)
N = np.full((130, Wd, 3), 20, np.uint8); row = [0] * 9; last = ''
for t, n, v, s, p in sorted(J['ev']):
    if n[0] == '#': cv2.circle(N, (int(t * PX), 124), 2, (90, 220, 160), -1); continue
    if n in ('step', 'click', 'scrape'): cv2.circle(N, (int(t * PX), 117), 2, (160, 160, 160), -1); continue
    k = next((i for i in range(9) if row[i] < t * PX), 0); cv2.putText(N, f'{n} {v}', (int(t * PX), 11 + k * 12), 0, 0.33, (240, 240, 240), 1, cv2.LINE_AA); row[k] = t * PX + 8 * len(n) + 26
S = np.vstack([im[0], L, im[1], N]); n = 1500; rows = [S[:, i:i + n] for i in range(0, Wd, n)]; rows[-1] = np.pad(rows[-1], ((0, 8), (0, n - rows[-1].shape[1]), (0, 0))); rows = [np.pad(r, ((0, 8), (0, 0), (0, 0))) if r.shape[0] == S.shape[0] else r for r in rows]; cv2.imwrite(O + '.jpg', np.vstack(rows), [1, 88])
