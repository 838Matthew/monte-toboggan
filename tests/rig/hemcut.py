# hemcut.py IN OUT : the hem of the shorts at the back of the thighs (Tomas, Ricardo). In the toboggan the riders sit on it and nobody sees it; head over heels it was frayed: long thin points of
# cloth on the skin. The hem gets one smooth line round the leg, the cloth is cut along it, both sides get even colour, and the cloth above it follows the thigh alone. Only what is drawn sitting.
import sys,os,shutil; from hemline import *; from rebin import rebin; import tailor as TL
def pure(rm,c,k): return cv2.erode((rm==c).astype(np.uint8),np.ones((k,k),np.uint8))>0
def refine(I,D,mark,w):
    """halves every edge in mark (pairs of places); I: triangles, D: columns, w: the place of each corner. Gives the new triangles, columns, and for each triangle the one it came from"""
    nv=len(D['POSITION']); mk={}; new=[]; out=[]; src=[]
    def mid(i,j):
        k=(min(i,j),max(i,j))
        if k not in mk: mk[k]=nv+len(new); new.append(k)
        return mk[k]
    for t,(a,b,c) in enumerate(I.tolist()):
        e=[(min(w[p],w[q]),max(w[p],w[q])) in mark for p,q in ((a,b),(b,c),(c,a))]; n=sum(e)
        if n==0: out.append((a,b,c)); src.append(t); continue
        if n==3: x,y,z=mid(a,b),mid(b,c),mid(c,a); q=[(a,x,z),(x,b,y),(z,y,c),(x,y,z)]
        else:
            while not (e[0] and not e[2]) : a,b,c=b,c,a; e=e[1:]+e[:1]
            x=mid(a,b); q=[(a,x,c),(x,b,c)] if n==1 else (lambda y:[(x,b,y),(a,x,y),(a,y,c)])(mid(b,c))
        out+=q; src+=[t]*len(q)
    i,j=np.array(new).T; add=between(D,i,j,np.full((len(i),1),.5)); return np.array(out),{k:np.concatenate([D[k],add[k].astype(D[k].dtype)]) for k in D},np.array(src)
def between(D,i,j,x):
    mix=lambda Y:Y[i]*(1-x)+Y[j]*x; add={k:mix(D[k].astype(float)) for k in D if k not in('W','WEIGHTS_0','JOINTS_0')}; add['NORMAL']/=np.linalg.norm(add['NORMAL'],axis=1,keepdims=True)+1e-9; add['COLOR_0']=np.round(add['COLOR_0']); r=np.arange(len(i)); WW=np.zeros((len(i),18))
    for k in range(4): np.add.at(WW,(r,D['JOINTS_0'][i][:,k]),D['W'][i][:,k]*(1-x[:,0])); np.add.at(WW,(r,D['JOINTS_0'][j][:,k]),D['W'][j][:,k]*x[:,0])
    oo=np.argsort(-WW,1)[:,:4]; w4=np.take_along_axis(WW,oo,1); w4/=w4.sum(1,keepdims=True); add.update(JOINTS_0=oo,W=w4,WEIGHTS_0=np.round(w4*255)); return add
def legview(n,I,D,JP,tex,rm,leg,b):
    from real import bones,put; M=bones(f'/tmp/kn/bn_{n}.json')[0]; Po=put(D,M)[0]; Jo=np.array([M[k][:3,:3]@JP[k]+M[k][:3,3] for k in range(17)]); return Po,roll(I,dict(D,POSITION=Po),Jo,tex,rm,leg,last=len(I)-b,rest=(D['POSITION'],JP),up=M[leg][:3,:3]@np.array([0,1.,0]))
def cut(n,src,dst,parts=(11,14),view=legview,rm=None,band=(-.075,.05),lo=.24,rough=None,tones=(.74,.80),sm=(21,7),ab=None,every=False,fine=None):
    I,D,JP,tex=unbin(f'{src}/r_{n}.bin'); rm=np.round(np.array(Image.open(f'/tmp/kn/g13/rm_{n}.webp').convert('L'))/60).astype(int) if rm is None else rm; a,b=ab or [int(v) for v in open(f'{src}/ab_{n}.txt').read().split()[:2]]; H=tex.shape[0]; n0=len(I); D=dict(D)
    soft=cv2.GaussianBlur(tex.astype('f4'),(0,0),2.5); used=np.zeros((H,H),np.uint8)
    for q in np.round((D['TEXCOORD_0'][I]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(used,q,1,cv2.LINE_8,4)
    legs=np.isin(D['JOINTS_0'][np.arange(len(D['W'])),D['W'].argmax(1)],sum(((q,q+1) for q in parts),()))[I].all(1); us2=np.zeros((H,H),np.uint8)
    for q in np.round((D['TEXCOORD_0'][I[legs]]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(us2,q,1,cv2.LINE_8,4)
    PT={}
    for c in (0,2): S=48; x0,y0,sd,mn,bad=TL.patch(tex,rm,us2 if c==0 else used,c,S,.02); PT[c]=(x0,y0,S,np.percentile(tex[y0:y0+S,x0:x0+S].reshape(-1,3),50,0).astype(float)); print(n,'patch',c,PT[c],'%.1f %d'%(sd,bad))
    PU={c:pure(rm,c,9) for c in (0,2)}
    for leg in parts:
        s=None
        for go in range(3 if fine else 1):                                                  # long triangles at the line are halved first, so that the line can bend
            P=D['POSITION'].astype(float); uv=D['TEXCOORD_0']; Po,(im,tid,cl,zb,o)=view(n,I,D,JP,tex,rm,leg,b)
            if s is None: l,con=line(cl,zb,o,lo=lo); s=smooth(l,con,*sm); K=len(s); dev=np.abs(l-s); e=np.tile(dev>.0045 if rough is None else rough(np.linspace(-np.pi,np.pi,K)),3); e=np.convolve(e,np.ones(15),'same')[K:2*K]>0; g=np.clip(gaussian_filter1d(np.convolve(np.tile(e,3),np.ones(11),'same').clip(0,1),4)[K:2*K],0,1); print(leg,'rough part of the hem %.0f %%'%(e.mean()*100))
            at=lambda A,Y:np.interp((A+np.pi)/(2*np.pi)*(K-1),np.arange(K),Y); d=o['t']-at(o['a'],s); gc=at(o['a'],g); bad=at(o['a'],e.astype(float))>.5; d=np.where(np.abs(d)<(.0002 if fine else .0015),0,d)
            w=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); nw=w.max()+1; dw=np.zeros(nw); dw[w]=d; d=dw[w]; F=w[I]; T=np.arange(len(I)); R=o['m']&(T<(len(I)-b if every else a))&bad[I].any(1)&(d[I].min(1)<band[1])&(d[I].max(1)>band[0])
            if fine:                                                                        # islands of skin in the cloth (the front of the dress curves back over the line) are cloth
                from scipy.sparse.csgraph import connected_components; from scipy.sparse import coo_matrix
                f=F[o['m']]; e_=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]); e_=e_[(dw[e_]>0).all(1)]; lb=connected_components(coo_matrix((np.ones(len(e_)),(e_[:,0],e_[:,1])),shape=(nw,nw)),directed=False)[1]; top=np.full(lb.max()+1,-9.); np.maximum.at(top,lb,dw); isl=(dw>0)&(top[lb]<.03); dw[isl]=-.0004; d=dw[w]; print('    islands',int(isl.sum()))
            if go==2 or not fine: break
            nx=np.roll(I,-1,1); lg=np.linalg.norm(Po[I]-Po[nx],axis=2)>fine; cr=(np.minimum(d[I],d[nx])<.004)&(np.maximum(d[I],d[nx])>-.004); mark={(min(p,q),max(p,q)) for p,q in zip(w[I][R[:,None]&lg&cr],w[nx][R[:,None]&lg&cr])}
            if not mark: break
            n1=len(I); std=np.arange(n1)>=n1-b; sit_=np.arange(n1)<a; I,D,sc=refine(I,D,mark,w); a,b=(int(sit_[sc].sum()) if a else a),int(std[sc].sum()); print('    halved',len(mark),'edges, triangles',n1,'->',len(I))
        # which corner of the picture is really cloth (2) or skin (1)
        px=lambda q:(np.clip((q[:,1]*H).astype(int),0,H-1),np.clip((q[:,0]*H).astype(int),0,H-1)); co=soft[px(uv)]*D['COLOR_0'][:,:3]/255.
        # edges that the line crosses
        ed={}; J=[]; tag=[]; bucket=[]; newc=[]                                           # newc: (corner i, corner j, share of j)
        def key(i,j): return (min(w[i],w[j]),max(w[i],w[j]))
        for t in np.nonzero(R)[0]:
            for k in range(3):
                i,j=I[t][k],I[t][(k+1)%3]
                if d[i]*d[j]<0 and w[i]!=w[j]: ed[key(i,j)]=1
        nv=len(P); mk={}
        def mid(i,j):
            if (i,j) in mk: return mk[i,j]
            if (j,i) in mk: return mk[j,i]
            mk[i,j]=nv+len(newc); newc.append((i,j,d[i]/(d[i]-d[j]))); return mk[i,j]
        touched=np.array([any(key(I[t][k],I[t][(k+1)%3]) in ed for k in range(3)) if (d[I[t]].min()<0<d[I[t]].max()) else False for t in T]) if ed else np.zeros(len(I),bool)
        out=[]
        for t in T:
            if not touched[t]: out.append((t,tuple(I[t]))); continue
            poly=[]
            for k in range(3):
                i,j=I[t][k],I[t][(k+1)%3]; poly.append(int(i))
                if key(i,j) in ed: poly.append(mid(int(i),int(j)))
            if len(poly)==4:
                k=next(k for k in range(4) if poly[k]>=nv); q=poly[k:]+poly[:k]; out+=[(t,(q[0],q[1],q[2])),(t,(q[0],q[2],q[3]))]
            elif len(poly)==5:
                k=next(k for k in range(5) if poly[k]>=nv and poly[(k+2)%5]>=nv); q=poly[k:]+poly[:k]; out+=[(t,(q[0],q[1],q[2])),(t,(q[0],q[2],q[3])),(t,(q[0],q[3],q[4]))]
            else: out.append((t,tuple(I[t])))
        src_=np.array([q[0] for q in out]); I2=np.array([q[1] for q in out]); 
        if newc:
            i,j,x=[np.array(v) for v in zip(*newc)]; x=x.astype(float)[:,None]; mix=lambda Y:Y[i]*(1-x)+Y[j]*x; add={k:mix(D[k].astype(float)) for k in D if k not in('W','WEIGHTS_0','JOINTS_0')}; add['NORMAL']/=np.linalg.norm(add['NORMAL'],axis=1,keepdims=True)+1e-9; add['COLOR_0']=np.round(add['COLOR_0']).astype(np.uint8)
            WW=np.zeros((len(i),17)); [np.add.at(WW,(np.arange(len(i)),D['JOINTS_0'][i][:,k]),D['W'][i][:,k]*(1-x[:,0])) for k in range(4)]; [np.add.at(WW,(np.arange(len(i)),D['JOINTS_0'][j][:,k]),D['W'][j][:,k]*x[:,0]) for k in range(4)]; oo=np.argsort(-WW,1)[:,:4]; w4=np.take_along_axis(WW,oo,1); w4/=w4.sum(1,keepdims=True); add['JOINTS_0']=oo.astype(np.uint8); add['W']=w4; add['WEIGHTS_0']=np.round(w4*255).astype(np.uint8)
            D={k:np.concatenate([D[k],add[k].astype(D[k].dtype)]) for k in D}; d=np.concatenate([d,np.zeros(len(i))]); gc=np.concatenate([gc,mix(gc[:,None])[:,0]]); co=np.concatenate([co,mix(co)])
        P=D['POSITION']; w=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); nw=w.max()+1; F=w[I2]; R2=R[src_]; side=np.where(d[I2].mean(1)>0,0,2); a2=int((src_<a).sum()); uv=D['TEXCOORD_0']; nn=len(P); vals=np.zeros((nn,3)); newid={}; addl=[]
        for c in (0,2):
            tr=np.nonzero(R2&(side==c))[0]; f=F[tr]; pu=PU[c][px(uv)]; know=np.zeros(nw); val=np.zeros((nw,3)); vi=np.unique(I2[tr]); q=vi[pu[vi]&(vi<nv)]; np.add.at(know,w[q],1); np.add.at(val,w[q],co[q]); val/=np.maximum(know,1)[:,None]; know=know>0
            if (c==0 or fine) and know.any(): lu=val.mean(1); m_=np.percentile(lu[know],65); rs_=np.zeros(nw,bool); rs_[F[~R2]]=True; val=np.where((know&~rs_&(lu<m_*.93))[:,None],np.percentile(val[know&(lu>=m_*.93)],50,0)*(.90+.10*np.clip(lu/m_,0,1))[:,None],val)      # no painted shadow from the fold of the knee
            # corners that touch the untouched rest of the same cloth keep its colour
            ee=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]); ee=np.unique(np.concatenate([ee,ee[:,::-1]]),axis=0); ee=ee[ee[:,0]!=ee[:,1]]; deg=np.maximum(np.bincount(ee[:,0],minlength=nw),1); av=lambda Y:np.stack([np.bincount(ee[:,0],Y[ee[:,1],k],minlength=nw) for k in range(3)],1)/deg[:,None]
            us=np.unique(f); val[us[~know[us]]]=val[us[know[us]]].mean(0) if know[us].any() else PT[c][3]
            rest=np.zeros(nw,bool); rest[F[~R2]]=True
            for it in range(260): y=av(val); fr=np.zeros(nw,bool); fr[us]=True; keep=know&rest; val=np.where((fr&~keep)[:,None],np.where(know[:,None],val*.9+y*.1 if it<60 else val,y),val)
            dd=np.zeros(nw); dd[w]=d; gg=np.zeros(nw); gg[w]=gc; k_=np.clip(np.abs(dd)/(.012 if c==0 else .004),0,1); k_=k_*k_*(3-2*k_); tone=1-(1-tones[0 if c==0 else 1])*(1-k_); tone=1-(1-tone)*np.where(rest,.5,1); val=val*tone[:,None]
            x0,y0,S,pc=PT[c]; L=S-8; mm=1.35e-3; q=P[vi]; nuv=np.stack([x0+4+TL.tri((q[:,0]+1)/mm,L),y0+4+TL.tri((q[:,2]-q[:,1]+2)/mm,L)],1)/H; r_=val[w[vi]]/pc; print('   ','skin' if c==0 else 'cloth','triangles',len(tr),'corners',len(vi),'known',int(know[us].sum()),'of',len(us),'brighter than the patch %.2f'%(r_>1.02).mean())
            ad={k:D[k][vi].copy() for k in D}; ad['TEXCOORD_0']=nuv.astype(uv.dtype); ad['COLOR_0'][:,:3]=np.round(np.clip(r_,0,1)*255); base=len(D['POSITION']); D={k:np.concatenate([D[k],ad[k]]) for k in D}; mp=np.full(nn,-1); mp[vi]=np.arange(len(vi))+base; I2=I2.copy(); I2[tr]=mp[I2[tr]]; d=np.concatenate([d,d[vi]]); gc=np.concatenate([gc,gc[vi]]); w=np.concatenate([w,w[vi]])
        I=I2; a=a2
    c_=rebin(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin',I,D); open(f'{dst}/ab_{n}.txt','w').write(f'{a} {b}'); print(n,'triangles',n0,'->',len(I),'corners',c_,'a',a)
if __name__=='__main__':
    src,dst=sys.argv[1:3]; os.makedirs(dst,exist_ok=True)
    for n in ('ricardo','tomas','matilde','agostinho'):
        if n=='tomas': cut(n,src,dst)
        else: [shutil.copy(f'{src}/{f}_{n}.{x}',f'{dst}/{f}_{n}.{x}') for f,x in (('r','bin'),('ab','txt'))]
