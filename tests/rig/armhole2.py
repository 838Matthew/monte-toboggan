# armhole2.py IN.bin OUT.bin MASK_OUT : clean arm holes for Sofia's dress, and one even skin on her upper arms.
# The border between dress and skin was only painted, in teeth as long as a triangle, and it lies where the skin stretches most: with an arm up it looked like hair in the armpit.
# Now the body is really cut along one smooth line round each arm, the dress side is all cloth, the arm side all skin, and a narrow white binding lies on the cut. It keeps its width, because each cross section moves as one piece.
import sys; sys.path.insert(0,'/tmp/kn'); from kn2 import *; from PIL import Image; from shin import repaint; from rebin import rebin; from level import used; from edges import loops,smooth; from scipy.spatial import cKDTree
SIT,STAND=13728,17920
def gauss(X,Y,F,s,k=80):
    d,i=cKDTree(Y).query(X,k=k); w=np.exp(-.5*(d/s)**2)+1e-9; return np.einsum('nk,nkj->nj',w,F[i])/w.sum(1)[:,None]
def main(src,dst,mo,mask='/tmp/w63/descida/textures/rm_sofia.webp',n='sofia'):
    I,D,JP,tex=unbin(src); D={k:v.copy() for k,v in D.items()}; H=tex.shape[0]; tex=tex.copy(); RM=np.round(np.array(Image.open(mask).convert('L').resize((H,H),0))/60).astype(int); t=cv2.blur(tex,(3,3)).astype(float); cnt=used(D,I,H)
    # two even spots in a free corner of the picture, one of cloth and one of skin; the colour itself comes from the corners
    free=cv2.erode((cnt==0).astype(np.uint8),np.ones((5,5),np.uint8)); S=56; ii=cv2.integral(free); spot=[]
    for col,cl in (((250,249,247),1),((236,186,152),0)):
        at=np.argwhere(ii[S:,S:]-ii[:-S,S:]-ii[S:,:-S]+ii[:-S,:-S]==S*S); y,x=at[0]; tex[y:y+S,x:x+S]=col; RM[y:y+S,x:x+S]=cl; free[y:y+S,x:x+S]=0; ii=cv2.integral(free); spot.append((np.array([(x+S/2)/H,(y+S/2)/H]),np.array(col,float)))
    print('spots',[tuple((s[0]*H).round().astype(int)) for s in spot]); mid=I[SIT:-STAND]; new=[]
    for js,sg in (((5,6,7),1),((8,9,10),-1)):
        P=D['POSITION'].astype(float); uv=D['TEXCOORD_0'].astype(float); C=D['COLOR_0'][:,:3].astype(float)/255; j=D['JOINTS_0'].astype(int); W=D['W']; sh,el=JP[js[0]],JP[js[1]]; wa=(W*np.isin(j,js)).sum(1); dom=j[np.arange(len(P)),W.argmax(1)]; armb=np.isin(dom,js[:2]); body=(armb|np.isin(dom,(2,3,4)))&(P[:,1]<sh[1]+.10)
        cls=lambda T:RM[tuple(np.clip((uv[T].mean(1)*H).astype(int),0,H-1).T[::-1])]
        c=P[mid].mean(1); idx=np.nonzero((np.linalg.norm(c-sh,axis=1)<.20)&body[mid].all(1))[0]; T=mid[idx]; k=cls(T)
        # single triangles with the colour of the hair inside the strap
        nb_=cKDTree(P[T].mean(1)).query(P[T].mean(1),k=10)[1]; isl=(k>1)&((k[nb_]<2).mean(1)>=.5); print('   lone hair triangles',int(isl.sum())); isle=set(map(tuple,np.sort(T[isl],1))); ok=(k<2)|isl|armb[T].all(1); idx=idx[ok]; T=mid[idx]; k=cls(T); k=np.where(k>1,0,k); c=P[T].mean(1)
        # the border as it is, as a height over a plane that goes round with the angle
        w=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1].ravel(); F=w[T]; E=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1); q=np.tile(np.arange(len(F)),3); M=np.concatenate([(P[T[:,a]]+P[T[:,b]])/2 for a,b in((0,1),(1,2),(2,0))]); o=np.lexsort((E[:,1],E[:,0])); E,q,M=E[o],q[o],M[o]; m=(E[1:]==E[:-1]).all(1); B=M[:-1][m][k[q[:-1][m]]!=k[q[1:][m]]]
        for _ in range(4):
            cen=B.mean(0); v=np.linalg.svd(B-cen)[2]; nn=v[2]*np.sign(v[2][0]*sg); e1=np.array([0,1.,0]); e1-=nn*e1@nn; e1/=np.linalg.norm(e1); e2=np.cross(nn,e1); cy=lambda X:((X-cen)@nn,np.arctan2((X-cen)@e2,(X-cen)@e1),np.hypot((X-cen)@e2,(X-cen)@e1)); fo=lambda a,K=3:np.stack([np.ones_like(a)]+[g(i*a) for i in range(1,K+1) for g in (np.cos,np.sin)],1); d,a,r=cy(B); A=fo(a); ww=1/np.maximum(np.histogram(a,24,(-np.pi,np.pi))[0][np.clip(((a+np.pi)/2/np.pi*24).astype(int),0,23)],2); sol=np.linalg.solve((A*ww[:,None]).T@A+1e-3*np.eye(7),(A*ww[:,None]).T@d); rs=np.linalg.solve((A*ww[:,None]).T@A+1e-3*np.eye(7),(A*ww[:,None]).T@r); e=np.abs(d-A@sol)+.5*np.abs(r-A@rs); B=B[(e<max(np.percentile(e,90),.008))&(r<.13)]
        # low down the arm hangs beside the body, so a plane cannot tell them apart: there the line follows how much a point goes with the arm
        g_=np.linspace(-np.pi,np.pi,180); ring=cen+nn*(fo(g_)@sol)[:,None]+(e1*np.cos(g_)[:,None]+e2*np.sin(g_)[:,None])*(fo(g_)@rs)[:,None]; ring=ring[ring[:,1]>sh[1]-.05]
        PW=np.zeros((w.max()+1,3)); PW[w]=P; ws=np.zeros(len(PW)); ws[w]=wa; ed=np.unique(np.concatenate([E,E[:,::-1]]),axis=0); dg=np.maximum(np.bincount(ed[:,0],minlength=len(PW)),1)
        for _ in range(14): ws=np.where(np.bincount(ed[:,0],minlength=len(PW))>0,.4*ws+.6*np.bincount(ed[:,0],ws[ed[:,1]],minlength=len(PW))/dg,ws)
        def field(X,wx): d,a,r=cy(X); be=1/(1+np.exp((X[:,1]-(sh[1]-.035))/.008)); return (1-be)*(d-fo(a)@sol)/.02+be*(np.clip(wx,0,1)-LEV)/.18
        bw=ws[w[T]].mean(1); d,a,r=cy(B); LEV=float(np.clip(np.median(ws[cKDTree(PW).query(B[B[:,1]<sh[1]-.05])[1]]),.12,.30)); wv=ws[w]; psi=field(P,wv); print('side',sg,'border points',len(B),'normal',nn.round(2),'level of the weight %.2f'%LEV); tb=cKDTree(np.vstack([B,ring])); rt=cKDTree(ring)
        # pure colours
        col=np.log(np.maximum(t[tuple(np.clip((uv[T]@np.eye(2)*H).astype(int),0,H-1).transpose(2,0,1)[::-1])]*C[T],4)).mean(1); far=tb.query(c)[0]>.010; lum=col@[.3,.6,.1]; pc=(k==1)&far&(lum>np.log(150)); ps=(k==0)&far&(lum>np.log(90)); tone=np.median(col[ps&(lum>np.percentile(lum[ps],45))],0); print('   skin',np.exp(tone).round(),'cloth',np.exp(np.median(col[pc],0)).round())
        # cut
        reg=tb.query(c)[0]<.035; s=psi[T]; up=s>0; ks=up.sum(1); cut=reg&(ks>0)&(ks<3); keepT=T[~cut]; side=np.where(ks[~cut]==3,1,np.where(ks[~cut]==0,-1,np.sign(s[~cut].mean(1)))).astype(int); base=len(P); add={q_:[] for q_ in D}; tri=[]; sd=[]; seg=[]; nb=base
        cache={}
        def pt(a_,b_):
            nonlocal nb
            a_,b_=(a_,b_) if a_<b_ else (b_,a_)
            if (a_,b_) in cache: return cache[a_,b_]
            f=psi[a_]/(psi[a_]-psi[b_]); f=min(max(f,.02),.98)
            for q_ in D:
                x,y=D[q_][a_].astype(float),D[q_][b_].astype(float)
                if q_ in('JOINTS_0','W'): continue
                add[q_].append(x*(1-f)+y*f)
            wt={}
            for a__,g in((a_,1-f),(b_,f)):
                for jj,ww_ in zip(D['JOINTS_0'][a__],D['W'][a__]): wt[int(jj)]=wt.get(int(jj),0)+g*float(ww_)
            wt=sorted(wt.items(),key=lambda z:-z[1])[:4]; wt+= [(0,0.)]*(4-len(wt)); z=sum(x_[1] for x_ in wt); add['JOINTS_0'].append(np.array([x_[0] for x_ in wt],float)); add['W'].append(np.array([x_[1]/z for x_ in wt])); cache[a_,b_]=nb; nb+=1; return nb-1
        for f_ in T[cut]:
            u=psi[f_]>0; i=int(np.nonzero(u==(u.sum()==1))[0][0]); a_,b_,c_=f_[i],f_[(i+1)%3],f_[(i+2)%3]; x,y=pt(a_,b_),pt(a_,c_); z=1 if u.sum()==1 else -1; tri+=[(a_,x,y),(x,b_,c_),(x,c_,y)]; sd+=[z,-z,-z]; seg.append((x,y))
        D={q_:np.concatenate([D[q_],np.array(add[q_]).astype(float).astype(D[q_].dtype) if q_ not in('JOINTS_0',) else np.array(add[q_]).round().astype(D[q_].dtype)]) if add[q_] else D[q_] for q_ in D}; P=D['POSITION'].astype(float); psi=np.concatenate([psi,np.zeros(len(P)-base)]); cv=cKDTree(P[base:])
        # how much the line goes with the arm changes evenly round it: else it danced up and down when the skin was stretched
        L=np.arange(base,nb); a=cy(P[L])[1]; da=np.abs((a[None]-a[:,None]+np.pi)%(2*np.pi)-np.pi); g=np.exp(-.5*(da/.16)**2); g/=g.sum(1,keepdims=True); WW=np.zeros((len(L),len(JP))); np.add.at(WW,(np.arange(len(L))[:,None].repeat(4,1),D['JOINTS_0'][L].astype(int)),D['W'][L]); WW=g@WW; oi=np.argsort(-WW,1)[:,:4]; ow=np.take_along_axis(WW,oi,1); D['JOINTS_0'][L]=oi; D['W'][L]=ow/ow.sum(1,keepdims=True)
        T2=np.concatenate([keepT,np.array(tri,int)]); side=np.concatenate([side,np.array(sd,int)]); c=P[T2].mean(1); uv=D['TEXCOORD_0'].astype(float); k2=cls(T2); a2=np.isin(D['JOINTS_0'].astype(int)[np.arange(len(P)),D['W'].argmax(1)],js[:2])[T2].all(1); k2=np.where((a2|np.array([tuple(q_) in isle for q_ in np.sort(T2,1)]))&(k2>1),0,k2); dc=cv.query(c)[0]; along=((c-sh)@(el-sh))/((el-sh)@(el-sh)); arm=np.isin(D['JOINTS_0'].astype(int)[np.arange(len(P)),D['W'].argmax(1)],js[:2])[T2].all(1)
        cloth=(side<0)&(dc<np.where(k2==0,np.where(c[:,1]>sh[1]-.02,.052,.022),.012)); skin=(side>0)&((dc<.022)|((k2==0)&(along<.55))|(arm&(along<.55)))
        rec=[]
        for q_,(uv0,c0),src_c,smo in ((cloth,spot[0],pc,.012),(skin,spot[1],ps,.025)):
            v,inv=np.unique(T2[q_],return_inverse=True); X=P[v]; cc=gauss(X,P[T][src_c].mean(1),col[src_c],smo)
            if src_c is pc: m_=np.median(col[pc],0); cc=m_+(cc-m_)*.15
            if src_c is ps:
                cc=tone+(cc-tone)*.25; al=((X-sh)@(el-sh))/((el-sh)@(el-sh)); b_=np.clip((al-.30)/.22,0,1)[:,None]; own_=gauss(X,P[T][src_c].mean(1),col[src_c],.012); cc=cc*(1-b_)+own_*b_; sd_=np.exp(-cv.query(X)[0]/.006)*.12; cc=cc-sd_[:,None]      # a little shade beside the binding
            K=np.clip(np.exp(cc)/c0*255,0,255); b0=len(D['POSITION']); ad={z_:x_[v].copy() for z_,x_ in D.items()}; ad['TEXCOORD_0'][:]=uv0; ad['COLOR_0'][:,:3]=K.round(); D={z_:np.concatenate([D[z_],ad[z_]]) for z_ in D}; T2[q_]=inv.reshape(-1,3)+b0
        P=D['POSITION'].astype(float); mid=np.concatenate([np.delete(mid,idx,0),T2]); print('   cut',int(cut.sum()),'cloth',int(cloth.sum()),'skin',int(skin.sum()))
        # last crumbs of skin or hair colour in the middle of the strap
        c=P[mid].mean(1); q_=np.nonzero(cv.query(c)[0]<.075)[0]; uv=D['TEXCOORD_0'].astype(float); Cc=D['COLOR_0'][:,:3].astype(float)/255; tt=mid[q_]; b9=np.stack([(1,0,0),(0,1,0),(0,0,1),(1/3,)*3,(.6,.2,.2),(.2,.6,.2),(.2,.2,.6)]); t9=cv2.blur(tex,(3,3)).astype(float)
        g9=np.einsum('sk,nkj->nsj',b9,uv[tt]); g9=.9*g9+.1*uv[tt].mean(1)[:,None]; lu=(t9[tuple(np.clip((g9*H).astype(int),0,H-1).transpose(2,0,1)[::-1])]*np.einsum('sk,nkj->nsj',b9,Cc[tt])); red=(lu[...,0]-lu[...,2]).mean(1); wh=(red<22)&(lu.mean((1,2))>170); nn9=cKDTree(c[q_]).query(c[q_],k=14)[1]
        for _ in range(3): lone=~wh&(wh[nn9].mean(1)>.5)&(field(c[q_],np.ones(len(q_))*0)<0)&(c[q_][:,1]>sh[1]-.01); wh|=lone; q2=q_[lone]; T3=mid[q2]; v,inv=np.unique(T3,return_inverse=True); b0=len(D['POSITION']); ad={z_:x_[v].copy() for z_,x_ in D.items()}; ad['TEXCOORD_0'][:]=spot[0][0]; ad['COLOR_0'][:,:3]=np.clip(np.exp(np.median(col[pc],0))/spot[0][1]*255,0,255).round(); D={z_:np.concatenate([D[z_],ad[z_]]) for z_ in D}; mid[q2]=inv.reshape(-1,3)+b0; print('   crumbs',len(q2))
        P=D['POSITION'].astype(float)
        # the binding: the points of the cut in their order round the arm
        L=np.arange(base,nb); d,a,r=cy(P[L]); o=np.argsort(a); L=L[o]; a=a[o]; ang=np.linspace(-np.pi,np.pi,97)[:-1]; da=np.abs((a[None]-ang[:,None]+np.pi)%(2*np.pi)-np.pi); g=np.exp(-.5*(da/.05)**2)+1e-12*(da<.6); g/=g.sum(1,keepdims=True); Q=g@P[L]; N=g@D['NORMAL'][L].astype(float); 
        for _ in range(2): Q=(np.roll(Q,1,0)+2*Q+np.roll(Q,-1,0))/4; N=(np.roll(N,1,0)+2*N+np.roll(N,-1,0))/4
        N/=np.linalg.norm(N,axis=1,keepdims=True); tg=np.roll(Q,-1,0)-np.roll(Q,1,0); tg/=np.linalg.norm(tg,axis=1,keepdims=True); N-=tg*(N*tg).sum(1)[:,None]; N/=np.linalg.norm(N,axis=1,keepdims=True); b_=np.cross(tg,N); b_*=np.sign((b_*nn).sum(1))[:,None]; WW=np.zeros((len(L),len(JP))); np.add.at(WW,(np.arange(len(L))[:,None].repeat(4,1),D['JOINTS_0'][L].astype(int)),D['W'][L]); WW=g@WW; oi=np.argsort(-WW,1)[:,:4]; ow=np.take_along_axis(WW,oi,1); ow/=ow.sum(1,keepdims=True)
        prof=[(-.0055,-.0008,(-.9,.45),.90),(-.0044,.0017,(-.6,.8),.97),(0,.0027,(0,1),1.),(.0040,.0017,(.6,.8),.96),(.0050,-.0010,(.95,.3),.84)]; b0=len(P); n_=len(Q); cl=np.exp(np.median(col[pc],0)); ad={z_:[] for z_ in D}
        for x,h,(p1,p2),sh_ in prof:
            for z_ in D: ad[z_].append(np.zeros((n_,D[z_].shape[1])))
            ad['POSITION'][-1][:]=Q+b_*x+N*h; m_=b_*p1+N*p2; ad['NORMAL'][-1][:]=m_/np.linalg.norm(m_,axis=1,keepdims=True); ad['TEXCOORD_0'][-1][:]=spot[0][0]; ad['COLOR_0'][-1][:]=255; ad['COLOR_0'][-1][:,:3]=np.clip(cl*1.02/spot[0][1]*255*sh_,0,255).round(); ad['JOINTS_0'][-1][:]=oi; ad['W'][-1][:]=ow
        D={z_:np.concatenate([D[z_],np.concatenate(ad[z_]).astype(D[z_].dtype)]) for z_ in D}; tr=[]
        for p in range(len(prof)-1):
            for i in range(n_): i2=(i+1)%n_; a0,a1,c0_,c1=b0+p*n_+i,b0+p*n_+i2,b0+(p+1)*n_+i,b0+(p+1)*n_+i2; tr+=[(a0,a1,c1),(a0,c1,c0_)]
        tr=np.array(tr); P=D['POSITION'].astype(float); fn=np.cross(P[tr[:,1]]-P[tr[:,0]],P[tr[:,2]]-P[tr[:,0]]); 
        if ((fn*D['NORMAL'][tr[:,0]]).sum(1)>0).mean()<.5: tr=tr[:,::-1]
        new.append(tr); print('   binding length %.2f m'%np.linalg.norm(np.roll(Q,-1,0)-Q,axis=1).sum(),'arm weight on it %.2f to %.2f'%(WW[:,list(js)].sum(1).min(),WW[:,list(js)].sum(1).max()))
    I2=np.concatenate([I[:SIT],mid,*new,I[-STAND:]]); print('triangles',len(I),'to',len(I2),'corners',len(np.unique(I2))); rebin(src,dst,I2,D); print(repaint(dst,dst,tex)); Image.fromarray((RM*60).astype(np.uint8)).convert('RGB').save(mo,'WEBP',lossless=True,quality=100,method=6)
if __name__=='__main__': main(*sys.argv[1:4])
