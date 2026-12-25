# windfix.py : a few small faces on the arms were wound the wrong way round, so the light fell on their inside (bright or dark triangles). They are turned to face outwards
import json,struct,sys
from fixw import load,np
D='/tmp/ppl_new/'
for n in sys.argv[1:]:
    j,im,P,N,U,I,si,sw=load(n); fn=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); m=N[I].sum(1); bad=(fn*m).sum(1)<0
    b=bytearray(open(D+'orig/'+n+'.bin','rb').read()); L=len(I)*6; ix=np.frombuffer(bytes(b[-L:]),'<u2').reshape(-1,3).copy(); assert (ix==I).all(); ix[bad]=ix[bad][:,[0,2,1]]; b[-L:]=ix.astype('<u2').tobytes(); open(D+n+'.bin','wb').write(bytes(b)); print(n,'faces turned',int(bad.sum()),'of',len(I),'area share %.4f'%(np.linalg.norm(fn[bad],axis=1).sum()/np.linalg.norm(fn,axis=1).sum()))
