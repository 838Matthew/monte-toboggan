# strand.py IN OUT TAIL : Matilde's loose grey threads below the ears are folded away (the triangles stay in the list, because their order matters, but have no size)
import sys; sys.path.insert(0,'/tmp/kn'); from kn2 import *; from rebin import rebin; from scipy.spatial import cKDTree
src,dst,tail=sys.argv[1],sys.argv[2],int(sys.argv[3]); I,D,JP,tex=unbin(src); P,N=D['POSITION'].astype(float),D['NORMAL'].astype(float); n=len(I); c=P[I].mean(1); g=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); g/=np.linalg.norm(g,axis=1,keepdims=True)+1e-12
ok=(np.arange(n)<n-tail); reg=np.nonzero(ok&(np.abs(c[:,0])>.085)&(c[:,1]>.575)&(c[:,1]<.735)&(c[:,2]>-.14)&(c[:,2]<-.02))[0]
T=cKDTree(c[reg]); thin=np.array([any((g[reg[k]]@g[i]<-.45)&(np.abs((c[reg[k]]-c[i])@g[i])<.0045)) for i,k in zip(reg,T.query_ball_point(c[reg],.0065))]); bad=np.zeros(n,bool); bad[reg[thin&((c[reg,1]<.675)|(np.abs(c[reg,0])>.2))]]=True
# grow upward along the thread: everything thin that hangs together with it, up to the ear lobe
q=np.clip((D['TEXCOORD_0'][I].mean(1)*tex.shape[0]).astype(int),0,tex.shape[0]-1); cc=cv2.blur(tex,(3,3))[q[:,1],q[:,0]].astype(float); grey=(cc.max(1)<118)&((cc[:,0]-cc[:,2])/np.maximum(cc[:,0],8)<.36)
w=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); F=w[I]; th=np.zeros(n,bool); th[reg[thin]]=True
if len(sys.argv)>4:
    top=float(sys.argv[4])
    for _ in range(40):
        s=np.isin(F,np.unique(F[bad])).any(1)&th&(c[:,1]<top)&((c[:,1]<.70)|grey)
        if not (s&~bad).any(): break
        bad|=s
v=np.unique(F[bad]); bad|=ok&np.isin(F,v).any(1)&(c[:,1]<.665)&(c[:,2]>-.14)&(c[:,2]<-.02); 
from scipy.sparse.csgraph import connected_components; from scipy.sparse import coo_matrix
G=F[:n-tail]; m=w.max()+1; l=connected_components(coo_matrix((np.ones(len(G)*2),(np.r_[G[:,0],G[:,1]],np.r_[G[:,1],G[:,2]])),(m,m)),False)[1][G[:,0]]; small=np.bincount(l)[l]<200; bad[:n-tail]|=small&(np.abs(c[:n-tail,0])>.1)&(c[:n-tail,1]>.59)&(c[:n-tail,1]<.75)      # and the one that is a piece of its own
print('threads',bad.sum(),c[bad].min(0).round(3),c[bad].max(0).round(3)); mk=np.where(bad[:,None],np.array([255,0,0.]),-1.)
o=np.hstack([pose.draw(P,N,I[:n-tail],dict(D),tex,a,b,np.array([x,.68,-.07]),.09,480,mk[:n-tail])[0] for x,a,b in ((-.12,-90,0),(-.12,-30,0),(.12,90,0),(.12,30,0))]); I2=I.copy(); I2[bad]=I2[bad][:,:1]
o2=np.hstack([pose.draw(P,N,I2[:n-tail],dict(D),tex,a,b,np.array([x,.68,-.07]),.09,480,None)[0] for x,a,b in ((-.12,-90,0),(-.12,-30,0),(.12,90,0),(.12,30,0))]); cv2.imwrite('/tmp/cs/k.jpg',cv2.cvtColor(np.vstack([o,o2]),cv2.COLOR_RGB2BGR),[1,90]); rebin(src,dst,I2,D)
