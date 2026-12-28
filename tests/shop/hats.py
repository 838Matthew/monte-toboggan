# hats.py OUT : one sheet per hat from the pictures of hats.js, riders down, four sides across, two hats beside each other
import sys, glob, os
from PIL import Image
d = sys.argv[1]; R = ['sofia', 'ricardo', 'matilde', 'agostinho', 'tomas', 'amelia']; H = sorted({os.path.basename(f).split('_')[1] for f in glob.glob(d + '/*_*_0.jpg')})
for n in range(0, len(H), 2):
    im = Image.new('RGB', (240 * 8, 240 * 6))
    for k, h in enumerate(H[n:n + 2]):
        for r, w in enumerate(R):
            for a in range(4):
                f = f'{d}/{w}_{h}_{a}.jpg'
                if os.path.exists(f): im.paste(Image.open(f).convert('RGB'), ((k * 4 + a) * 240, r * 240))
    im.save(f'{d}/sheet{n // 2}.jpg', quality=88); print(H[n:n + 2])
