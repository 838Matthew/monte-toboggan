# the skin of each leg, rolled out flat: across = round the leg (middle = the back of it), down = down the leg; 1 mm a point
import sys; sys.path.insert(0,'/tmp/au'); from pose import *
ST=both(dict(lLu=(.1,-1,.02),lLf=(.06,-1,-.04),aLu=(.5,-.9,0),aLf=(.4,-.9,.1)))
R0,HU,HD,FI=.075,.27,.30,np.radians(125); MM=.001; WD=int(2*FI*R0/MM); HT=int((HU+HD)/MM)
def leg(n,d='/tmp/rig2/g9'):
    I,D,JP,tex=load(f'{d}/r_{n}.glb'); P,N=skin(D,JP,ST); R,T=bones(JP,ST); rm=np.array(Image.open(f'{d}/rm_{n}.webp').convert('L')); rm=np.round(rm/60).astype(int); out={}
    dom=D['JOINTS_0'][np.arange(len(P)),D['W'].argmax(1)].astype(int)
    for side,(h,k,a) in dict(L=(11,12,13),R=(14,15,16)).items():
        q=np.isin(dom,(h,k,a)); keep=np.nonzero(q[I].sum(1)>=2)[0]; y=P[:,1]; ky=T[k][1]
        ax=np.stack([np.interp(y,[T[a][1],T[k][1],T[h][1]],[T[a][c],T[k][c],T[h][c]]) for c in(0,2)],1); dx=P[:,0]-ax[:,0]; dz=P[:,2]-ax[:,1]; fi=np.arctan2(dx,-dz); r=np.hypot(dx,dz)
        S=np.stack([(fi+FI)*R0/MM,(ky+HU-y)/MM],1); out[side]=dict(S=S,r=r,keep=keep,ky=ky)
    return I,D,JP,tex,rm,P,N,out
def roll(I,D,tex,rm,N,o,cls=True):
    S,r=o['S'],o['r']; zb=np.full((HT,WD),-1.); im=np.zeros((HT,WD,3),np.uint8); tid=np.full((HT,WD),-1,int); cm=np.zeros((HT,WD),np.uint8); TT=D['TEXCOORD_0']; C=D['COLOR_0'][:,:3].astype(float)/255; H=tex.shape[0]
    for t in o['keep']:
        i=I[t]; A=S[i]
        if np.ptp(A[:,0])>WD*.7: continue
        a,b,c=A; de=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        if abs(de)<1e-9: continue
        lo=np.floor(A.min(0)).astype(int); hi=np.ceil(A.max(0)).astype(int)+1; x0,y0=max(lo[0],0),max(lo[1],0); x1,y1=min(hi[0],WD),min(hi[1],HT)
        if x0>=x1 or y0>=y1: continue
        X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5); w1=((X-a[0])*(c[1]-a[1])-(Y-a[1])*(c[0]-a[0]))/de; w2=((b[0]-a[0])*(Y-a[1])-(b[1]-a[1])*(X-a[0]))/de; w0=1-w1-w2; m=(w0>=-1e-6)&(w1>=-1e-6)&(w2>=-1e-6); zz=w0*r[i[0]]+w1*r[i[1]]+w2*r[i[2]]; s=zb[y0:y1,x0:x1]; m&=zz>s
        if not m.any(): continue
        s[m]=zz[m]; W=np.stack([w0[m],w1[m],w2[m]],1); uv=W@TT[i]; ty,tx=np.clip((uv[:,1]*H).astype(int),0,H-1),np.clip((uv[:,0]*H).astype(int),0,H-1); im[y0:y1,x0:x1][m]=np.clip(tex[ty,tx]*np.sqrt(W@C[i]),0,255); tid[y0:y1,x0:x1][m]=t; cm[y0:y1,x0:x1][m]=rm[ty,tx]
    return im,tid,cm,zb
if __name__=='__main__':
    PAL=np.array([[0,0,0],[90,0,0],[0,90,0],[0,0,120],[90,90,0]],np.uint8); rows=[]
    for n in sys.argv[1:]:
        I,D,JP,tex,rm,P,N,o=leg(n); r=[]
        for s in 'LR':
            im,tid,cm,zb=roll(I,D,tex,rm,N,o[s]); np.savez_compressed(f'/tmp/kn/c_{n}_{s}.npz',im=im,tid=tid,cm=cm,zb=zb); q=im.copy()
            for g in range(0,HT,50): q[g,::4]=(255,255,0); cv2.putText(q,str(g),(0,g+9),0,.32,(255,255,0),1)
            for g in range(0,WD,50): q[::6,g]=(0,255,255); cv2.putText(q,str(g),(g,9),0,.32,(0,255,255),1)
            r+=[q,(im//2+PAL[cm%5])]
        cv2.imwrite(f'/tmp/kn/cy_{n}.jpg',cv2.cvtColor(np.hstack(r),cv2.COLOR_RGB2BGR),[1,92])
