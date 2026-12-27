# flat.py : finds what sticks out of a smooth leg or lap (scraps left from when the hands were cut off it) and lays it flat. See main at the end
import sys; sys.path.insert(0,'/tmp/kn'); from corr import *; import cv2
def weld(P,tol=2e-4): _,first,w=np.unique(np.round(P/tol).astype(int),axis=0,return_index=True,return_inverse=True); return first,w.reshape(-1)
def edges(F): ok=(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,2]!=F[:,0]); F=F[ok]; return np.unique(np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1),axis=0)
def relax(X,e,free,s,fold,rounds=4,grow=2):
    """X corners, free 0..1; returns the smooth place of every corner and how loose it was let"""
    n=len(X); l=np.linalg.norm(X[e[:,0]]-X[e[:,1]],axis=1)+.0008; wt=1/l; wt/=np.median(wt); wt=np.minimum(wt,6); L=coo_matrix((np.r_[wt,wt],(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(n,n)).tocsr(); dg=np.asarray(L.sum(1)).reshape(-1).clip(1e-9); lm=np.bincount(e.reshape(-1),np.repeat(l,2),n)/np.bincount(e.reshape(-1),minlength=n).clip(1)
    L=diags(4/np.maximum(lm,.004)**2)@(identity(n,format='csr')-diags(1/dg)@L); LL=L.T@L; nb=coo_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(n,n)).tocsr(); loose=np.zeros(n)
    for it in range(rounds):
        hold=np.where(free>1e-3,(1-loose*np.minimum(1,free*3))**2/np.maximum(free,1e-3)+3e-4,1e4); Y=splu((s**4*LL+diags(hold)).tocsc()).solve(hold[:,None]*X)
        if it==rounds-1: break
        loose=np.maximum(loose,ss(fold*.5,fold,np.linalg.norm(Y-X,axis=1)))
        for _ in range(grow): loose=np.maximum(loose,.8*np.asarray(nb.multiply(loose[None,:]).max(1).todense()).reshape(-1))
    return Y,loose
def legs(D,JP): j=D['JOINTS_0'].astype(int); W=D['W']; return (W*np.isin(j,[0,11,12,14,15])).sum(1),(W*np.isin(j,[5,6,7,8,9,10])).sum(1)
if __name__=='__main__':
    n,s,fold=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]); I,D,JP,tex=unbin(f'/tmp/w63/descida/models/r_{n}.bin'); P=D['POSITION']; lw,aw=legs(D,JP); first,w=weld(P); F=w[I]; e=edges(F); X=P[first]
    kn=np.minimum(np.linalg.norm(X-JP[12],axis=1),np.linalg.norm(X-JP[15],axis=1)); free=(lw[first]>.95)*(1-ss(.15,.2,kn)); near=np.nonzero(free>0)[0]; idx=np.full(len(X),-1); nbm=np.zeros(len(X),bool); nbm[near]=1; ee=e[nbm[e].any(1)]; near=np.unique(ee); idx[near]=np.arange(len(near)); ee=idx[e[(idx[e]>=0).all(1)]]
    Y,lo=relax(X[near],ee,free[near],s,fold,int(sys.argv[4]),int(sys.argv[5])); d=np.linalg.norm(Y-X[near],axis=1); L=np.zeros(len(X)); L[near]=lo; print('corners',len(near),'loose',(lo>.5).sum(),'moved',np.percentile(d,[50,90,99,100]).round(4))
    X2=X.copy(); X2[near]+=(Y-X[near])*ss(.2,.8,lo)[:,None]; P2=X2[w]; np.savez(f'/tmp/kn/fl_{n}.npz',P=P2,L=L[w])
    keep=aw[I].mean(1)<.5; b=dict(sofia=5104,tomas=8964,matilde=5381).get(n,0); keep[len(I)-b:]=False; c=(JP[12]+JP[15])/2+np.array([0,.02,-.02]); N=D['NORMAL']; f=L[w][I].max(1); mk=np.where(f[:,None]>.5,np.array([255,0,0.]),-1.)
    c0=np.cross(X2[F[:,1]]-X2[F[:,0]],X2[F[:,2]]-X2[F[:,0]]); N2=np.zeros_like(X2); [np.add.at(N2,F[:,q],c0) for q in range(3)]; g=L[w][:,None]; N2=un(N*(1-g)+un(N2)[w]*g)
    rows=[]
    for q,(PP,NN,m) in enumerate(((P,N,None),(P,N,mk[keep]),(P2,N2,None))): rows.append(np.hstack([pose.draw(PP,NN,I[keep],D,tex,a,b_,c,.22,480,m)[0] for a,b_ in ((60,25),(-60,25),(35,-20),(-20,50))]))
    cv2.imwrite(f'/tmp/cs/fl_{n}{sys.argv[6]}.jpg',cv2.cvtColor(np.vstack(rows),cv2.COLOR_RGB2BGR),[1,92])
