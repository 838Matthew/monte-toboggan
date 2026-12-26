# unwrap.py RIGGED_DIR MAP_DIR OUT_DIR [names] : after fills.py, before hems.py.
# The surfaces that rig.py made (under the arms, between the legs, round the hands) had no picture of their own: each took its colour from one single spot, so a patterned shirt had plain patches there.
# Here they are cut into pieces that lie nearly flat, laid out upright and at the same scale as the rest, and packed into the empty parts of the rider's own picture. hems.py then paints them.
import sys,struct,json,io,os,shutil,numpy as np,cv2
from PIL import Image
from scipy import ndimage as nd
from scipy.signal import fftconvolve
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
SRC,MAP,OUT=sys.argv[1:4]; NAMES=sys.argv[4:] or ['sofia','ricardo','matilde','agostinho','tomas','amelia']; os.makedirs(OUT,exist_ok=True)
MS=1024; CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
cross2=lambda a,b:a[:,0]*b[:,1]-a[:,1]*b[:,0]
unit=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
def links(W):       # pairs of triangles that share an edge
    e=np.sort(np.concatenate([W[:,[0,1]],W[:,[1,2]],W[:,[2,0]]]),axis=1); f=np.tile(np.arange(len(W)),3); o=np.lexsort((e[:,1],e[:,0])); e,f=e[o],f[o]; m=(e[1:]==e[:-1]).all(1); return f[1:][m],f[:-1][m]
def cover(t):      # the cells of the picture that a piece needs
    lo=t.min((0,1)); q=t-lo+1; w,h=np.ceil(q.max((0,1))).astype(int)+2; n=np.zeros((h,w),np.uint8)
    for a in q: cv2.fillConvexPoly(n,np.round(a*16-8).astype(np.int32),1,cv2.LINE_8,4)
    return n,lo
def pieces(P,W,nr,area,lab):
    """grows pieces from the largest triangle left, as long as the surface keeps facing the same way"""
    a,b=links(W); nb=[[] for _ in W]
    for x,y in zip(a,b): nb[x].append(y); nb[y].append(x)
    G=coo_matrix((np.ones(2*len(a)),(np.r_[a,b],np.r_[b,a])),shape=(len(W),)*2).tocsr(); sm=nr*area[:,None]
    for _ in range(4): sm=unit(sm+G@sm)*area[:,None]
    sm=unit(sm); own=np.full(len(W),-1); k=0
    for s in np.argsort(-area):
        if own[s]>=0: continue
        own[s]=k; ax=sm[s]*area[s]; q=[s]
        while q:
            nx=[]
            for t in q:
                for u in nb[t]:
                    if own[u]<0 and lab[u]==lab[s]:
                        d=unit(ax); 
                        if sm[u]@d>.62 and nr[u]@d>.25: own[u]=k; ax=ax+sm[u]*area[u]; nx.append(u)
            q=nx
        k+=1
    # crumbs join the neighbour they share most edges with, where they still face its way
    for _ in range(6):
        n=np.bincount(own,area,k); cnt=np.bincount(own,minlength=k); ax=unit(np.stack([np.bincount(own,sm[:,i]*area,k) for i in range(3)],1)); small=(cnt<30)
        for t in np.nonzero(small[own])[0]:
            c=[own[u] for u in nb[t] if own[u]!=own[t] and lab[u]==lab[t] and nr[t]@ax[own[u]]>.2 and cnt[own[u]]>=cnt[own[t]]]
            if c: v,m=np.unique(c,return_counts=True); own[t]=v[m.argmax()]
    return np.unique(own,return_inverse=True)[1]
for n in NAMES:
    b=bytearray(open(f'{SRC}/r_{n}.glb','rb').read()); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(bytes(b[20:20+L])); B=bytearray(b[28+L:28+L+struct.unpack('<I',b[20+L:24+L])[0]])
    def rd(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; return np.frombuffer(B,CT[a['componentType']],a['count']*NC[a['type']],v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']]).copy()
    pr=J['meshes'][0]['primitives'][0]; A=pr['attributes']; I=rd(pr['indices']).reshape(-1,3).astype(int); D={k:rd(A[k]) for k in A}; P=D['POSITION'].astype('f8'); D['TEXCOORD_0']=T=D['TEXCOORD_0']%1
    m=np.round(np.asarray(Image.open(f'{MAP}/rm_{n}.webp').convert('L'))/60.-.01).astype(np.uint8)
    uv=T[I]*MS; flat=(uv.max(1)-uv.min(1)).max(1)<.02
    X=P[I]; cr=np.cross(X[:,1]-X[:,0],X[:,2]-X[:,0]); a3=np.linalg.norm(cr,axis=1)/2; a2=np.abs(cross2(uv[:,1]-uv[:,0],uv[:,2]-uv[:,0]))/2; real=~flat&(a3>1e-9); dens=np.sqrt(np.median(a2[real]/a3[real]))
    # threads: a few triangles hang between two far parts of the picture and show a smear of everything in between; they count as made too, and belong to what lies round them
    el=lambda V:np.stack([np.linalg.norm(V[:,a]-V[:,b],axis=1) for a,b in ((0,1),(1,2),(2,0))],1).max(1); thread=~flat&(el(uv)>np.maximum(6,3.5*dens*el(X)))
    q=uv.mean(1).astype(int).clip(0,MS-1); la=m[q[:,1],q[:,0]]; ce=X.mean(1); good=np.nonzero(~thread)[0]; _,i=cKDTree(ce[good]).query(ce[thread],k=9); la[thread]=[np.bincount(v,minlength=5).argmax() for v in la[good][i]]; flat|=thread; real&=~thread; fl=np.nonzero(flat)[0]; lab=la[fl]
    # sleeves that sleeves.py made are laid out whole, as a tailor would, so that a pattern runs down them unbroken
    slv=None
    if os.path.exists(f'{SRC}/sleeve_{n}.npz'): z_=np.load(f'{SRC}/sleeve_{n}.npz'); dd,ii=cKDTree(z_['pos']).query(P); on=(dd<2e-5)[I].all(1)&flat; NT=int(np.ptp(z_['lay'][:,0]))+1; j=z_['lay'][ii][I[on]]; a=j[...,0]; a=np.where((np.ptp(a,axis=1)>NT/2)[:,None]&(a<0),a+NT,a); pq=np.stack([a*j[...,1],j[...,2]],-1); slv=(np.nonzero(on)[0],pq,j[:,0,3]); keep=~on[fl]; fl0=fl; fl=fl[keep]; lab=lab[keep]
    _,w=np.unique(np.round(P,4),axis=0,return_inverse=True); W=w.reshape(-1)[I]; own=pieces(P,W[fl],unit(cr[fl]),a3[fl],lab); K=own.max()+1
    v=J['bufferViews'][J['images'][0]['bufferView']]; o=v.get('byteOffset',0); tx=np.asarray(Image.open(io.BytesIO(bytes(B[o:o+v['byteLength']]))).convert('RGB').resize((MS,MS),Image.BOX)).astype('f4'); ti=(T*MS).astype(int).clip(0,MS-1); shade=(tx[ti[:,1],ti[:,0]]*D['COLOR_0'][:,:3]/255.).mean(1)      # how light every corner was
    # the empty parts of the picture
    used=np.zeros((MS,MS),np.uint8)
    for t in np.round(uv[real]*16-8).astype(np.int32): cv2.fillConvexPoly(used,t,1,cv2.LINE_8,4)
    used=cv2.dilate(used,np.ones((3,3),np.uint8)); S=[]
    for k in range(K):
        t=np.nonzero(own==k)[0]; nm=unit((unit(cr[fl[t]])*a3[fl[t],None]).sum(0)); up=np.array([0,1.,0]); up=up-nm*(up@nm)
        if np.linalg.norm(up)<.25: up=np.array([0,0,-1.])*np.sign(nm[1]); up=up-nm*(up@nm)
        up=unit(up); rt=np.cross(up,nm); p=X[fl[t]]; S.append((t,np.stack([p@rt,-(p@up)],-1)))
    if slv is not None:      # added after the others: their triangles follow in the list
        ns=len(fl); fl=np.r_[fl,slv[0]]; lab=np.r_[lab,la[slv[0]]]; p=slv[1].copy()
        for w_ in np.unique(slv[2]):      # both sleeves share one piece of cloth, one of them turned over
            t=slv[2]==w_
            if cross2(p[t][:,1]-p[t][:,0],p[t][:,2]-p[t][:,0]).sum()>0: p[t]*=np.array([-1.,1.])
        S.append((ns+np.arange(len(p)),np.stack([p[...,1],-p[...,0]],-1))); K+=1      # on its side, as the front of her cardigan lies in the picture: stripes run down both
    # largest first; a piece that fits nowhere is cut in two across its longer side
    size=lambda s:-np.ptp(s[1],axis=(0,1)).prod()
    for sc in (1.,.9,.8,.7,.6,.5):
        occ=used.astype('f4').copy(); put=[]; todo=sorted(S,key=size); bad=False
        while todo:
            t,p=todo.pop(0); c,lo=cover(p*dens*sc); c=cv2.dilate(cv2.copyMakeBorder(c,1,1,1,1,cv2.BORDER_CONSTANT),np.ones((3,3),np.uint8)); h,wd=c.shape; y=[]
            if h<MS-4 and wd<MS-4: hit=fftconvolve(occ,c[::-1,::-1].astype('f4'),'valid') if h*wd>400 else cv2.filter2D(occ,-1,c.astype('f4'),anchor=(0,0),borderType=cv2.BORDER_CONSTANT)[:MS-h+1,:MS-wd+1]; y,x=np.nonzero(hit<.5)
            if len(y): i=np.argmin(y*1.+x*.35); y,x=y[i],x[i]; occ[y:y+h,x:x+wd]=np.maximum(occ[y:y+h,x:x+wd],c); put.append((t,p,np.array([x,y])+2-lo)); continue
            if len(t)<12: bad=True; break
            g=p.mean(1); ax=np.ptp(g,axis=0).argmax(); left=g[:,ax]<np.median(g[:,ax]); todo+=[(t[left],p[left]),(t[~left],p[~left])]; todo.sort(key=size)
        if not bad: break
    else: raise SystemExit(f'{n}: no room')
    if slv is not None: print('   sleeves in pieces of',sorted((len(t) for t,_,_ in put if t[0]>=ns),reverse=True),'triangles')
    # every piece gets its own corners
    I2=I.copy(); src=[]; nT=[]; base=len(P); m2=m.copy(); lap=al_=0
    for t,p,at in put:
        q=p*dens*sc+at; ids=I[fl[t]]; key,inv=np.unique(ids,return_inverse=True); z=np.zeros((len(key),2)); z[inv.reshape(-1)]=q.reshape(-1,2); src.append(key); nT.append(z/MS); I2[fl[t]]=inv.reshape(-1,3)+base; base+=len(key)
        for a in q: cv2.fillConvexPoly(m2,np.round(a*16-8).astype(np.int32),int(lab[t[0]]),cv2.LINE_8,4)
        one=np.zeros((MS,MS),np.uint8); [cv2.fillConvexPoly(one,np.round(a*16-8).astype(np.int32),1,cv2.LINE_8,4) for a in q]; lap+=max(0,(np.abs(cross2(q[:,1]-q[:,0],q[:,2]-q[:,0]))/2).sum()-one.sum()); al_+=one.sum()
    src=np.concatenate(src); use=np.unique(I2); re_=np.full(base,-1); re_[use]=np.arange(len(use)); al=np.concatenate([np.arange(len(P)),src])[use]; I2=re_[I2]; D={k:v[al] for k,v in D.items()}; D['TEXCOORD_0']=np.concatenate([T,np.concatenate(nT).astype('f4')])[use]
    def putv(i,arr,tgt,ct):
        while len(B)%4: B.extend(b'\0')
        J['bufferViews'].append({'buffer':0,'byteOffset':len(B),'byteLength':arr.nbytes,'target':tgt}); B.extend(arr.tobytes()); a=J['accessors'][i]; a['bufferView']=len(J['bufferViews'])-1; a['byteOffset']=0; a['count']=len(arr) if tgt==34962 else arr.size; a['componentType']=ct
        if 'min' in a: a['min'],a['max']=arr.min(0).reshape(-1).tolist(),arr.max(0).reshape(-1).tolist()
    for k,v in D.items(): putv(A[k],v,34962,J['accessors'][A[k]]['componentType'])
    putv(pr['indices'],I2.astype('<u4').reshape(-1,1),34963,5125)
    while len(B)%4: B+=b'\0'
    J['buffers'][0]['byteLength']=len(B); js=json.dumps(J,separators=(',',':')).encode(); js+=b' '*(-len(js)%4); open(f'{OUT}/r_{n}.glb','wb').write(struct.pack('<4sII',b'glTF',2,28+len(js)+len(B))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(B),b'BIN\0')+bytes(B))
    Image.fromarray((m2*60).astype(np.uint8)).save(f'{OUT}/rm_{n}.webp',lossless=True); np.savez_compressed(f'{OUT}/made_{n}.npz',made=flat,shade=shade[al])
    if os.path.exists(f'{SRC}/sleeve_{n}.npz'): shutil.copy(f'{SRC}/sleeve_{n}.npz',OUT)
    got=(occ>0).mean(); print(f'{n}: {len(fl)} triangles ({int(thread.sum())} threads) in {K} pieces, cut into {len(put)}, scale {sc:.2f}, picture now {got*100:.0f}% full, corners {len(P)} -> {len(al)}, laid over itself {100*lap/al_:.1f}%')
