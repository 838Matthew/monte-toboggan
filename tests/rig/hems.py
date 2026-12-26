# hems.py UNWRAPPED_DIR OUT_DIR [names] : last step for the riders, after rig.py, regions.py, fills.py and unwrap.py.
# The pictures on the riders have ragged edges where cloth meets skin. Here every sleeve end, trouser leg, armhole, neckline and waist becomes one smooth line on the body itself:
# a gently curved surface is fitted between what is cloth and what is skin, whatever lies on the wrong side is painted over with its neighbours' colour, and the edge gets a fold and a soft shadow.
# The surfaces that unwrap.py gave a place in the picture are then painted: the colours of the clean cloth or skin around them run on smoothly, a little darker deep under an arm, with the same fine grain.
import sys,struct,json,io,base64,os,numpy as np,cv2
from PIL import Image
from scipy import ndimage as nd, sparse
from scipy.sparse.linalg import splu
from scipy.spatial import cKDTree
SRC,OUT=sys.argv[1:3]; NAMES=sys.argv[3:] or ['sofia','ricardo','matilde','agostinho','tomas','amelia']
MS=1024; CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
PEL,SPI,CHE,HEA,HAI,UAL,FAL,HAL,UAR,FAR,HAR,THL,SHL,FOL,THR,SHR,FOR=range(17)
IN=lambda F,*k:np.isin(F,k)
def raster(P,T,I,F0,N):
    tid=np.full((N,N),-1,np.int32); px=np.round(T[I]*N*16-8).astype(np.int32)
    e1,e2=(px[:,1]-px[:,0])/16.,(px[:,2]-px[:,0])/16.
    for k in np.argsort(np.abs(e1[:,0]*e2[:,1]-e1[:,1]*e2[:,0])):       # slivers first, so that they never cover a real piece
        t=px[k]
        if 4<(t.max(0)-t.min(0)).max()<=N*8: cv2.fillConvexPoly(tid,t,int(k),cv2.LINE_8,4)
    ok=tid>=0; ys,xs=np.nonzero(ok); t=tid[ok]; uv=T[I[t]]*N-.5; a,v0,v1=uv[:,0],uv[:,1]-uv[:,0],uv[:,2]-uv[:,0]; v2=np.stack([xs,ys],1)-a; X=lambda p,q:p[:,0]*q[:,1]-q[:,0]*p[:,1]; d=X(v0,v1); d=np.where(np.abs(d)<1e-6,1e-6,d)
    s,g=(X(v2,v1)/d).clip(0,1)[:,None],(X(v0,v2)/d).clip(0,1)[:,None]; C=P[I[t]]; Q=C[:,0]*(1-s-g)+C[:,1]*s+C[:,2]*g; M=np.cross(C[:,1]-C[:,0],C[:,2]-C[:,0])
    return ok,ys,xs,Q,M/(np.linalg.norm(M,axis=1,keepdims=True)+1e-9),F0[I[t]][np.arange(len(t)),np.linalg.norm(C-Q[:,None],axis=2).argmin(1)],t,np.hstack([1-s-g,s,g])
quad=lambda q:np.column_stack([np.ones(len(q)),q,q**2,q[:,0]*q[:,1],q[:,1]*q[:,2],q[:,0]*q[:,2]])
def fit(q,y,ridge,it=25):   # logistic, both sides count the same
    A=quad(q); w=np.zeros(10); sw=np.where(y,.5/max(1,y.sum()),.5/max(1,(~y).sum()))*len(y); R=np.diag([0,1e-4,1e-4,1e-4]+[ridge]*6)*len(y)
    for _ in range(it): p=1/(1+np.exp(-(A@w).clip(-30,30))); g=A.T@(sw*(p-y))+R@w; H=(A*(sw*p*(1-p)+1e-6)[:,None]).T@A+R; w-=np.linalg.solve(H,g)
    return w
def surface(Q,y,ridge,rng,reach=.13):
    """a curved surface between y and not y; returns a function: distance from it, positive on the side of y (far from the flat cut that comes nearest to it: 9)"""
    c=Q.mean(0); s=.1; k=rng.permutation(len(Q))[:60000]; q=(Q[k]-c)/s; w=fit(q,y[k],50.); w0=w[:4]/np.linalg.norm(w[1:4])
    for _ in range(2): d=quad(q)@w/np.linalg.norm(w[1:4])*s; m=np.abs(d)<reach; w=fit(q[m],y[k][m],ridge)
    def f(P):
        p=(P-c)/s; g=np.column_stack([w[1]+2*w[4]*p[:,0]+w[7]*p[:,1]+w[9]*p[:,2],w[2]+2*w[5]*p[:,1]+w[7]*p[:,0]+w[8]*p[:,2],w[3]+2*w[6]*p[:,2]+w[8]*p[:,1]+w[9]*p[:,0]]); d=quad(p)@w/(np.linalg.norm(g,axis=1)+1e-6)*s; e=(w0[0]+p@w0[1:4])*s; return np.where(np.abs(e)<reach*.75,d,np.sign(e)*9)
    return f
def limb(Q,N,F,r,JP,a,b,c,bones,tr):
    """the end of a sleeve or trouser leg: how far down the limb the cloth reaches, looked up all the way round it, then one smooth ring through that (spots that do not fit are left out).
    Returns the distance from the ring (positive on the cloth) and two tests: what may become cloth (skin of the limb itself, facing outwards: not a palm lying on it) and what may become skin"""
    A,u=JP[a],JP[b]-JP[a]; ln=np.linalg.norm(u); u=u/ln; e1=np.cross(u,[0,0,1.] if abs(u[2])<.8 else [0,1.,0]); e1/=np.linalg.norm(e1); e2=np.cross(u,e1)
    def polar(P): t=(P-A)@u; v=P-A-t[:,None]*u; d=np.linalg.norm(v,axis=1); return t/ln,d,v/(d[:,None]+1e-9),np.arctan2(v@e2,v@e1)
    t,d,v,h=polar(Q); m=IN(F,a,b)&((N*v).sum(1)>.3)&(d<.25); T=np.linspace(-.2,1.6,19); Rt=np.array([np.percentile(d[m&(np.abs(t-q)<.08)],92) if (m&(np.abs(t-q)<.08)).sum()>50 else np.nan for q in T]); Rt=np.interp(T,T[~np.isnan(Rt)],Rt[~np.isnan(Rt)])
    def cloth(P,M,hand=0): t,d,v,_=polar(P); return (t>-.1)&(t<1.5)&(d<np.interp(t,T,Rt)+.012-.016*hand)&((M*v).sum(1)>-.05+.3*hand)       # a hand or wrist lying there is not the limb
    def skin(P,M): t,d,v,_=polar(P); return (t>.1)&(t<1.6)&(d<np.interp(t,T,Rt)+.03)
    q=IN(F,*bones)&cloth(Q,N)&((r==0)|(r==c))&(t>tr[0])&(t<tr[1]); X,Y,K=[],[],[]
    for s in np.arange(-np.pi,np.pi,np.pi/18):
        w=q&(np.abs((h-s+np.pi)%(2*np.pi)-np.pi)<np.pi/18); tt=t[w]; cl=r[w]==c
        if cl.sum()<12 or (~cl).sum()<12: continue
        o=np.argsort(tt); tt,cl=tt[o],cl[o]; cost=np.cumsum(~cl)+(cl.sum()-np.cumsum(cl)); i=cost.argmin(); X.append(s); Y.append(tt[i]); K.append(1-2*cost[i]/len(tt))
    X,Y,K=map(np.array,(X,Y,K)); D=lambda s:np.column_stack([np.ones(len(s)),np.cos(s),np.sin(s),np.cos(2*s),np.sin(2*s)]); W=K.clip(.02,1)**2; w=np.array([np.median(Y),0,0,0,0])
    for _ in range(40): res=Y-D(X)@w; V=W/(1+(res/.05)**2)**2; G=D(X); w=np.linalg.solve(G.T@(V[:,None]*G)+np.diag([1e-6,.02,.02,.3,.3]),G.T@(V*Y)+np.array([0]*5))
    def f(P): t,d,v,h=polar(P); return (D(h)@w-t)*ln
    return f,cloth,skin,f"ring at {w[0]:.2f} of the limb, {len(X)} of 36 places seen, off by {np.median(np.abs(Y-D(X)@w))*ln:.3f}"
def ashore(P,I,seedleg,seedarm,free):
    """walks over the skin from the clean leg and from the clean arm at once, never across a crease: tells for the patched triangles which of the two they belong to (1 leg, 2 arm, 0 not reached)"""
    from scipy.sparse import coo_matrix
    _,w=np.unique(np.round(P,4),axis=0,return_inverse=True); W=w.reshape(-1)[I]; nr=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); nr/=np.linalg.norm(nr,axis=1,keepdims=True)+1e-12
    e=np.sort(np.concatenate([W[:,[0,1]],W[:,[1,2]],W[:,[2,0]]]),axis=1); f=np.tile(np.arange(len(I)),3); o=np.lexsort((e[:,1],e[:,0])); e,f=e[o],f[o]; m=(e[1:]==e[:-1]).all(1); a,b=f[1:][m],f[:-1][m]; ok=(nr[a]*nr[b]).sum(1)>.55; a,b=a[ok],b[ok]
    who=np.zeros(len(I),np.int8); who[seedleg]=1; who[seedarm]=2; G=coo_matrix((np.ones(2*len(a)),(np.r_[a,b],np.r_[b,a])),shape=(len(I),)*2).tocsr()
    for _ in range(400):
        c1,c2=G@(who==1).astype('f4'),G@(who==2).astype('f4'); new=free&(who==0)&((c1+c2)>0)
        if not new.any(): break
        who[new]=np.where(c1[new]>=c2[new],1,2)
    return who
def specs(n,Q,N,F,r,JP,rng):
    x,y,z=Q.T; S=[]; sg=np.sign(JP[UAL][0]-JP[UAR][0])
    def ring(name,c,a,b,bones,tr,more=0): f,cl,sk,tell=limb(Q,N,F,r,JP,a,b,c,bones,tr); S.append((name+', '+tell,c,(lambda P:f(P)+more) if more else f,cl,sk,bones))
    def sheet(name,c,where,bones,ridge): z=np.nonzero(IN(F,*bones)&where(Q,N)&((r==c)|(r==0)))[0]; S.append((name,c,surface(Q[z],r[z]==c,ridge,rng),where,where,bones))
    if n in ('ricardo','tomas','agostinho','matilde'): ring('left sleeve',1,UAL,FAL,(UAL,FAL,HAL),(.2,1.3)); ring('right sleeve',1,UAR,FAR,(UAR,FAR,HAR),(.2,1.3))
    if n in ('ricardo','tomas'): ring('left leg',2,THL,SHL,(THL,SHL,HAL,FAL),(.3,1.15)); ring('right leg',2,THR,SHR,(THR,SHR,HAR,FAR),(.3,1.15))
    if n=='sofia':
        knee=lambda P,M,hand=0:(P[:,1]<.05)&(P[:,1]>-.45)&(P[:,2]>KZ-.12); KZ=(JP[SHL][2]+JP[SHR][2])/2; sheet('left knee',2,knee,(THL,SHL),.003); sheet('right knee',2,knee,(THR,SHR),.003)
    return S
for n in NAMES:
    rng=np.random.default_rng(3); b=bytearray(open(f'{SRC}/r_{n}.glb','rb').read()); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(bytes(b[20:20+L])); B=bytearray(b[28+L:28+L+struct.unpack('<I',b[20+L:24+L])[0]])
    def rd(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; return np.frombuffer(B,CT[a['componentType']],a['count']*NC[a['type']],v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']]).copy()
    pr=J['meshes'][0]['primitives'][0]; A=pr['attributes']; I=rd(pr['indices']).reshape(-1,3).astype(int); P,NO,T,C,JO,WE=[rd(A[k]) for k in ('POSITION','NORMAL','TEXCOORD_0','COLOR_0','JOINTS_0','WEIGHTS_0')]; T=T%1; F0=JO[np.arange(len(P)),WE.argmax(1)]; JP=np.linalg.inv(rd(J['skins'][0]['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1))[:,:3,3]
    v=J['bufferViews'][J['images'][0]['bufferView']]; o=v.get('byteOffset',0); im=Image.open(io.BytesIO(bytes(B[o:o+v['byteLength']]))).convert('RGB'); TS=im.size[0]; tx=np.asarray(im).astype('f4')
    old=np.round(np.asarray(Image.open(f'{SRC}/rm_{n}.webp').convert('L'))/60.-.01).astype(np.uint8)
    Z=np.load(f'{SRC}/made_{n}.npz'); flat,shade=Z['made'],Z['shade']; ok,ys,xs,Q,N,F,TI,BC=raster(P,T,I,F0,MS); made=flat[TI]; HEMS=[]; r0=old[ys,xs]; r=r0.copy(); hem=np.full(len(r),9.); side=np.zeros(len(r),np.uint8); legline=np.zeros(len(r),bool); lo=cv2.resize(tx,(MS,MS),interpolation=cv2.INTER_AREA)[ys,xs]
    for name,c,f,may,must,bones in specs(n,Q,N,F,r0,JP,rng):
        z=np.nonzero(IN(F,*bones)&((r0==c)|(r0==0)))[0]; d=f(Q[z]); HEMS.append((f,c,may,must,bones)); up=(d>0)&(d<.2)&(r0[z]==0)&may(Q[z],N[z])&~IN(F[z],HAL,HAR,FAL,FAR,SHL,SHR); dn=(d<=0)&(d>-.2)&(r0[z]==c)&must(Q[z],N[z]); r[z[up]]=c; r[z[dn]]=0; g=may(Q[z],N[z]); u=g&(np.abs(d)<np.abs(hem[z])); hem[z[u]]=d[u]; side[z[u]]=c; legline[z[u]]=THL in bones or THR in bones
        print(f'   {n} {name}: {int(up.sum())} spots now cloth, {int(dn.sum())} now skin')
    # what is left ragged (waist, shoes, hair) is rounded by a vote of the neighbours on the body
    t=cKDTree(Q); edge=np.zeros(len(r),bool); _,nb=t.query(Q,k=9,workers=-1); edge=(r[nb]!=r[:,None]).any(1); e=np.nonzero(edge&(np.abs(hem)>.02))[0]; near=np.unique(np.concatenate(t.query_ball_point(Q[e][::3],.014,workers=-1)).astype(int)) if len(e) else e; near=near[np.abs(hem[near])>.02]
    for _ in range(2):
        if not len(near): break
        _,m=t.query(Q[near],k=121,distance_upper_bound=.022,workers=-1); full=np.append(r,9); V=np.stack([(full[m]==k).sum(1) for k in range(5)],1); r[near]=V.argmax(1)
    if n=='amelia':      # an open cardigan over a skirt of nearly the same blue: its front edges and lower edge are drawn by hand, through points read off the picture
        z=np.nonzero(IN(F,PEL,SPI,THL,THR)&((r==1)|(r==2))&(Q[:,1]<.09)&(Q[:,2]>-.2))[0]; x_,y_,z_=np.abs(Q[z,0]),Q[z,1],Q[z,2]; low=(y_-np.interp(z_,[-.304,-.07,.09],[-.19,-.16,-.165])); front=(x_-np.interp(y_,[-.3,-.164,.008,.04,.09],[.40,.288,.155,.14,.128]))*.79
        d=np.where(z_<0,low,np.minimum(low,front)); d[z_>.12]=-9; r[z]=np.where(d>0,1,2); e=(z_>-.02)&(np.abs(d)<.06); hem[z[e]]=d[e]; side[z[e]]=1
    for f,c,may,must,bones in HEMS: z=np.nonzero((r==c)&IN(F,*bones))[0]; d=f(Q[z]); r[z[(d<=0)&(d>-.25)&must(Q[z],N[z])]]=0       # the vote must not bring cloth back below a hem
    if n=='sofia':       # she wears a dress without sleeves: above its hem there is no bare skin on the lap, and no cloth on the arms (the picture had a rim of each round the other)
        z=np.nonzero((r==0)&IN(F,PEL,SPI,THL,THR))[0]; z=z[np.all([f(Q[z])>0 for f,_,_,_,b_ in HEMS if THL in b_ or THR in b_],0)]; r[z]=2; print(f'   sofia: {len(z)} spots of skin on the lap now cloth')
        for a_,b_ in ((UAL,FAL),(UAR,FAR)): v=JP[b_]-JP[a_]; h_=((Q-JP[a_])@v)/(v@v); r[IN(F,a_)&(r!=0)&(h_>.3)]=0
        r[IN(F,FAL,FAR,HAL,HAR)]=0
        # under the arms: cloth on the body's side, skin on the arm's side, and one smooth line between them where the skeleton passes from one to the other (seen when she cheers)
        wa=(np.where(np.isin(JO,(UAL,FAL,HAL,UAR,FAR,HAR)),WE,0).sum(1)[I[TI]]*BC).sum(1); low=Q[:,1]<JP[UAL][1]-.06; z=np.nonzero(IN(F,CHE,SPI,PEL,UAL,UAR)&(np.abs(Q[:,0])>.08)&((r==0)|(r==1)))[0]; d=(.5-wa[z])*.05; to=np.where(d<=0,0,np.where(low[z],1,r[z])).astype(r.dtype); print(f'   sofia: {int((r[z]!=to).sum())} spots under the arms put right'); r[z]=to; e=(np.abs(d)<.024)&low[z]; hem[z[e]]=d[e]; side[z[e]]=1
    if n in ('matilde','agostinho','ricardo','tomas'):      # and no skin on the side of a shirt, no cloth on a forearm
        wa=(np.where(np.isin(JO,(UAL,FAL,HAL,UAR,FAR,HAR)),WE,0).sum(1)[I[TI]]*BC).sum(1); z=made&(r==0)&(IN(F,CHE,SPI,PEL)|(IN(F,UAL,UAR)&(wa<.75)))&(Q[:,1]<JP[UAL][1]-.04)
        for f,_,_,_,b_ in HEMS:
            if UAL in b_ or UAR in b_: q=np.nonzero(made&(r==0)&IN(F,*[k for k in b_ if k in (UAL,UAR)]))[0]; z[q[f(Q[q])>0]]=True
        r[z]=1; g=np.zeros(len(r),bool)
        for a_,b_ in ((FAL,HAL),(FAR,HAR)): v=JP[b_]-JP[a_]; h_=((Q-JP[a_])@v)/(v@v); g|=IN(F,a_,b_)&(h_>.35)&made&(r!=0)
        for f,_,_,_,b_ in HEMS:      # nor a fleck of the picture that was taken for cloth far below the sleeve
            if UAL in b_ or UAR in b_: q=np.nonzero((r==1)&IN(F,*[k for k in b_ if k in (FAL,HAL,FAR,HAR)]))[0]; g[q[f(Q[q])<-.02]]=True
        r[g]=0; print(f'   {n}: {int(z.sum())} spots of skin on the shirt now cloth, {int(g.sum())} spots of cloth on the forearms now skin')
    if n in ('ricardo','tomas'):
        r[IN(F,FAL,FAR,HAL,HAR)&made&(r==2)]=0
        for f,_,_,_,b_ in HEMS:      # nor skin on the shorts above their hem, where the hands used to lie
            if THL in b_ or THR in b_: z=np.nonzero((r==0)&IN(F,*[k for k in b_ if k in (THL,THR)]))[0]; z=z[f(Q[z])>.004]; r[z]=2; print(f'   {n}: {len(z)} spots of skin on the shorts now cloth')
    if n=='amelia':
        for a_,b_ in ((FAL,HAL),(FAR,HAR)): v=JP[b_]-JP[a_]; h_=((Q-JP[a_])@v)/(v@v); r[IN(F,b_)&(r!=0)&(h_>1.2)]=0
        r[IN(F,THL,THR)&(r==1)&(Q[:,2]>.12)]=2
    if n in ('agostinho','matilde','amelia'): 
        # long trousers or a skirt: no bare skin on the thighs, nor on the bits of knee that the skeleton gave to the fingers
        r[made&(r==0)&IN(F,THL,THR)]=2
        for th,ha in ((THL,HAL),(THR,HAR)):      # the top of the thigh carried on from the clean cloth round the hand; what lies on it is cloth, what lies higher is hand
            g=np.nonzero((r==2)&IN(F,th)&(N[:,1]>.1))[0][::3]; a=np.nonzero((r==0)&IN(F,ha))[0]; dd,m=cKDTree(Q[g][:,[0,2]]).query(Q[a][:,[0,2]],k=90,workers=-1); X=np.concatenate([np.ones((len(a),90,1)),(Q[g][m][:,:,[0,2]]-Q[a][:,None,[0,2]])*10],2); w=1/(dd+.004)**2; G=np.einsum('nk,nki,nkj->nij',w,X,X)+np.eye(3)*w.sum(1)[:,None,None]*np.array([1e-6,1e-3,1e-3]); c=np.linalg.solve(G,np.einsum('nk,nki,nk->ni',w,X,Q[g][m][:,:,1])[...,None])[...,0]; nl=np.column_stack([-c[:,1]*10,np.ones(len(a)),-c[:,2]*10]); nl/=np.linalg.norm(nl,axis=1,keepdims=True)
            on=(np.abs(Q[a,1]-c[:,0])*nl[:,1]<.011)&((nl*N[a]).sum(1)>np.where(made[a],.15,.55))&(dd[:,0]<.05); tk=lambda q:np.column_stack([np.log((q[:,0]+8)/(q[:,1]+8)),np.log((q[:,2]+8)/(q[:,1]+8))]); ts,tc=(np.median(tk(lo[(r0==k_)&~made&IN(F,*w_)]),0) for k_,w_ in ((0,(HAL,HAR)),(2,(THL,THR)))); ta=tk(lo[a]); on&=~made[a]&(((ta-tc)**2).sum(1)<((ta-ts)**2).sum(1)); r[a[on]]=2; print(f'   {n}: {int(on.sum())} of {len(a)} spots of the hand are knee')
    print(f'   {n}: rounded {len(near)}, changed in all {int((r!=r0).sum())} of {len(r)}')
    sleeve=None
    if os.path.exists(f'{SRC}/sleeve_{n}.npz'):      # sleeves that sleeves.py made: cloth to the edge of the cuff, bare skin beyond it, and a turned edge between them
        sleeve=np.load(f'{SRC}/sleeve_{n}.npz'); dd,ii=cKDTree(sleeve['pos']).query(P); on_=(dd<2e-5)[I].all(1)&flat; al=np.where(dd<2e-5,sleeve['along'][ii],0); z=on_[TI]; r[z]=1; r0[z]=1; d=(al[I[TI]]*BC).sum(1); hem[z]=np.where(d[z]<.07,np.maximum(d[z],1e-4),9); side[z]=1; q=IN(F,FAL,FAR,HAL,HAR)&~z&(np.min(np.linalg.norm(Q[:,None]-sleeve['end'][None],axis=2),1)<.25); r[q]=0
        a=np.nonzero(q)[0]; dz=((Q[a][:,None]-sleeve['end'][None])*sleeve['dir'][None]).sum(2)[np.arange(len(a)),np.linalg.norm(Q[a][:,None]-sleeve['end'][None],axis=2).argmin(1)]; hem[a]=np.where(dz<.05,-np.maximum(dz,1e-4),9); print(f'   {n}: {int(on_.sum())} triangles of new sleeve, {len(a)} spots of hand')
    # paint over what changed sides, and the last two spots on either side of a line, with the colour of clean neighbours on the body
    nm=np.zeros((MS,MS),np.uint8); nm[ys,xs]=r; g=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True); full=nm[g[0],g[1]]
    _,nb=t.query(Q,k=25,distance_upper_bound=.012,workers=-1); ext=np.append(r,99); mix=((ext[nb]!=r[:,None])&(ext[nb]!=99)).any(1); do=(r!=r0)|mix
    # a spot whose tint is nearer to what lies beside it than to its own kind (skin on a trouser leg, cloth on a finger) was photographed there: it is painted over as well
    tint=lambda c:np.column_stack([np.log((c[:,0]+8)/(c[:,1]+8)),np.log((c[:,2]+8)/(c[:,1]+8))]); tn=tint(lo); arm_=IN(F,FAL,FAR,HAL,HAR); sm=np.median(tn[(r==0)&arm_&~made&~do],0); st=np.zeros(len(r),bool)
    for k,part in ((1,IN(F,PEL,SPI,UAL,UAR,FAL,FAR,HAL,HAR)),(2,IN(F,PEL,SPI,THL,THR))):
        a=np.nonzero((r==k)&part&~made)[0]
        if len(a)<500: continue
        cm=np.median(tn[a],0); v=sm-cm; e=v@v
        if e<.01: continue
        st[a]=((tn[a]-cm)@v)/e>.6
        if k==2 or n in ('amelia','matilde'): b_=np.nonzero((r==0)&arm_&~made)[0]; st[b_]|=((sm-tn[b_])@v)/e>.45
    dd,_=cKDTree(Q[st]).query(Q,distance_upper_bound=.005,workers=-1) if st.any() else (np.full(len(r),9.),0); stain=(dd<9)&~IN(F,HEA,HAI,CHE,FOL,FOR,SHL,SHR)&~((n=='sofia')&IN(F,UAL,UAR)); print(f'   {n}: {int(st.sum())} stained spots'); do|=stain
    # bits of knee that the skeleton gave to the fingers belong to the leg
    F=F.copy(); lent=np.zeros(len(r),bool)
    uv=T[I]*MS; q0=uv.mean(1).astype(int).clip(0,MS-1); ra=full[q0[:,1],q0[:,0]]; bone=F0[I[:,0]]; hb=IN(bone,HAL,HAR)
    who=ashore(P,I,~flat&(ra==0)&IN(bone,THL,THR,SHL,SHR),~flat&(ra==0)&IN(bone,FAL,FAR,UAL,UAR),(flat|hb)&(ra==0)); print(f'   {n}: patched skin: leg {int((who[flat]==1).sum())}, arm {int((who[flat]==2).sum())}; bits of picture: leg {int(((who==1)&~flat&hb).sum())}')
    if n in ('ricardo','tomas'): lent=(who[TI]==1)&IN(F,HAL,HAR)&(r==0); F[lent]=np.where(Q[lent,0]*np.sign(JP[THL][0])>0,THL,THR)
    # where hands rest on the legs the picture is patchy (it was taken with the hands there): legs near a hand take one even tone
    hd=np.nonzero(IN(F,HAL,HAR))[0]; lg0=np.nonzero(IN(F,THL,THR,SHL,SHR)&((r==0)|(r==2)))[0]; dh=cKDTree(Q[hd]).query(Q[lg0],distance_upper_bound=.09,workers=-1)[0]; under=np.zeros(len(r)); under[lg0]=np.clip((.09-np.minimum(dh,.09))/.04,0,1); under[lent]=1
    # and the cloth beside the one-spot surfaces under the arms, where the picture has saw-toothed shadows
    fc=P[I[flat]].mean(1); q0=uv[flat].mean(1).astype(int).clip(0,MS-1); fk=full[q0[:,1],q0[:,0]]
    for k in (1,2):
        arm=np.nonzero(r==k)[0]; fc_=fc[fk==k]
        if not len(fc_) or not len(arm): continue
        da=cKDTree(fc_).query(Q[arm],distance_upper_bound=.045,workers=-1)[0]; under[arm]=np.maximum(under[arm],np.clip((.045-np.minimum(da,.045))/.025,0,1))
    do|=under>0; pure=~do&(r==r0)&~made; do&=~made; W=np.zeros((MS,MS),'f4'); W[ys,xs]=np.where((r!=r0)|mix|stain,1,under); newc=np.zeros((MS,MS,3),'f4'); lum=lo.mean(1); lg=np.zeros(len(r))
    for k in range(5):
        a=np.nonzero(do&(r==k))[0]; p=np.nonzero(pure&(r==k))[0]
        if not len(a) or len(p)<100: continue
        kt=cKDTree(np.column_stack([Q[p],F[p]*.03])); dd,ii=kt.query(np.column_stack([Q[a],F[a]*.03]),k=60,workers=-1); w=1/(dd+.01)**2; ref=(lo[p][ii]*w[...,None]).sum(1)/w.sum(1)[:,None]
        mid=np.median(lum[p])
        # its own light and shade stay, measured against spots that were the same thing before
        own=np.zeros(len(a))
        for j in range(5):
            h=r0[a]==j; pj=np.nonzero((r0==j)&~made)[0]
            if h.any(): _,i2=cKDTree(Q[pj]).query(Q[a[h]],k=80,workers=-1); own[h]=lum[a[h]]/np.maximum(8,lum[pj][i2].mean(1))
        newc[ys[a],xs[a]]=ref*np.clip(own,.9,1.08)[:,None]*np.maximum(1,.84*mid/np.maximum(4,ref.mean(1)))[:,None]
    W=W[g[0],g[1]]; newc=newc[g[0],g[1]]; big=lambda q:cv2.resize(q,(TS,TS),interpolation=cv2.INTER_LINEAR); wb=cv2.GaussianBlur(big(W),(0,0),1.2)[...,None]; out=tx*(1-wb)+big(cv2.GaussianBlur(newc,(0,0),.8)/np.maximum(.01,cv2.GaussianBlur((newc.sum(2)>0).astype('f4'),(0,0),.8))[...,None])*wb
    # the made surfaces: heat spreads over them from the picture around them, only over the same part, and hardly from a leg to a hand that lies on it
    img=np.zeros((MS,MS),bool); img[ys,xs]=made; img=img[g[0],g[1]]; pic=cv2.resize(out,(MS,MS),interpolation=cv2.INTER_AREA)[ys,xs]; _,w=np.unique(np.round(P,4),axis=0,return_inverse=True); w=w.reshape(-1); W3=w[I]; nv=w.max()+1; pos=np.zeros((nv,3)); pos[w]=P
    nr=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); nr/=np.linalg.norm(nr,axis=1,keepdims=True)+1e-12; mf=np.nonzero(flat)[0]; atpic=np.zeros(nv,bool); atpic[W3[~flat]]=True; sv=np.zeros(nv); sc=np.zeros(nv); np.add.at(sv,w,shade); np.add.at(sc,w,1); sv/=sc
    fv=np.zeros((nv,3)); np.add.at(fv,W3[mf].reshape(-1),np.repeat(nr[mf],3,0)); fv/=np.linalg.norm(fv,axis=1,keepdims=True)+1e-12; side3=np.zeros((nv,2)); np.add.at(side3,(W3[mf].reshape(-1),np.repeat((who[mf]==1).astype(int),3)),1); leg=side3[:,1]>side3[:,0]
    e=np.sort(np.concatenate([W3[mf][:,[0,1]],W3[mf][:,[1,2]],W3[mf][:,[2,0]]]),1); e=np.unique(e,axis=0); ln=np.linalg.norm(pos[e[:,0]]-pos[e[:,1]],axis=1); ew=1/np.maximum(ln,1e-3); fold=(fv[e[:,0]]*fv[e[:,1]]).sum(1); paint=np.zeros((len(r),3),'f4')
    for k in np.unique(r[made]):
        a=np.nonzero(made&(r==k))[0]; src=np.nonzero(~made&(r==k))[0]
        if len(src)<100: src=np.nonzero(~made)[0]
        kt=cKDTree(Q[src]); mid=np.median(pic[src],0); vs=np.unique(W3[mf]); cand=vs[atpic[vs]]; dd,ii=kt.query(pos[cand],k=16,distance_upper_bound=.014,workers=-1); got=dd<9; has=got.sum(1)>=4; c0=(np.append(pic[src],[[0,0,0]],0)[ii]*got[...,None]).sum(1)/np.maximum(1,got.sum(1))[:,None]
        if sleeve is not None and k==1:      # the new sleeves take the colours that the old ones had in the same place
            dd,ii=cKDTree(sleeve['pos']).query(pos[vs]); g_=(dd<2e-5)&sleeve['good'][ii]; cand=np.r_[cand[~np.isin(cand,vs[dd<2e-5])],vs[g_]]; h0=dict(zip(vs[atpic[vs]],range(len(has)))); keep=[h0[c] for c in cand[:len(cand)-g_.sum()]]; c0=np.concatenate([c0[keep],sleeve['col'][ii[g_]]]); has=np.r_[has[keep],np.ones(g_.sum(),bool)]
        ek=ew*np.where(fold<.3,.05,1)*(np.where(leg[e[:,0]]!=leg[e[:,1]],.002,1) if k==0 else 1); f1=np.zeros(nv); fx=np.zeros((nv,3)); f1[cand[has]]=1e4; fx[cand[has]]=c0[has]; dg=np.zeros(nv); np.add.at(dg,e[:,0],ek); np.add.at(dg,e[:,1],ek)
        A_=sparse.coo_matrix((np.r_[-ek,-ek,dg+f1+1e-3],(np.r_[e[:,0],e[:,1],np.arange(nv)],np.r_[e[:,1],e[:,0],np.arange(nv)])),shape=(nv,nv)).tocsc(); lu=splu(A_); col=np.column_stack([lu.solve(f1*fx[:,c]+1e-3*mid[c]) for c in range(3)])
        if k==0: col=.4*col+.6*col.mean(1,keepdims=True)*mid/mid.mean()      # the deep orange between two fingers stays there and does not glow on the palm
        md=np.median(sv[W3[TI[a]]]); sh=(sv[W3[TI[a]]]*BC[a]).sum(1)/md; dn=kt.query(Q[a],workers=-1)[0]; deep=1-(1-np.clip(sh,.8,1.02))*np.clip((dn-.004)/.05,0,1); paint[a]=(col[W3[TI[a]]]*BC[a][...,None]).sum(1)*deep[:,None]
    pm=np.zeros((MS,MS,3),'f4'); pm[ys,xs]=np.where(made[:,None],paint,pic); pm=big(pm[g[0],g[1]]); mk=cv2.resize(img.astype(np.uint8),(TS,TS),interpolation=cv2.INTER_NEAREST)>0
    # fine grain, taken from an even bit of the same cloth or skin
    hp=out/np.maximum(8,cv2.GaussianBlur(out,(0,0),6)); hs=(out/np.maximum(8,cv2.GaussianBlur(out,(0,0),2.5))).clip(.95,1.05); G_=np.ones((TS,TS,3),'f4'); fb=cv2.resize(full,(TS,TS),interpolation=cv2.INTER_NEAREST); pn=np.zeros((MS,MS),bool); pn[ys,xs]=pure; pn=cv2.resize(pn.astype(np.uint8),(TS,TS),interpolation=cv2.INTER_NEAREST); S=96; lw=cv2.GaussianBlur(out.mean(2),(0,0),6); wob=cv2.blur(lw*lw,(S,S))-cv2.blur(lw,(S,S))**2
    for k in np.unique(r[made]):
        good=cv2.erode(((fb==k)&(pn>0)).astype(np.uint8),np.ones((S+5,S+5),np.uint8))>0; good[:S]=good[-S:]=False; good[:,:S]=good[:,-S:]=False
        if not good.any(): print(f'   {n}: no even bit for part {k}'); continue
        y_,x_=np.unravel_index(np.where(good,wob,1e9).argmin(),wob.shape); t_=(hp if k else 1+(hs-1)*.35)[y_-S//2:y_+S//2,x_-S//2:x_+S//2]; t_=np.vstack([np.hstack([t_,t_[:,::-1]]),np.hstack([t_[::-1],t_[::-1,::-1]])]); rp=np.tile(t_,(TS//(2*S)+1,TS//(2*S)+1,1))[:TS,:TS]; G_=np.where((fb==k)[...,None],rp,G_)
    out=np.where(mk[...,None],pm*np.clip(G_,.85,1.15),out)
    # flecks of white cloth left on the bare skin of a forearm take the colour of the skin around them
    if n in ('matilde','sofia','ricardo','tomas','agostinho'):
        m=np.zeros((MS,MS),np.uint8); m[ys,xs]=(r==0)&IN(F,FAL,FAR,HAL,HAR); m=cv2.resize(m,(TS,TS),interpolation=cv2.INTER_NEAREST).astype('f4'); bl=lambda q,w:cv2.GaussianBlur(q*w,(0,0),14); sat=(out[...,0]-out[...,2])/(out.sum(2)+1); fk=((bl(sat,m)/(bl(m,1)+1e-3)-sat>.05)&(m>0)&(sat<.09)&(out.sum(2)>330)).astype(np.uint8); fk=cv2.dilate(fk,np.ones((7,7),np.uint8)).astype('f4')*m; w=m*(1-fk)
        if fk.any(): rd_=np.stack([bl(out[...,c],w)/(bl(w,1)+1e-3) for c in range(3)],2); a_=cv2.GaussianBlur(fk,(0,0),1.5)[...,None]*m[...,None]; a_=np.maximum(a_,fk[...,None]); out=out*(1-a_)+rd_*a_
        print(f'   {n}: {int(fk.sum())} points of cloth on the forearms painted as skin')
    # the hem: a turned edge with its line of stitches, and the shadow it throws on the skin below
    sh=np.ones(len(r)); d=hem; s=lambda a,b,q:np.clip((q-a)/(b-a),0,1); on=np.abs(d)<.06; cloth=on&(d>0)&(r==side); skin=on&(d<=0)&(r==0)&~(legline&IN(F,FAL,FAR,HAL,HAR)); sh[cloth]=1-.2*(1-s(0,.006,d[cloth]))-.13*np.exp(-((d[cloth]-.026)/.0032)**2); sh[skin]=1-.34*(1-s(0,.03,-d[skin]))**2
    M=np.ones((MS,MS),'f4'); M[ys,xs]=sh; M=M[g[0],g[1]]; out*=big(M)[...,None]
    Image.fromarray((full*60).astype(np.uint8)).save(f'{OUT}/rm_{n}.webp',lossless=True,method=6); C[np.unique(I[flat]),:3]=255; a=J['accessors'][A['COLOR_0']]; o=J['bufferViews'][a['bufferView']].get('byteOffset',0)+a.get('byteOffset',0); B[o:o+C.nbytes]=C.tobytes()
    f=io.BytesIO(); Image.fromarray(out.clip(0,255).astype(np.uint8)).save(f,'PNG'); f=f.getvalue(); 
    while len(B)%4: B+=b'\0'
    J['images'][0]['mimeType']='image/png'; J['bufferViews'][J['images'][0]['bufferView']]={'buffer':0,'byteOffset':len(B),'byteLength':len(f)}; B+=f
    while len(B)%4: B+=b'\0'
    J['buffers'][0]['byteLength']=len(B); js=json.dumps(J,separators=(',',':')).encode(); js+=b' '*(-len(js)%4); glb=struct.pack('<4sII',b'glTF',2,28+len(js)+len(B))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(B),b'BIN\0')+bytes(B)
    open(f'{OUT}/r_{n}.glb','wb').write(glb); open(f'{OUT}/r_{n}.js','w').write('window.GLBS=window.GLBS||{};window.GLBS.r_'+n+'="'+base64.b64encode(glb).decode()+'";'); print(n,'done, picture',TS,'made surfaces',int(flat.sum()))
