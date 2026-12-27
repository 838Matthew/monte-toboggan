# hand.py GLB IN.png OUT.png : the photograph had ropes in his hands; what is left of them, and the black in the palms, takes the colour of his hands
import sys; OUT=sys.argv[3]
exec(open('/tmp/crew/look.py').read()); H,W_=tex.shape[:2]; T=D['TEXCOORD_0'][I]; Jn=D['JOINTS_0'].astype(int); Wt=D['WEIGHTS_0'].astype(float); Wt/=Wt.sum(1,keepdims=True); hd=(Wt*(((Jn>=9)&(Jn<=12))|((Jn>=16)&(Jn<=19)))).sum(1)[I].mean(1); y=P[I].mean(1)[:,1]
u=(hd>.5); m=np.zeros((H,W_),np.uint8); q=np.round(T*np.array([W_,H])-.5).astype(np.int32)
for t in q[u]: cv2.fillConvexPoly(m,t,255)
o=np.zeros_like(m)
for t in q[~u]: cv2.fillConvexPoly(o,t,255)
lw=np.zeros((H,W_),np.uint8)
for t in q[u&(P[I][:,:,1].max(1)<-.0405)]: cv2.fillConvexPoly(lw,t,255)
m=cv2.dilate(m,np.ones((5,5),np.uint8)); m[o>0]=0; m[1024:]=0; t=tex.astype(np.float32); L=t@np.array([.3,.59,.11],np.float32); d=t[...,0]-t[...,2]; ok=(m>0)&(L>85)&(L<190)&(d>25); base=np.median(t[ok],0); bl=np.median(L[ok]); print('hands',u.sum(),'colour',base,'dark share',((m>0)&(L<70)).sum()/(m>0).sum())
k=np.clip((95-L)/45,0,1); k=np.maximum(k,np.where(lw>0,np.clip((34-d)/14,0,1),0)); k=np.where(m>0,np.maximum(k,np.clip((18-d)/14,0,1)*(L<150)),0); k=cv2.GaussianBlur(k.astype(np.float32),(0,0),1.2)[...,None]; sh=(np.clip(L,20,140)/bl)**.35; new=base*np.clip(sh,.72,1.08)[...,None]
Image.fromarray(np.clip(t*(1-k)+new*k,0,255).round().astype(np.uint8)).save(OUT); N=np.load('/tmp/crew/n2.npy').astype(float); D.pop('COLOR_0',None); tx=np.array(Image.open(OUT)); oo=[]
for X in (tex,tx): oo.append(np.hstack([draw(P,N,I,D,X,a,b,np.array([0,-.03,z]),.1,400)[0] for a,b,z in ((270,0,.12),(90,0,.12),(0,0,.12),(180,0,-.12),(270,0,-.12))]))
cv2.imwrite('/tmp/cs/x.jpg',cv2.cvtColor(np.vstack(oo),cv2.COLOR_RGB2BGR))
