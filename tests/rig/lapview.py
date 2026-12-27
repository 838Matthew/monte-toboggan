# lapview.py : the laps of the four riders sitting, seen from the front as in the waltz -> /tmp/cs/z1.jpg ; TEX=dir takes cd_NAME.webp from there
import os; from kn2 import *; from PIL import Image; DI=os.environ.get('DIR','u9')
out=[]
for n in ('ricardo','agostinho','matilde','tomas'):
    I,D,JP,tex=unbin(f'{DI}/r_{n}.bin'); a,b=[int(v) for v in open(f'{DI}/ab_{n}.txt').read().split()]; I=I[:len(I)-b]
    if os.environ.get('TEX'): tex=np.array(Image.open(f"{os.environ['TEX']}/cd_{n}.webp").convert('RGB'))
    P=D['POSITION'].astype(float); N=un(D['NORMAL'].astype(float)); c=(JP[11]+JP[14])/2+np.array([0,.03,.10]); out.append(np.hstack([pose.draw(P,N,I,D,tex,y,p,c,.2,480,None)[0] for y,p in ((0,-5),(0,-40))]))
cv2.imwrite('/tmp/cs/z1.jpg',cv2.cvtColor(np.vstack([np.hstack(out[:2]),np.hstack(out[2:])]),cv2.COLOR_RGB2BGR),[1,92])
