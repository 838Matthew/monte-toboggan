# thigh.py IN.png OUT.png : where his hand lay on the thigh a brown shadow is left in the picture; and its hollow in the surface directions (n3.npy)
import sys; a_=sys.argv[1:3]
s=open('/tmp/crew/arm.py').read(); i=s.index("ang=np.radians"); s=s[:i]; exec(s[:s.rindex('\n')])
im=cv2.imread(a_[0]); uv=D['TEXCOORD_0']; H_,W_=im.shape[:2]; c=np.array([.009,-.088,.115]); N=np.load('/tmp/crew/n3.npy').astype(float)
print('faces near',(np.linalg.norm(P[I].mean(1)-c,axis=1)<.03).sum()); leg=(full@isH)>.5; d=np.linalg.norm(P-c,axis=1)
g=np.where(leg&(d>.03)&(d<.05)&(N0[:,2]>.3 if 'N0' in globals() else N[:,2]>.3))[0]; col=np.median(im[np.clip((uv[g,1]*H_).astype(int),0,H_-1),np.clip((uv[g,0]*W_).astype(int),0,W_-1)],0); print('cloth',col,len(g))
f=np.where((leg[I].all(1))&(d[I].min(1)<.03))[0]; m=np.zeros((H_,W_),np.uint8)
for t in f: cv2.fillConvexPoly(m,np.round(uv[I[t]]*[W_,H_]-.5).astype(np.int32),255)
m=cv2.dilate(m,np.ones((5,5),np.uint8)); k=m>0; bad=k&((im.max(2)<185)|((im[...,2].astype(int)-im[...,0])>8)); bad=cv2.dilate(bad.astype(np.uint8),np.ones((7,7),np.uint8))>0; bad&=k; out=im.copy(); out[bad]=col; print('faces',len(f),'texels',k.sum(),'painted',bad.sum()); cv2.imwrite(a_[1],out)
from scipy.spatial import cKDTree
r=np.where(leg&(d<.03))[0]; T=cKDTree(P[g]); dd,j=T.query(P[r],min(30,len(g))); w=1/(dd+.004)**2; q=(N[g][j]*w[...,None]).sum(1); q/=np.linalg.norm(q,axis=1,keepdims=True); b=np.clip((.03-d[r])/.012,0,1)[:,None]; q=N[r]*(1-b)+q*b; N[r]=q/np.linalg.norm(q,axis=1,keepdims=True); np.save('/tmp/crew/n3.npy',N.astype(np.float32)); print('points',len(r))
