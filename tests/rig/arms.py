# arms.py IN.bin OUT.bin NAME [strength] : the undersides of the arms, the wrists and the palms as light as the rest of the skin.
# The riders were modelled with their hands on their knees, so the picture holds the shade of that pose: dark brown palms and forearms, which showed as soon as an arm went up. The shade over some 2 cm is taken out, creases and nails stay.
import sys; sys.path.insert(0,'/tmp/kn'); from kn2 import *; from PIL import Image; from shin import repaint; from rebin import rebin; from level import used; from scipy.spatial import cKDTree
def low(P,N,f,s,ok):   # the mean of f round every corner, only over skin that faces much the same way
    t=cKDTree(P[ok]); fo,No=f[ok],N[ok]; out=np.zeros((len(P),f.shape[1])); d,i=t.query(P,k=96,distance_upper_bound=2.6*s); w=np.where(np.isfinite(d),np.exp(-.5*(np.minimum(d,9)/s)**2),0); i=np.minimum(i,len(fo)-1); w*=np.clip(np.einsum('nkj,nj->nk',No[i],N)+.15,0,1); return np.einsum('nk,nkj->nj',w,fo[i])/np.maximum(w.sum(1),1e-6)[:,None],w.sum(1)
def main(src,dst,n,k=.8,s=.02,q=90):
    I,D,JP,tex=unbin(src); H=tex.shape[0]; rm=np.round(np.array(Image.open(f'/tmp/w63/descida/textures/rm_{n}.webp').convert('L').resize((H,H),0))/60).astype(int); uv=D['TEXCOORD_0']; P=D['POSITION'].astype(float); N=D['NORMAL'].astype(float); V=len(P); C=np.clip(D['COLOR_0'][:,:3].astype(float),3,255)/255
    cen=uv[I].mean(1); pu=uv[I]*.72+cen[:,None]*.28; ij=np.clip((pu*H).astype(int),0,H-1); t=cv2.blur(tex,(5,5)).astype(float)+2; cl=rm[ij[...,1],ij[...,0]]; col=np.log(t[ij[...,1],ij[...,0]]*C[I]); f=np.zeros((V,3)); c=np.zeros(V); np.add.at(f,I.ravel(),col.reshape(-1,3)); np.add.at(c,I.ravel(),1); f/=np.maximum(c,1)[:,None]; sk=np.zeros(V); np.add.at(sk,I.ravel(),(cl.ravel()==0)*1.); sk=sk>=.8*np.maximum(c,1)
    j=D['JOINTS_0'].astype(int)[np.arange(V),D['W'].argmax(1)]; ar=np.isin(j,(5,6,7,8,9,10)); ok=ar&sk&(c>0); L=f@[.3,.6,.1]; a,b=np.percentile(L[ok],[60,82]); m=ok&(L>a)&(L<b); T=np.median(f[m],0); lo,w=low(P,N,f,s,ok); g=np.where((w>.5)[:,None],k*(T-lo),0); g=np.clip(g,-.12,.80); g[~ok]=0; g2,w=low(P,N,g,.012,ok); g=np.where(ok[:,None]&(w>.3)[:,None],g2,g)
    print(n,'skin of the arms',int(ok.sum()),'target',np.exp(T).round(),'dark tenth before %.0f, after %.0f'%tuple(np.percentile(np.exp(x[ok])@[.3,.6,.1],10) for x in (f,f+g)))
    gc=np.clip(np.minimum(g,-np.log(C)),0,None); D=dict(D); K=D['COLOR_0'].astype(float).copy(); K[:,:3]=np.clip(K[:,:3]*np.exp(gc),0,255); D['COLOR_0']=K; g=g-gc
    cnt=used(D,I,H); sh=cnt[ij[...,1],ij[...,0]]>1; own=~np.isin(I,np.nonzero(ok)[0]).all(1)                 # pieces of the picture that other places use as well are left alone
    al=np.zeros((H,H),np.uint8)
    for r in np.round((uv[I[own]]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(al,r,1,cv2.LINE_8,4)
    G=np.zeros((H,H,3),'f4'); W=np.zeros((H,H),'f4'); t_=I[~own]
    for q3,gg in zip(uv[t_]*H-.5,g[t_]):
        x0,y0=np.maximum(np.floor(q3.min(0)).astype(int)-1,0); x1,y1=np.minimum(np.ceil(q3.max(0)).astype(int)+2,H); (ax,ay),(bx,by),(cx,cy)=q3; d=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy)
        if abs(d)<1e-9 or x1<=x0 or y1<=y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)); l0=((by-cy)*(X-cx)+(cx-bx)*(Y-cy))/d; l1=((cy-ay)*(X-cx)+(ax-cx)*(Y-cy))/d; l2=1-l0-l1; mm=(np.minimum(np.minimum(l0,l1),l2)>-.02).astype('f4'); G[y0:y1,x0:x1]+=((np.clip(l0,0,1)[...,None]*gg[0]+np.clip(l1,0,1)[...,None]*gg[1]+np.clip(l2,0,1)[...,None]*gg[2])*mm[...,None]).astype('f4'); W[y0:y1,x0:x1]+=mm
    G/=np.maximum(W,1)[...,None]; free=cnt==0; s_=cv2.GaussianBlur((W>0).astype('f4'),(0,0),2.); near=cv2.GaussianBlur(G*(W>0)[...,None],(0,0),2.)/np.maximum(s_,1e-3)[...,None]; G=np.where(((W==0)&free&(s_>.01))[...,None],near,G); G[(al>0)]=0
    out=np.clip((tex.astype('f4')+1)*np.exp(G)-1,0,255).round().astype(np.uint8); 
    hs=np.isin(j,(7,10))&ok; hm=np.zeros((H,H),np.uint8)       # specks on the palms: nothing on a hand may be much darker than what lies round it
    for r in np.round((uv[I[hs[I].all(1)]]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(hm,r,1,cv2.LINE_8,4)
    hm=((hm>0)&(al==0)&(rm==0)).astype('f4'); lu=out.astype('f4')@np.array([.3,.6,.1],'f4')+1; me=cv2.GaussianBlur(np.log(lu)*hm,(0,0),7.)/np.maximum(cv2.GaussianBlur(hm,(0,0),7.),1e-3); de=np.log(lu)-me; fix=np.where((hm>0)&(de<-.16),(-.16-de)*.8,0); out=np.clip(out*np.exp(fix)[...,None],0,255).round().astype(np.uint8)
    rebin(src,dst,I,D); print('   ',repaint(dst,dst,out,q))
if __name__=='__main__': a=sys.argv; main(*a[1:4],k=float(a[4]) if len(a)>4 else .8)
