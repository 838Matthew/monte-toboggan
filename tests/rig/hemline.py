# hemline.py: where the hem of the shorts runs round the thigh (sitting model), as a smooth line
import sys; from thigh import *; from scipy.ndimage import gaussian_filter1d, median_filter
def line(cl,zb,o,K=360,lo=.24,hi=None):
    H,W_=cl.shape; T=(np.arange(H)/(1000*o['S'])-.02); g=np.linspace(0,W_-1,K).astype(int); out=np.zeros(K); con=np.zeros(K); r0=int((lo+.02)*1000*o['S'])
    for j,x in enumerate(g):
        c=cl[:,max(0,x-3):x+4]; ok=(zb[:,max(0,x-3):x+4]>-5); sk=((c==0)&ok).sum(1).astype(float); cv=((c==2)&ok).sum(1).astype(float); cost=np.cumsum(sk)+(cv.sum()-np.cumsum(cv)); cost[:r0]=1e9; i=int(cost.argmin()); tot=sk.sum()+cv.sum(); out[j]=T[i]; con[j]=1-cost[i]/max(tot,1)
        if min(sk.sum(),cv.sum())<60: con[j]=0
    ok=con>0; out=np.interp(np.arange(K),np.arange(-K,2*K)[np.tile(ok,3)],np.tile(out,3)[np.tile(ok,3)]); con=np.maximum(con,.02)
    return out,con
def smooth(l,con,md=21,sg=7): l=median_filter(l,md,mode='wrap'); return gaussian_filter1d(l*con,sg,mode='wrap')/gaussian_filter1d(con,sg,mode='wrap')
if __name__=='__main__':
    out=[]
    for n in sys.argv[2].split(','):
        f=f'{sys.argv[1]}'; I,D,JP,tex=unbin(f'{f}/r_{n}.bin'); rm=np.round(np.array(Image.open(f'/tmp/kn/g13/rm_{n}.webp').convert('L'))/60).astype(int); a,b=[int(v) for v in open(f'{f}/ab_{n}.txt').read().split()[:2]]; row=[]
        for leg in (11,14):
            from real import bones,put; M=bones(f'/tmp/kn/bn_{n}.json')[0]; Po=put(D,M)[0]; Jo=np.array([M[k][:3,:3]@JP[k]+M[k][:3,3] for k in range(17)]); im,tid,cl,zb,o=roll(I,dict(D,POSITION=Po),Jo,tex,rm,leg,last=len(I)-b,rest=(D['POSITION'],JP),up=M[leg][:3,:3]@np.array([0,1.,0])); print(n,leg,'classes',np.bincount(cl[zb>-5]),'triangles in the picture not only drawn sitting:',int((np.unique(tid)>=a).sum())); l,con=line(cl,zb,o); s=smooth(l,con); x=np.linspace(0,im.shape[1]-1,len(l)); im[(tid>=a)]=im[(tid>=a)]//2+np.array([0,0,110],np.uint8)
            cv2.polylines(im,[np.stack([x,(l+.02)*2000],1).astype(np.int32)],False,(255,255,0),1); cv2.polylines(im,[np.stack([x,(s+.02)*2000],1).astype(np.int32)],False,(0,255,0),2); row+=[im,np.zeros((im.shape[0],8,3),np.uint8)]
        out.append(np.hstack(row)[560:])
    w=max(x.shape[1] for x in out); q=cv2.cvtColor(np.vstack([np.pad(x,((0,6),(0,w-x.shape[1]),(0,0))) for x in out]),cv2.COLOR_RGB2BGR); cv2.imwrite('/tmp/cs/thigh.jpg',cv2.resize(q,None,fx=.9,fy=.9,interpolation=3),[1,92])
