# skhem.py MODELS OUT_DIR BONES.json : Amélia's skirt was made for bent knees. With the legs thrown forward its hem stood open like a box towards the camera. This gives it a second shape for straight knees, narrow round the calves
# (columns _UP and _UN, driven by uUp.z in riders.js; the same columns hold the raised shoulders, higher up on the body)
import sys; from real import *; from flat import weld,edges; from rebin import rebin
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as CC
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); n='amelia'
I,D,JP,tex=unbin(f'{sys.argv[1]}/r_{n}.bin'); M,J=bones(sys.argv[3]); P,N=put(D,M); B=lambda b:M[b][:3,:3]@JP[b]+M[b][:3,3]
first,w=weld(D['POSITION']); F=w[I]; e=edges(F); lab=CC(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(first),)*2),directed=False)[1][w]; body=lab==np.argmax(np.bincount(lab))
K=(B(12)+B(15))/2; A=(B(13)+B(16))/2; ax=un(A-K); up=un(np.array([0,1,0])-ax*ax[1]); s=(P-K)@ax; v=(P-K)@up; x=P[:,0]-K[0]
j=D['JOINTS_0'].astype(int); leg=(D['W']*np.isin(j,[11,12,14,15])).sum(1); H,W=tex.shape[:2]; uv=D['TEXCOORD_0']; c=tex[np.clip((uv[:,1]*H).astype(int),0,H-1),np.clip((uv[:,0]*W).astype(int),0,W-1)].astype(float)
R=np.minimum(np.hypot(x-.12,v+.055),np.hypot(x+.12,v+.055)); cl=(leg>.5)&(s>-.08)&(D['POSITION'][:,1]<0)
for i in np.argsort(-np.bincount(lab))[:6]: q=lab==i; print('piece',i,q.sum(),'cloth zone',int((q&cl).sum()),'colour',c[q].mean(0).round(),'y',D['POSITION'][q][:,1].min().round(2),D['POSITION'][q][:,1].max().round(2),'x',D['POSITION'][q][:,0].mean().round(2),'foot',round(float((D['W']*np.isin(j,[13,16])).sum(1)[q].mean()),2))
skirt=body&cl&(c[:,0]-c[:,2]<25)
t=ss(-.06,.24,s)*skirt; v0=-.055; top,bot,sd=[float(q) for q in (sys.argv[4].split(',') if len(sys.argv)>4 else (.068,-.178,.208))]
h=np.where(v>v0,top-v0,v0-bot); rr=((np.abs(x)/sd)**3+(np.abs(v-v0)/h)**3)**(1/3); k=np.where(rr>1,(1+(rr-1)*.22)/np.maximum(rr,1e-6),1); k=1+(k-1)*t; v2=v0+(v-v0)*k; x2=x*k; d=(v2-v)[:,None]*up+(x2-x)[:,None]*np.array([1,0,0]); print('moved',int((np.linalg.norm(d,axis=1)>.002).sum()),'most',np.linalg.norm(d,axis=1).max().round(3))
def nor(Q): X=Q[first]; g=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]); o=np.zeros_like(X); [np.add.at(o,F[:,q],g) for q in range(3)]; return un(o)[w]
P2=P+d; dn=(nor(P2)-nor(P))*np.minimum(t*4,1)[:,None]*(np.linalg.norm(d,axis=1)>1e-4)[:,None]; T=np.einsum('nk,nkij->nij',D['W'],M[j])[:,:3,:3]; iT=np.linalg.inv(T); UP=np.einsum('nij,nj->ni',iT,d); UN=np.einsum('nij,nj->ni',iT,dn)
D['_UP']=np.where(skirt[:,None],UP,D['_UP']); D['_UN']=np.where(skirt[:,None],UN,D['_UN']); rebin(f'{sys.argv[1]}/r_{n}.bin',f'{sys.argv[2]}/r_{n}.bin',I,D)
I,D,JP,tex=unbin(f'{sys.argv[2]}/r_{n}.bin'); sk=(D['POSITION'][:,1]<0)[:,None]; D2=dict(D); D2['POSITION']=D['POSITION']+D['_UP']*sk; D2['NORMAL']=un(D['NORMAL']+D['_UN']*sk); o=[]
for E in (D,D2): Q,R_=put(E,M); o.append(np.hstack([pose.draw(Q,R_,I,E,tex,a,b,K+np.array([0,-.03,0]),.36,480,None)[0] for a,b in ((0,10),(30,14),(90,8),(180,-50))]))
cv2.imwrite('/tmp/cs/k.jpg',cv2.cvtColor(np.vstack(o),cv2.COLOR_RGB2BGR),[1,92])
