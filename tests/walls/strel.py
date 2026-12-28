# bird of paradise bush: a scrap of the red flower next to it on the sheet, and the violet rim round every leaf, taken away
import io,subprocess,cv2,numpy as np
from PIL import Image
from scipy import ndimage as nd
f='/tmp/w63/descida/textures/p_strel.webp'
A=np.asarray(Image.open(io.BytesIO(subprocess.run(['git','-C','/tmp/w63','show','HEAD:descida/textures/p_strel.webp'],capture_output=True).stdout)).convert('RGBA')).copy(); h,w=A.shape[:2]
R,G,B,a=[A[:,:,i].astype(int) for i in range(4)]
yy,xx=np.mgrid[:h,:w]
reg=(xx>=500)&(yy>=160)&(yy<=222)
red=reg&(R-G>6); A[:,:,3][red]=0
A[:,:,3][(xx>=536)&(yy>=160)&(yy<=212)]=0
a=A[:,:,3]
n,l,st,_=cv2.connectedComponentsWithStats((a>30).astype(np.uint8),connectivity=4)
for i in range(1,n):
    if st[i,4]<40: a[l==i]=0
solid=a>30; dist=nd.distance_transform_edt(solid)
vio=solid&(dist<4.5)&(R>G+4)&(B>G-2)            # the rim; orange petals have little blue
good=solid&~((R>G+4)&(B>G-2))
idx=nd.distance_transform_edt(~good,return_distances=False,return_indices=True)
for c in range(3): 
    ch=A[:,:,c].copy(); ch[vio]=(ch[idx[0],idx[1]][vio]*0.92).astype(np.uint8); A[:,:,c]=ch
# colour under the clear part follows the leaves, so no rim comes back when it is drawn small
clear=~solid
for c in range(3): 
    ch=A[:,:,c].copy(); ch[clear]=ch[idx[0],idx[1]][clear]; A[:,:,c]=ch
print('violet',vio.sum(),'red',red.sum())
im=Image.fromarray(A); im.save(f,'WEBP',quality=90,method=6,exact=True)
b=Image.new('RGBA',im.size,(236,170,120,255)); b.alpha_composite(im); b.convert('RGB').resize((w*2,h*2)).save('/tmp/cs/z1.jpg')
