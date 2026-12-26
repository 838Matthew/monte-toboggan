# hair.py RIGGED_DIR OUT_DIR [names] : how much of every spot of a rider's head is hair (0 to 1), and how light the hair is there on the whole.
# Dyed hair used to be a hard patch with one flat colour: it read as a rubber cap. The amount comes from the picture itself: each spot is placed between the skin next to it and the hair next to it,
# so strands on a temple, a thin hairline and a beard keep their own edges. Written as one grey picture, amount on the left, lightness on the right: textures/ha_NAME.webp
import sys,os; A=sys.argv; SRC,OUT=A[1],A[2]; NM=A[3:] or ['sofia','ricardo','matilde','agostinho','tomas','amelia']
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'regions.py')).read().split('\nfor n in NAMES:')[0]; sys.argv=['regions.py',SRC,OUT]+NM; exec(src)
GREY=('agostinho','amelia'); BEARD=('agostinho','tomas')
def near(T,V,P,k): d,i=cKDTree(T).query(P,k=k,workers=-1); w=1/(d+.004); return (V[i]*w[...,None]).sum(1)/w.sum(1)[:,None]
def amount(n,ys,xs,Q,F,tx,m):
    lab=cv2.cvtColor(tx,cv2.COLOR_RGB2LAB)[ys,xs].astype(float); sm=cv2.cvtColor(cv2.bilateralFilter(tx,5,25,3),cv2.COLOR_RGB2LAB)[ys,xs].astype(float); x,y,z=Q.T; ax=np.abs(x); top=IN(F,HEA,HAI)|((m==4)&IN(F,SPI,CHE)); g=n in GREY; h=m==4
    t=cKDTree(Q[h]); far,_=t.query(Q,k=1,distance_upper_bound=.05,workers=-1); own,_=cKDTree(Q[~h&IN(F,HEA,HAI)]).query(Q,k=1,distance_upper_bound=.05,workers=-1)
    W=np.array([.15,1,1] if g else [1,.6,.6])
    front=(z>np.quantile(z[IN(F,HEA)&(y>.7)&(y<.8)],.55)); mid=np.median(sm[(ax<.05)&(y>.70)&(y<.735)&IN(F,HEA)&(z>-.06)],0)       # the skin of nose and cheeks
    skin=IN(F,HEA)&(m==0)&(y>.60)&(far>.006)&(np.abs(sm-mid)@np.array([.25,1,1] if g else [1,.7,.7])<(13 if g else 42))
    hair=h&(own>.012)&(np.abs(sm-np.median(sm[h&(own>.012)],0))@np.array([.2,1,1] if g else [1,.4,.4])<(16 if g else 45))
    zone=top&((h)|(far<.030))&~((ax<.088)&(y<.815)&(z>-.075))
    if n in BEARD:
        lip=((ax/.056)**2+((y-(.655 if n=='tomas' else .600))/(.024 if n=='tomas' else .021))**2<1); zone|=(IN(F,HEA)|((n=='agostinho')&IN(F,CHE,SPI)&(m==0)))&(y<.715)&(y>(.45 if n=='agostinho' else .535))&(z>(-.16 if n=='tomas' else np.interp(y,[.46,.60],[-.045,-.16])))&~lip&(y<.675+np.maximum(ax-.05,0)*(.8 if n=='tomas' else 1.7))&~((n=='agostinho')&(z>-.02)&(y>.655))&(y<.765)       # a beard ends on a line from the ear to the corner of the nose
    q=np.nonzero(zone)[0]; rs=np.random.default_rng(1); S=np.nonzero(skin)[0]; H=np.nonzero(hair)[0]; S=rs.choice(S,min(len(S),6000),False); H=rs.choice(H,min(len(H),9000),False)
    if n=='matilde': zone|=top&(far<.05)&(ax>.105)&(y>.62)&(z>-.08)       # the loose strands in front of her ears
    zone&=~((m==0)&(z<(-.112 if n=='agostinho' else -.080))&(z>-.165)&(y>.665)&(y<.775)&(ax>.09))       # the shade inside an ear is not hair
    q=np.nonzero(zone)[0]; s=near(Q[S],sm[S],Q[q],24); r=near(Q[H],sm[H],Q[q],24); v=(r-s)*W; k=((lab[q]-s)*W*v).sum(1)/np.maximum((v*v).sum(1),1e-6)
    a=np.zeros(len(Q)); k=np.clip((k-.14)/.70,0,1); a[q]=k*k*(3-2*k); deep=h&(own>.010)&((y>.77)|(n not in BEARD)); a[deep]=np.maximum(a[deep],.97)
    if n=='tomas': a*=np.where(h|(y>.67),1,np.clip((y-(.632-(z+.10)*.875))/.02,0,1)); a*=1-.22*np.clip((.72-y)/.05,0,1)       # below the jaw it is only shade
    a*=np.where(h|(n in BEARD)|((n=='matilde')&(ax>.105)&(y>.62)),1,np.clip((.030-far)/.012,0,1)); return a,tx[ys,xs]@np.array([.3,.59,.11])       # lightness as the game reckons it
def tone(Q,a,L):
    i=np.nonzero(a>.35)[0]; t=cKDTree(Q[i]); d,j=t.query(Q,k=160,distance_upper_bound=.014,workers=-1); ok=j<len(i); w=ok*1.; j=np.where(ok,j,0); s=(L[i][j]*w).sum(1)/np.maximum(w.sum(1),1); return np.where(w.sum(1)>0,s,np.median(L[i]))
if __name__=='__main__':
    for n in NAMES:
        ok,ys,xs,Q,N,F,tx=load(n); m=np.round(np.asarray(Image.open(f'{SRC}/rm_{n}.webp').convert('L'))/60.).astype(int)[ys,xs]; a,L=amount(n,ys,xs,Q,F,tx,m); T=np.full(len(Q),128.); e=a>.02; T[e]=tone(Q[e],a[e],L[e]); d=(L-T)[a>.8]; T+=(8 if n in BEARD else 0)*np.clip((.73-Q[:,1])/.03,0,1)       # a beard is a shade deeper than the hair above it
        g=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True); O=[]
        for v,z in ((a*255,0),(T,0)): im=np.zeros((MS,MS),np.float32); im[ys,xs]=v; O.append(im[g[0],g[1]])
        f=f'{OUT}/ha_{n}.webp'; Image.fromarray(np.hstack(O).round().clip(0,255).astype(np.uint8)).save(f,quality=88,method=6); print(n,'hair spots',int((a>.5).sum()),'middle',round(float(np.median(T[a>.8]))),'strands +-',round(float(d.std()),1),os.path.getsize(f)); np.savez(f'{OUT}/_{n}.npz',a=a,Q=Q,F=F,c=tx[ys,xs],T=T)
