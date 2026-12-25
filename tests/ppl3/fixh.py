from fixw import load,raster,grow,arms,ss,np,cv2
def main():
    j,im,P,N,U,I,si,sw=load('hatlady'); H,W=im.shape[:2]; aw=arms(j,si,sw); hd=(np.isin(si,[j['names'].index('head')])*sw).sum(1)/sw.sum(1)
    O=grow(raster(im.shape,P,N,U,I,np.stack([aw,hd],1)),6); ok=np.isfinite(O[...,0]); X,Y,Z,A,Hd=[O[...,k] for k in (0,1,2,6,7)]; FW=215; xx=np.mgrid[0:H,0:W][1]; out=im.astype(np.float32); T=1.67; hat=xx>W-80
    th=np.degrees(np.arctan2(np.abs(X-.008),Z)); side=(xx>=2*FW)&~hat
    row=(np.interp(Y,np.linspace(1.3,1.56,60),[np.median(np.mgrid[0:H,0:W][0][ok&(xx<FW)&(np.abs(Y-y)<.004)&(np.abs(X)<.05)]) if (ok&(xx<FW)&(np.abs(Y-y)<.004)&(np.abs(X)<.05)).sum()>3 else np.nan for y in np.linspace(1.3,1.56,60)]))
    row=np.nan_to_num(row,nan=100).astype(np.float32)
    # hair all round the sides from the hair of the back photo, skin of the cheek and jaw from the front photo
    rng=np.random.RandomState(4); lut=np.zeros(1440,np.float32)
    for sg_,am in ((2.2,.55),(5,.8),(14,.6)): q=cv2.GaussianBlur(np.tile(rng.randn(1440).astype(np.float32),3)[None],(0,0),sg_)[0][1440:2880]; lut+=am*q/q.std()
    lut/=lut.std(); sm=cv2.cvtColor(im[:,FW+92:FW+124],cv2.COLOR_BGR2HSV); base=np.zeros((H,3),np.float32)
    for r_ in range(H): base[r_]=im[r_,FW+92:FW+124].reshape(-1,3).mean(0)
    base=cv2.GaussianBlur(base.reshape(H,1,3),(1,43),0,sigmaY=7).reshape(H,3); hb=base[np.clip(row,44,118).astype(int)]
    an=np.nan_to_num((np.sign(X)*th+180)*4+10*np.sin(Y*46+np.sign(X)*th*.03)+5*np.sin(Y*110)); st=np.interp(an,np.arange(1440),lut); low=np.nan_to_num(ss(1.46,1.38,Y)); hair=hb*(1.22+.20*st+.10*np.interp(an*.31%1440,np.arange(1440),lut))[...,None]; hair=hair*(1-low[...,None]*.5)+low[...,None]*.5*np.array([92,128,168],np.float32)*(1+.18*st)[...,None]
    q=ok&(xx<FW)&(Y>1.41)&(Y<1.55); k1,k0=np.polyfit(X[q],xx[q],1); q2=q; r1,r0=np.polyfit(Y[q2],np.mgrid[0:H,0:W][0][q2],1); print('fit',k1,k0,'res',np.std(xx[q]-k1*X[q]-k0),'row',r1,r0,np.std(np.mgrid[0:H,0:W][0][q2]-r1*Y[q2]-r0))
    lim=np.interp(Y,[1.40,1.43,1.46,1.50,1.54],[14,17,20.5,23.5,24]); c0=k1*.008+k0; fx=np.nan_to_num(c0+np.clip(k1*X+k0-c0,-lim,lim)); skin=cv2.remap(im,np.nan_to_num(fx).astype(np.float32),row,cv2.INTER_LINEAR).astype(np.float32)
    cs=cv2.GaussianBlur(im,(0,0),sigmaX=1.2,sigmaY=3.5); fc=np.nan_to_num(c0+np.sign(X)*np.minimum(lim-1.5,17.5)).astype(np.float32); fr=np.maximum(row,r1*1.482+r0).astype(np.float32); fill=cv2.remap(cs,fc,fr,cv2.INTER_LINEAR).astype(np.float32)
    kf=np.nan_to_num(ss(-3.5,-.3,np.abs(k1*X+k0-c0)-lim))[...,None]; skin=skin*(1-kf)+fill*kf
    thh=np.interp(Y,[1.40,1.43,1.46,1.50,1.54],[33,38,45,51,52]); hh=np.nan_to_num(ss(-2.,2.,th-thh+2*st)); C=hair*hh[...,None]+skin*(1-hh[...,None])
    zone=np.nan_to_num(ss(1.392,1.412,Y)*ss(1.575,1.56,Y))*ok*~hat; w=zone*np.where(side,1.,np.nan_to_num(np.maximum(ss(-3,0,th-thh),ss(-4,-2.5,np.abs(k1*X+k0-c0)-lim)))*(xx<FW)); w=cv2.GaussianBlur(w.astype(np.float32),(3,3),0)[...,None]; out=out*(1-w)+C*w
    # the deep shadow of the arm in the photos was printed on the cloth: lifted to the light of the cloth around it
    o8=out.clip(0,255).astype(np.uint8); L=cv2.cvtColor(o8,cv2.COLOR_BGR2LAB).astype(np.float32); cloth=ok&~hat&(Y>.93)&(Y<1.36)&(np.abs(L[...,1]-130)<8)
    hairy=(cv2.cvtColor(o8,cv2.COLOR_BGR2HSV)[...,1]>95)
    m=(cloth&~hairy).astype(np.float32); ref=cv2.GaussianBlur(L[...,0]*m,(0,0),16)/np.maximum(cv2.GaussianBlur(m,(0,0),16),1e-3); back=(xx>=FW)
    d=(ref-L[...,0]); bad=cloth&back&(d>np.where(np.abs(X)>.07,15,24)); bad=cv2.dilate(bad.astype(np.uint8),np.ones((5,5),np.uint8))*cloth; print('cloth',cloth.sum(),'bad',int(bad.sum()))
    fl=cv2.inpaint(o8,bad.astype(np.uint8),5,cv2.INPAINT_TELEA).astype(np.float32); tex=(out-cv2.GaussianBlur(out,(0,0),2.5)); k=cv2.GaussianBlur(bad.astype(np.float32),(5,5),0)[...,None]; out=out*(1-k)+(fl+.35*np.roll(tex,40,0))*k
    return j,im,O,out,None
if __name__=='__main__':
    j,im,O,out,_=main(); o=out.clip(0,255).astype(np.uint8); cv2.imwrite('/tmp/ppl3/hatlady_fix.webp',o,[cv2.IMWRITE_WEBP_QUALITY,90]); cv2.imwrite('/tmp/ppl_new/hatlady.webp',o,[cv2.IMWRITE_WEBP_QUALITY,90])
