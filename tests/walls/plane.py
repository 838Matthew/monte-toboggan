# the plane tree picture had three straight cut edges (cut out of a sheet of trees): natural clumps of its own leaves are laid over them
from PIL import Image, ImageFilter
import numpy as np, cv2
f='/tmp/w63/descida/textures/t2_plane.webp'
import subprocess,io
src=subprocess.run(['git','-C','/tmp/w63','show','HEAD:descida/textures/t2_plane.webp'],capture_output=True).stdout
im=Image.open(io.BytesIO(src)).convert('RGBA'); W,H=im.size
k=512/900
A=np.asarray(im).copy()
# 1: take the straight edges away: a ragged bite, following leaf-sized noise
rng=np.random.default_rng(4)
def ragged(n,amp): 
    q=rng.random(n//5+3); return np.interp(np.arange(n),np.arange(len(q))*5,q)*amp
for y,d in zip(range(200,280),ragged(80,20)): A[y,48:53+int(d),3]=0
for y,d in zip(range(240,310),ragged(70,20)): A[y,280-int(d):284,3]=0
for x,d in zip(range(278,350),ragged(72,14)): A[251-int(d):256,x,3]=0
im=Image.fromarray(A)
def clump(box,flip=False,rot=0,sc=1):
    c=Image.fromarray(np.asarray(Image.open(io.BytesIO(src)).convert('RGBA'))).crop([int(v*k) for v in box])
    if flip: c=c.transpose(Image.FLIP_LEFT_RIGHT)
    if sc!=1: c=c.resize((int(c.width*sc),int(c.height*sc)),Image.LANCZOS)
    if rot: c=c.rotate(rot,Image.BICUBIC,expand=True)
    return c
def fade(c,l=0,t=0,r=0,b=0):
    a=np.asarray(c).astype(float).copy(); h,w=a.shape[:2]; m=np.ones((h,w))
    x=np.arange(w)[None]; y=np.arange(h)[:,None]
    n=cv2.resize(rng.random((h//5+2,w//5+2)),(w,h),interpolation=cv2.INTER_CUBIC)*14-7
    if l: m*=(x+n>l)
    if r: m*=(w-x+n>r)
    if t: m*=(y+n>t)
    if b: m*=(h-y+n>b)
    a[:,:,3]*=m; return Image.fromarray(a.astype(np.uint8))
def lay(c,x,y): im.alpha_composite(c,(int(x*k),int(y*k)))
# left cut: the lower left clump and the outer left bough
lay(fade(clump((135,470,250,655)),r=12,t=8),52,335)
lay(fade(clump((0,255,110,380)),r=14,t=8),35,345)
# right cut and the flat underside: the lower right clump, twice
lay(fade(clump((372,605,490,728)),l=12,t=8),420,420)
lay(fade(clump((372,605,490,728),rot=14),l=12,t=10),478,368)
lay(fade(clump((490,270,641,392)),t=16,l=12),455,345)
# trunk of the lower boughs stays in front? a last look at specks: drop islands under 12 points
import cv2
B=np.asarray(im).copy(); n,l,st,_=cv2.connectedComponentsWithStats((B[:,:,3]>40).astype(np.uint8),connectivity=8)
for i in range(1,n):
    if st[i,4]<12: B[:,:,3][l==i]=0
im=Image.fromarray(B); im.save('/tmp/cs/plane.png'); im.save(f,'WEBP',quality=88,method=6)
b=Image.new('RGBA',im.size,(236,150,96,255)); b.alpha_composite(im); b.convert('RGB').resize((W*2,H*2)).save('/tmp/cs/z1.jpg')
