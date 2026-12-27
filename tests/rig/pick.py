import sys; sys.path.insert(0,'/tmp/kn'); from flat import *; from kn2 import AB
def ids(P,I,ry,rx,c,rad,S):
    M=pose.rot(ry,rx); V=(P-c)@M.T; px=np.stack([S/2+V[:,0]*S/2/rad,S/2-V[:,1]*S/2/rad],1); z=V[:,2]; zb=np.full((S,S),-1e9); o=np.full((S,S),-1); A=px[I]; lo=np.floor(A.min(1)).astype(int); hi=np.ceil(A.max(1)).astype(int); ok=(hi[:,0]>=0)&(hi[:,1]>=0)&(lo[:,0]<S)&(lo[:,1]<S)
    for t in np.nonzero(ok)[0]:
        a,b,c_=A[t]; de=(b[0]-a[0])*(c_[1]-a[1])-(b[1]-a[1])*(c_[0]-a[0])
        if abs(de)<1e-9: continue
        x0,y0=max(lo[t,0],0),max(lo[t,1],0); x1,y1=min(hi[t,0]+1,S),min(hi[t,1]+1,S); X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5); w1=((X-a[0])*(c_[1]-a[1])-(Y-a[1])*(c_[0]-a[0]))/de; w2=((b[0]-a[0])*(Y-a[1])-(b[1]-a[1])*(X-a[0]))/de; w0=1-w1-w2; m=(w0>=-1e-6)&(w1>=-1e-6)&(w2>=-1e-6); i=I[t]; zz=w0*z[i[0]]+w1*z[i[1]]+w2*z[i[2]]; s=zb[y0:y1,x0:x1]; m&=zz>s; s[m]=zz[m]; o[y0:y1,x0:x1][m]=t
    return o
if __name__=='__main__':
    from knee2 import putp,POS
    n='tomas'; I,D,JP,tex=unbin(f'/tmp/w63/descida/models/r_{n}.bin'); I=I[:len(I)-AB[n][1]]; q=dict(POS[2][0],aLu=(.8,.5,0),aLf=(.6,.8,0)); Y,_=putp(D['POSITION'],D,JP,q); R,T=pose.bones(JP[:17],pose.both(q)); o=ids(Y,I,15,-15,T[12]+np.array([0,-.02,-.05]),.24,420); box=o[200:400,60:180]; t,c=np.unique(box,return_counts=True); H=tex.shape[0]; uv=D['TEXCOORD_0']; tc=tex[(uv[I].mean(1)[:,1]*H).astype(int).clip(0,H-1),(uv[I].mean(1)[:,0]*H).astype(int).clip(0,H-1)]
    for k in np.argsort(-c)[:26]:
        i=t[k]
        if i<0: continue
        j=[{int(a):round(float(b),2) for a,b in zip(D['JOINTS_0'][v],D['W'][v]) if b>.02} for v in I[i]]; print(i,c[k],tc[i],D['COLOR_0'][I[i][0]],[p.round(2).tolist() for p in D['POSITION'][I[i]]],j,(np.ptp(uv[I[i]],axis=0)*H).round(1))
