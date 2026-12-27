# thigh.py DIR name : both thighs of the sitting model rolled out flat (down = from hip to knee, across = round the leg)
import sys; from kn2 import *; from PIL import Image; from stv import BR
def roll(I,D,JP,tex,rm,leg,S=2.,first=0,last=None,rest=None,up=None):
    P=D['POSITION'].astype(float); h,k=JP[leg],JP[leg+1]; ax=(k-h)/np.linalg.norm(k-h); L=np.linalg.norm(k-h); up=np.array([0,1.,0]) if up is None else up; up-=ax*(up@ax); up/=np.linalg.norm(up); sd=np.cross(ax,up)
    d=P-h; t=d@ax; a=np.arctan2(d@sd,d@up); r=np.hypot(d@sd,d@up); dom=D['JOINTS_0'][np.arange(len(P)),D['W'].argmax(1)]; id_=np.arange(len(I)); m=(np.isin(dom,(leg,leg+1,0))[I].all(1) if rest is None else np.isin(dom,(leg,leg+1,leg+2,0))[I].all(1))&(id_>=first)&(id_<(last or len(I))); m&=(t[I].max(1)>-.02)&(t[I].min(1)<L+.03)&(r[I].max(1)<(.16 if rest is None else .30))&(((P if rest is None else rest[0])[I][:,:,0]*np.sign(h[0] if rest is None else rest[1][leg][0])).max(1)>-.01)
    R0=.085; W_=int(2*np.pi*R0*1000*S); Hh=int((L+.05)*1000*S); im=np.zeros((Hh,W_,3),np.uint8); zb=np.full((Hh,W_),-9.); tid=np.full((Hh,W_),-1); cl=np.zeros((Hh,W_),np.uint8); TH=tex.shape[0]; uv=D['TEXCOORD_0']; co=D['COLOR_0'][:,:3]/255.
    for i in id_[m]:
        q=I[i]; A=a[q].copy(); A=np.where(A-A[0]>np.pi,A-2*np.pi,np.where(A-A[0]<-np.pi,A+2*np.pi,A)); 
        for sh in (0,2*np.pi,-2*np.pi):
            x=(A+sh+np.pi)*R0*1000*S; y=(t[q]+.02)*1000*S; x0,x1=int(max(0,np.floor(x.min()))),int(min(W_,np.ceil(x.max())+1)); y0,y1=int(max(0,np.floor(y.min()))),int(min(Hh,np.ceil(y.max())+1))
            if x1<=x0 or y1<=y0: continue
            den=(y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
            if abs(den)<1e-9: continue
            X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)); b0=((y[1]-y[2])*(X-x[2])+(x[2]-x[1])*(Y-y[2]))/den; b1=((y[2]-y[0])*(X-x[2])+(x[0]-x[2])*(Y-y[2]))/den; b=np.stack([b0,b1,1-b0-b1],2); z=b@r[q]; k_=(b.min(2)>=-1e-6)&(z>zb[y0:y1,x0:x1])
            if not k_.any(): continue
            w=b[k_]; u=w@uv[q]; c=tex[np.clip((u[:,1]*TH).astype(int),0,TH-1),np.clip((u[:,0]*TH).astype(int),0,TH-1)]*(w@co[q]); im[y0:y1,x0:x1][k_]=np.clip(c,0,255).astype(np.uint8); zb[y0:y1,x0:x1][k_]=z[k_]; tid[y0:y1,x0:x1][k_]=i; cl[y0:y1,x0:x1][k_]=rm[np.clip((u[:,1]*TH).astype(int),0,TH-1),np.clip((u[:,0]*TH).astype(int),0,TH-1)]
    return im,tid,cl,zb,dict(t=t,a=a,r=r,L=L,h=h,ax=ax,up=up,sd=sd,R0=R0,S=S,m=m)
if __name__=='__main__':
    out=[]
    for n in sys.argv[2].split(','):
        I,D,JP,tex=unbin(f'{sys.argv[1]}/r_{n}.bin'); rm=np.round(np.array(Image.open(f'/tmp/kn/g13/rm_{n}.webp').convert('L'))/60).astype(int); last=len(I)-BR.get(n,(0,0))[1] if sys.argv[1]!='src9' else None; row=[]
        for leg in (11,14):
            im,tid,cl,zb,o=roll(I,D,JP,tex,rm,leg,last=last); 
            for g in range(0,im.shape[0],40): cv2.putText(im,'%d'%(g/2-20),(0,g+8),0,.35,(255,255,0),1); im[g,::6]=(255,255,0)
            row+=[im,np.zeros((im.shape[0],8,3),np.uint8)]
        out.append(np.hstack(row)); print(n,out[-1].shape,o['L'])
    w=max(x.shape[1] for x in out); cv2.imwrite('/tmp/cs/thigh.jpg',cv2.cvtColor(np.vstack([np.pad(x,((0,6),(0,w-x.shape[1]),(0,0))) for x in out]),cv2.COLOR_RGB2BGR),[1,92])
