# a solid, jointed person from a photo of the front (and, when there is one, of the back and of the side), standing with the arms held away from the body
import cv2,numpy as np,json,sys,struct
from scipy.sparse import coo_matrix; from scipy.sparse.linalg import splu,cg
from scipy.spatial import Delaunay,cKDTree
from scipy.ndimage import distance_transform_edt as edt
K=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def key(im):
    f=im.astype(np.float32); b,g,r=cv2.split(f); ex=g-np.maximum(r,b); a=np.clip(1-(ex-26)/(120-26),0,1); lim=np.maximum(r,b)
    rim=cv2.dilate((a<.99).astype(np.uint8),K(4))>0; g=np.where(rim,np.minimum(g,lim*1.0),np.minimum(g,lim+30)); return np.dstack([b,g,r]).astype(np.uint8),a
def people(path):
    im=cv2.imread(path); c,a=key(im); m=(a>.5).astype(np.uint8); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,K(1)); 
    ho=1-m; n,l,s,_=cv2.connectedComponentsWithStats(ho); 
    for i in range(1,n):
        if s[i,4]<900: m[l==i]=1 # pin holes
    n,l,s,_=cv2.connectedComponentsWithStats(m); ids=[i for i in range(1,n) if s[i,4]>30000]; ids.sort(key=lambda i:s[i,0]); out=[]
    for i in ids:
        x,y,w,h=s[i,:4]; p=14; X0,Y0=max(0,x-p),max(0,y-p); X1,Y1=min(im.shape[1],x+w+p),min(im.shape[0],y+h+p); mm=(l[Y0:Y1,X0:X1]==i).astype(np.uint8); mm=cv2.morphologyEx(mm,cv2.MORPH_CLOSE,K(2)); out.append({'c':c[Y0:Y1,X0:X1],'m':mm,'o':(X0,Y0)})
    return out
def bleed(c,m,r=60): # carry the colours at the edge outwards, starting a little inside it
    core=cv2.erode(m,K(2)); d,idx=edt(core==0,return_indices=True); return c[idx[0],idx[1]]
from scipy.ndimage import gaussian_filter1d as gaussian1
def runs(row): # solid stretches along one row
    e=np.flatnonzero(np.diff(np.concatenate([[0],row,[0]]))); return list(zip(e[::2],e[1::2]))
def joints(m): # find the joints from the outline
    H,W=m.shape; ys=np.flatnonzero(m.any(1)); top,bot=ys[0],ys[-1]; h=bot-top; J={'top':top,'bot':bot}
    # armpits: the first row (from the top) where arm, body and arm are three separate stretches
    y=top+int(.16*h)
    while y<bot:
        r=[q for q in runs(m[y]) if q[1]-q[0]>.012*h]
        if len(r)>=3: break
        y+=1
    J['pit']=y; r=[q for q in runs(m[y]) if q[1]-q[0]>.012*h]; b=max(r,key=lambda q:q[1]-q[0]); J['bodyL'],J['bodyR']=b; cx=(b[0]+b[1])/2; J['cx']=cx
    w=lambda y:[q for q in runs(m[y]) if q[0]<=cx<=q[1]]
    # neck: the narrowest row between the head and the shoulders
    c=[]
    for q in range(top+int(.07*h),y-int(.02*h)):
        r=w(q)
        if r: c.append((r[0][1]-r[0][0],q))
    J['neck']=min(c)[1]; J['neckw']=min(c)[0]
    # legs: the first row below the middle where the body splits in two
    q=top+int(.42*h)
    while q<bot:
        r=[z for z in runs(m[q]) if z[1]-z[0]>.02*h and z[0]>J['bodyL']-.12*h and z[1]<J['bodyR']+.12*h]
        if len(r)==2 and r[0][1]<cx<r[1][0] and not m[min(H-1,q+int(.03*h)),int(cx)]: break
        q+=1
    J['fork']=q; return J
def build(P,back=None,side=None,opt={}):
    m=P['m']; H,W=m.shape; J=joints(m); J.update({k:int(J['top']+v*(J['bot']-J['top'])) for k,v in opt.get('JT',{}).items()}); J.update(opt.get('J',{})); h=J['bot']-J['top']; cx=J['cx']; pit=J['pit']
    # arms: everything outside the armpits, followed to the fingertips
    lab=np.zeros((H,W),np.uint8); A={}
    for s,sg in (('A',1),('B',-1)):
        ex=J['bodyR'] if sg>0 else J['bodyL']; sh=np.array([ex-sg*.022*h,pit-.055*h]) # the shoulder joint
        yy,xx=np.mgrid[0:H,0:W]; reg=np.zeros((H,W),np.uint8); below=(yy>=pit)&(m>0); n,l=cv2.connectedComponents(below.astype(np.uint8)); r=[q for q in runs(m[pit]) if q[1]-q[0]>.012*h]; q=(r[-1] if sg>0 else r[0]); arm=(l==l[pit,(q[0]+q[1])//2]); 
        pts=np.argwhere(arm)[:,::-1].astype(float); d=np.hypot(pts[:,0]-sh[0],pts[:,1]-sh[1]); tip=pts[np.argsort(d)[-200:]].mean(0); u=(tip-sh)/np.hypot(*(tip-sh)); L=np.hypot(*(tip-sh)); t=((pts-sh)@u); mid=lambda f:pts[np.abs(t-f*L)<3].mean(0); wr=mid(.765); el=mid(.42)
        A[s]={'sh':sh,'el':el,'wr':wr,'tip':tip,'arm':arm,'L':L}
    hipy=J.get('hipy',J['top']+.50*h); lw=.052*h; legs={}
    for s,sg in (('A',1),('B',-1)):
        q=min(int(J['fork']+.03*h),J['bot']-int(.12*h)); r=[z for z in runs(m[q]) if z[1]-z[0]>.02*h and (z[0]+z[1])/2*sg>cx*sg and abs((z[0]+z[1])/2-cx)<.16*h]; 
        def mid(y): z=[z for z in runs(m[int(y)]) if ((z[0]+z[1])/2-cx)*sg>0 and z[1]-z[0]>.015*h and abs((z[0]+z[1])/2-cx)<.2*h]; z=min(z,key=lambda e:abs((e[0]+e[1])/2-cx-sg*.05*h)); return (z[0]+z[1])/2
        ky=J['top']+.725*h; ay=J['top']+.935*h; kx=mid(max(ky,J['fork']+4)); ax=mid(ay); legs[s]={'hip':np.array([cx+sg*max(.045*h,abs(kx-cx)*.92),hipy]),'kn':np.array([kx,ky]),'an':np.array([ax,ay])}
    # ---- thickness: a skin blown up from the outline (Poisson), then made as thick as each part of a body is
    sc=.5; mm=cv2.resize(m,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA); Hh,Wh=mm.shape; idx=-np.ones((Hh,Wh),int); ii=np.flatnonzero(mm.ravel()); idx.ravel()[ii]=np.arange(len(ii)); 
    def solve(mask): # -lap h = 4
        ii=np.flatnonzero(mask.ravel()); id2=-np.ones(mask.size,int); id2[ii]=np.arange(len(ii)); w=mask.shape[1]; R=[];C=[];V=[]; n=len(ii)
        for dlt in (1,-1,w,-w): j=id2[ii+dlt]; k=j>=0; R.append(np.flatnonzero(k)); C.append(j[k]); V.append(-np.ones(k.sum()))
        R.append(np.arange(n));C.append(np.arange(n));V.append(np.full(n,4.)); M=coo_matrix((np.concatenate(V),(np.concatenate(R),np.concatenate(C))),shape=(n,n)).tocsc(); x=splu(M).solve(np.full(n,4.)); o=np.zeros(mask.size); o[ii]=x; return o.reshape(mask.shape)
    mm=cv2.copyMakeBorder(mm,2,2,2,2,cv2.BORDER_CONSTANT); am=np.zeros_like(m)
    for s in 'AB': am|=A[s]['arm'].astype(np.uint8)
    # arms and body are blown up apart, so neither swells the other; they are joined over the shoulder
    z0=np.sqrt(solve(mm))[2:-2,2:-2]/sc; z0=cv2.resize(z0.astype(np.float32),(W,H),interpolation=cv2.INTER_LINEAR)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); T=(yy-J['top'])/h
    nk=(J['neck']-J['top'])/h; pt=(pit-J['top'])/h
    kd=np.interp(T.ravel(),[0,nk*.5,nk-.02,nk+.012,pt-.03,pt+.03,.36,.46,.52,.60,.75,.95,1],opt.get('kd',[1.12,1.10,1.02,.80,.50,.44,.43,.45,.50,.66,.74,.80,.72])).reshape(H,W).astype(np.float32); aw=np.zeros((H,W),np.float32)
    for s,sg in (('A',1),('B',-1)):
        ex=J['bodyR'] if sg>0 else J['bodyL']; w=ss(-.028*h,.03*h,(xx-ex)*sg+(yy-pit)*.10)*(yy>J['neck']); w=np.where(yy>pit,A[s]['arm'],w*ss(J['neck'],pit-.06*h,yy)); hand=np.hypot(xx-A[s]['wr'][0],yy-A[s]['wr'][1]); u=(A[s]['tip']-A[s]['wr']); u/=np.hypot(*u); t=((xx-A[s]['wr'][0])*u[0]+(yy-A[s]['wr'][1])*u[1])/h; kk=np.where(t>-.02,.74+(.60-.74)*ss(-.02,.03,t),.74); kd=kd*(1-w)+kk*w; aw=np.maximum(aw,w)
    kd=cv2.GaussianBlur(kd,(0,0),.008*h)
    # an arm is about as thick as it is wide, also where the outline has already run into the body
    for s,sg in (('A',1),('B',-1)):
        a=A[s]; u=(a['wr']-a['sh'])/np.hypot(*(a['wr']-a['sh'])); t_=((xx-a['sh'][0])*u[0]+(yy-a['sh'][1])*u[1])/h; pp=np.abs(-(xx-a['sh'][0])*u[1]+(yy-a['sh'][1])*u[0]); sidep=((xx-cx)*sg>0); on=a['arm']; d0=edt(on)
        tb=np.linspace(-.08,.45,107); hw=[]; zm=[]; zz_=z0*kd; ssel=(aw>.45)&sidep
        t0=((pit-a['sh'][1])*u[1]+((J['bodyR'] if sg>0 else J['bodyL'])-a['sh'][0])*u[0])/h+.05
        for q in tb: k=on&(np.abs(t_-q)<.006); hw.append(d0[k].max() if k.any() and q>t0 else np.nan); k=ssel&(np.abs(t_-q)<.008); zm.append(zz_[k].max() if k.any() else np.nan)
        hw=np.array(hw); g_=np.flatnonzero(~np.isnan(hw)); hw=np.interp(tb,tb[g_],hw[g_]); hw[tb<=t0]*=1+.18*ss(0,.10,t0-tb[tb<=t0]); zm=np.array(zm); g_=np.flatnonzero(~np.isnan(zm)); zm=np.interp(tb,tb[g_],zm[g_]); f_=gaussian1(np.minimum(1.,hw*1.02/np.maximum(zm,1)),2); kd=kd*np.where(sidep,1-aw+aw*np.interp(t_.ravel(),tb,f_).reshape(H,W),1)
    zf=z0*kd; zb=z0*kd
    # ---- the line of the body seen from the side
    zc=np.interp(T.ravel(),[0,nk*.7,nk,pt-.04,pt+.04,.40,.50,.60,.73,.84,.93,1],np.array([.010,.012,.002,-.010,-.004,.004,.0,.0,.004,-.010,-.016,-.012])*h).reshape(H,W).astype(np.float32); zc=zc*(1-aw)+aw*np.interp(T.ravel(),[0,pt,.5,.7],np.array([-.01,-.012,.0,.004])*h).reshape(H,W)
    body=1-aw; g=lambda x,y,sx,sy:np.exp(-((xx-x)/sx)**2-((yy-y)/sy)**2)
    zb+=body*.026*h*(g(cx-.045*h,J['top']+.505*h,.045*h,.045*h)+g(cx+.045*h,J['top']+.505*h,.045*h,.045*h))
    if opt.get('bust'): zf+=body*opt['bust']*h*(g(cx-.042*h,J['top']+.265*h,.036*h,.034*h)+g(cx+.042*h,J['top']+.265*h,.036*h,.034*h))
    if opt.get('belly'): zf+=body*opt['belly']*h*g(cx,J['top']+.40*h,.09*h,.075*h)
    # ---- the face: brow, eye sockets, nose, cheeks, lips and chin, placed on the photo's own features
    F=opt.get('face')
    if F: # eyes (two), nose tip, mouth, chin: picture coordinates
        (ax,ay),(bx,by),(nx,ny),(mx_,my_),(qx,qy)=[(x-P['o'][0],y-P['o'][1]) for x,y in F]; e=abs(bx-ax); ex,ey=(ax+bx)/2,(ay+by)/2; u=e/62.*(h/1237.)**0; q=e
        zf+=q*(.21*g(nx,ny,.17*q,.15*q)+.13*g(nx,(ny*.62+ey*.38),.12*q,.24*q)+.05*g(nx,ey-.05*q,.11*q,.22*q)+.05*(g(nx-.17*q,ny+.02*q,.09*q,.09*q)+g(nx+.17*q,ny+.02*q,.09*q,.09*q))); zf-=q*.125*(g(ax,ay,.25*q,.15*q)+g(bx,by,.25*q,.15*q)); zf+=q*.07*g(ex,ey-.34*q,.62*q,.12*q)
        zf+=q*(.085*g(mx_,my_-.03*q,.28*q,.16*q)+.13*g(qx,qy-.10*q,.22*q,.15*q)-.05*g(mx_,(my_+qy)/2-.02*q,.25*q,.07*q))+q*.05*(g(ax-.10*q,ny-.05*q,.24*q,.2*q)+g(bx+.10*q,ny-.05*q,.24*q,.2*q))
    # ---- feet point forward
    ft=ss(.925,1.0,T)*body; zf+=ft*.105*h; zb+=ft*.012*h; zr=zc+ft*.035*h
    if side is not None: # the depth of every row is taken from the side photo
        TT,sf,sb,nose,_=side; f=np.interp(T.ravel(),TT,sf).reshape(H,W); b=np.interp(T.ravel(),TT,sb).reshape(H,W); lo=ss(.50,.60,T) if not opt.get('skirtT') else ss(opt['skirtT']-.004,opt['skirtT']+.004,T); zb0=z0*kd
        bm=(aw<.25)&(m>0); rowm=np.array([ (z0*kd)[y][bm[y]].max() if bm[y].any() else 1. for y in range(H)]); rowm=gaussian1(rowm,3)[:,None]
        dep=(f+b)/2*h; cen=(f-b)/2*h; dep=dep*(1-lo)+lo*np.minimum(dep,np.interp(T,[.5,.6,.75,.9,1],np.array([.075,.066,.052,.036,.036]))*h); cen=cen*(1-lo)+lo*(np.interp(T,[.5,.6,.75,.93,1],np.array([.0,.0,-.004,-.012,-.006]))*h)
        k=dep/np.maximum(rowm,1.); k=np.clip(k,.4,2.6); rel=zf-zb0; relb=zb-zb0*1.0; hdw=ss(nk+.02,nk-.005,T); zf=(zb0*k)*body+zb0*aw+rel*(1-.0*hdw); zb=(zb0*k)*body+zb0*aw+relb*.6; zc=cen*body+zc*aw
        zr=zc
    # ---- triangles
    cs,_=cv2.findContours(m,cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE); cont=[]; seg=[]
    for c in cs:
        c=c[:,0].astype(float)
        if len(c)<60: continue
        c=np.stack([np.convolve(np.r_[c[-3:,i],c[:,i],c[:3,i]],np.ones(7)/7,'valid') for i in (0,1)],1); out=[c[0]]; 
        for p in c[1:]:
            st=5. if any(np.hypot(*(p-A[s]['wr']))<.09*h and ((p-A[s]['wr'])@(A[s]['tip']-A[s]['wr'])>0) for s in 'AB') else 9.
            if np.hypot(*(p-out[-1]))>=st: out.append(p)
        cont.append(np.array(out))
    C=np.concatenate(cont); d=edt(m).astype(np.float32); ins=[]
    gy,gx=np.gradient(cv2.GaussianBlur(d,(0,0),1.5)); 
    for off,stp in ((3.,1),(8.,1)):
        I=np.round(C).astype(int); I[:,0]=I[:,0].clip(0,W-1); I[:,1]=I[:,1].clip(0,H-1); n=np.stack([gx[I[:,1],I[:,0]],gy[I[:,1],I[:,0]]],1); n/=np.maximum(np.hypot(n[:,0],n[:,1]),1e-3)[:,None]; p=C+n*off; J_=np.round(p).astype(int); ok=(J_[:,0]>0)&(J_[:,0]<W)&(J_[:,1]>0)&(J_[:,1]<H); p=p[ok]; J_=J_[ok]; ins.append(p[d[J_[:,1],J_[:,0]]>off*.72])
    hy=J['neck']; 
    for stp,cond in ((16,lambda x,y:y>hy),(7.5,lambda x,y:y<=hy)):
        k=0
        for y in np.arange(0,H,stp*.866):
            k+=1
            for x in np.arange((k%2)*stp/2,W,stp):
                if cond(x,y) and d[min(H-1,int(y)),min(W-1,int(x))]>max(11,stp*.8 if stp>10 else 11): ins.append(np.array([[x,y]]))
    I=np.concatenate(ins); t=cKDTree(C); I=I[t.query(I)[0]>2.2]; keep=[]; tr=cKDTree(I); dead=np.zeros(len(I),bool)
    for i in range(len(I)):
        if dead[i]: continue
        for j in tr.query_ball_point(I[i],3.0): 
            if j>i: dead[j]=True
    I=I[~dead]; V2=np.concatenate([C,I]); nc=len(C); pm=np.zeros_like(m); cv2.fillPoly(pm,[np.round(c_).astype(np.int32) for c_ in cont],1); pm|=m; D=Delaunay(V2); cen=V2[D.simplices].mean(1).round().astype(int); tri=D.simplices[pm[cen[:,1].clip(0,H-1),cen[:,0].clip(0,W-1)]>0]
    a,b,c=V2[tri[:,0]],V2[tri[:,1]],V2[tri[:,2]]; ar=(b[:,0]-a[:,0])*(c[:,1]-a[:,1])-(b[:,1]-a[:,1])*(c[:,0]-a[:,0]); tri=tri[np.abs(ar)>.5]; ar=ar[np.abs(ar)>.5]; tri[ar>0]=tri[ar>0][:,::-1].copy()  # image y runs down: this winding faces the camera
    samp=lambda M,p:cv2.remap(M.astype(np.float32),p[:,0].astype(np.float32)[None],p[:,1].astype(np.float32)[None],cv2.INTER_LINEAR)[0]
    aq=samp(aw,V2)[tri]; tri=tri[~((np.ptp(aq,axis=1)>.45)&(V2[tri][:,:,1].mean(1)>pit+.03*h))] # nothing joins a hand to the hip
    onr=np.zeros(len(V2),bool); onr[:nc]=True; zF=samp(zc,V2)+samp(zf,V2); zB=samp(zc,V2)-samp(zb,V2); zR=samp(zr,V2); zF[:nc]=zR[:nc]; zB[:nc]=zR[:nc]
    mpp=opt.get('height',1.75)/h; X=(V2[:,0]-cx)*mpp; Y=(J['bot']-V2[:,1])*mpp; Yb=Y.copy(); n=len(V2)
    # feet: seen from the front a shoe is foreshortened, so its picture is laid along the ground from the ankle to the toe; the outline of the picture becomes the edge of the sole
    TF=opt.get('foot',.942); tv=np.clip(((V2[:,1]-J['top'])/h-TF)/(1-TF),0,1); on=(tv>0)&(samp(aw,V2)<.3); fl=opt.get('flen',.108)*h; base=(1-TF)*h
    za=zF.copy(); tq=np.clip(tv/.86,0,1); zF=np.where(on,za*(1-tq)**2+(fl*tq**.85)*(1-(1-tq)**2)+tq*(1-tq)*.04*h,za); so=.017*h; Y=np.where(on,((base-so)*(1-tq**2.2)+so*np.clip((1-tv)/.14,0,1))*mpp,Y); zB=np.where(on,zB*(1-ss(0,.7,tv))+ss(0,.7,tv)*-.040*h,zB); 
    zF[:nc]=np.where(on[:nc],np.maximum(zF[:nc]*.96,-.03*h),zF[:nc]); zB[:nc]=zF[:nc]; Yb[:nc]=Y[:nc]
    pf=np.stack([X,Y,zF*mpp],1); pb=np.stack([X,Yb,zB*mpp],1)
    pos=np.concatenate([pf,pb]); I3=np.concatenate([tri,tri[:,::-1]+n]); 
    # smooth normals across the rim
    w=np.arange(2*n); w[n:n+nc]=np.arange(nc); fn=np.cross(pos[I3[:,1]]-pos[I3[:,0]],pos[I3[:,2]]-pos[I3[:,0]]); N=np.zeros((2*n,3)); 
    for k in range(3): np.add.at(N,w[I3[:,k]],fn)
    N=N[w]; N/=np.maximum(np.linalg.norm(N,axis=1),1e-9)[:,None]
    return dict(J=J,A=A,legs=legs,pos=pos,nor=N,tri=I3,uv2=V2,n=n,nc=nc,mpp=mpp,m=m,zc=zc,h=h,cx=cx,o=P['o'],zf=zf,aw=aw)
def rig(R):
    J,A,L,h,cx,mpp=R['J'],R['A'],R['legs'],R['h'],R['cx'],R['mpp']; V=R['uv2']; x,y=V[:,0],V[:,1]; NM=['hips','chest','head','armA','foreA','handA','armB','foreB','handB','legA','shinA','footA','legB','shinB','footB']; W=np.zeros((len(V),15)); rest=np.ones(len(V))
    for s,o in (('A',3),('B',6)):
        a=A[s]; sg=1 if s=='A' else -1; ex=J['bodyR'] if sg>0 else J['bodyL']; pit=J['pit']; am=cv2.dilate(a['arm'].astype(np.uint8),K(5))>0; inarm=am[y.round().astype(int).clip(0,R['m'].shape[0]-1),x.round().astype(int).clip(0,R['m'].shape[1]-1)]
        top=ss(-.045*h,.035*h,(x-ex)*sg+np.clip((pit-y),0,.1*h)*-.05)*(y>J['neck']+R.get('armtop',.01)*h); w=np.where(y>=pit,np.where(inarm,1.,0.),top)
        # just under the armpit the skin still belongs partly to the chest
        w=np.where((y>=pit)&inarm,ss(-.05*h,.02*h,((x-ex)*sg)+(y-pit)*.9),w); u1=(a['wr']-a['sh'])/np.hypot(*(a['wr']-a['sh'])); t=(x-a['sh'][0])*u1[0]+(y-a['sh'][1])*u1[1]; te=(a['el']-a['sh'])@u1; tw=(a['wr']-a['sh'])@u1
        fo=ss(te-.032*h,te+.032*h,t); ha=ss(tw-.014*h,tw+.016*h,t); W[:,o]=w*(1-fo); W[:,o+1]=w*(fo-ha).clip(0); W[:,o+2]=w*ha*fo; rest-=w
    rest=rest.clip(0); hd=ss(J['neck']+.018*h,J['neck']-.022*h,y); ch=ss(J['top']+.47*h,J['top']+.30*h,y); W[:,2]=rest*hd; W[:,1]=rest*(1-hd)*ch; low=rest*(1-hd)*(1-ch)
    skirt=R.get('skirt'); lg=ss(J['top']+.475*h,J['top']+.565*h,y) if not skirt else .55*ss(J['top']+.50*h,skirt,y)+.45*ss(skirt-2,skirt+4,y)
    sw=(.006*h+.05*h*ss(J['fork']+.01*h,J['fork']-.10*h,y)) if not skirt else np.where(y<skirt+2,.09*h,.004*h); sd=ss(-1,1,(x-cx)/sw); kn=ss(-.030*h,.030*h,y-L['A']['kn'][1]); an=ss(-.012*h,.016*h,y-L['A']['an'][1])
    if skirt: kn=np.where(y<skirt+2,0,kn)
    for s,o,q in (('A',9,sd),('B',12,1-sd)): W[:,o]=low*lg*q*(1-kn); W[:,o+1]=low*lg*q*kn*(1-an); W[:,o+2]=low*lg*q*kn*an
    W[:,0]=low*(1-lg); W=np.concatenate([W,W]); W/=W.sum(1,keepdims=True); si=np.argsort(-W,1)[:,:4]; sw_=np.take_along_axis(W,si,1); sw_/=sw_.sum(1,keepdims=True)
    P=lambda p,z=0:[round(float((p[0]-cx)*mpp),4),round(float((J['bot']-p[1])*mpp),4),round(float(z*mpp),4)]; zc=lambda p:R['zc'][int(np.clip(p[1],0,R['zc'].shape[0]-1)),int(np.clip(p[0],0,R['zc'].shape[1]-1))]
    j={'hips':P((cx,J['top']+.49*h)),'chest':P((cx,J['top']+.40*h)),'head':P((cx,J['neck']+.004*h),-.004*h)}
    for s in 'AB': j['arm'+s]=P(A[s]['sh'],zc(A[s]['sh'])); j['fore'+s]=P(A[s]['el'],zc(A[s]['el'])); j['hand'+s]=P(A[s]['wr'],zc(A[s]['wr'])); j['tip'+s]=P(A[s]['tip'],zc(A[s]['tip'])); j['leg'+s]=P(L[s]['hip']); j['shin'+s]=P(L[s]['kn'],zc(L[s]['kn'])); j['foot'+s]=P(L[s]['an'],zc(L[s]['an']))
    return NM,j,si.astype(np.uint8),(sw_*255).round().astype(np.uint8)
