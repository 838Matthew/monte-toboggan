# cuffin.py IN OUT TAIL MASK [back] : the shreds of the old sleeve that look out below the new cuff (or stand inside it) are folded away. TAIL = triangles of the standing clothes in riders.js.
import sys; sys.path.insert(0,'/tmp/kn'); from kn2 import *; from PIL import Image; from rebin import rebin
def main(src,dst,tail,mask,back=.025):
    I,D,JP,tex=unbin(src); H=tex.shape[0]; RM=np.round(np.array(Image.open(mask).convert('L').resize((H,H),0))/60).astype(int); I=I.copy(); P=D['POSITION'].astype(float); uv=D['TEXCOORD_0'].astype(float); j=D['JOINTS_0'].astype(int); W=D['W']; dom=j[np.arange(len(P)),W.argmax(1)]
    T=I[:-tail]; c=P[T].mean(1); g=uv[T].mean(1); k=RM[tuple(np.clip((g*H).astype(int),0,H-1).T[::-1])]; flat=(uv[T].max(1)-uv[T].min(1)).max(1)<1e-5; gone=np.zeros(len(T),bool)
    for js in ((5,6),(8,9)):
        sh,el=JP[js[0]],JP[js[1]]; ax=(el-sh)/np.linalg.norm(el-sh); L=np.linalg.norm(el-sh); m=np.isin(dom[T],js).all(1); al=((c-sh)@ax)/L; e1=np.cross(ax,[0,0,1.]); e1/=np.linalg.norm(e1); e2=np.cross(ax,e1); an=np.arctan2((c-sh)@e2,(c-sh)@e1)
        q=m&flat; A=np.linspace(-np.pi,np.pi,73); rim=np.array([np.percentile(al[q][np.abs((an[q]-a+np.pi)%(2*np.pi)-np.pi)<.12],97) for a in A]); lo=np.interp(an,A,rim); gone|=m&~flat&(k==1)&(al>lo-back)
    print('folded away',int(gone.sum())); I[:-tail][gone]=I[:-tail][gone][:,:1]; rebin(src,dst,I,D)
if __name__=='__main__': main(sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4],*(float(x) for x in sys.argv[5:]))
