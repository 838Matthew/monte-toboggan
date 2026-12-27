"""The house fronts from Matthew's Gemini photos (27 Dec): cuts each photo to the house itself, writes the pictures for day and night
and descida/fronts.js, which holds where every window, door, sign and balcony is.
    python3 -I fronts.py PHOTOS GAME          PHOTOS = folder with cottage.jpg ... (1728 x 2304), GAME = descida
All positions below are dots of the photo. Windows: [left, right, top, bottom] + what they are:
  w window or shutters (gets a stone sill)   d door (gets a step)   s shop front or shop window that reaches the ground (no step)   b box: a sign, a letter box, a shop window with its own sill"""
import sys, json, os
import numpy as np, cv2
from PIL import Image
PH, GA = sys.argv[1], sys.argv[2]
TW, TH = 1152, 1536
PAD = 70   # the last quarter of a metre of every wall is under the pavement
# name: crop left, top, right, ground line; plaster of the gables (0 white, 1 blue, 2 rose, 3 yellow, 4 pale green); stretch; corner stones (1 = always, dark like the photo's; 0 = none); top of the base course; windows; balconies; shop glass for the night
F = {
 'cottage':  dict(c=(0, 215, 1728, 2170), g=0, q=None, b=2060, w=[(172, 470, 522, 982, 'w'), (1256, 1551, 522, 982, 'w'), (50, 587, 1450, 1882, 'w'), (1141, 1679, 1450, 1882, 'w'), (699, 1027, 1446, 2170, 'd')], t=[0, ['w', 1, .9, .7], ['w', .98, .82, .76]]),
 'maize':    dict(c=(0, 100, 1728, 2180), g=3, q=1, b=2030, w=[(1243, 1508, 618, 1038, 'w'), (220, 482, 1528, 1938, 'w'), (1246, 1508, 1528, 1938, 'w'), (718, 1010, 1532, 2180, 'd')], wood=[(140, 1095, 340, 520, 955, 1235, 1335)]),
 'basalt':   dict(c=(0, 380, 1728, 2065), g=3, q=0, b=0, w=[(202, 415, 1342, 1672, 'w'), (1318, 1527, 1342, 1672, 'w'), (698, 1032, 1340, 2065, 'd')]),
 'mercearia':dict(c=(0, 60, 1728, 2172), g=0, q=None, b=1925, w=[(330, 652, 358, 890, 'w'), (1074, 1396, 358, 890, 'w'), (145, 1585, 1487, 2172, 's'), (345, 1385, 1335, 1472, 'b')], n=[(360, 1030, 1495, 2165)]),
 'rosebou':  dict(c=(0, 290, 1728, 2190), g=2, q=None, b=2095, w=[(408, 664, 600, 1040, 'w'), (1064, 1325, 600, 1040, 'w'), (1238, 1484, 1530, 1945, 'w'), (709, 1020, 1530, 2190, 'd')]),
 'cobalt':   dict(c=(0, 180, 1728, 2150), g=0, q=1, b=2005, w=[(250, 777, 506, 926, 'w'), (947, 1478, 506, 926, 'w'), (1245, 1488, 1442, 1846, 'w'), (700, 1026, 1442, 2150, 'd')]),
 'bordados': dict(c=(58, 300, 1668, 2190), g=0, q=0, b=2020, w=[(346, 640, 523, 973, 'w'), (1088, 1380, 523, 973, 'w'), (210, 617, 1458, 2000, 'b'), (1114, 1517, 1458, 2000, 'b'), (699, 1026, 1458, 2190, 's'), (518, 1210, 1262, 1378, 'b')], t=[0, ['w', 1, .9, .72]], n=[(222, 605, 1475, 1985), (1126, 1505, 1475, 1985), (730, 1000, 1480, 1960)]),
 'vimes':    dict(c=(0, 0, 1728, 2095), g=0, q=0, b=1895, w=[(344, 640, 375, 800, 'w'), (1086, 1384, 375, 800, 'w'), (655, 1070, 1258, 1372, 'b')], n=[(695, 1045, 1395, 2090)]),
 'poncha':   dict(c=(62, 285, 1668, 2097), g=0, q=0, b=1910, w=[(375, 642, 465, 857, 'w'), (1088, 1355, 465, 857, 'w'), (128, 1598, 1088, 2097, 's')], n=[(236, 598, 1315, 1890), (715, 1015, 1318, 1440)]),
 'correios': dict(c=(0, 268, 1728, 2165), g=4, q=1, b=2020, w=[(235, 768, 506, 945, 'w'), (957, 1494, 506, 945, 'w'), (957, 1494, 1434, 1885, 'w'), (343, 688, 1424, 2165, 'd'), (165, 272, 1764, 2015, 'b'), (755, 862, 1764, 2015, 'b'), (322, 702, 1262, 1358, 'b')]),
 'sky4':     dict(s=1, c=(0, 172, 1728, 2218), g=1, q=1, b=2120, k=1.13, w=[(308, 481, 249, 505, 'w'), (775, 949, 249, 505, 'w'), (1245, 1419, 249, 505, 'w'), (308, 481, 711, 1085, 'b'), (775, 949, 711, 1085, 'b'), (1245, 1419, 711, 1085, 'b'), (231, 549, 1242, 1635, 'b'), (703, 1022, 1242, 1635, 'b'), (1177, 1497, 1242, 1635, 'b'), (308, 481, 1778, 2068, 'w'), (1245, 1419, 1778, 2068, 'w'), (753, 976, 1778, 2218, 'd')],
                  iron_su=0, iron=[(200, 557, 940, 1085, 1145), (690, 1037, 940, 1085, 1145), (1170, 1526, 940, 1085, 1145), (200, 563, 1492, 1635, 1682), (687, 1041, 1492, 1635, 1682), (1165, 1528, 1492, 1635, 1682)]),
 'salmon':   dict(s=1, c=(0, 215, 1728, 2185), g=2, q=1, b=2055, w=[(265, 478, 321, 641, 'w'), (757, 971, 321, 641, 'w'), (1251, 1466, 321, 641, 'w'), (255, 487, 966, 1473, 'w'), (749, 979, 966, 1473, 'w'), (1242, 1474, 966, 1473, 'w'), (243, 518, 1757, 2185, 's'), (724, 1003, 1757, 2185, 's'), (1212, 1488, 1757, 2185, 's')]),
 'tiles':    dict(s=1, c=(0, 253, 1728, 2210), g=1, q=1, b=2130, w=[(266, 479, 357, 672, 'w'), (757, 970, 357, 672, 'w'), (1246, 1458, 357, 672, 'w'), (258, 489, 989, 1480, 'b'), (747, 978, 989, 1480, 'b'), (1234, 1466, 989, 1480, 'b'), (266, 489, 1688, 2053, 'w'), (1238, 1460, 1688, 2053, 'w'), (730, 996, 1688, 2210, 'd')],
                  iron_su=36, iron=[(184, 551, 1298, 1480, 1528), (684, 1042, 1298, 1480, 1528), (1174, 1540, 1298, 1480, 1528)]),
 'barber':   dict(c=(0, 315, 1728, 2183), g=0, q=1, b=2025, w=[(355, 651, 452, 918, 'w'), (1075, 1370, 452, 918, 'w'), (312, 973, 1420, 2183, 's'), (1078, 1416, 1420, 2183, 's'), (245, 1482, 1212, 1345, 'b')], t=[0, ['w', .88, .93, .95]], n=[(345, 940, 1450, 1990), (1105, 1380, 1450, 1975)]),
 'books':    dict(c=(0, 290, 1728, 2140), g=0, q=1, b=1980, w=[(360, 664, 428, 907, 'w'), (1064, 1370, 428, 907, 'w'), (262, 1464, 1406, 2140, 's'), (197, 1530, 1225, 1343, 'b')], t=[0, ['w', 1, .88, .7]], n=[(292, 618, 1438, 1950), (1108, 1436, 1438, 1950), (745, 982, 1460, 1935)]),
 'pastry':   dict(c=(0, 275, 1728, 2155), g=3, q=1, b=2000, w=[(238, 795, 504, 970, 'w'), (935, 1492, 504, 970, 'w'), (330, 1392, 1420, 2155, 's'), (262, 1460, 1262, 1412, 'b')], n=[(355, 985, 1448, 1975), (1060, 1370, 1448, 1970)]),
 'hats':     dict(c=(0, 296, 1728, 2165), g=3, q=1, b=2000, w=[(230, 787, 507, 985, 'w'), (940, 1499, 507, 985, 'w'), (325, 644, 1442, 2165, 's'), (1082, 1400, 1442, 2165, 's'), (715, 1012, 1442, 2165, 's'), (265, 1462, 1290, 1372, 'b')], n=[(345, 630, 1460, 1990), (1098, 1378, 1460, 1990), (740, 985, 1470, 1960)]),
 'fado':     dict(c=(0, 280, 1728, 2110), g=0, q=1, b=1955, w=[(362, 660, 452, 925, 'w'), (1068, 1367, 452, 925, 'w'), (190, 458, 1422, 1892, 'w'), (660, 1070, 1422, 2110, 'd'), (1272, 1524, 1430, 2105, 'd'), (632, 1098, 1232, 1322, 'b')], t=[0, ['w', .97, .84, .78]], n=[(205, 450, 1435, 1880)]),
 'pharm':    dict(c=(0, 294, 1728, 2122), g=0, q=1, b=1990, w=[(336, 748, 472, 956, 'w'), (977, 1390, 472, 956, 'w'), (290, 560, 1425, 1970, 'b'), (1168, 1437, 1425, 1970, 'b'), (720, 1000, 1425, 2122, 'd'), (600, 1132, 1208, 1350, 'b')], n=[(305, 548, 1445, 1960), (1182, 1424, 1445, 1960), (745, 980, 1450, 1910)]),
}
out = {}
ONLY = sys.argv[3:]
for n, f in F.items():
    if ONLY and n not in ONLY: continue
    L, T, R, G = f['c']; B = G + PAD; im = Image.open(f'{PH}/{n}.jpg').convert('RGB'); S = im.size[0] / 1728
    if 'iron' in f:   # the painted railings go out, the game builds real ones: what stands above each of them (wall, stone, shutter, glass) is carried on downwards, every strip by the step at which its own pattern meets itself again
        a = np.asarray(im).copy()
        for x0, x1, y0, y1, y2 in f['iron']:
            w = next(q for q in f['w'] if q[4] == 'b' and q[0] > x0 and q[1] < x1 and q[2] < y0 < q[3]); t, b, H = y0 - 46, y1 + 4, y1 - y0 + 50; su = f['iron_su']
            for l, r in ((max(0, x0 - 16), w[0] - su), (w[0] - su, w[0]), (w[0], w[1]), (w[1], w[1] + su), (w[1] + su, min(1728, x1 + 16))):
                if r <= l: continue
                if l == w[0]: a[t:b, l:r] = a[np.maximum(w[2] + 3, 2 * t - 1 - np.arange(t, b)), l:r].copy(); continue   # doors: their upper half upside down, the light above them becomes the panel at their foot
                top = a[t - 26:t, l:r].astype(np.int32); best = min(range(H, min(H + 80, t - 26 - 200)), key=lambda d: np.abs(a[t - 26 - d:t - d, l:r].astype(np.int32) - top).sum()); a[t:b, l:r] = a[t - best:b - best, l:r].copy()
        im = Image.fromarray(a)
    cut = im.crop(tuple(round(v * S) for v in (L, T, R, B))).resize((TW, TH), Image.LANCZOS)
    a = np.asarray(cut)
    # a light sharpening after shrinking, so the slats and stones keep their edges
    bl = cv2.GaussianBlur(a, (0, 0), 1.1); a = cv2.addWeighted(a, 1.35, bl, -0.35, 0)
    Image.fromarray(a).save(f'{GA}/textures/hf_{n}.webp', quality=80, method=6)
    U = lambda x: (x - L) / (R - L); V = lambda y: (B - y) / (B - T); r4 = lambda v: round(float(v), 4)
    win = []
    for x0, x1, y0, y1, k in f['w']:
        gr = y1 >= G - 6; v0 = 0 if gr else V(y1); u0, u1, v1 = U(x0), U(x1), V(y0)
        win.append([r4(v) for v in (max(0, u0 - .006), min(1, u1 + .006), max(0, v0 - (0 if gr else .003)), v1 + .003, u0, u1, v0, v1)] + [{'w': 0, 'd': 0, 's': 2, 'b': 1}[k]])
    o = dict(r=r4((B - T) / (R - L) * f.get('k', 1)), g=f['g'], b=r4(V(f['b'])) if f['b'] else 0, w=win)
    if f['q'] is not None: o['q'] = f['q']
    if 's' in f: o['s'] = 1
    if 'iron' in f: o['i'] = [[r4(U(x0)), r4(U(x1)), r4(V(y0)), r4(V(y1)), r4(V(y2))] for x0, x1, y0, y1, y2 in f['iron']]
    if 'wood' in f: o['h'] = [[r4(U(q[0])), r4(U(q[1]))] + [r4(V(y)) for y in q[2:]] for q in f['wood']]
    if 't' in f: o['t'] = f['t']
    if 'n' in f:   # by night: lamplight behind the shop's glass, and a little of it on the wall and the stone round it
        o['n'] = 1; w, h = 768, 1024; d = cv2.resize(a, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; m = np.zeros((h, w), np.float32)
        for x0, x1, y0, y1 in f['n']: m[round((1 - V(y0)) * h):round((1 - V(y1)) * h), round(U(x0) * w):round(U(x1) * w)] = 1
        inn = cv2.GaussianBlur(m, (0, 0), 1.5); lum = d.mean(2); hgt = np.linspace(0, 1, h, dtype=np.float32)[:, None]
        wm = np.array([1.0, .74, .42], np.float32)
        glass = (d * 1.25 + .16 + .5 * lum[..., None] ** .8) * wm; spill = cv2.GaussianBlur(m, (0, 0), 46); spill = np.clip(spill * (1 - inn), 0, 1)
        e = glass * inn[..., None] + d * spill[..., None] * wm * .55
        Image.fromarray((np.clip(e, 0, 1) * 255).astype(np.uint8)).save(f'{GA}/textures/hfn_{n}.webp', quality=72, method=6)
    out[n] = o
if ONLY: sys.exit()
j = 'window.FRONTPICS = ' + json.dumps(out, separators=(',', ':')) + ';'
open(f'{GA}/fronts.js', 'w').write("/* The new house fronts (made by tests/walls/fronts.py). r: height by width of the house, g: plaster of its gables, q: corner stones, b: top of its base course,\n   w: windows and doors [from, to, bottom, top as first measured, then the same exactly, kind: 0 window or door, 1 a sign or a shop window, 2 a shop front], s: three or four storeys, i: iron balconies [from, to, rail, floor, underside], h: a wooden one, t: other washes, n: has a night picture */\n" + j + '\n')
print(len(j), 'bytes;', {n: os.path.getsize(f'{GA}/textures/hf_{n}.webp') // 1000 for n in out}, {n: os.path.getsize(f'{GA}/textures/hfn_{n}.webp') // 1000 for n in out if 'n' in out[n]})
print({n: round(o['r'] * (7.4 if n in ('sky4', 'salmon', 'tiles', 'barber', 'books', 'pastry', 'hats', 'fado', 'pharm') else 5.4) - .25, 2) for n, o in out.items()})
