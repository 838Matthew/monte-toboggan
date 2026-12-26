# wash.py [names] : the last clean of the street people's clothes, straight on the finished pictures in descida/models/people:
# marks left by the photo (fingers on trousers, green light, a red shade at a cuff) are found by where they are on the body and by their colour, and cloth is put there instead
# view.py-like check: wash.py -v OUT.jpg names   shows front, side, back and other side
import sys,json,os,numpy as np,cv2
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from tex3d import raster
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../descida/models/people/')
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def load(n):
    b=open(D+n+'.bin','rb').read(); L=int.from_bytes(b[:4],'little'); h=json.loads(b[4:4+L]); N=h['n']; o=4+L; f=lambda t,k,s:np.frombuffer(b,t,k,s)
    P=f('<i2',N*3,o).reshape(-1,3)/8000; o+=N*6+(2 if N%2 else 0); U=f('<u2',N*2,o).reshape(-1,2)/65535; o+=N*4; Nq=f('i1',N*4,o).reshape(-1,4)[:,:3]/127; o+=N*4; si=f('u1',N*4,o).reshape(-1,4); o+=N*4; sw=f('u1',N*4,o).reshape(-1,4)/255; o+=N*4; I=f('<u2',h['i'],o).reshape(-1,3).astype(int)
    return h,cv2.imread(D+n+'.webp'),P.astype(np.float32),Nq.astype(np.float32),U.astype(np.float32),I,si,sw.astype(np.float32)
def geo(n):
    h,im,P,N,U,I,si,sw=load(n); w=lambda *k:(np.isin(si,[i for i,q in enumerate(h['names']) if q[:3] in k])*sw).sum(1)/np.maximum(sw.sum(1),1e-6)
    O=raster(im.shape,P,N,U,I,np.stack([w('arm','for','han'),w('hea'),w('han'),w('foo')],1)); ok=np.isfinite(O[...,0]); from scipy.ndimage import distance_transform_edt as edt
    d,(iy,ix)=edt(~ok,return_indices=True); O=O[iy,ix]; near=d<7; return im,near,*[O[...,k] for k in range(10)],(P,N,U,I)
def view(n,im,g,H=620):
    P,N,U,I=g; T=P[:,1].max(); s=H*.96/T; W=int(H*.52); h,w=im.shape[:2]; outs=[]; uv=U*[w,h]-.5
    for a in (0,1.45,np.pi,-1.45):
        c,q=np.cos(a),np.sin(a); x=P[:,0]*c-P[:,2]*q; z=P[:,0]*q+P[:,2]*c; X=np.stack([W/2+x*s,H*.98-P[:,1]*s],1); lit=.62+.38*np.clip(N[:,0]*(-.35*c+.0)+N[:,2]*.5*c+N[:,1]*.45+.45,0,1); Zb=np.full((H,W),-9.,np.float32); o=np.full((H,W,3),(196,205,210),np.float32)
        for t in I:
            p=X[t]; x0,y0=np.floor(p.min(0)).astype(int); x1,y1=np.ceil(p.max(0)).astype(int); x0=max(x0,0);y0=max(y0,0);x1=min(x1,W-1);y1=min(y1,H-1)
            if x1<x0 or y1<y0: continue
            A,B,C=p; d=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1])
            if abs(d)<1e-9: continue
            yy,xx=np.mgrid[y0:y1+1,x0:x1+1]; l0=((B[1]-C[1])*(xx-C[0])+(C[0]-B[0])*(yy-C[1]))/d; l1=((C[1]-A[1])*(xx-C[0])+(A[0]-C[0])*(yy-C[1]))/d; l2=1-l0-l1; m=(l0>=-.01)&(l1>=-.01)&(l2>=-.01)
            if not m.any(): continue
            zz=l0*z[t[0]]+l1*z[t[1]]+l2*z[t[2]]; m&=zz>Zb[yy,xx]; yy,xx=yy[m],xx[m]; Zb[yy,xx]=zz[m]; u=(l0[m,None]*uv[t[0]]+l1[m,None]*uv[t[1]]+l2[m,None]*uv[t[2]]); L=(l0[m]*lit[t[0]]+l1[m]*lit[t[1]]+l2[m]*lit[t[2]])
            o[yy,xx]=im[np.clip(u[:,1].round().astype(int),0,h-1),np.clip(u[:,0].round().astype(int),0,w-1)]*L[:,None]
        outs.append(o)
    return np.hstack(outs).clip(0,255).astype(np.uint8)
lab=lambda im:cv2.cvtColor(im.astype(np.float32)/255,cv2.COLOR_BGR2LAB); bgr=lambda l:(cv2.cvtColor(l.astype(np.float32),cv2.COLOR_LAB2BGR)*255).clip(0,255)
G=lambda q,s:cv2.GaussianBlur(q.astype(np.float32),(0,0),s)
def soft(m,g=2,s=1.6): return np.clip(G(cv2.dilate(m.astype(np.uint8),np.ones((2*g+1,2*g+1),np.uint8)),s)*1.0,0,1)[...,None]
def rowtone(L,m,y,Y,q=60): # the colour of a piece of clothing at every height, taken from the dots of m
    b=np.linspace(Y[m].min(),Y[m].max(),q); i=np.digitize(Y[m],b); v=[np.median(L[m][i==k],0) if (i==k).sum()>12 else [np.nan]*3 for k in range(q+1)]; v=np.array(v,np.float32); r=np.arange(q+1); 
    for c in range(3): g=np.isfinite(v[:,c]); v[:,c]=np.interp(r,r[g],v[g,c]); v[:,c]=np.convolve(np.pad(v[:,c],4,'edge'),np.ones(9)/9,'valid')
    return np.stack([np.interp(y,np.r_[b,b[-1]+.01],v[:,c]) for c in range(3)],-1).astype(np.float32)
def frontof(X,Y,ok): # the dots of the front picture: there the place across is simply the place on the body
    H,W=ok.shape; yy,xx=np.mgrid[0:H,0:W]; q=ok&(xx<150); k=-np.polyfit(Y[q],yy[q],1)[0]; c=np.median((xx-X*k)[q]); return ok&(np.abs(xx-c-X*k)<3)&(xx<2*c+4)
def hatlady():
    im,ok,X,Y,Z,NX,NY,NZ,arm,head,hand,foot,g=geo('hatlady'); L=lab(im); H,W=ok.shape; FW=215; xx=np.mgrid[0:H,0:W][1]; leg=ok&(arm<.35)&(Y>.135)&(Y<.80)&(xx<1106); fr=leg&(xx<FW)&(np.abs(X)>.02)
    tone=rowtone(L,fr&(NZ>.5),Y,Y); d=L-tone; bad=leg&(xx>=FW)&((np.hypot(d[...,1],d[...,2])>6.5)|(d[...,0]<-20)|(np.abs(d[...,1])>4.5)); bad=cv2.morphologyEx(bad.astype(np.uint8),cv2.MORPH_OPEN,np.ones((2,2),np.uint8))>0
    src=np.zeros_like(L); fine=L-np.dstack([G(L[...,k],7) for k in range(3)]); f=fine[:,:FW]; f=np.hstack([f[:,38:175],f[:,38:175][:,::-1]]); f=f[:,np.arange(W)%f.shape[1]]; src=tone+f*.9
    # the back and the sides take the cloth's own colour everywhere, and their marks get cloth from the front
    w=soft(bad,3,2.2)*(leg*ss(.80,.785,Y))[...,None]; low=np.dstack([G(np.where(leg,L[...,k],0),9)/np.maximum(G(leg,9),1e-3) for k in range(3)]); o=L.copy(); s=(leg&(xx>=FW))[...,None]; o[...,1:]=np.where(s,L[...,1:]-(low-tone)[...,1:]*.85,L[...,1:]); o=o*(1-w)+src*w
    # green light low on the shirt's back and at the shoes
    sh=ok&(arm<.5)&(head<.5)&(Y>.86)&(Y<1.32)&(xx>=FW)&(xx<1106); o[...,1]=np.where(sh&(o[...,1]<1.),1.+(o[...,1]-1.)*.2,o[...,1]); ft=ok&(Y<=.16)&(xx<1106)&(L[...,1]<0); o[...,1]=np.where(ft,2,o[...,1]); return im,bgr(o),ok,g,bad
def farmer():
    im,ok,X,Y,Z,NX,NY,NZ,arm,head,hand,foot,g=geo('farmer'); L=lab(im); H,W=ok.shape; F=frontof(X,Y,ok); leg=ok&(arm<.35)&(Y>.365)&(Y<.80)
    fr=leg&F&(NZ>.5); tone=rowtone(L,fr,Y,Y); low=np.dstack([G(np.where(leg,L[...,k],0),11)/np.maximum(G(leg,11),1e-3) for k in range(3)]); rest=leg&~F; bk=rowtone(L,rest,Y,Y); print('front',np.median(L[fr],0),'rest',np.median(L[rest],0))
    o=L.copy(); w=(ss(.365,.385,Y)*ss(.80,.785,Y)*leg)[...,None]
    mid=tone*.62+bk*.38; mid[...,0]=tone[...,0]*.75+bk[...,0]*.25 # one pair of trousers: worn blue with the earth of the field on it, all the way round
    o=np.where(leg[...,None],o+w*((mid-low)*np.array([.75,.9,.9],np.float32)),o); return im,bgr(o),ok,g,leg
def avo():
    im,ok,X,Y,Z,NX,NY,NZ,arm,head,hand,foot,g=geo('avo'); L=lab(im); a=ok&(arm>.5)&(Y>.62)&(Y<1.2); cl=a&(L[...,2]<-10); red=a&(L[...,1]>3)&(L[...,0]<np.where(hand<.45,33,21))&(L[...,2]>-9); red=cv2.morphologyEx(red.astype(np.uint8),cv2.MORPH_OPEN,np.ones((2,2),np.uint8))>0; m=np.median(L[cl&(Y<.95)],0); print('red',red.sum(),m)
    o=L.copy(); w=soft(red,2,1.2)*a[...,None]*(L[...,:1]<np.where(hand<.45,46,27)[...,None]); n=np.dstack([np.clip(L[...,0],m[0]*.75,m[0]*1.2),np.full(ok.shape,m[1]),np.full(ok.shape,m[2])]); o=o*(1-w)+n*w; return im,bgr(o),ok,g,red
def mother(): # her linen top was the colour of her skin: a deeper coral, so that neckline and shoulders can be read from the road
    im,ok,X,Y,Z,NX,NY,NZ,arm,head,hand,foot,g=geo('mother'); L=lab(im); m=ok&(Y>.80)&(Y<1.46)&(head<.5); A_,B_=[cv2.medianBlur(L[...,k],5) for k in (1,2)]; A_,B_=G(A_,1.5),G(B_,1.5); c=(m&(A_-.72*B_>3.5)&(L[...,0]>34)&(B_>4)&(arm<.62)).astype(np.uint8); c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(17,17))); c=cv2.morphologyEx(c,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(5,5)))*(m&(L[...,0]>34)&(B_>2)); w=np.clip(G(c,1.1)*1.6-.3,0,1)
    o=L.copy(); o[...,0]-=w*(13+.10*(L[...,0]-65)); o[...,1]+=w*13; o[...,2]+=w*9; return im,bgr(o),ok,g,w>.5
def pack(): # a brown mark on the jaw below the ear
    im,ok,X,Y,Z,NX,NY,NZ,arm,head,hand,foot,g=geo('pack'); L=lab(im); m=ok&(arm<.4)&(Y>1.50)&(Y<1.655)&(np.abs(X)>.035)&(Z>-.045)&(L[...,1]>4); t=rowtone(L,m&(L[...,0]>48),Y,Y); d=L[...,0]-t[...,0]; bad=m&(d<-9); print('dark',bad.sum()); w=soft(bad,2,1.4)*m[...,None]; return im,bgr(L*(1-w)+t*w),ok,g,bad
VX=slice(0,1288)
FIX=dict(mother=mother,pack=pack,hatlady=hatlady,farmer=farmer,avo=avo)
if __name__=='__main__':
    v=sys.argv[1]=='-v'; out=sys.argv[2] if v else None; N=sys.argv[3:] if v else sys.argv[1:]; S=[]
    for n in N:
        im,o,ok,g,bad=FIX[n](); o=o.clip(0,255).astype(np.uint8)
        if v: S.append(np.hstack([view(n,im,g)[:,VX],view(n,o,g)[:,VX]]))
        else: cv2.imwrite(D+n+'.webp',o,[cv2.IMWRITE_WEBP_QUALITY,90]); print(n,'written')
    if v: cv2.imwrite(out,np.vstack(S))
