# unviolet.py NAME[:rim] ... : pictures cut out of a magenta sheet kept violet leaves and rims. Every violet point takes the hue of the nearest clean one and keeps its own lightness.
# NAME: whole picture (plants without violet flowers); NAME:deep: greyish leaves too (the fern); NAME:rim: only the outermost points (people, pink flowers). Reads the version in git (HEAD), writes descida/textures/NAME.webp
import io,subprocess,sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
top=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); base=os.environ.get('REV','HEAD')
for arg in sys.argv[1:]:
    n,_,mode=arg.partition(':'); f=f'{top}/descida/textures/{n}.webp'
    raw=subprocess.run(['git','-C',top,'show',f'{base}:descida/textures/{n}.webp'],capture_output=True).stdout; im=Image.open(io.BytesIO(raw)).convert('RGBA'); A=np.asarray(im).astype(np.float32).copy()
    a=A[:,:,3]; solid=a>24; R,G,B=A[:,:,0],A[:,:,1],A[:,:,2]; v=np.minimum(R,B)-G+(9 if mode=='deep' else 0); d=nd.distance_transform_edt(np.pad(solid,1))[1:-1,1:-1]
    bad=solid&(v>1.5)
    if mode=='rim': bad&=d<3
    else: bad&=~((R>1.6*B)&(R>1.6*G))   # red petals stay red
    good=solid&~bad&(v<(0 if mode in ('rim','deep') else -8))&(d>1.5 if mode=='rim' else True)
    if not good.any() or not bad.any(): print(n,'nothing to do'); continue
    lum=R*.3+G*.59+B*.11; hue=A[:,:,:3]/np.maximum(lum,6)[...,None]
    # hue of the clean surroundings, near ones first
    idx=nd.distance_transform_edt(~good,return_distances=False,return_indices=True); near=hue[idx[0],idx[1]]; w=nd.gaussian_filter(good.astype(np.float32),5)+1e-4; near=np.where((w>.02)[...,None]&(near[:,:,1]>near[:,:,0]*.72)[...,None],np.stack([nd.gaussian_filter(hue[:,:,c]*good*(hue[:,:,1]>hue[:,:,0]*.72),5) for c in range(3)],-1)/np.maximum(nd.gaussian_filter((good&(hue[:,:,1]>hue[:,:,0]*.72)).astype(np.float32),5),1e-4)[...,None],near)
    k=np.clip(v/10,0,1)[...,None]; leaf=near[:,:,1]>near[:,:,0]*.72; light=np.where(leaf&(mode!='rim'),(G+.25*np.clip(v,0,60))/np.maximum(near[:,:,1],.3),lum*.96)   # leaves: the magenta made them lighter, the green tells the truth
    new=np.clip(near*light[...,None],0,255); out=A[:,:,:3]*(1-k)+new*k
    A[:,:,:3]=np.where(bad[...,None],out,A[:,:,:3])
    clear=~solid; j=nd.distance_transform_edt(clear,return_distances=False,return_indices=True); A[:,:,:3]=np.where(clear[...,None],A[j[0],j[1],:3],A[:,:,:3])   # under the clear part the colour goes on, so small pictures of it get no rim
    Image.fromarray(np.clip(A+.5,0,255).astype(np.uint8)).save(f,'WEBP',quality=int(os.environ.get('Q','88')),method=6)
    print(n,im.size,'violet %.1f%%'%(100*bad.sum()/solid.sum()),len(raw),'->',os.path.getsize(f))
