# vw2.py NAME JSON OUT bone rad "ry,rx ..." mode : like vw.py, on the packed model with its second shoulder shape; mode k: skin seen from inside is red
import sys,json; sys.path.insert(0,'/tmp/kn'); from corr import *; import cv2
def setup(n,js,ups_=1,md='/tmp/w63/descida/models'):
    I,D,JP,tex=unbin(f'{md}/r_{n}.bin'); J=json.loads(json.load(open(js))); M=np.array(J['m']).reshape(-1,4,4).transpose(0,2,1)[:len(JP)]; P=D['POSITION'].copy(); N=D['NORMAL'].copy()
    def pt(i): return M[i][:3,:3]@JP[i]+M[i][:3,3]
    if ups_ and '_UP' in D:
        for a,b,s in ((5,6,1),(8,9,-1)): d0=un(JP[b]-JP[a]); d=un(M[2][:3,:3].T@(pt(b)-pt(a))); t=ss(np.radians(35),np.radians(112),np.arccos(d0@d)); k=(P[:,0]>0)==(s>0); P[k]+=D['_UP'][k]*t; N[k]+=D['_UN'][k]*t; print(n,'arm',s,'up by',round(float(t),2))
    W=D['W']; j=D['JOINTS_0'].astype(int); X=np.einsum('nk,nkij->nij',W,M[j]); Y=np.einsum('nij,nj->ni',X[:,:3,:3],P)+X[:,:3,3]; Q=np.einsum('nij,nj->ni',X[:,:3,:3],N); R=M[2][:3,:3]; o=M[2][:3,3]
    B=np.array([(pt(i)-o)@R for i in range(len(JP))]); return I,D,tex,(Y-o)@R,un(Q)@R,B,JP
if __name__=='__main__':
    n,js,out,c,rad,vs=sys.argv[1:7]; mode=sys.argv[7] if len(sys.argv)>7 else ''; I,D,tex,P,N,B,JP=setup(n,js); c=B[int(c)] if ',' not in c else np.array([float(v) for v in c.split(',')]); L=[]
    for v in vs.split():
        a,b=map(float,v.split(',')); L.append(pose.draw(P,N,I,D,tex,a,b,c,float(rad),620)[0])
        if mode=='k': Q=P@pose.rot(a,b).T; T=Q[I]; back=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0])[:,2]<0; mk=np.where(back[:,None],np.array([255,0,0.]),-1.); L.append(pose.draw(P,N,I,D,tex,a,b,c,float(rad),620,mk)[0])
    cv2.imwrite(out,cv2.cvtColor(np.hstack(L),cv2.COLOR_RGB2BGR))
