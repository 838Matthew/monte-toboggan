from bake import *
import time
F4={'father':[(429,236),(476,236),(452,268),(453,287),(455,325)],'boy':[(992,480),(1036,480),(1015,503),(1014,523),(1014,556)],'girl':[(1533,415),(1579,415),(1555,441),(1555,458),(1555,490)],'mother':[(2102,286),(2151,286),(2127,312),(2126,334),(2127,370)]}
# name: picture, place in it, height in metres, options
P={'father':('4',0,1.80,{}),'boy':('4',1,1.28,{}),'girl':('4',2,1.36,{'JT':{'neck':.172},'hair':1,'skirtT':.62}),'mother':('4',3,1.67,{}),
 'avo':('1',0,1.70,{'JT':{'neck':.150},'fat':1.14,'like':'father','face':[(394,322),(441,321),(417,345),(415,371),(416,405)]}),
 'floral':('1',1,1.64,{'trimw':[[(166,106),(164,150),(170,165),(186,182),(196,192),(232,196),(232,106)],[(74,138),(74,160),(60,176),(36,176),(36,138)]],'JT':{'neck':.140},'like':'mother','skirtT':.688,'face':[(985,336),(1029,336),(1007,363),(1006,382),(1007,412)]}),
 'avoa':('1',2,1.57,{'JT':{'neck':.150},'like':'mother','fat':1.14,'skirtT':.818,'face':[(1555,372),(1600,372),(1576,396),(1576,416),(1577,455)]}),
 'young':('1',3,1.79,{'JT':{'neck':.138},'like':'father','fat':.94,'face':[(2147,292),(2193,291),(2171,314),(2171,338),(2168,372)]}),
 'hatlady':('2',0,1.63,{'JT':{'neck':.128},'like':'mother','bcut':[[(93,330),(98,400),(100,450),(92,500),(86,545),(72,580),(70,650),(68,700),(72,735),(50,750)],[(322,330),(318,400),(313,450),(324,500),(330,545),(345,590),(345,650),(343,700),(343,735),(365,750)]],'cut':[[(335,555),(335,640),(324,700),(314,735),(310,800),(314,850),(311,905),(300,915)],[(557,555),(560,640),(569,700),(583,735),(585,800),(579,850),(577,905),(590,915)]],'face':[(425,285),(473,285),(449,309),(449,333),(449,365)]}),
 'bucket':('2',1,1.755,{'part':1,'JT':{'neck':.142},'like':'father','fat':1.12,'face':[(999,262),(1048,262),(1023,287),(1023,312),(1022,350)]}),
 'pack':('2',2,1.84,{'part':1,'JT':{'neck':.140},'like':'father','fat':.94,'back':.05,'face':[(1581,193),(1625,193),(1602,217),(1603,241),(1604,280)]}),
 'yellow':('2',3,1.68,{'grn':.45,'JT':{'neck':.145},'like':'mother','hair':1,'skirtT':.655,'trim':[[(2013,893),(2001,990),(1950,990),(1950,893)],[(2290,893),(2303,990),(2350,990),(2350,893)]],'bcut':[[(95,330),(97,400),(94,460),(72,520),(54,600),(47,650),(45,690),(20,700)],[(296,330),(295,400),(295,450),(310,500),(325,540),(337,590),(345,650),(349,690),(375,700)]],'cut':[[(2051,495),(2055,550),(2059,600),(2049,650),(2041,685),(2008,800),(2015,850),(2015,893),(1980,894)],[(2260,495),(2254,550),(2251,600),(2257,650),(2265,685),(2293,800),(2290,850),(2289,893),(2322,894)]],'face':[(2132,295),(2179,294),(2154,319),(2155,341),(2155,372)]}),
 'folk':('3',0,1.65,{'JT':{'neck':.180},'like':'mother','skirtT':.822,'face':[(383,283),(431,285),(407,308),(410,331),(410,368)]}),
 'waiter':('3',1,1.80,{'part':1,'lcut':[[(356,640),(361,680),(364,720),(367,770),(369,800)]],'JT':{'neck':.150},'like':'father','fat':.95,'skirtT':.755,'face':[(975,219),(1022,218),(998,245),(998,270),(998,305)]}),
 'farmer':('3',2,1.75,{'part':1,'JT':{'neck':.150},'like':'father','fat':1.05,'face':[(1557,250),(1605,250),(1581,276),(1582,303),(1583,345)]}),
 'baker':('3',3,1.74,{'part':1,'JT':{'neck':.148},'like':'father','fat':1.08,'skirtT':.704,'face':[(2174,251),(2222,251),(2197,277),(2200,302),(2200,342)]})}
# the same points on both pictures of a head, front and half from the side: outer corner of the eye, chin (or mouth), tip of the nose and middle of the ear, in a window .17 of the height wide that starts .03 below the top
MARK={'avo':((157,65),(105,59),168,163,102,51,187),'floral':((165,58),(61,55),152,150,120,16,141),'avoa':((147,70),(67,65),175,170,103,18,137),'young':((165,65),(87,63),167,165,115,44,166),'hatlady':((162,76),(105,74),165,162,121,56,174),'bucket':((155,74),(99,71),178,175,120,51,177),'pack':((162,63),(100,62),160,156,120,53,172),'yellow':((162,60),(82,56),160,150,116,27,142),'folk':((170,112),(97,113),170,170,120,48,160),'waiter':((155,65),(102,62),167,167,113,51,170),'farmer':((145,67),(102,64),170,167,102,49,179),'baker':((149,64),(104,64),175,172,107,41,174)}
LOW=dict(hatlady=.0,bucket=.028,floral=.012,folk=.004,yellow=.02,avoa=.05)
fr={};PF={}
def pic(k):
    if k not in fr: fr[k]=people('/tmp/tp/%s.jpg'%k)
    return fr[k]
def like(n):
    if n not in PF: PF[n]=profile(pic('4s')[{'father':0,'mother':3}[n]])
    return PF[n]
def part(m,u0=.250): # arms that hang against the body: the thinnest way down between arm and body, from the armpit to below the fingers, is cut open
    n_,l_,s_,_=cv2.connectedComponentsWithStats(m); m=(l_==1+int(s_[1:,4].argmax())).astype(np.uint8)
    J=joints(m); top=J['top']; h=J['bot']-top; H,W=m.shape; y0=int(top+u0*h); y1=int(top+.64*h); d=edt(m); out=m.copy()
    for sg,ex in ((1,J['bodyR']),(-1,J['bodyL'])):
        pit=J['pit']+int(.012*h); x0=int(ex); xs=np.arange(W); c=np.where(m>0,1+(d*.0028*1230/h)**2*60+np.maximum(d-.009*h,0)**2*.5,.02).astype(np.float32); D=np.full((y1-pit,W),1e9,np.float32); B=np.zeros((y1-pit,W),int); D[0]=np.where(np.abs(xs-x0-sg*.01*h)<.02*h,c[pit],1e9)
        lim=(xs-J['cx'])*sg>.05*h
        for y in range(pit+1,y1):
            k=y-pit; r_=np.flatnonzero(m[y]); outer=((xs>r_[-1]-.024*h) if sg>0 else (xs<r_[0]+.024*h))&(y<top+.585*h); o=np.stack([np.roll(D[k-1],q)+abs(q)*.05 for q in (-3,-2,-1,0,1,2,3)]); a=o.argmin(0); D[k]=o[a,xs]+c[y]+np.where(lim&~outer,0,1e6); B[k]=xs-(np.array([-3,-2,-1,0,1,2,3])[a])
        x=int(D[-1].argmin()); L=[]
        for k in range(len(D)-1,-1,-1): L.append((x,pit+k)); x=int(np.clip(B[k,x],0,W-1))
        L.append((x0+sg*2,y0)); cv2.polylines(out,[np.array(L,np.int32)],False,0,5)
    return out
def limbs(m): # left and right edge of the far arm, the body and the near arm, row by row from the armpit down
    J=joints(m); H,W=m.shape; pit=J['pit']; h=J['bot']-J['top']; below=((np.arange(H)[:,None]>=pit)&(m>0)).astype(np.uint8); n,l=cv2.connectedComponents(below); r=[q for q in runs(m[pit]) if q[1]-q[0]>.012*h]; E=np.full((H,6),np.nan); ids=[l[pit,(r[0][0]+r[0][1])//2],0,l[pit,(r[-1][0]+r[-1][1])//2]]
    for y in range(pit,H):
        for k in (0,2):
            q=np.flatnonzero(l[y]==ids[k])
            if len(q): E[y,2*k]=q[0]; E[y,2*k+1]=q[-1]
        q=np.flatnonzero((l[y]>0)&(l[y]!=ids[0])&(l[y]!=ids[2]))
        if len(q): E[y,2]=q[0]; E[y,3]=q[-1]
    return J,E
def fit_arms(F,B,back,mb): # below the armpits the back photo is laid on limb by limb, so no arm is ever painted on the body
    J,E=limbs(F['m']); Jb,Eb=limbs(mb); H,W=F['m'].shape; h=J['bot']-J['top']; s=(Jb['bot']-Jb['top'])/h; tip=[np.flatnonzero(~np.isnan(E[:,k])).max() for k in (0,4)]; tb=[np.flatnonzero(~np.isnan(Eb[:,k])).max() for k in (0,4)]; X=np.full((H,W),np.nan,np.float32); Y=np.zeros((H,W),np.float32); xs=np.arange(W,dtype=np.float32); src=clean(B['c'],mb,7); yend=min(int(J['top']+.60*h),H-1)
    fill=lambda e,k:np.interp(np.arange(len(e)),np.flatnonzero(~np.isnan(e[:,k])),e[~np.isnan(e[:,k]),k]); G=[gf(fill(E,k),2) for k in range(6)]; Gb=[gf(fill(Eb,k),2) for k in range(6)]; out=back.astype(np.float32); lab=np.zeros((H,W),np.uint8)
    for k in (1,0,2):
        a,b=G[2*k],G[2*k+1]; a2,b2=Gb[2*k],Gb[2*k+1]; y0=J['pit']-int(.0*h); y1=yend if k==1 else tip[k//2]; q0,q1=(Jb['pit'],Jb['top']+(yend-J['top'])*s) if k==1 else (Jb['pit'],tb[k//2]); ys=np.arange(y0,y1+1); yb=q0+(ys-y0)*(q1-q0)/max(1,y1-y0); XX=np.zeros((len(ys),W),np.float32); 
        for i,y in enumerate(ys): A,Bq=np.interp(yb[i],np.arange(len(a2)),a2),np.interp(yb[i],np.arange(len(b2)),b2); w=max(b[y]-a[y],3); XX[i]=A+(Bq-A)*np.clip((xs-a[y])/w,.03,.97)
        im=cv2.remap(src,XX,np.repeat(yb[:,None],W,1).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).astype(np.float32); g0=(G[1]+G[2])/2; g1=(G[3]+G[4])/2; reg=(xs[None]>=g0[ys][:,None])&(xs[None]<=g1[ys][:,None]) if k==1 else (xs[None]<g0[ys][:,None]) if k==0 else (xs[None]>g1[ys][:,None]); 
        w=reg*ss(0,.03*h,(ys-y0)*1.)[:,None]*(ss(0,.03*h,(y1-ys)*1.)[:,None] if k==1 else 1.); w=w[...,None].astype(np.float32); out[ys]=out[ys]*(1-w)+im*w
    return out.clip(0,255).astype(np.uint8)
if __name__=='__main__':
    for w in sys.argv[1:]:
        pc,i,ht,opt=P[w]; t0=time.time(); opt=dict(opt,height=ht); opt.setdefault('face',F4.get(w)); F=pic(pc+'f')[i]; B=flip(pic(pc+'b')[i]); Q=pic(pc+'s')[i]; W_=[]
        for m_ in (F['m'],Q['m']): ys=np.flatnonzero(m_.any(1)); t_,h_=ys[0],ys[-1]-ys[0]; r=np.flatnonzero(m_[t_:int(t_+.12*h_)].any(0)); W_.append((t_,h_,(r[0]+r[-1])//2))
        if w in HAT: opt['hatgeo']=lift(w,F,B,Q)
        m=F['m']
        for poly in opt.get('trimw',[]): t_,h_,c_=W_[0]; cv2.fillPoly(m,[np.array([(c_+(x-120)/120*.085*h_,t_+(.03+y/197.6*.14)*h_) for x,y in poly],np.int32)],0)
        for line in opt.get('cut',[]):
            q=np.array([(x-F['o'][0],y-F['o'][1]) for x,y in line],np.int32); cv2.polylines(m,[q],False,0,5)
        for poly in opt.get('trim',[]): cv2.fillPoly(m,[np.array([(x-F['o'][0],y-F['o'][1]) for x,y in poly],np.int32)],0)
        for line in opt.get('lcut',[]): cv2.polylines(m,[np.array(line,np.int32)],False,0,5)
        if opt.get('part'):
            m[:]=part(m); ys=np.flatnonzero(m.any(1)); t_,h_=ys[0],ys[-1]-ys[0]; y0,y1=int(t_+.23*h_),int(t_+.60*h_); o_=cv2.morphologyEx(m,cv2.MORPH_OPEN,K(5)); m[y0:y1]=o_[y0:y1] # no splinters along the cut
            for k_ in (1,2): m[y0:y1]=(cv2.GaussianBlur(m.astype(np.float32),(0,0),2.2)[y0:y1]>.5) # and a smooth edge
        n,l,s,_=cv2.connectedComponentsWithStats(m); 
        for k in range(1,n):
            if s[k,4]<.02*m.sum(): m[l==k]=0
        if opt.get('like'):
            T,f,b,nose,S=like(opt['like']); J=joints(m); top,bot=J['top'],J['bot']; h=bot-top; nk=opt['JT']['neck']; cx=J['cx']; wd=[]
            for u in T:
                r=[z for z in runs(m[int(top+u*h*.9995)]) if z[0]<=cx+.03*h and z[1]>=cx-.03*h]; wd.append((max(z[1] for z in r)-min(z[0] for z in r))/h if r else 0)
            wd=np.array(wd); ft=opt.get('fat',1); nk0=.130 if opt['like']=='father' else .145; Tm=np.where(T<nk,T/nk*nk0,nk0+(T-nk)/(1-nk)*(1-nk0)); f=np.interp(Tm,T,f)*(1+(ft-1)*ss(nk,.3,T)); b=np.interp(Tm,T,b)*(1+(ft-1)*ss(nk,.3,T)); nose=np.interp(Tm,T,nose)
            if opt.get('hat'): k=ss(opt['hat']+.02,opt['hat']-.005,T); c=(f-b)/2; d=np.maximum((f+b)/2,wd*.47); f=np.where(k>0,(f*(1-k)+(c+d)*k),f); b=np.where(k>0,(b*(1-k)+(d-c)*k),b)
            if opt.get('skirtT'): k=ss(.42,.50,T)*(T<=opt['skirtT']+.01); d=np.maximum((f+b)/2,wd*.40); c=(f-b)/2*(1-k); f=f*(1-k)+(d+c)*k; b=b*(1-k)+(d-c)*k
            if w=='hatlady': b=np.minimum(b,.062+ss(.115,.145,T)*.1); f=np.minimum(f,.052+ss(.035,.065,T)*.1)
            if opt.get('back'): b=b+opt['back']*ss(.17,.21,T)*ss(.44,.40,T)
            sp=(T,gf(f,1.5),gf(b,1.5),nose,S); opt['sidehead']=opt['sideleg']=0
        else: sp=profile(pic(pc+'s')[i])
        R=build(F,None,sp,opt)
        if w=='yellow': R['armtop']=.075
        if opt.get('skirtT'): R['skirt']=R['J']['top']+opt['skirtT']*R['h']
        mb=B['m'].copy(); back=fit_back(F,B,R['J'])
        if opt.get('bcut'):
            for line in opt['bcut']: cv2.polylines(mb,[np.array(line,np.int32)],False,0,5)
            back=fit_arms(F,B,back,mb)
        elif opt.get('part'): back=fit_arms(F,B,back,part(mb))
        else: back=fit_arms(F,B,back,mb) if pc!='4' else back
        def spill(c,Jt): c=c.astype(np.float32); b_,g_,r_=c[...,0],c[...,1],c[...,2]; hd=ss(.27,.20,(np.arange(c.shape[0])[:,None]-Jt['top'])/(Jt['bot']-Jt['top'])); g=np.minimum(g_,np.maximum(r_,b_)); g=g*(1-hd)+hd*np.minimum(g,b_+np.maximum(r_-b_,0)*opt.get('grn',.62)); c[...,1]=g; return c.astype(np.uint8)
        F=dict(F,c=spill(F['c'],R['J'])); back=spill(back,R['J'])
        if w in ('pack','hatlady','waiter','farmer','bucket','baker'): # the photo left a print of the fingers on hips and thighs: cloth is put there instead
            Jt,hh=R['J'],R['h']; ar=cv2.dilate((R['aw']>.12).astype(np.uint8),K(3)); yy=(np.arange(m.shape[0])[:,None]-Jt['top'])/hh
            def off(c): l=cv2.cvtColor(c,cv2.COLOR_BGR2LAB); z=((l[...,1]>(145 if w in ('hatlady','baker') else 140))&(l[...,2]>132)&(yy>.415)&(yy<.565)&(ar==0)).astype(np.uint8); z=cv2.dilate(cv2.morphologyEx(z,cv2.MORPH_OPEN,K(2)),K(6)); z[ar>0]=0; return cv2.inpaint(c,z,5,cv2.INPAINT_TELEA),int(z.sum())
            opt['nofing']=dict(hatlady=139,baker=140,bucket=141,farmer=142).get(w,136); c_,n1=off(F['c']); back,n2=off(back); F=dict(F,c=c_); print(w,'finger marks',n1,n2)
        if w in MARK: # these were photographed half from the side: where that picture was taken from is worked out from points seen on both
            e,es,ch,chs,nx_,ns,ear=MARK[w]; mq=Q['m']
            pt=lambda k,x,y: (W_[k][2]+(x-120)/120*.085*W_[k][1],W_[k][0]+(.03+y/197.6*.14)*W_[k][1])
            cq=spill(clean(Q['c'],mq,7),dict(top=W_[1][0],bot=W_[1][0]+W_[1][1])); opt['s34']=dict(low=LOW.get(w,.040),c=cq,eye=(pt(0,*e),pt(1,*es)),chin=(pt(0,120,ch)[1],pt(1,120,chs)[1]),nose=(pt(0,nx_,95)[0],pt(1,ns,95)[0]),ear=pt(1,ear,90)[0])
        bake(w,R,F,B,back,sp,opt); print(w,round(time.time()-t0,1))
