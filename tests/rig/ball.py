# ball.py : the edge of a sleeveless dress round the arm, seen from the shoulder joint: down = angle away from the arm (cloth at the top, as thigh.py: cloth has small t), across = round the arm
import sys; from thigh import *; import pose as P0, stv
def armview(n,D,JP,b,up=0):
    """places of all corners with the arms up, with the second shape of the shoulders; the shoulder joint; the way out through the hole"""
    u=UPA[up]; E=dict(D); E['JOINTS_0']=np.where(D['JOINTS_0']>16,0,D['JOINTS_0']).astype(np.uint8); J=JP[:17]; q=P0.both(dict(stv.POSES['st'],aLu=u[0],aLf=u[1])); k=(E['POSITION'][:,1]>0)[:,None]*ups(J,u[0],1); E['POSITION']=E['POSITION']+E.get('_UP',0*E['POSITION'])*k; P,N=P0.skin(E,J,q); R,T=P0.bones(J,q); sd=np.sign(JP[b][0]); return P,N,T[b],un(np.array([sd*1.,.35,0.]))
def ball(I,D,tex,rm,P,c,out,sd,last,S=2.,R0=.085,A0=.02):
    up=np.array([0,1.,0]); up=up-out*(up@out); up/=np.linalg.norm(up); si=np.cross(out,up); d=P-c; L=np.linalg.norm(d,axis=1); al=np.arccos(np.clip(d@out/np.maximum(L,1e-9),-1,1)); t=(np.pi-al)*R0; a=np.arctan2(d@si,d@up); uv=D['TEXCOORD_0']; TH=tex.shape[0]; id_=np.arange(len(I)); cc=uv[I].mean(1); kc=rm[(cc[:,1]*TH).astype(int),(cc[:,0]*TH).astype(int)]
    m=(id_<last)&(L[I].max(1)<.24)&(L[I].min(1)>.012)&((P[I][:,:,0]*sd).min(1)>.03)&(kc<3); W_=int(2*np.pi*R0*1000*S); Hh=int((np.pi*R0+.02)*1000*S); im=np.zeros((Hh,W_,3),np.uint8); zb=np.full((Hh,W_),-9.); tid=np.full((Hh,W_),-1); cl=np.zeros((Hh,W_),np.uint8); co=D['COLOR_0'][:,:3]/255.
    for i in id_[m]:
        q=I[i]; A=a[q].copy(); A=np.where(A-A[0]>np.pi,A-2*np.pi,np.where(A-A[0]<-np.pi,A+2*np.pi,A))
        for sh in (0,2*np.pi,-2*np.pi):
            x=(A+sh+np.pi)*R0*1000*S; y=(t[q]+.02)*1000*S; x0,x1=int(max(0,np.floor(x.min()))),int(min(W_,np.ceil(x.max())+1)); y0,y1=int(max(0,np.floor(y.min()))),int(min(Hh,np.ceil(y.max())+1))
            if x1<=x0 or y1<=y0: continue
            den=(y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
            if abs(den)<1e-9: continue
            X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)); b0=((y[1]-y[2])*(X-x[2])+(x[2]-x[1])*(Y-y[2]))/den; b1=((y[2]-y[0])*(X-x[2])+(x[0]-x[2])*(Y-y[2]))/den; b=np.stack([b0,b1,1-b0-b1],2); z=b@L[q]; k_=(b.min(2)>=-1e-6)&(z>zb[y0:y1,x0:x1])
            if not k_.any(): continue
            w=b[k_]; u=w@uv[q]; iy,ix=np.clip((u[:,1]*TH).astype(int),0,TH-1),np.clip((u[:,0]*TH).astype(int),0,TH-1); im[y0:y1,x0:x1][k_]=np.clip(tex[iy,ix]*(w@co[q]),0,255).astype(np.uint8); zb[y0:y1,x0:x1][k_]=z[k_]; tid[y0:y1,x0:x1][k_]=i; cl[y0:y1,x0:x1][k_]=rm[iy,ix]
    return im,tid,cl,zb,dict(t=t,a=a,r=L,L=np.pi*R0,m=m,S=S,R0=R0)
def classes(n,H=None): r=np.round(np.array(Image.open(f'/tmp/kn/g11/rm_{n}.webp').convert('L'))/60).astype(int); return np.where(r==1,2,r)
if __name__=='__main__':
    from hemline import line,smooth
    n='sofia'; I,D,JP,tex=unbin(f'{sys.argv[1]}/r_{n}.bin'); rm=classes(n); out=[]; b_=int(open(f'{sys.argv[1]}/ab_{n}.txt').read().split()[1]) if __import__('os').path.exists(f'{sys.argv[1]}/ab_{n}.txt') else BR[n][1]
    for b in (5,8):
        P,N,c,o_=armview(n,D,JP,b); im,tid,cl,zb,o=ball(I,D,tex,rm,P,c,o_,np.sign(JP[b][0]),len(I)); l,con=line(cl,zb,o,lo=.05); s=smooth(l,con,15,4); x=np.linspace(0,im.shape[1]-1,len(l)); print(b,np.bincount(cl[zb>-5]),l.min(),l.max())
        for g in range(0,im.shape[0],40): im[g,::6]=(255,255,0); cv2.putText(im,'%d'%(g/2-20),(0,g+8),0,.35,(255,0,0),1)
        cv2.polylines(im,[np.stack([x,(l+.02)*2000],1).astype(np.int32)],False,(255,0,255),1); cv2.polylines(im,[np.stack([x,(s+.02)*2000],1).astype(np.int32)],False,(0,255,0),1); out+=[im,np.zeros((im.shape[0],8,3),np.uint8)]
    cv2.imwrite('/tmp/cs/ball.jpg',cv2.cvtColor(np.hstack(out),cv2.COLOR_RGB2BGR),[1,92])
