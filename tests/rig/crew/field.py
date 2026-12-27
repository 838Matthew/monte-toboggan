# field.py [scale]: a lining for the shirt that has the shirt's own shape. Round every arm and round the body: how far out is the cloth at this height and in this direction? Where the cloth is missing the distance is filled in smoothly from its neighbours.
s=open('/tmp/crew/arm.py').read(); i=s.index("for u,f,hh,sz in"); exec(s[:i].replace("range(1,7)","range(1,12)").replace("rg<7,WR","rg<7,WR")); i=s.index("def pose_"); j=s.index("o=[]"); exec(s[i:j])
uv=D['TEXCOORD_0']; H_,W_=tex.shape[:2]; col=tex[np.clip((uv[:,1]*H_).astype(int),0,H_-1),np.clip((uv[:,0]*W_).astype(int),0,W_-1)].astype(float); N0=N.copy()
SC=.992; DEEP=.9
def fld(tt,an,rr,T_,A_n,ht,ha,thr):
    al=np.arange(A_n)/A_n*2*np.pi; G=np.zeros((len(T_),A_n)); S=np.zeros_like(G)
    for a_,t0 in enumerate(T_):
        k=np.abs(tt-t0)<2.5*ht
        for b_,a0 in enumerate(al):
            da=(an[k]-a0+np.pi)%(2*np.pi)-np.pi; w=np.exp(-.5*((tt[k]-t0)/ht)**2-.5*(da/ha)**2); S[a_,b_]=w.sum(); G[a_,b_]=(w*rr[k]).sum()/(w.sum()+1e-9)
    ok=S>thr; Z=G.copy(); Z[~ok]=G[ok].mean()
    for _ in range(3000):
        up=np.vstack([Z[:1],Z[:-1]]); dn=np.vstack([Z[1:],Z[-1:]]); m=(np.roll(Z,1,1)*2+np.roll(Z,-1,1)*2+up+dn)/6; Z=np.where(ok,Z,m)
    q=(~ok).astype(float); g=q.copy() # 1 where the cloth is missing, falling to 0 three cells away
    for _ in range(3): g=np.maximum(g,np.max([np.roll(g,1,1),np.roll(g,-1,1),np.vstack([g[:1],g[:-1]]),np.vstack([g[1:],g[-1:]])],0)-.34)
    return Z,ok,DEEP+(SC-DEEP)*np.clip(g,0,1)
def bare(T_,A_n,tt,an,F): # is there really cloth over each point of the grid? 1 = no
    n=3; Tf=np.interp(np.linspace(0,len(T_)-1,(len(T_)-1)*n+1),np.arange(len(T_)),T_); M=A_n*n; cov=np.zeros((len(Tf),M),bool)
    for a_,b_,c_ in F:
        u=np.array([an[a_],an[b_],an[c_]]); u=u[0]+(u-u[0]+np.pi)%(2*np.pi)-np.pi; v=np.array([tt[a_],tt[b_],tt[c_]]); i0,i1=np.searchsorted(Tf,[v.min()-1e-9,v.max()+1e-9]); j0=int(np.ceil(u.min()/(2*np.pi)*M)); j1=int(np.floor(u.max()/(2*np.pi)*M))+1
        if i0>=i1 or j0>=j1: continue
        Y,X=np.meshgrid(Tf[i0:i1],np.arange(j0,j1)*2*np.pi/M,indexing='ij'); d=(u[1]-u[0])*(v[2]-v[0])-(u[2]-u[0])*(v[1]-v[0])
        if abs(d)<1e-14: continue
        p=((X-u[0])*(v[2]-v[0])-(u[2]-u[0])*(Y-v[0]))/d; q=((u[1]-u[0])*(Y-v[0])-(X-u[0])*(v[1]-v[0]))/d; k=(p>=-.02)&(q>=-.02)&(p+q<=1.02); ii,jj=np.where(k); cov[ii+i0,(jj+j0)%M]=True
    b=(~cov).astype(float); g=np.zeros((len(T_),A_n))
    for i in range(len(T_)):
        for j in range(A_n): r=np.arange(max(0,i*n-n),min(len(Tf),i*n+n+1)); g[i,j]=b[np.ix_(r,np.arange(j*n-n,j*n+n+1)%M)].max()
    return g
def sink(g): # flush where bare, sunk where there is cloth
    g=g.copy()
    for _ in range(2): g=np.maximum(g,np.max([np.roll(g,1,1),np.roll(g,-1,1),np.vstack([g[:1],g[:-1]]),np.vstack([g[1:],g[-1:]])],0)-.5)
    return DEEP+(SC-DEEP)*np.clip(g,0,1)
def at_(Z,T_,tt,an):
    A_n=Z.shape[1]; a=(an/(2*np.pi)*A_n)%A_n; a0=np.floor(a).astype(int); fa=a-a0; t=np.clip(np.interp(tt,T_,np.arange(len(T_))),0,len(T_)-1.001); t0=t.astype(int); ft=t-t0
    return (Z[t0,a0%A_n]*(1-fa)+Z[t0,(a0+1)%A_n]*fa)*(1-ft)+(Z[t0+1,a0%A_n]*(1-fa)+Z[t0+1,(a0+1)%A_n]*fa)*ft
def nrm(v,A_n):
    g=v.reshape(-1,A_n,3); du=np.roll(g,-1,1)-np.roll(g,1,1); dv=np.vstack([g[1:],g[-1:]])-np.vstack([g[:1],g[:-1]]); n=np.cross(du,dv); n/=np.linalg.norm(n,axis=2,keepdims=True)+1e-9; c=g.mean(1,keepdims=True); s_=np.sign(((g-c)*n).sum(2).sum()); return (n*s_).reshape(-1,3)
V=[];NN=[];FU=[];TR=[];nb=0; laid=0
def grid(v,fu,A_n,vf): # vf: the same surface not sunk under the cloth, its directions are the true ones
    global nb
    v=np.array(v); n=nrm(np.array(vf),A_n); R=len(v)//A_n; tr=[]
    for r in range(1,R):
        for k in range(A_n): x=(r-1)*A_n+k; y=(r-1)*A_n+(k+1)%A_n; tr+=[[x,y,y+A_n],[x,y+A_n,x+A_n]]
    V.append(v);NN.append(n);FU.append(np.array(fu));tr=np.array(tr); a,b,c=v[tr[:,0]],v[tr[:,1]],v[tr[:,2]]; fl=(np.cross(b-a,c-a)*n[tr[:,0]]).sum()<0; TR.append((tr[:,[0,2,1]] if fl else tr)+nb); nb+=len(v); return n.reshape(R,A_n,3)
def nat(G,T_,tt,an): q=np.stack([at_(G[...,c],T_,tt,an) for c in range(3)],1); return q/(np.linalg.norm(q,axis=1,keepdims=True)+1e-9)
def lay(k,s_,tgt,nn,sn): # the torn edge is laid on the filled shape
    P[k]+=s_[:,None]*(tgt-P0[k]); q=N0[k]*(1-sn[:,None])+nn*sn[:,None]; N[k]=q/(np.linalg.norm(q,axis=1,keepdims=True)+1e-9)
rag=np.interp(np.minimum(rg,12),[0,4,9],[1.,1.,0.]); ragn=np.interp(np.minimum(rg,12),[0,5,11],[1.,1.,0.])
for u,f,hh,sz in (('bone_7','bone_8','bone_9',-1),('bone_14','bone_15','bone_16',1)):
    pu,pf,ph=[rest[ix[k]] for k in (u,f,hh)]; armw=full[:,ix[u]]+full[:,ix[f]]+full[:,ix[hh]]; rr,tt,dr,c0=axis(P0,pu,pf,ph)
    ex=np.array([1.,0,0]); ez=np.array([0,0,1.]); an=np.arctan2(dr@ez,dr@ex)
    T_=np.linspace(0,1.86,20); A_n=18; sel=(armw>.75)&(rg>2)&(tt>.01)&(rr<.07); Z,ok,SK=fld(tt[sel],an[sel],rr[sel],T_,A_n,.055,.22,1.2); Fk=I[keep]; Fk=Fk[(armw[Fk]>.5).all(1)&(tt[Fk]>=0).all(1)]; g_=bare(T_,A_n,tt,an,Fk); SK=sink(g_); print(u,'bare',(g_>0).mean().round(2),'filled',(~ok).mean().round(2),Z.mean(1).round(3))
    v=[];fu=[];vf=[]
    for r in range(-2,len(T_)):
        t=T_[max(r,0)]; w=np.zeros(40); k=(armw>.8)&(np.abs(tt-t)<.12); m=full[k][:,[ix[u],ix[f],ix[hh]]].mean(0) if k.sum() else np.array([1.,0,0]); w[[ix[u],ix[f],ix[hh]]]=m/m.sum(); d1=(pf-pu); d2=(ph-pf); c=pu+d1*min(t,1)+d2*max(t-1,0); 
        if r<0: c=pu-d1*(.2 if r==-1 else .36)
        ax=(d1/np.linalg.norm(d1))*(1-np.clip((t-.85)/.3,0,1))+(d2/np.linalg.norm(d2))*np.clip((t-.85)/.3,0,1)
        for k in range(A_n):
            a=k/A_n*2*np.pi; dd=ex*np.cos(a)+ez*np.sin(a); dd=dd-ax*(dd@ax); dd/=np.linalg.norm(dd); e_=dd*Z[max(r,0),k]*(1 if r>=0 else .92 if r==-1 else .1); v.append(c+e_*SK[max(r,0),k]); vf.append(c+e_); fu.append(w)
    GN=grid(v,fu,A_n,vf)[2:]
    k=np.where((armw>.5)&(ragn>0)&(tt>.0)&(tt<1.8))[0]; lim=at_(Z,T_,tt[k],an[k])*1.0; e_=np.clip((armw[k]-.5)/.3,0,1); s_=rag[k]*e_; far=np.abs(rr[k]/lim-1); print(' laid',len(k),'off by',np.percentile(far,[50,90,99]).round(2)); lay(k,s_,c0[k]+dr[k]*lim[:,None],nat(GN,T_,tt[k],an[k]),ragn[k]*e_)
armw=full@isF; YY=np.linspace(.056,.262,20); A_n=32; q=(armw<.25)&(rg>2)&(P0[:,1]>.03)&(P0[:,1]<.285); x0=-.008; an=np.arctan2(P0[:,2],P0[:,0]-x0); rr=np.hypot(P0[:,2],P0[:,0]-x0); q&=(rr>.05)
Z,ok,SK=fld(P0[q,1],an[q],rr[q],YY,A_n,.009,.13,1.2); Fk=I[keep]; Fk=Fk[(armw[Fk]<=.5).all(1)&(rr[Fk]>.045).all(1)]; g_=bare(YY,A_n,P0[:,1],an,Fk); SK=sink(g_); SK=np.minimum(SK,np.interp(YY,[.218,.238],[1.,.93])[:,None]); cap=np.interp(YY,[.2,.225,.262],[.2,.1,.06])[:,None]/(np.abs(np.sin(np.arange(A_n)/A_n*2*np.pi))[None]+1e-6); SK=np.minimum(SK,cap/Z); print('body bare',(g_>0).mean().round(2),'filled',(~ok).mean().round(2),(Z.min(1)).round(3),Z.max(1).round(3)); tors=~isF.copy(); wt=full.copy(); wt[:,~tors]=0; v=[];fu=[];vf=[]
for r,y in enumerate(np.r_[YY,.268]):
    k=(np.abs(P0[:,1]-min(y,.262))<.011)&(armw<.3)&(rg>1); w=wt[k].mean(0); o_=np.argsort(-w)[:3]; w2=np.zeros(40); w2[o_]=w[o_]/w[o_].sum()
    for k in range(A_n): a=k/A_n*2*np.pi; R=Z[min(r,len(YY)-1),k]*(1 if r<len(YY) else .1); q=SK[min(r,len(YY)-1),k]; vf.append([x0+np.cos(a)*R,y,np.sin(a)*R]); v.append([x0+np.cos(a)*R*q,y,np.sin(a)*R*q]); fu.append(w2)
GN=grid(v,fu,A_n,vf)[:len(YY)]
k=np.where((armw<.5)&(ragn>0)&(P0[:,1]>.056)&(P0[:,1]<.255)&(np.abs(P0[:,2])>.04))[0]; lim=at_(Z,YY,P0[k,1],an[k]); far=np.abs(rr[k]/lim-1); print(' laid',len(k),'off by',np.percentile(far,[50,90,99]).round(2)); d=np.stack([np.cos(an[k]),0*k,np.sin(an[k])],1); tgt=d*lim[:,None]; tgt[:,0]+=x0; tgt[:,1]=P0[k,1]; e_=np.clip((.5-armw[k])/.3,0,1)*np.clip((P0[k,1]-.056)/.012,0,1)*np.clip((.255-P0[k,1])/.03,0,1); lay(k,rag[k]*e_,tgt,nat(GN,YY,P0[k,1],an[k]),ragn[k]*e_)
print('moved max',np.linalg.norm(P-P0,axis=1).max().round(3)); np.save('/tmp/crew/p3.npy',P.astype(np.float32)); 0
# along the tear some points look inwards, and their cloth is dark: they look where the whole cloth round them looks
from scipy.spatial import cKDTree
for cls in (0,1):
    c_=((full@isF)>.5)==bool(cls); good=np.where(c_&(rg>4)&(rg<90)&(P[:,1]>-.03)&(P[:,1]<.30))[0]; todo=np.where(c_&(rg<=4)&(P[:,1]>.05)&(P[:,1]<.285))[0]; tr_=cKDTree(P[good]); d_,j_=tr_.query(P[todo],24); w=np.exp(-.5*(d_/.012)**2)+1e-9; m=(N[good][j_]*w[...,None]).sum(1); m/=np.linalg.norm(m,axis=1,keepdims=True)+1e-9; dt=(m*N[todo]).sum(1); b_=np.clip((.75-dt)/.35,0,1); print('look inwards',cls,(b_>.5).sum(),'of',len(todo)); q=N[todo]*(1-b_[:,None])+m*b_[:,None]; N[todo]=q/(np.linalg.norm(q,axis=1,keepdims=True)+1e-9)
# faces of the torn edge that have turned over, and little loose scraps, are taken out: the lining is behind them
kid=np.where(keep)[0]; T3=P[I]; fn=np.cross(T3[:,1]-T3[:,0],T3[:,2]-T3[:,0]); fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-12; dirn=np.zeros_like(P); have=np.zeros(len(P),bool)
for u,f,hh in (('bone_7','bone_8','bone_9'),('bone_14','bone_15','bone_16')):
    aw=full[:,ix[u]]+full[:,ix[f]]+full[:,ix[hh]]; rr_,tt_,dr_,_=axis(P,*[rest[ix[k]] for k in (u,f,hh)]); k=(aw>.5)&(tt_>0)&(tt_<1.8); dirn[k]=dr_[k]; have|=k
k=(full@isF<=.5)&(P[:,1]>.05)&(P[:,1]<.262)&(np.abs(P[:,2])>.05); a_=np.arctan2(P[:,2],P[:,0]+.008); dirn[k]=np.stack([np.cos(a_),0*a_,np.sin(a_)],1)[k]; have|=k
hv=have[I].all(1); dd=(fn*dirn[I].mean(1)).sum(1); near=(rg[I].min(1)<=4); fm=np.linalg.norm(np.cross(T3[:,1]-T3[:,0],T3[:,2]-T3[:,0]),axis=1); over=keep&hv&near&(dd<.12)
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
k2=keep&~over; F_=w_[I[k2]]; g_=coo_matrix((np.ones(len(F_)*2),(np.r_[F_[:,0],F_[:,1]],np.r_[F_[:,1],F_[:,2]])),shape=(w_.max()+1,)*2); _,lab=connected_components(g_,False); cnt=np.bincount(lab[F_[:,0]]); loose=np.zeros(len(I),bool); loose[np.where(k2)[0]]=cnt[lab[F_[:,0]]]<60
for c_ in np.unique(lab[w_[I[loose]][:,0]]): q_=np.where(loose)[0]; q_=q_[lab[w_[I[q_]][:,0]]==c_]; print('  scrap',len(q_),P[I[q_]].mean((0,1)).round(3))
import os; ex_=np.load('/tmp/crew/extra.npy') if os.path.exists('/tmp/crew/extra.npy') else np.zeros(0,int); over&=(T3[:,:,1].mean(1)<.236); flip=ex_[(keep&~over)[ex_]]; I[flip]=I[flip][:,[0,2,1]]; drop=np.where(over|loose)[0]; print('turned over',over.sum(),'loose',loose.sum()); keep[drop]=False
np.save('/tmp/crew/n3.npy',N.astype(np.float32))
cl=(rg>2)&(P0[:,1]>.06)&(P0[:,1]<.25)&(col.min(1)>150); sl=cl&(armw>.8); bo=cl&(armw<.2); print('cloth: sleeve',col[sl].mean(0).round(0),'body',col[bo].mean(0).round(0),'spot',tex[int(.865*H_),int(.61*W_)])
LV=np.vstack(V); LN=np.vstack(NN); LF=np.vstack(FU); LT=np.vstack(TR); np.savez('/tmp/crew/lining.npz',V=LV,N=LN,F=LF,T=LT,D=drop,X=flip); print('lining',len(LV),len(LT))
PA=np.vstack([P,LV]); full=np.vstack([full,LF]); N=np.vstack([N,LN]); IA=np.vstack([I[keep],LT+len(P)]); DD=dict(D); DD['TEXCOORD_0']=np.vstack([uv,np.tile([.61,.865],(len(LV),1))]).astype(np.float32)
o=[]
for dg in (80,30):
    Q,M_=pose_(dg,PA); o.append(np.hstack([draw(Q,M_,IA,DD,tex,a_,b_,np.array([0,.15,0]),.3,560)[0][60:460] for a_,b_ in((270,0),(230,-10),(90,0))]))
cv2.imwrite('/tmp/cs/x.jpg',cv2.cvtColor(np.vstack(o),cv2.COLOR_RGB2BGR))
