# cuff.py MODELS OUT NAME BONES.json : a sewn hem round the end of every short sleeve. The edge between cloth and skin was a zigzag in the picture; the hem is a small band of cloth of its own that lies over it all the way round
import sys,os; from real import *; from rebin import rebin; from corr import ss; from scipy.spatial import cKDTree
src,dst,n,bj=sys.argv[1:5]; I,D,JP,tex=unbin(f'{src}/r_{n}.bin'); M,J=bones(bj); nb=dict(sofia=5104,tomas=8964,matilde=5381).get(n,0); body=I[:len(I)-nb] if nb else I; tail=I[len(I)-nb:] if nb else I[:0]
P=D['POSITION'].astype(float); H,W=tex.shape[:2]; uv=D['TEXCOORD_0']; px=lambda u: tex[np.clip((u[...,1]*H).astype(int),0,H-1),np.clip((u[...,0]*W).astype(int),0,W-1)].astype(float); C=np.sqrt(np.clip(D['COLOR_0'][:,:3]/255.,0,1)); j=D['JOINTS_0'].astype(int); Wt=D['W']
green=n=='tomas'; cloth=lambda c:(c[...,1]>c[...,0]*1.03) if green else ((c[...,0]-c[...,2])/np.maximum(c[...,0],20)<.17)
B=np.array([(a,b,1-a-b) for a in np.linspace(.04,.92,6) for b in np.linspace(.04,.92,6) if a+b<.97]); NA=56; new={k:[] for k in D}; tris=[]; base=len(P); extra=[]
def low(th,y,w,k,x):
    A=lambda t:np.stack([np.ones_like(t)]+[f(i*t) for i in range(1,k+1) for f in(np.cos,np.sin)],1); G=A(th)*w[:,None]; c=np.linalg.solve(G.T@A(th)+np.eye(2*k+1)*1e-3*w.sum(),G.T@y+np.r_[(y*w).sum()*1e-3,np.zeros(2*k)]); return A(x)@c
for side,(b0,b1,b2) in dict(left=(5,6,7),right=(8,9,10)).items():
    a,b=JP[b0],JP[b1]; ax=un(b-a); L=np.linalg.norm(b-a); u=un(np.cross(ax,[0,0,1.])); v=np.cross(ax,u); arm=(Wt*np.isin(j,[b0,b1])).sum(1); T=body[(arm[body].min(1)>.35)]; pt=np.einsum('sc,tcx->tsx',B,P[T]).reshape(-1,3); col=(px(np.einsum('sc,tcx->tsx',B,uv[T]))*np.einsum('sc,tcx->tsx',B,C[T])).reshape(-1,3); ar=np.repeat(np.linalg.norm(np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]),axis=1),len(B))
    q=pt-a; s=q@ax; x,y=q@u,q@v
    # the middle of the arm, slice by slice
    cl=cloth(col); near=(s>L*.25)&(s<L*1.0); cu=low(np.zeros(near.sum()),x[near],ar[near],1,np.zeros(1))[0]; z=near&(np.hypot(x-np.median(x[near]),y-np.median(y[near]))<.12); cx,cy=np.average(x[z],weights=ar[z]),np.average(y[z],weights=ar[z])
    for _ in range(3): th=np.arctan2(y-cy,x-cx); r=np.hypot(x-cx,y-cy); g=np.arange(-np.pi,np.pi,2*np.pi/NA); hi=[np.percentile(s[z&cl&(np.abs((th-t+np.pi)%(2*np.pi)-np.pi)<.12)] if (z&cl&(np.abs((th-t+np.pi)%(2*np.pi)-np.pi)<.12)).sum()>5 else [np.nan],96) for t in g]; hi=np.array(hi); e=np.nanmedian(hi); k=cl&(np.abs(s-e+.012)<.014)&(r<.13); ph=np.arange(-np.pi,np.pi,.2); rr=np.array([np.percentile(r[k&(np.abs((th-t+np.pi)%(2*np.pi)-np.pi)<.15)],90) if (k&(np.abs((th-t+np.pi)%(2*np.pi)-np.pi)<.15)).sum()>3 else np.nan for t in ph]); o=~np.isnan(rr); cx+=2*np.mean(rr[o]*np.cos(ph[o])); cy+=2*np.mean(rr[o]*np.sin(ph[o]))
    dv=lambda t:np.abs((th-t+np.pi)%(2*np.pi)-np.pi); lo=np.array([np.percentile(s[near&~cl&(dv(t)<.12)&(r>np.interp(t,ph[o],rr[o])-.006)],4) if (near&~cl&(dv(t)<.12)&(r>np.interp(t,ph[o],rr[o])-.006)).sum()>5 else np.nan for t in g])
    ok=~np.isnan(hi); m0=np.nanmedian(hi); ok&=np.abs(hi-m0)<.03; E=low(g[ok],hi[ok],np.ones(ok.sum()),2,g); E=E+max(.004,np.percentile((hi-E)[ok],92))
    o&=~np.isnan(rr); o&=np.abs(rr-np.nanmedian(rr))<.03; Rf=lambda t:low(ph[o],rr[o],np.ones(o.sum()),4,t); Rg=Rf(g); d=np.array([np.percentile((r-Rf(th[:1])[0]*0)[k&(dv(t)<.09)],97) if (k&(dv(t)<.09)).sum()>3 else np.nan for t in g]); Rg=Rg+np.clip(np.nanpercentile(d-Rg,80),0,.004)
    WD=float(os.environ.get('WIDE','.026')); prof=[(-WD-.002,-.003),(-WD,.0008),(-WD*.8,.0021),(-WD*.45,.0024),(-WD*.12,.0020),(0,.0004),(.0008,-.0018),(-.002,-.0042),(-WD*.7,-.0052)]
    ring=np.array([[a+ax*(E[i]+ds)+(u*np.cos(g[i])+v*np.sin(g[i]))*(Rg[i]+dr)+u*cx+v*cy for ds,dr in prof] for i in range(NA)]); m=len(prof); X=ring.reshape(-1,3)
    f=[]; 
    for i in range(NA):
        i2=(i+1)%NA
        for q_ in range(m-1): p0,p1,p2,p3=i*m+q_,i2*m+q_,i2*m+q_+1,i*m+q_+1; f+=[(p0,p1,p2),(p0,p2,p3)]
    f=np.array(f); fn=np.cross(X[f[:,1]]-X[f[:,0]],X[f[:,2]]-X[f[:,0]]); out_=(u*np.cos(g[0])+v*np.sin(g[0])); 
    if fn[2*2]@out_<0: f=f[:,[0,2,1]]; fn=-fn
    Nn=np.zeros_like(X); [np.add.at(Nn,f[:,q_],fn) for q_ in range(3)]; Nn=un(Nn)
    # it moves with the cloth under it and takes its colour
    vs=np.unique(T); q2=P[vs]-a; s2=q2@ax; r2=np.hypot(q2@u-cx,q2@v-cy); vc=cloth(px(uv[vs])*C[vs]); sel=vs[(np.abs(s2-np.median(E)+.02)<.045)&(r2>np.median(Rg)-.022)&vc]; tr=cKDTree(P[sel]); dd,ii=tr.query(X,5); w_=1/(dd+.004)**2; w_/=w_.sum(1,keepdims=True); src_=sel[ii]
    full=np.zeros((len(X),18)); 
    for q_ in range(5):
        for h in range(4): np.add.at(full,(np.arange(len(X)),j[src_[:,q_],h]),w_[:,q_]*Wt[src_[:,q_],h])
    ff=full.reshape(NA,m,18).mean(1); A_=np.stack([np.ones(NA)]+[f_(i_*g) for i_ in (1,2) for f_ in (np.cos,np.sin)],1); full=np.repeat(np.clip(A_@np.linalg.lstsq(A_,ff,rcond=None)[0],0,1),m,0); oo=np.argsort(-full,1,kind='stable')[:,:4]; ww=np.take_along_axis(full,oo,1); ww/=ww.sum(1,keepdims=True)
    def avg(key):  # the band stays a smooth ring: only the wide part of the movement of the cloth under it
        y_=(D[key].astype(float)[src_]*w_[...,None]).sum(1).reshape(NA,m,-1).mean(1); A_=np.stack([np.ones(NA)]+[f_(i_*g) for i_ in (1,2) for f_ in (np.cos,np.sin)],1); return np.repeat(A_@np.linalg.lstsq(A_,y_,rcond=None)[0],m,0)
    st=near&cl&(np.abs(s-np.median(E)+.045)<.018)&(r>np.median(Rg)-.012); cc=np.array([np.median(col[st&(dv(t)<.35)],0) if (st&(dv(t)<.35)).sum()>8 else [np.nan]*3 for t in g]); cc=np.where(np.isnan(cc),np.nanmedian(cc,0),cc); cc=cc*.96; cc=(cc*2+np.roll(cc,1,0)+np.roll(cc,-1,0))/4; tc=np.repeat(cc,m,0)*np.tile(np.array([.80,.93,1.,1.,1.,.97,.90,.72,.5]),NA)[:,None]
    t4=px(np.einsum('sc,tcx->tsx',B,uv[T])); even=t4.std(1).max(1)<2.2; full255=(D['COLOR_0'][T][:,:,:3].min((1,2))>250); cand=np.nonzero(even&cloth(t4.mean(1)))[0]; cand=cand[np.argsort(-t4[cand].mean((1,2)))][:1]; sp=uv[T[cand[0]]].mean(0); sc=px(sp)
    cr=np.clip((tc/np.maximum(sc,1))**2,0,1)*255; print(n,side,'corners',len(X),'cloth',cc.mean(0).round(),'spot',sc,'tint',cr.max(0).round())
    vals=dict(POSITION=X,NORMAL=Nn,TEXCOORD_0=np.tile(sp,(len(X),1)),JOINTS_0=oo,WEIGHTS_0=ww,W=ww,COLOR_0=np.concatenate([cr,np.full((len(X),max(0,D['COLOR_0'].shape[1]-3)),255.)],1))
    for key in D: new[key].append(vals[key] if key in vals else avg(key))
    Tc=t4.mean(1); rm_=np.hypot((P[T]-a)@u-cx,(P[T]-a)@v-cy).max(1); sm=(P[T].mean(1)-a)@ax; tm=np.arctan2((P[T].mean(1)-a)@v-cy,(P[T].mean(1)-a)@u-cx); Ei=np.interp(tm,np.r_[g,g[0]+2*np.pi],np.r_[E,E[0]]); Ri=np.interp(tm,np.r_[g,g[0]+2*np.pi],np.r_[Rg,Rg[0]]); outw=(D['NORMAL'][T].mean(1)*((P[T].mean(1)-a)-np.outer((P[T].mean(1)-a)@ax,ax)-u*cx-v*cy)).sum(1)>0
    anyc=cloth(t4*np.einsum('sc,tcx->tsx',B,C[T])).mean(1)>.02; bad=anyc&(arm[T].min(1)>.9)&(rm_<Ri-.006)&(((sm>Ei-.030)&(rm_<Ri-.005)&outw)|((sm>Ei+.0005)&(rm_<Ri+.02)&(sm<Ei+.05))); skn=~cloth(t4*np.einsum('sc,tcx->tsx',B,C[T])).any(1)&(sm>Ei)&(sm<Ei+.07); ts=cKDTree(P[T[skn]].mean(1)); cS=(t4*np.einsum('sc,tcx->tsx',B,C[T])).mean(1)[skn]; vb=np.unique(T[bad]); print(n,side,'cloth on the arm',int(bad.sum()))
    if len(vb):
        dd,ii=ts.query(P[vb],25); tg=np.median(cS[ii],1); ce=np.nonzero((t4.std(1).max(1)<3)&~cloth(t4.mean(1)))[0]; ce=ce[np.argmax(t4[ce].mean((1,2)))]; s1=uv[T[ce]].mean(0); c1=px(s1); extra.append((vb,T[bad],s1,np.clip((tg/np.maximum(c1,1))**2,0,1)*255,bad,T))
    tris.append(f+base); base+=len(X)
bkey={tuple(t):i for i,t in enumerate(body.tolist())}; body2=body.copy()
for vb,tb,s1,cr,_,_ in extra:
    rm=dict(zip(vb.tolist(),range(base,base+len(vb)))); base+=len(vb)
    for key in D: q_=D[key][vb].astype(float); q_=np.tile(s1,(len(vb),1)) if key=='TEXCOORD_0' else np.concatenate([cr,q_[:,3:]],1) if key=='COLOR_0' else q_; new[key].append(q_)
    for t in tb.tolist(): body2[bkey[tuple(t)]]=[rm[x] for x in t]
D2={k:np.concatenate([D[k].astype(float)]+new[k]) for k in D}; D2['JOINTS_0']=D2['JOINTS_0'].astype(int); D2['COLOR_0']=np.clip(np.round(D2['COLOR_0']),0,255).astype(np.uint8); mid=np.concatenate([body2]+tris); I2=np.concatenate([mid,tail]).astype(np.int64); rebin(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin',I2,D2); print(n,'triangles',len(I),'->',len(I2))
def lift(E,on):  # the second shape of the shoulders, as the arm is up in these bones
    E=dict(E); 
    if '_UP' in E: k_=(E['POSITION'][:,1]>0)[:,None]*on; E['NORMAL']=un(E['NORMAL']+E['_UN']*k_); E['POSITION']=E['POSITION']+E['_UP']*k_
    return E
g_=[]
for bb in (5,8):
    K=M[bb][:3,:3]@(JP[bb]*.35+JP[bb+1]*.65)+M[bb][:3,3]
    for E_,tt in((D,body),(D2,mid)): Q,NN=put(lift(E_,1.),M); g_.append(np.hstack([pose.draw(Q,NN,tt,E_,tex,a_,c_,K,.15,400)[0] for a_,c_ in((0,5),(50,5),(-50,5),(180,10))]))
cv2.imwrite(f'/tmp/cs/c_{n}.jpg',cv2.cvtColor(np.vstack(g_[:2]),cv2.COLOR_RGB2BGR),[1,92])
