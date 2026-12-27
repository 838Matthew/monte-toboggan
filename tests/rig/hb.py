# the hips of the packed models rolled out flat, standing (as lap0.py, but from the .bin of the game)
import sys; from kn2 import *; from PIL import Image; import pose as P0, lap0
from lap0 import WD,HT,R0,FI,MM,TOP,BOT
SRC='/tmp/w63/descida/models'
def hipsbin(n,src=SRC,first=0):
    I,D,JP,tex=unbin(f'{src}/r_{n}.bin'); q=lap0.ST; P,N=P0.skin(D,JP,q); R,T=P0.bones(JP,q); rm=np.round(np.array(Image.open(f'/tmp/kn/g13/rm_{n}.webp').convert('L'))/60).astype(int)
    dom=D['JOINTS_0'][np.arange(len(P)),D['W'].argmax(1)].astype(int); keep=np.nonzero(np.isin(dom,(0,1,2,11,14,12,15))[I].all(1)&(np.arange(len(I))>=first))[0]
    c=(T[11]+T[14])/2; dx,dz=P[:,0]-c[0],P[:,2]-c[2]; fi=np.arctan2(dx,dz); S=np.stack([(fi+FI)*R0/MM,(c[1]+TOP-P[:,1])/MM],1); return I,D,JP,tex,rm,P,N,R,T,dict(S=S,r=np.hypot(dx,dz),keep=keep,c=c,dom=dom)
if __name__=='__main__':
    PAL=np.array([[0,0,0],[90,0,0],[0,90,0],[0,0,120],[90,90,0]],np.uint8); rows=[]
    for n in sys.argv[1:]:
        I,D,JP,tex,rm,P,N,R,T,o=hipsbin(n); im,tid,cm,zb=lap0.roll(I,D,tex,rm,N,o); q=im.copy(); print(n,im.shape,o['c'])
        for g in range(0,HT,50): q[g,::4]=(255,255,0); cv2.putText(q,'%.2f'%((TOP-g*.001)),(0,g+9),0,.35,(255,255,0),1)
        for g in range(0,WD,50): q[::6,g]=(0,255,255); cv2.putText(q,str(g),(g,9),0,.35,(0,255,255),1)
        rows.append(np.hstack([q,im//2+PAL[cm%5]]))
    cv2.imwrite('/tmp/cs/lap0.jpg',cv2.cvtColor(np.vstack(rows),cv2.COLOR_RGB2BGR),[1,92])
