# mk.py MEDLEY.wav OUTDIR : cuts the five pieces of the Gemini medley to the five falls, so that their hits land on the moments of the sketch (times in descida/falls.js, T).
# A piece is (where in the sketch, from, to in the medley, fade in, fade out, gain, tempo, ring): ring = seconds of room after a hard stop. python3 -I mk.py m.wav out
import sys, wave, subprocess, os, numpy as np
src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True)
w = wave.open(src); sr = w.getframerate(); X = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).astype(np.float32) / 32768
rng = np.random.default_rng(3)
def room(y, sec):  # the room after the last note, so that a cut is a stop and not a hole
    n = int(sec * sr); t = np.arange(n) / sr; h = rng.standard_normal((n, 2)).astype(np.float32) * np.exp(-t * 6.5 / sec)[:, None]; h[: int(0.004 * sr)] = 0
    k = min(len(y), int(0.3 * sr)); N = 1 << int(np.ceil(np.log2(k + n))); z = np.fft.irfft(np.fft.rfft(y[-k:], N, axis=0) * np.fft.rfft(h, N, axis=0), N, axis=0)[: k + n]
    z *= 0.34 * np.sqrt((y[-k:] ** 2).mean()) / (np.sqrt((z[k:k + n // 4] ** 2).mean()) + 1e-6); return z, k
def tempo(y, r):
    if r == 1: return y
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '2', '-i', '-', '-af', f'atempo={r}', '-f', 'f32le', '-'], input=y.astype(np.float32).tobytes(), stdout=subprocess.PIPE, check=True); return np.frombuffer(p.stdout, np.float32).reshape(-1, 2)
def winddown(y, sec):  # the record player is switched off
    n = int(sec * sr); t = np.linspace(0, 1, n); pos = len(y) + np.cumsum((1 - t) ** 1.3)
    return pos
def mix(name, L, end, stop=None):
    y = np.zeros((int((end + 0.6) * sr), 2), np.float32)
    for at, a, b, fi, fo, g, r, ring in L:
        extra = 0.5 if stop and stop[0] == at else 0
        s = tempo(X[int(a * sr): int((b + extra) * sr)], r).copy()
        if extra:
            n0 = int((b - a) / r * sr); n = int(stop[1] * sr); pos = n0 + np.cumsum((1 - np.linspace(0, 1, n)) ** 1.2); i = np.clip(pos.astype(int), 0, len(s) - 2); f = (pos - i)[:, None]; q = s[i] * (1 - f) + s[i + 1] * f; q *= (1 - np.linspace(0, 1, n) ** 3)[:, None]; s = np.concatenate([s[:n0], q])
        n = int(fi * sr); s[:n] *= np.linspace(0, 1, n)[:, None] ** 0.5 if n else 1; n = int(fo * sr)
        if n: s[-n:] *= np.linspace(1, 0, n)[:, None] ** 0.8
        i = int(at * sr); e = min(len(y), i + len(s)); y[i:e] += g * s[: e - i]
        if ring:
            z, k = room(s[:-n] if n else s, ring); i = i + len(s) - n - k; e = min(len(y), i + len(z)); y[i:e] += g * z[: e - i]
    n = int(0.5 * sr); y[-n:] *= np.linspace(1, 0, n)[:, None]; first = min(p[0] for p in L); y = y[int(first * sr):]
    p = f'{out}/{name}.wav'; k = wave.open(p, 'wb'); k.setnchannels(2); k.setsampwidth(2); k.setframerate(sr); pk = np.abs(y).max(); y = y * min(1, 0.97 / pk); k.writeframes((y * 32767).astype(np.int16).tobytes()); k.close()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', p, '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11:linear=true', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '96k', f'{out}/{name}.mp3'], check=True); print(name, 'begins at', round(first, 3), 'length', round(len(y) / sr, 2), 'peak', round(float(pk), 2), os.path.getsize(f'{out}/{name}.mp3') // 1000, 'KB')
O = -1.31
mix('f1', [(2.985 + O, 2.985, 7.21, 0.01, 0.05, 1, 1, 0.5), (6.2, 7.285, 7.985, 0.004, 0.03, 1, 1, 0.9)], 7.6)
r = 1.25  # five bars of the medley (0.955 s each) in five bars of the sketch (0.764 s)
mix('f2', [(0.95 - 0.955 / r, 30.05, 35.78, 0.08, 0.02, 0.95, r, 0), (4.77, 57.955, 58.69, 0.004, 0.12, 1.05, 1, 0.8), (6.63, 59.655, 60.2, 0.004, 0.1, 1, 1, 0.7), (8.27, 60.212, 61.5, 0.004, 0.4, 1.05, 1, 0)], 9.3)
mix('f3', [(1.9, 62.595, 64.95, 0.005, 0.02, 1.25, 1, 0.35), (5.12, 79.005, 79.9, 0.005, 0.02, 1, 1, 0.4), (7.1, 94.31, 95.9, 0.004, 0.5, 1, 1, 0)], 8.4)
mix('f5', [(1.48, 95.97, 99.24, 0.05, 0, 1.1, 1, 0), (8.0, 121.24, 122.66, 0.03, 0.2, 1.2, 1, 1.0)], 9.9, (1.48, 0.55))
mix('f7', [(0.36, 129.81, 132.36, 0.005, 0.02, 1, 1, 0.5), (3.62, 156.31, 157.09, 0.004, 0.02, 1, 1, 0), (4.41, 159.13, 159.85, 0.004, 0.3, 1.1, 1, 0.6), (6.5, 153.7, 155.94, 0.02, 0.01, 1, 1, 0), (8.74, 156.31, 156.59, 0.004, 0.04, 1.1, 1, 0.9)], 9.8)
