# elbow.py DIR OUT "names" [TAIL]: the elbow at work: tada, a wave, hand to the face, arms up; from the front and three quarters
import sys; sys.path.insert(0,'/tmp/kn'); from corr import *; import cv2
from kn2 import unbin,pose
d,out,names=sys.argv[1:4]
PO=[dict(aLu=(.72,-.34,.52),aLf=(.66,.52,.54)),dict(aLu=(.5,-.8,.3),aLf=(.62,.62,.45)),dict(aLu=(.8,.1,.3),aLf=(.1,1,.2)),dict(aLu=(.45,.7,.3),aLf=(-.3,.9,.2)),dict(aLu=(.35,-.85,.3),aLf=(-.2,.6,.75))]
def sheet(n):
    I,D,JP,tex=unbin(f'{d}/r_{n}.bin'); j=D['JOINTS_0'].astype(int); W=D['W']; rows=[]
    for vw in ((0,-5),(55,-10)):
        r=[]
        for q in PO:
            p=pose.both(q); R,T=pose.bones(JP[:17],p); 
            if len(JP)>17: R=np.concatenate([R,R[:1]]); T=np.concatenate([T,JP[17:]+T[0]-JP[0]])
            M=np.einsum('nk,nkij->nij',W,R[j]); t=np.einsum('nk,nki->ni',W,T[j]-np.einsum('nkij,nkj->nki',R[j],JP[j])); Y=np.einsum('nij,nj->ni',M,D['POSITION'].astype(float))+t; Q=np.einsum('nij,nj->ni',M,D['NORMAL'].astype(float)); Q/=np.linalg.norm(Q,axis=1,keepdims=True)+1e-9
            c=(T[5]+T[6]+T[7])/3; r.append(pose.draw(Y,Q,I,D,tex,vw[0],vw[1],c,.42,360)[0])
        rows.append(np.hstack(r))
    im=np.vstack(rows).copy(); cv2.putText(im,n,(8,24),0,.7,(255,255,0),2); return im
if __name__=='__main__':
    from concurrent.futures import ThreadPoolExecutor as PX
    with PX(3) as px: L=list(px.map(sheet,names.split()))
    cv2.imwrite(out,cv2.cvtColor(np.vstack(L),cv2.COLOR_RGB2BGR),[1,90])
    for n in names.split():
        I,D,JP,tex=unbin(f'{d}/r_{n}.bin'); j=D['JOINTS_0'].astype(int); W=D['W']; w5=(W*(j==5)).sum(1); w6=(W*(j==6)).sum(1); m=w5+w6>.95; P=D['POSITION'].astype(float); a=JP[6]-JP[5]; L=np.linalg.norm(a); L2=np.linalg.norm(JP[7]-JP[6]); b=(JP[7]-JP[6])/L2; a/=L; ax=(a+b)/np.linalg.norm(a+b); s=(P-JP[6])@ax
        print(n,'upper %.3f fore %.3f bend at rest %.0f'%(L,L2,np.degrees(np.arccos(a@b))),' '.join('%.0f:%.2f'%(v*1000,w6[m&(abs(s-v)<.006)].mean() if (m&(abs(s-v)<.006)).any() else -1) for v in np.arange(-.10,.11,.02)))
