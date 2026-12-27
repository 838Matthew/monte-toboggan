# which faces show their back from the front, with the arms lifted by DEG
import sys; DG=sys.argv[1]
s=open("/tmp/crew/arm.py").read(); i=s.index("for u,f,hh,sz in"); exec(s[:i]); i=s.index("def pose_"); j=s.index("o=[]"); exec(s[i:j])
L=np.load('/tmp/crew/lining.npz'); keep[L['D']]=False; I[L['X']]=I[L['X']][:,[0,2,1]]; P=np.load('/tmp/crew/p3.npy').astype(float); N=np.load('/tmp/crew/n3.npy').astype(float); nP=len(P); nK=keep.sum(); LV=L['V']; PA=np.vstack([P,LV]); full=np.vstack([full,L['F']]); N=np.vstack([N,L['N']]); IA=np.vstack([I[keep],L['T']+nP]); kid=np.where(keep)[0]
sx=1
for dg in [int(v) for v in DG.split(',')]:
    Q,_=pose_(dg,PA); T=Q[IA]
    for side,ax in (('front',1),('back',-1)):
        n=300; z=np.linspace(-.2,.2,n); y=np.linspace(.03,.30,int(n*.27/.4)); buf=np.full((len(y),n),-9.); fid=np.full((len(y),n),-1)
        A,B,C=T[:,0],T[:,1],T[:,2]; mn=T[:,:,1:].min(1); mx=T[:,:,1:].max(1); cand=np.where((mx[:,1]>-.2)&(mn[:,1]<.2)&(mx[:,0]>.03)&(mn[:,0]<.3))[0]
        for t in cand:
            i0,i1=np.searchsorted(y,[mn[t,0],mx[t,0]]); j0,j1=np.searchsorted(z,[mn[t,1],mx[t,1]])
            if i0==i1 or j0==j1: continue
            Y,Z=np.meshgrid(y[i0:i1],z[j0:j1],indexing='ij'); a,b,c=A[t],B[t],C[t]; d=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1])
            if abs(d)<1e-12: continue
            u=((Y-a[1])*(c[2]-a[2])-(Z-a[2])*(c[1]-a[1]))/d; v=((b[1]-a[1])*(Z-a[2])-(b[2]-a[2])*(Y-a[1]))/d; m=(u>=0)&(v>=0)&(u+v<=1); X=ax*(a[0]+u*(b[0]-a[0])+v*(c[0]-a[0])); sub=buf[i0:i1,j0:j1]; k=m&(X>sub); sub[k]=X[k]; fid[i0:i1,j0:j1][k]=t
        nn=np.cross(B-A,C-A); f=fid[fid>=0]; back=(nn[fid,0]*ax<0)&(fid>=0); print(dg,side,'back faces showing',back.sum(),'of',(fid>=0).sum())
        import collections; q_=np.unique(fid[back]); VIS=globals().setdefault('VIS',set()); VIS.update(int(kid[t]) for t in q_ if t<nK); np.save('/tmp/crew/vis_%s.npy'%DG,np.array(sorted(VIS),int))
        for (kind),c_ in collections.Counter(('arm-lining' if t-nK<1152 else 'body-lining') if t>=nK else ('arm' if (full[IA[t]]@isF).mean()>.5 else 'body') for t in fid[back]).items(): yy,zz_=np.where(back&np.array([[((('arm-lining' if t-nK<1152 else 'body-lining') if t>=nK else ('arm' if (full[IA[t]]@isF).mean()>.5 else 'body'))==kind) if t>=0 else False for t in r] for r in fid])); print('   ',kind,c_,'y',y[yy].min().round(3),y[yy].max().round(3),'z',z[zz_].min().round(3),z[zz_].max().round(3))
        img=np.full(fid.shape+(3,),90,np.uint8); img[fid>=0]=(200,200,200); img[(fid>=nK)]=(230,200,120); img[(fid>=nK+1152)]=(120,220,230); img[back]=(60,60,255); img[back&(fid>=nK)]=(255,60,60); img[back&(fid>=nK+1152)]=(255,0,255)
        cv2.imwrite('/tmp/cs/gap_%d_%s.png'%(dg,side),cv2.resize(img[::-1,::-1 if ax>0 else 1],None,fx=3,fy=3,interpolation=0))
