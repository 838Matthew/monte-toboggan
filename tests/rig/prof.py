import sys; sys.path.insert(0,'/tmp/kn'); import cyl; from cyl import *
I,D,JP,tex,rm,P,N,legs=cyl.leg('sofia',__import__('os').environ.get('SD','/tmp/kn/s1dir')); uv=D['TEXCOORD_0']; H=tex.shape[0]; ct=uv[I].mean(1)*H; ck=rm[np.clip(ct[:,1].astype(int),0,H-1),np.clip(ct[:,0].astype(int),0,H-1)]
R,T=bones(JP,ST); print('JP',JP[[0,11,12,13]].round(3)); R,T=bones(JP,ST); print('T',T[[0,11,12,13]].round(3))
# long threads between the side of her dress and her calves, made when she sat: they are not cloth. Standing they are not drawn
_c=P[I].mean(1); _e=np.linalg.norm(P[I]-np.roll(P[I],1,1),axis=2).max(1); _x=np.abs(P[I][...,0]); _r=np.full(len(I),9.)
for h in(11,14): _r=np.minimum(_r,np.hypot(*[_c[:,m]-np.interp(_c[:,1],[T[h+2][1],T[h+1][1],T[h][1]],[T[h+2][m],T[h+1][m],T[h][m]]) for m in(0,2)]))
_rv=np.full((len(I),3),9.); _p=P[I]
for h in(11,14): _rv=np.minimum(_rv,np.hypot(*[_p[...,m]-np.interp(_p[...,1],[T[h+2][1],T[h+1][1],T[h][1]],[T[h+2][m],T[h+1][m],T[h][m]]) for m in(0,2)]))
web=(_rv.max(1)>.15)&(_c[:,1]<-.36)&(_e>.065)&(_x.max(1)>.235)&(_c[:,2]<-.1); web|=(_rv.max(1)>.15)&(_c[:,1]<-.57)&(_c[:,1]>-.95)&(_x.max(1)>.245)&(_c[:,2]<-.12)&(_r>.115)
# and this part of her side lies under the new breadth
under=(_c[:,1]<-.335)&(_c[:,1]>-.72)&((ck==2)|(_rv.max(1)>.15))&(_x.min(1)>.20)&(P[I][...,2].max(1)<-.192)
under|=(np.abs(_c[:,0])>.24)&(_c[:,2]<-.2)&(_c[:,1]<-.335)&(_c[:,1]>-.6)&(_rv.max(1)>.15)
def rear(sel,xs,ys):
    Z=np.full((len(ys),len(xs)),9.); 
    for t in np.nonzero(sel)[0]:
        A=P[I[t]]; a,b,c=A[:,:2]; de=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        if abs(de)<1e-10: continue
        i=np.nonzero((xs>=A[:,0].min())&(xs<=A[:,0].max()))[0]; j=np.nonzero((ys>=A[:,1].min())&(ys<=A[:,1].max()))[0]
        if not len(i) or not len(j): continue
        X,Y=np.meshgrid(xs[i],ys[j]); w1=((X-a[0])*(c[1]-a[1])-(Y-a[1])*(c[0]-a[0]))/de; w2=((b[0]-a[0])*(Y-a[1])-(b[1]-a[1])*(X-a[0]))/de; m=(w1>=0)&(w2>=0)&(w1+w2<=1); z=(1-w1-w2)*A[0,2]+w1*A[1,2]+w2*A[2,2]; s=Z[np.ix_(j,i)]; s=np.where(m&(z<s),z,s); Z[np.ix_(j,i)]=s
    return Z
if __name__=='__main__':
    xs=np.arange(-.36,.361,.06); ys=np.arange(-.10,-.80,-.04)
    np.set_printoptions(linewidth=200,precision=2,suppress=True)
    for n,s in(('cloth',ck==2),('skin',ck==0)):
        Z=rear(s,xs,ys); print(n,'   x',xs); 
        for y,r in zip(ys,Z): print('%.2f'%y,' '.join('  .  ' if v>5 else '%5.2f'%v for v in r))
