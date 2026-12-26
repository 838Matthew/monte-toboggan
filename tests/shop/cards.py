"""python3 cards.py DIR: packs the pictures taken by cards.js into one sheet per rider (textures/cd_NAME.webp) and one for the toboggan, ten across"""
import cv2, glob, numpy as np, sys, os, subprocess
D = sys.argv[1]; O = os.path.dirname(os.path.abspath(__file__)) + '/../../descida/textures/'
for n in ['sofia', 'ricardo', 'matilde', 'agostinho', 'tomas', 'amelia', 'tob']:
    F = sorted(glob.glob(f'{D}/{n}_*.png'))
    if not F: continue
    I = [cv2.imread(f) for f in F]; r = -(-len(I) // 10); S = np.full((r * 192, 1920, 3), 90, np.uint8)
    for k, i in enumerate(I): S[k // 10 * 192:k // 10 * 192 + 192, k % 10 * 192:k % 10 * 192 + 192] = i
    cv2.imwrite(f'{D}/{n}.sheet.png', S); subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{D}/{n}.sheet.png', '-c:v', 'libwebp', '-quality', '74', '-compression_level', '6', O + f'cd_{n}.webp'], check=True); print(n, len(I), 'pictures', os.path.getsize(O + f'cd_{n}.webp') // 1024, 'KB')
