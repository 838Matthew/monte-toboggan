# shoulder.py OUT "dir:name" [side L|R]: the shoulder of one arm in four poses, from four sides
import sys; sys.path.insert(0,'/tmp/kn'); from kn2 import *
d,n=sys.argv[2].split(':'); sd=sys.argv[3] if len(sys.argv)>3 else 'L'; I,D,JP,tex=unbin(f'{d}/r_{n}.bin'); j=D['JOINTS_0'].astype(int); W=D['W']; T_=dict(sofia=17920,ricardo=25634,matilde=39629,agostinho=38389,tomas=25502,amelia=12672)[n]; I=I[:-T_]; jn=5 if sd=='L' else 8; sg=1 if sd=='L' else -1
def cell(x):
    q,vw=x; R,T=pose.bones(JP[:17],pose.both(q) if q else {})
    if len(JP)>17: R=np.concatenate([R,R[:1]]); T=np.concatenate([T,JP[17:]+T[0]-JP[0]])
    M=np.einsum('nk,nkij->nij',W,R[j]); t=np.einsum('nk,nki->ni',W,T[j]-np.einsum('nkij,nkj->nki',R[j],JP[j])); Y=np.einsum('nij,nj->ni',M,D['POSITION'].astype(float))+t; Q=np.einsum('nij,nj->ni',M,D['NORMAL'].astype(float)); Q/=np.linalg.norm(Q,axis=1,keepdims=True)+1e-9; return pose.draw(Y,Q,I,D,tex,vw[0]*sg,vw[1],T[jn]*.8+T[jn+1]*.2,.17,460)[0]
from concurrent.futures import ProcessPoolExecutor as PX
J=[(q,v) for q in (dict(aLu=(.25,-.9,.25),aLf=(-.1,-.5,.85)),dict(aLu=(.8,.0,.3),aLf=(.5,.6,.4)),dict(aLu=(.45,.8,.1),aLf=(.1,1,.1))) for v in ((0,-5),(50,-10),(110,-10),(-160,-10))]
with PX(4) as px: L=list(px.map(cell,J))
cv2.imwrite(sys.argv[1],cv2.cvtColor(np.vstack([np.hstack(L[k:k+4]) for k in (0,4,8)]),cv2.COLOR_RGB2BGR),[1,90])
