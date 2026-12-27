# armz.py DIR name OUT S rad "dx,dy,dz" "yaw,pitch;.." : the armpit close up, arms up; below it the bare form
import sys; from ball import *
d,n,out,S,rad,off,vw=sys.argv[1:8]; S=int(S); rad=float(rad); off=np.array([float(v) for v in off.split(',')]); V=[tuple(float(v) for v in q.split(',')) for q in vw.split(';')]
I,D,JP,tex=unbin(f'{d}/r_{n}.bin'); A,B=[],[]; f=f'{d}/ab_{n}.txt'; a=int(open(f).read().split()[0]) if __import__('os').path.exists(f) else BR.get(n,(0,0))[0]; I=I[a:]
for b in (5,8):
    P,N,c,o=armview(n,D,JP,b); s=np.sign(JP[b][0]); q=c+off*np.array([s,1,1])
    for y,p in V:
        E=dict(D); E['JOINTS_0']=np.minimum(D['JOINTS_0'],16); A.append(P0.draw(P,N,I,E,tex,y*s,p,q,rad,S)[0]); g=un(np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]])); m=np.clip(90+130*np.abs(g[:,:1])+30*g[:,1:2],0,255)*np.where(D['COLOR_0'][I].mean((1,2))[:,None]>-1,1,1)*np.ones(3); uv=D['TEXCOORD_0'][I].mean(1); k=tex[(uv[:,1]*tex.shape[0]).astype(int),(uv[:,0]*tex.shape[0]).astype(int)]; m=m*np.where(k.mean(1)[:,None]>215,np.array([.8,1,1]),np.array([1,.75,.6])); B.append(P0.draw(P,N,I,E,tex,y*s,p,q,rad,S,m)[0])
cv2.imwrite(out,cv2.cvtColor(np.vstack([np.hstack(A),np.hstack(B)]),cv2.COLOR_RGB2BGR),[1,92])
