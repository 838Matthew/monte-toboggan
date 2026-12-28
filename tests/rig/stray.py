# stray.py DIR names : small loose pieces of a standing rider, with their place (height below the hips, sideways, forward) standing straight
import sys; from kn2 import *; from hb import hipsbin
from scipy.sparse.csgraph import connected_components; from scipy.sparse import coo_matrix
d=sys.argv[1]
for n in sys.argv[2].split(','):
    I,D,JP,tex,rm,P,N,R,T,o=hipsbin(n,d); a=int(open(f'{d}/ab_{n}.txt').read().split()[0]); I2=I[a:]; w=np.unique(np.round(D['POSITION']*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); F=w[I2]; k=w.max()+1
    e=np.vstack([F[:,[0,1]],F[:,[1,2]]]); lab=connected_components(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(k,k)),directed=False)[1][F[:,0]]; u,c=np.unique(lab,return_counts=True); C=P[I2].mean(1)-o['c']; ar=np.linalg.norm(np.cross(P[I2[:,1]]-P[I2[:,0]],P[I2[:,2]]-P[I2[:,0]]),axis=1)/2
    print(n,'pieces',len(u))
    from scipy.spatial import cKDTree
    for l,m in sorted(zip(u,c),key=lambda q:q[1]):
        if m>60: continue
        s=lab==l; p=C[s].mean(0)
        if p[1]>.3 or p[1]<-1.05: continue
        q=P[I2[s]].reshape(-1,3); oth=cKDTree(P[I2[~s]].mean(1)); dist=oth.query(q)[0].max(); print('   triangles',m,'at',p.round(3),'area cm2 %.2f'%(ar[s].sum()*1e4),'far from the rest %.3f'%dist,'first',np.nonzero(s)[0][0]+a, 'joints',np.unique(D['JOINTS_0'][I2[s]][D['W'][I2[s]]>.3]))
