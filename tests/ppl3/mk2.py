# mk2.py : builds one person from front, back and side photos and writes a small binary + picture for the game
import sys; sys.path.insert(0,'/tmp/ppl3')
from mk import *
from scipy.ndimage import gaussian_filter as gf
def flip(P): q={k:v for k,v in P.items()}; q['c']=P['c'][:,::-1].copy(); q['m']=P['m'][:,::-1].copy(); return q
def fit_back(F,B,J): # the back photo, turned round and pulled into the outline of the front one
    m,mb=F['m'],B['m']; H,W=m.shape; ys=np.flatnonzero(mb.any(1)); t,b=ys[0],ys[-1]; Jb=joints(mb); s=(b-t)/(J['bot']-J['top'])
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); X=(xx-J['cx'])*s+Jb['cx']; Y=(yy-J['top'])*s+t
    X=X.astype(np.float32); Y=Y.astype(np.float32); ab=cv2.remap(mb*255,X,Y,cv2.INTER_LINEAR); co=lambda q:np.concatenate([c[:,0] for c in cv2.findContours(q,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0]]).astype(float)
    df=cv2.GaussianBlur(edt(m)-edt(1-m),(0,0),3); db=cv2.GaussianBlur(edt(ab>127)-edt(ab<=127),(0,0),3); gr=lambda d,p:np.stack([np.gradient(d,axis=1)[p[:,1].astype(int),p[:,0].astype(int)],np.gradient(d,axis=0)[p[:,1].astype(int),p[:,0].astype(int)]],1)
    a,c=co(m),co((ab>127).astype(np.uint8)); na,nc=gr(df,a),gr(db,c); lam=30.; tr=cKDTree(np.hstack([c,nc*lam])); d,i=tr.query(np.hstack([a,na*lam])); ok=d<.09*(J['bot']-J['top']); D=(c[i]-a)[ok]; p=a[ok].astype(int)
    w=np.zeros((H,W),np.float32); ux=w.copy(); uy=w.copy(); np.add.at(w,(p[:,1],p[:,0]),1); np.add.at(ux,(p[:,1],p[:,0]),D[:,0]); np.add.at(uy,(p[:,1],p[:,0]),D[:,1]); out=0; tot=0
    for sg in (6,14,36): G=lambda q:cv2.GaussianBlur(q,(0,0),sg)*sg; k=G(w)*(1/sg**2); out=out+np.dstack([G(ux),G(uy)])*(1/sg**2); tot=tot+k
    out/=(tot+1e-7)[...,None]; X+=out[...,0]*s; Y+=out[...,1]*s; X=X.astype(np.float32); Y=Y.astype(np.float32); bc=bleed(B['c'],mb); return cv2.remap(bc,X,Y,cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
def profile(S,head=.135): # front and back of the body in the side photo (facing left), as shares of the height
    from scipy.ndimage import minimum_filter1d as mn, maximum_filter1d as mx
    m=S['m']; ys=np.flatnonzero(m.any(1)); t,b=ys[0],ys[-1]; h=b-t; T=np.linspace(0,1,401); f=[];k=[]
    for u in T: r=np.flatnonzero(m[int(t+u*h*.9995)]); f.append(r[0]); k.append(r[-1])
    f,k=np.array(f,float),np.array(k,float); c=((f+k)/2)[(T>.15)&(T<.38)].mean(); F=(c-f)/h; B=(k-c)/h
    q=(T>.40)&(T<.60); F[q]=np.interp(T[q],[.40,.60],[F[np.argmin(abs(T-.40))],F[np.argmin(abs(T-.60))]]) # the hands hang in front of the thighs there
    hd=T<head; raw=F.copy(); o=mx(mn(F,int(.045*400)|1),int(.045*400)|1); F=np.where(hd,np.minimum(F,gf(o,3)),F); return T,gf(F,3),gf(B,3),gf(np.maximum(raw-F,0)*hd,.8),dict(t=t,h=h,c=c,m=m,c0=S['c'])
def smooth_key(im): return im
def atlas(F,back): # front on the left, back on the right
    fr=bleed(F['c'],F['m']); return np.hstack([fr,back])
def export(name,R,F,back,side,opt,size=1024):
    H,W=F['m'].shape; at=atlas(F,back); k=size/max(at.shape[0],1); 
    tw,th=opt.get('tex',(1024,1024)); at=cv2.resize(at,(tw,th),interpolation=cv2.INTER_AREA); cv2.imwrite('/tmp/ppl3/%s.webp'%name,at,[cv2.IMWRITE_WEBP_QUALITY,88])
    NM,j,si,sw=rig(R); u=R['uv2']; uf=np.stack([u[:,0]/W*.5,u[:,1]/H],1); ub=uf+[.5,0]; uv=np.concatenate([uf,ub]).astype(np.float32)
    json.dump(dict(names=NM,j=j,pos=R['pos'].round(4).ravel().tolist(),nor=R['nor'].round(3).ravel().tolist(),uv=uv.round(4).ravel().tolist(),idx=R['tri'].ravel().tolist(),si=si.ravel().tolist(),sw=sw.ravel().tolist()),open('/tmp/ppl3/%s.json'%name,'w')); print(name,len(R['pos']),'points',len(R['tri']),'triangles')
