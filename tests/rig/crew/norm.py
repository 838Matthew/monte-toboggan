import sys
exec(open('/tmp/crew/look.py').read()); D.pop('COLOR_0',None)
key=np.round(P/1e-5).astype(int); _,w=np.unique(key,axis=0,return_inverse=True); w=w.reshape(-1); F=w[I]; nw=w.max()+1; Q=np.zeros((nw,3)); Q[w]=P
fn=np.cross(P[I][:,1]-P[I][:,0],P[I][:,2]-P[I][:,0]); M=np.zeros((nw,3))
for k in range(3): 
    a_=P[I][:,(k+1)%3]-P[I][:,k]; b_=P[I][:,(k+2)%3]-P[I][:,k]; an=np.arccos(np.clip((a_*b_).sum(1)/(np.linalg.norm(a_,axis=1)*np.linalg.norm(b_,axis=1)+1e-15),-1,1)); np.add.at(M,F[:,k],fn/(np.linalg.norm(fn,axis=1,keepdims=True)+1e-15)*an[:,None])
M/=np.linalg.norm(M,axis=1,keepdims=True)+1e-12; dt=(M[w]*N).sum(1); print('angle old new', np.percentile(np.degrees(np.arccos(np.clip(dt,-1,1))),[50,90,99]), 'split old', nw,len(P))
E=np.unique(np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1),axis=0); S=M.copy()
for _ in range(4):
    A=S*1.0; ww=np.clip((S[E[:,0]]*S[E[:,1]]).sum(1),0,1)[:,None]; np.add.at(A,E[:,0],S[E[:,1]]*ww*.5); np.add.at(A,E[:,1],S[E[:,0]]*ww*.5); S=A/(np.linalg.norm(A,axis=1,keepdims=True)+1e-12)
# only the clothes: hat, face, hands and shoes keep theirs
y=P[:,1]; body=(y<.335)&(y>-.44)&~((np.abs(P[:,2])>.105)&(y<.0)); N2=np.where(body[:,None],S[w],N)
np.save('/tmp/crew/n2.npy',N2.astype(np.float32))
rr=np.ptp(P,0).max()/2*.62; cc=(P.min(0)+P.max(0))/2
row=[np.hstack([draw(P,X,I,D,tex,a_,b_,cc,rr,640)[0][:,150:490] for a_,b_ in((270,0),(225,0),(315,0),(90,0),(120,0))]) for X in(N,N2)]
cv2.imwrite('/tmp/cs/x.jpg',cv2.cvtColor(np.vstack(row),cv2.COLOR_RGB2BGR))
