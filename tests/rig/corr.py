# corr.py MODELS_DIR OUT_DIR [names] : a second shape for the shoulders, for when an arm is up.
# The riders were made with their arms down. With the arm up, the cloth between sleeve and body is a deep bag with a hard rim round it: the sleeve looked torn off. In the poses that show it, the cloth is drawn
# smoothly from the sleeve to the chest and the back here, and the difference is kept as a push for every point (_UP) and for the direction it looks in (_UN); the game adds it as the arm goes up (riders.js, "uUp"). Sitting, nothing changes.
import sys,os,numpy as np; sys.path.insert(0,'/tmp/kn'); sys.path.insert(0,'/tmp/w63/tests/rig')
from unbin import unbin
import pose
from scipy.sparse import coo_matrix,diags,identity
from scipy.sparse.linalg import splu
from scipy.sparse.csgraph import dijkstra
from scipy.spatial import cKDTree
un=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
UPA=[((.58,.78,.12),(.12,1,.16),1.),((.3,.95,.1),(.0,1,.1),.8),((.25,.75,.6),(0,.9,.4),.8),((1,.15,.05),(.8,.6,.1),.4),((.75,.62,.2),(.6,.8,.04),1.6),((.85,.5,-.2),(.6,.8,-.1),1.),((.15,.1,1),(0,.3,1),.2)]
FOLD=float(os.environ.get('FOLD','.002')); REACH,STIFF,ANG=float(os.environ.get('REACH','.08')),float(os.environ.get('STIFF','.025')),(np.radians(35),np.radians(112))
def posed(P,N,D,JP,u,f):
    p=pose.both(dict(aLu=u,aLf=f)); R,T=pose.bones(JP[:17],p); R=np.concatenate([R,R[:1]]) if len(JP)>17 else R; T=np.concatenate([T,JP[17:]]) if len(JP)>17 else T; W=D['W']; j=D['JOINTS_0'].astype(int); M=np.einsum('nk,nkij->nij',W,R[j]); return np.einsum('nij,nj->ni',M,P)+np.einsum('nk,nki->ni',W,T[j]-np.einsum('nkij,nkj->nki',R[j],JP[j])),M
def ups(JP,u,s): d=un(JP[6]-JP[5] if s>0 else JP[9]-JP[8]); return ss(*ANG,np.arccos(np.clip(un(np.array(u)*(s,1,1))@d,-1,1)))
DBG=[]
def main(f,out,n):
    I,D,JP,tex=unbin(f'{f}/r_{n}.bin'); [D.pop(k,None) for k in ('_UP','_UN')]; P=D['POSITION']; N=D['NORMAL']; aw=(D['W']*np.isin(D['JOINTS_0'],[5,6,7,8,9,10])).sum(1); V=[posed(P,N,D,JP,u,f_) for u,f_,_ in UPA]
    key=np.round(np.c_[P,V[0][0]]/3e-4).astype(int); _,first,w=np.unique(key,axis=0,return_index=True,return_inverse=True); w=w.reshape(-1); F=w[I]; nw=len(first)
    # who takes part: the cloth that hangs on arm and body at once, and what lies within REACH of it over the cloth, with the arm up
    X=V[0][0][first]; ok=(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,2]!=F[:,0]); F_=F[ok]; e=np.unique(np.sort(np.concatenate([F_[:,[0,1]],F_[:,[1,2]],F_[:,[2,0]]]),1),axis=0); ln=np.linalg.norm(X[e[:,0]]-X[e[:,1]],axis=1)+1e-6; G=coo_matrix((ln,(e[:,0],e[:,1])),shape=(nw,nw)).tocsr(); a=aw[first]; sh=np.minimum(np.linalg.norm(P[first]-JP[5],axis=1),np.linalg.norm(P[first]-JP[8],axis=1)); hd=(D['W']*np.isin(D['JOINTS_0'],[3,4])).sum(1)[first]
    core=np.nonzero((a>.06)&(a<.94)&(sh<.2)&(hd<.05))[0]; g=dijkstra(G,directed=False,indices=core,min_only=True,limit=REACH*1.01); g[~np.isfinite(g)]=REACH*1.01
    free=1-ss(0,REACH,g); free*=(1-ss(.2,.27,sh))*(1-ss(.02,.2,hd)); reg=np.nonzero(free>1e-3)[0]; A=coo_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(nw,nw)).tocsr()
    near=np.unique(np.r_[reg,A[reg].indices]); near=np.unique(np.r_[near,A[near].indices]); idx=np.full(nw,-1); idx[near]=np.arange(len(near)); m=len(near); fr=free[near]
    est=e[(idx[e]>=0).all(1)]; ei=idx[est]; S=[]
    for (Y,M),(u,f_,k) in zip(V,UPA):
        y=Y[first][near]; l=np.linalg.norm(y[ei[:,0]]-y[ei[:,1]],axis=1)+.0008; wt=1/l; wt/=np.median(wt); wt=np.minimum(wt,6); L=coo_matrix((np.r_[wt,wt],(np.r_[ei[:,0],ei[:,1]],np.r_[ei[:,1],ei[:,0]])),shape=(m,m)).tocsr(); dg=np.asarray(L.sum(1)).reshape(-1).clip(1e-9); lm=np.bincount(ei.reshape(-1),np.repeat(l,2),m)/np.bincount(ei.reshape(-1),minlength=m).clip(1); L=diags(4/np.maximum(lm,.004)**2)@(identity(m,format='csr')-diags(1/dg)@L)
        nb=coo_matrix((np.ones(2*len(ei)),(np.r_[ei[:,0],ei[:,1]],np.r_[ei[:,1],ei[:,0]])),shape=(m,m)).tocsr(); loose=np.zeros(m); LL=L.T@L
        for it in range(4):     # where the cloth lies in a fold over itself it is let go of altogether, so that it draws out flat between its neighbours
            hold=np.where(fr>1e-3,(1-loose*np.minimum(1,fr*3))**2/np.maximum(fr,1e-3)+3e-4,1e4); y2=splu((STIFF**4*LL+diags(hold)).tocsc()).solve(hold[:,None]*y)
            if it==3: break
            c=ss(FOLD*.5,FOLD,np.linalg.norm(y2-y,axis=1)); loose=np.maximum(loose,c)
            for _ in range(2): loose=np.maximum(loose,.8*np.asarray(nb.multiply(loose[None,:]).max(1).todense()).reshape(-1))
        S.append(y2); DBG.append((first,near,w,y2))
    # one push for all these poses, seen from the body as it was made (least squares)
    H=np.zeros((m,3,3)); r=np.zeros((m,3)); sd=np.sign(P[first][near][:,0])
    for (Y,M),(u,f_,k),y2 in zip(V,UPA,S):
        t=ups(JP,u,1); Mk=M[first][near]*t; H+=k*np.einsum('nji,njk->nik',Mk,Mk); r+=k*np.einsum('nji,nj->ni',Mk,y2-Y[first][near])
    d=np.linalg.solve(H+np.eye(3)*.03,r[...,None])[...,0]*(fr>1e-3)[:,None]; up=np.zeros((nw,3)); up[near]=d
    # the directions, averaged over the smooth cloth, turned back the same way
    def nrm(Y): c=np.cross(Y[F[:,1]]-Y[F[:,0]],Y[F[:,2]]-Y[F[:,0]]); o=np.zeros((nw,3)); [np.add.at(o,F[:,q],c) for q in range(3)]; return o
    RAD=float(os.environ.get('RAD','.010')); new=ss(.003,.014,np.linalg.norm(up,axis=1))     # where the cloth lies anew it is lit anew; elsewhere its own light only turns with it
    for _ in range(3): new=np.maximum(new,.8*np.asarray(A.multiply(new[None,:]).max(1).todense()).reshape(-1))
    dn=np.zeros((nw,3)); Hn=np.zeros((nw,3,3))+np.eye(3)*.05; Pn=P[first]; N0=N[first]
    for (u,f_,k) in UPA:
        t=ups(JP,u,1); Mf=None; two=[]
        for h_ in (0,t):
            Y,M=posed(P+up[w]*h_,N,D,JP,u,f_); Y=Y[first]; Mf=M[first]; c=nrm(Y); tr=cKDTree(Y[near]); q=tr.query_ball_point(Y[reg],2.2*RAD); tn=np.zeros((nw,3)); cn=c[near]; cu=un(cn); Yn=Y[near]
            for i,z in zip(reg,q): z=np.array(z); b=un(c[i]); h=np.clip(cu[z]@b+.2,0,1)*np.exp(-((Yn[z]-Y[i])**2).sum(1)/(2*RAD**2)); tn[i]=un(h@cn[z])
            two.append(tn)
        n0=np.einsum('nij,nj->ni',Mf,N0); ln0=np.linalg.norm(n0,axis=1,keepdims=True)+1e-9; new_=new[reg][:,None]; go=ln0[reg]*(new_*two[1][reg]+(1-new_)*(two[1][reg]-two[0][reg]))-new_*n0[reg]; Mk=Mf[reg]*t; Hn[reg]+=k*np.einsum('nji,njk->nik',Mk,Mk); dn[reg]+=k*np.einsum('nji,nj->ni',Mk,go)
    un_=np.zeros((nw,3)); un_[reg]=np.linalg.solve(Hn[reg],dn[reg][...,None])[...,0]*ss(0,.25,free[reg])[:,None]; un_=np.clip(un_,-2.5,2.5)
    print(n,'cloth in between',len(core),'taking part',len(reg),'pushed by up to',np.linalg.norm(up,axis=1).max().round(3),'typical',np.percentile(np.linalg.norm(up[reg],axis=1),[50,90,99]).round(3)); np.savez_compressed(f'{out}/up_{n}.npz',up=up[w].astype('f4'),un=un_[w].astype('f4')); globals().__setitem__('FREE',free[w]); return I,D,JP,tex,up[w],un_[w]
def show(I,D,JP,tex,up,un_,out,poses=(((.75,.62,.2),(.6,.8,.04)),((.58,.78,.12),(.12,1,.16)),((.25,.75,.6),(0,.9,.4)),((1,.15,.05),(.8,.6,.1)),((.15,.1,1),(0,.3,1))),views=((-10,0),(25,5),(150,5)),S=330):
    import cv2; rows=[]
    for u,f_ in poses:
        L=[]
        for k in (0,1): t=ups(JP,u,1)*k; Y,M=posed(D['POSITION']+up*t,0,D,JP,u,f_); Q=un(np.einsum('nij,nj->ni',M,D['NORMAL']+un_*t)); L+=[pose.draw(Y,Q,I,D,tex,a,b,JP[5]+np.array([.02,-.02,0]),.15,S)[0] for a,b in views]
        rows.append(np.hstack(L))
    cv2.imwrite(out,cv2.cvtColor(np.vstack(rows),cv2.COLOR_RGB2BGR),[1,92])
if __name__=='__main__':
    f,out,*nm=sys.argv[1:]; os.makedirs(out,exist_ok=True); q=os.environ.get('QUICK')
    for n in nm: r=main(f,out,n); show(*r,f'{out}/up_{n}.jpg',**(dict(poses=(((.75,.62,.2),(.6,.8,.04)),),views=((-10,0),(25,5)),S=480) if q else {}))
