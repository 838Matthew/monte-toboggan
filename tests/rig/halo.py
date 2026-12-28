# halo.py IN OUT NAME TAIL [reach mm] [r mm] : takes out the light line that runs between hair and skin (nape, sideburns, behind the ears).
# Works on the body, not on the flat picture: every point near the border looks at its neighbours in space. A light ridge narrower than 2r is filled with the colours on its two sides.
import sys; sys.path.insert(0,'/tmp/kn'); from kn2 import *; from shin import repaint
from scipy.spatial import cKDTree; from PIL import Image
def texels(P,uv,V,tri,H):
    """picture point -> place on the body (float32) and corner colour, for the triangles in tri"""
    X=np.full((H,H,3),np.nan,np.float32); K=np.ones((H,H,3),np.float32)
    for t in tri:
        q=uv[t]*H-.5; x0,y0=np.floor(q.min(0)).astype(int)-1; x1,y1=np.ceil(q.max(0)).astype(int)+2; x0,y0=max(x0,0),max(y0,0); x1,y1=min(x1,H),min(y1,H)
        a,b,c=q; d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(d)<1e-9 or x1-x0>300 or y1-y0>300: continue
        gx,gy=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)); l0=((b[1]-c[1])*(gx-c[0])+(c[0]-b[0])*(gy-c[1]))/d; l1=((c[1]-a[1])*(gx-c[0])+(a[0]-c[0])*(gy-c[1]))/d; l2=1-l0-l1; m=(l0>-.35)&(l1>-.35)&(l2>-.35)
        w=np.stack([l0[m],l1[m],l2[m]],1); s=(gy[m],gx[m]); X[s]=w@P[t]; K[s]=np.clip(w@V[t],.05,1)
    return X,K
import os
ZONE=eval('lambda x,y,z:'+os.environ.get('ZONE','x*0==0'))      # only here, for example ZONE='(y<.7)&(z<-.2)'
def main(src,dst,n,tail,reach=9.,r=3.2,lo=5.,hi=16.):
    reach/=1000; r/=1000; I,D,JP,tex=unbin(src); H=tex.shape[0]; P=D['POSITION'].astype(float); uv=D['TEXCOORD_0'].astype(float); V=D['COLOR_0'][:,:3].astype(float)/255; Is=I[:len(I)-tail]; hd=JP[np.argmax(JP[:,1])]
    RM=np.round(np.array(Image.open(f'/tmp/w63/descida/textures/rm_{n}.webp').convert('L').resize((H,H),0))/60).astype(int)
    ct=P[Is].mean(1); X,K=texels(P,uv,V,Is[ct[:,1]>.50],H); ok=~np.isnan(X[...,0]); y,x=np.nonzero(ok); p=X[y,x]; E=tex[y,x].astype(np.float32)*K[y,x]; cl=RM[y,x]
    key=np.floor(p/.0007).astype(np.int64); key=(key[:,0]+2000)*4001*4001+(key[:,1]+2000)*4001+key[:,2]+2000; u,iv,cn=np.unique(key,return_inverse=True,return_counts=True); iv=iv.ravel(); av=lambda q:np.stack([np.bincount(iv,q[:,c]) for c in range(q.shape[1])],1)/cn[:,None]
    vp=av(p); vc=av(E); hair=np.bincount(iv,cl==4)/cn; skin=np.bincount(iv,cl==0)/cn; th=cKDTree(vp[hair>.5]); d=th.query(vp,distance_upper_bound=.002)[0]; bd=vp[(skin>.5)&(d<.0016)]; print(n,'points',len(p),'cells',len(vp),'border',len(bd))
    dist=cKDTree(bd).query(vp,distance_upper_bound=reach*1.0+3*r)[0]; near=np.nonzero(np.isfinite(dist)&ZONE(*vp.T))[0]; q=vp[near]; c=vc[near]; L=c.mean(1); T=cKDTree(q)
    nb=T.query_ball_point(q,r,workers=4); ero=np.array([np.percentile(L[k],18) for k in nb]); opn=np.array([np.percentile(ero[k],82) for k in nb]); ex=L-opn; f=np.clip(1-(dist[near]-reach)/(.5*reach),0,1); a=np.clip((ex-lo)/(hi-lo),0,1); a=a*a*(3-2*a)*f
    g=np.array([a[k].mean() for k in T.query_ball_point(q,.0011,workers=4)]); a=np.maximum(a,g)*np.clip(g*2.2,0,1)
    dd,ii=T.query(q,k=90,distance_upper_bound=2.4*r,workers=4); C2=np.vstack([c,[0,0,0]]); A2=np.append(a,1.); w=np.exp(-(np.where(np.isfinite(dd),dd,1)/(.9*r))**2)*np.clip(1-A2[ii]*1.6,0,1)*np.isfinite(dd)+1e-9; tg=(C2[ii]*w[...,None]).sum(1)/w.sum(1)[:,None]
    a=np.where(w.sum(1)>.4,a,0); al=np.zeros(len(vp)); al[near]=a; Tg=vc.copy(); Tg[near]=tg
    sel=np.nonzero(al[iv]>0)[0]; Te=cKDTree(vp); dd,ii=Te.query(p[sel],k=6,workers=4); w=1/(dd+2e-4); w/=w.sum(1)[:,None]; as_=(al[ii]*w).sum(1)[:,None]; ts=(Tg[ii]*w[...,None]).sum(1); new=E[sel]*(1-as_)+ts*as_
    out=tex.copy(); out[y[sel],x[sel]]=np.clip(new/K[y[sel],x[sel]],0,255).round(); print('changed',(as_>.3).sum(),'picture points, light taken away on average',(E[sel]-new)[as_[:,0]>.3].mean(0).round(1)); print(repaint(src,dst,out,92))
if __name__=='__main__': main(sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),*map(float,sys.argv[5:]))
