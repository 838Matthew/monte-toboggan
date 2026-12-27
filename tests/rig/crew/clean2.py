import sys; OUT=sys.argv[3]
src=open('/tmp/crew/spots.py').read().split("if __name__")[0]; exec(src)
big=(~cloth)&(~small); Jn=D['JOINTS_0'].astype(int); Wt=D['WEIGHTS_0'].astype(float); Wt/=Wt.sum(1,keepdims=True); leg=(Wt*((Jn==0)|(Jn>=20))).sum(1)[I].mean(1); print('leg cloth',((leg>.5)&big&(c[:,1]>-.42)&(c[:,1]<.03)).sum()); big&=~((leg>.5)&(c[:,1]<.03)&(c[:,1]>-.42)); badv=np.zeros(w.max()+1,bool); badv[F[big].reshape(-1)]=True
use=(~big)&(~badv[F].any(1))&(c[:,1]<.345)&(c[:,1]>-.43); use|=(leg>.45)&(c[:,1]<.012)&(c[:,1]>-.42) # where a hand lay on the hip its shade stayed on the cloth
# palest straps, cuffs etc stay; paint a mask of the cloth in the picture
m=np.zeros((H,W_),np.uint8); q=np.round(T*np.array([W_,H])-.5).astype(np.int32)
for t in q[use]: cv2.fillConvexPoly(m,t,255)
o=np.zeros_like(m)
for t in q[~use]: cv2.fillConvexPoly(o,t,255)
m[(o>0)]=0; hard=m.copy(); grow=cv2.dilate(m,np.ones((7,7),np.uint8)); grow[o>0]=0; m=grow; m[1024:]=0
t=tex.astype(np.float32); L=t@np.array([.3,.59,.11],np.float32); base=np.median(L[hard>0]); tint=np.median(t[hard>0],0)/base; print('base',base,'tint',tint.round(3))
ym=np.zeros((H,W_),np.float32)
for t_,y_ in zip(q,c[:,1]): cv2.fillConvexPoly(ym,t_,1. if y_>.03 else 0.,)
ym=cv2.dilate(ym,np.ones((5,5),np.uint8)); d=base-L; K=np.where(ym>.5,24.,34.).astype(np.float32); dn=np.where(d>0,K*np.tanh(d*.9/K),18*np.tanh(d*.8/18)); L2=base-dn
from scipy.spatial import cKDTree
# scraps of the photograph with hard edges: the large light and shade is smoothed over the body itself, the weave stays
pt=(P[I][:,:,None]*1).reshape(-1,3); ct=np.concatenate([c]+[P[I][:,k]*.6+c*.4 for k in range(3)]); uvc=np.concatenate([T.mean(1)]+[T[:,k]*.6+T.mean(1)*.4 for k in range(3)]); own=np.tile(np.arange(n),4); ok=use[own]
Lp=L2[np.clip((uvc[:,1]*H).astype(int),0,H-1),np.clip((uvc[:,0]*W_).astype(int),0,W_-1)]; fn=np.cross(P[I][:,1]-P[I][:,0],P[I][:,2]-P[I][:,0]); fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-12; nn=fn[own]
tr=cKDTree(ct[ok]); Lq=Lp[ok]; Nq=nn[ok]; RAD=.024; CTK=ct[ok]; vs=np.zeros(len(P)); nb=tr.query_ball_point(P,RAD)
for i,b_ in enumerate(nb):
    if not b_: vs[i]=base; continue
    b_=np.array(b_); g_=np.exp(-((CTK[b_]-P[i])**2).sum(1)/(2*(RAD*.5)**2))*np.clip(Nq[b_]@N[i],0,1)**2+1e-9
    vs[i]=(Lq[b_]*g_).sum()/g_.sum()
sm=np.full((H,W_),np.nan,np.float32)
for f in np.nonzero(use)[0]:
    q3=T[f]*np.array([W_,H])-.5; x0,y0=np.floor(q3.min(0)).astype(int)-1; x1,y1=np.ceil(q3.max(0)).astype(int)+2; X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)); a3,b3,c3=q3; de=(b3[1]-c3[1])*(a3[0]-c3[0])+(c3[0]-b3[0])*(a3[1]-c3[1])
    if abs(de)<1e-9: continue
    l1=((b3[1]-c3[1])*(X-c3[0])+(c3[0]-b3[0])*(Y-c3[1]))/de; l2=((c3[1]-a3[1])*(X-c3[0])+(a3[0]-c3[0])*(Y-c3[1]))/de; l3=1-l1-l2; g=(l1>-.15)&(l2>-.15)&(l3>-.15)&(X>=0)&(Y>=0)&(X<W_)&(Y<H); v=vs[I[f]]; sm[Y[g],X[g]]=(l1*v[0]+l2*v[1]+l3*v[2])[g]
has=~np.isnan(sm); s0=np.where(has,sm,0).astype(np.float32); k_=has.astype(np.float32); bl=cv2.GaussianBlur(s0,(0,0),3)/np.maximum(cv2.GaussianBlur(k_,(0,0),3),1e-4); sm=np.where(has,s0,bl)
mm=(m>0).astype(np.float32); lo=cv2.GaussianBlur(L2*mm,(0,0),5)/np.maximum(cv2.GaussianBlur(mm,(0,0),5),1e-3); L2=sm+.45*np.clip(L2-lo,-14,14)
chroma=t-L[...,None]*tint; chroma*=.2; new=np.clip(L2[...,None]*tint+chroma,0,255)
# pixels that were not cloth at all (a dark scrap): only their shape goes
a=cv2.GaussianBlur(m,(0,0),.8).astype(np.float32)/255; a[(m>0)&(cv2.erode(m,np.ones((3,3),np.uint8))>0)]=1; a[o>0]=0; a=a[...,None]
out=(t*(1-a)+new*a).round().astype(np.uint8); Image.fromarray(out).save(OUT)
rr=np.ptp(P,0).max()/2*.62; cc=(P.min(0)+P.max(0))/2
row=[np.hstack([draw(P,N,I,D,x,a_,b_,cc,rr,640)[0][:,150:490] for a_,b_ in((270,0),(225,0),(315,0),(90,0),(120,0))]) for x in(tex,out)]
cv2.imwrite('/tmp/cs/x.jpg',cv2.cvtColor(np.vstack(row),cv2.COLOR_RGB2BGR))
