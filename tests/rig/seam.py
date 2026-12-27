import sys; from kn2 import *; from hb import hipsbin; import hb
n=sys.argv[1]; I,D,JP,tex,rm,P,N,R,T,o=hb.hipsbin(n,'u3'); a,b=map(int,open(f'u3/ab_{n}.txt').read().split()); yT={'ricardo':.168,'tomas':.236,'matilde':.300,'agostinho':.172}[n]; q=P-o['c']; J=I[len(I)-b:]; v=np.unique(J); v=v[np.abs(q[v,1]-yT)<6e-3]; H=tex.shape[0]; uv=D['TEXCOORD_0']
r=np.hypot(q[:,0],q[:,2]); th=np.degrees(np.arctan2(q[:,0],q[:,2])); col=lambda i:tex[int(uv[i,1]*H),int(uv[i,0]*H)]*np.sqrt(D['COLOR_0'][i,:3]/255.)
# new = high numbers? the cut points come last
cutn=v[v>v.max()-3000]; v=v[np.argsort(th[v])]
for i in v:
    if -32<th[i]<-26: print(i,'y %.1f'%((q[i,1]-yT)*1000),'%.1f'%th[i],'r %.1f'%(r[i]*1000),'n',N[i].round(2),'c',col(i).round(),'tex',tex[int(uv[i,1]*H),int(uv[i,0]*H)],'C',D['COLOR_0'][i,:3],{int(k):round(float(w),2) for k,w in zip(D['JOINTS_0'][i],D['W'][i]) if w>.01})
