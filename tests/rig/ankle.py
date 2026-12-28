# ankle.py IN OUT : between trouser hem and shoe (Matilde, Agostinho). The old skin ended there in teeth, and one looked past it into the empty leg. Those teeth are now only drawn sitting;
# standing, a smooth piece of leg (Agostinho: a dark sock) runs from the ankle up into the trousers.
import sys,os; from kn2 import *; from hb import hipsbin; from rebin import rebin; import tailor as TL
SPEC=dict(matilde=dict(at=-1.253,rows=[(-1.262,-.0015),(-1.254,.0006),(-1.247,.0011),(-1.240,.0013),(-1.232,.0014),(-1.222,.0014),(-1.200,.0012),(-1.165,.0015)],cut=-1.229,col=None),
          agostinho=dict(at=-1.308,rows=[(-1.344,-.005),(-1.330,-.001),(-1.318,.0014),(-1.300,.0020),(-1.275,.0022),(-1.245,.002)],cut=-1.345,col=(60,55,48)))
def main(n,src,dst):
    os.makedirs(dst,exist_ok=True); s=SPEC.get(n); I,D,JP,tex,rm,P,N,R,T,o=hipsbin(n,src); a,b=[int(v) for v in open(f'{src}/ab_{n}.txt').read().split()]; nI=len(I)
    if s is None: open(f'{dst}/r_{n}.bin','wb').write(open(f'{src}/r_{n}.bin','rb').read()); open(f'{dst}/ab_{n}.txt','w').write(f'{a} {b}'); return
    H=tex.shape[0]; dom=o['dom']; D=dict(D); soft=cv2.GaussianBlur(tex.astype('f4'),(0,0),3.); px=np.clip((D['TEXCOORD_0'][I].mean(1)*H).astype(int),0,H-1); cl=rm[px[:,1],px[:,0]]; tc=soft[px[:,1],px[:,0]]*D['COLOR_0'][I].mean(1)[:,:3]/255.; yy=P[I][:,:,1]; num=np.arange(nI); body=(num>=a)&(num<nI-b); bad=np.zeros(nI,bool)
    us=np.zeros((H,H),np.uint8)
    for q in np.round((D['TEXCOORD_0'][I[np.isin(dom,(5,6,8,9))[I].all(1)]]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(us,q,1,cv2.LINE_8,4)
    S=28; x0,y0,sd,mn,_=TL.patch(tex,rm,us,0,S,.25); pc=np.percentile(tex[y0:y0+S,x0:x0+S].reshape(-1,3),50,0).astype(float); L=S-8; mm=1.35e-3; A=48; ph=np.linspace(-np.pi,np.pi,A+1); add={k:[] for k in D}; Fs=[]; nv=len(P)
    for shin,foot in((12,13),(15,16)):
        leg=np.isin(dom,(shin,foot))[I].all(1)&body; skin=leg&(cl==0)
        def ring(y):          # the leg cut across at this height: distance from its middle and colour, for each direction
            q=skin&(yy.min(1)<y)&(yy.max(1)>=y); f=P[I[q]]; seg=[]; k=[]
            for t,c in zip(f,tc[q]):
                w=[t[i]+(t[j]-t[i])*(y-t[i,1])/(t[j,1]-t[i,1]) for i,j in((0,1),(1,2),(2,0)) if (t[i,1]<y)!=(t[j,1]<y)]
                if len(w)==2: seg+=[w[0]*(1-g)+w[1]*g for g in(0,.25,.5,.75,1)]; k+=[c]*5
            if len(seg)<100: return None
            return np.array(seg)[:,[0,2]],np.array(k)
        rg_=ring(s['at'])
        if rg_ is None: c,r1,co=c*[-1,1],r1[::-1],co[::-1]; print(n,shin,'like the other leg')
        else: q,k=rg_; c=(q.min(0)+q.max(0))/2
        def prof(q,c,k=None):
            an=np.arctan2(q[:,0]-c[0],q[:,1]-c[1]); r=np.hypot(*(q-c).T); d=(ph[:,None]-an[None]+np.pi)%(2*np.pi)-np.pi; w=np.exp(-(d/.16)**2)+1e-9; big=np.exp((r-r.max())*160); w2=w*big; r_=(w2*r).sum(1)/w2.sum(1); w3=np.exp(-(d/.35)**2)+1e-9; return r_,None if k is None else (w3@k)/w3.sum(1)[:,None]
        if rg_ is not None: r1,co=prof(q,c,k)
        print(n,shin,'middle',c.round(3),'radius %.3f to %.3f'%(r1.min(),r1.max()),'colour',co.mean(0).round())
        bad|=leg&np.isin(cl,(0,2))&(yy.max(1)>s['cut']); ys=np.array([v for v,_ in s['rows']]); of=np.array([v for _,v in s['rows']]); m=len(ys)
        rad=r1[None]+of[:,None]
        if s['col'] is None and rg_ is not None:          # bare skin: the lowest rows lie exactly on the old leg, further up the piece rounds off
            for j in range(6):
                q_=ring(ys[j]); 
                if q_ is None: print('no ring at',ys[j]); continue
                an=np.arctan2(q_[0][:,0]-c[0],q_[0][:,1]-c[1]); rr=np.hypot(*(q_[0]-c).T); d=(ph[:,None]-an[None]+np.pi)%(2*np.pi)-np.pi; w=np.exp(-(d/.06)**2)+1e-9; ex=(w*rr).sum(1)/w.sum(1)+(-.0008,.0006,.0011,.0013,.0014,.0014)[j]; k_=(1,1,1,1,.7,.35)[j]; rad[j]=ex*k_+rad[j]*(1-k_)
        X=c[0]+rad*np.sin(ph)[None]; Z=c[1]+rad*np.cos(ph)[None]; Y=np.repeat(ys[:,None],A+1,1); p=np.stack([X,Y,Z],-1).reshape(-1,3); nn=np.stack([np.sin(ph),0*ph,np.cos(ph)],-1); nn/=np.linalg.norm(nn,axis=1,keepdims=True); nn=np.tile(nn,(m,1))
        from scipy.spatial import cKDTree
        ov=np.unique(I[skin if skin.sum()>200 else leg]); W0=np.zeros((len(ov),17)); np.put_along_axis(W0,D['JOINTS_0'][ov].astype(int),0,1); [np.add.at(W0,(np.arange(len(ov)),D['JOINTS_0'][ov][:,j].astype(int)),D['W'][ov][:,j]) for j in range(4)]; dd,ii=cKDTree(P[ov]).query(p,k=8 if s['col'] else 4); w=1/np.maximum(dd,1e-4); W=(W0[ii]*w[...,None]).sum(1)/w.sum(1)[:,None]; g=np.clip((p[:,1]-(ys[1] if s['col'] else -1.229))/(.05 if s['col'] else .03),0,1); g=(g*g*(3-2*g))[:,None]; to=np.zeros(17); to[shin]=1; W=W*(1-g)+to*g; W/=W.sum(1,keepdims=True)
        if s['col'] is None: q_=N[ov]; q_=(q_[ii]*w[...,None]).sum(1); q_/=np.maximum(np.linalg.norm(q_,axis=1,keepdims=True),1e-6); g2=np.clip((p[:,1]+1.24)/.03,0,1)[:,None]; nn=q_*(1-g2)+nn*g2; nn/=np.linalg.norm(nn,axis=1,keepdims=True)
        rs,ns=TL.skinw(p,W,R,T,JP,nn); oo=np.argsort(-W,1)[:,:4]; w4=np.take_along_axis(W,oo,1); w4/=w4.sum(1,keepdims=True)
        base=np.repeat((co if s['col'] is None else np.tile(np.array(s['col'],float),(A+1,1)))[None],m,0); sh=np.interp(ys,[s['cut']+.006,s['cut']+.034],[1,.62]) if s['col'] is None else np.interp(ys,[-1.335,-1.315,-1.29,-1.25],[.6,1,.95,.6]); r_=np.clip(base*sh[:,None,None]/pc,0,1).reshape(-1,3)
        uv=np.stack([x0+4+TL.tri((np.tile(ph,m)*.05+1)/mm,L),y0+4+TL.tri((p[:,1]+3)/mm,L)],1)/H; col=np.full((len(p),D['COLOR_0'].shape[1]),255.); col[:,:3]=np.round(r_*255)
        new=dict(POSITION=rs,NORMAL=ns,TEXCOORD_0=uv,JOINTS_0=oo,WEIGHTS_0=w4,W=w4,COLOR_0=col)
        for k_ in D: add[k_].append(np.asarray(new.get(k_,np.zeros((len(p),D[k_].shape[1]))),float))
        g_=np.arange(m*(A+1)).reshape(m,A+1); f=np.concatenate([np.stack([g_[:-1,:-1],g_[:-1,1:],g_[1:,1:]],-1).reshape(-1,3),np.stack([g_[:-1,:-1],g_[1:,1:],g_[1:,:-1]],-1).reshape(-1,3)]); e=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]); 
        if (e*nn[f[:,0]]).sum(1).mean()<0: f=f[:,::-1]
        Fs.append(f+nv); nv+=len(p)
    D2={k:np.concatenate([D[k].astype(float)]+add[k]) for k in D}; D2['JOINTS_0']=D2['JOINTS_0'].astype(int); D2['COLOR_0']=np.clip(np.round(D2['COLOR_0']),0,255).astype(np.uint8)
    head=np.concatenate([I[:a],I[bad]]); mid=I[body&~bad]; tl=np.concatenate([I[nI-b:]]+Fs); print(n,'teeth only sitting now',int(bad.sum()),'corners',rebin(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin',np.concatenate([head,mid,tl]).astype(np.int64),D2)); open(f'{dst}/ab_{n}.txt','w').write(f'{len(head)} {len(tl)}')
if __name__=='__main__':
    for n in(sys.argv[3].split(',') if len(sys.argv)>3 else('matilde','agostinho','ricardo','tomas')): main(n,*sys.argv[1:3])
