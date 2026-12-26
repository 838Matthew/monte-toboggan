"""checks the recording of bank.js: which take each sound was, how well it matches its file, and how many milliseconds late or early it starts"""
import json, subprocess, numpy as np, os
from scipy.signal import fftconvolve
A = os.path.dirname(os.path.abspath(__file__)) + '/../../descida/audio/'; Js = [json.load(open(f'/tmp/au/bank{q}.json')) for q in (0, 1)]; sr = Js[0]['sr']; T = json.load(open(A + 'fx.json')); X = [np.fromfile(f'/tmp/au/bank{q}.raw', np.int16).astype(np.float32) / 32768 for q in (0, 1)]
B = {}
for q in T:
    y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', A + q + '.mp3', '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); k = np.argmax(abs(y[:int(0.3 * sr)])); off = k / sr - 0.1
    for n, (a, d) in T[q].items(): B[n] = y[int((a + off) * sr):int((a + off + min(d, 1)) * sr)]
first = None; got = {}; bad = 0; lag0 = []
for x, k, t, mx in [(X[q], *e) for q in (0, 1) for e in Js[q]['L']]:
    best = (0, '', 0); i = int((t + 0.27) * sr); w = x[i:i + int(0.34 * sr)]
    for n, y in B.items():
        if n.rstrip('0123456789') != k: continue
        m = min(len(y), int(0.28 * sr)); r = fftconvolve(w, y[:m][::-1], 'valid'); q = np.concatenate([[0], np.cumsum(w.astype(np.float64) ** 2)]); e = q[m:] - q[:-m]; c = r / np.sqrt(np.maximum(e, 1e-9) * (y[:m] ** 2).sum() + 1e-9); j = np.argmax(c)
        if c[j] > best[0]: best = (float(c[j]), n, j / sr)
    lag0.append(best[2]); got.setdefault(best[1], []).append((round(best[0], 3), best[2]))
m = np.median(lag0)
for n in B:
    if n not in got: print('never played', n); bad += 1; continue
    c = min(g[0] for g in got[n]); l = max(abs(g[1] - m) for g in got[n]) * 1000
    if c < 0.75 or l > 3: print('look at', n, got[n]); bad += 1
print(len(got), 'of', len(B), 'takes heard,', bad, 'to look at; start spread', round(float(np.std(lag0)) * 1000, 2), 'ms')
# the endless ones: what comes after the end of a loop must be what came after its start
for n, L in dict(a_slide=5, a_rattle=5, a_town=15, a_market=14, a_sea=14, a_night=12, a_under=14).items():
    y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', A + n + '.mp3', '-ac', '1', '-ar', '24000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); a, b = y[2400:2400 + 3600], y[2400 + L * 24000:2400 + L * 24000 + 3600]; print(n, 'seconds %.2f' % (len(y) / 24000), 'join %.3f' % np.corrcoef(a, b)[0, 1])
