# armd.py DIR name OUT S rad "dx,dy,dz" "yaw,pitch;.." : the shoulder close up with the arms down on the knees (as she sits)
import sys; from ball import *
d,n,out,S,rad,off,vw=sys.argv[1:8]; S=int(S); rad=float(rad); off=np.array([float(v) for v in off.split(',')]); V=[tuple(float(v) for v in q.split(',')) for q in vw.split(';')]
I,D,JP,tex=unbin(f'{d}/r_{n}.bin'); A=[]; D=dict(D); D['JOINTS_0']=np.minimum(D['JOINTS_0'],16); P=D['POSITION'].astype(float); N=D['NORMAL'].astype(float)
for b in (5,8):
    s=np.sign(JP[b][0]); q=JP[b]+off*np.array([s,1,1]); A+=[P0.draw(P,N,I,D,tex,y*s,p,q,rad,S)[0] for y,p in V]
cv2.imwrite(out,cv2.cvtColor(np.hstack(A),cv2.COLOR_RGB2BGR),[1,92])
