# standing Sofia (cyl.ST) from her rider file: positions, normals; draw() for a look
import sys; sys.path.insert(0,'/tmp/au'); sys.path.insert(0,'/tmp/kn'); from kn2 import *
A=sys.argv; sys.argv=['x','/tmp/kn/src0','/tmp/kn/src0']
import cyl; sys.argv=A
def bn(JP,ST=None):
    R,T=cyl.bones(JP[:17],ST or cyl.ST); 
    if len(JP)>17: R=np.concatenate([R,R[:1]]); T=np.vstack([T,T[0]+R[0]@(JP[17]-JP[0])])
    return R,T
def put(D,JP,R,T):
    W=np.zeros((len(D['POSITION']),len(JP))); np.add.at(W,(np.arange(len(W))[:,None].repeat(4,1),D['JOINTS_0'].astype(int)),D['W']); M=np.einsum('nk,kij->nij',W,R); t=np.einsum('nk,ki->ni',W,T-np.einsum('kij,kj->ki',R,JP[:len(R)])); P=np.einsum('nij,nj->ni',M,D['POSITION'].astype(float))+t; N=np.einsum('nij,nj->ni',M,D['NORMAL'].astype(float)); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9; return P,N,W,M,t
