# palms.py MODELS_ORIGINAL_DIR RIGGED_DIR OUT_DIR [names] : after fills.py (and blend.py), before unwrap.py.
# In the models the hands lie on the thighs, so they had no palms: rig.py closed them with a flat sheet that still had torn scraps of the lap round its edge. When a rider cheers, everybody sees that.
# Here the sheet and the scraps are taken off, the edge of the hand is drawn smooth, and a rounded palm with finger pads is grown into the opening. In the seated position nothing changes.
import sys,os,struct,json,shutil,numpy as np
ORIG,SRC,OUT=sys.argv[1:4]; NAMES=sys.argv[4:] or ['sofia','ricardo','matilde','agostinho','tomas','amelia']; os.makedirs(OUT,exist_ok=True)
sys.argv=['rig.py',ORIG,SRC]; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import rig
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
BONE=dict(L=(5,6,7),R=(8,9,10)); FROM={'amelia':1.02}      # how far down the forearm the old sheet stays (Amelia: to the end of her sleeve)
AGAIN=dict(ricardo=9,agostinho=9,matilde=9,tomas=.265)      # these are searched for scraps twice more, against the new palm (Tomas not at his two thin outer fingers, which would be taken for scraps)
unit=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-15)
def thick(X,c,d,far=.2):      # how far it is from c along d to the first triangle
    e1=X[:,1]-X[:,0]; e2=X[:,2]-X[:,0]; out=np.full(len(c),far)
    for k in range(0,len(c),256):
        o=c[k:k+256,None]; q=d[k:k+256,None]; p=np.cross(q,e2[None]); det=(e1[None]*p).sum(2); ok=np.abs(det)>1e-14; inv=np.where(ok,1/np.where(ok,det,1),0); s=o-X[None,:,0]; u=(s*p).sum(2)*inv; r=np.cross(s,e1[None]); v=(q*r).sum(2)*inv; t=(e2[None]*r).sum(2)*inv
        out[k:k+256]=np.where(ok&(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6)&(t>2e-5),t,far).min(1)
    return out
def comps(W):      # pieces that hang together by whole edges
    e=np.sort(np.concatenate([W[:,[0,1]],W[:,[1,2]],W[:,[2,0]]]),1); f=np.tile(np.arange(len(W)),3); o=np.lexsort((e[:,1],e[:,0])); e,f=e[o],f[o]; m=(e[1:]==e[:-1]).all(1); return connected_components(coo_matrix((np.ones(m.sum()),(f[1:][m],f[:-1][m])),shape=(len(W),)*2),False)[1]
def loops_of(De,X):      # walks round the opening; stretches that do not meet exactly are joined end to end
    out_,loops,part={},[],[]
    for u,v in De.tolist(): out_.setdefault(v,[]).append(u)
    into={u for u in De[:,0].tolist()}; order=[v for v in out_ if v not in into]+list(out_)
    for st in order:
        while out_.get(st):
            path=[st]; cur=st
            while out_.get(cur):
                nx=out_[cur].pop()
                if nx in path: i=path.index(nx); loops.append(path[i:]); path=path[:i+1]; cur=nx; continue
                path.append(nx); cur=nx
            if len(path)>1: part.append(path)
    while part:
        p=part.pop(0)
        while part:
            d=[np.linalg.norm(X[p[-1]]-X[q[0]]) for q in part]; i=int(np.argmin(d))
            if d[i]>=min(.03,np.linalg.norm(X[p[-1]]-X[p[0]])): break
            q=part.pop(i); p=p+(q[1:] if q[0]==p[-1] else q)
        if len(p)>3 and np.linalg.norm(X[p[-1]]-X[p[0]])<.05: loops.append(p if p[0]!=p[-1] else p[:-1])
        elif len(p)>3: print('      left open:',len(p),'points, gap',round(float(np.linalg.norm(X[p[-1]]-X[p[0]])),3))
    return loops
def hand(n,s,P,W,I,JO,WE,JP,fill,X,Nw):
    """returns which triangles go, and the edges round the opening they leave"""
    u_,f_,h_=BONE[s]; V=P[I]; ce=V.mean(1); ax=JP[h_]-JP[f_]; t=((ce-JP[f_])@ax)/(ax@ax); w=np.where(np.isin(JO,(f_,h_)),WE,0).sum(1); arm=np.nonzero(w[I].mean(1)>.5)[0]; Va=V[arm]; nr=unit(np.cross(Va[:,1]-Va[:,0],Va[:,2]-Va[:,0])); mid=Va.mean(1)
    fl=fill[arm]; low=t[arm]>FROM.get(n,.45); keep=~(low&fl); Wa=W[I[arm]]; S=Va[fl]; r1,r2=np.meshgrid(np.linspace(.05,.9,6),np.linspace(.05,.9,6)); g=r1+r2<=.96; b1,b2=r1[g],r2[g]
    for turn in range(3 if n in AGAIN else 1):      # first against the old sheet, then against the new palm
        # scraps of the lap: they lie right on the sheet and look the other way, with nothing between
        sn=np.repeat(unit(np.cross(S[:,1]-S[:,0],S[:,2]-S[:,0])),len(b1),0); pt=(S[:,0,None]*(1-b1-b2)[None,:,None]+S[:,1,None]*b1[None,:,None]+S[:,2,None]*b2[None,:,None]).reshape(-1,3); k=np.nonzero(keep&low)[0]; d,i=cKDTree(pt).query(mid[k]); off=np.abs(((mid[k]-pt[i])*sn[i]).sum(1)); near=np.nonzero(d<.02)[0]
        th=np.full(len(k),9.); th[near]=thick(S,mid[k[near]]-nr[k[near]]*1e-5,-nr[k[near]]); keep[k[((turn==0)|(np.abs(mid[k,0])<AGAIN.get(n,0)))&((th<.0045)|((d<.012)&(off<.005)&((nr[k]*sn[i]).sum(1)<-.45)))]]=False
        for _ in range(12):      # what hangs on by one side only goes as well, and loose crumbs
            k=np.nonzero(keep)[0]; c=comps(Wa[k]); big=np.bincount(c).argmax(); keep[k[c!=big]]&=~low[k[c!=big]]; k=np.nonzero(keep)[0]; T=Wa[k]; ed=np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); K=len(X)+1; k1=ed[:,0]*K+ed[:,1]; k2=ed[:,1]*K+ed[:,0]
            go_=Wa[~keep&low]; ge=np.concatenate([go_[:,[0,1]],go_[:,[1,2]],go_[:,[2,0]]]); op=~np.isin(k1,k2); q=np.linspace(0,1,13)[None,:,None]; dg=cKDTree((X[ge[:,0]][:,None]*(1-q)+X[ge[:,1]][:,None]*q).reshape(-1,3)).query(X[ed[op]].mean(1))[0]; op[np.nonzero(op)[0][dg>.002]]=False; cnt=op.reshape(3,-1).sum(0); spur=(cnt>=2)      # an edge may meet two half edges
            if not spur.any(): break
            keep[k[spur]]=False
        lp=[l for l in loops_of(ed[op],X) if len(l)>2]; lp.sort(key=len,reverse=True)
        S=[]
        for l in lp:
            Xr,T1=close(X[l],Nw[l],.012)[:2]; S.append(Xr[T1])
        S=np.concatenate(S)
    return arm[~keep&low],lp
def close(Xl,Nl,h):      # a skin over an opening
    m=len(Xl); T0=rig.ears(list(range(m)),Xl); T1,Xr,Nr=rig.refine(T0,Xl.copy(),Nl.copy(),[tuple(sorted((i,(i+1)%m))) for i in range(m)],h,0) if m>8 else (T0,Xl,Nl)
    fx=np.zeros(len(Xr),bool); fx[:m]=True; return rig.relax(T1,Xr,Nr,fx,.22),np.array(T1),fx
def smooth_loop(X,l,it):      # the edge without its teeth; it does not shrink
    p=X[l].copy()
    for k in range(it):
        for m in (.5,-.52): p=p+m*((np.roll(p,1,0)+np.roll(p,-1,0))/2-p)
    return p
if __name__=='__main__':
    for n in NAMES:
        b=open(f'{SRC}/r_{n}.glb','rb').read(); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+L]); B=b[28+L:]
        def rd(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; return np.frombuffer(B,CT[a['componentType']],a['count']*NC[a['type']],v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']]).copy()
        pr=J['meshes'][0]['primitives'][0]; A=pr['attributes']; I=rd(pr['indices']).reshape(-1,3).astype(int); D={k:rd(A[k]) for k in A}; P=D['POSITION'].astype('f8'); JO,WE=D['JOINTS_0'].astype(int),D['WEIGHTS_0'].astype('f8'); JP=np.linalg.inv(rd(J['skins'][0]['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1))[:,:3,3]
        P0,_,_,I0,_,_,_=rig.load(n); h=lambda V:np.sort(np.round(V*1e4).astype(np.int64)@np.array([1,1000003,1000003**2]),1)@np.array([1,7919,7919**2]); fill=~np.isin(h(P[I]),h(P0[I0]))
        limb=(np.where(np.isin(JO,(5,6,7,8,9,10)),WE,0).sum(1)>.5).astype(float); _,f1,W=np.unique(np.column_stack([np.round(P,4),limb]),axis=0,return_index=True,return_inverse=True); W=W.reshape(-1); X=P[f1].copy(); nb=len(J['skins'][0]['joints']); Wt=np.zeros((len(X),nb)); np.put_along_axis(Wt,JO[f1],WE[f1],1); Nw=np.zeros_like(X); np.add.at(Nw,W,D['NORMAL']); Nw=unit(Nw)
        drop=np.zeros(len(I),bool); T=D['TEXCOORD_0']%1; flat=(np.ptp(T[I],axis=1).max(1)*1024<.02); hole=[]
        for s in 'LR':
            gone,lp=hand(n,s,P,W,I,JO,WE,JP,fill,X,Nw); drop[gone]=True; hb=BONE[s][2]; skin=np.nonzero(flat&(Wt[W[I]][:,:,hb].mean(1)>.6)&fill)[0]; q=I[skin].reshape(-1); uv=np.median(T[q],0); uv=T[q[np.linalg.norm(T[q]-uv,axis=1).argmin()]]; c=np.median(D['COLOR_0'][q],0).astype('u1')
            print(n,s,'taken off',len(gone),'edges round the opening',[len(l) for l in lp])
            for l in lp:
                if len(l)>8: X[l]=smooth_loop(X,l,10)
                hole.append((l,uv,c))
        newV=[]
        for l,uv,c in hole:
            Xr,T1,fx=close(X[l],Nw[l],.015)
            e=np.concatenate([T1[:,[0,1]],T1[:,[1,2]],T1[:,[2,0]]]); i,j=np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]]; d=np.bincount(i,minlength=len(Xr)).clip(1)[:,None]; w=np.zeros((len(Xr),nb)); w[:len(l)]=Wt[l]; w[len(l):]=Wt[l].mean(0); M=coo_matrix((np.ones(len(i)),(i,j)),shape=(len(Xr),)*2).tocsr()
            for _ in range(300): w[~fx]=(M@w/d)[~fx]
            newV.append((l,Xr,T1,w,uv,c))
        # slits that were in the model already, or are left between two new pieces: closed as well
        k=len(X); G=[W[I[~drop]]]
        for l,Xr,T1,w,uv,c in newV: G.append(np.r_[l,k+np.arange(len(Xr)-len(l))][T1]); k+=len(Xr)-len(l)
        G=np.concatenate(G); e=np.concatenate([G[:,[0,1]],G[:,[1,2]],G[:,[2,0]]]); arm_=np.r_[Wt[:,5:11].sum(1)>.5,np.zeros(k-len(X),bool)]; e=e[arm_[e].all(1)|(e>=len(X)).any(1)]; op=~np.isin(e[:,0]*k+e[:,1],e[:,1]*k+e[:,0])&(e<len(X)).all(1)&(e[:,0]!=e[:,1]); more=0
        for l in loops_of(e[op],X):
            if not 3<=len(l)<=40 or np.linalg.norm(np.ptp(X[l],0))>.08: continue
            h_=Wt[l].sum(0).argmax(); uv,c=hole[0 if h_ in BONE['L'] else -1][1:]; Xr,T1,fx=close(X[l],Nw[l],.015 if len(l)>8 else 9)
            w=np.concatenate([Wt[l],np.tile(Wt[l].mean(0),(len(Xr)-len(l),1))]); newV.append((l,Xr,T1,w,uv,c)); more+=1
        print('   ',n,'slits closed:',more)
        # points moved by the smoothing carry their drawn copies with them
        P=np.where(np.linalg.norm(X[W]-P,axis=1)[:,None]>2e-4,X[W],P); I2=I[~drop]
        # the heel of the palm runs into the wrist without a step: both sides of the edge are evened out together, the fingers keep their shape
        M0=len(X); G=[W[I2]]; Y=[X]; k=M0; heel=np.zeros(M0,bool)
        for l,Xr,T1,w,uv,c in newV: g_=np.r_[l,k+np.arange(len(Xr)-len(l))]; G.append(g_[T1]); Y.append(Xr[len(l):]); k+=len(Xr)-len(l); heel[l]=True
        Y=np.concatenate(Y); G=np.concatenate(G); e=np.concatenate([G[:,[0,1]],G[:,[1,2]],G[:,[2,0]]]); i,j=np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]]; M=coo_matrix((np.ones(len(i)),(i,j)),shape=(k,k)).tocsr(); M.data[:]=1; deg=np.asarray(M.sum(1)).clip(1); near=np.r_[heel,np.zeros(k-M0,bool)].astype('f8')
        for q_ in range(1,5): near=np.where((near==0)&(M@(near>0).astype('f8')>0),.85**q_,near)
        t=np.max([(((Y-JP[f_])@(JP[h_]-JP[f_]))/((JP[h_]-JP[f_])@(JP[h_]-JP[f_])))*(np.sign(Y[:,0])==np.sign(JP[h_][0])) for _,f_,h_ in BONE.values()],0); lam=near*np.clip((1.45-t)/.3,0,1)*(t>.3); lam=lam[:,None]
        for _ in range(12): Y=Y+.55*lam*(M@Y/deg-Y); Y=Y-.5*lam*(M@Y/deg-Y)
        X=Y[:M0]; k=M0
        for q_,(l,Xr,T1,w,uv,c) in enumerate(newV): m_=len(Xr)-len(l); newV[q_]=(l,np.concatenate([Y[l],Y[k:k+m_]]),T1,w,uv,c); k+=m_
        P=np.where(np.linalg.norm(X[W]-P,axis=1)[:,None]>2e-4,X[W],P)
        # directions of the new surface, shared with the hand along the edge
        off=len(P); nn=np.zeros_like(X); V=P[I2]; cr=np.cross(V[:,1]-V[:,0],V[:,2]-V[:,0]); [np.add.at(nn,W[I2[:,q]],cr) for q in range(3)]
        GP,GN,GT,GC,GW,GI=[],[],[],[],[],[]; N=D['NORMAL'].astype('f8'); near_=near[:M0]; mix=((near_>.3)&(lam[:M0,0]>0))[W]; N[mix]=unit(N[mix]*.3+unit(nn[W[mix]])*.7)
        for l,Xr,T1,w,uv,c in newV:
            V=Xr[T1]; cr=np.cross(V[:,1]-V[:,0],V[:,2]-V[:,0]); m=np.zeros_like(Xr); [np.add.at(m,T1[:,q],cr) for q in range(3)]; m[:len(l)]+=nn[l]; m=unit(m)
            for q,wid in enumerate(l): N[W==wid]=m[q]
            GP.append(Xr); GN.append(m); GT.append(np.tile(uv,(len(Xr),1))); GC.append(np.tile(c,(len(Xr),1))); GW.append(w); GI.append(T1+off); off+=len(Xr)
        w=np.concatenate(GW); o=np.argsort(-w,1)[:,:4]; ww=np.take_along_axis(w,o,1); ww/=ww.sum(1,keepdims=True); q=np.round(ww*255); q[:,0]+=255-q.sum(1)
        out=dict(POSITION=np.concatenate([P]+GP).astype('<f4'),NORMAL=np.concatenate([N]+GN).astype('<f4'),TEXCOORD_0=np.concatenate([D['TEXCOORD_0']]+GT).astype('<f4'),JOINTS_0=np.concatenate([D['JOINTS_0'],o]).astype('u1'),WEIGHTS_0=np.concatenate([D['WEIGHTS_0'],q/255]).astype('<f4'),COLOR_0=np.concatenate([D['COLOR_0']]+GC).astype('u1')); I3=np.concatenate([I2]+GI)
        used=np.unique(I3); rm=np.full(off,-1); rm[used]=np.arange(len(used)); I3=rm[I3].astype('<u4'); out={k:v[used] for k,v in out.items()}
        # written again: the same file with these parts exchanged
        buf=bytearray(); views=[]; acc=[]; swap={A[k]:v for k,v in out.items()}; swap[pr['indices']]=I3.reshape(-1,1)
        def put(d):
            while len(buf)%4: buf.append(0)
            views.append({'buffer':0,'byteOffset':len(buf),'byteLength':len(d)}); buf.extend(d); return len(views)-1
        for i,a in enumerate(J['accessors']):
            a=dict(a); v=swap.get(i); v=rd(i) if v is None else v; a['bufferView']=put(np.ascontiguousarray(v).tobytes()); a.pop('byteOffset',None); a['count']=len(v)
            if i==A['POSITION']: a['min'],a['max']=v.min(0).tolist(),v.max(0).tolist()
            acc.append(a)
        for im in J['images']: v=J['bufferViews'][im['bufferView']]; o=v.get('byteOffset',0); im['bufferView']=put(B[o:o+v['byteLength']])
        while len(buf)%4: buf.append(0)
        J['accessors'],J['bufferViews'],J['buffers']=acc,views,[{'byteLength':len(buf)}]; js=json.dumps(J,separators=(',',':')).encode(); js+=b' '*(-len(js)%4)
        open(f'{OUT}/r_{n}.glb','wb').write(struct.pack('<4sII',b'glTF',2,28+len(js)+len(buf))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(buf),b'BIN\0')+bytes(buf)); shutil.copy(f'{SRC}/kind_{n}.json',OUT); print(n,'triangles',len(I),'now',len(I3),'points',len(used))
