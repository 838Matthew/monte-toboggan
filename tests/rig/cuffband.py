# cuffband.py IN OUT TAIL MASK : the skin below the short sleeves (cuffskin.py) takes the tone of the arm where the two meet: it ended in a lighter band with teeth.
import sys; sys.path.insert(0,'/tmp/kn'); from kn2 import *; from PIL import Image; from rebin import rebin; from scipy.spatial import cKDTree
def main(src,dst,tail,mask):
    I,D,JP,tex=unbin(src); D={k:v.copy() for k,v in D.items()}; H=tex.shape[0]; RM=np.round(np.array(Image.open(mask).convert('L').resize((H,H),0))/60).astype(int); P=D['POSITION'].astype(float); uv=D['TEXCOORD_0'].astype(float); j=D['JOINTS_0'].astype(int); W=D['W']; dom=j[np.arange(len(P)),W.argmax(1)]
    T=I[:-tail]; c=P[T].mean(1); px=uv[T].mean(1)*H; k=RM[tuple(np.clip(px.astype(int),0,H-1).T[::-1])]; soft=cv2.blur(tex,(3,3)).astype(float); arm=np.isin(dom[T],(5,6,8,9)).all(1)
    # the patch that the band uses: a square of 28 points with hundreds of triangles in it
    q=px[arm&(k==0)]; t=cKDTree(q); n=np.array([len(x) for x in t.query_ball_point(q,14,p=np.inf)]); m0=q[n.argmax()]; m0=np.median(q[np.abs(q-m0).max(1)<15],0); band=arm&(np.abs(uv[T]*H-m0).max((1,2))<17); print('patch',m0.round(),'band',int(band.sum()),'of',int((arm&(k==0)).sum()))
    B=np.array([(.6,.2,.2),(.2,.6,.2),(.2,.2,.6),(1/3,)*3]); C=D['COLOR_0'][:,:3].astype(float)/255
    def col(tr): g=np.einsum('sk,nkj->nsj',B,uv[tr])*H; return np.log(np.maximum(soft[tuple(np.clip(g.astype(int),0,H-1).transpose(2,0,1)[::-1])]*np.einsum('sk,nkj->nsj',B,C[tr]),3)).mean(1)
    for js in ((5,6),(8,9)):
        a=np.isin(dom[T],js).all(1); b=np.nonzero(a&band)[0]; o=np.nonzero(a&~band&(k==0))[0]; w=np.round(P*2e4).astype(int); key=lambda v:set(map(tuple,w[np.unique(v)])); bo=key(T[b])&key(T[o]); bo=np.array(sorted(bo))/2e4
        cb,co=col(T[b]),col(T[o]); area=lambda tr:np.linalg.norm(np.cross(P[tr[:,1]]-P[tr[:,0]],P[tr[:,2]]-P[tr[:,0]]),axis=1)
        def mean(X,Y,F,A,s): d,i=cKDTree(Y).query(X,k=min(60,len(Y))); g=np.exp(-.5*(d/s)**2)*A[i]+1e-12; return np.einsum('nk,nkj->nj',g,F[i])/g.sum(1)[:,None]
        dl=mean(bo,c[o],co,area(T[o]),.007)-mean(bo,c[b],cb,area(T[b]),.007); dl=mean(bo,bo,dl,np.ones(len(bo)),.006); v=np.unique(T[b]); d=cKDTree(bo).query(P[v])[0]; g=mean(P[v],bo,dl,np.ones(len(bo)),.010); far=mean(P[v],bo,dl,np.ones(len(bo)),.05); f=np.clip(d/.035,0,1)[:,None]; g=g*(1-f)+far*f; new=C[v]*np.exp(g); print('   arm',js[0],'border',len(bo),'step',np.exp(np.abs(dl).mean()).round(3),'above white %.3f'%(new>1.02).any(1).mean()); C[v]=np.clip(new,0,1)
        # the arm itself fades into the band over its first centimetre, where the step was more than a tone
        ov=np.unique(T[o]); d=cKDTree(bo).query(P[ov])[0]
    D['COLOR_0'][:,:3]=np.round(C*255); rebin(src,dst,I,D)
if __name__=='__main__': main(sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4])
