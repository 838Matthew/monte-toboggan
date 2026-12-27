# FILL=1: dots of a strange colour are painted over as well (a stain), without it they are left alone (a shoe that shares the picture)
# rub.py MODELS OUT NAME BONES.json "x,y,z,R;..." [keep]: rubs drawn marks (fingers, shoelaces) out of the picture of a piece of cloth, R metres round points of the model at rest; what is lighter or darker than the cloth 2 cm round it goes, wide shades stay
import sys,os,struct,io; from real import *; from corr import ss; from scipy.spatial import cKDTree; from PIL import Image
import zlib,json
def pic(b,new):
    # the model with another picture; its head knows how long the picture is
    m,lz,lb=struct.unpack('<4sII',b[:12]); q=zlib.decompress(b[12:12+lz],-15); hl=struct.unpack('<I',q[:4])[0]; H=json.loads(q[4:4+hl]); assert len(H['im'])==1; H['im'][0]=len(new); h=json.dumps(H,separators=(',',':')).encode(); q=struct.pack('<I',len(h))+h+q[4+hl:]; c=zlib.compressobj(9,zlib.DEFLATED,-15,9); z=c.compress(q)+c.flush(); return struct.pack('<4sII',m,len(z),len(q))+z+new
src,dst,n,bj=sys.argv[1:5]; C=[tuple(map(float,q.split(','))) for q in sys.argv[5].split(';')]; r=float(os.environ.get('RAD','.022')); f=f'{src}/r_{n}.bin'
I,D,JP,tex=unbin(f); M,J=bones(bj); nb=dict(sofia=5104,tomas=8964,matilde=5381).get(n,0); IF=I[:len(I)-nb] if nb else I; P=D['POSITION'].astype(float); N=D['NORMAL'].astype(float); H,W=tex.shape[:2]; uv=D['TEXCOORD_0']; UP=float(os.environ.get('UPN','-.2'))
armw=(D['W']*np.isin(D['JOINTS_0'],[5,6,7,8,9,10])).sum(1); free=np.max([1-ss(q[3]*.8,q[3],np.linalg.norm(P-np.array(q[:3]),axis=1)) for q in C],0); t=np.nonzero((armw[IF].max(1)<.3)&(free[IF].max(1)>0)&(N[IF].mean(1)[:,1]>UP)&(D['COLOR_0'][IF][:,:,:3].min((1,2))>235))[0]; # tinted places have no picture of their own
X=np.full((H,W,3),np.nan); K=np.zeros((H,W)); 
for k in t:
    i=IF[k]; a=uv[i]*np.array([W,H])-.5; lo=np.floor(a.min(0)-1).astype(int).clip(0); hi=np.ceil(a.max(0)+2).astype(int); hi=np.minimum(hi,[W,H]); x,y=np.meshgrid(np.arange(lo[0],hi[0]),np.arange(lo[1],hi[1])); de=(a[1][0]-a[0][0])*(a[2][1]-a[0][1])-(a[1][1]-a[0][1])*(a[2][0]-a[0][0])
    if abs(de)<1e-6: continue
    w1=((x-a[0][0])*(a[2][1]-a[0][1])-(y-a[0][1])*(a[2][0]-a[0][0]))/de; w2=((a[1][0]-a[0][0])*(y-a[0][1])-(a[1][1]-a[0][1])*(x-a[0][0]))/de; w0=1-w1-w2; e=1.5*max(1,np.abs(a-a.mean(0)).max())**-1; m=(w0>-e)&(w1>-e)&(w2>-e); pos=w0[...,None]*P[i[0]]+w1[...,None]*P[i[1]]+w2[...,None]*P[i[2]]; fr=w0*free[i[0]]+w1*free[i[1]]+w2*free[i[2]]; s=(slice(lo[1],hi[1]),slice(lo[0],hi[0])); inn=(w0>=0)&(w1>=0)&(w2>=0); m&=inn|np.isnan(X[s][...,0]); X[s][m]=pos[m]; K[s][m]=np.clip(fr[m],0,1)
ys,xs=np.nonzero(~np.isnan(X[...,0])); p=X[ys,xs]; col=tex[ys,xs].astype(np.float32); print(n,'dots',len(p),'of',H*W); _,q=np.unique(np.round(p/.0018).astype(int),axis=0,return_index=True); gm=np.median(col[q],0); chroma=lambda c:np.stack([c[:,0]-c[:,2],c[:,1]-(c[:,0]+c[:,2])/2],1); bad=(np.abs(chroma(col)-chroma(gm[None]))>float(os.environ.get('CHR','22'))).any(1)|(col.mean(1)<.45*gm.mean()); print('strange colours left alone',int(bad.sum()),'middle colour',gm); q=q[~bad[q]]; tr=cKDTree(p[q]); cq=col[q]
# the even colour round every dot: the middle value of 2 cm round it, worked out on a coarse set of places and spread smoothly
g=np.unique(np.round(p/.006).astype(int),axis=0)*.006; nn=tr.query(g,150,distance_upper_bound=r*1.6)[1]; pad=np.vstack([cq,[[np.nan]*3]]); L=pad[np.minimum(nn,len(cq))]; med=np.nanmedian(L,axis=1); ok=(np.sum(~np.isnan(L[:,:,0]),1)>40); g,med=g[ok],med[ok]; t2=cKDTree(g); dd,ii=t2.query(p,24); wt=np.exp(-(dd/.011)**2)+1e-9; base=(med[ii]*wt[...,None]).sum(1)/wt.sum(1,keepdims=True)
fill=bool(os.environ.get('FILL')); k=(ss(.02,.6,K[ys,xs])*(1 if fill else ~bad))[:,None]; hf=col-base; new=base+np.clip(hf,-3,3)*float(os.environ.get('GRAIN','.6')); out=tex.copy(); out[ys,xs]=np.clip(col*(1-k)+new*k,0,255).round().astype(np.uint8)
b=open(f,'rb').read(); m_,lz,lb=struct.unpack('<4sII',b[:12]); old=len(b)-12-lz; best=None
for Q in range(70,97,2):
    s=io.BytesIO(); Image.fromarray(out).save(s,'WEBP',quality=Q,method=6)
    if best is None or len(s.getvalue())<=old*1.02: best=(Q,s.getvalue())
    else: break
print('picture',old,'->',len(best[1]),'quality',best[0]); open(f'{dst}/r_{n}.bin','wb').write(pic(b,best[1]))
KK=np.mean([M[b_][:3,:3]@JP[b_]+M[b_][:3,3] for b_ in(12,15)],0)+np.array([0,float(os.environ.get('DY','.05')),-.04]); V=[tuple(map(float,q.split(','))) for q in os.environ.get('VW','0,40;40,25;-40,25;0,5').split(';')]; RD=float(os.environ.get('RD','.28')); Q,NN=put(D,M); t3=np.array(Image.open(io.BytesIO(best[1])).convert('RGB')); cv2.imwrite('/tmp/cs/k.jpg',cv2.cvtColor(np.vstack([np.hstack([pose.draw(Q,NN,IF,D,T,a,c,KK,RD,480)[0] for a,c in V]) for T in (tex,t3)]),cv2.COLOR_RGB2BGR),[1,92])
