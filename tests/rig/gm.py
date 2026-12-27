# gm.py DIR A : Sofia from behind and the side in the real poses of the game (m_T.json); A = triangles hidden in front
import sys,json; sys.path.insert(0,'/tmp/au'); from pose import *
from concurrent.futures import ProcessPoolExecutor as PX
d=sys.argv[1]; A=int(sys.argv[2]); I,D,JP,tex=load(f'{d}/r_sofia.glb'); I=I[A:]
def one(t):
    J=json.loads(json.load(open(f'/tmp/kn/m_{t}.json'))); M=np.array(J['m']).reshape(17,4,4).transpose(0,2,1)
    if len(JP)==18: # the skirt's own bone, as Limbs.pose does it
        ip=np.linalg.inv(M[0][:3,:3]); la=[]
        for h,k,a in((11,12,13),(14,15,16)): w_=lambda b,i:M[b][:3,:3]@JP[i]+M[b][:3,3]; p0,p1,p2=w_(h,h),w_(k,k),w_(a,a); f=p1+(p2-p1)/np.linalg.norm(p2-p1)*.09-p0; f=ip@f; la.append(np.arctan2(-f[2],-f[1]))
        x,y,z,w=J['q']; dn=np.array([-2*(x*y+w*z)*1,-(1-2*(x*x+z*z)),-2*(y*z-w*x)]); dn=ip@dn; g=np.arctan2(-dn[2],-dn[1]); l=max(la); an=l+min(max(g-l,0),.9)*(1 if -dn[1]>.4 else 0); print(t,'legs',np.round(la,2),'down',round(float(g),2),'->',round(float(an),2)); r=np.array([[1,0,0],[0,np.cos(an),-np.sin(an)],[0,np.sin(an),np.cos(an)]]); X=np.eye(4); X[:3,:3]=M[0][:3,:3]@r; X[:3,3]=M[0][:3,:3]@JP[17]+M[0][:3,3]-X[:3,:3]@JP[17]; M=np.concatenate([M,X[None]])
    W=D['W']; j=D['JOINTS_0'].astype(int); X=np.einsum('nk,nkij->nij',W,M[j]); P=np.einsum('nij,nj->ni',X[:,:3,:3],D['POSITION'].astype(float))+X[:,:3,3]; N=np.einsum('nij,nj->ni',X[:,:3,:3],D['NORMAL'].astype(float)); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
    c=M[0][:3,:3]@JP[0]+M[0][:3,3]+np.array([0,-.22,0]); return np.vstack([draw(P,N,I,D,tex,a,b,c,.52,400)[0] for a,b in((180,14),(225,8))])
if __name__=='__main__':
    ts=['7.0','7.3','7.6','7.8','9.2']
    with PX(4) as x: o=np.hstack(list(x.map(one,ts)))
    cv2.imwrite('/tmp/cs/x.jpg',cv2.cvtColor(o,cv2.COLOR_RGB2BGR)); print(o.shape)
