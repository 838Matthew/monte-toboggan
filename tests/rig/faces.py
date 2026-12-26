"""The faces the riders pull (yelling, dizzy, laughing), from Gemini pictures of the six of them onto their own heads.
IN_DIR holds shock.jpg, dizzy.jpg and laugh.jpg, each two rows of three heads in the order below; GLB the six rigged riders as r_NAME.glb; OUT the game's textures folder (its ha_NAME.webp says what is hair).
First every picture is laid on the head it belongs to with the jaw already dropped, its colours brought to those of the head; then two more rows say where hair or beard is and how light it is, so that dyed hair stays dyed.
Writes OUT/fx_NAME.webp and a check sheet IN_DIR/out/chk_NAME.jpg. The numbers Q and FR also stand in riders.js.
python3 faces.py IN_DIR GLB OUT"""
import sys, os
IN,GLB,OUT=sys.argv[1:4]; os.makedirs(IN+'/out',exist_ok=True)
import struct,json,io,numpy as np
from PIL import Image
CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def load(n):
    b=open(f'{GLB}/r_{n}.glb','rb').read(); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+L]); bo=28+L
    def rd(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; return np.frombuffer(b,CT[a['componentType']],a['count']*NC[a['type']],bo+v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']])
    pr=J['meshes'][0]['primitives'][0]; A=pr['attributes']; I=rd(pr['indices']).reshape(-1,3).astype(int)
    v=J['bufferViews'][J['images'][0]['bufferView']]; o=bo+v.get('byteOffset',0); tx=np.asarray(Image.open(io.BytesIO(b[o:o+v['byteLength']])).convert('RGB'))
    sk=J['skins'][0]['joints']; hj=[k for k,j in enumerate(sk) if J['nodes'][j]['name']=='head'][0]
    JN,WG=rd(A['JOINTS_0']),rd(A['WEIGHTS_0']).astype(float); WG=WG/WG.max() if WG.max()>1 else WG; hw=(WG*(JN==hj)).sum(1)
    return dict(P=rd(A['POSITION']).astype(float),T=rd(A['TEXCOORD_0']).astype(float),N=rd(A['NORMAL']).astype(float),I=I,tx=tx,hw=hw,C=rd(A['COLOR_0']) if 'COLOR_0' in A else None,A=list(A))
def raster(X,Y,Z,I,S):
    # returns tri index and barycentrics per pixel, orthographic, larger Z in front
    zb=np.full((S,S),-1e9); ti=np.full((S,S),-1,int); B=np.zeros((S,S,3),'f4')
    for t,(a,b,c) in enumerate(I):
        x=X[[a,b,c]]; y=Y[[a,b,c]]; x0,x1=max(0,int(np.floor(x.min()))),min(S-1,int(np.ceil(x.max()))); y0,y1=max(0,int(np.floor(y.min()))),min(S-1,int(np.ceil(y.max())))
        if x1<x0 or y1<y0: continue
        d=(x[1]-x[0])*(y[2]-y[0])-(x[2]-x[0])*(y[1]-y[0])
        if abs(d)<1e-9: continue
        gx,gy=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5)
        w1=((gx-x[0])*(y[2]-y[0])-(x[2]-x[0])*(gy-y[0]))/d; w2=((x[1]-x[0])*(gy-y[0])-(gx-x[0])*(y[1]-y[0]))/d; w0=1-w1-w2
        m=(w0>=-1e-4)&(w1>=-1e-4)&(w2>=-1e-4)
        if not m.any(): continue
        z=w0*Z[a]+w1*Z[b]+w2*Z[c]; s=zb[y0:y1+1,x0:x1+1]; m&=z>s
        s[m]=z[m]; ti[y0:y1+1,x0:x1+1][m]=t; B[y0:y1+1,x0:x1+1][m]=np.stack([w0,w1,w2],-1)[m]
    return ti,B,zb
def samp(tx,u,v):
    H,W=tx.shape[:2]; x=(u%1)*W-.5; y=(v%1)*H-.5; x0=np.floor(x).astype(int); y0=np.floor(y).astype(int); fx=(x-x0)[...,None]; fy=(y-y0)[...,None]; g=lambda a,b: tx[b%H,a%W].astype('f4'); return (g(x0,y0)*(1-fx)+g(x0+1,y0)*fx)*(1-fy)+(g(x0,y0+1)*(1-fx)+g(x0+1,y0+1)*fx)*fy

import cv2
from scipy.ndimage import gaussian_filter as gf
S=768
HT={'sofia':.47,'ricardo':.52,'matilde':.47,'agostinho':.56,'tomas':.50,'amelia':.45}
# in the picture's own dots: the parting of the lips, the foot of the chin at rest, then the foot of the chin yelling, dizzy, laughing
Q={'sofia':(505,657,708,657,688),'ricardo':(505,668,714,668,690),'matilde':(520,677,724,677,691),'agostinho':(512,687,729,687,706),'tomas':(482,626,672,628,647),'amelia':(492,603,665,605,650)}
# the part of the picture that is laid over the face: middle x, y, half width, half height (of the face at rest)
ss=lambda a,b,x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
TOP={'sofia':290,'ricardo':300,'matilde':262,'agostinho':275,'tomas':270,'amelia':280}
E=['shock','dizzy','laugh']; order=['sofia','ricardo','matilde','agostinho','tomas','amelia']
# where each head sits in its model: middle x, y and the height the picture covers, in metres
FR={'sofia': [-0.00177, 0.748, 0.47], 'ricardo': [0.00021, 0.72336, 0.52], 'matilde': [0.00489, 0.74806, 0.47], 'agostinho': [0.00029, 0.69932, 0.56], 'tomas': [-0.00058, 0.73353, 0.5], 'amelia': [0.00036, 0.75636, 0.45]}
def frame(n): return FR[n]
def jaw(M,n):
    cx,cy,ht=frame(n); lip,chin=[cy-(q-S/2)*ht/S for q in Q[n][:2]]; P=M['P']; h=M['hw']>.6; q=P[h]; zc=(q[:,2].min()+q[:,2].max())/2
    w=ss(0,1,(lip-P[:,1])/(lip-chin))*ss(zc-.01,zc+.055,P[:,2])*(1-ss(.012,.06,chin-P[:,1]))*np.clip(M['hw']*1.6,0,1)
    return w,(lip,chin,zc)
def view(M,P,tex,yaw,fx=None,n=None,size=560):
    # turned head with a soft light; fx: function(points in the face's own frame) -> rgba
    cx,cy,ht=frame(n); a=np.radians(yaw); c,s=np.cos(a),np.sin(a); zc=np.median(P[M['hw']>.6][:,2]); X=(P[:,0]-cx)*c+(P[:,2]-zc)*s; Z=-(P[:,0]-cx)*s+(P[:,2]-zc)*c; k=size/ht
    It=M['I'][(P[M['I']][:,:,1].min(1)>cy-ht/2-.05)]; ti,B,zb=raster(X*k+size/2,(cy-P[:,1])*k+size/2,Z,It,size); m=ti>=0; tr=It[ti[m]]; b=B[m][...,None]
    uv=(M['T'][tr]*b).sum(1); col=samp(tex,uv[:,0],uv[:,1]); pb=(P[tr]*b).sum(1); nz=(M['N'][tr][:,:,2]*b[...,0]).sum(1)
    if fx is not None: r=fx(pb,nz); r[:,3]*=ss(-.03,.0,pb[:,2]-jaw(M,n)[1][2]); col=col*(1-r[:,3:])+r[:,:3]*r[:,3:]
    N=(M['N'][tr]*b).sum(1); N/=np.linalg.norm(N,axis=1)[:,None]+1e-9; L=np.array([.35,.45,.82]); L/=np.linalg.norm(L); l=.62+.46*np.clip(N@L,0,1)
    im=np.full((size,size,3),(150,160,176),'f4'); im[m]=(col*l[:,None]).clip(0,255); return im.astype('u1')

# which part of each strip is hair or beard, and how light it is there on average: rows two and three of the picture
def rows(n):
    M=load(n); cx,cy,ht=frame(n); k=S/ht; w,_=jaw(M,n); ha=np.asarray(Image.open(f'{OUT}/ha_{n}.webp').convert('L')); H=ha[:,:1024]
    fx=np.asarray(Image.open(f'{IN}/out/fx_{n}.png')).astype('f4'); A=[];Mn=[]
    for e in range(3):
        D=(Q[n][2+e]-Q[n][1])/k; P=M['P'].copy(); P[:,1]-=w*D; P[:,2]-=w*D*.18
        X=(P[:,0]-cx)*k+S/2; Y=(cy-P[:,1])*k+S/2; It=M['I'][(P[M['I']][:,:,1].min(1)>cy-ht/2-.05)]
        ti,B,zb=raster(X,Y,P[:,2],It,S); m=ti>=0; tr=It[ti[m]]; uv=(M['T'][tr]*B[m][...,None]).sum(1); a=np.zeros((S,S),'f4'); a[m]=samp(H[...,None],uv[:,0],uv[:,1])[:,0]/255
        y0=Q[n][0]-TOP[n]-6; a=a[y0:y0+512,S//2-160:S//2+160]; pic=fx[:,e*320:e*320+320,:3]; al=fx[:,e*320:e*320+320,3]/255
        l=pic@np.array([.3,.59,.11],'f4'); mx=pic.max(2); mn=pic.min(2); sat=(mx-mn)/(mx+1)
        yield e,a,pic,l,sat,al

if __name__=='__main__':
    names=order
    for n in names:
        M=load(n); cx,cy,ht=frame(n); k=S/ht; w,(lip,chin,zc)=jaw(M,n); cells=[]; row=[]
        row.append(view(M,M['P'],M['tx'],0,n=n))
        for e,ex in enumerate(E):
            D=(Q[n][2+e]-Q[n][1])/k; P=M['P'].copy(); P[:,1]-=w*D; P[:,2]-=w*D*.18
            src=Image.open(f'{IN}/{ex}.jpg').convert('RGB').resize((2304,1536),Image.LANCZOS); i=order.index(n); y,x=divmod(i,3); pic=np.asarray(src)[y*768:y*768+768,x*768:x*768+768].astype('f4')
            X=(P[:,0]-cx)*k+S/2; Y=(cy-P[:,1])*k+S/2; It=M['I'][(P[M['I']][:,:,1].min(1)>cy-ht/2-.05)]
            ti,B,zb=raster(X,Y,P[:,2],It,S); m=ti>=0; b=B[m][...,None]; tr=It[ti[m]]; uv=(M['T'][tr]*b).sum(1); ref=np.full((S,S,3),190,'f4'); ref[m]=samp(M['tx'],uv[:,0],uv[:,1]); nz=np.zeros((S,S),'f4'); nz[m]=(M['N'][tr][:,:,2]*b[...,0]).sum(1)
            # the patch: an egg over the brows, cheeks and chin, softer where the head turns away
            yc,xc=np.mgrid[0:S,0:S]; ch=Q[n][2+e]; top=Q[n][0]-TOP[n]; mid=(top+ch)/2; ry=(ch-top)/2+6; rx=SX[n] if n in (SX:={'sofia':150,'ricardo':150,'matilde':156,'agostinho':150,'tomas':146,'amelia':152}) else 150
            r=np.sqrt(((xc-S/2)/rx)**2+((yc-mid)/ry)**2); mask=(1-ss(.80,1.0,r))
            # colours of the picture brought to those of the head along the edge of the patch, and carried inwards
            ring=np.exp(-((r-.93)/.10)**2)*(nz>.25); lr=np.log((gf(ref,(6,6,0))+6)/(gf(pic,(6,6,0))+6)); lr=np.clip(lr,-.8,.8); f=np.zeros_like(lr)
            for sg,wt in ((22,1.),(70,.02),(200,.0004)): g=gf(ring,sg)[...,None]; f+=wt*gf(lr*ring[...,None],(sg,sg,0)); wsum=wt*g if sg==22 else wsum+wt*g
            f/=wsum+1e-9; out=pic*np.exp(f); rgba=np.dstack([out.clip(0,255),mask*255]).astype('u1'); cells.append(rgba)
            def fx(p,nzv,rg=rgba):
                u=(p[:,0]-cx)*k+S/2; v=(cy-p[:,1])*k+S/2; U=np.clip(u-.5,0,S-1.01); V=np.clip(v-.5,0,S-1.01); iu=U.astype(int); iv=V.astype(int); fu=(U-iu)[:,None]; fv=(V-iv)[:,None]; G=rg.astype('f4'); q=(G[iv,iu]*(1-fu)+G[iv,iu+1]*fu)*(1-fv)+(G[iv+1,iu]*(1-fu)+G[iv+1,iu+1]*fu)*fv; q[:,3]=q[:,3]/255*ss(.12,.42,nzv); return q
            row+= [view(M,P,M['tx'],0,fx,n),view(M,P,M['tx'],38,fx,n)]
            if e==0: row.append(view(M,P,M['tx'],80,fx,n))
        # one strip of three cells, only the part with a face in it
        y0=Q[n][0]-TOP[n]-6; x0,x1,y1=S//2-160,S//2+160,y0+512; A=np.hstack([c[y0:y1,x0:x1] for c in cells]); Image.fromarray(A,'RGBA').save(f'{IN}/out/fx_{n}.png'); print(n,'jaw',[round((Q[n][2+e]-Q[n][1])/k,4) for e in range(3)],'lip %.3f chin %.3f z %.3f'%(lip,chin,zc),'cell',A.shape,'max alpha at rim',[int(c[[y0,y1-1],:,3].max()) for c in cells])
        Image.fromarray(np.hstack(row)).save(f'{IN}/out/chk_{n}.jpg',quality=88)
    for n in order:
        R1=np.zeros((512,960),'f4'); R2=R1.copy(); fx=np.asarray(Image.open(f'{IN}/out/fx_{n}.png'))
        for e,a,pic,l,sat,al in rows(n):
            w=np.clip(gf(a,5)*1.7,0,1); skin=np.median(l[(al>.9)&(a<.1)])
            if n=='agostinho': h=w*(1-ss(.27,.42,gf(sat,1.2)))
            elif n=='tomas': h=w*ss(.86,.55,l/skin)*(1-ss(.55,.7,sat))
            else: h=gf(a,1.2)
            h=gf(h,.8)*(al>.004); mn=gf(l*h,14)/(gf(h,14)+1e-3); mn=np.where(gf(h,14)>.004,mn,128)
            R1[:,e*320:e*320+320]=h*255; R2[:,e*320:e*320+320]=mn
        rgb=np.vstack([fx[...,:3],np.dstack([R1]*3).clip(0,255).astype('u1'),np.dstack([R2]*3).clip(0,255).astype('u1')]); a=np.vstack([fx[...,3],np.full((1024,960),255,'u1')])
        # what is under the clear part is kept calm, so that it costs nothing
        im=Image.fromarray(np.dstack([rgb,a]),'RGBA'); im.save(f'{OUT}/fx_{n}.webp',quality=84,method=6); print(n,(R1>40).mean().round(3))
