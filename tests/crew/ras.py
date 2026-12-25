import numpy as np, cv2
def raster(P,U,N,I,tex,ax,Z0,Z1,Y0,Y1,H,sgn=1):
    # orthographic picture seen along +x (sgn=1: from the front). screen x runs with the lateral axis so that the picture looks as from outside
    W=int(H*(Z1-Z0)/(Y1-Y0)); sx=lambda p:(p[:,2]-Z0)/(Z1-Z0)*W if sgn<0 else (Z1-p[:,2])/(Z1-Z0)*W
    X=sx(P); Y=(Y1-P[:,1])/(Y1-Y0)*H; D=P[:,0]*sgn; img=np.zeros((H,W,3),'f4'); zb=np.full((H,W),-9.,'f4'); tid=np.full((H,W),-1,'i4'); th,tw=tex.shape[:2]
    for t,(a,b,c) in enumerate(I):
        xs=X[[a,b,c]]; ys=Y[[a,b,c]]; x0,x1=int(max(0,xs.min())),int(min(W-1,np.ceil(xs.max()))); y0,y1=int(max(0,ys.min())),int(min(H-1,np.ceil(ys.max())))
        if x1<x0 or y1<y0: continue
        gx,gy=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5); d=(xs[1]-xs[0])*(ys[2]-ys[0])-(xs[2]-xs[0])*(ys[1]-ys[0])
        if abs(d)<1e-9: continue
        w1=((gx-xs[0])*(ys[2]-ys[0])-(xs[2]-xs[0])*(gy-ys[0]))/d; w2=((xs[1]-xs[0])*(gy-ys[0])-(gx-xs[0])*(ys[1]-ys[0]))/d; w0=1-w1-w2; m=(w0>=-1e-4)&(w1>=-1e-4)&(w2>=-1e-4)
        if not m.any(): continue
        z=w0*D[a]+w1*D[b]+w2*D[c]; sub=zb[y0:y1+1,x0:x1+1]; m&=z>sub
        if not m.any(): continue
        sub[m]=z[m]; u=w0*U[a,0]+w1*U[b,0]+w2*U[c,0]; v=w0*U[a,1]+w1*U[b,1]+w2*U[c,1]
        s=cv2.remap(tex,(u*tw-.5).astype('f4'),(v*th-.5).astype('f4'),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
        img[y0:y1+1,x0:x1+1][m]=s[m]; tid[y0:y1+1,x0:x1+1][m]=t
    return img,zb,tid
