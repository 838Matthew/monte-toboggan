# the hips rolled out flat, standing: across = round the body (middle = the front), down; 1 mm a point
import sys; sys.path.insert(0,'/tmp/au'); sys.path.insert(0,'/tmp/kn'); from pose import *
ST=both(dict(lLu=(.1,-1,.02),lLf=(.06,-1,-.04),aLu=(.8,-.5,0),aLf=(.8,-.4,.1)))
R0,FI,MM=.17,np.radians(125),.001; TOP,BOT=.32,.34; WD=int(2*FI*R0/MM); HT=int((TOP+BOT)/MM)
def hips(n,d):
    I,D,JP,tex=load(f'{d}/r_{n}.glb'); P,N=skin(D,JP,ST); R,T=bones(JP,ST); rm=np.round(np.array(Image.open(f'{d}/rm_{n}.webp').convert('L'))/60).astype(int)
    dom=D['JOINTS_0'][np.arange(len(P)),D['W'].argmax(1)].astype(int); keep=np.nonzero(np.isin(dom,(0,1,2,11,14,12,15))[I].all(1))[0]
    c=(T[11]+T[14])/2; dx,dz=P[:,0]-c[0],P[:,2]-c[2]+.0; fi=np.arctan2(dx,dz); S=np.stack([(fi+FI)*R0/MM,(c[1]+TOP-P[:,1])/MM],1); return I,D,JP,tex,rm,P,N,dict(S=S,r=np.hypot(dx,dz),keep=keep,c=c)
import cyl
cyl.WD,cyl.HT=WD,HT; roll=cyl.roll
if __name__=='__main__':
    PAL=np.array([[0,0,0],[90,0,0],[0,90,0],[0,0,120],[90,90,0]],np.uint8); rows=[]
    for n in sys.argv[2:]:
        I,D,JP,tex,rm,P,N,o=hips(n,sys.argv[1]); im,tid,cm,zb=roll(I,D,tex,rm,N,o); q=im.copy(); print(n,im.shape,o['c'])
        for g in range(0,HT,50): q[g,::4]=(255,255,0); cv2.putText(q,str(g),(0,g+9),0,.35,(255,255,0),1)
        for g in range(0,WD,50): q[::6,g]=(0,255,255); cv2.putText(q,str(g),(g,9),0,.35,(0,255,255),1)
        rows.append(np.hstack([q,im//2+PAL[cm%5]]))
    cv2.imwrite('/tmp/cs/lap0.jpg',cv2.cvtColor(np.vstack(rows),cv2.COLOR_RGB2BGR),[1,92])
