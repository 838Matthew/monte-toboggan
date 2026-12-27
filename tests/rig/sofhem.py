# sofhem.py R LAT IN OUT BONES.json : takes away the torn scraps between the hem of Sofia's dress and her legs, evens out the edge that is left, and lays the loose corner on her lap flat (python3 sofhem.py .085 .078 MODELS OUT sofia_80.json)
import sys; from real import *; from flat import weld,edges,relax; from corr import ss; from rebin import rebin; from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as CC
n='sofia'; I,D,JP,tex=unbin(sys.argv[3]+'/r_sofia.bin'); M,J=bones(sys.argv[5]); dr=J['dr']; nT=len(I); fl=np.zeros(nT,int); fl[:2132]=1; fl[nT-5104:]=2; P,N=put(D,M); H,W=tex.shape[:2]; uv=D['TEXCOORD_0']; px=lambda u: tex[np.clip((u[...,1]*H).astype(int),0,H-1),np.clip((u[...,0]*W).astype(int),0,W-1)].astype(float)
C=np.sqrt(np.clip(D['COLOR_0'][:,:3]/255.,0,1)); smp=np.array([[1/3]*3,[.8,.1,.1],[.1,.8,.1],[.1,.1,.8]]); tc=np.stack([px(np.einsum('c,ncx->nx',b,uv[I]))*np.einsum('c,ncx->nx',b,C[I]) for b in smp],1); red=(tc[:,:,0]-tc[:,:,2])/np.maximum(tc[:,:,0],20); sk=red>.18
e=np.stack([np.linalg.norm(P[I[:,i]]-P[I[:,(i+1)%3]],axis=1) for i in range(3)],1); ar=np.linalg.norm(np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]),axis=1); thin=e.max(1)**2/np.maximum(ar,1e-9); mid=P[I].mean(1); rest=D['POSITION'][I].mean(1)
Kn=[(M[b][:3,:3]@JP[b]+M[b][:3,3]) for b in range(17)]; z=(np.abs(mid-(Kn[12]+Kn[15])/2)<np.array([.26,.2,.22])).all(1)&(fl<2)
mix=sk.any(1)&(~sk).any(1); a=z&mix&(e.max(1)>.012); b=z&(thin>9)&(e.max(1)>.03)&~a; dirty=z&(tc.mean(2).std(1)>22)&~a&~b; print('mixed',a.sum(),'long thin',b.sum(),'dirty',dirty.sum(),'front list among them',(a&(fl==1)).sum(),(b&(fl==1)).sum())
def seg(X,a,b): t=np.clip(((X-a)@(b-a))/((b-a)@(b-a)),0,1); return np.linalg.norm(X-a-t[:,None]*(b-a),axis=1)
dl=np.min([seg(P,Kn[h],Kn[k]) for h,k in((11,12),(12,13),(14,15),(15,16))],0); far=dl[I].max(1); R=float(sys.argv[1]) if len(sys.argv)>1 else .085
LAT=float(sys.argv[2]) if len(sys.argv)>2 else .08; sidez=z&(fl<2)&(np.abs(mid[:,0]-(Kn[12]+Kn[15])[0]/2)>.09)&(mid[:,2]>Kn[12][2]-.13); cx=(Kn[12]+Kn[15])[0]/2; lat=np.abs(P[I][:,:,0]-cx).max(1)-abs(Kn[12][0]-Kn[15][0])/2; allsk=sk.all(1); print('knee half width',abs(Kn[12][0]-Kn[15][0])/2,'leg skin lateral',np.percentile(lat[z&allsk&(np.abs(mid[:,2]-Kn[12][2]-.1)<.05)],[50,95,99,100]).round(3)); cut=sidez&(((mix|dirty)&(far>R))|(allsk&(lat>LAT)&(((mid-Kn[12])@un(Kn[13]-Kn[12]))<.10))|(b&(far>R)&(tc.mean(2).mean(1)<150)&(lat>LAT-.01)))
first,w=weld(D['POSITION']); F=w[I]
for it in range(8):
    left=~cut&(fl<2); e=edges(F[left]); lab=CC(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(first),)*2),directed=False)[1]; cnt=np.bincount(lab[F[left][:,0]],minlength=lab.max()+1); small=left&(cnt[lab[F[:,0]]]<200)&sidez; cut|=small
    # a triangle that lost two neighbours of three is a tooth
    E=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1); key=E[:,0].astype(np.int64)*len(first)+E[:,1]; al=np.tile(~cut&(fl<2),3); u,inv=np.unique(key,return_inverse=True); c=np.bincount(inv,al.astype(float)); lone=((c[inv]<1.5)&al).reshape(3,-1).sum(0); tooth=~cut&sidez&((lone>=2)|((lone>=1)&(tc.mean(2).std(1)>9)))&(far>R)&(lat>.055); cut|=tooth
print('cut away',int(cut.sum()),'from the front list',int((cut&(fl==1)).sum())); a=cut; b=dirty=cut&False

# the edge that is left: every corner of it moves to the middle of its two neighbours, again and again
X=D['POSITION'][first].astype(float); left=~cut&(fl<2); G=F[left]; E=np.sort(np.concatenate([G[:,[0,1]],G[:,[1,2]],G[:,[2,0]]]),1); u,c=np.unique(E,axis=0,return_counts=True); rim=u[c==1]; touched=np.zeros(len(first),bool); touched[np.unique(F[cut])]=1; rim=rim[touched[rim].any(1)]; nb=coo_matrix((np.ones(2*len(rim)),(np.r_[rim[:,0],rim[:,1]],np.r_[rim[:,1],rim[:,0]])),shape=(len(first),)*2).tocsr(); dg=np.asarray(nb.sum(1)).reshape(-1); on=(dg==2)&(lat_v:=(np.abs(P[first][:,0]-cx)>.12)); print('corners of the new edge',int(on.sum())); X2=X.copy()
for _ in range(14): t=(nb@X2)/np.maximum(dg,1)[:,None]; X2[on]+=.6*(t-X2)[on]
# the loose corner on the lap
D2=dict(D); dv=(X2-X)[w]; Pn=D['POSITION']+dv
m=np.full((nT,3),-1.); m[a]=(255,0,0); m[b]=(0,0,255); m[dirty]=(0,255,0); keep=fl<2; K=(Kn[12]+Kn[15])/2+np.array([0,.02,0]); V=((0,35),(50,25),(-50,25),(0,-5),(90,10),(-90,10)); g=[pose.draw(P,N,I[keep],D,tex,y,x,K,.26,480,m[keep])[0] for y,x in V]; keep&=~cut; D['POSITION']=Pn; P,N=put(D,M); g=g[:4]+[pose.draw(P,N,I[keep],D,tex,y,x,K,.26,480)[0] for y,x in V[:4]]
cv2.imwrite('/tmp/cs/k.jpg',cv2.cvtColor(np.vstack([np.hstack(g[:4]),np.hstack(g[4:])]),cv2.COLOR_RGB2BGR),[1,92])

rebin(sys.argv[3]+'/r_sofia.bin',sys.argv[4]+'/r_sofia.bin',I[~cut].astype(np.int64),D); print('sofia: [%d, 5104]'%(2132-int((cut&(fl==1)).sum())))
