# real.py MODELS NAME BONES.json OUT [x y z radius]: a rider in the real bones of the game; right half: red = the sun shines on it by its normal
import sys,json; from kn2 import *
def bones(f): J=json.loads(json.load(open(f))); return np.array(J['m']).reshape(-1,4,4).transpose(0,2,1),J
def put(D,M):
    j=D['JOINTS_0'].astype(int); X=np.einsum('nk,nkij->nij',D['W'],M[j]); P=np.einsum('nij,nj->ni',X[:,:3,:3],D['POSITION'].astype(float))+X[:,:3,3]; return P,un(np.einsum('nij,nj->ni',X[:,:3,:3],D['NORMAL'].astype(float)))
SUN=un(np.array([.10,.32,.94]))
if __name__=='__main__':
    n=sys.argv[2]; I,D,JP,tex=unbin(f'{sys.argv[1]}/r_{n}.bin'); M,J=bones(sys.argv[3]); dr=J['dr']; I=I[dr['start']//3:(dr['start']+dr['count'])//3 if dr['count'] else None]; P,N=put(D,M)
    K=[M[b][:3,:3]@JP[b]+M[b][:3,3] for b in(12,15)]; c=(K[0]+K[1])/2+np.array([0,-.03,0]); nl=(N[I].mean(1)@SUN); m=np.stack([np.clip(nl,0,1)*255,0*nl+30,np.clip(-nl,0,1)*255],1); g=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); wrong=(un(g)*N[I].mean(1)).sum(1)<-.2
    V=((0,10),(20,14),(0,-20)); o=[]
    for mk in (None,m,np.where(wrong[:,None],np.array([255,255,0.]),-1.)): o.append(np.hstack([pose.draw(P,N,I,D,tex,a,b,c,.34,480,mk)[0] for a,b in V]))
    cv2.imwrite(sys.argv[4],cv2.cvtColor(np.vstack(o),cv2.COLOR_RGB2BGR),[1,92])
