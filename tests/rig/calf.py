# calf.py IN OUT names : loose crumbs that float beside a rider go; bare legs with a grey or blue shade painted on them get the warm colour of the rest of the leg (through the colours of the corners, the picture stays)
import sys,os,shutil; from kn2 import *; from hb import hipsbin; from rebin import rebin
from scipy.sparse.csgraph import connected_components; from scipy.sparse import coo_matrix; from scipy.spatial import cKDTree
def main(n,src,dst):
    I,D,JP,tex,rm,P,N,R,T,o=hipsbin(n,src); a,b=[int(v) for v in open(f'{src}/ab_{n}.txt').read().split()]; H=tex.shape[0]; w=np.unique(np.round(D['POSITION']*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); F=w[I]; k=w.max()+1
    Fa=F[a:]; e=np.vstack([Fa[:,[0,1]],Fa[:,[1,2]]]); lab=connected_components(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(k,k)),directed=False)[1][F[:,0]]; u,c=np.unique(lab,return_counts=True); sit=np.zeros(len(I),bool); cen=P[I].mean(1)
    for l in u[c<=8]:
        s=lab==l; s[:a]=False; away=~s; away[:a]=False; d=cKDTree(P[I[away]].reshape(-1,3)).query(P[I[s]].reshape(-1,3))[0].mean(); first=np.nonzero(s)[0][0]
        if d>.010 and a<=first<len(I)-b: sit|=s; print(n,'crumb of',int(s.sum()),'at',(cen[s].mean(0)-o['c']).round(3),'away %.3f'%d)
    uv=D['TEXCOORD_0']; dom=o['dom']; m_=(rm==0).astype('f4'); soft=cv2.GaussianBlur(tex.astype('f4')*m_[...,None],(0,0),7.)/np.maximum(cv2.GaussianBlur(m_,(0,0),7.),1e-3)[...,None]; xy=np.clip((uv*H).astype(int),0,H-1); col=soft[xy[:,1],xy[:,0]]*D['COLOR_0'][:,:3]/255.; cls=cv2.erode((rm==0).astype(np.uint8),np.ones((9,9),np.uint8))[xy[:,1],xy[:,0]]>0
    y=P[:,1]-o['c'][1]; leg=np.isin(dom,(11,12,14,15))&cls&(y<-.30); 
    if n!='tomas' or leg.sum()<500: print(n,'legs left as they are')
    else:
        q=col[leg]; gr,br=np.median(q[:,1]/q[:,0]),np.median(q[:,2]/q[:,0]); fg=np.clip(col[:,0]*(gr*1.02)/np.maximum(col[:,1],1),.70,1); fb=np.clip(col[:,0]*(br*1.03)/np.maximum(col[:,2],1),.62,1)
        # soft over the skin: the mean of the neighbours within 1.5 cm
        idx=np.nonzero(leg)[0]; tr=cKDTree(P[idx]); nb=tr.query(P[idx],k=24)[1]; fg[idx]=fg[idx][nb].mean(1); fb[idx]=fb[idx][nb].mean(1); D['COLOR_0']=D['COLOR_0'].astype(float); D['COLOR_0'][idx,1]*=fg[idx]; D['COLOR_0'][idx,2]*=fb[idx]
        print(n,'legs: green/red %.2f blue/red %.2f'%(gr,br),'changed by more than 5 %%: %d of %d'%((fg[idx]<.95).sum(),len(idx)),'most %.2f %.2f'%(fg[idx].min(),fb[idx].min()))
    rebin(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin',np.concatenate([I[:a],I[sit],I[a:][~sit[a:]]]),D); open(f'{dst}/ab_{n}.txt','w').write(f'{a+int(sit.sum())} {b}')
if __name__=='__main__':
    src,dst=sys.argv[1:3]; os.makedirs(dst,exist_ok=True)
    for n in sys.argv[3].split(','): main(n,src,dst)
