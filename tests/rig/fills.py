# fills.py RIGGED_DIR REGION_DIR [names] : the surfaces that rig.py made or repainted (under the arms, round the hands) take their colour from one spot of the picture, darkened point by point.
# Here each of them is tied to the right spot (skin, top, trousers or skirt, shoes, hair) by where it lies and what colour it shows, so the wardrobe colours it together with its neighbours. Its own look does not change.
import sys,struct,json,io,re,base64,numpy as np
from PIL import Image
from scipy.spatial import cKDTree
SRC,MAP=sys.argv[1],sys.argv[2]; NAMES=sys.argv[3:] or ['sofia','ricardo','matilde','agostinho','tomas','amelia']; MS=1024
CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
chroma=lambda c:np.stack([(c[:,0]-c[:,2])/(c.sum(1)+.06),(c[:,1]-c[:,2])/(c.sum(1)+.06)],1)
for n in NAMES:
    b=bytearray(open(f'{SRC}/r_{n}.glb','rb').read()); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(bytes(b[20:20+L])); bo=28+L
    def rd(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; return np.frombuffer(b,CT[a['componentType']],a['count']*NC[a['type']],bo+v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']])
    pr=J['meshes'][0]['primitives'][0]; A=pr['attributes']; I=rd(pr['indices']).reshape(-1,3).astype(int); P,T,C=rd(A['POSITION']).copy(),rd(A['TEXCOORD_0']),rd(A['COLOR_0'])
    v=J['bufferViews'][J['images'][0]['bufferView']]; o=bo+v.get('byteOffset',0); tx=np.asarray(Image.open(io.BytesIO(bytes(b[o:o+v['byteLength']]))).convert('RGB').resize((MS,MS),Image.BOX)).astype('f4')/255
    m=np.round(np.asarray(Image.open(f'{MAP}/rm_{n}.webp').convert('L'))/60).astype(int)
    u=T[I]%1*MS; flat=(u.max(1)-u.min(1)).max(1)<.02; q=u.mean(1).astype(int).clip(0,MS-1); col=tx[q[:,1],q[:,0]]; reg=m[q[:,1],q[:,0]]; pos=P[I].mean(1); real=np.nonzero(~flat)[0]; fl=np.nonzero(flat)[0]
    own=tx[q[fl,1],q[fl,0]][:,None]*(C[I[fl]]/255.); D=own.mean(1)                      # the colour it shows now, at its three corners
    ref=np.array(json.load(open(f'{SRC}/kind_{n}.json')))*MS; kind=np.linalg.norm(u[fl].mean(1)[:,None]-ref[None],axis=2).argmin(1); new=np.zeros(len(fl),int)      # rig.py knows what is skin (0) and what is cloth
    cl=np.nonzero(kind>0)[0]; rc=real[(reg[real]==1)|(reg[real]==2)]; K=lambda p,c:np.hstack([p,chroma(c)*.5]); _,nb=cKDTree(K(pos[rc],col[rc])).query(K(pos[fl[cl]],D[cl]),k=15,workers=-1); new[cl]=1+((reg[rc][nb]==2).sum(1)>7)
    _,nb=cKDTree(pos[fl[cl]]).query(pos[fl[cl]],k=9,workers=-1)
    for _ in range(2): z=new[cl]; new[cl]=1+((z[nb]==2).sum(1)>4)
    # one light, even spot for every part
    ys,xs=np.mgrid[2:MS-2,2:MS-2]; even=np.stack([np.abs(tx[2+dy:MS-2+dy,2+dx:MS-2+dx]-tx[2:-2,2:-2]).max(2) for dy in (-2,0,2) for dx in (-2,0,2)]).max(0); same=np.stack([m[2+dy:MS-2+dy,2+dx:MS-2+dx]==m[2:-2,2:-2] for dy in (-2,0,2) for dx in (-2,0,2)]).all(0); in_=np.zeros((MS,MS),bool); in_[q[real,1],q[real,0]]=True; in_=in_[2:-2,2:-2]
    was=reg[fl]; clean_=np.array([(m[max(0,y-3):y+4,max(0,x-3):x+4]==m[y,x]).all() for x,y in q[fl]]); keep=(new==was)&clean_;   # a spot too near another part would take some of its colour
    TT,CC=T.copy(),C.copy()
    for k in range(5):
        s=(new==k)&~keep
        if not s.any(): continue
        g=in_&same&(m[2:-2,2:-2]==k); c=tx[2:-2,2:-2][g]; e=even[g]; yy,xx=ys[g],xs[g]; h=chroma(c); w=chroma(D[s]); w=np.median(w,0); near=(np.linalg.norm(h-w,axis=1)<max(.03,np.percentile(np.linalg.norm(h-w,axis=1),12)))&(e<max(.02,np.percentile(e,20))); near=near if near.sum()>5 else e<=np.percentile(e,5)
        i=np.nonzero(near)[0]; i=i[np.argsort(c[i].min(1))[int(len(i)*.985)]]; s&=(own/tx[yy[i],xx[i]].clip(.02)).max((1,2))<1.25; f=I[fl[s]];   # a surface much lighter than the spot stays as it was
        TT[f]=(np.array([xx[i],yy[i]])+.5)/MS; CC[f]=np.round((own[s]/tx[yy[i],xx[i]].clip(.02)).clip(0,1)*255)
        over=(own[s]/tx[yy[i],xx[i]].clip(.02)).max(2)>1.02; print('  ',n,'part',k,'now',int(s.sum()),'spot',np.round(tx[yy[i],xx[i]],2),'too light for it',int(over.any(1).sum()))
    for key,arr,ty in (('TEXCOORD_0',TT,'<f4'),('COLOR_0',CC,'u1')): a=J['accessors'][A[key]]; v=J['bufferViews'][a['bufferView']]; o=bo+v.get('byteOffset',0)+a.get('byteOffset',0); d=arr.astype(ty).tobytes(); b[o:o+len(d)]=d
    open(f'{SRC}/r_{n}.glb','wb').write(b); open(f'{SRC}/r_{n}.js','w').write('window.GLBS=window.GLBS||{};window.GLBS.r_'+n+'="'+base64.b64encode(bytes(b)).decode()+'";')
    print(n,'made surfaces',len(fl),'moved to another part',int((~keep).sum()),'parts',np.bincount(new,minlength=5))
