import json,base64,numpy as np
from PIL import Image, ImageFilter
rng=np.random.default_rng(7)
L=lambda f:(lambda d:json.loads(d) if isinstance(d,str) else d)(json.load(open(f)))
d=L('/tmp/bake.json'); col=L('/tmp/bake2.json'); W,H,n,f=d['W'],d['H'],d['near'],d['far']; R=np.array(d['R'])
def vnoise(sc):
    g=rng.random((int(H/sc)+3,int(W/sc)+3)); return np.asarray(Image.fromarray((g*255).astype(np.uint8)).resize((W,H),Image.BICUBIC)).astype(float)/255
P=[];C=[];vis=[]
for o,c in zip(d['out'],col):
    b=np.frombuffer(base64.b64decode(o['d']),np.uint8).reshape(H,W,4).astype(float)/255
    z=(b*np.array([255/256/256**3,255/256/256**2,255/256/256,255/256])).sum(2); vz=2*f*n/(f+n-(z*2-1)*(f-n))
    rgb=np.frombuffer(base64.b64decode(c),np.uint8).reshape(H,W,4)[:,:,:3].astype(float)
    M=np.array(o['m']).reshape(4,4).T; PI=np.array(o['p']).reshape(4,4).T
    X,Y=np.meshgrid((np.arange(W)+.5)/W*2-1,(np.arange(H)+.5)/H*2-1)
    v=np.stack([X*PI[0,0],Y*PI[1,1],-np.ones_like(X)],2); wd=v@M[:3,:3].T   # per metre of view depth
    dome=vz>1500; land=(rgb[:,:,0]-rgb[:,:,2])>6
    wy=wd[:,:,1]*vz+M[1,3]; dist=vz*np.linalg.norm(v,axis=2); el=np.degrees(np.arcsin(wd[:,:,1]/np.linalg.norm(wd,axis=2)))
    ship=(o['a']<-0.5)&(vz<400)
    geo=(~dome)&(wy>R[1]+2.5)&(vz>60)&(~ship); az=np.degrees(np.arctan2(wd[:,:,2],wd[:,:,0]))
    top=np.where(dome&land,el,0).max(0)  # ridge per column
    k=np.clip(el/np.maximum(top[None,:],3),0,1)
    cl=vnoise(26)*vnoise(9); cl=np.clip((cl-0.17)*4.6,0.02,1.6)
    near=np.clip((vz-70)/110,0,1); green=(rgb[:,:,1]>rgb[:,:,0]*1.0)&(rgb.sum(2)<330); geo=geo&((vz>215)|green)
    w=np.where(geo,(0.16+0.84*near)*(1.15-0.045*np.clip(el,0,16)),np.where(dome&(el>0.15)&(el<9.5),np.exp(-el/3.2)*1.5*np.where(land|(el<3.0),1,0.0),0))*cl
    bad=dome&(el>9.5); w[bad]=0
    def pick(n_):
        p=(w/w.sum()).ravel(); i=rng.choice(W*H,n_,replace=False,p=p); return i//W,i%W
    def add(yy,xx,kind):
        for y,x,k_ in zip(yy,xx,kind):
            D=min(vz[y,x]*0.985-0.6,1690); p=M[:3,3]+wd[y,x]*D; P.append(p-R)
            C.append(k_)
    N=1000 if o['a']>0 else (1050 if o['a']>-0.3 else 300)
    yy,xx=pick(N); add(yy,xx,rng.choice([1,2,3,4],N,p=[.50,.38,.08,.04]))
    # roads: chains of street lamps climbing in long bends
    for r in range(34 if o['a']>-0.3 else 7):
        (y,),(x,)=pick(1); dr=rng.choice([-1,1]); sl=rng.uniform(.04,.22)
        x,y=float(x),float(y); L_=rng.integers(12,42)
        for s in range(L_):
            xi,yi=int(x),int(y)
            if not(0<=xi<W and 0<=yi<H) or w[yi,xi]<=0: break
            add([yi],[xi],[0]); st=np.clip(1500/vz[yi,xi],3.2,9)*rng.uniform(.85,1.15)
            x+=dr*st; y+=sl*st+rng.uniform(-.3,.3)
            if rng.random()<.05: dr=-dr
P=np.array(P); C=np.array(C); print(len(P), np.bincount(C), P.min(0).round(),P.max(0).round())
q=np.round(P*16).clip(-32767,32767)
# distance up to 1690 m *16 = 27040 ok
a=np.zeros((len(P),4),np.int16); a[:,:3]=q; a[:,3]=C
open('/tmp/bay.b64','w').write(base64.b64encode(a.tobytes()).decode()); print(len(open('/tmp/bay.b64').read()))
