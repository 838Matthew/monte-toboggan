# knees.py IN_DIR OUT_DIR [names] : after hems.py. The riders were made sitting down, so nobody ever saw the hollow of their knees: there the picture was a few dark points, drawn out into stripes a foot long when they stand up.
# Each leg is rolled out flat, standing; the stripes and the dirt round them are cut out, and the hole is filled from the clean cloth or skin next to it, cloth above the hem and skin below.
import sys,os,io,json,struct,base64,numpy as np,cv2
sys.path.insert(0,'/tmp/au'); sys.path.insert(0,'/tmp/kn'); sys.path.insert(0,'/tmp/w63/tests/rig')
import cyl; from pose import *; from scipy import sparse; from scipy.ndimage import map_coordinates; from scipy.sparse.linalg import splu
cyl.HD=.60 if 'sofia' in sys.argv[3:] else .52; cyl.HT=int((cyl.HU+cyl.HD)/cyl.MM); WD,HT,HU=cyl.WD,cyl.HT,cyl.HU; SRC,OUT=sys.argv[1:3]; NAMES=sys.argv[3:] or ['ricardo','tomas','matilde','agostinho','sofia']; os.makedirs(OUT,exist_ok=True)
CLOTH=2
# what to cut out of the left leg (the right one is its mirror picture), and the line of the hem, if there is one here
CUT=dict(ricardo=[(88,60),(120,42),(215,28),(243,80),(250,130),(246,330),(226,420),(200,480),(140,492),(104,450),(88,400),(84,200),(86,130)],
 tomas=[(70,60),(150,40),(262,60),(275,140),(270,230),(258,330),(240,440),(200,495),(95,492),(66,430),(68,200)],
 matilde=[(66,300),(78,200),(104,115),(145,55),(180,40),(218,55),(250,115),(264,200),(268,300),(266,385),(228,440),(170,472),(105,462),(72,405)],
 agostinho=[(48,300),(56,190),(86,85),(135,25),(195,14),(240,50),(270,140),(280,250),(278,335),(270,400),(232,455),(205,512),(125,515),(82,460),(50,395)])
HEM=dict(ricardo=([0,60,100,130,327],[178,170,138,124,122]),tomas=([0,80,250,327],[178,180,212,215]))
def fill(src,known,dom):
    """the colours of the known points, carried on evenly over the rest of the piece"""
    id_=np.full(dom.shape,-1); id_[dom]=np.arange(dom.sum()); n=dom.sum(); r,c=[],[]
    for a,b in((id_[:-1],id_[1:]),(id_[:,:-1],id_[:,1:])): m=(a>=0)&(b>=0); r.append(a[m]); c.append(b[m])
    r,c=np.concatenate(r),np.concatenate(c); w=np.ones(len(r)); A=sparse.coo_matrix((np.r_[-w,-w],(np.r_[r,c],np.r_[c,r])),shape=(n,n)).tocsc(); k=known[dom].astype(float)*1e3; d=-np.asarray(A.sum(1)).ravel()+k+1e-6; lu=splu((A+sparse.diags(d)).tocsc()); out=src.astype('f4').copy()
    for ch in range(3): out[...,ch][dom]=lu.solve(k*src[...,ch][dom])
    return out
def soft(src,m,s=5): w=cv2.GaussianBlur(m.astype('f4'),(0,0),s); return cv2.GaussianBlur(src.astype('f4')*m[...,None],(0,0),s)/(w[...,None]+1e-4)
def write(path,n,J0,I,D,tex):
    keys=['POSITION','NORMAL','TEXCOORD_0','JOINTS_0','WEIGHTS_0','COLOR_0']; B=bytearray(); V=[]; A=[]; pr=J0['meshes'][0]['primitives'][0]; old=J0['accessors']
    def put(b): 
        while len(B)%4: B.extend(b'\0')
        V.append({'buffer':0,'byteOffset':len(B),'byteLength':len(b)}); B.extend(b); return len(V)-1
    for i,k in enumerate(keys):
        a=dict(old[pr['attributes'][k]]); x=D[k]; a.pop('byteOffset',None); a.update(bufferView=put(x.tobytes()),count=len(x))
        if k=='POSITION': a.update(min=x.min(0).tolist(),max=x.max(0).tolist())
        A.append(a)
    x=I.astype('<u4').reshape(-1); A.append({'bufferView':put(x.tobytes()),'componentType':5125,'count':len(x),'type':'SCALAR'}); ib=dict(old[J0['skins'][0]['inverseBindMatrices']]); ib.pop('byteOffset',None); ib['bufferView']=put(D['IBM']); A.append(ib)
    f=io.BytesIO(); Image.fromarray(tex).save(f,'PNG'); im=put(f.getvalue()); J=json.loads(json.dumps(J0)); J['accessors']=A; J['bufferViews']=V; J['images'][0]={'bufferView':im,'mimeType':'image/png'}; J['skins'][0]['inverseBindMatrices']=7; J['meshes'][0]['primitives'][0]['attributes']={k:i for i,k in enumerate(keys)}; J['meshes'][0]['primitives'][0]['indices']=6
    while len(B)%4: B.extend(b'\0')
    J['buffers'][0]['byteLength']=len(B); js=json.dumps(J,separators=(',',':')).encode(); js+=b' '*(-len(js)%4); glb=struct.pack('<4sII',b'glTF',2,28+len(js)+len(B))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(B),b'BIN\0')+bytes(B)
    open(f'{path}/r_{n}.glb','wb').write(glb); open(f'{path}/r_{n}.js','w').write('window.GLBS=window.GLBS||{};window.GLBS.r_'+n+'="'+base64.b64encode(glb).decode()+'";')
def raw(f):
    b=open(f,'rb').read(); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+L]); a=J['accessors'][J['skins'][0]['inverseBindMatrices']]; v=J['bufferViews'][a['bufferView']]; o=28+L+v.get('byteOffset',0)+a.get('byteOffset',0); return J,b[o:o+a['count']*64]
def raster(T,I,k,N):
    tid=np.full((N,N),-1,np.int32); px=np.round((T[I[k]]*N-.5)*16).astype(np.int32); e,h=(px[:,1]-px[:,0]).astype(float),(px[:,2]-px[:,0]).astype(float); ar=np.abs(e[:,0]*h[:,1]-e[:,1]*h[:,0])
    for j in np.argsort(ar): cv2.fillConvexPoly(tid,px[j],int(j),cv2.LINE_8,4)
    ys,xs=np.nonzero(tid>=0); j=tid[ys,xs]; uv=T[I[k[j]]]*N-.5; a,v0,v1=uv[:,0],uv[:,1]-uv[:,0],uv[:,2]-uv[:,0]; v2=np.stack([xs,ys],1)-a; X=lambda p,q:p[:,0]*q[:,1]-q[:,0]*p[:,1]; d=X(v0,v1); d=np.where(np.abs(d)<1e-9,1e-9,d); s,g=np.clip(X(v2,v1)/d,0,1),np.clip(X(v0,v2)/d,0,1); return ys,xs,k[j],np.stack([1-s-g,s,g],1)
if __name__=='__main__':
  for n in NAMES:
    I,D,JP,tex,rm,P,N,legs=cyl.leg(n,SRC); J0,ibm=raw(f'{SRC}/r_{n}.glb'); D['IBM']=ibm; H=tex.shape[0]; tex=tex.astype('f4'); T=D['TEXCOORD_0'].copy(); full=rm.copy(); show=[]; used=np.zeros((H,H),np.uint8)
    for a in np.round((T[I]*H-.5)*16).astype(np.int32): cv2.fillConvexPoly(used,a,1,cv2.LINE_8,4)
    used=cv2.dilate(used,np.ones((5,5),np.uint8))
    for s in 'LR':
        o=legs[s]; im,tid,cm,zb=cyl.roll(I,D,tex.clip(0,255).astype(np.uint8),full,N,o); there=zb>=0; Xg,Yg=np.meshgrid(np.arange(WD),np.arange(HT)); mx=Xg if s=='L' else WD-1-Xg
        if n=='sofia':      # her whole leg behind lay in the dark of the skirt: the colour comes from the front of the same leg
            sk=there&(cm==0); lum=im.astype(float).sum(2); cut=sk&(mx>40)&(mx<285); cut=cv2.dilate(cut.astype(np.uint8),np.ones((3,3)))>0; hem=np.full(WD,-9.)
        else:
            q=np.array(CUT[n],float); q=q if s=='L' else np.column_stack([WD-1-q[:,0],q[:,1]]); m=np.zeros((HT,WD),np.uint8); cv2.fillPoly(m,[q.round().astype(np.int32)],1); cut=m>0; hem=np.interp(np.arange(WD) if s=='L' else WD-1-np.arange(WD),*HEM[n]) if n in HEM else np.full(WD,1e4)
        cl=Yg<hem[None]; res=im.astype('f4'); cls=np.where(cl,CLOTH,0)
        for part,c in((cl,CLOTH),(~cl,0)):
            if not (cut&part).any(): continue
            kn=there&part&(cm==c)&~cv2.dilate(cut.astype(np.uint8),np.ones((5,5))).astype(bool)
            if n=='sofia': kn&=(lum>330)
            src=soft(im,kn); dom=part&(cv2.dilate(cut.astype(np.uint8),np.ones((7,7))).astype(bool)|kn|~there); f=fill(src,kn,dom); res=np.where(((cut|~there)&part)[...,None],f,res)
        # it lies in the hollow of the knee: a little less light there, two soft creases across it, and the shadow of the hem
        y=Yg-HU/cyl.MM; b=np.exp(-((mx-163)/70.)**2); sh=1-.07*b*np.exp(-(y/95.)**2)-.05*b*np.exp(-((y-6-8*np.sin(Xg/40.))/6.)**2)-.035*b*np.exp(-((y+24+7*np.sin(Xg/33.+1))/5.)**2)
        if n in HEM: d=Yg-hem[None]; sh*=np.where(d>0,1-.34*np.clip(1-d/26.,0,1)**2,1-.16*np.clip(1+d/7.,0,1)-.10*np.exp(-((d+22)/2.6)**2))
        g=np.random.default_rng(5).normal(0,1,(HT,WD)); g=cv2.GaussianBlur(g,(0,0),1.6); sh*=1+.012*g/g.std(); res=np.where((cut|~there)[...,None],res*sh[...,None],res).clip(0,255)
        al=cv2.GaussianBlur(cut.astype('f4'),(0,0),3.0); al=np.clip(al*2-.55,0,1) if n!='sofia' else np.clip(cv2.GaussianBlur((cut|~there).astype('f4'),(0,0),2)*1.6,0,1)*(cut|~there); al=np.where(there,al,1)
        # and the light falls on it as on the back of a leg: the surface looks straight outwards there (it looked up or down, as on a folded knee)
        k=np.unique(tid[cut]); k=k[k>=0]; kk=o['keep']; c_=o['S'][I[kk]].mean(1); rc=o['r'][I[kk]].mean(1); cx,cy=np.clip(c_[:,0].astype(int),0,WD-1),np.clip(c_[:,1].astype(int),0,HT-1); in_=(c_[:,1]<HT)&(c_[:,1]>=0)&(c_[:,0]>=0)&(c_[:,0]<WD)&(np.ptp(o['S'][I[kk]][...,0],axis=1)<WD*.5); near=in_&((cut|(~there&(n=='sofia')))[cy,cx])&(rc>zb[cy,cx]-(.2 if n=='sofia' else .03)); uvc=T[I[kk]].mean(1)*H; clc=full[np.clip(uvc[:,1].astype(int),0,H-1),np.clip(uvc[:,0].astype(int),0,H-1)]; near&=(clc==0) if n=='sofia' else True; k=np.unique(np.r_[k,kk[near]]); vs=np.unique(I[k]); S=o['S']; a=map_coordinates(al.astype('f4'),[S[vs,1]-.5,S[vs,0]-.5],order=1,mode='nearest')[:,None]; fi=S[vs,0]*cyl.MM/cyl.R0-cyl.FI; want=np.column_stack([np.sin(fi),0*fi,-np.cos(fi)]); R_,_t=bones(JP,cyl.ST); M_=np.einsum('nk,nkij->nij',D['W'][vs],R_[D['JOINTS_0'][vs].astype(int)]); now=np.einsum('nij,nj->ni',M_,D['NORMAL'][vs]); now/=np.linalg.norm(now,axis=1,keepdims=True)+1e-9; w_=now*(1-a)+want*a; b_=np.linalg.solve(M_+np.eye(3)*1e-3,w_[...,None])[...,0]; bad=np.linalg.det(M_)<.05; b_[bad]=np.einsum('nji,nj->ni',M_[bad],w_[bad]); D['NORMAL'][vs]=(b_/(np.linalg.norm(b_,axis=1,keepdims=True)+1e-9)).astype(D['NORMAL'].dtype)
        # which pieces of the skin that is, and their points of the picture painted over
        S=o['S']; C=D['COLOR_0'][:,:3].astype(float)/255
        e1,e2=S[I[k,1]]-S[I[k,0]],S[I[k,2]]-S[I[k,0]]; u1,u2=(T[I[k,1]]-T[I[k,0]])*H,(T[I[k,2]]-T[I[k,0]])*H; dt=u1[:,0]*u2[:,1]-u1[:,1]*u2[:,0]; dt=np.where(np.abs(dt)<1e-6,1e-6,dt); du=(e1*u2[:,1:2]-e2*u1[:,1:2])/dt[:,None]; dv=(-e1*u2[:,:1]+e2*u1[:,:1])/dt[:,None]; long_=np.maximum(np.abs(du[:,1]),np.abs(dv[:,1]))   # mm down the leg for one point of the picture
        ys,xs,t,w=raster(T,I,k,H); q=(S[I[t]]*w[...,None]).sum(1).astype('f4'); sm=lambda A: np.stack([map_coordinates(ch.astype('f4'),[q[:,1]-.5,q[:,0]-.5],order=1,mode='nearest') for ch in (np.moveaxis(A,2,0) if A.ndim==3 else [A])],1)
        a=sm(al); c=sm(res)/np.sqrt((C[I[t]]*w[...,None]).sum(1)).clip(.2,1); pn=np.zeros((H,H),bool); pn[ys,xs]=True; tex[ys,xs]=tex[ys,xs]*(1-a)+c*a; cs=sm(cls)[:,0]>1; full[ys,xs]=np.where(a[:,0]>.5,np.where(cs,CLOTH,0),full[ys,xs])
        # and a rim round them, so that nothing bleeds in from outside
        for _ in range(3):
            g_=cv2.dilate(pn.astype(np.uint8),np.ones((3,3)))>0; rim=g_&~pn&(used==0) if False else g_&~pn; w_=cv2.blur(pn.astype('f4'),(3,3)); cc=cv2.blur(tex*pn[...,None],(3,3))/(w_[...,None]+1e-6); own=np.zeros((H,H),bool) if _ else None
            if _==0: every=np.zeros((H,H),np.uint8); [cv2.fillConvexPoly(every,x,1,cv2.LINE_8,4) for x in np.round((T[I]*H-.5)*16).astype(np.int32)]
            rim&=every==0; tex[rim]=cc[rim]; pn|=rim
        if n in HEM or n=='agostinho' or n=='matilde':      # pieces with next to no picture of their own get a new one, in an empty corner
            st=k[long_>5]; box=S[I[st]].reshape(-1,2); lo,hi=box.min(0)-3,box.max(0)+3; done=False
            for mm in (1.6,1.9,2.2,2.6,3.0,3.5,4.2):
                w_,h_=int(np.ceil((hi[0]-lo[0])/mm))+4,int(np.ceil((hi[1]-lo[1])/mm))+4
                for turn in (0,1):
                    a_,b_=(w_,h_) if not turn else (h_,w_); z=cv2.integral(used); z=z[b_:,a_:]-z[:-b_,a_:]-z[b_:,:-a_]+z[:-b_,:-a_]; yy,xx=np.nonzero(z==0)
                    if len(yy): done=True; break
                if done: break
            assert done,(n,s,'no room',lo,hi); x0,y0=int(xx[0]),int(yy[0]); used[y0:y0+b_,x0:x0+a_]=1; gy,gx=np.mgrid[0:b_,0:a_].astype('f4'); U,Vv=(gx,gy) if not turn else (gy,gx); mx_=((U-2+.5)*mm+lo[0]-.5).astype('f4'); my_=((Vv-2+.5)*mm+lo[1]-.5).astype('f4'); f=cv2.GaussianBlur(res.astype('f4'),(0,0),mm*.35); orig=im.astype('f4'); mix_=al[...,None]*f+(1-al[...,None])*orig
            tex[y0:y0+b_,x0:x0+a_]=cv2.remap(mix_,mx_,my_,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); full[y0:y0+b_,x0:x0+a_]=np.where(cv2.remap(cls.astype('f4'),mx_,my_,cv2.INTER_NEAREST,borderMode=cv2.BORDER_REPLICATE)>1,CLOTH,0)
            vs=np.unique(I[st]); nv=len(T); mp=np.full(nv,-1); mp[vs]=nv+np.arange(len(vs)); I[st]=mp[I[st]]; pu=(S[vs]-lo)/mm+2; uv=np.column_stack([x0+pu[:,0],y0+pu[:,1]]) if not turn else np.column_stack([x0+pu[:,1],y0+pu[:,0]]); T=np.vstack([T,(uv/H).astype(T.dtype)]); 
            for q_ in ('POSITION','NORMAL','JOINTS_0','WEIGHTS_0','COLOR_0','W'): D[q_]=np.vstack([D[q_],D[q_][vs]]) if D[q_].ndim>1 else np.r_[D[q_],D[q_][vs]]
            D['COLOR_0'][nv:,:3]=255; 
            for o2 in legs.values(): o2['S']=np.vstack([o2['S'],o2['S'][vs]]); o2['r']=np.r_[o2['r'],o2['r'][vs]]
            D['TEXCOORD_0']=T; print(n,s,'long pieces',len(st),'new picture',(a_,b_),'at',(x0,y0),'%.1f mm a point'%mm)
        show+=[im,res.astype(np.uint8)]
    D['TEXCOORD_0']=T; write(OUT,n,J0,I,D,tex.clip(0,255).round().astype(np.uint8)); Image.fromarray((np.repeat(full[...,None],3,2)*60).astype(np.uint8)).save(f'{OUT}/rm_{n}.webp',lossless=True,method=6)
    cv2.imwrite(f'/tmp/kn/k_{n}.jpg',cv2.cvtColor(np.hstack(show),cv2.COLOR_RGB2BGR),[1,92]); print(n,'done',len(I),len(T))
