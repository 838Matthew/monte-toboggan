"""The riders' own voices: a yell for a fall, a whoop for a jump, a laugh, an oof. Public-domain recordings from freesound.org like the rest (build.py). Makes audio/vox.mp3, adds it to fx.json and its makers to CREDITS.txt.
python3 voices.py RECORDINGS_DIR AUDIO_DIR"""
import os
exec(open(os.path.dirname(os.path.abspath(__file__)) + '/build.py').read().split('\nF = []; A = lambda')[0])
F = []; A = lambda n, x, db=-16, a=0.01, b=0.1: F.append((n, level(fade(x, a, b), db)))
# m: men, f: women
A('yellm1', hp(load('675812', 0.5, 2.72, 'yells'), 120), b=0.35); A('yellm2', hp(load('675812', 6.62, 8.55, 'yells'), 120), b=0.35)
A('yellf1', hp(load('577972', 0.0, 1.459, 'yells'), 180), b=0.3)
A('woom1', hp(load('557125', 0.06, 0.95, 'whoops'), 140), b=0.25); A('woom2', hp(load('468898', 0.1, 1.62, 'whoops'), 140), a=0.03, b=0.2)
A('woof1', hp(load('801291', 0.0, 0.62, 'whoops'), 180), b=0.12); A('woof2', hp(load('846150', 0.17, 1.5, 'whoops'), 180), a=0.02, b=0.2)
A('oof1', load('818199', 0, 0.28, 'groans'), b=0.06); A('oof2', load('800984', 0, 0.4, 'groans'), b=0.12)
A('ham', hp(load('536811', 0.1, 1.45, 'laughter'), 100), b=0.1); A('haf', hp(load('468514', 0.72, 2.32, 'laughter'), 200), a=0.03, b=0.12)
T = json.load(open(OUT + '/fx.json')); T['vox'] = bank('vox', F, 64); json.dump(T, open(OUT + '/fx.json', 'w'), separators=(',', ':'))
t = open(OUT + '/CREDITS.txt').read(); new = [f"{', '.join(sorted(w))}: \"{C[i][0].rsplit(' by ', 1)[0]}\" by {C[i][1]}  {C[i][2]}\n" for i, w in USED.items() if C[i][2] not in t]
if new: open(OUT + '/CREDITS.txt', 'w').write(t.rstrip('\n') + '\n' + ''.join(new))
print(T['vox'], os.path.getsize(OUT + '/vox.mp3'))
