"""Compares a recording of the sound desk with the song file: every half second the piece must sit at the same distance from the file, or something was left out, doubled or joined badly."""
import sys, subprocess, numpy as np
i, sr = sys.argv[1], int(sys.argv[2]); R = np.fromfile(f'/tmp/au/rec{i}.raw', np.int16).astype(np.float32) / 32767
r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'/tmp/w63/descida/audio/s{i}.mp3', '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout; M = np.frombuffer(r, np.float32)
W = 8192; n = 1 << 23; F = np.fft.rfft(M, n); E = np.cumsum(np.r_[0, M ** 2]); out = []
for a in range(0, len(R) - W, sr // 2):
    x = R[a:a + W]; e = (x ** 2).sum()
    if e < 1e-3: continue
    c = np.fft.irfft(F * np.conj(np.fft.rfft(x, n)), n)[:len(M) - W]; k = int(np.argmax(c)); out.append((round(a / sr, 1), k - a, round(float(c[k] / np.sqrt(e * (E[k + W] - E[k]) + 1e-9)), 4)))
b = np.median([o[1] for o in out]); bad = [o for o in out if abs(o[1] - b) > 1 or o[2] < 0.98]; print('song', i, 'pieces', len(out), 'distance', b, 'lowest match', min(o[2] for o in out), 'odd', bad[:8])
