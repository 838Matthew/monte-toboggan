from tex3d import *
def arms(j,si,sw):
    k=[i for i,q in enumerate(j['names']) if q[:3] in ('arm','for','han')]; return (np.isin(si,k)*sw).sum(1)/sw.sum(1)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def grow(O,n): # the paint also runs a few dots over the edge of every piece, or a light line shows along the seams
    from scipy.ndimage import distance_transform_edt as edt
    H,W=O.shape[:2]; out=O.copy(); ok=np.isfinite(O[...,0]); d,(iy,ix)=edt(~ok,return_indices=True); m=(~ok)&(d<=n); out[m]=O[iy[m],ix[m]]; return out
def main():
    j,im,P,N,U,I,si,sw=load('waiter'); H,W=im.shape[:2]; aw=arms(j,si,sw); hd=(np.isin(si,[j['names'].index('head')])*sw).sum(1)/sw.sum(1)
    O=raster(im.shape,P,N,U,I,np.stack([aw,hd],1)); ok0=np.isfinite(O[...,0]); O=grow(O,6); ok=np.isfinite(O[...,0]); X,Y,Z=O[...,0],O[...,1],O[...,2]; A=O[...,6]; Hd=O[...,7]
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype(np.float32); out=im.astype(np.float32); FW=223
    zc=(np.nanpercentile(Z[ok&(A<.2)&(Y>1.1)&(Y<1.3)],2)+np.nanpercentile(Z[ok&(A<.2)&(Y>1.1)&(Y<1.3)],98))/2; print('zc',zc)
    body=ok&(A<.5)&(Y>1.045)&(Y<1.47); th=np.degrees(np.arctan2(np.abs(X),Z-zc)) # 0 in front, 90 at the side
    # clean samples, row by row, mirrored back and forth: the apron from the middle of the bib, the shirt from the middle of the back
    def strip(x0,x1,wd):
        s=im[:,x0:x1].astype(np.float32); m=np.concatenate([s,s[:,::-1]],1); return m
    ap=strip(82,140,0); sh=strip(FW+80,FW+142,0); yy,xx=np.mgrid[0:H,0:W]; arc=(np.radians(th)*.15/1.8*H).astype(np.float32); arc=np.nan_to_num(arc)
    def samp(s,o): u=(arc+o).astype(int)%s.shape[1]; return s[yy,u]
    apC=samp(ap,3); shC=samp(sh,11)
    top=1.362; edge=np.interp(Y,[1.05,1.12,1.20,1.28,top],[104,84,66,52,43]); ins=(Y<top)*ss(2.5,-2.5,th-edge)
    ins=np.nan_to_num(ins); front=(xx<FW); dark=ss(120,70,g)
    want=ins; have=dark; keep=front*ss(.35,.15,np.abs(want-have)) # the photo stays where it already shows the right cloth
    C=apC*want[...,None]+shC*(1-want[...,None]); w=(body*(1-keep)); low=ss(1.045,1.065,Y); w=np.nan_to_num(w*low*ss(1.47,1.44,Y)); 
    side=(xx>=2*FW); w=np.where(front|side,w,np.nan_to_num(body*(th<135)*low*ss(1.47,1.44,Y)*np.abs(want-have)))
    w=np.where(np.nan_to_num(body*(want>.9)*(g>62)*low)>0,1.,w); w=cv2.GaussianBlur(w.astype(np.float32),(3,3),0); out=out*(1-w[...,None])+C*w[...,None]
    # the strap: every dark dot between bib and collar goes, then one clean band over the shoulder and round the neck
    hz=ok&(A<.6)&(np.abs(X)<.17)&((np.abs(X)>.062)|(Z<zc+.02))&(Y>1.36)&(Y<np.where(Z<zc+.03,1.548,1.535)); g2=cv2.cvtColor(out.clip(0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY); lab=cv2.cvtColor(out.clip(0,255).astype(np.uint8),cv2.COLOR_BGR2LAB).astype(int); dk=(hz&(g2<150)&(np.abs(lab[...,1]-128)<9)).astype(np.uint8); dk=cv2.dilate(dk,np.ones((7,7),np.uint8))*hz
    o8=cv2.inpaint(out.clip(0,255).astype(np.uint8),dk.astype(np.uint8),4,cv2.INPAINT_TELEA); k=cv2.GaussianBlur(dk.astype(np.float32),(3,3),0)[...,None]; out=out*(1-k)+o8*k
    NZ=O[...,5]
    def zat(x,y,f): q=ok&(np.abs(X-x)<.014)&(np.abs(Y-y)<.012)&(Hd<.6)&((NZ>0) if f else (NZ<=0)); return float(np.median(Z[q])) if q.sum()>3 else zc
    D=np.full(ok.shape,9.,np.float32); Pt=np.stack([X,Y,Z],-1)
    for s_ in (1,-1):
        L=[(s_*.100,1.345,zat(s_*.1,1.345,1)),(s_*.096,1.40,zat(s_*.096,1.40,1)),(s_*.090,1.45,zat(s_*.090,1.45,1)),(s_*.084,1.49,zat(s_*.084,1.49,1)),(s_*.082,1.508,zc+.03),(s_*.078,1.513,zc+.0),(s_*.066,1.522,-.016),(s_*.045,1.527,-.029),(s_*.022,1.530,-.040),(0,1.531,-.045)]
        print([tuple(round(q,3) for q in p) for p in L])
        for a,b in zip(L[:-1],L[1:]):
            a,b=np.array(a),np.array(b); t=np.clip(((Pt-a)@(b-a))/((b-a)@(b-a)),0,1); D=np.fmin(D,np.linalg.norm(Pt-a-t[...,None]*(b-a),axis=-1))
    q=np.nan_to_num(ss(.0135,.0105,D))*ok*(Y<1.56); sh_=np.nan_to_num(ss(.022,.012,D))*ok*(Y<1.56)*.16; out=out*(1-sh_[...,None]); out=out*(1-q[...,None])+np.array([34,28,28],np.float32)*q[...,None]
    med=cv2.medianBlur(cv2.medianBlur(out.clip(0,255).astype(np.uint8),7),7).astype(np.float32); z=ok&(A<.6)&(Y>1.05)&(Y<1.52)&(np.abs(X)<.2)&((np.abs(X)>.062)|(Y<1.36)|(Z<zc)); df=(np.abs(med-out).mean(2)>26)&z&(np.nan_to_num(D,nan=9)>.0145); k=cv2.GaussianBlur(cv2.dilate(df.astype(np.uint8),np.ones((3,3),np.uint8)).astype(np.float32),(3,3),0)*z*(np.nan_to_num(D,nan=9)>.0125); out=out*(1-k[...,None])+med*k[...,None]
    return j,im,O,out,(X,Y,Z,A,Hd,th,ok,zc)
if __name__=='__main__':
    j,im,O,out,_=main(); o=out.clip(0,255).astype(np.uint8); cv2.imwrite('/tmp/ppl3/waiter_fix.webp',o,[cv2.IMWRITE_WEBP_QUALITY,90]); cv2.imwrite('/tmp/ppl_new/waiter.webp',o,[cv2.IMWRITE_WEBP_QUALITY,90]); cv2.imwrite('/tmp/ppl3/wfix.jpg',o)
