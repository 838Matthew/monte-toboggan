# standing.py IN_DIR OUT_DIR [names] : after knees.py. The riders were made sitting, with the front of a loose T-shirt lying on their lap. When they stood up it hung down to the thighs like an apron.
# Sitting, nothing changes. For standing they get a front of their own: the shirt falls from the belly to a level hem, and under it is the front of the trousers with fly and pockets.
# Both are sheets laid over the hips (rolled out flat, 1 mm a point), glued to the old skin at the rim. The lap goes to the front of the list, the new sheets to the end: the game draws all but the sheets when they sit, all but the lap when they stand (Limbs.breadth; the two numbers are printed).
import sys; sys.path.insert(0,'/tmp/kn'); sys.path.insert(0,'/tmp/w63/tests/rig'); A_=sys.argv[:]; src=open('/tmp/kn/knees.py').read().split("if __name__=='__main__':")[0]; sys.argv=['x',A_[1],A_[2]]; exec(src); import lap0; from lap0 import WD,HT,hips,R0,FI
from scipy.interpolate import PchipInterpolator as PC; from scipy.ndimage import gaussian_filter,distance_transform_edt; from scipy.spatial import cKDTree
SRC,OUT=A_[1:3]; NAMES=A_[3:] or ['tomas','matilde']; CX=371; ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
HEM=dict(tomas=([90,140,200,370,545,600,650],[305,303,319,343,317,300,304]),matilde=([90,140,200,370,540,600,650],[243,241,250,267,250,241,243]))
TOP=dict(tomas=112,matilde=50); END=dict(tomas=576,matilde=542); CROTCH=dict(tomas=562,matilde=530)
LOW=dict(tomas=[(128,250),(600,250),(628,300),(612,400),(604,500),(590,552),(520,568),(372,574),(230,568),(160,552),(138,500),(136,400)],matilde=[(140,230),(600,230),(592,280),(574,380),(566,480),(560,552),(180,552),(172,480),(164,380),(152,280)])
XL,XR,RIM=104,636,20
def line(x,y,pts,w):
    m=np.zeros((HT,WD),np.uint8); p=np.array(pts,float); t=np.linspace(0,1,len(p)); s=np.linspace(0,1,160); q=np.stack([PC(t,p[:,0])(s),PC(t,p[:,1])(s)],1); cv2.polylines(m,[np.round(q*16).astype(np.int32)],False,255,1,cv2.LINE_AA,4); d=cv2.distanceTransform((m<128).astype(np.uint8),cv2.DIST_L2,5); return np.exp(-(d/w)**2)
def bil(M,x,y): return map_coordinates(M.astype('f4'),[np.ravel(y)-.5,np.ravel(x)-.5],order=1,mode='nearest').reshape(np.shape(x))
for n in NAMES:
    I,D,JP,tex,rm,P,N,o=hips(n,SRC); J0,ibm=raw(f'{SRC}/r_{n}.glb'); D['IBM']=ibm; H=tex.shape[0]; tex=tex.astype('f4'); T=D['TEXCOORD_0'].copy(); full=rm.copy(); R,TT_=bones(JP,lap0.ST); S,c0=o['S'],o['c']; nv0=len(T)
    dom=D['JOINTS_0'][np.arange(len(P)),D['W'].argmax(1)].astype(int); o['keep']=np.nonzero(np.isin(dom,(0,1,2,11,14,12,15))[I].all(1))[0]; im,tid,cm,zb=lap0.roll(I,D,tex.clip(0,255).astype(np.uint8),full,N,o); there=zb>=0; Xg,Yg=np.meshgrid(np.arange(WD),np.arange(HT)); hem=PC(*HEM[n],extrapolate=True)(np.clip(np.arange(WD),90,650)).astype('f4'); im=im.astype('f4')
    idx=distance_transform_edt(~there,return_distances=False,return_indices=True); Z0=gaussian_filter(np.where(there,zb,zb[idx[0],idx[1]]),2.5); yT,yB,cy=TOP[n],END[n],CROTCH[n]; poly=lambda q:cv2.fillPoly(np.zeros((HT,WD),np.uint8),[np.array(q,np.int32)],1)>0
    fi=lambda x:x*.001/R0-FI; ft=np.degrees(np.arctan2(JP[11][0],.20)); xt=np.radians(ft)*R0*1000     # where the middle of a thigh is, across
    # ---- shapes: how far the two sheets stand from the middle line of the hips
    def rows(cols,vals):       # vals: one list of heights per column
        return PC(cols,np.stack(vals,1),axis=1)(np.arange(WD).clip(cols[0],cols[-1]))
    y=np.arange(HT).astype(float); col=lambda x:gaussian_filter(Z0[:,int(x)-6:int(x)+7].mean(1),6); a=ss(yT+10,hem[CX],y); side=[x for x in (XL,XL+45,XR-45,XR)]
    zs=dict(tomas=(.222,.205),matilde=(.214,.196))[n]; c=np.cos(np.radians(ft)); up=lambda q,to: q*(1-a)+to*a
    RS=rows([XL,XL+45,CX-xt-55,CX-xt,CX,CX+xt,CX+xt+55,XR-45,XR],[col(XL),np.minimum(col(XL+45),.268),up(col(CX-xt-55),.262),up(col(CX-xt),zs[1]/c+.006),up(col(CX),zs[0]),up(col(CX+xt),zs[1]/c+.006),up(col(CX+xt+55),.262),np.minimum(col(XR-45),.268),col(XR)])
    b=ss(cy-70,cy,y); dn=lambda x,q: np.minimum(q,col(x)+.002)
    zt=np.interp(y,[0,hem[CX]-50,hem[CX]+30,cy-130,cy-50,cy],[.17,.180,.186,.182,.168,.150]); zth=np.interp(y,[0,hem[CX]-50,hem[CX]+40,cy],[.17,.183,.196,.196])/c
    RT=rows([XL,XL+45,CX-xt-50,CX-xt,CX-26,CX,CX+26,CX+xt,CX+xt+50,XR-45,XR],[col(XL)-.012*(1-ss(hem[CX]-10,hem[CX]+50,y)),np.minimum(col(XL+45),.262)-.012*(1-ss(hem[CX]-10,hem[CX]+50,y)),dn(CX-xt-50,np.minimum(col(CX-xt-50),.250)-.008),dn(CX-xt,zth),dn(CX-26,zt+.004),dn(CX,zt),dn(CX+26,zt+.004),dn(CX+xt,zth),dn(CX+xt+50,np.minimum(col(CX+xt+50),.250)-.008),np.minimum(col(XR-45),.262)-.012*(1-ss(hem[CX]-10,hem[CX]+50,y)),col(XR)-.012*(1-ss(hem[CX]-10,hem[CX]+50,y))])
    RS=gaussian_filter(RS,(3,6)); RT=gaussian_filter(RT,(3,5))
    # ---- colours. The shirt: the light cloth round it carried on, with a third of its old folds; a stitched hem
    inS=(Xg>XL+RIM)&(Xg<XR-RIM)&(Yg>yT+RIM); nearI=lambda m,k:cv2.dilate(m.astype(np.uint8),np.ones((k,k)))>0; kn=there&(cm==1)&~inS&(Yg>yT-40)&(Yg<hem[None]-4); dom_=(Yg>yT-40)&(Yg<hem[None]+30); s=soft(im,kn,9); fS=fill(s,kn,dom_)
    lum=im.mean(2); ok=(cm==1)&there; w=cv2.GaussianBlur(ok.astype('f4'),(0,0),26); base=cv2.GaussianBlur(np.where(ok,lum,0).astype('f4'),(0,0),26)/(w+1e-3); det=np.where(ok,(cv2.GaussianBlur(lum,(0,0),2)/np.maximum(base,8)).clip(.72,1.2),1); det=cv2.GaussianBlur(det.astype('f4'),(0,0),3.5); d=Yg-hem[None]
    rng=np.random.default_rng(5); g=cv2.GaussianBlur(rng.normal(0,1,(HT,WD)).astype('f4'),(0,0),1.5); g/=g.std(); m=1+(det-1)*.42
    for x_,w_,g_ in ((-150,9,.10),(-88,12,.08),(-30,10,.05),(52,12,.07),(112,9,.09),(160,8,.07)): m*=1-g_*np.exp(-((Xg-CX-x_-(d+60)*.08*np.sign(x_))/w_)**2)*ss(-150,-20,d); m*=1+.5*g_*np.exp(-((Xg-CX-x_-w_*1.9-(d+60)*.08*np.sign(x_))/w_)**2)*ss(-150,-20,d)
    m*=1-.16*np.clip(1+d/5.,0,1)-.13*np.exp(-((d+19)/1.8)**2)-.06*np.exp(-((d+15.5)/1.6)**2)+.035*np.exp(-((d+9)/5.)**2); colS=fS*(m*(1+.011*g))[...,None]
    # the trousers: carried on from the sides, with seam, fly, pockets and a few creases
    lo=Yg>hem[None]-70; cut=(poly(LOW[n])|((cm==1)&(Yg>hem[None]-4))|(Yg<hem[None]+16))&(Xg>XL)&(Xg<XR); kn=there&(cm==2)&~nearI(cut,7); s=soft(im,kn,8); fT=fill(s,kn,lo&(Xg>40)&(Xg<700)&(nearI(cut,9)|kn|~there)); k=1 if n=='matilde' else .85; m=np.ones((HT,WD),'f4'); h0=hem[CX]
    seam=line(Xg,Yg,[(CX,h0-40),(CX+2,h0+60),(CX-1,cy-60),(CX,cy+12)],2.0); fly=line(Xg,Yg,[(CX+30,h0-40),(CX+30,h0+62),(CX+24,h0+100),(CX+2,h0+122)],1.3); m*=1-.28*k*seam-.13*k*fly; m*=1+.05*np.exp(-((Xg-CX-7)/4.)**2)*(Yg<cy)
    for s_ in(-1,1):
        m*=1-.22*k*line(Xg,Yg,[(CX+s_*132,h0-40),(CX+s_*165,h0+50),(CX+s_*200,h0+112)],2.0)-.10*k*line(Xg,Yg,[(CX+s_*123,h0-40),(CX+s_*156,h0+52),(CX+s_*191,h0+115)],1.2)
        for a_,b_,w_,g_ in((95,-60,10,.11),(130,-105,13,.08),(70,-120,11,.07),(150,-30,12,.07)): m*=1-g_*line(Xg,Yg,[(CX+s_*10,cy-14),(CX+s_*a_*.5,cy-14+b_*.42),(CX+s_*a_,cy+b_)],w_)
        m*=1+.05*np.exp(-((Xg-CX-s_*95)/38.)**2)*np.clip((d-20)/80,0,1)
    m*=1-.14*np.exp(-((Xg-CX)/24.)**2)*np.clip((Yg-cy+120)/120,0,1); m*=(1+.012*g)*(1-.42*np.clip(1-(d-2)/34.,0,1)**1.6*(d<60)); al=np.clip(cv2.GaussianBlur(cut.astype('f4'),(0,0),4)*2-.55,0,1); al=np.where(there,al,1); colT=im*(1-al[...,None])+fT*m[...,None]*al[...,None]
    # ---- the sheets
    rowsS=lambda t:yT+(hem-yT)*t; q=[]; F=[]; info=[]; nx=int((XR-XL)/11.5)+1; xs=np.linspace(XL,XR,nx)
    for kind in 'ST':
        ny=13 if kind=='S' else 24; h_=np.interp(xs,np.arange(WD),hem); tv=np.linspace(0,1,ny); Yq=np.stack([yT+(h_-yT)*t if kind=='S' else (h_-44)+(yB-(h_-44))*t for t in tv]); Xq=np.tile(xs,(ny,1)); rr=bil(RS if kind=='S' else RT,Xq,Yq); z=bil(Z0,Xq,Yq)+.0015
        e=1-ss(4,RIM+10,np.minimum(Xq-XL,XR-Xq)); e=np.maximum(e,1-ss(4,RIM+10,Yq-yT)) if kind=='S' else np.where(Yq>h_+6,np.maximum(e,1-ss(2,RIM+6,yB-Yq)),0); rr=rr*(1-e)+z*e; base=sum(len(v) for v in q); f_=fi(Xq); q.append(np.stack([c0[0]+rr*np.sin(f_),c0[1]+lap0.TOP-Yq*.001,c0[2]+rr*np.cos(f_)],2).reshape(-1,3)); id_=lambda i,j:base+i*nx+j
        f=[t for i in range(ny-1) for j in range(nx-1) for t in ((id_(i,j),id_(i+1,j),id_(i,j+1)),(id_(i,j+1),id_(i+1,j),id_(i+1,j+1)))]; F.append(np.array(f)); info.append((Xq.ravel(),Yq.ravel(),e.ravel()))
    qa=np.vstack(q); Fa=np.vstack(F); fn=np.cross(qa[Fa[:,1]]-qa[Fa[:,0]],qa[Fa[:,2]]-qa[Fa[:,0]]); nn=np.zeros_like(qa); [np.add.at(nn,Fa[:,k_],fn) for k_ in range(3)]; nn/=np.linalg.norm(nn,axis=1,keepdims=True); 
    if nn[:,2].mean()<0: Fa=Fa[:,::-1]; nn=-nn
    Xa,Ya,ea=[np.concatenate(v) for v in zip(*info)]; kS=np.arange(len(qa))<len(q[0])
    # bones: at the rim those of the old skin; inside, the shirt hangs from the hips, the trousers go over from the hips to the thighs
    fullw=np.zeros((len(P),17)); np.add.at(fullw,(np.arange(len(P))[:,None].repeat(4,1),D['JOINTS_0'].astype(int)),D['W']); vis=np.unique(I[o['keep']]); vis=vis[(o['r'][vis]>bil(Z0,S[vis,0],S[vis,1])-.012)]; dd,ii=cKDTree(P[vis]).query(qa,k=8); gw=1/(dd+.004)**2; gw/=gw.sum(1,keepdims=True); wk=np.einsum('nk,nkj->nj',gw,fullw[vis[ii]]); nk=np.einsum('nk,nkj->nj',gw,N[vis[ii]]); nk/=np.linalg.norm(nk,axis=1,keepdims=True)
    wi=np.zeros((len(qa),17)); lr=ss(-32,32,Xa-CX) if JP[11][0]>0 else 1-ss(-32,32,Xa-CX); hy=lap0.TOP*1000; lr=np.where(kS,ss(-150,150,Xa-CX) if JP[11][0]>0 else 1-ss(-150,150,Xa-CX),lr); th=np.where(kS,.2*ss(yT+30,hem[CX],Ya),ss(hy-70,hy+85,Ya)); spi=np.where(kS,wk[:,1]+wk[:,2],0)*(1-ss(yT,hem[CX],Ya)); wi[:,1]=spi; wi[:,0]=(1-th)*(1-spi); wi[:,11]=th*lr*(1-spi); wi[:,14]=th*(1-lr)*(1-spi); W=wk*ea[:,None]+wi*(1-ea[:,None])
    nn=nn*(1-ea[:,None])+nk*ea[:,None]; nn/=np.linalg.norm(nn,axis=1,keepdims=True); oo=np.argsort(-W,1)[:,:4]; w4=np.take_along_axis(W,oo,1); w4/=w4.sum(1,keepdims=True); W=np.zeros_like(W); np.put_along_axis(W,oo,w4,1); M=np.einsum('nk,kij->nij',W,R); t=np.einsum('nk,ki->ni',W,TT_-np.einsum('kij,kj->ki',R,JP)); rest=np.linalg.solve(M,(qa-t)[...,None])[...,0]; rn=np.linalg.solve(M,nn[...,None])[...,0]; rn/=np.linalg.norm(rn,axis=1,keepdims=True); print(n,'det',np.linalg.det(M).min().round(2))
    # the lap: what the sheets stand in for
    kk=o['keep']; cc=S[I[kk]].mean(1); ix,iy=np.clip(cc[:,0].astype(int),0,WD-1),np.clip(cc[:,1].astype(int),0,HT-1); v_=S[I[kk]]; a3,b3=v_.min(1),v_.max(1); uvc=T[I[kk]].mean(1)*H; clc=full[np.clip(uvc[:,1].astype(int),0,H-1),np.clip(uvc[:,0].astype(int),0,H-1)]; inn=(a3[:,0]>XL+RIM*.35)&(b3[:,0]<XR-RIM*.35)&(a3[:,1]>yT+RIM*.35)&((b3[:,1]<yB-RIM*.3)|((clc==1)&(cc[:,1]>hem[ix]+8)))&(np.ptp(v_[...,0],axis=1)<WD*.4); f_=fi(cc[:,0]); fn=np.cross(P[I[kk,1]]-P[I[kk,0]],P[I[kk,2]]-P[I[kk,0]]); fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-12; out=fn[:,0]*np.sin(f_)+fn[:,2]*np.cos(f_); rc=o['r'][I[kk]].mean(1); lap=np.zeros(len(I),bool); lap[kk[inn&(rc>np.minimum(RT[iy,ix],Z0[iy,ix])-.045)]]=True; print(n,'lap',int(lap.sum()),'sheets',len(Fa),len(qa))
    # long threads that begin above the sheet and end deep below its upper edge are cut off just inside it
    yc=yT+15.; v_=S[I[kk]]; cut_=kk[(~lap[kk])&(v_[...,1].min(1)<yc)&(v_[...,1].max(1)>yT+RIM+6)&(cc[:,0]>XL+4)&(cc[:,0]<XR-4)&(np.ptp(v_[...,0],axis=1)<WD*.4)&(rc>np.minimum(RS[np.clip(iy,int(yT),HT-1),ix],.2)-.06)]; lap[cut_]=True; E_={}; ea_=[]; cF=[]
    def mid_(i,j):
        k_=(min(i,j),max(i,j))
        if k_ not in E_: E_[k_]=nv0+len(ea_); ea_.append((k_[0],k_[1],(yc-S[k_[0],1])/(S[k_[1],1]-S[k_[0],1])))
        return E_[k_]
    for t in I[cut_]:
        pg=[]
        for a_ in range(3):
            i,j=int(t[a_]),int(t[(a_+1)%3])
            if S[i,1]<yc: pg.append(i)
            if (S[i,1]<yc)!=(S[j,1]<yc): pg.append(mid_(i,j))
        cF+=[(pg[0],pg[a_],pg[a_+1]) for a_ in range(1,len(pg)-1)]
    ea_=np.array(ea_); i_,j_,f_=ea_[:,0].astype(int),ea_[:,1].astype(int),ea_[:,2:3]; W=fullw[i_]*(1-f_)+fullw[j_]*f_; o2=np.argsort(-W,1)[:,:4]; w2=np.take_along_axis(W,o2,1); w2/=w2.sum(1,keepdims=True); W=np.zeros_like(W); np.put_along_axis(W,o2,w2,1); M=np.einsum('nk,kij->nij',W,R); t=np.einsum('nk,ki->ni',W,TT_-np.einsum('kij,kj->ki',R,JP)); mix=lambda A:A[i_].astype(float)*(1-f_)+A[j_].astype(float)*f_; rn_=np.linalg.solve(M,mix(N)[...,None])[...,0]
    more=dict(POSITION=np.linalg.solve(M,(mix(P)-t)[...,None])[...,0],NORMAL=rn_/np.linalg.norm(rn_,axis=1,keepdims=True),TEXCOORD_0=mix(D['TEXCOORD_0']),JOINTS_0=o2,WEIGHTS_0=w2,COLOR_0=mix(D['COLOR_0'])); print(n,'threads cut',len(cut_),'->',len(cF))
    # the skin behind Tomás's knees was drawn from the thigh to the calf like a sail, and looked like a plank beside each leg: standing, it goes round the leg from one to the other
    kF=[]
    if n=='tomas':
        own=(cyl.WD,cyl.HT); cyl.WD,cyl.HT=int(2*cyl.FI*cyl.R0/cyl.MM),int((cyl.HU+.45)/cyl.MM); legs=cyl.leg(n,SRC)[-1]; pos=P.copy(); mv=np.zeros(len(P)); round_=np.zeros_like(P); how=np.zeros(len(P))
        for sd,o_ in legs.items():
            vs=np.unique(I[o_['keep']]); sg=1 if sd=='L' else -1; x_,y_,z_=sg*P[vs,0],(P[vs,1]-o_['ky'])*1000,P[vs,2]; e_=[-230,-160,-80,0,60,110,170]
            xi,xo,zb_,zf_=[PC(e_,v_)(y_.clip(-230,170)) for v_ in ([.127,.123,.114,.106,.092,.062,.030],[.318,.292,.274,.272,.276,.277,.275],[-.386,-.366,-.325,-.306,-.312,-.332,-.366],[-.172,-.170,-.170,-.195,-.180,-.165,-.147])]
            ca,cb,a_,b_=(xi+xo)/2,(zb_+zf_)/2,(xo-xi)/2,(zf_-zb_)/2; u_,v_=(x_-ca)/a_,(z_-cb)/b_; k_=(np.abs(u_)**2.4+np.abs(v_)**2.4)**(1/2.4); g_=np.where(k_>1,(1+(k_-1)*.08)/np.maximum(k_,1e-6),1); w_=ss(-225,-165,y_)*(1-ss(110,165,y_))*(1-ss(.35,.75,v_)); g_=1+(g_-1)*w_
            pos[vs]=np.column_stack([sg*(ca+(x_-ca)*g_),P[vs,1],cb+(z_-cb)*g_]); mv[vs]=np.linalg.norm(pos[vs]-P[vs],axis=1)
            u_,v_=(x_-ca)/a_*g_,(z_-cb)/b_*g_; n_=np.column_stack([sg*np.sign(u_)*np.abs(u_)**1.4/a_,np.zeros(len(vs)),np.sign(v_)*np.abs(v_)**1.4/b_]); round_[vs]=n_/(np.linalg.norm(n_,axis=1,keepdims=True)+1e-9); how[vs]=w_*ss(.8,.97,k_)
        cyl.WD,cyl.HT=own; kt=np.nonzero(~lap&((mv[I].max(1)>.0003)|(how[I].max(1)>.02)))[0]; vs=np.unique(I[kt]); W=fullw[vs]; o3=D['JOINTS_0'][vs].astype(int); M=np.einsum('nk,kij->nij',W,R); t=np.einsum('nk,ki->ni',W,TT_-np.einsum('kij,kj->ki',R,JP)); mp=np.full(nv0,-1); mp[vs]=np.arange(len(vs)); kF=mp[I[kt]]; p_=pos[vs]
        m_=how[vs][:,None]; nn2=N[vs]*(1-m_)+round_[vs]*m_; nn2/=np.linalg.norm(nn2,axis=1,keepdims=True)+1e-12; rn2=np.linalg.solve(M,nn2[...,None])[...,0]
        knee=dict(POSITION=np.linalg.solve(M,(p_-t)[...,None])[...,0],NORMAL=rn2/(np.linalg.norm(rn2,axis=1,keepdims=True)+1e-12),TEXCOORD_0=D['TEXCOORD_0'][vs],JOINTS_0=o3,WEIGHTS_0=D['W'][vs],COLOR_0=D['COLOR_0'][vs]); lap[kt]=True; print(n,'knees',len(kt),'moved at most %.3f'%mv.max())
    # ---- their picture, in tiles, wherever there is room
    used=np.zeros((H,H),np.uint8)
    for a_ in np.round((T[I]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(used,a_,1,cv2.LINE_8,4)
    used=cv2.dilate(used,np.ones((5,5),np.uint8)); XY=np.stack([Xa,Ya],1); plan=None; ks=kS[Fa[:,0]]
    for mm in (1.2,1.4,1.6,1.8,2.0,2.3,2.6):
        for gx_,gy_ in ((2,1),(3,2),(4,3),(6,4),(8,6)):
            u_=used.copy(); L_=[]; tl=np.zeros(len(Fa),int); ok=True
            for sh in (0,1):
                a_=np.nonzero(ks==(sh==0))[0]; cc=XY[Fa[a_]].mean(1); l_,h_=cc.min(0),cc.max(0)+1e-3; q_=((cc-l_)/(h_-l_)*[gx_,gy_]).astype(int).clip(0,[gx_-1,gy_-1]); tl[a_]=sh*1000+q_[:,0]+gx_*q_[:,1]
            for t_ in np.unique(tl): b=XY[Fa[tl==t_]].reshape(-1,2); L_.append((t_,b.min(0)-2,b.max(0)+2))
            L_.sort(key=lambda e_:-np.prod(e_[2]-e_[1])); pl=[]
            for t_,a_,b in L_:
                w_,hh=int(np.ceil((b[0]-a_[0])/mm))+4,int(np.ceil((b[1]-a_[1])/mm))+4; got=False; z0=cv2.integral(u_)
                for turn in (0,1):
                    p_,r_=(w_,hh) if not turn else (hh,w_); z=z0[r_:,p_:]-z0[:-r_,p_:]-z0[r_:,:-p_]+z0[:-r_,:-p_]; yy,xx=np.nonzero(z==0)
                    if len(yy): got=True; break
                if not got: ok=False; break
                u_[yy[0]:yy[0]+r_,xx[0]:xx[0]+p_]=1; pl.append((t_,a_,turn,p_,r_,int(xx[0]),int(yy[0])))
            if ok: plan=(mm,pl,tl); break
        if plan: break
    if not plan: print(n,'NO ROOM'); continue
    mm,pl,tl=plan; print(n,'picture in',len(pl),'tiles, %.1f mm a point'%mm); lt=Fa[~ks]; lv=np.unique(lt); mpl=np.full(len(qa),-1); mpl[lv]=np.arange(len(lv)); Ml=np.einsum('nk,kij->nij',np.array([np.bincount(o_,w_,17) for o_,w_ in zip(oo[lv],w4[lv])]),R)      # the inside of the trousers, dark: it shows through the creases under the seat, where the skin was never quite closed
    dq=np.linalg.solve(Ml,(nn[lv]*.005)[...,None])[...,0]; lining=dict(POSITION=rest[lv]-dq,NORMAL=-rn[lv],JOINTS_0=oo[lv],WEIGHTS_0=w4[lv],COLOR_0=np.full((len(lv),D['COLOR_0'].shape[1]),255)); lining['COLOR_0'][:,:3]=[120,112,104]
    add={k_:[v_] for k_,v_ in more.items()}; newF=[np.array(cF)]; nv=nv0+len(ea_)
    lining['TEXCOORD_0']=np.repeat(D['TEXCOORD_0'][I[~lap][(full[(T[I[~lap]].mean(1)[:,1]*H).astype(int).clip(0,H-1),(T[I[~lap]].mean(1)[:,0]*H).astype(int).clip(0,H-1)]==CLOTH)][0,:1]],len(lv),0); newF.append(mpl[lt][:,::-1]+nv); nv+=len(lv); [add[k_].append(v_) for k_,v_ in lining.items()]
    if len(kF): newF.append(kF+nv); nv+=len(knee['POSITION']); [add[k_].append(v_) for k_,v_ in knee.items()]
    for t_,a_,turn,p_,r_,x0,y0 in pl:
        A=cv2.GaussianBlur((colS if t_<1000 else colT).astype('f4'),(0,0),mm*.35); gy,gx=np.mgrid[0:r_,0:p_].astype('f4'); U,V_=(gx,gy) if not turn else (gy,gx); tex[y0:y0+r_,x0:x0+p_]=cv2.remap(A,((U-1.5)*mm+a_[0]-.5).astype('f4'),((V_-1.5)*mm+a_[1]-.5).astype('f4'),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); full[y0:y0+r_,x0:x0+p_]=1 if t_<1000 else CLOTH
        f=Fa[tl==t_]; vs=np.unique(f); mp=np.full(len(qa),-1); mp[vs]=nv+np.arange(len(vs)); newF.append(mp[f]); nv+=len(vs); pu=(XY[vs]-a_)/mm+2; uv=np.column_stack([x0+pu[:,0],y0+pu[:,1]]) if not turn else np.column_stack([x0+pu[:,1],y0+pu[:,0]])
        for k_,v_ in dict(POSITION=rest[vs],NORMAL=rn[vs],TEXCOORD_0=uv/H,JOINTS_0=oo[vs],WEIGHTS_0=w4[vs],COLOR_0=np.full((len(vs),D['COLOR_0'].shape[1]),255)).items(): add[k_].append(v_)
    for k_,v_ in add.items():
        v_=np.vstack(v_); ty=D[k_].dtype
        if k_=='WEIGHTS_0' and ty.kind=='u': v_=(v_*np.iinfo(ty).max)
        D[k_]=np.vstack([D[k_],v_.round().astype(ty) if ty.kind=='u' else v_.astype(ty)])
    newF=np.vstack(newF); I=np.vstack([I[lap],I[~lap],newF]); print('Limbs.breadth',n,int(lap.sum()),len(newF),'of',len(I)); os.makedirs(OUT,exist_ok=True); write(OUT,n,J0,I,D,tex.clip(0,255).round().astype(np.uint8)); Image.fromarray((np.repeat(full[...,None],3,2)*60).astype(np.uint8)).save(f'{OUT}/rm_{n}.webp',lossless=True,method=6); open(f'{OUT}/ab_{n}.txt','w').write(f'{int(lap.sum())} {len(newF)}')
    cv2.imwrite(f'/tmp/kn/l_{n}.jpg',cv2.cvtColor(np.hstack([colS.clip(0,255).astype(np.uint8),colT.clip(0,255).astype(np.uint8)]),cv2.COLOR_RGB2BGR),[1,92])
