# portraits.py SRC_DIR OUT_DIR : the six riders' portraits (rp_NAME.jpg, 256 x 256) came with two different studio greys. Each head is cut out hair by hair
# (closed-form matting, Levin et al. 2008, on a rough map made from the distance to the plain grey), framed alike and set in front of one evening sky. The grey originals: git show 92fd1ad:monte/textures/rp_NAME.jpg
import sys,numpy as np,cv2
from scipy import ndimage as nd,sparse
from scipy.sparse.linalg import spsolve
SRC,OUT=sys.argv[1:3]; NAMES=sys.argv[3:] or ['sofia','ricardo','matilde','agostinho','tomas','amelia']; N=256; H=384
yy,xx=np.mgrid[0:N,0:N]/(N-1.)*2-1; A=np.stack([np.ones((N,N)),xx,yy,xx*xx,yy*yy,xx*yy],2).reshape(-1,6)
def matte(I,tri,e=1e-6,r=1):
    h,w=tri.shape; ix=np.arange(h*w).reshape(h,w); k=(2*r+1)**2; win=np.lib.stride_tricks.sliding_window_view(ix,(2*r+1,2*r+1)).reshape(-1,k); W=I.reshape(-1,3)[win]; mu=W.mean(1,keepdims=True); d=W-mu
    inv=np.linalg.inv(np.einsum('nki,nkj->nij',d,d)/k+e/k*np.eye(3)); G=np.eye(k)-(1+np.einsum('nki,nij,nlj->nkl',d,inv,d))/k
    L=sparse.coo_matrix((G.ravel(),(np.repeat(win,k,1).ravel(),np.tile(win,(1,k)).ravel())),shape=(h*w,)*2).tocsr(); kn=(tri!=.5).ravel()*100.; return spsolve(L+sparse.diags(kn),kn*tri.ravel()).reshape(h,w).clip(0,1)
def sky(S):
    v=np.linspace(0,1,S)[:,None]; u=np.linspace(-1,1,S)[None]; st=[(0,(74,122,148)),(.42,(132,168,176)),(.74,(226,194,152)),(1,(222,158,108))]
    c=np.stack([np.interp(v[:,0],[a for a,_ in st],[b[k] for _,b in st]) for k in range(3)],1)[:,None]*np.ones((1,S,1)); g=np.exp(-((u-.55)**2/.5+(v-.7)**2/.06))[...,None]; return c+(np.array([255,226,176.])-c)*.55*g
for n in NAMES:
    I=cv2.imread(f'{SRC}/rp_{n}.jpg')[:,:,::-1].astype(float); m=np.zeros((N,N),bool); m[:40]=1; m[:150,:20]=m[:150,-20:]=1
    for _ in range(6):   # the plain grey, a little lighter on one side
        w=np.linalg.lstsq(A[m.ravel()],I[m],rcond=None)[0]; B=(A@w).reshape(N,N,3); D=np.abs(cv2.GaussianBlur(I-B,(0,0),.7)).max(2); lab,_=nd.label(D<7); m=np.isin(lab,np.unique(np.r_[lab[0],lab[:150,0],lab[:150,-1]])[1:] if (lab[0]==0).any() else np.unique(np.r_[lab[0],lab[:150,0],lab[:150,-1]]))&(D<7)
    gc=np.where(m,0,3).astype(np.uint8); gc[nd.binary_erosion(m,iterations=5,border_value=1)]=0; s=nd.binary_erosion(~m,iterations=9,border_value=1); gc[s]=1; gc[(gc==0)&~nd.binary_erosion(m,iterations=5,border_value=1)]=2
    cv2.grabCut(I[:,:,::-1].astype(np.uint8),gc,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK); f=nd.binary_fill_holes(np.isin(gc,(1,3))); l,_=nd.label(f); f=l==np.bincount(l[l>0]).argmax()
    tri=np.full((N,N),.5); tri[nd.binary_erosion(f,iterations=5,border_value=1)]=1; tri[~nd.binary_dilation(f|(D>16),iterations=5)]=0; 
    hole,_=nd.label((D<9)&{'matilde':yy>-.3,'amelia':(yy>-.05)&(np.abs(xx)>.30)&(D<5)}.get(n,yy>9)); big=np.bincount(hole.ravel())>25; big[0]=False; tri[nd.binary_dilation(big[hole],iterations=3)&(tri==1)]=.5; tri[big[hole]]=0   # grey seen between two strands
    a=matte(I/255,tri); a=np.clip((a-.03)/.94,0,1)
    # a spot can hold no more hair than its colour has moved from the grey towards the hair next to it (counts only where the two differ clearly)
    so=(a>.95).astype(float); g=lambda q,k:cv2.GaussianBlur(q,(0,0),k); nb=g(I*so[...,None],5)/np.maximum(1e-3,g(so,5))[...,None]; v=nb-B; q=(v*v).sum(2); pj=(((I-B)*v).sum(2)/np.maximum(q,1)); tr=np.clip((np.sqrt(q)-35)/50,0,1); un=tri==.5; a=np.where(un,a*(1-tr)+tr*np.minimum(a,(pj*1.12-.04).clip(0,1)),a)
    # the colour of the hair itself, without the grey that shines through it: from the solid neighbours where it is thin
    F=(I-(1-a[...,None])*B)/np.maximum(a,.05)[...,None]; so=(a>.9).astype(float); nb=cv2.GaussianBlur(F*so[...,None],(0,0),4)/np.maximum(1e-3,cv2.GaussianBlur(so,(0,0),4))[...,None]; t=np.clip((a-.35)/.5,0,1)[...,None]; F=np.where(a[...,None]>.97,I,np.clip(F*t+nb*(1-t),0,255)); F=np.where((cv2.GaussianBlur(so,(0,0),4)<2e-3)[...,None],I,F)
    # framed alike: the head takes the same height, its top at the same place
    row=(a[:,60:200]>.5).sum(1); top=np.nonzero(row>14)[0][0]; sc={'sofia':1.13,'ricardo':1.17,'matilde':1.17,'agostinho':1.24,'tomas':1.17,'amelia':1.17}[n]*H/N; col=np.average(np.arange(N),weights=(a[top:top+90]>.5).sum(0)+1e-6); M=np.float32([[sc,0,H/2-sc*col],[0,sc,H*.13-sc*top]])
    lo=(H-M[1,2])/sc; print(n,'top',top,'middle',round(col),'last row used',round(lo,1),'of',N); assert lo<=N
    P=cv2.warpAffine(F*a[...,None],M,(H,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); al=cv2.warpAffine(a,M,(H,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).clip(0,1)[...,None]; q=P+sky(H)*(1-al)
    q=q+(q-cv2.GaussianBlur(q,(0,0),1.2))*.35; q=cv2.resize(q.clip(0,255),(H,H)); cv2.imwrite(f'{OUT}/rp_{n}.jpg',cv2.resize(q[:,:,::-1],(300,300),interpolation=cv2.INTER_AREA).round().astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,90,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444])
