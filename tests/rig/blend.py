# blend.py RIGGED_DIR REGION_DIR OUT_DIR [names] : the surfaces that rig.py made under the hands (knees, shorts, lap) had one light colour of their own and a torn edge against the photo.
# Here their colour is worked out again from the photo round them, point by point, so it runs on into its surroundings. Run after fills.py.
import sys,struct,json,io,base64,numpy as np
from PIL import Image
SRC,MAP,OUT=sys.argv[1:4]; NAMES=sys.argv[4:] or ['sofia','ricardo','matilde','agostinho','tomas','amelia']; MS=1024
CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def load(p):
    b=bytearray(open(p,'rb').read()); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(bytes(b[20:20+L])); bo=28+L
    def rd(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; return np.frombuffer(bytes(b),CT[a['componentType']],a['count']*NC[a['type']],bo+v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']])
    return b,J,bo,rd
def main(n):
    b,J,bo,rd=load(f'{SRC}/r_{n}.glb'); pr=J['meshes'][0]['primitives'][0]; A=pr['attributes']; I=rd(pr['indices']).reshape(-1,3).astype(int); P,T,C,JN,WG=[rd(A[k]).copy() for k in ('POSITION','TEXCOORD_0','COLOR_0','JOINTS_0','WEIGHTS_0')]
    v=J['bufferViews'][J['images'][0]['bufferView']]; o=bo+v.get('byteOffset',0); tx=np.asarray(Image.open(io.BytesIO(bytes(b[o:o+v['byteLength']]))).convert('RGB').resize((MS,MS),Image.BOX)).astype('f4')/255
    m=np.round(np.asarray(Image.open(f'{MAP}/rm_{n}.webp').convert('L'))/60).astype(int); names=[x.get('name') for x in J['nodes']]; leg=[i for i,x in enumerate(names) if x and (x[:5] in('thigh','shin','shinL','shinR') or x=='pelvis')]
    u=T[I]%1*MS; flat=(u.max(1)-u.min(1)).max(1)<.02; q=u.mean(1).astype(int).clip(0,MS-1); col=tx[q[:,1],q[:,0]]*(C[I].mean(1)/255.); reg=m[q[:,1],q[:,0]]; lw=(np.isin(JN,leg)*WG).sum(1)/WG.sum(1).clip(1e-6); onleg=lw[I].mean(1)>.5
    _,g=np.unique(np.round(P*20000).astype(int),axis=0,return_inverse=True); g=g.ravel(); G=g[I]; ng=g.max()+1; X=np.zeros((ng,3)); X[g]=P; CC=C.astype('f4').copy(); done=0; worst=0
    for k in (0,1,2):
        F=np.nonzero(flat&onleg&(reg==k))[0]
        if len(F)<4: continue
        R=np.nonzero(~flat&(reg==k))[0]; s=np.zeros((ng,3)); w=np.zeros(ng)
        for t in range(3): np.add.at(s,G[R,t],col[R]); np.add.at(w,G[R,t],1)
        inF=np.zeros(ng,bool); inF[G[F]]=True
        # the photo next to the patch, evened over a few points so that a hair or a crease does not run into it
        E=np.concatenate([G[R][:,[0,1]],G[R][:,[1,2]],G[R][:,[2,0]]]); base=np.where(w[:,None]>0,s/w.clip(1)[:,None],0); ha=w>0; cur=base.copy()
        for _ in range(3): a=np.zeros((ng,3)); c=np.zeros(ng); np.add.at(a,E[:,0],cur[E[:,1]]); np.add.at(a,E[:,1],cur[E[:,0]]); np.add.at(c,E[:,0],1); np.add.at(c,E[:,1],1); cur=np.where(ha[:,None],.4*cur+.6*a/c.clip(1)[:,None],0)
        fix=inF&ha; Ed=np.concatenate([G[F][:,[0,1]],G[F][:,[1,2]],G[F][:,[2,0]]]); Ed=np.unique(np.sort(Ed,1),axis=0); i,j=Ed.T; gg=1/np.linalg.norm(X[i]-X[j],axis=1).clip(1e-3); D=np.bincount(i,gg,ng)+np.bincount(j,gg,ng)
        if not fix.any(): continue
        own=np.zeros((ng,3)); ow=np.zeros(ng)
        for t in range(3): vv=I[F][:,t]; np.add.at(own,g[vv],tx[q[F][:,1],q[F][:,0]]*(C[vv]/255.)); np.add.at(ow,g[vv],1)
        x=np.where(fix[:,None],cur,np.median(cur[fix],0)); fr=np.nonzero(inF&~fix)[0]
        for _ in range(1500): y=np.stack([np.bincount(i,gg*x[j,z],ng)+np.bincount(j,gg*x[i,z],ng) for z in range(3)],1); x[fr]=y[fr]/D[fr].clip(1e-9)[:,None]
        # a patch that nothing of its own kind touches keeps its colour
        lab=np.arange(ng)
        for _ in range(400):
            l0=lab.copy(); np.minimum.at(lab,i,lab[j]); np.minimum.at(lab,j,lab[i])
            if (l0==lab).all(): break
        tch=np.zeros(ng,bool); tch[lab[fix]]=True; ok=tch[lab]; V=np.unique(I[F]); V=V[ok[g[V]]]; sp=tx[(T[V,1]%1*MS).astype(int).clip(0,MS-1),(T[V,0]%1*MS).astype(int).clip(0,MS-1)]; r=x[g[V]]/sp.clip(.02); worst=max(worst,float(np.percentile(r,99))); CC[V]=np.round(r.clip(0,1)*255); done+=len(F); print('  ',n,'part',k,'faces',len(F),'edge points',int(fix.sum()),'before',np.round(own[inF].sum(0)/ow[inF].sum(),2),'after',np.round(x[inF].mean(0),2),'spot',np.round(np.median(sp,0),2))
    a=J['accessors'][A['COLOR_0']]; v=J['bufferViews'][a['bufferView']]; o=bo+v.get('byteOffset',0)+a.get('byteOffset',0); d=CC.astype('u1').tobytes(); b[o:o+len(d)]=d; open(f'{OUT}/r_{n}.glb','wb').write(b); open(f'{OUT}/r_{n}.js','w').write('window.GLBS=window.GLBS||{};window.GLBS.r_'+n+'="'+base64.b64encode(bytes(b)).decode()+'";'); print(n,'faces',done,'too light for the spot',round(worst,2))
for n in NAMES: main(n)
