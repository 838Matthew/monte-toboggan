# lap.py IN OUT [names] : dark slashes in the lap, like cuts in the cloth, when somebody sits facing the camera. The picture is clean there; the corners of small folds looked away from the sun.
# The cloth between the thighs now takes the light as one soft piece; at the rim the old directions come back little by little.
import sys,os,shutil; from kn2 import *; from PIL import Image; from rebin import rebin
BOX=dict(ricardo=(.10,.14,-.09,.14),agostinho=(.13,.16,-.09,.13)) # full within the first half width, nothing beyond the second; from .. to in height over the hip joints
def main(n,src,dst,rounds=60):
    I,D,JP,tex=unbin(f'{src}/r_{n}.bin'); D=dict(D); b=int(open(f'{src}/ab_{n}.txt').read().split()[1]); m=len(I)-b; rm=np.round(np.array(Image.open(f'/tmp/kn/g13/rm_{n}.webp').convert('L'))/60).astype(int); P=D['POSITION'].astype(float); N=un(D['NORMAL'].astype(float)); H=tex.shape[0]; c=D['TEXCOORD_0'][I].mean(1); kc=rm[(c[:,1]*H).astype(int),(c[:,0]*H).astype(int)]
    hy=(JP[11][1]+JP[14][1])/2; hz=JP[11][2]; x0,x1,y0,y1=BOX[n]; ss=lambda a,b,v:np.clip((v-a)/(b-a),0,1)**2*(3-2*np.clip((v-a)/(b-a),0,1)); dom=D['JOINTS_0'][np.arange(len(P)),D['W'].argmax(1)]
    w=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); nw=w.max()+1; F=w[I]; cl=np.isin(dom[I],(0,1,11,14)).all(1)&(kc==2)&(np.arange(len(I))<m); shirt=np.zeros(nw,bool); shirt[F[(np.arange(len(I))<m)&(kc!=2)]]=True
    f=(1-ss(x0,x1,np.abs(P[:,0])))*ss(y0-.03,y0,P[:,1]-hy)*(1-ss(y1,y1+.02,P[:,1]-hy))*ss(-.02,.02,P[:,2]-hz); fw=np.zeros(nw); fw[w]=f; on=np.zeros(nw,bool); on[F[cl]]=True; fw*=on&~shirt
    X=np.zeros((nw,3)); X[w]=P; G=F[cl]; e=np.concatenate([G[:,[0,1]],G[:,[1,2]],G[:,[2,0]]]); e=e[e[:,0]!=e[:,1]]; e=np.unique(np.concatenate([e,e[:,::-1]]),axis=0); dg=np.maximum(np.bincount(e[:,0],minlength=nw),1); av=lambda Y:np.stack([np.bincount(e[:,0],Y[e[:,1],k],minlength=nw) for k in range(3)],1)/dg[:,None]
    fn=np.cross(X[G[:,1]]-X[G[:,0]],X[G[:,2]]-X[G[:,0]]); g=np.zeros((nw,3)); [np.add.at(g,G[:,k],fn) for k in range(3)]; g=un(g); g[~on]=0; g0=g.copy()
    for _ in range(rounds): g=un(g*.3+av(g)*.7)
    sel=on[w]&(fw[w]>0); k=fw[w][:,None]; N2=np.where(sel[:,None],un(N*(1-k)+g[w]*k),N); D['NORMAL']=N2.astype(D['NORMAL'].dtype); an=np.degrees(np.arccos(np.clip((N*N2).sum(1),-1,1)))[sel]; print(n,'corners',int(sel.sum()),'turned by',np.percentile(an,[50,90,100]).round(0)); print('   ',rebin(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin',I,D))
if __name__=='__main__':
    src,dst=sys.argv[1:3]; os.makedirs(dst,exist_ok=True)
    for n in ('ricardo','matilde','agostinho','tomas'): shutil.copy(f'{src}/r_{n}.bin',f'{dst}/r_{n}.bin'); shutil.copy(f'{src}/ab_{n}.txt',f'{dst}/ab_{n}.txt')
    for n in (sys.argv[3].split(',') if len(sys.argv)>3 else ('ricardo','agostinho')): main(n,src,dst)
