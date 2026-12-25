# bake.py : paints the solid person all the way round: front and back from their photos, the sides from the side photo (or, where the arm hides the body there, from the cloth next to it)
from mk2 import *
from hats import *
from scipy.interpolate import LinearNDInterpolator as LN, NearestNDInterpolator as NN
def clean(c,m,D0): # the outer rim of a cut-out carries green light and stretched dots: use the cloth just inside it, mirrored outwards
    d=edt(m).astype(np.float32); th=cv2.GaussianBlur(cv2.dilate(d,np.ones((25,25))),(0,0),6); D=np.minimum(D0,th*.42); core=((d>D)).astype(np.uint8); dc,idx=edt(core==0,return_indices=True); yy,xx=np.mgrid[0:m.shape[0],0:m.shape[1]]; X=2*idx[1]-xx; Y=2*idx[0]-yy; lim=dc<D*2.0; X=np.where(lim,X,idx[1]); Y=np.where(lim,Y,idx[0]); X=cv2.GaussianBlur(X.astype(np.float32),(0,0),1.2); Y=cv2.GaussianBlur(Y.astype(np.float32),(0,0),1.2)
    X=np.where(core>0,xx,X).astype(np.float32); Y=np.where(core>0,yy,Y).astype(np.float32); bl=bleed(c,m); o=cv2.remap(bl,X,Y,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); w=ss(0,1,(d-D*.35)/np.maximum(D*.7,1e-3))[...,None]; return (bl*w+o*(1-w)).clip(0,255).astype(np.uint8)
def tone(c,m,R): # green light on the fingers: the hands take the colour of the forearm, keeping their own light and shade
    o=c.copy(); lab=cv2.cvtColor(c,cv2.COLOR_BGR2LAB).astype(np.float32); H,W=m.shape; yy,xx=np.mgrid[0:H,0:W]; h=R['h']
    for s in 'AB':
        a=R['A'][s]; u=(a['tip']-a['wr'])/np.hypot(*(a['tip']-a['wr'])); t=((xx-a['wr'][0])*u[0]+(yy-a['wr'][1])*u[1])/h; e=edt(m); q=a['arm']&(t>-.03)&(t<.03)&(e>.008*h); w=(ss(.0,.025,t)*a['arm']).astype(np.float32)
        sk=(lab[...,1]>138)&(lab[...,2]>136) # only skin gives the tone: under a long sleeve the hands had turned the grey of the shirt
        if (q&sk).sum()>.4*q.sum(): q=q&sk
        else: q=a['arm']&sk&(t>.0)&(e>.006*h)
        if q.sum()<50: continue
        for k in (1,2): lab[...,k]=lab[...,k]*(1-.8*w)+np.median(lab[...,k][q])*.8*w
    return cv2.cvtColor(lab.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
def bake(name,R,F,B,back,sp,opt,HH=640):
    m=F['m']; H,W=m.shape; J=R['J']; h=J['bot']-J['top']; cx=J['cx']; mpp=R['mpp']; T1,sf,sb,nose,S=sp; fr=clean(tone(F['c'],m,R),m,11); bk=clean(tone(back,m,R),m,11)
    side=bleed(S['m'][...,None]*0+1,S['m']) if False else clean(S['c0'],S['m'],7); hs=S['h']; ms=S['m']
    pos,nor,tri,V,n=R['pos'],R['nor'],R['tri'],R['uv2'],R['n']; aw=R['aw']; av=cv2.remap(aw,V[:,0].astype(np.float32)[None],V[:,1].astype(np.float32)[None],cv2.INTER_LINEAR)[0]; av=np.concatenate([av,av]); vx=np.concatenate([V[:,0]]*2); vy=np.concatenate([V[:,1]]*2); zz=pos[:,2]/mpp/h; rowy=J['bot']-pos[:,1]/mpp # depth in heights; the row a point stands at once the shoe is laid flat
    N=nor; tn=N[tri].mean(1); tx=(vx[tri].mean(1)-cx); ta=av[tri].max(1); tT=(vy[tri].mean(1)-J['top'])/h; ta=np.where(tT<(J['neck']-J['top'])/h+.015,0,ta) # hair never belongs to an arm
    sidey=(np.abs(tn[:,0])>.95*np.abs(tn[:,2]))&(np.sign(tn[:,0])==np.sign(tx))&(ta<.12)
    Z0,Z1=-.20,.20; DW=int(round((Z1-Z0)*h)); TT=np.arange(H)[:,None]*1.; TT=(TT-J['top'])/h
    # where the near leg and the near foot are in the side photo
    rows=[]; 
    for u in np.linspace(0,1,201):
        r=np.flatnonzero(ms[int(S['t']+u*hs*.9995)]); rows.append((r[0],r[-1]))
    rows=np.array(rows,float); rows=gf(rows,(1.5,0)); U=np.linspace(0,1,201); b=ms[int(S['t']+hs*.985):int(S['t']+hs*.998)]; r=np.flatnonzero(b.any(0)); g=np.split(r,np.flatnonzero(np.diff(r)>3)+1); g=max(g,key=len); fa,fb=g[0],g[-1]
    out={}; body=np.flatnonzero(av<.12); by,bz=rowy[body],zz[body]; armo=(np.abs(tn[:,0])>.8*np.abs(tn[:,2]))&(np.sign(tn[:,0])==np.sign(tx))&(ta>=.12)&(tT<.40+opt.get('armlow',0))
    for s in (1,-1,2,-2):
        arm=abs(s)>1; kk=s; s=1 if s>0 else -1; T=(armo if arm else sidey)&(np.sign(tx)==s); vi=np.unique(tri[T]); P=np.stack([zz[vi],rowy[vi]/h],1); gz,gy=np.meshgrid(np.linspace(Z0,Z1,DW),np.arange(H)/h); q=(gz,gy)
        def G(v): a=LN(P,v)(q); b=NN(P,v)(q); return np.where(np.isnan(a),b,a).astype(np.float32)
        gx=G(vx[vi]); nx=G(np.abs(N[vi,0])); nz=G(N[vi,2]); hy_=np.maximum(np.hypot(nx,nz),.2) if (opt.get('s34') and not arm) else 1.; nx=nx/hy_; nz=nz/hy_; Y=(gy*h).astype(np.float32); T_=(Y-J['top'])/h
        # side photo, placed row by row: head and body by the outline, the lower leg by the near leg, the shoe by the near shoe
        zf_=np.interp(T_,T1,sf+nose); zb_=np.interp(T_,T1,sb); a=np.interp(T_,U,rows[:,0]); bb=np.interp(T_,U,rows[:,1]); 
        mz0=np.interp(T_[:,0],*rng(T_[:,0],by,bz,J['top'],h,0)); mz1=np.interp(T_[:,0],*rng(T_[:,0],by,bz,J['top'],h,1)); foot=ss(.925,.955,T_)
        A=a*(1-foot)+fa*foot; Bq=bb*(1-foot)+fb*foot; px=Bq+(A-Bq)*(gz-mz0[:,None])/np.maximum(mz1-mz0,.02)[:,None]; px=np.clip(px,A+3,Bq-3); py=S['t']+T_*hs
        sc=cv2.remap(side,px.astype(np.float32),py.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
        # cloth next to the edge, mirrored round the corner
        ok_=(m>0)&((aw<.25) if not arm else (aw>0)); rim=np.array([(np.flatnonzero(ok_[y])[[-1,0][s<0]] if ok_[y].any() else cx) for y in range(H)],np.float32); rim=gaussian1(rim,2); yp=int(np.clip(J['pit']+.022*h,0,H-1)); yn=int(J['neck']+.05*h); rim=rim if arm else np.where((np.arange(H)>yn)&(np.arange(H)<yp),rim[yp],rim); rim=rim[:,None]; zr=np.interp(T_[:,0],*rng(T_[:,0],rowy[vi],zz[vi],J['top'],h,2))[:,None]
        nk0=(J['neck']-J['top'])/h; am_=(.011+.021*ss((J['neck']-J['top'])/h-.005,(J['neck']-J['top'])/h+.03,T_))*h; arc=am_-np.abs(np.mod(np.abs(gz-zr)*h,2*am_)-am_); # back and forth over a narrow strip, so no eye or button turns up twice
        X=(rim-s*(arc+2)).astype(np.float32); cf=cv2.remap(fr,X,Y,cv2.INTER_LINEAR).astype(np.float32); cb=cv2.remap(bk,X,Y,cv2.INTER_LINEAR).astype(np.float32); w=ss(-.012,.012,gz-zr)[...,None]
        hw_=ss(nk0+.012,nk0-.012,T_)[...,None]; q_=[cv2.GaussianBlur(cv2.blur(im_.astype(np.float32),(max(3,int(.014*h)),1)),(0,0),2.2,sigmaY=4.) for im_ in (fr,bk)]; Xh=np.repeat((rim-s*.012*h).astype(np.float32),gz.shape[1],1); gr_=cv2.resize(np.random.RandomState(3).randn(H//2,gz.shape[1]).astype(np.float32),(gz.shape[1],H)); gr_=cv2.GaussianBlur(gr_,(0,0),.8,sigmaY=5); gr_=gr_/gr_.std() # the side of the head: the hair and skin at the edge, carried round softly, with a little strand grain
        hf,hb=[cv2.remap(z_,Xh,Y,cv2.INTER_LINEAR).astype(np.float32) for z_ in q_]; wh=ss(-.030,.030,gz-zr)[...,None]; soft=hf*wh+hb*(1-wh); soft=soft*(1+.07*gr_[...,None]); cloth=cf*w+cb*(1-w); cloth=cloth*(1-hw_)+soft*hw_
        nk=(J['neck']-J['top'])/h; ph=opt.get('sidehead',1)*ss(nk+.040,nk+.012,T_)+ss(.585,.63,T_)*opt.get('sideleg',1); ph=ph*(0 if arm else 1); ph=np.where((T_<.3)&bool(opt.get('hair')),ph*ss(.012,-.012,gz-zr),ph); c=cloth*(1-ph[...,None])+sc*ph[...,None]
        q34=opt.get('s34'); wr_=(.66,.96)
        if q34 and not arm: # the side of the head from the photo taken half from the side: every point is looked up where that camera saw it
            (ex,ey),(eu,ev)=q34['eye']; f_=np.arange(n); at_=lambda x,y,r=.010: float(np.median(zz[f_][np.hypot(V[:n,0]-x,V[:n,1]-y)<r*h])); ye=ey; zm=lambda y,k: float(np.interp((y-J['top'])/h,*rng(None,by,bz,J['top'],h,k))); ny=ey+.022*h; hb_=np.abs(rowy[body]-ey)<.02*h; b0,b1=bz[hb_].min(),bz[hb_].max(); r_=np.flatnonzero(m[int(ey+.012*h)]); xw=(r_[-1]-r_[0])/2/h
            M_=np.array([[1,(ex-cx)/h,-at_(ex,ey)],[1,(q34['nose'][0]-cx)/h,-at_(q34['nose'][0],ny)],[1,min(xw,.056),-(b0+.45*(b1-b0))]]); ca=.68*h; q_e=np.array([eu,q34['ear']])-ca*M_[[0,2],1]; sa=(q_e[1]-q_e[0])/(M_[2,2]-M_[0,2]); sol=np.array([q_e[0]-sa*M_[0,2],ca,sa]); X_=np.abs(gx-cx)/h; ca,sa=sol[1]/h,sol[2]/h
            if s>0: print(name,'camera cos %.2f sin %.2f yaw %.0f size %.2f'%(ca,sa,np.degrees(np.arctan2(sa,ca)),np.hypot(ca,sa)),M_[:,1:].round(3).tolist(),'head',round(float(b0),3),round(float(b1),3))
            X_=cv2.GaussianBlur(X_.astype(np.float32),(0,0),2,sigmaY=5); u_=sol[0]+X_*sol[1]-gz*sol[2]; v_=ev+(Y-ey)*(q34['chin'][1]-ev)/(q34['chin'][0]-ey)
            # where the two pictures meet, row by row: slide the side picture until hairline meets hairline
            r0,r1=int(J['top']+.012*h),int(J['neck']); frb=cv2.GaussianBlur(fr,(0,0),2.5).astype(np.float32); sb_=cv2.GaussianBlur(q34['c'],(0,0),2.5).astype(np.float32); D_=np.arange(0,int(.045*h)+1,2); pp=np.arange(-int(.012*h),int(.004*h)+1,2); C_=np.zeros((r1-r0,len(D_)),np.float32); jb=np.zeros(r1-r0,int); g_=np.array([1.]*3)
            for q in range(r0,r1): k_=np.flatnonzero((nz[q]>0)&(nx[q]>.70)); jb[q-r0]=k_[-1] if len(k_) else DW//2
            jb=gaussian1(np.array(jb,np.float32),6).astype(int); vb=v_[r0:r1,0]; xb=gx[np.arange(r0,r1),jb]; ub=u_[np.arange(r0,r1),jb]; fa_=np.stack([cv2.remap(frb,(xb+s*p_)[:,None].astype(np.float32),np.arange(r0,r1,dtype=np.float32)[:,None],cv2.INTER_LINEAR)[:,0] for p_ in pp],1)
            zf=(T_>.06)&(T_<nk-.01)&(nz>0)&(nx>.60)&(nx<.86)
            for di,d_ in enumerate(D_): sa_=np.stack([cv2.remap(sb_,(ub+d_+p_*.9)[:,None].astype(np.float32),vb[:,None].astype(np.float32),cv2.INTER_LINEAR)[:,0] for p_ in pp],1); C_[:,di]=np.abs(sa_-fa_).mean((1,2))+.35*d_/h*1000*.4
            C_=cv2.GaussianBlur(C_,(3,1),0); C_=cv2.GaussianBlur(C_,(1,0) if False else (1,41),0,sigmaY=7); dl=gaussian1(D_[C_.argmin(1)].astype(np.float32),8); full=np.zeros(H,np.float32); full[r0:r1]=dl; full[:r0]=dl[0]; jf=np.full(H,jb[-1]); jf[r0:r1]=jb; jf[:r0]=jb[0]; full=full*ss(q34['chin'][0],q34['chin'][0]-.02*h,np.arange(H)); je=int((-M_[2,2]+.022-Z0)*h); fall=np.clip((np.arange(DW)[None]-je)/np.maximum(jf[:,None]-je,4),0,1.); u_=u_+full[:,None]*fall
            s34=cv2.remap(q34['c'],u_.astype(np.float32),v_.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
            fd=cv2.remap(fr,gx,Y,cv2.INTER_LINEAR).astype(np.float32); z_=(T_>.035)&(T_<nk-.01)&(nz>0)&(nx>.60)&(nx<.86); gain=np.clip(np.median(fd[z_],0)/np.maximum(np.median(s34[z_],0),1),.86,1.16) if z_.sum()>80 else 1.; s34=s34*gain; p34=ss(nk+q34.get('low',.040),nk+q34.get('low',.040)-.02,T_)[...,None]; c=c*(1-p34)+s34*p34; wr_=(.66+(.035+.095*(nz<0)[...,None])*p34,.96-(.15-.11*(nz<0)[...,None])*p34)
        dirc=np.where((nz>0)[...,None],cv2.remap(fr,gx,Y,cv2.INTER_LINEAR),cv2.remap(bk,gx,Y,cv2.INTER_LINEAR)).astype(np.float32); ws=ss(.66,.96,nx)[...,None] if isinstance(wr_[0],float) else ss(wr_[0],wr_[1],nx[...,None]); ws=ws*((1-ss(.35,.395,T_))[...,None] if arm else 1); c=dirc*(1-ws)+c*ws; out[kk]=c.clip(0,255).astype(np.uint8); out[kk,'T']=T
        if opt.get('nofing') and not arm: l=cv2.cvtColor(out[kk],cv2.COLOR_BGR2LAB); z=((l[...,1]>opt['nofing'])&(l[...,2]>131)&(T_>.40)&(T_<.58)).astype(np.uint8); z=cv2.dilate(z,K(7)); out[kk]=cv2.inpaint(out[kk],z,5,cv2.INPAINT_TELEA)
    a0,a1=int((-.075-Z0)*h),int((.075-Z0)*h); at=np.hstack([fr,bk,out[1],out[-1],out[2][:,a0:a1],out[-2][:,a0:a1]]); AW0=at.shape[1]; hat=opt.get('hatgeo')
    if hat: # the straw and the cloth of the hat stand in a strip at the end of the picture
        tw_=int(.075*h); at=np.hstack([at,cv2.resize(np.vstack([cv2.copyMakeBorder(cv2.resize(z,(tw_-12,H//3-12),interpolation=cv2.INTER_AREA),6,H-3*(H//3)+6 if k==2 else 6,6,6,cv2.BORDER_REPLICATE) for k,z in enumerate(hat['tiles'])]),(tw_,H))])
    AW=at.shape[1]; idx=[]; uv=[]; src=[]; mp={}
    def add(v,p,u): 
        k=(v,p)
        if k not in mp: mp[k]=len(src); src.append(v); uv.append(u)
        return mp[k]
    for i,t in enumerate(tri):
        for v in t:
            if out[1,'T'][i]: idx.append(add(v,2,((2*W+(zz[v]-Z0)*h)/AW,rowy[v]/H)))
            elif out[-1,'T'][i]: idx.append(add(v,3,((2*W+DW+(zz[v]-Z0)*h)/AW,rowy[v]/H)))
            elif out[2,'T'][i]: idx.append(add(v,4,((2*W+2*DW+(zz[v]-Z0)*h-a0)/AW,rowy[v]/H)))
            elif out[-2,'T'][i]: idx.append(add(v,5,((2*W+2*DW+(a1-a0)+(zz[v]-Z0)*h-a0)/AW,vy[v]/H)))
            else: p=0 if v<n else 1; idx.append(add(v,p,((vx[v]+p*W)/AW,vy[v]/H)))
    tw=int(round(AW*HH/H/4)*4); at=cv2.resize(at,(tw,HH),interpolation=cv2.INTER_AREA); cv2.imwrite('/tmp/ppl3/%s.webp'%name,at,[cv2.IMWRITE_WEBP_QUALITY,86]); cv2.imwrite('/tmp/ppl3/%s_at.jpg'%name,at)
    if opt.get('dome',1): # the crown is round from the side too, not cut off flat
        hd=np.flatnonzero((rowy<J['top']+.05*h)); zc=(zz[hd].min()+zz[hd].max())/2; zr_=(zz[hd].max()-zz[hd].min())/2; tt=(rowy[hd]-J['top'])/h; pos=pos.copy(); pos[hd,1]-=(.020*np.clip(np.abs(zz[hd]-zc)/zr_,0,1)**2*ss(.05,.0,tt)*h*mpp)
    NM,j,si,sw=rig(R); src=np.array(src); pos,nor,si,sw,uv=pos[src],nor[src],si[src],sw[src],np.array(uv)
    if hat:
        g=hat['geo']; r_=np.abs(rowy[body]-(g['t']+7.2*g['u']))<.012*h; z0,z1=bz[r_].min()*h*mpp,(bz[r_].max()-.012)*h*mpp; hp,hn,ht_,hc=crown(g,J,mpp,(z0+z1)/2,(z1-z0)/2+.004); print(name,'hat',len(hp),len(hc),'skull depth',round(z0,3),round(z1,3)); a_=len(pos); huv=np.stack([(AW0+6+ht_[:,0]*(tw_-12))/AW,(ht_[:,1]*(H//3)+6+ht_[:,2]*(H//3-12))/H],1); hs_=np.zeros((len(hp),4),si.dtype); hs_[:,0]=NM.index('head'); hw_2=np.zeros((len(hp),4)); hw_2[:,0]=1; pos=np.vstack([pos,hp]); nor=np.vstack([nor,hn]); si=np.vstack([si,hs_]); sw=np.vstack([sw,hw_2]); uv=np.vstack([uv,huv]); idx=list(idx)+[int(x)+a_ for x in hc.ravel()]
    json.dump(dict(names=NM,j=j,pos=pos.round(4).ravel().tolist(),nor=nor.round(3).ravel().tolist(),uv=uv.round(4).ravel().tolist(),idx=[int(x) for x in idx],si=si.ravel().tolist(),sw=sw.ravel().tolist()),open('/tmp/ppl3/%s.json'%name,'w')); print(name,len(src),'points',len(tri),'triangles',at.shape)
def rng(Tq,y,z,top,h,k): # smallest, largest and middle depth of the side strip, row by row
    t=(y-top)/h; g=np.linspace(0,1,101); o=[]
    for u in g:
        q=np.abs(t-u)<.016; v=z[q] if q.any() else np.array([0.]); o.append(v.min() if k==0 else v.max() if k==1 else (v.min()+v.max())/2)
    return g,gf(np.array(o),1)
