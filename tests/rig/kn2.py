# kn2.py MODELS name OUT : knees in the poses of a fall: legs thrown forward, half bent, standing; from the front, below and the side
import sys; sys.path.insert(0,'/tmp/kn'); from corr import *; import cv2
from concurrent.futures import ThreadPoolExecutor as PX
def view(I,D,JP,tex,P=None,N=None,S=420,rad=.24,mark=None,poses=None,vws=((15,-15),(-50,-10),(80,-10),(180,0))):
    P=D['POSITION'] if P is None else P; N=D['NORMAL'] if N is None else N; rows=[]
    for q in poses or (dict(lLu=(.12,.05,1),lLf=(.05,-.25,1)),dict(lLu=(.15,-.3,1),lLf=(.05,-1,.35)),dict(lLu=(.1,-1,.02),lLf=(.06,-1,-.04))):
        p=pose.both(dict(q,aLu=(.8,.5,0),aLf=(.6,.8,0))); R,T=pose.bones(JP[:17],p); R=np.concatenate([R,R[:1]]) if len(JP)>17 else R; T=np.concatenate([T,JP[17:]+T[0]-JP[0]]) if len(JP)>17 else T; W=D['W']; j=D['JOINTS_0'].astype(int); M=np.einsum('nk,nkij->nij',W,R[j]); Y=np.einsum('nij,nj->ni',M,P)+np.einsum('nk,nki->ni',W,T[j]-np.einsum('nkij,nkj->nki',R[j],JP[j])); Q=un(np.einsum('nij,nj->ni',M,N))
        rows.append(np.hstack([pose.draw(Y,Q,I,D,tex,a,b,T[12]+np.array([-.0,-.02,-.05]),rad,S,mark)[0] for a,b in vws]))
    return np.vstack(rows)
AB=dict(sofia=(2132,5104),tomas=(7625,8964),matilde=(4349,5381))
if __name__=='__main__':
    n=sys.argv[2]; I,D,JP,tex=unbin(f'{sys.argv[1]}/r_{n}.bin'); b=AB.get(n,(0,0))[1]; I=I[:len(I)-b]; cv2.imwrite(sys.argv[3],cv2.cvtColor(view(I,D,JP,tex),cv2.COLOR_RGB2BGR),[1,92])
