# fixd.py : skin that had spilled from the arms onto the clothes, painted over with the cloth of the front and back photos
import sys
from fixw import load,raster,grow,arms,ss,np,cv2
def geo(n):
    j,im,P,N,U,I,si,sw=load(n); aw=arms(j,si,sw); O=grow(raster(im.shape,P,N,U,I,aw[:,None]),6)
    q=I[(aw[I].min(1)>.82)]; M=np.isfinite(raster(im.shape,P,N,U,q)[...,0]); q2=I[(aw[I].min(1)<=.82)]; O2=grow(raster(im.shape,P,N,U,q2,aw[:,None]),3); O[~M]=np.where(np.isfinite(O2[~M]),O2[~M],O[~M]); return j,im,O,cv2.dilate(M.astype(np.uint8),np.ones((2,2),np.uint8))>0
CL={ # cloth between waist and armpit: lowest and highest place, half width of clean cloth in the photos, columns of the front photo
 'girl':(.86,1.06,.085,323,1142,1.03,.925),'floral':(1.02,1.30,.115,323,1142,1.24,1.12),'mother':(.92,1.34,.118,335,1166,1.225,1.13),'young':(.98,1.34,.125,324,1140,1.25,0),'yellow':(.93,1.215,.112,207,925,1.20,0),'boy':(.69,.97,.082,337,1172,.90,0)}
def main(n):
    j,im,O,M=geo(n); H,W=im.shape[:2]; ok=np.isfinite(O[...,0]); X,Y,Z,NX,NY,NZ,A=[O[...,k] for k in range(7)]; yy,xx=np.mgrid[0:H,0:W]; y0,y1,L,FW,XE,ya,ye=CL[n]; al=.38+.42*np.nan_to_num(ss(ya+.012,ya-.012,Y)); yy=yy
    t=ok&((xx<XE)|~M)&(A<al+.07)&(Y>y0-.02)&(Y<y1+.02); fr=t&(A<.4)&(xx<FW)&(np.abs(X)<L); bk=t&(A<.4)&(xx>=FW)&(xx<2*FW)&(np.abs(X)<L)
    fk=np.polyfit(X[fr],xx[fr],1); bkk=np.polyfit(X[bk],xx[bk],1); fy=np.polyfit(Y[fr],yy[fr],1)
    # going round the side the pattern of the photo runs back towards the middle, so it meets itself without a seam
    ze=np.nanmedian(Z[t&(A<.4)&(xx<FW)&(np.abs(np.abs(X)-L)<.01)]); zb=np.nanmedian(Z[t&(A<.4)&(xx>=FW)&(xx<2*FW)&(np.abs(np.abs(X)-L)<.01)]); zm=(ze+zb)/2; print(n,'edge',ze,zb,'fit',fk,bkk)
    sg=np.where(xx>=2*FW,np.sign(X),np.sign(X)); out_=np.maximum(np.abs(X)-L,0); u=np.clip(L-1.15*np.abs(np.where(Z>zm,ze-Z,Z-zb))-out_,.005,L); u=np.where((np.abs(X)<L)&(xx<2*FW),np.abs(X),u)
    row=np.nan_to_num(fy[0]*Y+fy[1]).astype(np.float32); f=cv2.remap(im,np.nan_to_num(fk[0]*sg*np.where(np.abs(X)<L*.93,u,np.minimum(u,L*.93))+fk[1]).astype(np.float32),row,cv2.INTER_LINEAR).astype(np.float32); b=cv2.remap(im,np.nan_to_num(bkk[0]*sg*np.minimum(u,L*.86)+bkk[1]).astype(np.float32),row,cv2.INTER_LINEAR).astype(np.float32)
    k=np.nan_to_num(ss(-.02,.02,Z-zm))[...,None]; C=f*k+b*(1-k)
    lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(int); hue={'girl':lab[...,1]<172,'floral':lab[...,1]<147,'mother':lab[...,1]<141,'young':lab[...,1]>134,'yellow':lab[...,2]<174,'boy':lab[...,1]>135}[n]; edge=(np.abs(X)>L*.92)|(A>.25)
    w=np.where(xx>=2*FW,1.,(edge&(hue|(lab[...,0]<95)))*1.)*t; w=cv2.dilate(w.astype(np.float32),np.ones((5,5),np.uint8))*t*np.nan_to_num(ss(y0-.02,y0+.01,Y)*ss(y1+.02,y1-.01,Y))*np.nan_to_num(ss(al+.07,al-.02,A)); w=cv2.GaussianBlur(w.astype(np.float32),(3,3),0)[...,None]
    return im*(1-w)+C*w
if __name__=='__main__':
    for n in sys.argv[1:]: cv2.imwrite(f'/tmp/ppl_new/{n}.webp',main(n).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90])
