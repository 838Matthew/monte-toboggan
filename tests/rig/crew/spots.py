exec(open('/tmp/crew/look.py').read()); D.pop('COLOR_0',None)
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as CC
H,W_=tex.shape[:2]; uv=D['TEXCOORD_0']; T=uv[I]; smp=np.stack([T.mean(1)]+[T[:,k]*.7+T.mean(1)*.3 for k in range(3)],1); px=tex[np.clip((smp[...,1]*H).astype(int),0,H-1),np.clip((smp[...,0]*W_).astype(int),0,W_-1)].astype(float); col=px.mean(1); lum=col.mean(1); sat=col.max(1)-col.min(1)
cloth=(lum>125)&(sat<42)
key=np.round(P/1e-4).astype(int); _,w=np.unique(key,axis=0,return_inverse=True); w=w.reshape(-1); F=w[I]; e=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1); tid=np.tile(np.arange(len(I)),3); u,inv=np.unique(e,axis=0,return_inverse=True); inv=inv.reshape(-1); o=np.argsort(inv); a=inv[o]; same=np.nonzero(a[1:]==a[:-1])[0]; pa=np.stack([tid[o][same],tid[o][same+1]],1)
m=(~cloth[pa[:,0]])&(~cloth[pa[:,1]]); n=len(I); g=coo_matrix((np.ones(m.sum()),(pa[m][:,0],pa[m][:,1])),(n,n)); nc,lab=CC(g,False); c=P[I].mean(1); ar=np.linalg.norm(np.cross(P[I][:,1]-P[I][:,0],P[I][:,2]-P[I][:,0]),axis=1)/2
sz=np.bincount(lab,ar*(~cloth)); small=(~cloth)&(sz[lab]<.0012)&(c[:,1]<.33)&(c[:,1]>-.42)
print('non cloth comps',(sz>0).sum(),'small tri',small.sum()); 
for l in np.argsort(-np.bincount(lab,ar*small,nc))[:40]:
    s=small&(lab==l); 
    if s.any(): print(l,s.sum(),'%.5f'%ar[s].sum(),c[s].mean(0).round(3),col[s].mean(0).round(),'belt' if abs(c[s].mean(0)[1]-.045)<.02 else '')
if __name__=='__main__':
    mk=np.full((n,3),np.nan); mk[small]=(255,0,0)
    rr=np.ptp(P,0).max()/2*.62; cc=(P.min(0)+P.max(0))/2+np.array([0,.0,0]); 
    oo=[draw(P,N,I,D,tex,a,b,cc,rr,800,mark=mk)[0][:, 200:600] for a,b in((270,0),(225,0),(315,0),(90,0))]
    cv2.imwrite('/tmp/cs/x.jpg',cv2.cvtColor(np.hstack(oo),cv2.COLOR_RGB2BGR))
