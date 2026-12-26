"""Builds the game's sound files from public-domain recordings (freesound.org, all CC0, see audio/CREDITS.txt).
fx.mp3   short sounds of the ride, one after another; sea.mp3 the ones of the ending; a_*.mp3 endless loops.
A click at 0.1 s in fx and sea lets the game find out exactly how late the phone's decoder is. Where each sound sits is written to audio/fx.json, which build.py also copies into sounds.js.
python3 build.py RECORDINGS_DIR OUT_DIR"""
import sys, os, json, subprocess, numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt
SRC, OUT = sys.argv[1], sys.argv[2]; SR = 32000; rng = np.random.default_rng(11); C = json.load(open(SRC + '/credits.json')); USED = {}
def load(i, a=0, b=None, what='', sr=SR):
    USED.setdefault(i, set()).add(what); cmd = ['ffmpeg', '-v', 'error', '-i', f'{SRC}/{i}.mp3', '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32).astype(np.float64); return x[int(a * sr):int(b * sr) if b else None].copy()
def hp(x, f, sr=SR, n=4): return sosfiltfilt(butter(n // 2, f, 'hp', fs=sr, output='sos'), x)
def lp(x, f, sr=SR, n=4): return sosfiltfilt(butter(n // 2, f, 'lp', fs=sr, output='sos'), x)
def fade(x, a=0.004, b=0.05, sr=SR): x = x.copy(); n = min(int(a * sr), len(x)); m = min(int(b * sr), len(x)); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m) ** 1.6; return x
def loud(x, sr=SR):
    """level of the loud part: the mean over the loudest quarter of 30 ms blocks"""
    h = int(sr * 0.03); e = np.array([np.mean(x[k:k + h] ** 2) for k in range(0, max(1, len(x) - h), h)]); e = np.sort(e)[::-1]; return 10 * np.log10(e[:max(1, len(e) // 4)].mean() + 1e-12)
def level(x, db, sr=SR, pk=0.9):
    """brings the loud part to db and rounds off the peaks that would stick out"""
    x = x * 10 ** ((db - loud(x, sr)) / 20); return pk * np.tanh(x / pk)
def mix(*p):
    n = max(int(t * SR) + len(x) for t, x in p); y = np.zeros(n)
    for t, x in p: k = int(t * SR); y[k:k + len(x)] += x
    return y
def loop(x, L, sr, cross):
    """an endless loop of L seconds: its end runs into its beginning; a little of the beginning is added after the end, so it may be cut anywhere"""
    n, c = int(L * sr), int(cross * sr); y = x[:n + c].copy(); w = np.linspace(0, np.pi / 2, c); y[:c] = y[:c] * np.sin(w) + y[n:n + c] * np.cos(w); y = y[:n]; return np.concatenate([y, y[:int(0.3 * sr)]])
def grains(parts, L, sr, g=0.16, step=0.045, tilt=0.35):
    """a steady texture from a few seconds of real sound: many short pieces from random places, laid over each other"""
    n = int(L * sr); y = np.zeros(n); m = int(g * sr); w = np.hanning(m); k = 0
    while k < n:
        p = parts[rng.integers(len(parts))]; a = rng.integers(0, len(p) - m); s = p[a:a + m]; s = s / (np.sqrt(np.mean(s ** 2)) + 1e-6) * (1 + tilt * rng.normal()); i = (np.arange(m) + k) % n; y[i] += s * w; k += int(step * sr * rng.uniform(0.7, 1.3))
    return np.concatenate([y, y[:int(0.3 * sr)]])
def write(name, x, sr, kb):
    p = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', f'{kb}k', '-write_xing', '0', '-id3v2_version', '0', f'{OUT}/{name}.mp3'], input=x.astype(np.float32).tobytes()); print(name, round(len(x) / sr, 1), 's', os.path.getsize(f'{OUT}/{name}.mp3') // 1024, 'KB', 'peak', round(float(np.abs(x).max()), 2), 'loud', round(loud(x, sr), 1))
def bank(name, S, kb):
    y = np.zeros(int(0.35 * SR)); k = int(0.1 * SR); y[k:k + 6] = [0.9, -0.9, 0.7, -0.5, 0.3, -0.1]; M = {}
    for n, x in S: M[n] = [round(len(y) / SR, 4), round(len(x) / SR, 3)]; y = np.concatenate([y, x, np.zeros(int(0.12 * SR))])
    write(name, y, SR, kb); return M

F = []; A = lambda n, x, db=-15, a=0.003, b=0.08: F.append((n, level(fade(x, a, b), db)))
# knocks and breakages
A('crate1', load('667652', 0, 1.4, 'crates')); A('crate2', load('667653', 0, 0.7, 'crates')); A('knock1', load('667654', 0, 0.4, 'knocks')); A('knock2', load('667655', 0, 0.4, 'knocks')); A('crate3', load('856631', 0.31, 1.0, 'crates'))
A('bin1', hp(load('207508', 0.05, 0.85, 'dustbin'), 90)); A('bin2', load('827457', 0.02, 0.8, 'dustbin')); A('bin3', hp(load('44871', 0.03, 1.1, 'dustbin'), 120))
A('pot1', load('810043', 0.76, 1.95, 'flower pots')); A('pot2', load('566453', 0.08, 1.2, 'flower pots'))
# a heavy hit: a knock with weight under it
t = np.arange(int(0.34 * SR)) / SR; body = np.sin(2 * np.pi * (46 * t + 46 * (1 - np.exp(-t * 16)) / 16)) * np.exp(-t * 13)
k1, k2 = load('667654', 0, 0.4, 'knocks'), load('667655', 0, 0.4, 'knocks'); A('hit1', mix((0, body * 0.9), (0, lp(k1, 3800) * 1.0)), -13); A('hit2', mix((0, body * 0.9), (0.004, lp(k2, 3000) * 1.4)), -13)
A('land1', mix((0, body * 0.8), (0.0, lp(load('667655', 0.02, 0.36, 'landings'), 2400) * 1.2), (0.05, lp(load('514103', 7.76, 8.0, 'basket'), 5000) * 0.6)), -13); A('land2', mix((0, body * 0.8), (0.006, lp(load('667654', 0.02, 0.36, 'landings'), 2000) * 1.0), (0.06, load('514103', 13.6, 14.0, 'basket') * 0.8)), -13)
# the basket
for n, (a, b) in enumerate([(1.66, 2.45), (5.52, 6.3), (10.2, 10.8), (13.55, 14.1), (14.2, 14.65)]): A(f'creak{n + 1}', hp(load('514103', a, b, 'basket'), 160), -20, 0.02, 0.12)
for n, (a, b) in enumerate([(3.26, 4.1), (6.88, 7.7), (10.0, 10.56)]): A(f'scrape{n + 1}', hp(load('669466', a, b, 'runners on stone'), 120), -18, 0.03, 0.15)
# running men
for n, a in enumerate([2.755, 3.80, 4.13, 4.45, 5.055, 5.385]): A(f'step{n + 1}', hp(load('641385', a, a + 0.16, 'running feet'), 70), -17, 0.002, 0.06)
for n, a in enumerate([1.26, 3.39, 4.63, 6.82, 10.22, 11.4]): A(f'swish{n + 1}', load('427979', a, a + 0.42, 'swishes'), -20, 0.05, 0.12)
# people
A('cheer1', load('752709', 0, 3.0, 'cheers'), -17, 0.01, 0.6); A('cheer2', hp(load('863035', 0.05, 3.4, 'cheers'), 120), -17, 0.05, 0.8); A('clap', load('462362', 0.9, 3.2, 'applause'), -18, 0.03, 0.7); A('goal', hp(load('348978', 2.45, 6.2, 'goal'), 100), -16, 0.05, 1.2); A('laugh', hp(load('25296', 2.2, 4.9, 'laughter'), 150), -18, 0.2, 0.7)
# animals
A('hen1', load('424076', 0.08, 0.42, 'hens'), -17, 0.01, 0.04); A('hen2', load('424076', 0.48, 1.2, 'hens'), -17, 0.01, 0.04); A('hen3', load('424076', 3.14, 3.96, 'hens'), -17, 0.01, 0.04); A('squawk1', hp(load('494613', 0.34, 0.86, 'startled hens'), 250), -15, 0.01, 0.1); A('squawk2', hp(load('494613', 5.05, 6.0, 'startled hens'), 250), -15, 0.01, 0.1); A('squawk3', hp(load('494613', 7.55, 8.0, 'startled hens'), 250), -15, 0.01, 0.1)
A('dog1', load('484297', 0.56, 1.1, 'dogs')); A('dog2', load('630648', 0.70, 1.05, 'dogs')); A('goat', hp(load('677218', 0.42, 1.0, 'goats'), 200), -17, 0.02, 0.1); A('cat1', hp(load('508686', 0.19, 0.42, 'cats'), 250), -17, 0.01, 0.06); A('cat2', hp(load('508686', 1.02, 1.3, 'cats'), 250), -17, 0.01, 0.06)
A('wings1', hp(load('405552', 0, 0.68, 'wings'), 150), -18, 0.01, 0.1); A('wings2', hp(load('244982', 0, 0.85, 'wings'), 150), -18, 0.01, 0.1)
# road
A('horn1', load('164625', 0.37, 0.72, 'car horns'), -16, 0.01, 0.12); A('horn2', load('436589', 0.0, 0.7, 'car horns'), -16, 0.01, 0.08); A('scooter', load('509522', 1.6, 6.2, 'scooters'), -18, 0.6, 1.6); A('kick', load('555042', 0.0, 0.14, 'football'), -13, 0.003, 0.04)
# coins and buttons
A('coins', load('223343', 0.09, 0.62, 'coins'), -18, 0.004, 0.1); A('click1', load('878238', 0, 0.2, 'buttons'), -20, 0.001, 0.05); A('click2', load('840321', 0.004, 0.12, 'buttons'), -20, 0.001, 0.04)
# the town: bells of a church in Porto, one struck slowly in Belmonte; gulls; Madeira's own robin and chaffinch
A('bells', hp(load('643878', 0, 8.6, 'church bells'), 140), -20, 0.01, 3.2); A('toll', hp(load('266499', 0.3, 5.6, 'church bells'), 90), -20, 0.01, 2.0); A('gull1', hp(load('699979', 0.45, 3.6, 'gulls'), 500), -21, 0.05, 0.4); A('gull2', hp(load('450529', 8.4, 11.6, 'gulls'), 600), -22, 0.2, 0.6)
A('robin1', hp(load('725055', 4.65, 7.0, 'Madeiran robin'), 1200), -22, 0.03, 0.3); A('robin2', hp(load('725055', 12.9, 15.0, 'Madeiran robin'), 1200), -22, 0.03, 0.3); A('finch', hp(load('725051', 5.35, 8.3, 'Madeiran chaffinch'), 1200), -22, 0.05, 0.3)
FX = bank('fx', F, 80)
# the ending and the fireworks
F = []; A('splash', mix((0, load('442773', 0, 2.15, 'the splash')), (0.0, load('529794', 0.15, 2.6, 'the splash') * 1.2)), -12, 0.003, 0.8); A('splash2', load('529794', 0.15, 2.3, 'the splash'), -16, 0.003, 0.6); A('sink', load('852167', 0.25, 5.2, 'going under'), -16, 0.05, 1.4); A('bubbles', hp(load('539823', 0.28, 4.4, 'bubbles'), 120), -19, 0.05, 0.6)
A('boom1', load('552699', 0, 3.2, 'fireworks'), -13, 0.001, 1.4); A('boom2', load('455453', 3.52, 6.2, 'fireworks'), -14, 0.001, 1.2); A('boom3', load('552403', 7.95, 10.6, 'fireworks'), -14, 0.001, 1.2); A('oooh', hp(load('141253', 8.6, 13.4, 'the crowd at the fireworks'), 180), -19, 0.8, 1.6)
SEA = bank('sea', F, 80)
# endless loops
Q = 24000
sc = [hp(load('669466', a, b, 'runners on stone', Q), 180, Q) for a, b in [(3.35, 4.55), (6.95, 7.65), (8.65, 9.05), (10.05, 10.5)]]; write('a_slide', level(lp(grains(sc, 5, Q, 0.22, 0.05, 0.25), 9000, Q), -20, Q), Q, 56)
rt = [hp(load('193598', 0.3, 9.2, 'rattle', Q), 90, Q)]; wc = [hp(load('518790', a, b, 'rattle', Q), 60, Q) for a, b in [(6.2, 9.6), (11.2, 12.4), (15.5, 17.0)]]; r1, r2 = grains(rt, 5, Q, 0.3, 0.09, 0.4), grains(wc, 5, Q, 0.3, 0.08, 0.5); write('a_rattle', level(lp(r1 / r1.std() * 0.35 + r2 / r2.std(), 7000, Q), -20, Q), Q, 56)
write('a_town', level(loop(hp(load('725605', 0.2, None, 'people in the street', Q), 110, Q), 15, Q, 2), -25, Q), Q, 56)
write('a_market', level(loop(hp(load('678412', 5.2, 21.4, 'a Portuguese market', Q), 110, Q), 14, Q, 1.6), -22, Q), Q, 56)
h = loop(hp(load('395802', 0.8, 19.9, 'the harbour', Q), 80, Q), 14, Q, 3); write('a_sea', level(h, -24, Q), Q, 56)
write('a_night', level(loop(load('167304', 0, 16, 'crickets', Q), 12, Q, 2), -27, Q), Q, 48)
write('a_under', level(loop(lp(load('504641', 0, 17, 'under the sea', Q), 1800, Q), 14, Q, 2), -20, Q), Q, 48)
json.dump({'fx': FX, 'sea': SEA}, open(OUT + '/fx.json', 'w'), separators=(',', ':'))
with open(OUT + '/CREDITS.txt', 'w') as f:
    f.write('Sounds in Monte Toboggan Run\n\nReal recordings from freesound.org, every one released by its maker into the public domain (Creative Commons Zero 1.0). With thanks to:\n\n')
    for i, w in USED.items(): f.write(f"{', '.join(sorted(x for x in w if x))}: \"{C[i][0].rsplit(' by ', 1)[0]}\" by {C[i][1]}  {C[i][2]}\n")
print(len(USED), 'recordings')
