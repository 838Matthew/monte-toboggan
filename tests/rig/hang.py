# hang.py SRC DIR : before skirt.py. Sofia's dress hung on her shins and, in places, on her hips: walking, it crumpled at the sides. Below the hips it goes with the thighs now (sitting, as she was made, this changes nothing).
import sys; sys.path.insert(0,'/tmp/au'); sys.path.insert(0,'/tmp/kn'); src=open('/tmp/kn/knees.py').read().split("if __name__=='__main__':")[0]; SR,OUTD=sys.argv[1:3]; sys.argv=['x',OUTD,OUTD]; exec(src); import shutil
I,D,JP,tex,rm,P,N,legs=cyl.leg('sofia',SR); J0,ibm=raw(f'{SR}/r_sofia.glb'); D['IBM']=ibm; H=tex.shape[0]; uv=D['TEXCOORD_0']; cl=rm[np.clip((uv[:,1]*H).astype(int),0,H-1),np.clip((uv[:,0]*H).astype(int),0,H-1)]; ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
full=np.zeros((len(P),17)); np.add.at(full,(np.arange(len(P))[:,None].repeat(4,1),D['JOINTS_0'].astype(int)),D['W']); low=np.nonzero(cl==2)[0]; F=full[low]
kn=F[:,12]+F[:,15]; y=P[low,1]; print('cloth',len(low),'on the shins',(kn>.1).sum())
m=.8; mv=F[:,12]*m; F[:,12]-=mv; F[:,11]+=mv; mv=F[:,15]*m; F[:,15]-=mv; F[:,14]+=mv
th=F[:,11]+F[:,14]; k=.85*ss(.25,.6,th); L=np.where(th>0,F[:,11]/np.maximum(th,1e-6),.5); mv=F[:,0]*k; F[:,0]-=mv; F[:,11]+=mv*L; F[:,14]+=mv*(1-L)
o=np.argsort(-F,1)[:,:4]; w=np.take_along_axis(F,o,1); w/=w.sum(1,keepdims=True); ty=D['WEIGHTS_0'].dtype; D['JOINTS_0'][low]=o; D['WEIGHTS_0'][low]=(w*np.iinfo(ty).max).round() if ty.kind=='u' else w
write(OUT,'sofia',J0,I,D,tex); shutil.copy(f'{SR}/rm_sofia.webp',f'{OUT}/rm_sofia.webp')
