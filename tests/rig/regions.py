# regions.py RIGGED_DIR OUT_DIR [names] : which part of a rider's picture is top (1), trousers or skirt (2), shoes (3), hair (4); 0 stays as it is (skin, face, socks, blouse).
# The wardrobe colours only these parts. Judged on the body itself (place, bone, colour), then cleaned over neighbours on the body, so a patch cannot jump from a sleeve to a bare arm.
import sys,struct,json,io,os,numpy as np,cv2
from PIL import Image
from scipy import ndimage as nd, sparse
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
SRC,OUT=sys.argv[1],sys.argv[2]; NAMES=sys.argv[3:] or ['sofia','ricardo','matilde','agostinho','tomas','amelia']
MS=1024; CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
PEL,SPI,CHE,HEA,HAI,UAL,FAL,HAL,UAR,FAR,HAR,THL,SHL,FOL,THR,SHR,FOR=range(17)
def load(n):
    b=open(f'{SRC}/r_{n}.glb','rb').read(); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+L]); B=b[28+L:]
    def rd(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; return np.frombuffer(B,CT[a['componentType']],a['count']*NC[a['type']],v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']])
    A=J['meshes'][0]['primitives'][0]; I=rd(A['indices']).reshape(-1,3).astype(int); A=A['attributes']; P=rd(A['POSITION']); T=rd(A['TEXCOORD_0'])%1; Js=rd(A['JOINTS_0']); W=rd(A['WEIGHTS_0'])
    v=J['bufferViews'][J['images'][0]['bufferView']]; o=v.get('byteOffset',0); tx=np.array(Image.open(io.BytesIO(B[o:o+v['byteLength']])).convert('RGB').resize((MS,MS),Image.BOX))
    tid=np.full((MS,MS),-1,np.int32); px=np.round(T[I]*MS*16-8).astype(np.int32)
    for k,t in enumerate(px):
        if 4<(t.max(0)-t.min(0)).max()<=MS*8:       # surfaces made by rig.py all point at one spot: not part of the picture
            cv2.fillConvexPoly(tid,t,k,cv2.LINE_8,4)
    ok=tid>=0; ys,xs=np.nonzero(ok); t=tid[ok]; uv=T[I[t]]*MS-.5; a,v0,v1=uv[:,0],uv[:,1]-uv[:,0],uv[:,2]-uv[:,0]; v2=np.stack([xs,ys],1)-a; X=lambda p,q:p[:,0]*q[:,1]-q[:,0]*p[:,1]; d=X(v0,v1); d=np.where(np.abs(d)<1e-6,1e-6,d)
    s,g=(X(v2,v1)/d).clip(0,1)[:,None],(X(v0,v2)/d).clip(0,1)[:,None]; C=P[I[t]]; Q=C[:,0]*(1-s-g)+C[:,1]*s+C[:,2]*g; N=np.cross(C[:,1]-C[:,0],C[:,2]-C[:,0]); N=N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-9)
    F=Js[np.arange(len(Js)),W.argmax(1)][I[t]][np.arange(len(t)),np.linalg.norm(C-Q[:,None],axis=2).argmin(1)]
    return ok,ys,xs,Q,N,F,tx
IN=lambda F,*k:np.isin(F,k)
def judge(n,Q,F,tx,ys,xs):
    L,a,b=np.moveaxis(cv2.cvtColor(cv2.bilateralFilter(tx,5,25,3),cv2.COLOR_RGB2LAB)[ys,xs].astype(int),1,0); x,y,z=Q.T; ax=np.abs(x); r=np.zeros(len(x),np.uint8)
    skin=(a>=136)&(L>45); body=IN(F,PEL,SPI,CHE); leg=IN(F,THL,THR,SHL,SHR); foot=IN(F,FOL,FOR); arm=IN(F,UAL,UAR); fore=IN(F,FAL,FAR); hand=IN(F,HAL,HAR); head=IN(F,HEA,HAI)
    face=(z>-.085)&((ax/(.082 if n=='ricardo' else .098))**2+((y-.70)/.17)**2<1)
    if n=='sofia':
        w=b-128+(a-128); cl=(w<21)&(L>95)&~skin&~hand&~fore&~foot&~(head&(y>.6))&~(IN(F,SHL,SHR)&(y<-.45))&~(arm&(y<.33)); r[cl]=2; r[cl&(y>.05)]=1
        r[(IN(F,SPI,CHE,HEA,HAI,UAL,UAR))&(y>.2)&(L<112)&~face]=4; R,G,B=[tx[ys,xs][:,i].astype(int) for i in range(3)]; r[foot&((R-B<68)|(np.maximum(R,G)<128)|((R-B>.53*R)&(R<190))|(y<-.915))]=3; return r
    if n in ('ricardo','matilde','agostinho','tomas'):
        if n=='tomas': top=(a<125); 
        elif n=='matilde': top=(b<136)&(L>120)
        elif n=='agostinho': top=(b<140)&(L>125)|((b<147)&(L>105)&(a<135)&(y>.40))
        else: top=(b<140)&(L>125)
        neck={'ricardo':.60,'matilde':.50,'agostinho':.585,'tomas':.56}[n]
        r[(IN(F,SPI,CHE)|arm|(head&(y<neck+.03)))&~skin&(y<neck+.03)&(top|((y<neck-.13)&~arm))]=1
        r[arm&top&~skin&(y>.0)]=1; r[IN(F,SPI,CHE)&(y<neck-.26)&(y>-.05)]=1; r[head&(y>neck-.09)&(z>-.055)]=0   # a beard is not a collar
        low=(IN(F,PEL,THL,THR)|(IN(F,SPI)&(y<-.05)))&~skin; r[low]=2; r[low&top&(y>(-.37 if n=='ricardo' else -.30))&~(IN(F,THL,THR)&(y<-.2))]=1; r[IN(F,PEL,SPI)&(y>{'ricardo':-.13,'matilde':-.13,'agostinho':-.17,'tomas':-.06}[n])&(y<.1)]=1
        if n in ('matilde','agostinho'): r[IN(F,SHL,SHR)&~skin&(y>-.79)]=2; r[leg&(L<45)&(y>-.79)]=2; r[foot&(y>-.74 if n=='matilde' else y>-.785)&~skin&(b>136)]=2
        else: r[IN(F,SHL,SHR)&~skin&(y>-.42)&(L>25)]=2
        if n=='ricardo': r[foot&(y<-.755)&~((L>125)&(y>-.875))]=3
        elif n=='matilde': r[foot&(y<-.755)&~skin]=3; r[foot&(y<-.84)]=3
        elif n=='agostinho': r[foot&(y<-.79)&((a>131)|(y<-.82))]=3
        else: r[foot&(y<-.745)&~skin]=3; r[foot&(y<-.82)]=3
    if n=='amelia':
        nav=(b<122)&(L<130); r[(body|arm|fore|hand|(head&(y<.6)))&~skin&nav]=1; r[(body|arm|fore)&(L<60)&~skin&(y>.12)&(ax>.055)]=1; sk=(IN(F,PEL,THL,THR,SHL,SHR)|(body&(y<.16)&(z>-.02)&(ax<.11)&(r!=1)))&~skin&(b>=121)&(L<120); r[sk]=2; r[(leg&~skin&(L<120))|(IN(F,PEL)&(y<-.24))]=2
        r[foot&(y<-.775)&~skin]=3; r[foot&(y<-.90)]=3
    if n=='agostinho': h=head&(a<136)&(L>45)&(y>.60)&~face; h&=~((z>-.09)&(y<.735)); h&=~((y<.62))
    elif n=='amelia': h=(head|IN(F,CHE))&(a<135)&(L>60)&(y>.63)&~((z>-.10)&(y<.76)&(ax<.12))&~face
    elif n=='matilde': h=(head|IN(F,SPI,CHE))&(((L<92)&(a<140))|((L<122)&(y>.79)))&(y>.40)&~((z>-.085)&((ax/.085)**2+((y-.69)/.135)**2<1))&~((z>-.12)&(y<.66)); h&=(y>.60)|(z<-.17)
    else: h=head&(L<100)&(a<139)&(y>.63)&~face&~((z>-.085)&(y<.735))
    r[h]=4; return r
def clean(r,Q,N,F):
    k=np.hstack([Q,N*.03]); _,nb=cKDTree(k).query(k,k=33,workers=-1)
    for _ in range(4): r=np.stack([(r[nb]==c).sum(1) for c in range(5)],1).argmax(1).astype(np.uint8)
    for lim in (400,1500):                                           # islands: a patch smaller than this joins what surrounds it
        i=np.repeat(np.arange(len(r)),12); j=nb[:,1:13].ravel(); s=r[i]==r[j]; _,lab=connected_components(sparse.coo_matrix((np.ones(s.sum()),(i[s],j[s])),shape=(len(r),)*2),directed=False); sz=np.bincount(lab); bad=sz[lab]<lim
        for _ in range(60):
            if not bad.any(): break
            q=np.nonzero(bad)[0]; v=np.stack([((r[nb[q]]==c)&~bad[nb[q]]).sum(1) for c in range(5)],1); g=v.max(1)>0; 
            if not g.any(): break
            r[q[g]]=v[g].argmax(1); bad[q[g]]=False
    for _ in range(3): r=np.stack([(r[nb]==c).sum(1) for c in range(5)],1).argmax(1).astype(np.uint8)
    return r
for n in NAMES:
    ok,ys,xs,Q,N,F,tx=load(n); r=clean(judge(n,Q,F,tx,ys,xs),Q,N,F); m=np.zeros((MS,MS),np.uint8); m[ys,xs]=r
    i=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True); m=m[i[0],i[1]]   # the gaps between the pieces take the nearest part, so no old colour shows along the seams
    Image.fromarray(m*60).save(f'{OUT}/rm_{n}.webp',lossless=True,method=6); print(n,np.bincount(r,minlength=5),os.path.getsize(f'{OUT}/rm_{n}.webp'))
