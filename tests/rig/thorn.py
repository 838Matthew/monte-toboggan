# thorn.py IN OUT : two spots of cloth that stood out like thorns with the arms up. Ricardo: a tuck of cloth at his right side, a hand below the armpit (in the shape itself); Agostinho: the end of his right armpit (in the second shape, arms up)
import sys; from kn2 import *; import os, shutil, pose as P0, stv; from rebin import rebin; from corr import posed
src,dst=sys.argv[1:3]; os.makedirs(dst,exist_ok=True)
SPOTS=dict(ricardo=[('own',8,(0,-.255,-.060),.050,60)],agostinho=[('up',8,(-.094,-.002,.004),.050,60)])
for n in ['sofia','ricardo','matilde','agostinho','tomas','amelia']:
    if n not in SPOTS: shutil.copy(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin'); continue
    I,D,JP,tex=unbin(f'{src}/r_{n}.bin'); u,f_,_=UPA[0]; D={k:np.array(v) for k,v in D.items()}
    for kind,b,off,rad,its in SPOTS[n]:
        t=ups(JP,(u[0]*1,)+tuple(u[1:]),1)*(D['POSITION'][:,1]>0)[:,None]; Y,M=posed(D['POSITION']+D['_UP']*t,0,D,JP,u,f_); R,T=P0.bones(JP[:17],P0.both(dict(aLu=u,aLf=f_))); c=T[b]+np.array(off)
        w=np.unique(np.round(np.c_[D['POSITION'],Y]*5e3).astype(int),axis=0,return_inverse=True)[1].ravel(); m=w.max()+1; F=w[I]; X=np.zeros((m,3)); X[w]=Y; g=np.maximum(0,1-(np.linalg.norm(X-c,axis=1)/rad)**2)**.5; g=np.minimum(g*1.6,1)*(np.linalg.norm(X-c,axis=1)<rad); e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); e=e[e[:,0]!=e[:,1]]; e=np.unique(np.concatenate([e,e[:,::-1]]),axis=0); deg=np.maximum(np.bincount(e[:,0],minlength=m),1)
        Z=X.copy()
        for _ in range(its): Z=Z+(np.stack([np.bincount(e[:,0],Z[e[:,1],k],minlength=m) for k in range(3)],1)/deg[:,None]-Z)*g[:,None]
        def nrm(Z): q=Z[F]; f=np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]); o=np.zeros((m,3)); [np.add.at(o,F[:,k],f) for k in range(3)]; return un(o)
        mv=g[w]>0; dl=np.linalg.solve(M[mv],(Z-X)[w][mv][...,None])[...,0]; nt=np.linalg.solve(M[mv],nrm(Z)[w][mv][...,None])[...,0]; nt=un(nt); h=g[w][mv][:,None]; now=un(D['NORMAL'][mv]+D['_UN'][mv]*t[mv]); nt=np.where((nt*now).sum(1,keepdims=True)<-.3,-nt,nt); new=un(now*(1-h)+nt*h); print(n,kind,'points',int(mv.sum()),'most %.1f mm'%(np.linalg.norm(dl,axis=1).max()*1000))
        if kind=='own': D['POSITION'][mv]+=dl; D['NORMAL'][mv]=new
        else: D['_UP'][mv]+=dl/np.maximum(t[mv],.2); D['_UN'][mv]+=(new-now)/np.maximum(t[mv],.2)
    rebin(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin',I,D)
