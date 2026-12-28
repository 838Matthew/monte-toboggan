# skirtring.py IN OUT SITTING STANDING [sofia|amelia] : one whole skirt for Sofia (and a long dark one for Amelia, under her cardigan), drawn only when she stands.
# Her dress was made sitting. Standing, the lap hung down like an apron, shorter than the sides, with stains, and the back breadth (skirt.py) showed its edges. Now one skirt goes all the way round: gathered at the waist seam, wide folds, one level hem.
# Order of the list: first what only a sitting Sofia shows (the old lap comes here), last what only a standing one shows (this skirt; the old back breadth is dropped). SITTING / STANDING = the two numbers in riders.js; the new ones are printed.
# Bones: the waist goes with the pelvis, the front and the sides with the thigh on their side, the middle of the back with the bone "skirt" that Limbs.pose swings behind the leg that is further back.
from stand import *
from rebin import rebin
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
from PIL import Image
src,dst,na,nb=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); nm=sys.argv[5] if len(sys.argv)>5 else 'sofia'; AM=nm=='amelia'; I,D,JP,tex=unbin(src); R,T=bn(JP); P,N,W,M,t=put(D,JP,R,T); H=tex.shape[0]; uv=D['TEXCOORD_0'].astype(float)
RM=np.round(np.array(Image.open('/tmp/w63/descida/textures/rm_'+nm+'.webp').convert('L').resize((H,H),0))/60).astype(int); q=np.clip((uv[I].mean(1)*H).astype(int),0,H-1); cl=RM[q[:,1],q[:,0]]; n=len(I); ax=-.17
ss=lambda a,b,x:(lambda k:k*k*(3-2*k))(np.clip((x-a)/(b-a),0,1)); at=lambda y,ys,vs:np.interp(-y,-np.array(ys),vs)
c=P[I].mean(1); mid=(np.arange(n)>=na)&(np.arange(n)<n-nb); cloth=np.isin(cl,(1,2))
TOP,HEM=(-.112,-1.03) if AM else (.052,-.695); ny,nx=(34,192) if AM else (36,256); V=np.linspace(0,1,ny)**1.15; Y=TOP+(HEM-TOP)*V; f0=np.arange(nx)/nx*2*np.pi-np.pi; fd=np.degrees(f0)
if AM: Fd=at(Y,[-.1,-.2,-.35,-.6,-1.03],[.300,.303,.292,.277,.270]); Sd=at(Y,[-.1,-.2,-.35,-.6,-1.03],[.262,.283,.300,.322,.345]); Bd=at(Y,[-.1,-.2,-.3,-.6,-1.03],[.160,.198,.212,.235,.262])
else: Fd=at(Y,[.06,.0,-.08,-.18,-.35,-.70],[.170,.181,.193,.200,.206,.216]); Sd=at(Y,[.06,.0,-.06,-.14,-.22,-.32,-.70],[.178,.208,.236,.262,.272,.282,.327]); Bd=at(Y,[.06,.0,-.08,-.18,-.30,-.70],[.090,.120,.160,.192,.205,.250])
e=2.25; s_,c_=np.abs(np.sin(f0)),np.cos(f0); r=np.stack([((s_/Sd[i])**e+(np.abs(c_)/np.where(c_>0,Fd[i],Bd[i]))**e)**(-1/e) for i in range(ny)])
hand=np.isin(D['JOINTS_0'][np.arange(len(P)),D['W'].argmax(1)][I[:,0]],(5,6,7,8,9,10))
old=np.unique(I[(mid&(cl==1)&~hand&(c[:,1]<.0)&(c[:,1]>-.46)) if AM else (mid&cloth&(c[:,1]<.09)&(c[:,1]>-.24))]); po=P[old]; fo=np.degrees(np.arctan2(po[:,0],po[:,2]-ax)); ro=np.hypot(po[:,0],po[:,2]-ax); g=r-.02
if AM:
    lim=np.full((ny,nx),9.)
    for i in range(ny):
        k=np.abs(po[:,1]-Y[i])<.02
        for j in range(nx):
            m=k&(np.abs((fo-fd[j]+180)%360-180)<6)
            if m.sum()>2: lim[i,j]=np.percentile(ro[m],8)-.009
    from scipy.ndimage import minimum_filter
    lim=minimum_filter(lim,(3,5),mode=('nearest','wrap')); r=np.minimum(r,np.where(np.abs(fd)[None]<11,9.,lim)); r=gaussian_filter(r,(1.4,1.6),mode=('nearest','wrap'))      # inside the cardigan, but over the blouse in the gap in front
else:
    for i in range(ny):
        if Y[i]<-.21: continue
        k=np.abs(po[:,1]-Y[i])<.016
        for j in range(nx):
            m=k&(np.abs((fo-fd[j]+180)%360-180)<6)
            if m.sum()>2: g[i,j]=np.percentile(ro[m],88)
    g=gaussian_filter(g,(1.5,4),mode=('nearest','wrap')); r=np.maximum(r,np.minimum(g,r+.03)+.003); r=gaussian_filter(r,(2.0,3.0),mode=('nearest','wrap'))      # over her hips and seat, never inside them
    r=np.maximum.accumulate(np.where((Y>-.25)[:,None],0,r),0)*(Y<=-.25)[:,None]+r*(Y>-.25)[:,None]; r=gaussian_filter(r,(1.5,1.0),mode=('nearest','wrap'))
# the first row is tucked in under the bodice
if AM: r[0]=r[1]-.012
else:
    k=(np.abs(po[:,1]-TOP)<.014); r0=r[0].copy()
    for j in range(nx):
        m=k&(np.abs((fo-fd[j]+180)%360-180)<7)
        if m.sum()>2: r0[j]=np.percentile(ro[m],15)-.007
    r[0]=np.minimum(gaussian_filter(r0,5,mode='wrap'),r[1]-.008); r[1]=r[1]-.001
ph=(11 if AM else 15)*f0+.75*np.sin(3*f0+.8)+.5*np.sin(5*f0); fold=np.sin(ph); fine=np.sin(62*f0+1.6*np.sin(7*f0)); am=((.0105 if AM else .0125)*ss(.10,.95,V))[:,None]; af=((0. if AM else .0026)*ss(.0,.05,V)*(1-ss(.14,.44,V)))[:,None]
rr=r+am*fold+af*fine; a_=f0+.35*am*np.cos(ph)/r; Q=np.stack([rr*np.sin(a_),np.repeat(Y[:,None],nx,1),ax+rr*np.cos(a_)],2).reshape(-1,3)
shade=((1-.20*np.clip(-fold,0,1)**2*ss(.1,.9,V)[:,None])*(1-.12*np.clip(-fine,0,1)*(af/.0026))*(1-.12*(1-ss(0,.04,V))[:,None])).reshape(-1)
ix=np.arange(ny*nx).reshape(ny,nx); jx=np.roll(ix,-1,1); A,B,C_,E=ix[:-1].ravel(),jx[:-1].ravel(),ix[1:].ravel(),jx[1:].ravel(); F=np.stack([np.stack([A,C_,E],1),np.stack([A,E,B],1)],1).reshape(-1,3)
fn=np.cross(Q[F[:,1]]-Q[F[:,0]],Q[F[:,2]]-Q[F[:,0]]); nn=np.zeros_like(Q); [np.add.at(nn,F[:,k],fn) for k in range(3)]; nn/=np.linalg.norm(nn,axis=1,keepdims=True)
if (nn*np.stack([Q[:,0],0*Q[:,0],Q[:,2]-ax],1)).sum()<0: F=F[:,::-1]; nn=-nn
kc=np.unique(I[mid&cloth&~hand&(np.abs(c[:,1]+(.14 if AM else -.055))<.105)]); d,ii=cKDTree(P[kc]).query(Q,12); w=1/(d+.006)**2; w/=w.sum(1,keepdims=True); wt=np.einsum('nk,nkj->nj',w,W[kc[ii]]); wt[:,11:18]*=.35; wt/=wt.sum(1,keepdims=True)
F1=np.tile(np.abs(fd),ny); sL=ss(-.13,.13,Q[:,0]); wl=np.zeros_like(wt); b=ss(62,165,F1); wl[:,11]=sL*(1-b); wl[:,14]=(1-sL)*(1-b); 
if AM: wl[:,11]=sL; wl[:,14]=1-sL; sh=(.45*ss(.62,.98,-Q[:,1]))[:,None]; w3=np.zeros_like(wl); w3[:,12]=sL; w3[:,15]=1-sL; wl=wl*(1-sh)+w3*sh; k=ss(.12,.38,-Q[:,1])[:,None]
else: wl[:,17]=b; k=ss(-.02,.26,-Q[:,1])[:,None]
w1=wt*(1-k)+wl*k; w1=gaussian_filter(w1.reshape(ny,nx,-1),(1,2,0),mode=('nearest','wrap','nearest')).reshape(len(Q),-1)
o=np.argsort(-w1,1)[:,:4]; ww=np.take_along_axis(w1,o,1); ww/=ww.sum(1,keepdims=True); W2=np.zeros_like(w1); np.put_along_axis(W2,o,ww,1); M2=np.einsum('nk,kij->nij',W2,R); t2=np.einsum('nk,ki->ni',W2,T-np.einsum('kij,kj->ki',R,JP[:len(R)])); rest=np.linalg.solve(M2,(Q-t2)[...,None])[...,0]; rn=np.einsum('nji,nj->ni',M2,nn); rn/=np.linalg.norm(rn,axis=1,keepdims=True)
# colour: an even spot of the skirt in the picture, as light as the bodice above it
bod=np.nonzero(mid&(cl==2)&(c[:,2]>-.17) if AM else mid&(cl==1)&(c[:,1]>.10)&(c[:,1]<.30))[0]; px=tex[q[bod,1],q[bod,0]].astype(float)*D['COLOR_0'][I[bod]][...,:3].astype(float).mean(1)/255; want=np.percentile(px,70,axis=0) if AM else np.median(px,0); f=cv2.blur(tex,(9,9)).astype(float); lum=tex.astype('f4').mean(2); var=cv2.blur(lum*lum,(9,9))-cv2.blur(lum,(9,9))**2; ok=cv2.erode((RM==2).astype(np.uint8),np.ones((17,17)))>0; ok[:32]=ok[-32:]=False; ok[:,:32]=ok[:,-32:]=False
sc=np.where(ok&(var<3),np.abs(f-(want*1.04 if AM else np.minimum(want+6,244))).sum(2),1e9); sy,sx=np.unravel_index(sc.argmin(),sc.shape); sp=np.array([(sx+.5)/H,(sy+.5)/H]); base=np.clip(255*(want.mean()+(0 if AM else 4))/f[sy,sx].mean(),0,255); print('bodice',want.round(),'spot',sx,sy,f[sy,sx].round(),'light',base.round(),'det',np.linalg.det(M2).min().round(2)); col=np.clip(base*shade,0,255)
m=len(Q); add=dict(POSITION=rest,NORMAL=rn,TEXCOORD_0=np.tile(sp,(m,1)),JOINTS_0=o,COLOR_0=np.repeat(col[:,None],D['COLOR_0'].shape[1],1))
if D['COLOR_0'].shape[1]==4: add['COLOR_0'][:,3]=255
for k in list(D):
    v=ww*(255 if D[k].dtype.kind=='u' else 1) if k in ('W','WEIGHTS_0') else add[k] if k in add else np.zeros((m,)+D[k].shape[1:])
    D[k]=np.vstack([D[k],np.asarray(v).round().astype(D[k].dtype) if D[k].dtype.kind=='u' else np.asarray(v).astype(D[k].dtype)])
hide=mid&(cl==2) if AM else mid&cloth&(c[:,1]<.034); keep=mid&~hide; I2=np.vstack([I[:na],I[hide],I[keep],F+len(P)]); us=np.unique(I2); new=np.zeros(len(D['POSITION']),int); new[us]=np.arange(len(us)); D={k:v[us] for k,v in D.items()}; I2=new[I2]; na2=na+int(hide.sum()); print('riders.js',nm+': [%d, %d]'%(na2,len(F)),'corners',len(us)); rebin(src,dst,I2,D)
P2,N2,*_=put(D,JP,R,T); Is=I2[na2:]; cv2.imwrite('/tmp/cs/k.jpg',cv2.cvtColor(np.hstack([pose.draw(P2,N2,Is,dict(D),tex,a,b,np.array([0,-.5 if AM else -.3,-.17]),.7 if AM else .52,480,None)[0] for a,b in ((0,0),(45,0),(90,0),(180,0))]),cv2.COLOR_RGB2BGR),[1,90])
