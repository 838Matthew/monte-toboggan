# tex3d.py : where on the body every dot of a person's picture lies (place, direction, bones), so that a flaw can be painted over by where it is
import json,numpy as np,cv2
def load(n,D='/tmp/ppl3/'):
    j=json.load(open(D+n+'.json')); im=cv2.imread(D+n+'.webp'); P=np.array(j['pos'],np.float32).reshape(-1,3); N=np.array(j['nor'],np.float32).reshape(-1,3); U=np.array(j['uv'],np.float32).reshape(-1,2); I=np.array(j['idx']).reshape(-1,3); si=np.array(j['si']).reshape(len(P),-1); sw=np.array(j['sw'],np.float32).reshape(len(P),-1); return j,im,P,N,U,I,si,sw
def raster(shape,P,N,U,I,extra=None):
    H,W=shape[:2]; A=np.concatenate([P,N]+([extra] if extra is not None else []),1); O=np.full((H,W,A.shape[1]),np.nan,np.float32); uv=U*np.array([W,H],np.float32)-.5
    for t in I:
        a,b,c=uv[t]; x0,y0=np.floor(np.min([a,b,c],0)-.6).astype(int); x1,y1=np.ceil(np.max([a,b,c],0)+.6).astype(int); x0=max(x0,0); y0=max(y0,0); x1=min(x1,W-1); y1=min(y1,H-1)
        if x1<x0 or y1<y0: continue
        d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(d)<1e-9: continue
        yy,xx=np.mgrid[y0:y1+1,x0:x1+1]; l0=((b[1]-c[1])*(xx-c[0])+(c[0]-b[0])*(yy-c[1]))/d; l1=((c[1]-a[1])*(xx-c[0])+(a[0]-c[0])*(yy-c[1]))/d; l2=1-l0-l1; e=-.55/np.sqrt(abs(d)+1e-6)*1.; ok=(l0>=e)&(l1>=e)&(l2>=e)
        if ok.any(): O[yy[ok],xx[ok]]=(l0[ok,None]*A[t[0]]+l1[ok,None]*A[t[1]]+l2[ok,None]*A[t[2]])
    return O
