# skirt.py SRC DIR : after knees.py (SRC = Sofia before the skirt). She was made sitting on the back of her dress, so there was none: standing, she was open behind.
# A back breadth is hung in. It starts on the seat of the dress, falls straight down from there in soft folds, and has a bone of its own ("skirt", under the pelvis): the game swings it behind whichever leg is further back, or straight down if both are in front (Limbs.pose). Its sides go with the front of the dress.
import sys; sys.path.insert(0,'/tmp/au'); sys.path.insert(0,'/tmp/kn'); src=open('/tmp/kn/knees.py').read().split("if __name__=='__main__':")[0]; SR,OUTD=sys.argv[1:3]; sys.argv=['x',OUTD,OUTD]; exec(src); import prof
from scipy.ndimage import gaussian_filter,minimum_filter,maximum_filter,map_coordinates; import side
from scipy.spatial import cKDTree
I,D,JP,tex=prof.I,prof.D,prof.JP,prof.tex.copy(); rm,P,N,legs,ck=prof.rm,prof.P,prof.N,prof.legs,prof.ck
J0,ibm=raw(f'{SR}/r_sofia.glb'); R,T=bones(JP,cyl.ST); H=tex.shape[0]; uv=D['TEXCOORD_0']; y0,x0=np.clip((uv[:,1]*H).astype(int),0,H-1),np.clip((uv[:,0]*H).astype(int),0,H-1); cl=rm[y0,x0]
# a clean, even, light spot of the white cloth: every point of the new breadth takes its colour from there
lum=cv2.GaussianBlur(tex.astype('f4').mean(2),(0,0),3); var=cv2.blur(lum*lum,(13,13))-cv2.blur(lum,(13,13))**2; ok=cv2.erode((rm==2).astype(np.uint8),np.ones((17,17)))>0; seat=(cl==2)&(np.abs(P[:,0])<.14)&(P[:,2]<-.29)&(P[:,1]>-.3)&(P[:,1]<-.08); med=np.median(lum[y0[seat],x0[seat]]); hi=np.percentile(lum[y0[seat],x0[seat]],96); sc=np.where(ok,var+np.abs(lum-hi)*4,1e9); sy,sx=np.unravel_index(sc.argmin(),sc.shape); print('spot',sx,sy,tex[sy,sx],'seat',med,hi)
tex[sy-3:sy+4,sx-3:sx+4]=np.median(tex[sy-3:sy+4,sx-3:sx+4].reshape(-1,3),0); spot=float(tex[sy,sx].mean())
nx,ny=89,30; U=np.linspace(-1,1,nx); V=np.linspace(0,1,ny)**1.06; Y=-.165-.53*V; at=lambda ys,vs:np.interp(-Y,-np.array(ys),vs); ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); K=.8
ze=at([-.165,-.26,-.30,-.34,-.38,-.42,-.72],[-.215,-.205,-.205,-.215,-.250,-.285,-.290]); zf=at([-.165,-.30,-.45,-.72],[-.15,-.145,-.175,-.19]); zc=at([-.165,-.20,-.24,-.30,-.40,-.55,-.72],[-.336,-.345,-.351,-.358,-.371,-.392,-.412])
G=.006; gx=np.arange(-.36,.3601,G); gy=np.arange(-.12,-.80,-G); Z=prof.rear((ck==2)&~prof.web,gx,gy); Z=np.where(Z>5,0,Z); Z=gaussian_filter(minimum_filter(Z,3),1.2); samp=lambda M,c,r: map_coordinates(M,[np.ravel(r),np.ravel(c)],order=1,mode='nearest'); back=lambda x,y: samp(Z,(x-gx[0])/G,(gy[0]-y)/G)
# how far out her sides are, seen from the left and from the right
gz=np.arange(-.36,.0301,G); SD=[]
for sg in(1,-1):
    S=side.side((ck==2)&~prof.web,sg,gy,gz); S=np.where(np.isnan(S),0,S); k=S>.13
    for r in S: # gaps: the nearest known one in the same row
        g=np.nonzero(r>.13)[0]; r[:]=r[g[np.abs(np.arange(len(r))[:,None]-g).argmin(1)]] if len(g) else .25
    S=maximum_filter(S,(9,3)); lo=gy<-.40; S[lo]=np.maximum.accumulate(S[lo],0)+((-.40-gy[lo])*.05)[:,None]; SD.append(gaussian_filter(S,(2.5,1.5)))
q=np.zeros((ny,nx,3)); col=np.ones((ny,nx)); ph=U*.32/.0125*1.02; f=np.sin(ph+.6+.9*np.sin(U*3.1)); au=np.abs(U)
for i in range(ny):
    y=np.full(nx,Y[i]); y0_=(gy[0]-Y[i])/G; b=np.clip((au-K)/(1-K),0,1); a=np.clip(au/K,0,1); z=np.where(au<K,ze[i]+(zc[i]-ze[i])*(1-a**2.6)**.62,ze[i]+b*(zf[i]-ze[i])); xs_=np.where(U>0,*[samp(M,(np.maximum(z,ze[i])-gz[0])/G,np.full(nx,y0_)) for M in SD])+.004; xc=np.where(U>0,*[samp(M,np.full(nx,(ze[i]-gz[0])/G),np.full(nx,y0_)) for M in SD])+.004
    x=np.sign(U)*np.where(au<K,a*xc,xs_-.010*ss(.75,1,b)); am=.0115*ss(.22,.95,V[i])*(1-np.minimum(a,1)**6); bk=back(x,y)
    if Y[i]>-.36: z=np.where(a<.98,np.minimum(z,bk-.005*ss(.02,.12,V[i])*(1-a**10)),z)
    z=z+np.where(au<K,.006 if i==0 else .002 if i==1 else 0,0); x=x-np.sign(U)*np.where(au>=K,.009 if i==0 else .004 if i==1 else 0,0); q[i]=np.stack([x+.35*am*np.cos(ph),y,z-am*f],1); col[i]=1-.2*np.clip(f,-1,0)**2*ss(.2,.9,V[i])*(1-np.minimum(a,1)**6)
q[:,:,2]=np.where(np.arange(ny)[:,None]>1,gaussian_filter(q[:,:,2],(.8,0)),q[:,:,2]); q=q.reshape(-1,3); idx=lambda i,j:i*nx+j; F=[]
for i in range(ny-1):
    for j in range(nx-1): a,b,c,e=idx(i,j),idx(i,j+1),idx(i+1,j),idx(i+1,j+1); F+=[(a,b,e),(a,e,c)]
F=np.array(F); n_=np.zeros_like(q); fn=np.cross(q[F[:,1]]-q[F[:,0]],q[F[:,2]]-q[F[:,0]])
for k in range(3): np.add.at(n_,F[:,k],fn)
n_/=np.linalg.norm(n_,axis=1,keepdims=True)
if n_[:,2].mean()>0: F=F[:,::-1]; n_=-n_
# near the top it has the shape, the shade and the bones of the cloth it lies on; so do its sides
near=np.abs(P[:,0])>np.where(P[:,0]>0,*[samp(M,(P[:,2]-gz[0])/G,(gy[0]-P[:,1])/G) for M in SD])-.02; cloth=np.nonzero((cl==2)&((P[:,2]<back(P[:,0],P[:,1])+.02)|near))[0]; tr=cKDTree(P[cloth]); di,ni=tr.query(q,14); gw=1/(di+.004)**2; gw/=gw.sum(1,keepdims=True); full=np.zeros((len(P),18)); np.add.at(full,(np.arange(len(P))[:,None].repeat(4,1),D['JOINTS_0'].astype(int)),D['W'])
wc=np.einsum('nk,nkj->nj',gw,full[cloth[ni]]); nc=np.einsum('nk,nkj->nj',gw,N[cloth[ni]]); nc/=np.linalg.norm(nc,axis=1,keepdims=True); lc=np.einsum('nk,nk->n',gw,cv2.GaussianBlur(tex.astype('f4').mean(2),(0,0),5)[y0,x0][cloth[ni]])
v=np.repeat(V,nx); u=np.abs(np.tile(U,ny)); top=np.maximum(1-ss(.03,.24,v),ss(.9,1,u)); n_=n_*(1-top[:,None])+nc*top[:,None]; n_/=np.linalg.norm(n_,axis=1,keepdims=True); c=col.reshape(-1)*(.4+.6*med/spot)**2.1; c=c*(1-top)+np.clip(lc/spot,.5,1)**2.1*top
wc=gaussian_filter(wc.reshape(ny,nx,18),(1.2,1.0,0)).reshape(-1,18); e=ss(.34,.9,u); own=ss(.0,.30,v)*(1-e); W=wc*(1-own[:,None]); W[:,17]+=own; W/=W.sum(1,keepdims=True)
# the bone
PIV=(JP[11]+JP[14])/2; JP2=np.vstack([JP,PIV]); R2=np.concatenate([R,R[:1]]); T2=np.vstack([T,T[0]+R[0]@(PIV-JP[0])]); im=np.frombuffer(ibm,'<f4').reshape(17,16); own_=np.eye(4,dtype='<f4'); own_[3,:3]=-PIV; D['IBM']=np.vstack([im,own_.reshape(1,16)]).astype('<f4').tobytes()
nd=J0['nodes']; sk=J0['skins'][0]; k=len(nd); nd.append({'name':'skirt','translation':(PIV-JP[0]).tolist()}); nd[sk['joints'][0]]['children'].append(k); sk['joints'].append(k); J0['accessors'][sk['inverseBindMatrices']]['count']=18
o=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,o,1); w/=w.sum(1,keepdims=True); W=np.zeros_like(W); np.put_along_axis(W,o,w,1)
M=np.einsum('nk,kij->nij',W,R2); t=np.einsum('nk,ki->ni',W,T2-np.einsum('kij,kj->ki',R2,JP2)); rest=np.linalg.solve(M,(q-t)[...,None])[...,0]; rn=np.linalg.solve(M,n_[...,None])[...,0]; rn/=np.linalg.norm(rn,axis=1,keepdims=True); print('det',np.linalg.det(M).min().round(2),'rest box',rest.min(0).round(2),rest.max(0).round(2),'pivot',PIV); nv=len(uv)
add=dict(POSITION=rest,NORMAL=rn,TEXCOORD_0=np.tile([(sx+.5)/H,(sy+.5)/H],(len(q),1)),JOINTS_0=o,WEIGHTS_0=w,COLOR_0=np.repeat(np.clip(c.reshape(-1,1)*255,0,255),D['COLOR_0'].shape[1],1))
if D['COLOR_0'].shape[1]==4: add['COLOR_0'][:,3]=255
for k_,v_ in add.items(): D[k_]=np.vstack([D[k_],np.asarray(v_).round().astype(D[k_].dtype) if D[k_].dtype.kind=='u' else np.asarray(v_).astype(D[k_].dtype)])
# the skin of her legs that the breadth covers goes to the front of the list, the breadth itself to the end: sitting, the game draws all but the breadth, standing, all but that skin (Limbs.breadth)
hid=np.zeros(len(I),bool); py=P[I][...,1]
for s,o_ in legs.items(): S=o_['S'][I]; mx=S[...,0] if s=='L' else cyl.WD-1-S[...,0]; k=np.zeros(len(I),bool); k[o_['keep']]=True; hid|=k&(ck==0)&(mx.min(1)>38)&(mx.max(1)<288)&(py.min(1)>-.60)
hid|=prof.web|prof.under
# sitting, the threads between hem and calf are still needed, or the hem is in rags: they become a strip of the same white cloth, drawn up to the hem
w_=prof.web; Tw=I[w_]; X0=D['POSITION'][:nv].astype(float); key=np.round(X0/1e-5).astype(int); _,wid=np.unique(key,axis=0,return_inverse=True); wid=wid.reshape(-1); firm=np.zeros(wid.max()+1,bool); firm[wid[I[(ck==2)&~w_].reshape(-1)]]=True
vs=np.unique(Tw); anc=np.nonzero((cl==2)&firm[wid]&(P[:,1]<-.2))[0]; anc=anc[np.isin(wid[anc],wid[vs])] if np.isin(wid[anc],wid[vs]).sum()>40 else anc; dd,ii=cKDTree(X0[anc]).query(X0[vs],k=5); g_=1/(dd+.004)**2; g_/=g_.sum(1,keepdims=True); A0=anc[ii]
PULL=float(__import__('os').environ.get('PULL','.3')); mid=np.einsum('nk,nkj->nj',g_,X0[A0]); fx=firm[wid[vs]]&(cl[vs]==2); p_=np.where(fx[:,None],X0[vs],mid+(X0[vs]-mid)*PULL); lw=cv2.GaussianBlur(tex.astype('f4').mean(2),(0,0),5)[y0,x0]; lc=np.einsum('nk,nk->n',g_,lw[A0]); c_=np.clip(lc/spot,.6,1)**2.1*np.einsum('nk,nk->n',g_,D['COLOR_0'][:nv][:,0].astype(float)[A0]); n_=np.einsum('nk,nkj->nj',g_,D['NORMAL'][:nv].astype(float)[A0]); n_/=np.linalg.norm(n_,axis=1,keepdims=True)+1e-9
near=A0[:,0]; more=dict(POSITION=p_,NORMAL=n_,TEXCOORD_0=np.tile([(sx+.5)/H,(sy+.5)/H],(len(vs),1)),JOINTS_0=D['JOINTS_0'][near],WEIGHTS_0=D['WEIGHTS_0'][near],COLOR_0=np.repeat(np.clip(c_.reshape(-1,1),0,255),D['COLOR_0'].shape[1],1))
if D['COLOR_0'].shape[1]==4: more['COLOR_0'][:,3]=255
n1=len(D['POSITION']); mp=np.full(nv,-1); mp[vs]=n1+np.arange(len(vs)); Tw=mp[Tw]
for k_,v_ in more.items(): D[k_]=np.vstack([D[k_],np.asarray(v_).round().astype(D[k_].dtype) if D[k_].dtype.kind=='u' else np.asarray(v_).astype(D[k_].dtype)])
print('strip',len(Tw),'firm',int(fx.sum()),'of',len(vs)); I=np.vstack([Tw,I[hid&~w_],I[~hid],F+nv]); print('Limbs.breadth',len(Tw)+int((hid&~w_).sum()),len(F),'of',len(I)); write(OUT,'sofia',J0,I,D,tex); print('skirt',len(q),len(F))
if __import__('os').environ.get('DBG'):
    np.set_printoptions(precision=2,suppress=True,linewidth=200)
    for i in(2,3,4,6,8):
        for j in(20,30,44,60): m_=i*nx+j; b_=cloth[ni[m_,0]]; print(i,j,q[m_],'lc',lc[m_].round(),'c',c[m_].round(2),'n',n_[m_],'cloth',P[b_],'lum',lum[y0[b_],x0[b_]].round(),'N',N[b_])
