# view.py KEY PICTURE OUT : the car from behind, in front, the side and above, with its own picture on, straight on (one unit = 700 px); also where each point lies
import json,sys,numpy as np
from PIL import Image
k,tx,out=sys.argv[1:4]; j=json.loads(json.loads(open(f'/tmp/car/{k}.json').read())); P=np.array(j['p'],np.float32).reshape(-1,3); U=np.array(j['u'],np.float32).reshape(-1,2); N=np.array(j['n'],np.float32).reshape(-1,3); T=np.array(j['i']).reshape(-1,3)
im=np.asarray(Image.open(tx).convert('RGB')).astype(np.float32); H,W=im.shape[:2]; Z=700
def view(ax,ay,az,sx,sz,w,h,cx=0,cy=0):
    buf=np.full((h,w,3),90,np.float32); zb=np.full((h,w),-9e9,np.float32)
    X=(P[:,ax]*sx-cx)*Z+w/2; Y=h/2-(P[:,ay]-cy)*Z; D=P[:,az]*sz
    for t in T:
        x,y,d=X[t],Y[t],D[t]; x0,x1=int(max(0,np.floor(x.min()))),int(min(w-1,np.ceil(x.max()))); y0,y1=int(max(0,np.floor(y.min()))),int(min(h-1,np.ceil(y.max())))
        if x1<x0 or y1<y0: continue
        q=(y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
        if abs(q)<1e-6: continue
        gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); a=((y[1]-y[2])*(gx-x[2])+(x[2]-x[1])*(gy-y[2]))/q; b=((y[2]-y[0])*(gx-x[2])+(x[0]-x[2])*(gy-y[2]))/q; c=1-a-b; M=(a>=-.001)&(b>=-.001)&(c>=-.001); dd=a*d[0]+b*d[1]+c*d[2]; s=zb[y0:y1+1,x0:x1+1]; M&=dd>s
        if not M.any(): continue
        s[M]=dd[M]; u=a*U[t[0],0]+b*U[t[1],0]+c*U[t[2],0]; v=a*U[t[0],1]+b*U[t[1],1]+c*U[t[2],1]
        px=im[(np.clip(v,0,.9999)*H).astype(int),(np.clip(u,0,.9999)*W).astype(int)]; nn=a[...,None]*N[t[0]]+b[...,None]*N[t[1]]+c[...,None]*N[t[2]]; L=.62+.38*np.clip(np.abs(nn[...,1]*.7+nn[...,az]*sz*.4),0,1)
        buf[y0:y1+1,x0:x1+1][M]=(px*L[...,None])[M]
    return buf,zb
A,za=view(0,1,2,-1,-1,700,600); B,zb=view(0,1,2,1,1,700,600); C,_=view(2,1,0,1,-1,1400,600); 
S=np.zeros((1210,1400,3),np.uint8); S[:600,:700]=A; S[:600,700:]=B; S[610:]=C; Image.fromarray(S).save(out,quality=88)
np.savez('/tmp/car/%s_z.npz'%k,rear=za,front=zb)
