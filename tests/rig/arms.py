# arms.py IN_DIR MADE_DIR OUT_DIR [names] : last step for the riders, after hems.py.
# When a rider throws the arms up, the cloth between the sleeve and the side is seen for the first time. Its edges followed the ragged line along which rig.py had cut the arm free, so shirts looked torn there.
# Here that web of cloth is evened out in the very pose that shows it: first how much of it follows the arm, then its shape with the arms up; the change is carried back to the seated position.
import sys,struct,json,os,shutil,base64,numpy as np
from scipy.sparse import coo_matrix,identity,diags
from scipy.sparse.linalg import spsolve
from scipy.sparse.csgraph import dijkstra
from scipy.ndimage import gaussian_filter1d
from scipy.spatial import cKDTree
CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}; PAR=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15]
GROW,FALL,PIT,REACH,ROUND,SOFT=6,.8,8,.05,.96,.014      # how far the change runs out, rounds of smoothing, half the width of the change from body to arm (m), how round, how soft the light (m)
if os.environ.get('ARMS'): GROW,FALL,PIT,REACH,ROUND,SOFT=eval(os.environ['ARMS'])
un=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
class Rider:
    def __init__(s,f):
        b=open(f,'rb').read(); L=struct.unpack('<I',b[12:16])[0]; s.J=J=json.loads(b[20:20+L]); s.B=B=b[28+L:]; s.L=L
        s.pr=pr=J['meshes'][0]['primitives'][0]; s.A=A=pr['attributes']; s.I=s.rd(pr['indices']).reshape(-1,3).astype(int); s.D={k:s.rd(A[k]) for k in A}; s.P=s.D['POSITION'].astype('f8'); s.N=s.D['NORMAL'].astype('f8')
        s.JP=np.linalg.inv(s.rd(J['skins'][0]['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1))[:,:3,3]; s.W=np.zeros((len(s.P),len(s.JP))); w=s.D['WEIGHTS_0'].astype('f8'); np.add.at(s.W,(np.arange(len(s.P))[:,None],s.D['JOINTS_0'].astype(int)),w/w.sum(1,keepdims=True))
    def rd(s,i): a=s.J['accessors'][i]; v=s.J['bufferViews'][a['bufferView']]; return np.frombuffer(s.B,CT[a['componentType']],a['count']*NC[a['type']],v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']]).copy()
    def save(s,f,I=None):
        """the same file with new corners and triangles"""
        J=json.loads(json.dumps(s.J)); o=np.argsort(-s.W,1,kind='stable')[:,:4]; w=np.take_along_axis(s.W,o,1); w/=w.sum(1,keepdims=True); s.D['JOINTS_0']=o.astype(s.D['JOINTS_0'].dtype); s.D['WEIGHTS_0']=w.astype('<f4') if s.D['WEIGHTS_0'].dtype.kind=='f' else s.D['WEIGHTS_0']; s.D['POSITION']=s.P.astype('<f4'); s.D['NORMAL']=un(s.N).astype('<f4')
        buf=bytearray(); views=[]; acc=[]; swap={s.A[k]:s.D[k] for k in s.A}; swap[s.pr['indices']]=s.I.reshape(-1,1).astype('<u4')
        def put(d):
            while len(buf)%4: buf.append(0)
            views.append({'buffer':0,'byteOffset':len(buf),'byteLength':len(d)}); buf.extend(d); return len(views)-1
        for i,a in enumerate(J['accessors']):
            a=dict(a); v=swap.get(i); v=s.rd(i) if v is None else v; a['bufferView']=put(np.ascontiguousarray(v).tobytes()); a.pop('byteOffset',None); a['count']=len(v)
            if i==s.pr['indices']: a['componentType']=5125
            if i==s.A['POSITION']: a['min'],a['max']=v.min(0).tolist(),v.max(0).tolist()
            acc.append(a)
        for im in J['images']: v=J['bufferViews'][im['bufferView']]; o=v.get('byteOffset',0); im['bufferView']=put(s.B[o:o+v['byteLength']])
        while len(buf)%4: buf.append(0)
        J['accessors'],J['bufferViews'],J['buffers']=acc,views,[{'byteLength':len(buf)}]; js=json.dumps(J,separators=(',',':')).encode(); js+=b' '*(-len(js)%4); d=struct.pack('<4sII',b'glTF',2,28+len(js)+len(buf))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(buf),b'BIN\0')+bytes(buf)
        open(f,'wb').write(d); return d
def turn(a,b):      # the shortest turn from a to b
    a,b=un(a),un(b); v=np.cross(a,b); c=a@b; K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c)
def raised(JP,u=(.58,.78,.12),f=(.12,1,.16)):       # both arms up, as limbs.js has it (P.up)
    R=np.repeat(np.eye(3)[None],len(JP),0); T=JP.copy()
    for a,b,h,s in ((5,6,7,1),(8,9,10,-1)): R[a]=turn(JP[b]-JP[a],np.array(u)*(s,1,1)); R[b]=turn(R[a]@(JP[h]-JP[b]),np.array(f)*(s,1,1))@R[a]; R[h]=R[b]; T[b]=JP[a]+R[a]@(JP[b]-JP[a]); T[h]=T[b]+R[b]@(JP[h]-JP[b])
    return R,T
def posed(P,W,JP,R,T): M=np.einsum('nb,bij->nij',W,R); return np.einsum('nij,nj->ni',M,P)+W@(T-np.einsum('bij,bj->bi',R,JP)),M
def main(n,SRC,MADE,OUT,soft=False):      # soft: only smooth edges and light (Amélia again after sleeves.py)
    s=Rider(f'{SRC}/r_{n}.glb'); made=np.load(f'{MADE}/made_{n}.npz')['made'] if MADE!='-' else np.ptp(s.D['TEXCOORD_0'][s.I],axis=1).max(1)*1024<.02; JP=s.JP; R,T=raised(JP); X0,_=posed(s.P,s.W,JP,R,T); I=s.I
    _,first,w=np.unique(np.round(np.c_[s.P,X0]/2e-4).astype(int),axis=0,return_index=True,return_inverse=True); w=w.reshape(-1); F=w[I]; nw=len(first); P,W=s.P[first].copy(),s.W[first].copy(); e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); e=e[e[:,0]!=e[:,1]]
    M=coo_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(nw,nw)).tocsr(); M.data[:]=1; M=M.multiply(1/np.asarray(M.sum(1)).clip(1)).tocsr(); es,cn=np.unique(np.sort(e,1),axis=0,return_counts=True); op=es[cn==1]
    if len(op):     # an open edge is smoothed along itself, so that it does not draw back
        O=coo_matrix((np.ones(2*len(op)),(np.r_[op[:,0],op[:,1]],np.r_[op[:,1],op[:,0]])),shape=(nw,nw)).tocsr(); O.data[:]=1; dg=np.asarray(O.sum(1)).reshape(-1); at=(dg>0)*1.; M=diags(1-at)@M+diags(at/np.maximum(dg,1))@O
    mv=np.zeros(nw); mv[F[made]]=1; ln=np.linalg.norm(P[e[:,0]]-P[e[:,1]],axis=1)+1e-6; G=coo_matrix((ln,(e[:,0],e[:,1])),shape=(nw,nw)).tocsr(); G=G.maximum(G.T); P0=P.copy(); arm=[5,6,7,8,9,10]; body=[0,1,2,3,4]
    flat=np.zeros(nw)
    if n=='amelia' and not soft:     # her forearms lay on cardigan and lap: what was made up there had the shape of an arm. Now it is stretched like a cloth between its own edges
        tm=np.zeros(nw,bool); tm[F[~made]]=True; bw=W[:,arm].sum(1); fr=~tm&(bw<.12); f_=np.nonzero(fr)[0]; A=M-identity(nw,format='csr')
        for q in range(3): Pq=spsolve(A[f_][:,f_].tocsc(),-(A[f_][:,~fr]@P[~fr,q])); P[f_,q]=Pq
        flat[f_]=1
        for _ in range(5): flat=np.maximum(flat,.8*grow(M,flat))
        flat*=np.clip((.2-bw)/.1,0,1)*(W[:,3:5].sum(1)<.05)*np.clip((np.abs(P0[:,0])-.055)/.03,0,1); z=np.where(fr,.5,flat)[:,None]      # and the torn rim round it is smoothed away
        for _ in range(40): P=P+.6*z*(M@P-P)
        print(n,'laid flat',len(f_),'corners, by up to',np.linalg.norm(P-P0,axis=1).max().round(3))
    k=mv.copy()     # a few corners beyond the made cloth join in, less and less
    for _ in range(GROW): k=np.maximum(k,FALL*grow(M,k))
    tot=np.zeros(nw)
    for a,b,h in ((5,6,7),(8,9,10)):
        d=JP[b]-JP[a]; L=np.linalg.norm(d); u=d/L; sd=np.sign(JP[a][0]); t=(P-JP[a])@u/L; q=P-JP[a]-t.clip(0,1)[:,None]*d; own=W[:,[a,b]].sum(1)+W[:,body].sum(1)>.97
        m=k*np.clip((.26-np.linalg.norm(q,axis=1))/.05,0,1)*np.clip((1.02-t)/.12,0,1)*np.clip((t-.02)/.12,0,1)*(P[:,0]*sd>0)*own; aw=W[:,arm].sum(1)
        if soft: tot=np.maximum(tot,m*(aw>.3)*np.clip((.7-t)/.06,0,1)); continue
        # the fold under the arm: as far from it as one walks over the cloth, the more it belongs to the arm on one side and to the body on the other
        sm=aw.copy()
        for _ in range(12): sm=sm+.6*np.clip(m*1.5,0,1)*(M@sm-sm)
        x=e[(sm[e[:,0]]>.5)!=(sm[e[:,1]]>.5)]; x=x[(m[x]>.05).all(1)]; seed=np.unique(x); g=dijkstra(G,indices=seed,min_only=True,limit=.4); g[~np.isfinite(g)]=.4; g=np.where(sm>.5,g,-g)
        for _ in range(6): g=g+.6*np.clip(m*1.5,0,1)*(M@g-g)
        z=np.clip(.5+g/(2*REACH),0,1); nwt=z*z*(3-2*z); mw=np.clip(m*1.3,0,1); na=aw+(nwt-aw)*mw
        for _ in range(8): na=na+.6*mw*(M@na-na)
        # shares inside the arm and inside the body stay as they were; who had none takes those of his neighbours
        for idx,val in ((arm,na),(body,1-na)):
            sh=W[:,idx]; tt=sh.sum(1); has=tt>.02; near=cKDTree(P[has]).query(P)[1]; sh=np.where(has[:,None],sh/np.maximum(tt,1e-9)[:,None],(sh[has]/tt[has][:,None])[near]); c=(mw>.001)&own; W[np.ix_(c,idx)]=(sh*val[:,None])[c]
        # the inside of the arm was a flat cut: it is rounded like the side one could always see
        lay=(na>.5)&(np.abs((P-JP[a])@u/L-.5)<.6)&(np.linalg.norm(q,axis=1)<.16)&(W[:,[a,b]].sum(1)>.5); e1=un(np.cross(u,[0,0,1.])); e2=np.cross(u,e1); q2=np.stack([(P-JP[a])@e1,(P-JP[a])@e2],1); ts=np.arange(.2,1.06,.05); fits=[]
        for t0 in ts:
            c=lay&(np.abs(t-t0)<.04)&((mv<1)|(n=='amelia')&(((P-JP[a])@np.array([sd,0,0]))>-.01))
            if c.sum()<20: fits.append((np.nan,)*3); continue
            A=np.c_[2*q2[c],np.ones(c.sum())]; o=np.linalg.lstsq(np.r_[A,np.diag([.3,.3,0])],np.r_[(q2[c]**2).sum(1),0,0,0],rcond=None)[0]; fits.append((o[0],o[1],np.sqrt(max(1e-6,o[2]+o[0]**2+o[1]**2))))
        f=np.array(fits); ok=~np.isnan(f[:,2]); f=np.stack([gaussian_filter1d(np.interp(ts,ts[ok],f[ok,i]),1.) for i in range(3)],1); f[:,2]=np.minimum(f[:,2],(1.1 if n!='amelia' else 1.0)*np.median(f[ts>.4,2])); c=np.stack([np.interp(t,ts,f[:,i]) for i in range(3)],1); v=q2-c[:,:2]; r=np.linalg.norm(v,axis=1); th=np.arctan2(v[:,1],v[:,0]); pv=np.nonzero(lay&(mv<1))[0]; tr_=cKDTree(np.c_[np.cos(th[pv])*.06,np.sin(th[pv])*.06,t[pv]*L]); inner=np.array([len(z_)>0 and r[pv[z_]].max()>r_+.009 for z_,r_ in zip(tr_.query_ball_point(np.c_[np.cos(th)*.06,np.sin(th)*.06,t*L],.016),r)])&(mv>0)      # the lids inside a sleeve stay inside
        z=np.clip((g-.002)/.035,0,1); z=z*z*(3-2*z)*np.clip(m*1.2,0,1)*lay*~inner*(r>.4*c[:,2]); tr=np.minimum(c[:,2]*ROUND,r+.04); r2=r+(np.maximum(tr,r)-r)*z; dv=(v/np.maximum(r,1e-6)[:,None])*(r2-r)[:,None]; P=P+dv[:,:1]*e1+dv[:,1:]*e2
        print(n,'fold',len(seed),'corners; round',(f[:,2]*1000).round().astype(int).tolist(),'filled out by up to',(r2-r).max().round(3)); tot=np.maximum(tot,m)
    o=np.argsort(-W,1)[:,4:]; np.put_along_axis(W,o,0,1); W/=W.sum(1,keepdims=True); m=np.clip(tot*1.3,0,1)[:,None]
    for _ in range(PIT): P=P+.6*m*(M@P-P); P=P-.62*m*(M@P-P)
    for _ in range(3): P=P+.5*m*(M@P-P)
    pv=np.zeros(nw); pv[F[~made]]=1; ed=(pv*mv)*(m[:,0]>.05)       # the line along which the arm was once cut free
    for _ in range(3): ed=np.maximum(ed,.7*grow(M,ed))
    ed=(ed*np.clip(m[:,0]*2,0,1))[:,None]
    for _ in range(14): P=P+.6*ed*(M@P-P); P=P-.55*ed*(M@P-P)
    for _ in range(12):     # scraps that stick out of the cloth, seated or with the arms up
        X=posed(P,W,JP,R,T)[0]; el=np.asarray(G.sum(1)).reshape(-1)/np.diff(G.indptr).clip(1); k=[]
        for Y in (P,X): A=M@Y; k.append(np.linalg.norm(Y-A,axis=1)/np.maximum(el,.003))
        z=np.clip((np.maximum(*k)-.55)*3,0,1)*(m[:,0]>.03); z=np.maximum(z,.6*grow(M,z))[:,None]
        P=P+.8*z*(M@P-P); W=W+.8*z*(M@W-W)
    m=np.maximum(m,flat[:,None]*.6); mw=m[w,0]>.002; s.P[mw]=P[w[mw]]; s.W[mw]=W[w[mw]]
    c=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]); Nn=np.zeros((nw,3)); [np.add.at(Nn,F[:,q],c) for q in range(3)]; Nn=un(Nn)
    # the light runs softly over the corners: directions are averaged over the cloth round each spot as it lies with the arms up, and turned back
    X,Q=posed(P,W,JP,R,T); f=X[F]; ar=np.linalg.norm(np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0]),axis=1); av=np.bincount(F.reshape(-1),np.repeat(ar,3),nw)+1e-12; c=np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0]); Nx=np.zeros((nw,3)); [np.add.at(Nx,F[:,q],c) for q in range(3)]; Nx=un(Nx); tr_=cKDTree(X); k=np.nonzero(m[:,0]>.002)[0]
    for _ in range(2):
        Ny=Nx.copy()
        for i,z in zip(k,tr_.query_ball_point(X[k],.034)): z=np.array(z); dd=((X[z]-X[i])**2).sum(1); h=np.exp(-dd/(2*SOFT**2))*av[z]*np.clip(Nx[z]@Nx[i]+.35,0,1); Ny[i]=un(h@Nx[z])
        Nx=Ny
    U,_,V=np.linalg.svd(Q); Nn=un(np.einsum('nji,nj->ni',U@V,Nx))
    g=np.clip(m[w]*1.5,0,1); s.N=un(s.N*(1-g)+Nn[w]*g)
    d=s.save(f'{OUT}/r_{n}.glb'); MADE!='-' and open(f'{OUT}/r_{n}.js','w').write(f'window.GLBS=window.GLBS||{{}};window.GLBS.r_{n}="'+base64.b64encode(d).decode()+'";'); print(n,'moved at most',np.linalg.norm(P-P0,axis=1).max().round(4))
def grow(M,k): return np.asarray((M>0).multiply(k[None,:]).max(1).todense()).reshape(-1)
if __name__=='__main__':
    SRC,MADE,OUT=sys.argv[1:4]; soft='soft' in sys.argv; NM=[a for a in sys.argv[4:] if a!='soft']; os.makedirs(OUT,exist_ok=True)
    for n in NM or ['sofia','ricardo','matilde','agostinho','tomas','amelia']:
        main(n,SRC,MADE,OUT,soft); [shutil.copy(f'{SRC}/{f}',OUT) for f in (f'rm_{n}.webp',f'kind_{n}.json',f'sleeve_{n}.npz') if os.path.exists(f'{SRC}/{f}')]
