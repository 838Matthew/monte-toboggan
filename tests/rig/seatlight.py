# seatlight.py IN OUT : the shadow under the seat, which was painted into the trousers. Sitting, nobody sees it; head over heels in the air it looked like a black hole. The dark cloth gets the
# cloth of tailor.py (a small even patch, laid over and over) and its light from the corners, soft at the rim, so that nothing else changes.
import sys,os,shutil; from kn2 import *; from hb import hipsbin; from rebin import rebin; import tailor as TL
from scipy.sparse import coo_matrix
src,dst=sys.argv[1:3]; BASE=dict(ricardo=(172,149,117),tomas=(151,150,151),matilde=(185,167,148),agostinho=(184,164,136)); os.makedirs(dst,exist_ok=True)
def main(n):
    I,D,JP,tex,rm,P_,N_,R,T,o=hipsbin(n,src); P=D['POSITION'].astype(float); N=D['NORMAL'].astype(float); H=tex.shape[0]; uv=D['TEXCOORD_0']; base=np.array(BASE[n],float); a0,b0=TL_BR.get(n,(0,0)); m=len(I)-b0
    soft=cv2.GaussianBlur(tex.astype('f4'),(0,0),3.); at=lambda q,t:t[np.clip((q[:,1]*H).astype(int),0,H-1),np.clip((q[:,0]*H).astype(int),0,H-1)]
    cv=at(uv,soft)*D['COLOR_0'][:,:3]/255.; Lb=base.mean(); rho=cv.mean(1)/Lb; cen=uv[I].mean(1); kc=at(cen,rm); lt=(at(cen,soft)*D['COLOR_0'][I][:,:,:3].astype(float).mean(1)/255).mean(1)/Lb; dom=o['dom'][I]; low=np.isin(dom,(0,1,11,12,14,15)).all(1); C=P[I].mean(1); nt=un(N[I].mean(1)); cy=(JP[11][1]+JP[14][1])/2; hipz=JP[11][2]
    under=low&(kc==2)&(np.arange(len(I))<m)&((nt[:,1]<.25)|(np.abs(C[:,0])<.05))&(C[:,1]<cy+.10); lm_=rm[np.clip((uv[:,1]*H).astype(int),0,H-1),np.clip((uv[:,0]*H).astype(int),0,H-1)]
    w=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); nw=w.max()+1; F=w[I]
    reg=under&(lt<.80); print(n,'dark triangles',int(reg.sum()),'of',int(under.sum()),'darkest %.2f'%lt[under].min())
    for _ in range(3): v=np.zeros(nw,bool); v[F[reg]]=True; reg=under&v[F].any(1)
    # close small holes in it
    for _ in range(2): v=np.zeros(nw,bool); v[F[under&~reg]]=True; reg=reg|(under&~v[F].all(1))
    inside=np.ones(nw,bool); used_=np.zeros(nw,bool); used_[F[reg]]=True; inside[F[low&~reg]]=False; inside&=used_       # corners that touch cloth that stays keep their colour
    cw=np.zeros((nw,3)); k_=np.zeros(nw); sel=np.unique(I[reg]); np.add.at(cw,w[sel],cv[sel]); np.add.at(k_,w[sel],1); cw/=np.maximum(k_,1)[:,None]; r=np.clip(cw.mean(1)/Lb,0,1.1); goal=base*(.80+.20*np.clip(r,0,1))[:,None]*np.array([1,1,1.]); y=np.where(inside[:,None],goal,cw)
    e=np.concatenate([F[reg][:,[0,1]],F[reg][:,[1,2]],F[reg][:,[2,0]]]); e=e[e[:,0]!=e[:,1]]; e=np.unique(np.concatenate([e,e[:,::-1]]),axis=0); dg=np.maximum(np.bincount(e[:,0],minlength=nw),1); avg=lambda Y:np.stack([np.bincount(e[:,0],Y[e[:,1],k],minlength=nw) for k in range(3)],1)/dg[:,None]
    for _ in range(14): y=np.where(inside[:,None],y+(avg(y)-y)*.75,cw)
    # the direction the cloth looks in, from its form: under the seat all of it looked one way, with a ragged edge where that ended
    al=low&(np.arange(len(I))<m)&(kc!=3); Fa=F[al]; Xw=np.zeros((nw,3)); Xw[w]=P; f_=np.cross(Xw[Fa[:,1]]-Xw[Fa[:,0]],Xw[Fa[:,2]]-Xw[Fa[:,0]]); g=np.zeros((nw,3)); [np.add.at(g,Fa[:,k],f_) for k in range(3)]; e2=np.concatenate([Fa[:,[0,1]],Fa[:,[1,2]],Fa[:,[2,0]]]); e2=e2[e2[:,0]!=e2[:,1]]; e2=np.unique(np.concatenate([e2,e2[:,::-1]]),axis=0); d2=np.maximum(np.bincount(e2[:,0],minlength=nw),1); av2=lambda Y:np.stack([np.bincount(e2[:,0],Y[e2[:,1],k],minlength=nw) for k in range(Y.shape[1])],1)/d2[:,None]
    g=un(g)
    for _ in range(5): g=un(g*.35+av2(g)*.65)
    wv=np.zeros(nw); wv[F[under]]=1; wv[F[(np.arange(len(I))<m)&~under]]=0; wv=wv[:,None]
    for _ in range(5): wv=np.minimum(wv,av2(wv)*.6+wv*.4)
    wv=np.clip(wv*1.25,0,1); gw=g[w]; ok=(gw*N).sum(1,keepdims=True)>-.35; D=dict(D); D['NORMAL']=np.where(ok,un(N*(1-wv[w])+gw*wv[w]),N).astype(D['NORMAL'].dtype); print('   directions renewed',int((wv[w]>.01).sum()))
    used=np.zeros((H,H),np.uint8)
    for q in np.round((uv[I]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(used,q,1,cv2.LINE_8,4)
    PS=56 if n!='ricardo' else 34; x0,y0,sd,mn,bad=TL.patch(tex,rm,used,2,PS,.02); pc=np.percentile(tex[y0:y0+PS,x0:x0+PS].reshape(-1,3),50,0).astype(float); L=PS-8; mm=1.35e-3
    vi,inv=np.unique(I[reg],return_inverse=True); q=P[vi]; nuv=np.stack([x0+4+TL.tri((q[:,0]+1)/mm,L),y0+4+TL.tri((q[:,2]-q[:,1]+2)/mm,L)],1)/H; r_=y[w[vi]]/pc; print('   corners',len(vi),'brighter than the patch %.2f'%(r_>1.02).mean(),'patch',pc)
    add={k:D[k][vi].copy() for k in D if k!='W'}; add['TEXCOORD_0']=nuv.astype(add['TEXCOORD_0'].dtype); c=add['COLOR_0'].astype(float); c[:,:3]=np.clip(r_,0,1)*255; add['COLOR_0']=np.round(c).astype(np.uint8); nv=len(P); D2={k:np.concatenate([D[k],add[k]]) for k in add}; D2['W']=np.concatenate([D['W'],D['W'][vi]]); J=I.copy(); J[reg]=inv.reshape(-1,3)+nv; rebin(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin',J,D2)
import re; TL_BR={a:(int(b),int(c)) for a,b,c in re.findall(r"(\w+): \[(\d+), (\d+)\]",open('/tmp/kn/riders0.js').read())}
for n in ('ricardo','tomas','matilde','agostinho'): main(n)
for n in ('sofia','amelia'): shutil.copy(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin')
