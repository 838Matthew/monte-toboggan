# even.py : the arms were painted from four photos with different light, which left darker and lighter pieces; here the light on them follows the way they face, all the way round
import sys
from fixd import *
def even(n,src=None,cloth=False,k=.85):
    j,im0,P,N,U,I,si,sw=load(n); aw=arms(j,si,sw); O=grow(raster(im0.shape,P,N,U,I[aw[I].max(1)>.6],aw[:,None]),4); im=cv2.imread(src or f'/tmp/ppl_new/{n}.webp'); H,W=im.shape[:2]; ok=np.isfinite(O[...,0]); X,Y,Z,NX,NY,NZ,A=[np.nan_to_num(O[...,q]) for q in range(7)]; T=Y[ok].max()
    lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32); out=lab.copy(); arm=ok&(A>.55)&(Y>.30*T)
    skin=arm&(lab[...,1]>134)&(lab[...,1]<158)&(lab[...,2]>138)&(lab[...,2]<174)&(lab[...,0]>60); hand=.0
    for m in [skin]+([arm&~skin] if cloth else []):
        if m.sum()<400: continue
        f=m.astype(np.float32); bl=cv2.GaussianBlur(f,(0,0),5); # what each piece of the picture shows, and what an arm lit from the front should show there
        ang=np.arctan2(np.abs(NX),NZ); b=np.linspace(0,np.pi,13); bc=(b[1:]+b[:-1])/2; w=ss(.44*T,.52*T,Y) if m is skin else np.ones((H,W),np.float32)
        for c in range(3):
            low=cv2.GaussianBlur(lab[...,c]*f,(0,0),5)/np.maximum(bl,1e-3); v=[np.median(lab[...,c][m&(ang>=p)&(ang<q)]) if (m&(ang>=p)&(ang<q)).sum()>40 else np.nan for p,q in zip(b[:-1],b[1:])]; v=np.array(v); g=np.isfinite(v); v=np.interp(bc,bc[g],v[g]); v=np.convolve(np.pad(v,2,'edge'),[.1,.25,.3,.25,.1],'valid'); tgt=np.interp(ang,bc,v); out[...,c]-=np.where(m,k*w*(low-tgt),0)
    return cv2.cvtColor(out.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
if __name__=='__main__':
    for n in sys.argv[1:]: cv2.imwrite(f'/tmp/ppl_new/{n.strip("+")}.webp',even(n.strip('+'),f'/tmp/w63/descida/models/people/{n.strip("+")}.webp',n.endswith('+')),[cv2.IMWRITE_WEBP_QUALITY,90])
