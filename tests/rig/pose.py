# pose.py : a rider's skin in any pose of limbs.js, drawn with its own picture, from any side (numpy + z-buffer)
import sys,struct,json,io,numpy as np,cv2
from PIL import Image
CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
PAR=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15]
def load(f):
    b=open(f,'rb').read(); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+L]); B=b[28+L:]
    def rd(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; return np.frombuffer(B,CT[a['componentType']],a['count']*NC[a['type']],v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']]).copy()
    pr=J['meshes'][0]['primitives'][0]; A=pr['attributes']; I=rd(pr['indices']).reshape(-1,3).astype(int); D={k:rd(A[k]) for k in A}
    JP=np.linalg.inv(rd(J['skins'][0]['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1))[:,:3,3]
    im=J['images'][J['textures'][J['materials'][pr['material']]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']] if 'pbrMetallicRoughness' in J['materials'][pr['material']] and 'baseColorTexture' in J['materials'][pr['material']]['pbrMetallicRoughness'] else J['images'][0]
    v=J['bufferViews'][im['bufferView']]; o=v.get('byteOffset',0); tex=np.array(Image.open(io.BytesIO(B[o:o+v['byteLength']])).convert('RGB'))
    W=D['WEIGHTS_0'].astype(float); W/=W.sum(1,keepdims=True); D['W']=W
    return I,D,JP,tex
def E(r): # YXZ
    x,y,z=r; cx,sx,cy,sy,cz,sz=np.cos(x),np.sin(x),np.cos(y),np.sin(y),np.cos(z),np.sin(z)
    return np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])@np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])
un=lambda v:v/(np.linalg.norm(v)+1e-12)
def AA(a,t): a=un(a); K=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]); return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
def bones(JP,p):
    R=[np.eye(3)]*17; z=(0,0,0)
    for i,k in enumerate(('pelvis','spine','chest','head','hair')): R[i]=(R[PAR[i]] if PAR[i]>=0 else np.eye(3))@E(p.get(k,z))
    for L,(u,f,h,s,hg) in dict(aL=(5,6,7,2,(-1,0,0)),aR=(8,9,10,2,(-1,0,0)),lL=(11,12,13,0,(1,0,0)),lR=(14,15,16,0,(1,0,0))).items():
        hg=np.array(hg,float); d=un(JP[f]-JP[u]); g=un(JP[h]-JP[f]); n=np.cross(d,g)
        if np.linalg.norm(n)<.12: n=hg-d*d@hg
        n=un(n); a0=np.arctan2(np.cross(d,g)@n,d@g); M=np.stack([d,n,np.cross(d,n)],1).T
        b1=un(np.array(p.get(L+'u',d),float)); b2=un(np.array(p.get(L+'f',g),float)); b3=np.cross(b1,b2); sn=np.linalg.norm(b3); a1=hg-b1*(b1@hg)
        if a1@a1<1e-4: a1=np.array([0,0,1.])-b1*b1[2]
        a1=un(a1); w=min(1,max(0,(sn-.1)/.35)); b3=b3/sn if sn>1e-4 else b3
        if w<1: b3=b3*w+a1*(1-w)*(-1 if b3@a1<-.2 and w>0 else 1); b3=un(b3-b1*(b3@b1))
        m1=np.stack([b1,b3,np.cross(b1,b3)],1); R[u]=R[s]@m1@M; ang=np.arctan2(np.cross(b1,b2)@b3,b1@b2); R[f]=AA(R[s]@b3,ang-a0)@R[u]; R[h]=R[f]@E(p.get({7:'handL',10:'handR',13:'footL',16:'footR'}[h],z))
    T=[None]*17
    for i in range(17): T[i]=JP[0] if i==0 else T[PAR[i]]+R[PAR[i]]@(JP[i]-JP[PAR[i]])
    return np.array(R),np.array(T)
def skin(D,JP,p):
    R,T=bones(JP,p); P=D['POSITION'].astype(float); N=D['NORMAL'].astype(float); o=np.zeros_like(P); n=np.zeros_like(P)
    for k in range(4):
        j=D['JOINTS_0'][:,k].astype(int); w=D['W'][:,k:k+1]; o+=w*(np.einsum('nij,nj->ni',R[j],P-JP[j])+T[j]); n+=w*np.einsum('nij,nj->ni',R[j],N)
    return o,n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-9)
def both(d):
    o=dict(d)
    for k,v in d.items():
        if k[:2] in('aL','lL'): o[k[0]+'R'+k[2]]=(-v[0],v[1],v[2])
        elif k.endswith('L') and k[:4] in('hand','foot'): o[k[:-1]+'R']=(v[0],-v[1],-v[2])
    return o
UP=both(dict(spine=(-.08,0,0),chest=(-.1,0,0),head=(-.2,0,0),aLu=(.58,.78,.12),aLf=(.12,1,.16)))
def rot(ry,rx): a,b=np.radians(rx),np.radians(ry); return np.array([[1,0,0],[0,np.cos(a),-np.sin(a)],[0,np.sin(a),np.cos(a)]])@np.array([[np.cos(b),0,np.sin(b)],[0,1,0],[-np.sin(b),0,np.cos(b)]])
def draw(P,N,I,D,tex,ry,rx,c,rad,S,mark=None,bg=(150,120,90),cull=False):
    """orthographic; mark: colour per triangle (n,3) or nan"""
    M=rot(ry,rx); V=(P-c)@M.T; Q=N@M.T; px=np.stack([S/2+V[:,0]*S/2/rad,S/2-V[:,1]*S/2/rad],1); z=V[:,2]; zb=np.full((S,S),-1e9); im=np.empty((S,S,3),np.uint8); im[:]=bg; H,W_=tex.shape[:2]; T=D['TEXCOORD_0']; C=D.get('COLOR_0'); 
    if C is not None: C=C[:,:3].astype(float); C=C/(65535 if D['COLOR_0'].dtype==np.uint16 else 255 if D['COLOR_0'].dtype==np.uint8 else 1)
    A=px[I]; lo=np.floor(A.min(1)).astype(int); hi=np.ceil(A.max(1)).astype(int); ok=(hi[:,0]>=0)&(hi[:,1]>=0)&(lo[:,0]<S)&(lo[:,1]<S)
    l=np.array([.35,.5,.8]); l/=np.linalg.norm(l)
    for t in np.nonzero(ok)[0]:
        a,b,c_=A[t]; de=(b[0]-a[0])*(c_[1]-a[1])-(b[1]-a[1])*(c_[0]-a[0])
        if abs(de)<1e-9: continue
        if cull and de>0: continue
        x0,y0=max(lo[t,0],0),max(lo[t,1],0); x1,y1=min(hi[t,0]+1,S),min(hi[t,1]+1,S)
        X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5); w1=((X-a[0])*(c_[1]-a[1])-(Y-a[1])*(c_[0]-a[0]))/de; w2=((b[0]-a[0])*(Y-a[1])-(b[1]-a[1])*(X-a[0]))/de; w0=1-w1-w2; m=(w0>=-1e-6)&(w1>=-1e-6)&(w2>=-1e-6)
        if not m.any(): continue
        i=I[t]; zz=w0*z[i[0]]+w1*z[i[1]]+w2*z[i[2]]; s=zb[y0:y1,x0:x1]; m&=zz>s
        if not m.any(): continue
        s[m]=zz[m]; W=np.stack([w0[m],w1[m],w2[m]],1); uv=W@T[i]; col=tex[np.clip((uv[:,1]*H).astype(int),0,H-1),np.clip((uv[:,0]*W_).astype(int),0,W_-1)].astype(float)
        if C is not None: col*=np.sqrt(np.clip(W@C[i],0,1))
        n=W@Q[i]; 
        if de>0: n=-n*0+n # back faces keep their normal, so they show as dark or odd
        sh=.45+.55*np.clip(n@l,0,1); col*=sh[:,None]
        if mark is not None and mark[t,0]>=0: col=col*.45+mark[t]*.55
        im[y0:y1,x0:x1][m]=np.clip(col,0,255).astype(np.uint8)
    return im,zb
if __name__=='__main__':
    d,out,*names=sys.argv[1:]; rows=[]
    for n in names:
        I,D,JP,tex=load(f'{d}/r_{n}.glb'); P,N=skin(D,JP,UP); c=np.array([0,JP[2][1]+.05,JP[2][2]]); 
        rows.append(np.hstack([draw(P,N,I,D,tex,a,b,c,.62,520)[0] for a,b in((0,0),(50,0),(-50,0),(180,0))]))
    cv2.imwrite(out,cv2.cvtColor(np.vstack(rows),cv2.COLOR_RGB2BGR),[1,90])
