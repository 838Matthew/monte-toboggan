import sys; sys.argv=['x','/tmp/crew/c.glb','/tmp/crew/c5.png']
exec(open('/tmp/crew/look.py').read()); D.pop('COLOR_0',None); N=np.load('/tmp/crew/n2.npy').astype(float)
Jn=D['JOINTS_0'].astype(int); W=D['WEIGHTS_0'].astype(float); W/=W.sum(1,keepdims=True); full=np.zeros((len(P),40)); np.put_along_axis(full,Jn,W,1) if 0 else [np.add.at(full,(np.arange(len(P)),Jn[:,k]),W[:,k]) for k in range(4)]
isF=np.array([(7<=b<=12)or(14<=b<=19) for b in range(40)]); isH=np.array([b==0 or b>=20 for b in range(40)]); isL=np.array([b<=2 or b>=20 for b in range(40)])
a=full@isF; h=full@isH; m=(a>0)&(h>0); full[m&(a>h)]*=~isH; full[m&~(a>h)]*=~isF; full/=full.sum(1,keepdims=True)
YL=.205; lo=P[:,1]<YL; a=full@isF; k=lo&(a>0)&(a<1); full[k&(a>.5)]*=isF; full[k&~(a>.5)]*=~isF; full/=full.sum(1,keepdims=True)
a=full@isF; l=full@isL; st=np.where((a>.2)&(l>.2),2,np.where(a>l,1,np.where(l>.5,-1,0))); st[lo]=np.where(a[lo]>.5,1,-1); t=st[I]; gone=(t==2).any(1)|((t==1).any(1)&(t==-1).any(1)); print('gone',gone.sum())
sk=J['skins'][0]; ibm=rd(sk['inverseBindMatrices']).astype(float).reshape(-1,4,4).transpose(0,2,1); nm=[J['nodes'][j].get('name') for j in sk['joints']]; rest=np.array([np.linalg.inv(m_)[:3,3] for m_ in ibm]); ix={n:i for i,n in enumerate(nm)}; print({k:(ix[k],rest[ix[k]].round(3).tolist()) for k in ('bone_7','bone_8','bone_9','bone_14','bone_15','bone_16')})
keep=~gone; ang=np.radians(float(sys.argv[3]) if len(sys.argv)>3 else 80)
key=np.round(P/1e-5).astype(int); _,w_=np.unique(key,axis=0,return_inverse=True); w_=w_.reshape(-1); F=w_[I[keep]]; e=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1); e=e[e[:,0]!=e[:,1]]; ue,n_=np.unique(e,axis=0,return_counts=True); nw=w_.max()+1; ring=np.full(nw,99); ring[ue[n_==1].reshape(-1)]=0; Pw=np.zeros((nw,3)); Pw[w_]=P; reg=(Pw[:,1]>.02)&(Pw[:,1]<.262)&(np.abs(Pw[:,2])>.05); ring[(ring==0)&~reg]=99
for r_ in range(1,7):
    q=np.minimum(ring[ue[:,0]],ring[ue[:,1]]); k=q==r_-1; v=ue[k].reshape(-1); ring[v]=np.minimum(ring[v],r_)
rg=ring[w_]; WR=np.array([1,1,.85,.6,.35,.15,.05]); wr=np.where(rg<7,WR[np.minimum(rg,6)],0); P0=P.copy(); touched=0
def axis(p,pu,pf,ph):
    o=np.full(len(p),9.); tt=np.zeros(len(p)); dr=np.zeros((len(p),3)); c0=np.zeros((len(p),3))
    for i_,(s0,s1) in enumerate(((pu,pf),(pf,ph))):
        d=s1-s0; L=np.linalg.norm(d); d=d/L; k=(p-s0)@d; kc=np.clip(k,-.03 if i_==0 else 0,L if i_==0 else L+.01); c=s0+kc[:,None]*d; v=p-c; q=np.linalg.norm(v,axis=1); b_=q<o; o[b_]=q[b_]; tt[b_]=(i_+kc/L)[b_]; dr[b_]=(v/(q[:,None]+1e-9))[b_]; c0[b_]=c[b_]
    return o,tt,dr,c0
for u,f,hh,sz in (('bone_7','bone_8','bone_9',-1),('bone_14','bone_15','bone_16',1)):
    pu,pf,ph=[rest[ix[k]] for k in (u,f,hh)]; armw=full[:,ix[u]]+full[:,ix[f]]+full[:,ix[hh]]; rr,tt,dr,c0=axis(P,pu,pf,ph); sel=(armw>.8)&(rg>2)&(dr[:,2]*sz>.1); bc=np.linspace(0,2,17); R_=[]
    for t0 in bc: k=sel&(np.abs(tt-t0)<.1); R_.append(np.percentile(rr[k],60) if k.sum()>6 else np.nan)
    R_=np.array(R_); g=~np.isnan(R_); R_=np.interp(bc,bc[g],R_[g]); R_=np.convolve(np.pad(R_,1,'edge'),[.25,.5,.25],'valid'); print(u,R_.round(3)); lim=np.interp(tt,bc,R_)*1.0
    k=(armw>.45)&(rr>lim)&(wr>0)&(tt>.02); tgt=c0+dr*lim[:,None]; P[k]=P[k]+(wr[k]*np.clip((armw[k]-.45)/.2,0,1))[:,None]*(tgt[k]-P[k]); touched+=k.sum()
    # the side of the shirt: an oval at every height, and no thread sticks out of it
    ty=(armw<.45)&(P0[:,1]>.055)&(P0[:,1]<.25)&(np.abs(P0[:,2])>.0); y=P0[:,1]; ys=np.linspace(.055,.25,14); A_=[];B_=[];X_=[]
    for y0 in ys:
        q=ty&(np.abs(y-y0)<.012)&(P0[:,2]*sz>.0)&(rg>2); X=P0[q]; x0=(np.percentile(X[:,0],2)+np.percentile(X[:,0],98))/2; a_=(np.percentile(X[:,0],98)-np.percentile(X[:,0],2))/2; m=np.abs(X[:,0]-x0)/a_; k=(m>.45)&(m<.85); b=np.median(np.abs(X[k,2])/(1-m[k]**2.3)**(1/2.3)) if k.sum()>5 else np.nan; X_.append(x0);A_.append(a_);B_.append(b)
    B_=np.array(B_); g=~np.isnan(B_); B_=np.interp(ys,ys[g],B_[g]); print(u,'side',B_.round(3)); x0,a_,b=[np.interp(y,ys,np.array(v)) for v in (X_,A_,B_)]; k=ty&(P0[:,2]*sz>.05)&(wr>0); rho=(np.abs((P0[:,0]-x0)/a_)**2.3+np.abs(P0[:,2]/b)**2.3)**(1/2.3); k&=rho>1; T_=P0.copy(); T_[:,0]=x0+(P0[:,0]-x0)/rho; T_[:,2]=P0[:,2]/rho; P[k]=P[k]+wr[k][:,None]*(T_[k]-P[k]); touched+=k.sum()
print('moved',touched,'max',np.linalg.norm(P-P0,axis=1).max()); np.save('/tmp/crew/p2.npy',P.astype(np.float32))
def pose_(deg,P):
    Q=P.copy(); M=N.copy(); r=np.radians(deg)
    for u,sg in (('bone_7',-1),('bone_14',1)):
        i=ix[u]; ch=[k for k in range(len(nm)) if (i<=k<=i+5)]; w=full[:,ch].sum(1)[:,None]; piv=rest[i]; z=sg*r*np.sign(piv[2])*np.sign(piv[2]); s_=np.sign(rest[i][2]); th=-s_*r; R=np.array([[1,0,0],[0,np.cos(th),-np.sin(th)],[0,np.sin(th),np.cos(th)]]); Q=Q*(1-w)+((P-piv)@R.T+piv)*w if u=='bone_7' else Q+w*(((P-piv)@R.T+piv)-P); M=M+w*((N@R.T)-N)
    return Q,M/(np.linalg.norm(M,axis=1,keepdims=True)+1e-9)
o=[]
for PP in (P0,P):
    kk=keep; Q,M=pose_(80,PP); o.append(np.hstack([draw(Q,M,I[kk],D,tex,a_,b_,np.array([0,.15,0]),.3,560)[0][60:460] for a_,b_ in((270,0),(230,-10),(90,0))]))
cv2.imwrite('/tmp/cs/x.jpg',cv2.cvtColor(np.vstack(o),cv2.COLOR_RGB2BGR))
