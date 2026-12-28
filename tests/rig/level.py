# level.py IN.bin OUT.bin NAME [classes] : takes away the edges between the pieces of a rider's picture.
# The picture of a rider is cut into hundreds of pieces, painted from different sides, and they do not agree about the brightness of the same cloth: that shows as dark or pale patches like camouflage.
# Every piece gets a soft gain, corner by corner, so that two pieces that meet have the same colour where they meet and nothing inside a piece changes suddenly. Folds, buttons and seams stay.
import sys; sys.path.insert(0,'/tmp/kn'); from kn2 import *; from PIL import Image; from shin import repaint
from scipy.sparse import coo_matrix,diags,vstack; from scipy.sparse.linalg import spsolve; from scipy.sparse.csgraph import connected_components
def used(D,I,H):   # how many triangles use each point of the picture
    c=np.zeros((H,H),np.uint8)
    for q in np.round((D['TEXCOORD_0'][I]*H-.5)*16).astype(np.int32): t=np.zeros((1,1)); x0,y0=(q.min(0)>>4)-1; x1,y1=(q.max(0)>>4)+2; x0,y0=max(x0,0),max(y0,0); w=np.zeros((max(y1-y0,1),max(x1-x0,1)),np.uint8); cv2.fillConvexPoly(w,q-np.array([x0,y0])*16,1,cv2.LINE_8,4); s=c[y0:y1,x0:x1]; w=w[:s.shape[0],:s.shape[1]]; s+=w; np.minimum(s,200,out=s)
    return c
def main(src,dst,n,classes=(0,1,2,3),lam=.06,mu=2e-4,most=2.2,keep=None,q=90,mask=None):
    I,D,JP,tex=unbin(src); H=tex.shape[0]; rm=np.round(np.array(Image.open(mask or f'/tmp/w63/descida/textures/rm_{n}.webp').convert('L').resize((H,H),0))/60).astype(int); uv=D['TEXCOORD_0']; P=D['POSITION']; V=len(P); C=np.clip(D['COLOR_0'][:,:3].astype(float),3,255)/255
    cen=uv[I].mean(1); pu=uv[I]*.72+cen[:,None]*.28; ij=np.clip((pu*H).astype(int),0,H-1); t=cv2.blur(tex,(3,3)).astype(float)+2; cl=rm[ij[...,1],ij[...,0]]; col=np.log(t[ij[...,1],ij[...,0]]*C[I])
    f=np.zeros((V,3)); k=np.zeros(V); np.add.at(f,I.ravel(),col.reshape(-1,3)); np.add.at(k,I.ravel(),1); f/=np.maximum(k,1)[:,None]; votes=np.zeros((V,5)); np.add.at(votes,(I.ravel(),cl.ravel()),1); vc=votes.argmax(1); pure=votes.max(1)>=.8*np.maximum(k,1)
    cnt=used(D,I,H); over=np.zeros(V,bool); o=cnt[ij[...,1],ij[...,0]]>14; over[np.unique(I[o.any(1)])]=True      # places that many corners share (cloth sewn on later) stay as they are
    hd=int(np.argmax(JP[:,1])); over|=(D['JOINTS_0'][np.arange(V),D['W'].argmax(1)]==hd)&(D['W'].max(1)>.6)      # the head too: the other faces (fx_NAME) are painted to fit it
    w=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); od=np.argsort(w,kind='stable'); same=w[od][1:]==w[od][:-1]; a,b=od[1:][same],od[:-1][same]; ok=(vc[a]==vc[b])&pure[a]&pure[b]&np.isin(vc[a],classes)&(np.abs(f[a]-f[b]).max(1)<1.1)&(np.linalg.norm(uv[a]-uv[b],axis=1)>1e-4); 
    if keep is not None: ok&=keep(P[a])
    a,b=a[ok],b[ok]; print(n,'corners',V,'shared',int(over.sum()),'meeting points',len(a),'step before %.3f'%np.abs(f[a]-f[b]).mean())
    e=np.concatenate([I[:,[0,1]],I[:,[1,2]],I[:,[2,0]]]); e=np.unique(np.sort(e,1),axis=0); e=e[vc[e[:,0]]==vc[e[:,1]]]; row=lambda i,j,s:coo_matrix((np.r_[np.full(len(i),s),np.full(len(i),-s)],(np.r_[np.arange(len(i))]*1 if 0 else np.r_[np.arange(len(i)),np.arange(len(i))],np.r_[i,j])),(len(i),V))
    A=vstack([row(a,b,1.),row(e[:,0],e[:,1],lam**.5),diags(np.where(over,30.,mu**.5))]).tocsr(); B=np.concatenate([-(f[a]-f[b]),np.zeros((len(e),3)),np.zeros((V,3))]); g=np.stack([spsolve((A.T@A).tocsc(),A.T@B[:,c]) for c in range(3)],1); g=np.clip(g,-np.log(most),np.log(most)); print('   step now %.3f'%np.abs(f[a]+g[a]-f[b]-g[b]).mean(),'gain from %.2f to %.2f, changed by more than 5 %%: %.0f %% of the corners'%(np.exp(g.min()),np.exp(g.max()),(np.abs(g).max(1)>.05).mean()*100))
    G=np.zeros((H,H,3),'f4'); W=np.zeros((H,H),'f4'); T=I[(np.abs(g[I]).max((1,2))>.004)]; qs=uv[T]*H-.5
    for q3,gg in zip(qs,g[T]):
        x0,y0=np.maximum(np.floor(q3.min(0)).astype(int)-1,0); x1,y1=np.minimum(np.ceil(q3.max(0)).astype(int)+2,H); (ax,ay),(bx,by),(cx,cy)=q3; d=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy)
        if abs(d)<1e-9 or x1<=x0 or y1<=y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)); l0=((by-cy)*(X-cx)+(cx-bx)*(Y-cy))/d; l1=((cy-ay)*(X-cx)+(ax-cx)*(Y-cy))/d; l2=1-l0-l1; m=np.minimum(np.minimum(l0,l1),l2)>-.02; w_=m.astype('f4'); G[y0:y1,x0:x1]+=((np.clip(l0,0,1)[...,None]*gg[0]+np.clip(l1,0,1)[...,None]*gg[1]+np.clip(l2,0,1)[...,None]*gg[2])*w_[...,None]).astype('f4'); W[y0:y1,x0:x1]+=w_
    G/=np.maximum(W,1)[...,None]; free=cnt==0; s=cv2.GaussianBlur((W>0).astype('f4'),(0,0),2.); near=cv2.GaussianBlur(G*(W>0)[...,None],(0,0),2.)/np.maximum(s,1e-3)[...,None]; G=np.where(((W==0)&free&(s>.01))[...,None],near,G)
    out=np.clip((tex.astype('f4')+1)*np.exp(G)-1,0,255).round().astype(np.uint8); print('   ',repaint(src,dst,out,q)); return out
# mu: how strongly a piece keeps its own colour away from its edge. 2e-4 lets whole patches change (Amelia's skirt), 2e-3 only blends some 3 cm along the edges (shirts: else one half turns white because of the dark line beside the buttons)
if __name__=='__main__': a=sys.argv; main(*a[1:4],classes=tuple(int(v) for v in a[4].split(',')) if len(a)>4 else (0,1,2,3),mu=float(a[5]) if len(a)>5 else 2e-4,mask=a[6] if len(a)>6 else None)
