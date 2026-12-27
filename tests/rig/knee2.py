# knee2.py IN_DIR OUT_DIR NAME : the bare knees of a rider made whole (last but one step, on the packed model). Scraps left from when the hands were cut off them stood up on top, and in the hollow lay torn bits with the picture of a shoelace on them;
# behind, a few long triangles made the leg square. From the hem to a hand's breadth under the knee the leg gets a finer skin, is drawn smoothly in four poses at once (as he was made sitting, legs thrown forward, half bent, standing),
# and what has no picture of skin of its own gets its colour from the skin round it.
import sys,os; sys.path.insert(0,'/tmp/kn'); from flat import *; from kn2 import view; from rebin import rebin
POS=[(None,.7),(dict(lLu=(.12,.05,1),lLf=(.05,-.25,1)),1.),(dict(lLu=(.15,-.3,1),lLf=(.05,-1,.35)),1.),(dict(lLu=(.1,-1,.02),lLf=(.06,-1,-.04)),.25)]
S,ROOF,SIDE=float(os.environ.get('S','.022')),float(os.environ.get('ROOF','.012')),float(os.environ.get('SIDE','.016'))
def putp(P,D,JP,q):
    if q is None: return P,np.tile(np.eye(3),(len(P),1,1))
    p=pose.both(q); R,T=pose.bones(JP[:17],p); W=D['W']; j=D['JOINTS_0'].astype(int); M=np.einsum('nk,nkij->nij',W,R[j]); return np.einsum('nij,nj->ni',M,P)+np.einsum('nk,nki->ni',W,T[j]-np.einsum('nkij,nkj->nki',R[j],JP[j])),M
def split(I,D,w,mark,nf=0):
    """cuts every marked side of a triangle in two; both triangles at a side do it, so no crack opens. mark: {(a,b) of welded corners}"""
    new={}; add=[]; n0=len(D['POSITION']); J=D['JOINTS_0'].astype(int); W=D['W']
    def mid(a,b):
        k=(min(a,b),max(a,b))
        if k not in new: new[k]=n0+len(add); add.append(k)
        return new[k]
    out=[]; nf2=0
    for it,t in enumerate(I):
        if it==nf: nf2=len(out)
        m=[(min(w[t[i]],w[t[(i+1)%3]]),max(w[t[i]],w[t[(i+1)%3]])) in mark for i in range(3)]; c=sum(m)
        if not c: out.append(t); continue
        a,b,d=t; M=[mid(t[i],t[(i+1)%3]) if m[i] else None for i in range(3)]
        if c==3: out+=[(a,M[0],M[2]),(M[0],b,M[1]),(M[2],M[1],d),(M[0],M[1],M[2])]
        elif c==1: i=m.index(True); p,q,r=t[i],t[(i+1)%3],t[(i+2)%3]; out+=[(p,M[i],r),(M[i],q,r)]
        else: i=m.index(False); p,q,r=t[i],t[(i+1)%3],t[(i+2)%3]; x,y=M[(i+1)%3],M[(i+2)%3]; out+=[(x,r,y),(p,q,x),(p,x,y)]
    A=np.array([k[0] for k in add]); B=np.array([k[1] for k in add]); D2={}
    for k,v in D.items():
        if k in('JOINTS_0','WEIGHTS_0','W'): continue
        D2[k]=np.concatenate([v.astype('f8'),(v[A].astype('f8')+v[B])/2])
    F_=np.zeros((len(add),18)); 
    for q in range(4): np.add.at(F_,(np.arange(len(add)),J[A,q]),W[A,q]/2); np.add.at(F_,(np.arange(len(add)),J[B,q]),W[B,q]/2)
    o=np.argsort(-F_,1,kind='stable')[:,:4]; x=np.take_along_axis(F_,o,1); x/=x.sum(1,keepdims=True); D2['JOINTS_0']=np.concatenate([J,o]); D2['W']=np.concatenate([W,x]); D2['WEIGHTS_0']=D2['W']; return np.array(out),D2,nf2
def main(n,f,out,shots=None):
    I,D,JP,tex=unbin(f'{f}/r_{n}.bin'); H,Wd=tex.shape[:2]; back=dict(tomas=(7625,8964)).get(n,(0,0)); nf=back[0]; tail=I[len(I)-back[1]:] if back[1] else I[:0]; I=I[:len(I)-back[1]] if back[1] else I; nI=len(I); I0,D0=I.copy(),{k:v.copy() for k,v in D.items()}
    def area(D):    # how far down the leg a corner lies when he stands, and which leg
        Y,_=putp(D['POSITION'],D,JP,POS[3][0]); R,T=pose.bones(JP[:17],pose.both(POS[3][0])); s=(D['POSITION'][:,0]<0)*3; k=np.array([T[12],T[15]])[s//3]; j=D['JOINTS_0'].astype(int); own=(D['W']*((j==11+s[:,None])|(j==12+s[:,None]))).sum(1); return (Y-k)[:,1],own,Y-k
    # a finer skin where the triangles are long
    for it in range(4):
        d,own,_=area(D); first,w=weld(D['POSITION']); sel=(own[I]>.9).all(1)&(d[I].max(1)>-.12)&(d[I].min(1)<.10)&(area(D)[2][I][:,:,2].min(1)>-.02); F=w[I]; Y=[putp(D['POSITION'],D,JP,q)[0][first] for q,_ in POS]; mk=set()
        for i in range(3): a,b=F[sel,i],F[sel,(i+1)%3]; l=np.max([np.linalg.norm(y[a]-y[b],axis=1) for y in Y],axis=0); mk|={(min(x,y),max(x,y)) for x,y,z in zip(a,b,l) if z>SIDE}
        if not mk: break
        I,D,nf=split(I,D,w,mk,nf); print(n,'round',it,'sides cut',len(mk),'triangles',len(I))
    d,own,Yk=area(D); first,w=weld(D['POSITION']); F=w[I]; e=edges(F); uv=D['TEXCOORD_0']; P=D['POSITION']; X=P[first]
    px=lambda u: tex[np.clip((u[...,1]*H).astype(int),0,H-1),np.clip((u[...,0]*Wd).astype(int),0,Wd-1)].astype(float)
    vc=px(uv)*np.sqrt(np.clip(D['COLOR_0'][:,:3]/255,0,1)); red=(vc[:,0]-vc[:,2])/np.maximum(vc[:,0],20); skin=(red>.2)&(vc[:,0]>45); sw=np.zeros(len(first)); np.maximum.at(sw,w,skin.astype(float)); on=np.zeros(len(first)); on[w]=own; dw=d[first]
    # cloth that was photographed stays as it is; the skin and the sheet behind the leg may move
    behind=Yk[first][:,2]<-.02; G=coo_matrix((np.linalg.norm(X[e[:,0]]-X[e[:,1]],axis=1)+1e-6,(e[:,0],e[:,1])),shape=(len(X),)*2).tocsr(); cloth=np.nonzero((sw<.5)&(on>.5)&(dw>-.02))[0]; g=dijkstra(G,directed=False,indices=cloth,min_only=True,limit=.03); g[~np.isfinite(g)]=.03
    fr=ss(-.045,-.02,Yk[first][:,2])*ss(.002,ROOF,g)*(on>.9)*ss(-.115,-.07,dw)*(1-ss(.12,.17,dw)); near=np.nonzero(fr>1e-3)[0]; near=np.unique(e[np.isin(e,near).any(1)]); idx=np.full(len(X),-1); idx[near]=np.arange(len(near)); ee=idx[e[(idx[e]>=0).all(1)]]; m=len(near); f_=fr[near]; print(n,'corners that may move',int((f_>.5).sum()),'of',m)
    # the share of thigh and shin changes evenly over the knee
    W=np.zeros((len(P),18)); np.add.at(W,(np.arange(len(P))[:,None],D['JOINTS_0'].astype(int)),D['W']); w0=W[first][near]; nb=coo_matrix((np.ones(2*len(ee)),(np.r_[ee[:,0],ee[:,1]],np.r_[ee[:,1],ee[:,0]])),shape=(m,m)).tocsr(); nb=diags(1/np.asarray(nb.sum(1)).reshape(-1).clip(1))@nb; w1=w0.copy()
    for _ in range(12): w1=w1+.7*f_[:,None]*(nb@w1-w1)
    Wn=W[first].copy(); Wn[near]=w1; W=Wn[w]; o=np.argsort(-W,1,kind='stable')[:,:4]; x=np.take_along_axis(W,o,1); D['JOINTS_0']=o; D['W']=D['WEIGHTS_0']=x/x.sum(1,keepdims=True)
    A=np.zeros((m,3,3)); r=np.zeros((m,3))
    for q,k in POS:
        Y,M=putp(P,D,JP,q); y=Y[first][near]; l=np.linalg.norm(y[ee[:,0]]-y[ee[:,1]],axis=1)+.0008; wt=np.minimum(np.median(l)/l,6); L=coo_matrix((np.r_[wt,wt],(np.r_[ee[:,0],ee[:,1]],np.r_[ee[:,1],ee[:,0]])),shape=(m,m)).tocsr(); dg=np.asarray(L.sum(1)).reshape(-1).clip(1e-9); lm=np.bincount(ee.reshape(-1),np.repeat(l,2),m)/np.bincount(ee.reshape(-1),minlength=m).clip(1); L=diags(4/np.maximum(lm,.004)**2)@(identity(m,format='csr')-diags(1/dg)@L)
        h=np.where(f_>1e-3,(1-f_)**2/np.maximum(f_,1e-3)+3e-3,1e4); y2=splu((S**4*(L.T@L)+diags(h)).tocsc()).solve(h[:,None]*y); Mk=M[first][near]; A+=k*np.einsum('nji,njk->nik',Mk,Mk); r+=k*np.einsum('nji,nj->ni',Mk,y2-y)
    dl=np.linalg.solve(A+np.eye(3)*.02,r[...,None])[...,0]*(f_>1e-3)[:,None]; mv=np.zeros_like(X); mv[near]=dl; X2=X+mv; P2=X2[w]; print(n,'moved by',np.percentile(np.linalg.norm(dl,axis=1),[50,90,99,100]).round(3))
    # light: made anew where the skin moved
    c0=np.cross(X2[F[:,1]]-X2[F[:,0]],X2[F[:,2]]-X2[F[:,0]]); N2=np.zeros_like(X2); [np.add.at(N2,F[:,q],c0) for q in range(3)]; tr=cKDTree(X2[near]); cn=N2[near]; cu=un(cn); N3=un(N2)
    for i,z in zip(near,tr.query_ball_point(X2[near],.02)): z=np.array(z); hh=np.clip(cu[z]@un(N2[i])+.3,0,1)*np.exp(-((X2[near][z]-X2[i])**2).sum(1)/(2*.009**2)); N3[i]=un(hh@cn[z])
    gk=ss(.05,.5,fr)[w][:,None]; D['NORMAL']=un(D['NORMAL']*(1-gk)+N3[w]*gk); D['POSITION']=P2
    # the hollow of the knee: triangles that are drawn out long between thigh and calf, or show dirt, take a clean even colour from the skin round them
    ys=[putp(D['POSITION'],D,JP,q)[0] for q,_ in POS]; ln=lambda y:np.max([np.linalg.norm(y[I[:,i]]-y[I[:,(i+1)%3]],axis=1) for i in range(3)],0); rest=ln(D0['POSITION'] if False else ys[0]); st=np.max([ln(y) for y in ys[1:]],0)/np.maximum(rest,.002)
    part=(on>.9)&(dw>-.13)&(dw<.16); tv=part[w][I].all(1); smp=np.array([[1/3]*3,[.6,.2,.2],[.2,.6,.2],[.2,.2,.6],[.45,.45,.1],[.1,.45,.45],[.45,.1,.45]]); tc=np.stack([px(np.einsum('c,ncx->nx',b_,uv[I]))*np.sqrt(np.clip(np.einsum('c,ncx->nx',b_,D['COLOR_0'][I][:,:,:3])/255,0,1)) for b_ in smp],1); cm=tc.mean(1); lm_=cm.mean(1); rd=(cm[:,0]-cm[:,2])/np.maximum(cm[:,0],20)
    sk=(rd>.27)&(rd<.6)&(tc.mean(2).std(1)<9); ref=np.median(lm_[tv&sk]); clean=tv&sk&(lm_>.8*ref)&(st<2); hol=(ys[2]-0)[I].mean(1); X2h=hol
    lower=np.zeros(len(first)); cs=np.nonzero((sw<.5)&(on>.5)&(dw>.12))[0]; g2=dijkstra(G,directed=False,indices=cs,min_only=True,limit=.012) if len(cs) else np.full(len(X),9.)
    from scipy.sparse.csgraph import connected_components as CCo
    ns=(sw<.5); eo=e[ns[e].all(1)]; lab=CCo(coo_matrix((np.ones(len(eo)),(eo[:,0],eo[:,1])),shape=(len(X),)*2),directed=False)[1]; big=np.unique(lab[ns&(on>.5)&(dw>.2)]); main=np.nonzero(ns&np.isin(lab,big))[0]; g3=dijkstra(G,directed=False,indices=main,min_only=True,limit=.012); g3[~np.isfinite(g3)]=.012
    HC=dict(tomas=((.15,-.345,.14),.085)).get(n,((0,0,9),.01)); mid=D0P=ys[0][I].mean(1); hb=np.linalg.norm(mid*np.array([1,1,1])-np.stack([np.sign(mid[:,0])*HC[0][0],0*mid[:,0]+HC[0][1],0*mid[:,0]+HC[0][2]],1),axis=1)<HC[1]; mc=np.isin(F,main).any(1)
    gr=cm[:,1]/np.maximum(cm[:,0],20); L2=ln(ys[2]); olive=(gr>.8)&(gr<.97)&(rd>.13); bd=(0 if not os.environ.get('RECOL') else 1)*hb.astype(int)>0; bd=bd&~clean&~(mc&(rd<.2)&(lm_>45))&((L2<.05)&((lm_<.7*ref)|(tc.mean(2).std(1)>16))|olive); r_bad=bd; print(n,'skin as bright as',round(ref),'; triangles in the hollow to be coloured anew',int(bd.sum()),'of',int(hb.sum()))
    cc=X2h[clean]; trc=cKDTree(cc); vb=np.unique(I[bd]); nn=trc.query(ys[2][vb],24); wg=np.exp(-(nn[0]/.03)**2)+1e-6; tgt=(cm[clean][nn[1]]*wg[...,None]).sum(1)/wg.sum(1,keepdims=True)*np.clip(1.02-.25*(nn[0].mean(1)/.05).clip(0,1),0,1)[:,None]
    k=np.argmax(np.where(clean&(tc.std(1).max(1)<4),lm_,0)); sp=uv[I[k]].mean(0); sc=px(sp); remap=np.arange(len(uv)); base=len(uv); remap[vb]=base+np.arange(len(vb)); print('spot',sc,sp)
    if bd.any():
      for q in list(D): D[q]=np.concatenate([D[q],D[q][vb]])
      D['TEXCOORD_0']=D['TEXCOORD_0'].copy(); D['TEXCOORD_0'][base:]=sp; C=D['COLOR_0'].astype(float).copy(); C[base:,:3]=np.clip((tgt/np.maximum(sc,1))**2,0,1)*255; D['COLOR_0']=C; I=I.copy(); I[bd]=remap[I[bd]]
    if out!='t': rebin(f'{f}/r_{n}.bin',f'{out}/r_{n}.bin',np.concatenate([I,tail]).astype(np.int64),D); print(n,'front triangles',back[0],'->',nf,'; all',len(I)+len(tail))
    if shots: return I,D,JP,tex,I0,D0,tail,r_bad,fr[w],skin,vc,F,w,back
VV=((15,-15),(60,-25),(-40,-20))
def show(n,r):
    I,D,JP,tex,I0,D0,tail,bd,fr,*_=r; aw=legs(D,JP)[1]; aw0=legs(D0,JP)[1]; a=view(I0[aw0[I0].mean(1)<.5],D0,JP,tex,S=330,vws=VV); kk=aw[I].mean(1)<.5; b=view(I[kk],D,JP,tex,S=330,vws=VV,mark=np.where(bd[kk][:,None],np.array([255,0,0.]),-1.) if os.environ.get('MARK') else None); cv2.imwrite(sys.argv[4],cv2.cvtColor(np.hstack([a[:,:990],b[:,:990]]),cv2.COLOR_RGB2BGR),[1,92])
if __name__=='__main__':
    f,out,n=sys.argv[1:4]; r=main(n,f,out,1); show(n,r)
