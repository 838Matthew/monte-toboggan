import sys,numpy as np; sys.path.insert(0,'/tmp/kn'); import prof; from prof import *
def side(sel,sg,ys,zs):
    keep=prof.P.copy(); Q=np.stack([-keep[:,2],keep[:,1],-sg*keep[:,0]],1); o=prof.P; prof.P=Q; Z=prof.rear(sel,-zs,ys); prof.P=o; return np.where(Z>5,np.nan,-Z)
if __name__=='__main__':
    np.set_printoptions(linewidth=220,precision=2,suppress=True); zs=np.arange(-.34,.021,.03); ys=np.arange(-.10,-.80,-.04)
    for sg in(1,-1):
        S=side(ck==2,sg,ys,zs); print('side',sg,'z',zs)
        for y,r in zip(ys,S): print('%.2f'%y,' '.join('  .  ' if v!=v else '%5.2f'%v for v in r))
