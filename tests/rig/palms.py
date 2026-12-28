# palms.py OUT "dir:name dir:name ..." : arms up, seen from the front and from below, one row each
import sys; sys.path.insert(0,'/tmp/kn'); from kn2 import *
V=[(dict(aLu=(.5,-.8,.3),aLf=(.62,.62,.45)),(0,-5),.40),(dict(aLu=(.45,.7,.3),aLf=(.05,1,.2)),(0,-8),.34),(dict(aLu=(.45,.7,.3),aLf=(.05,1,.2)),(-60,-8),.34),(dict(aLu=(.8,.1,.3),aLf=(.1,1,.2)),(30,-20),.36),(dict(aLu=(.6,-.6,.6),aLf=(.4,.5,.8)),(-10,-10),.22)]
def row(x):
    d,n=x.split(':'); I,D,JP,tex=unbin(f'{d}/r_{n}.bin'); j=D['JOINTS_0'].astype(int); W=D['W']; r=[]; T_=dict(sofia=17920,ricardo=25634,matilde=39629,agostinho=38389,tomas=25502,amelia=12672)[n]; I=I[:-T_]
    for q,vw,rad in V:
        R,T=pose.bones(JP[:17],pose.both(q))
        if len(JP)>17: R=np.concatenate([R,R[:1]]); T=np.concatenate([T,JP[17:]+T[0]-JP[0]])
        M=np.einsum('nk,nkij->nij',W,R[j]); t=np.einsum('nk,nki->ni',W,T[j]-np.einsum('nkij,nkj->nki',R[j],JP[j])); Y=np.einsum('nij,nj->ni',M,D['POSITION'].astype(float))+t; Q=np.einsum('nij,nj->ni',M,D['NORMAL'].astype(float)); Q/=np.linalg.norm(Q,axis=1,keepdims=True)+1e-9
        r.append(pose.draw(Y,Q,I,D,tex,vw[0],vw[1],T[7] if rad<.3 else (T[6]*1.3+T[7]*.7)/2,rad,330)[0])
    im=np.hstack(r).copy(); cv2.putText(im,x[-20:],(8,24),0,.6,(255,255,0),2); return im
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor as PX
    with PX(4) as px: L=list(px.map(row,sys.argv[2].split()))
    cv2.imwrite(sys.argv[1],cv2.cvtColor(np.vstack(L),cv2.COLOR_RGB2BGR),[1,90])
