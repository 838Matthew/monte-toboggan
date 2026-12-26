# under.py IN_DIR MADE_DIR OUT_DIR [names] : after arms.py. The picture of cloth and skin where an arm used to lie against the side.
# The photo has the shadow of the arm there, and stains of its colour; with the arms up they read as dirt. They are taken out: broad light and colour are brought to that of the clean cloth next to it, folds and weave stay.
# And where a bare arm leaves a sleeveless dress (Sofia), the ragged edge between dress and skin becomes one smooth line with a narrow hem, drawn with the arm up.
import sys,os,io,json,struct,base64,shutil,numpy as np,cv2
from PIL import Image
from scipy.spatial import cKDTree
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from arms import Rider,raised,posed,un
quad=lambda q:np.column_stack([np.ones(len(q)),q,q**2,q[:,0]*q[:,1],q[:,1]*q[:,2],q[:,0]*q[:,2]])
def raster(T,I,k,N):
    """which of the triangles k lies on each point of the picture, and where in it"""
    tid=np.full((N,N),-1,np.int32); px=np.round((T[I[k]]*N-.5)*16).astype(np.int32); e,h=(px[:,1]-px[:,0]).astype(float),(px[:,2]-px[:,0]).astype(float); ar=np.abs(e[:,0]*h[:,1]-e[:,1]*h[:,0])
    for j in np.argsort(ar): cv2.fillConvexPoly(tid,px[j],int(j),cv2.LINE_8,4)
    ys,xs=np.nonzero(tid>=0); j=tid[ys,xs]; uv=T[I[k[j]]]*N-.5; a,v0,v1=uv[:,0],uv[:,1]-uv[:,0],uv[:,2]-uv[:,0]; v2=np.stack([xs,ys],1)-a; X=lambda p,q:p[:,0]*q[:,1]-q[:,0]*p[:,1]; d=X(v0,v1); d=np.where(np.abs(d)<1e-9,1e-9,d); s,g=np.clip(X(v2,v1)/d,0,1),np.clip(X(v0,v2)/d,0,1); return ys,xs,k[j],np.stack([1-s-g,s,g],1)
def mean(P,V,W,Q,r,k=48):      # the middle value of V round each Q, over a reach r
    dd,ii=cKDTree(P).query(Q,k=k,workers=-1); w=np.exp(-dd**2/(2*r*r))*W[ii]+1e-9; return (V[ii]*w[...,None]).sum(1)/w.sum(1)[:,None]
def main(n,SRC,MADE,OUT):
    s=Rider(f'{SRC}/r_{n}.glb'); I=s.I; JP=s.JP; R,T=raised(JP); X,_=posed(s.P,s.W,JP,R,T); U=s.D['TEXCOORD_0'].astype('f8'); im=s.J['images'][0]; v=s.J['bufferViews'][im['bufferView']]; o=v.get('byteOffset',0); tx=np.asarray(Image.open(io.BytesIO(s.B[o:o+v['byteLength']])).convert('RGB')).astype('f4'); N=len(tx); rm=np.asarray(Image.open(f'{SRC}/rm_{n}.webp').convert('L')); full=cv2.resize((np.round(rm/60)).astype(np.uint8),(N,N),interpolation=cv2.INTER_NEAREST)
    made=np.load(f'{MADE}/made_{n}.npz')['made']; made_v=np.zeros(len(s.P),bool); made_v[I[made]]=True; aw=s.W[:,5:11].sum(1); out=tx.copy(); tex=lambda u:tx[(u[:,1]*N).astype(int).clip(0,N-1),(u[:,0]*N).astype(int).clip(0,N-1)]
    cl=full[(U[:,1]*N).astype(int).clip(0,N-1),(U[:,0]*N).astype(int).clip(0,N-1)]; col=np.stack([cv2.blur(tx[...,c],(5,5)) for c in range(3)],2)[(U[:,1]*N).astype(int).clip(0,N-1),(U[:,0]*N).astype(int).clip(0,N-1)]
    # how closely an arm lay there: distance from the arm at rest, on body and arm alike
    near=np.full(len(s.P),9.)
    for a,b,h in ((5,6,7),(8,9,10)):
        for p,q in ((a,b),(b,h)): d=JP[q]-JP[p]; t=((s.P-JP[p])@d/(d@d)).clip(.12 if p==a else 0,1); near=np.minimum(near,np.linalg.norm(s.P-JP[p]-t[:,None]*d,axis=1))
    lum=col.mean(1); area=np.zeros(len(s.P)); f=X[I]; ar=np.linalg.norm(np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0]),axis=1); np.add.at(area,I.reshape(-1),np.repeat(ar,3))
    top=1; body=(aw<.75); contact=np.clip((REACH-near)/.05,0,1)*np.where(s.W[:,11:].sum(1)>.4,0,1)
    if n=='sofia': edge(s,X,U,I,full,out,tx,N,JP,made,T,aw); arms(s,X,U,I,full,out,N,JP,aw)
    # broad light: what the clean cloth of the chest and back shows, against what is seen round each spot
    clean=(cl==top)&(near>REACH-.03)&(s.W[:,11:].sum(1)<.4)&~made_v; hi=np.percentile(lum[clean],[55,85]); want=np.median(col[clean&(lum>hi[0])&(lum<hi[1])],0); k=np.nonzero((contact[I].max(1)>.01)&((cl[I]==top)|((cl[I]==2)&(n=='sofia'))).any(1))[0]; ys,xs,tr,bc=raster(U,I,k,N); z=(full[ys,xs]==top)|((full[ys,xs]==2)&(n=='sofia')); ys,xs,tr,bc=ys[z],xs[z],tr[z],bc[z]; Q=(X[I[tr]]*bc[...,None]).sum(1); m=(contact[I[tr]]*bc).sum(1)
    sm=np.stack([cv2.blur(out[...,q],(3,3)) for q in range(3)],2)[ys,xs]; pk=np.random.default_rng(3).permutation(len(Q))[:len(Q)//3]; lo=mean(Q[pk],sm[pk],np.ones(len(pk)),Q,FINE,40); c0=out[ys,xs]; g=want/np.maximum(lo,6); mg=np.clip(g.mean(1),1,LIFT); hue=np.clip(g/g.mean(1,keepdims=True),.86,1.16); gain=1+(mg[:,None]*hue-1)*(m*STRONG)[:,None]; new=c0*gain; W=np.zeros((N,N),'f4'); W[ys,xs]=1; C=np.zeros((N,N,3),'f4'); C[ys,xs]=new; paste(out,C,W,N,tid=full,cl=top)
    print(n,'clean cloth',want.round().astype(int),'spots of picture',len(ys),'lifted on average',(gain.mean()).round(3),'at most',gain.max().round(2)); save(s,out,full,OUT,n)
def paste(out,C,W,N,tid=None,cl=None):
    """painted spots go in; the empty rim round a piece of picture takes the colour next to it, so that no line shows at a seam"""
    out[W>0]=C[W>0]; k=np.ones((3,3),np.uint8); have=W.copy(); used=paste.used
    for _ in range(4):
        nb=cv2.dilate(have,k); rim=(nb>0)&(have==0)&~used; w=cv2.blur(have,(3,3)); c=np.stack([cv2.blur(np.where(have>0,out[...,q],0).astype('f4'),(3,3)) for q in range(3)],2)/np.maximum(w,1e-6)[...,None]; out[rim]=c[rim]; have[rim]=1
def edge(s,X,U,I,full,out,tx,N,JP,made,T,aw):
    for a,sd in ((5,1),(8,-1)):
        c0=T[a]; k=np.nonzero((np.linalg.norm(X[I].mean(1)-c0,axis=1)<.15)&((s.P[I][:,:,0]*sd).min(1)>INNER))[0]; ys,xs,tr,bc=raster(U,I,k,N); Q=(X[I[tr]]*bc[...,None]).sum(1); t=full[ys,xs]; z=(t==0)|(t==1); ys,xs,tr,bc,Q,t=[q[z] for q in (ys,xs,tr,bc,Q,t)]; c=tx[ys,xs]; skin=(c[:,0]-c[:,2])/(c.sum(1)+1)>.075
        # a gently curved surface between dress and skin, as they lie with the arm up; the spots of the made cloth count little
        q=(Q-c0)/.1; bd=(aw[I[tr]]*bc).sum(1)<.6; w=np.where(made[tr],.1,1.)*np.where(skin&bd,PATCH,1.); w/=np.where(skin,w[skin].mean(),w[~skin].mean()); A=quad(q); b=np.zeros(10); Rg=np.diag([0,1e-4,1e-4,1e-4]+[EDGE]*6)*len(q); pick=np.random.default_rng(1).permutation(len(q))[:40000]; A_,w_,y=A[pick],w[pick],skin[pick]*1.
        for _ in range(30): p=1/(1+np.exp(-(A_@b).clip(-30,30))); b-=np.linalg.solve((A_*(w_*p*(1-p)+1e-6)[:,None]).T@A_+Rg*len(pick)/len(q),A_.T@(w_*(p-y))+Rg*len(pick)/len(q)@b)
        gr=np.column_stack([b[1]+2*b[4]*q[:,0]+b[7]*q[:,1]+b[9]*q[:,2],b[2]+2*b[5]*q[:,1]+b[7]*q[:,0]+b[8]*q[:,2],b[3]+2*b[6]*q[:,2]+b[8]*q[:,1]+b[9]*q[:,0]]); d=(A@b)/(np.linalg.norm(gr,axis=1)+1e-6)*.1      # metres; on the skin above 0
        wrong=(d>0)!=skin; print('   edge of the dress: spots on the wrong side',wrong.mean().round(3),'reach of it',np.percentile(np.abs(d[wrong]),[50,90,98]).round(4))
        new=c.copy(); do=(wrong&(np.abs(d)<.09))|(np.abs(d)<.012)|(made[tr]&(np.abs(d)<.035))|((d>0)&bd&made[tr])
        for on in (True,False):
            g=do&((d>0)==on); src=~do&(skin==on)&((d>0)==on)&(np.abs(d)<.1); cc=c[src]; mid=np.median(cc,0); ok=np.abs(cc-mid).max(1)<60; new[g]=mean(Q[src][ok][::9],cc[ok][::9],np.ones(ok.sum())[::9],Q[g],.03 if on else .02,160)*(1+.006*np.random.default_rng(2).standard_normal((g.sum(),1)))
        nr=np.abs(d)<.004; both=[mean(Q[z_][::2],new[z_][::2],np.ones(z_.sum())[::2],Q[nr],.006,24) for z_ in (~nr&(d<0)&(d>-.02),~nr&(d>0)&(d<.02))]; t_=np.clip(-d[nr]/.004+.5,0,1)[:,None]; new[nr]=both[0]*t_+both[1]*(1-t_)
        hem=1-.16*np.exp(-((d+.0045)/.0011)**2)-.10*np.clip(1+d/.0018,0,1)*(d<0); sh=1-.30*np.clip(1-d/.012,0,1)**2*(d>=0); new*=np.where(d<0,hem,sh)[:,None]; C=np.zeros((N,N,3),'f4'); W=np.zeros((N,N),'f4'); hit=np.abs(d)<.1; C[ys[hit],xs[hit]]=new[hit]; W[ys[hit],xs[hit]]=1; full[ys,xs]=np.where(np.abs(d)<.1,(d<=0).astype(np.uint8),t); paste(out,C,W,N); tx[...]=out
def arms(s,X,U,I,full,out,N,JP,aw):
    """bare upper arms: two photos meet across the shoulder, one pale and one tanned; the broad colour runs over evenly from one to the other"""
    for a,b in ((5,6),(8,9)):
        d=JP[b]-JP[a]; t=(s.P-JP[a])@d/(d@d); m=np.clip((aw-.2)/.2,0,1)*np.clip((1.05-t)/.3,0,1)*np.where(s.W[:,a:a+3].sum(1)>.15,1,0); k=np.nonzero(m[I].max(1)>0)[0]; ys,xs,tr,bc=raster(U,I,k,N); z=full[ys,xs]==0; ys,xs,tr,bc=ys[z],xs[z],tr[z],bc[z]; Q=(X[I[tr]]*bc[...,None]).sum(1); w=(m[I[tr]]*bc).sum(1)[:,None]
        sm=np.stack([cv2.blur(out[...,q],(3,3)) for q in range(3)],2)[ys,xs]; g=np.random.default_rng(4).permutation(len(Q)); f=g[:len(Q)//3]; c=g[:4000]; lo=mean(Q[f],sm[f],np.ones(len(f)),Q,.006,40); h_=mean(Q[c],sm[c],np.ones(len(c)),Q[c],.045,1500); hi=mean(Q[c],h_,np.ones(len(c)),Q,.008,16); C=np.zeros((N,N,3),'f4'); W=np.zeros((N,N),'f4'); C[ys,xs]=out[ys,xs]*(1+(np.clip(hi/np.maximum(lo,6),.6,1.7)-1)*w*.9); W[ys,xs]=1; paste(out,C,W,N)
def save(s,out,full,OUT,n):
    B=bytearray(s.B); J=s.J; f=io.BytesIO(); Image.fromarray(out.clip(0,255).round().astype(np.uint8)).save(f,'PNG'); f=f.getvalue(); im=J['images'][0]; keep=im['bufferView']
    while len(B)%4: B+=b'\0'
    J['bufferViews'][keep]={'buffer':0,'byteOffset':len(B),'byteLength':len(f)}; B+=f; s.B=bytes(B); im['mimeType']='image/png'; d=s.save(f'{OUT}/r_{n}.glb'); open(f'{OUT}/r_{n}.js','w').write(f'window.GLBS=window.GLBS||{{}};window.GLBS.r_{n}="'+base64.b64encode(d).decode()+'";'); Image.fromarray((full*60).astype(np.uint8)).save(f'{OUT}/rm_{n}.webp',lossless=True,method=6)
if __name__=='__main__':
    LIFT,STRONG,EDGE,FINE,PATCH,INNER=1.5,.85,.02,.007,8,.165; SRC,MADE,OUT=sys.argv[1:4]; os.makedirs(OUT,exist_ok=True)
    for n in sys.argv[4:] or ['sofia','ricardo','matilde','agostinho','tomas','amelia']:
        REACH=.25 if n=='sofia' else .21; s=Rider(f'{SRC}/r_{n}.glb'); u=np.zeros((2048,2048),np.uint8); px=np.round((s.D['TEXCOORD_0'][s.I]*2048-.5)*16).astype(np.int32); [cv2.fillConvexPoly(u,p,1,cv2.LINE_8,4) for p in px]; paste.used=u>0; main(n,SRC,MADE,OUT)
