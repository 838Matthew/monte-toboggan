# edges.py IN.bin OUT.bin NAME [MASK_IN MASK_OUT] : one smooth line wherever cloth ends on skin (neckline, arm holes, hem over the knees). The pictures have these edges frayed like fur, and cut over many pieces.
# The line is looked for on the body itself, not in the picture: every triangle is cloth or skin by its colour, the border between them is smoothed as a line in space, and each point of the picture close to it is painted again by which side of that line it lies on.
import sys; sys.path.insert(0,'/tmp/kn'); from kn2 import *; from PIL import Image; from shin import repaint; from rebin import rebin
from scipy.spatial import cKDTree
def spreadmap(D,I,H):
    """how far apart on the body the triangles lie that use the same point of the picture: more than 2 cm = cloth or skin sewn on later, which shares one small piece"""
    P=D['POSITION'].astype(float); c=np.zeros((H,H),'f4'); a=np.zeros((H,H,3),'f4'); b=np.zeros((H,H),'f4')
    for q,p in zip(np.round((D['TEXCOORD_0'][I]*H-.5)*16).astype(np.int32),P[I].mean(1)):
        x0,y0=(q.min(0)>>4)-1; x1,y1=(q.max(0)>>4)+2; x0,y0=max(x0,0),max(y0,0); w=np.zeros((max(y1-y0,1),max(x1-x0,1)),np.uint8); cv2.fillConvexPoly(w,q-np.array([x0,y0])*16,1,cv2.LINE_8,4); S=(slice(y0,y1),slice(x0,x1)); w=w[:c[S].shape[0],:c[S].shape[1]]; c[S]+=w; a[S]+=w[...,None]*p.astype('f4'); b[S]+=w*float((p*p).sum())
    k=np.maximum(c,1); return c,np.sqrt(np.maximum(b/k-(a/k[...,None])**2@np.ones(3,'f4'),0))
def own(D,I,tex,rm,pick,taken,mm=1.25e-3):
    """triangles that share one small piece of the picture get pieces of their own, with the same colours, so that a line can be painted across them"""
    H=tex.shape[0]; P=D['POSITION'].astype(float); uv=D['TEXCOORD_0'].astype(float); C=D['COLOR_0'][:,:3].astype(float)/255; T=np.nonzero(pick)[0]; w=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); N=np.cross(P[I[T,1]]-P[I[T,0]],P[I[T,2]]-P[I[T,0]]); ax=np.abs(N).argmax(1); sd=(N[np.arange(len(T)),ax]>0).astype(int); g=ax*2+sd; k=w.max()+1
    from scipy.sparse.csgraph import connected_components; from scipy.sparse import coo_matrix
    F=w[I[T]]+k*g[:,None]; e=np.vstack([F[:,[0,1]],F[:,[1,2]]]); lab=connected_components(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(6*k,6*k)),directed=False)[1][F[:,0]]; free=(cv2.dilate((taken>0).astype(np.uint8),np.ones((3,3),np.uint8))==0).astype(np.uint8); print('   free %.1f %% of the picture'%(free.mean()*100)); I=I.copy(); D={q:v.copy() for q,v in D.items()}; tex=tex.copy(); rm=rm.copy(); bl=cv2.blur(tex,(1,1)); n0=len(P); order=sorted(np.unique(lab),key=lambda l:-(lab==l).sum()); lost=0
    for l in order:
        t=T[lab==l]; a=ax[lab==l][0]; keep=[q for q in range(3) if q!=a]; vi,inv=np.unique(I[t],return_inverse=True); inv=inv.reshape(-1,3); integ=cv2.integral(free)
        for m_ in (mm,mm*1.3,mm*1.7,mm*2.2):      # finer where there is room
            xy=P[vi][:,keep]/m_; lo=xy.min(0); sz=np.ceil(xy.max(0)-lo).astype(int)+7; h_,w_=sz[1],sz[0]; ok=integ[h_:,w_:]-integ[:-h_,w_:]-integ[h_:,:-w_]+integ[:-h_,:-w_]==h_*w_; at=np.argwhere(ok)
            if len(at): break
        print('     piece',len(t),'size',w_,h_,'at %.2f mm'%(m_*1e3),'' if len(at) else 'NO ROOM')
        if not len(at): lost+=len(t); continue
        y0,x0=at[0]; free[y0:y0+h_,x0:x0+w_]=0; nuv=(xy-lo+3.+np.array([x0,y0])+.5); im=np.zeros((h_,w_,3)); cl=np.zeros((h_,w_)); W=np.zeros((h_,w_)); X,Y=np.meshgrid(np.arange(w_),np.arange(h_))
        for f,tri in zip(inv,t):
            q=nuv[f]-.5-np.array([x0,y0]); (ax_,ay),(bx,by),(cx,cy)=q; dd=(by-cy)*(ax_-cx)+(cx-bx)*(ay-cy)
            if abs(dd)<1e-9: continue
            a0,b0=np.maximum(np.floor(q.min(0)).astype(int)-2,0); a1,b1=np.ceil(q.max(0)).astype(int)+3; x,y=X[b0:b1,a0:a1],Y[b0:b1,a0:a1]; l0=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/dd; l1=((cy-ay)*(x-cx)+(ax_-cx)*(y-cy))/dd; l2=1-l0-l1; m0=np.minimum(np.minimum(l0,l1),l2); m=m0>-2.2/max(abs(dd)**.5,1.); L=np.clip(np.stack([l0[m],l1[m],l2[m]],1),0,1); L/=L.sum(1,keepdims=True); o=I0uv=uv[I[tri]]; p=np.clip((L@o*H).astype(int),0,H-1); rk=np.where(m0[m]>-.02,2,1); yy,xx=y[m],x[m]; put=rk>W[yy,xx]; im[yy[put],xx[put]]=(bl[p[:,1],p[:,0]]*(L@C[I[tri]]))[put]; cl[yy[put],xx[put]]=rm[p[:,1],p[:,0]][put]; W[yy[put],xx[put]]=rk[put]
        S=(slice(y0,y0+h_),slice(x0,x0+w_)); hit=W>0; tex[S]=np.where(hit[...,None],np.clip(im,0,255).round(),tex[S]).astype(np.uint8); rm[S]=np.where(hit,cl,rm[S]); base=len(D['POSITION']); ad={q:v[vi].copy() for q,v in D.items()}; ad['TEXCOORD_0']=(nuv/H).astype(D['TEXCOORD_0'].dtype); ad['COLOR_0'][:,:3]=255; D={q:np.concatenate([D[q],ad[q]]) for q in D}; I[t]=inv+base
    print('   own pieces for',len(T)-lost,'triangles in',len(order),'pieces, no room for',lost,', corners',n0,'to',len(np.unique(I))); return D,I,tex,rm
def creases(P,I,F,ar):
    """middle and strength of every edge where the body folds inwards: there the cloth stands on the skin"""
    N=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12; c=P[I].mean(1); E=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1); M=np.concatenate([(P[I[:,a]]+P[I[:,b]])/2 for a,b in((0,1),(1,2),(2,0))]); t=np.tile(np.arange(len(F)),3); o=np.lexsort((E[:,1],E[:,0])); E,t,M=E[o],t[o],M[o]; m=(E[1:]==E[:-1]).all(1); a,b=t[:-1][m],t[1:][m]; v=c[b]-c[a]; v/=np.linalg.norm(v,axis=1,keepdims=True)+1e-12; k=(v*N[a]).sum(1)-(v*N[b]).sum(1); return M[:-1][m],np.maximum(k,0)
def snap(Q,M,k,reach=.012):
    tr=cKDTree(M); out=Q.copy()
    for i,l in enumerate(tr.query_ball_point(Q,reach)):
        if l: l=np.array(l); w=k[l]**2*np.exp(-((M[l]-Q[i])**2).sum(1)/2/.006**2); z=w.sum(); a=z/(z+.15); out[i]=Q[i]*(1-a)+a*(w[:,None]*M[l]).sum(0)/max(z,1e-9)
    return out
def loops(P,F,s):
    """the line s = .5 on the triangles, as chains of points"""
    seg={}; key=lambda a,b:(min(a,b),max(a,b)); pt={}
    up=s[F]>.5; k=up.sum(1)
    for f,u in zip(F[(k==1)|(k==2)],up[(k==1)|(k==2)]):
        q=[]
        for i,j in((0,1),(1,2),(2,0)):
            if u[i]!=u[j]:
                a,b=f[i],f[j]; e=key(a,b); q.append(e)
                if e not in pt: t=(.5-s[e[0]])/(s[e[1]]-s[e[0]]); pt[e]=P[e[0]]*(1-t)+P[e[1]]*t
        for x,y in((q[0],q[1]),(q[1],q[0])): seg.setdefault(x,[]).append(y)
    left=set(seg); out=[]
    while left:
        ends=[e for e in left if len(seg[e])==1]; e=ends[0] if ends else next(iter(left)); ch=[e]; left.discard(e)
        while True:
            n=[x for x in seg[ch[-1]] if x in left]
            if not n: break
            ch.append(n[0]); left.discard(n[0])
        out.append((np.array([pt[e] for e in ch]),len(ch)>2 and ch[0] in seg[ch[-1]]))
    return out
def smooth(C,closed,step=.004,win=.016):
    if closed: C=np.vstack([C,C[:1]])
    L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))]; n=max(int(L[-1]/step),4); u=np.linspace(0,L[-1],n,endpoint=not closed); Q=np.stack([np.interp(u,L,C[:,k]) for k in range(3)],1); r=int(win/step*2.5)
    k=np.exp(-(np.arange(-r,r+1)*step/win)**2/2); k/=k.sum(); r=min(r,len(Q)-1); k=k[len(k)//2-r:len(k)//2+r+1]; k/=k.sum(); X=np.vstack([Q[-r:],Q,Q[:r]]) if closed else np.vstack([2*Q[0]-Q[r:0:-1],Q,2*Q[-1]-Q[-2:-r-2:-1]]); return np.stack([np.convolve(X[:,c],k,'valid') for c in range(3)],1),L[-1]
def main(src,dst,n,mask=None,mask_out=None,chroma=.11,dark=.27,least=.10,band=.018,shade=.20,win=.009,box=None,neck=0,shorts=0):
    I,D,JP,tex=unbin(src); H=tex.shape[0]; mask=mask or f'/tmp/w63/descida/textures/rm_{n}.webp'; RM=np.round(np.array(Image.open(mask).convert('L').resize((H,H),0))/60).astype(int); D_I=I; P=D['POSITION'].astype(float); uv=D['TEXCOORD_0'].astype(float); C=np.clip(D['COLOR_0'][:,:3].astype(float),2,255)/255; t=cv2.blur(tex,(3,3)).astype(float); w=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); nw=w.max()+1; F=w[I]; PW=np.zeros((nw,3)); PW[w]=P; dom=D['JOINTS_0'][np.arange(len(P)),D['W'].argmax(1)]; hd=int(np.argmax(JP[:,1]))
    good=(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,2]!=F[:,0])&~(dom[I]==hd).any(1)
    if neck: good&=(P[I].mean(1)[:,1]>neck)&(np.abs(P[I].mean(1)[:,0])<.21)      # only the neckline; cloth and skin as the mask of the wardrobe has them, because sand-coloured cloth is as warm as skin
    ct=P[I].mean(1); in_=lambda a,b,c:(a>b)&(a<c)
    if shorts: good&=in_(ct[:,1],-.46,-.04)&(ct[:,2]>-.06)&(np.arange(len(I))<len(I)-shorts)      # Tomas sitting: the hem round his thighs; shorts = how many triangles at the end are his standing clothes
    if box is not None: good&=box(P[I].mean(1))
    gi=np.nonzero(good)[0]; I=I[good]; F=F[good]; votes=np.zeros(len(I)); cols=np.zeros((len(I),3)); B=((1/3,1/3,1/3),(.6,.2,.2),(.2,.6,.2),(.2,.2,.6))
    for b in B: q=np.clip((np.einsum('i,nij->nj',b,uv[I])*H).astype(int),0,H-1); c=t[q[:,1],q[:,0]]*np.einsum('i,nij->nj',b,C[I]); cols+=c/4; votes+=np.isin(RM[q[:,1],q[:,0]],(1,2))/4 if neck else ((c[:,0]-c[:,2])/np.maximum(c[:,0],8)<np.interp(c[:,0],(165,228),(dark,chroma)))/4
    if shorts: ct=P[I].mean(1); lump=(np.abs(ct[:,0])<.184)&(ct[:,1]<-.33)&(ct[:,2]<.21); votes[lump]=1; cols[lump&((cols[:,0]-cols[:,2])/np.maximum(cols[:,0],8)>.12)]=0; cols[lump&(cols.max(1)<60)]=0      # the turned up hem at the back of the knee was painted like skin, with a black hole
    ar=np.linalg.norm(np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]),axis=1)+1e-9; s=np.zeros(nw); k=np.zeros(nw); [np.add.at(s,F[:,j],votes*ar) for j in range(3)]; [np.add.at(k,F[:,j],ar) for j in range(3)]; s/=np.maximum(k,1e-12); vcol=np.zeros((nw,3)); [np.add.at(vcol,F[:,j],cols*ar[:,None]) for j in range(3)]; vcol/=np.maximum(k,1e-12)[:,None]
    e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); e=np.unique(np.sort(e,1),axis=0); e=np.concatenate([e,e[:,::-1]]); dg=np.maximum(np.bincount(e[:,0],minlength=nw),1); av=lambda Y:np.stack([np.bincount(e[:,0],Y[e[:,1],c],minlength=nw) for c in range(Y.shape[1])],1)/dg[:,None]; raw=s.copy()
    for _ in range(3): s=.4*s+.6*av(s[:,None])[:,0]
    L=[(q,l,cl) for (q,l),cl in ((smooth(c,cl,win=win),cl) for c,cl in loops(PW,F,s) if len(c)>5) if l>least]
    fair=cols.max(1)>125; M,kc_=creases(P,I[fair],F[fair],ar); L=[(smooth(snap(smooth(snap(q,M,kc_),cl,win=.006)[0],M,kc_),cl,win=.007)[0],l) if shorts or q[:,1].mean()>.40 and abs(q[:,0].mean())<.04 else (q,l) for q,l,cl in L]      # the neckline lies where the dress stands on the skin
    print(n,'lines',[(round(l,2),q.mean(0).round(2).tolist()) for q,l in L]); 
    if not L: return
    A=np.vstack([q for q,_ in L]); T=np.vstack([np.gradient(q,axis=0) for q,_ in L]); T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-12; tr=cKDTree(A); dv=tr.query(PW)[0]
    # colours of pure cloth and pure skin, carried into the band along the body
    def spread(ok):
        val=np.where(ok[:,None],vcol,0.); kn=ok.astype(float)[:,None]
        for _ in range(120):
            a,b=av(val*kn),av(kn); new=a/np.maximum(b,1e-9); val=np.where(ok[:,None],val,np.where(b>1e-9,new,val)); kn=np.where(ok[:,None],1.,np.minimum(b>1e-9,1.))
        return val,kn[:,0]>0
    fc,kc=spread((s>.93)&(raw>.95)&(dv>band*.62)&(vcol.max(1)>(70 if shorts else 0))); fs,ks=spread((s<.07)&(raw<.05)&(dv>band*.62)); sel=(dv[F].min(1)<band)&kc[F].all(1)&ks[F].all(1); cnt,apart=spreadmap(D,D_I,H); q=np.clip((uv[I].mean(1)*H).astype(int),0,H-1); pick=np.zeros(len(D_I),bool); pick[gi]=sel&(apart[q[:,1],q[:,0]]>.02)
    if pick.any(): D,D_I,tex,RM=own(D,D_I,tex,RM,pick,cnt); I=D_I[gi]; P=D['POSITION'].astype(float); uv=D['TEXCOORD_0'].astype(float); C=np.clip(D['COLOR_0'][:,:3].astype(float),2,255)/255; cnt,apart=spreadmap(D,D_I,H)
    out=tex.astype('f4'); W=np.zeros((H,H),'f4'); N=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12; vn=np.zeros((nw,3)); [np.add.at(vn,F[:,j],N*ar[:,None]) for j in range(3)]; vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-12; g=np.zeros((nw,)); 
    # which way is cloth, from the smoothed field itself
    d,ix=tr.query(PW); bi=np.cross(T[ix],vn); bi/=np.linalg.norm(bi,axis=1,keepdims=True)+1e-12; sd=((PW-A[ix])*bi).sum(1); m=(d<band*1.6)&(np.abs(sd)>.002); sg=np.zeros(len(A)); np.add.at(sg,ix[m],np.sign(sd[m])*(s[m]-.5)); b0=0; SG=np.zeros(len(A))
    for q,_ in L: SG[b0:b0+len(q)]=np.sign(sg[b0:b0+len(q)].sum()); b0+=len(q)
    q=np.clip((uv[I].mean(1)*H).astype(int),0,H-1); r_=RM[q[:,1],q[:,0]]; m=np.isin(r_,(1,2)); cloth=r_[m][cKDTree(P[I[m]].mean(1)).query(A)[1]]      # which kind of cloth begins at each point of the line
    px=0; free=cnt==0      # a point just outside a triangle is painted only where no other piece of the picture lies
    for i3,f3 in zip(I[sel],F[sel]):
        q3=uv[i3]*H-.5; x0,y0=np.maximum(np.floor(q3.min(0)).astype(int)-1,0); x1,y1=np.minimum(np.ceil(q3.max(0)).astype(int)+2,H); (ax,ay),(bx,by),(cx,cy)=q3; dd=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy)
        if abs(dd)<1e-9 or x1<=x0 or y1<=y0 or (x1-x0)*(y1-y0)>90000: continue
        X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)); l0=((by-cy)*(X-cx)+(cx-bx)*(Y-cy))/dd; l1=((cy-ay)*(X-cx)+(ax-cx)*(Y-cy))/dd; l2=1-l0-l1; e_=1.2/max(abs(dd)**.5,1.); mk=np.minimum(np.minimum(l0,l1),l2)>-e_
        if not mk.any() or np.median(apart[y0:y1,x0:x1][mk])>.02: continue      # cloth or skin sewn on later shares one small piece of the picture with many triangles
        l=np.stack([l0[mk],l1[mk],l2[mk]],1); p=l@P[i3]; nn=l@vn[f3]; dist,ix=tr.query(p); b_=np.cross(T[ix],nn); b_/=np.linalg.norm(b_,axis=1,keepdims=True)+1e-12; sd=((p-A[ix])*b_).sum(1)*SG[ix]; sd=np.sign(sd)*np.maximum(np.abs(sd),np.where(np.abs(sd)<dist*.5,dist,0)); mm=max((ar[0]*0+np.linalg.norm(P[i3[1]]-P[i3[0]]))/max(np.linalg.norm(q3[1]-q3[0]),1e-6),2e-4)
        al=np.clip(sd/(1.5*mm)+.5,0,1)[:,None]; col=(l@fc[f3])*al+(l@fs[f3])*(1-al)*(1-shade*np.exp(-(np.minimum(sd,0)/.0035)**2))[:,None]; sv=l@s[f3]; wrong=(dist>.0012)&(np.abs(sv-.5)>.42)&((sv>.5)!=(sd>0)); wt=(np.clip((band-dist)/(band*.38),0,1)*~wrong)[:,None];      # another part of the body that only happens to be near (the arm beside the dress) is left alone
        col=np.clip(col/np.maximum(l@C[i3],.02),0,255); yy,xx=Y[mk],X[mk]; old=tex[yy,xx].astype(float); inside=np.minimum(np.minimum(l[:,0],l[:,1]),l[:,2])>-.02; rank=np.where(inside,2,1); put=(rank>=W[yy,xx])&(inside|free[yy,xx]); out[yy[put],xx[put]]=(old+(col-old)*wt)[put]; W[yy[put],xx[put]]=rank[put]; px+=int(put.sum()); r_=RM[yy,xx]; c_=al[:,0]>.5; r_=np.where(c_&(r_==0),cloth[ix],np.where(~c_&np.isin(r_,(1,2)),0,r_)); z=put&(dist<band*.9)&~wrong; RM[yy[z],xx[z]]=r_[z]
    out=np.clip(out,0,255).round().astype(np.uint8); rebin(src,dst,D_I,D); print('   points painted',px,repaint(dst,dst,out)); Image.fromarray((RM*60).astype(np.uint8)).convert('RGB').save(mask_out or dst.replace('r_','rm_').replace('.bin','.webp'),'WEBP',lossless=True,quality=100,method=6)
if __name__=='__main__': main(*[a for a in sys.argv[1:] if '=' not in a],**{k:float(v) for k,v in (a.split('=') for a in sys.argv[4:] if '=' in a)})
