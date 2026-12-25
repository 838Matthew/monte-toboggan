# hats.py : the wide hats: taken off the photos (a real skull and hair go under them) and put back as a crown and a brim of their own
from mk import *
# all in hundredths of the height with the hat on, from the middle of the head and from the top of the hat.  head: outline of hair and skull, left then right; hatline: under the brim on the front photo; side: the same line on the half side photo
HAT={'hatlady':dict(L=[(-4.5,6.2),(-5.0,7.4),(-5.0,9),(-5.4,11),(-6.1,13),(-6.6,14.6)],R=[(4.5,6.2),(4.9,7.4),(5.2,9),(5.7,11),(6.4,13),(6.9,14.6)],top=1.7,rows=14.6,front=[(-13,7.0),(-4.8,6.0),(-3,5.2),(0,4.9),(3,5.2),(4.8,6.0),(13,7.0)],side=[(-13,6.2),(-4.8,6.2),(-3.4,5.4),(-.5,5.8),(2.2,7.0),(4.4,9.2),(6.3,11.8),(7.6,14.8),(13,15)],back=14.4,hair=((-5.2,8.0),(-4.4,11.0)),
  tilt=20,base=8.0,Rx=5.15,Rz=6.0,H=8.0,brim=10.9,droop=.4,crown=(-3.4,3.4,.55,4.25,2.2),topt=(-3.4,3.4,1.6,5.4,-1.7),under=(-5.7,-10.4,7.4,9.6),neck=.128),
 'bucket':dict(L=[(-4.5,5.6),(-4.9,7.0),(-5.3,8.0),(-5.4,9.4),(-4.8,11.3),(-4.3,12.6),(-4.2,14.2)],R=[(4.5,5.6),(4.8,7.0),(5.6,8.0),(5.5,9.4),(4.9,11.3),(4.3,12.6),(4.3,14.2)],top=.9,rows=14.2,front=[(-13,6.4),(-4.6,5.6),(-3,4.9),(0,4.7),(3,4.9),(4.6,5.6),(13,6.4)],side=[(-13,5.4),(-4.7,5.3),(1,5.2),(2.6,6.2),(4.2,7.6),(5.4,8.6),(6.0,9.6),(5.6,11),(5.4,13.4),(13,13.6)],back=11.6,hair=((-4.7,6.6),(-4.3,7.6)),
  tilt=17,base=7.3,Rx=5.1,Rz=6.3,H=6.9,brim=8.8,droop=1.5,crown=(-3.2,3.2,.9,4.1,1.9),soft=.72,sh=(.58,.78,.89,.95,.99,1.02),topt=(-4.5,4.5,8.5,10.7,0),under=(-5.9,-8.4,8.9,10.7),neck=.142)}
def lift(w,F,B,Q): # photo without the hat; also gives back the small pictures of straw and cloth
    q=HAT[w]; o={}
    def fr(P,cx=None): m=P['m']; ys=np.flatnonzero(m.any(1)); t,h=ys[0],ys[-1]-ys[0]; r=np.flatnonzero(m[t:int(t+.12*h)].any(0)); return t,h/100.,(r[0]+r[-1])/2 if cx is None else cx
    t,u,cx=fr(F); tb,ub,cb=fr(B); ts,us,cs=fr(Q); c=F['c']; H,W=F['m'].shape; yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    def tile(P,t,u,cx,x0,x1,y0,y1,nu,nv,bend=0,turn=False,low=1.):
        a,b=np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv)); X=x0+(x1-x0)*(b if turn else a); Y=y0+(y1-y0)*(a if turn else b); Y=Y+(bend*(1-(1-low)*np.clip((b-.5)/.4,0,1)))*(X/5.)**2; return cv2.remap(P['c'],(cx+X*u).astype(np.float32),(t+Y*u).astype(np.float32),cv2.INTER_AREA if False else cv2.INTER_LINEAR)
    o['tiles']=[tile(F,t,u,cx,*q['crown'][:4],96,128,q['crown'][4],low=.25),tile(B,tb,ub,cb,*q['topt'][:4],96,128,q['topt'][4]),tile(F,t,u,cx,*q['under'],96,128,turn=True)]; o['geo']=dict(q,t=t,u=u,cx=cx)
    for k,z in enumerate(o['tiles']): z=z.astype(np.float32); f_=q.get('soft',.45); o['tiles'][k]=(z*(1-f_)+z[:,8:-8].mean(1,keepdims=True)*f_).clip(0,255).astype(np.uint8) # creases that would come round six times are calmed
    # hair colour with strands
    (hx0,hy0),(hx1,hy1)=q['hair']; hp=np.median(c[int(t+hy0*u):int(t+hy1*u),int(cx+hx0*u):int(cx+hx1*u)].reshape(-1,3),0); g=np.random.RandomState(5).randn(H,W).astype(np.float32); g=cv2.GaussianBlur(g,(0,0),1.2,sigmaY=14); g/=g.std(); hair=(hp[None,None]*(1+.10*g[...,None])).clip(0,255)
    def outline(t,u,cx,H,W,sg=1):
        L=q['L'] if sg>0 else [(-x,y) for x,y in q['R']]; R=q['R'] if sg>0 else [(-x,y) for x,y in q['L']]; y0=L[0][1]; a=np.linspace(np.pi,0,40); xl,xr=L[0][0],R[0][0]; dome=[((xl+xr)/2+(xr-xl)/2*np.cos(k),y0-(y0-q['top'])*np.sin(k)) for k in a]; po=[(cx+x*u,t+y*u) for x,y in L[::-1]+dome[1:-1]+R]; z=np.zeros((H,W),np.uint8); cv2.fillPoly(z,[np.array(po,np.int32)],1); return z
    def over(line,t,u,cx,H,W): xs=(np.arange(W)-cx)/u; e=np.interp(xs,[p[0] for p in line],[p[1] for p in line]); return ((np.arange(H)[:,None]-t)/u)<e[None]
    # front
    z=outline(t,u,cx,H,W); hd=yy<t+q['rows']*u; new=np.where(hd,z,F['m']); hat=over(q['front'],t,u,cx,H,W)&hd; w=cv2.GaussianBlur(hat.astype(np.float32),(0,0),2.5)[...,None]; base=c.copy(); known=((new>0)&~hat&(F['m']>0)).astype(np.uint8); fill=bleed(c,known); F['c']=(base*(1-w)+hair*w).astype(np.uint8); F['m'][:]=new
    F['c'][(new>0)&(~hat)&(hd)]=base[(new>0)&(~hat)&(hd)]
    # back: hair (or short hair) carried up under the hat
    Hb,Wb=B['m'].shape; yb,xb=np.mgrid[0:Hb,0:Wb].astype(np.float32); zb=outline(tb,ub,cb,Hb,Wb,1); hb=yb<tb+q['back']*ub; Yq=np.where(hb,tb+(q['back']+.2)*ub+(tb+q['back']*ub-yb)*.24,yb).astype(np.float32); cB=cv2.remap(B['c'],xb,Yq,cv2.INTER_LINEAR)
    B['c']=cB if q['back']>13 else np.where((yb<tb+(q['back']-.0)*ub)[...,None],cv2.resize(hair.astype(np.uint8),(Wb,Hb)),B['c']); B['m']=np.where(hb,zb,B['m']).astype(np.uint8)
    # half side
    Hs,Ws=Q['m'].shape; hs_=over(q['side'],ts,us,cs,Hs,Ws)&(np.arange(Hs)[:,None]<ts+15*us); kn=(~hs_&(Q['m']>0)).astype(np.uint8); hr=cv2.resize(hair.astype(np.uint8),(Ws,Hs)); wq=cv2.GaussianBlur(hs_.astype(np.float32),(0,0),2.5)[...,None]; Q['c']=(Q['c']*(1-wq)+hr*wq).astype(np.uint8); Q['m']=np.where(np.arange(Hs)[:,None]<ts+15*us,np.maximum(Q['m'],0),Q['m']).astype(np.uint8)
    if q['tilt']==20: # the deep shade between jaw and hair read as a beard once it lay on a solid head: it is lifted to the colour of the hair
        hl=cv2.cvtColor(np.uint8([[hp]]),cv2.COLOR_BGR2LAB)[0,0].astype(np.float32)
        for P_,(t_,u_,c_),sd in ((F,(t,u,cx),0),(Q,(ts,us,cs),1)):
            H_,W_=P_['m'].shape; y_,x_=np.mgrid[0:H_,0:W_].astype(np.float32); X_=(x_-c_)/u_; Y_=(y_-t_)/u_; l=cv2.cvtColor(P_['c'],cv2.COLOR_BGR2LAB).astype(np.float32); z=ss(7.5,9.,Y_)*ss(17.,15.,Y_)*(ss(2.7,3.5,np.abs(X_)) if not sd else ss(2.6,3.4,X_)); k=(z*ss(105,75,l[...,0]))[...,None]; q_=l.copy(); q_[...,0]=100-(100-l[...,0])*.42; q_[...,1:]=hl[1:]; l=l*(1-k)+q_*k; P_['c']=cv2.cvtColor(l.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
    return o
def crown(g,J,mpp,zc,rz,n=30): # points, normals, picture places (column u, tile, row v), triangles
    u=g['u']*mpp; y0=(J['bot']-(g['t']+g['base']*g['u']))*mpp; x0=(g['cx']-J['cx'])*mpp; Rx,Rz=g['Rx']*u,max(g['Rz']*u,rz); H=g['H']*u; B=g['brim']*u; d=g['droop']*u; e=.22*u
    k=lambda r,y,t,v,b=0.:(r,y,t,v,b)
    w_=g.get('sh',(.74,.90,.975,1.0,1.015,1.03))
    S=[[k(.02,H,0,.0),k(w_[0]*.6,H-.012*H,0,.10),k(w_[0],.955*H,0,.20),k(w_[1],.88*H,0,.30),k(w_[2],.76*H,0,.42),k(w_[3],.55*H,0,.60),k(1.03,.28*H,0,.80),k(1.06,.04*H,0,1.)],
       [k(1.04,.05*H,1,.0),k(1.12,.0,1,.08),k(0,-.0,1,.45,.35),k(0,-.30*d,1,.75,.72),k(0,-d,1,1.,1.)],
       [k(0,-d,1,.98,1.),k(0,-d-e*.6,2,1.,1.006),k(0,-d-e,2,1.,.995)],
       [k(0,-d-e,2,1.,.995),k(0,-.30*d-e,2,.72,.72),k(0,-e,2,.4,.35),k(1.0,-e*.5,2,0.)]]
    P=[];N=[];T=[];C=[]; th=np.radians(g['tilt']); a=np.linspace(0,2*np.pi,n+1); wv=abs((a/(2*np.pi)*6)%2-1)
    for sec in S:
        R=[]
        for r,y,t,v,b in sec: rx=r*Rx if b==0 else Rx*1.12+(B-Rx*1.12)*b; rzz=r*Rz if b==0 else Rz*1.12+(B*1.03-Rz*1.12)*b; R.append((rx,rzz,y,t,v))
        i0=len(P)
        for i,(rx,rzz,y,t,v) in enumerate(R):
            q0=R[max(i-1,0)]; q1=R[min(i+1,len(R)-1)]; dr=(q1[0]+q1[1]-q0[0]-q0[1])/2; dy=q1[2]-q0[2]
            for j,p in enumerate(a):
                P.append((rx*np.sin(p),y,rzz*np.cos(p))); nn=np.array([-dy*np.sin(p),dr,-dy*np.cos(p)]); N.append(nn/max(np.linalg.norm(nn),1e-6)); T.append((wv[j],t,v))
        for i in range(len(R)-1):
            for j in range(n): p,q,r,s=i0+i*(n+1)+j,i0+i*(n+1)+j+1,i0+(i+1)*(n+1)+j,i0+(i+1)*(n+1)+j+1; C+=[(p,r,q),(q,r,s)]
    P=np.array(P);N=np.array(N); rot=lambda V:np.stack([V[:,0],V[:,1]*np.cos(th)+V[:,2]*np.sin(th),V[:,2]*np.cos(th)-V[:,1]*np.sin(th)],1); P=rot(P)+[x0,y0,zc]; N=rot(N); C=np.array(C)
    f=np.cross(P[C[:,1]]-P[C[:,0]],P[C[:,2]]-P[C[:,0]]); bad=(f*N[C].mean(1)).sum(1)<0; C[bad]=C[bad][:,[0,2,1]]; C=C[np.linalg.norm(f,axis=1)>1e-9]; return P,N,np.array(T),C
