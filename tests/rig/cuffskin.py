# cuffskin.py IN OUT : the skin just below the short sleeves (Ricardo, Matilde, Agostinho, Tomas). Triangles of old cloth had been painted over one by one there and stood out as dark and pale teeth;
# now the colour of the arm runs up to the cuff in one piece, with a soft shadow under the hem.
import sys,os,shutil; from hemline import *; from hemcut import pure; from rebin import rebin; import tailor as TL
def main(n,src,dst):
    I,D,JP,tex=unbin(f'{src}/r_{n}.bin'); rm=np.round(np.array(Image.open(f'/tmp/kn/g13/rm_{n}.webp').convert('L'))/60).astype(int); rm=np.where(rm==1,2,rm); H=tex.shape[0]; D=dict(D); soft=cv2.GaussianBlur(tex.astype('f4'),(0,0),2.5); PU=pure(rm,0,9); n0=len(I)
    us=np.zeros((H,H),np.uint8); dom=D['JOINTS_0'][np.arange(len(D['W'])),D['W'].argmax(1)]
    for q in np.round((D['TEXCOORD_0'][I[np.isin(dom,(5,6,8,9))[I].all(1)]]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(us,q,1,cv2.LINE_8,4)
    S=28; x0,y0,sd,mn,bad=TL.patch(tex,rm,us,0,S,.25); pc=np.percentile(tex[y0:y0+S,x0:x0+S].reshape(-1,3),50,0).astype(float); print(n,'patch',pc,'%.1f %d'%(sd,bad))
    for b in (5,8):
        P=D['POSITION'].astype(float); im,tid,cl,zb,o=roll(I,D,JP,tex,rm,b,rest=(P,JP)); l,con=line(cl,zb,o,lo=.04); s=smooth(l,con,31,5); K=len(s); d=o['t']-np.interp((o['a']+np.pi)/(2*np.pi)*(K-1),np.arange(K),s); uv=D['TEXCOORD_0']; dm=D['JOINTS_0'][np.arange(len(P)),D['W'].argmax(1)]; c=uv[I].mean(1); kc=rm[(c[:,1]*H).astype(int),(c[:,0]*H).astype(int)]
        w=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); nw=w.max()+1; F=w[I]; R=np.isin(dm,(b,b+1))[I].all(1)&((kc==0)|(d[I].max(1)>.0016))&(d[I].max(1)>-.03)&(d[I].min(1)<.036)&(o['r'][I].max(1)<.12)
        px=(np.clip((uv[:,1]*H).astype(int),0,H-1),np.clip((uv[:,0]*H).astype(int),0,H-1)); co=soft[px]*D['COLOR_0'][:,:3]/255.; f=F[R]; rest=np.zeros(nw,bool); rest[F[~R&(kc==0)]]=True; vi=np.unique(I[R]); dw=np.zeros(nw); dw[w]=d
        q=vi[PU[px][vi]&rest[w[vi]]&(d[vi]>.030)]; kn=np.zeros(nw); val=np.zeros((nw,3)); np.add.at(kn,w[q],1); np.add.at(val,w[q],co[q]); val/=np.maximum(kn,1)[:,None]; know=kn>0; u=np.unique(f)
        e=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]); e=np.unique(np.concatenate([e,e[:,::-1]]),axis=0); e=e[e[:,0]!=e[:,1]]; dg=np.maximum(np.bincount(e[:,0],minlength=nw),1); av=lambda Y:np.stack([np.bincount(e[:,0],Y[e[:,1],k],minlength=nw) for k in range(3)],1)/dg[:,None]; fr=np.zeros(nw,bool); fr[u]=True; fr&=~know; val[fr]=val[know].mean(0)
        for _ in range(600): val=np.where(fr[:,None],av(val),val)
        k_=np.clip(dw/.016,0,1); k_=k_*k_*(3-2*k_); val=val*(1-.36*(1-k_))[:,None]; L=S-8; mm=1.35e-3; q=P[vi]; nuv=np.stack([x0+4+TL.tri((q[:,0]+q[:,2]+1)/mm,L),y0+4+TL.tri((q[:,1]+2)/mm,L)],1)/H; r_=val[w[vi]]/pc
        print('   arm',b,'cuff at %.3f to %.3f'%(s.min(),s.max()),'triangles',int(R.sum()),'corners',len(vi),'known',int(know[u].sum()),'of',len(u),'brighter than the patch %.2f'%(r_>1.03).mean())
        ad={k:D[k][vi].copy() for k in D}; ad['TEXCOORD_0']=nuv.astype(uv.dtype); ad['COLOR_0'][:,:3]=np.round(np.clip(r_,0,1)*255); base=len(P); D={k:np.concatenate([D[k],ad[k]]) for k in D}; mp=np.full(base,-1); mp[vi]=np.arange(len(vi))+base; I=I.copy(); I[R]=mp[I[R]]
    print(n,'corners',rebin(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin',I,D)); shutil.copy(f'{src}/ab_{n}.txt',f'{dst}/ab_{n}.txt')
if __name__=='__main__':
    src,dst=sys.argv[1:3]; os.makedirs(dst,exist_ok=True)
    for n in (sys.argv[3].split(',') if len(sys.argv)>3 else ('ricardo','matilde','agostinho','tomas')): main(n,src,dst)
