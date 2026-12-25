# fixb.py : the backpacker. The pack, its straps and the shirt round the sides, painted by where they lie on the body
from fixd import geo,ss,np,cv2
from scipy.ndimage import map_coordinates as mc
def main():
    j,im,O,M=geo('pack'); H,W=im.shape[:2]; ok=np.isfinite(O[...,0]); X,Y,Z,NX,NY,NZ,A=[np.nan_to_num(O[...,k]) for k in range(7)]; yy,xx=np.mgrid[0:H,0:W]; aX=np.abs(X); s=np.sign(X); FW=209; row=(-339.92*Y+631.92).astype(np.float32); f32=np.float32
    XE=920; body=ok&(np.nan_to_num(O[...,6],nan=1)<.75)&((xx<XE)|~M); rm=lambda c,r:cv2.remap(im,c.astype(f32),r.astype(f32),cv2.INTER_LINEAR).astype(f32)
    # shirt: the clean middle of the chest, running back and forth round the side
    def tri(a,L): a=np.mod(a,2*L); return np.where(a>L,2*L-a,a)
    arcF=np.where(aX<.08,aX,.08+np.hypot(np.maximum(aX-.08,0),np.maximum(.125-Z,0)*(aX>.08))); shirt=rm(110.5+345.4*s*tri(arcF,.082),row)
    # pack: the clean cloth between the flap and the pocket for the top, the photo itself below, both running back and forth round its sides
    arcB=np.where(aX<.095,aX,.095+np.maximum(Z+.215,0)+.4*np.maximum(aX-.095,0)); ub=tri(arcB,.095); base=rm(319.7+346.3*s*ub,row)
    # the plain cloth of the pack, with its own soft folds
    pr=np.interp(Y,[1.25,1.52],[213,201]); smooth=cv2.GaussianBlur(im,(0,0),1.1); plain=cv2.remap(smooth,(319.7+346.3*s*np.minimum(ub,.088)).astype(f32),pr.astype(f32),cv2.INTER_LINEAR).astype(f32); navy=np.median(im[200:212,300:340].reshape(-1,3),0).astype(f32); plain=plain*.45+navy*.55
    top=ss(1.245,1.272,Y)[...,None]; pack=base*(1-top)+plain*top
    lit=1+.16*ss(1.36,1.48,Y)-.22*ss(-.20,-.12,Z)*(aX>.10); pack=pack*lit[...,None]
    zd=np.abs(np.hypot(np.maximum(aX-.055,0),np.maximum(Y-1.385,0)*1.0)-.062); zip_=(Z<-.17)&(Y>1.30)&(NZ<-.2); k=(ss(.0045,.002,zd)*zip_)[...,None]; pack=pack*(1-.55*k); k=(ss(.004,.002,np.abs(zd-.0065))*zip_)[...,None]; pack=pack+k*16
    seam=(np.abs(Z+.195)<.004)&(aX>.10)&(Y>1.11); pack=pack*(1-.4*cv2.GaussianBlur(seam.astype(f32),(3,3),0))[...,None]
    isP=body&(Y>1.075)&(Y<1.50); zb=np.interp(Y,[1.075,1.12,1.42,1.47,1.50],[-.165,-.105,-.105,-.12,-.155]); p=ss(.004,-.004,Z-zb)*isP*ss(.72,.5,A)
    # straps, one band each side from the shoulder down the chest and back under the arm to the pack
    st=np.zeros((H,W),f32); ed=np.zeros((H,W),f32)
    for g in (-1,1):
        def zat(x,y): q=body&(np.abs(aX-x)<.012)&(s==g)&(np.abs(Y-y)<.012)&(NZ>.05); return float(np.median(Z[q])) if q.sum()>3 else 0.
        def xat(y,z): q=body&(A<.6)&(s==g)&(np.abs(Y-y)<.012)&(np.abs(Z-z)<.015); return float(np.percentile(aX[q],85)) if q.sum()>3 else .175
        pts=[(x,y,zat(x,y)) for x,y in ([(.115,1.47),(.125,1.42),(.139,1.35),(.152,1.28),(.163,1.21)] if g>0 else [(.146,1.47),(.156,1.42),(.165,1.35),(.172,1.28),(.178,1.21)])]+[(xat(y,z),y,z) for y,z in ((1.15,.02),(1.13,-.03),(1.115,-.09),(1.112,-.12))]; wd=[.056,.056,.052,.046,.030,.024,.022,.022,.022]; print(g,[tuple(np.round(q,3)) for q in pts])
        D=np.full((H,W),9.,f32); WW=np.full((H,W),.04,f32); Pq=np.stack([aX,Y,Z],-1)
        for a,b,wa,wb in zip(pts[:-1],pts[1:],wd[:-1],wd[1:]):
            a=np.array(a);b=np.array(b); ab=b-a; t=np.clip(((Pq-a)@ab)/(ab@ab),0,1); d=np.linalg.norm(Pq-a-t[...,None]*ab,axis=-1); m=(d<D)&(s==g); D[m]=d[m]; WW[m]=(wa+(wb-wa)*t)[m]
        q=body&(s==g)&(Y<1.50); st=np.maximum(st,ss(.002,-.002,D-WW/2)*q); ed=np.maximum(ed,ss(.0035,.0015,np.abs(D-WW/2+.005))*q)
    strap=(navy*np.array([.86,.86,.86],f32))[None,None]*(1+.10*ss(.0,.10,Z))[...,None]*(1-.35*ed[...,None])
    C=shirt*(1-p[...,None])+pack*p[...,None]; sh=ss(.03,.0,np.maximum(Z-zb,0))*(1-p)*isP; C=C*(1-.35*sh[...,None]); C=C*(1-st[...,None])+strap*st[...,None]
    k=np.clip((np.abs(aX)/.145)**2,0,1)*.045; bs=(Y>1.03+k-.004)&(Y<1.09)&(Z<-.05); base2=ss(1.03+k-.004,1.03+k+.004,Y)*body*ss(-.085,-.105,Z)*(Y<1.12)*(1-p); C=C*(1-base2[...,None])+np.array([34,36,46],f32)*(1+.25*ss(1.05,1.085,Y))[...,None]*base2[...,None]
    zone=body*ss(.94,.96,Y)*ss(1.485,1.465,Y); front=(xx<FW); keepF=front*ss(.09,.082,aX); keepB=((xx>=FW)&(xx<2*FW)&(aX<.10)&(Y<1.26)&(Y>1.10))*1.; w=zone*(1-np.maximum(keepF,keepB)); up=ss(1.425,1.445,Y)*(Z>-.10); w=w*(1-up)
    w=cv2.GaussianBlur(w.astype(f32),(3,3),0)*body; w=w[...,None]
    out=im*(1-w)+C*w
    # the grey of the shirt without its yellow stains, and no dark blots of the strap on the sleeves
    lab=cv2.cvtColor(out.clip(0,255).astype(np.uint8),cv2.COLOR_BGR2LAB).astype(f32); g=ok&(Y>.98)&(Y<1.52)&(lab[...,0]>115)&(np.abs(lab[...,1]-128)<9)&(np.abs(lab[...,2]-128)<14); m=np.median(lab[g][:,1:],0); lab[g,1:]=lab[g,1:]*.35+m*.65; out=cv2.cvtColor(lab.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
    sl=ok&(A>.6)&(Y>1.22)&(Y<1.52); q=(lab[...,0]<135)&(np.abs(lab[...,1]-128)<9); bad=cv2.dilate((sl&q).astype(np.uint8),np.ones((7,7),np.uint8))*sl; print('sleeve',int(bad.sum())); return cv2.inpaint(out,bad.astype(np.uint8),4,cv2.INPAINT_TELEA).astype(f32)
if __name__=='__main__': cv2.imwrite('/tmp/ppl_new/pack.webp',main().clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90])
