# sleeves.py IN_DIR OUT_DIR [names] : after palms.py, before unwrap.py. Amélia only.
# Her cardigan sleeves were photographed resting on her lap: their undersides are torn, with bits of skirt hanging on them, which shows as soon as she lifts her arms to cheer.
# Here each sleeve is made again from the middle of the upper arm to the wrist: the shape is read off the good upper side, section by section (its folds stay), the hidden side is rounded off,
# and it ends in a clean cuff that is turned in. The colours of the old sleeve are kept in sleeve_NAME.npz, and hems.py paints the new one with them.
import sys,struct,json,os,shutil,numpy as np
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.spatial import cKDTree
import io
from PIL import Image
CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}; unit=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
NT=36; STEP=.0085; FROM=.34; TO=1.035; CUT=.12       # corners round the arm, distance between rings, where it starts on the upper arm, where it ends on the forearm, how round the elbow is
def spine(a,b,h):
    d1,d2=unit(b-a),unit(h-b); p,q=b-d1*CUT,b+d2*CUT; t=np.linspace(0,1,200)[:,None]; L=[a+(b-a)*FROM+(p-a-(b-a)*FROM)*t,(1-t)**2*p+2*t*(1-t)*b+t*t*q,q+(b+(h-b)*TO-q)*t]
    return even(np.concatenate([L[0],L[1][1:],L[2][1:]]),STEP)
def even(X,step,n=None): s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(X,axis=0),axis=1))]; n=n or int(round(s[-1]/step))+1; g=np.linspace(0,s[-1],n); return np.stack([np.interp(g,s,X[:,i]) for i in range(3)],1)
def frames(C,e):
    T=unit(np.gradient(C,axis=0)); E=np.zeros_like(C); E[0]=unit(e-T[0]*(e@T[0]))
    for i in range(1,len(C)): E[i]=unit(E[i-1]-T[i]*(E[i-1]@T[i]))
    return T,E,np.cross(T,E)
def cut(X,nr,photo,C,T,near):      # points where the plane through C cuts the triangles, with their directions
    g=(X-C)@T; k=np.nonzero((g.min(1)<0)&(g.max(1)>0)&near)[0]; g=g[k]; x=X[k]; seg=[]; 
    for q in range(3): a,b=g[:,q],g[:,(q+1)%3]; w=np.where(a*b<0,a/(a-b+1e-15),np.nan)[:,None]; seg.append(x[:,q]+(x[:,(q+1)%3]-x[:,q])*w)
    S=np.stack(seg,1); bad=np.isnan(S[...,0]); o=np.argsort(bad,1,kind='stable'); S=np.take_along_axis(S,o[...,None],1)[:,:2]; ok=(~bad).sum(1)==2; k,S=k[ok],S[ok]
    if not len(k): return np.zeros((0,3)),np.zeros((0,3)),np.zeros(0,bool)
    m=np.maximum(1,np.ceil(np.linalg.norm(S[:,1]-S[:,0],axis=1)/.0015).astype(int)); i=np.repeat(np.arange(len(k)),m); t=((np.arange(len(i))-np.r_[0,np.cumsum(m)[:-1]][i]+.5)/m[i])[:,None]
    return S[i,0]*(1-t)+S[i,1]*t,nr[k[i]],photo[k[i]]
def circle(q,w):
    c=(q*w[:,None]).sum(0)/w.sum(); r=.055
    for _ in range(40):
        d=q-c; l=np.linalg.norm(d,axis=1)+1e-9; e=l-r; v=w/(1+(e/.005)**2)**2; Jm=np.column_stack([-d/l[:,None],-np.ones(len(q))]); H=(Jm*v[:,None]).T@Jm+np.diag([1e-3,1e-3,1e-3])*v.sum(); s=np.linalg.solve(H,-Jm.T@(v*e)); c=c+s[:2]; r=np.clip(r+s[2],.03,.085)
    return c,r
if __name__=='__main__':
    SRC,OUT=sys.argv[1:3]; NAMES=sys.argv[3:] or ['amelia']; os.makedirs(OUT,exist_ok=True)
    for n in NAMES:
        if n!='amelia': shutil.copy(f'{SRC}/r_{n}.glb',OUT); shutil.copy(f'{SRC}/kind_{n}.json',OUT); continue
        b=open(f'{SRC}/r_{n}.glb','rb').read(); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+L]); B=b[28+L:]
        def rd(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; return np.frombuffer(B,CT[a['componentType']],a['count']*NC[a['type']],v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']]).copy()
        pr=J['meshes'][0]['primitives'][0]; A=pr['attributes']; I=rd(pr['indices']).reshape(-1,3).astype(int); D={k:rd(A[k]) for k in A}; P=D['POSITION'].astype('f8'); T=D['TEXCOORD_0']%1; JO,WE=D['JOINTS_0'].astype(int),D['WEIGHTS_0'].astype('f8'); JP=np.linalg.inv(rd(J['skins'][0]['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1))[:,:3,3]; nb=len(JP); Wt=np.zeros((len(P),nb)); np.put_along_axis(Wt,JO,WE,1)
        v=J['bufferViews'][J['images'][0]['bufferView']]; o=v.get('byteOffset',0); tx=np.asarray(Image.open(io.BytesIO(B[o:o+v['byteLength']])).convert('RGB').resize((1024,1024),Image.BOX)); X=P[I]; cr=np.cross(X[:,1]-X[:,0],X[:,2]-X[:,0]); nr=unit(cr); uv=T[I]; photo=np.ptp(uv,axis=1).max(1)*1024>.02; q=(uv.mean(1)*1024).astype(int).clip(0,1023); col=tx[q[:,1],q[:,0]].astype('f4'); blue=(col[:,2]>col[:,0]*1.15)&(col.mean(1)<110)
        gone=np.zeros(len(I),bool); new=[]; base=len(P); extra=[]; more_f=[]; lays=[]; chg=np.zeros(len(P),bool)
        I0=I.copy()
        for a_,b_,h_ in ((5,6,7),(8,9,10)):
            limb=Wt[:,[a_,b_,h_]].sum(1)[I0].mean(1)>.5; ce=X.mean(1); C=spine(JP[a_],JP[b_],JP[h_])
            for turn in range(3):       # the line through the middle of the sleeve, found in three rounds
                Tn,E1,E2=frames(C,np.array([0,1.,.01])); t=cKDTree(C); near_i=t.query(ce)[1]; cc=np.zeros((len(C),2)); R=np.zeros(len(C)); cutp=[]
                for i in range(len(C)):
                    S,N,ph=cut(X,nr,photo&blue,C[i],Tn[i],limb&(np.abs(near_i-i)<7)); d=S-C[i]; q2=np.stack([d@E1[i],d@E2[i]],1); m2=np.stack([N@E1[i],N@E2[i]],1); far=np.linalg.norm(q2,axis=1)<.1; q2,m2,ph=q2[far],m2[far],ph[far]; cutp.append((q2,m2,ph))
                    up=unit((m2[ph]).sum(0)) if ph.sum()>10 else np.array([1.,0]); w=((unit(m2)@up)>-.15)*np.where(ph,1.,.4)*((unit(m2)*unit(q2)).sum(1)>.2); cc[i],R[i]=circle(q2,w+1e-6) if (w>0).sum()>20 else (np.zeros(2),np.nan)
                ok=~np.isnan(R); g=np.arange(len(R)); R=np.interp(g,g[ok],R[ok]); sm=lambda z,s:nd.gaussian_filter1d(nd.median_filter(z,7,mode='nearest'),s,mode='nearest'); R=sm(R,3); cc=np.stack([sm(cc[:,0],4),sm(cc[:,1],4)],1)
                if turn<2: C=even(C+E1*cc[:,:1]+E2*cc[:,1:],STEP,len(C))
            th=np.arange(NT)*2*np.pi/NT; dr=np.stack([np.cos(th),np.sin(th)],1); res=np.zeros((len(C),NT)); has=np.zeros((len(C),NT)); edge=np.zeros(NT)
            for i,(q2,m2,ph) in enumerate(cutp):
                l=np.linalg.norm(q2,axis=1); an=np.round(np.arctan2(q2[:,1],q2[:,0])/(2*np.pi/NT)).astype(int)%NT; out=(unit(m2)*unit(q2)).sum(1)>.35
                for j in range(NT):
                    z=(an==j)&out
                    if z.any():
                        r=l[z].max()
                        if i==0: edge[j]=r
                        if abs(r-R[i])<.011: res[i,j]=r-R[i]; has[i,j]=1
            bl=lambda z,s:nd.gaussian_filter(z,(s,s),mode=('nearest','wrap')); solid=(bl(has,1.)>.8)*1.; fade=bl(solid,1.3); fold=bl(res*has,.55)/(bl(has,.55)+1e-3); rr=R[:,None]+fold*np.clip(fade*1.4-.3,0,1)
            # the end tapers; the hidden side is a little flatter than a circle; at the top the sleeve starts in the shape of the old one
            e=len(R)-9; k=np.arange(len(R)); slope=min(0,np.polyfit(k[e-9:e],R[e-9:e],1)[0]); Rn=np.where(k>e,R[e]+slope*(k-e),R); rr=rr-R[:,None]+Rn[:,None]; up=np.array([((has[i][:,None]*dr).sum(0)) for i in k]); up=unit(nd.gaussian_filter1d(up,4,axis=0,mode='nearest')); hid=np.clip(-(up@dr.T),0,1); rr=rr*(1-(.16+.1*np.clip((k-25)/20,0,1)+.26*np.clip((k-44)/13,0,1)**1.5)[:,None]*hid**1.4)
            z=np.nonzero(edge>0)[0]; ed=np.interp(np.arange(NT),z,edge[z],period=NT); ed=np.minimum(nd.median_filter(ed,5,mode='wrap'),rr[0]*1.03); ed=nd.gaussian_filter1d(ed,1.2,mode='wrap'); w=np.clip(1-k/9,0,1); w=(w*w*(3-2*w))[:,None]; rr=rr*(1-w)+ed*w
            cuff=np.clip((k-(len(R)-6))/1.5,0,1)[:,None]; rr=rr+.0022*cuff
            ring=lambda i,r,sh=0.: C[i]+Tn[i]*sh+(dr*np.asarray(r)[:,None])@np.stack([E1[i],E2[i]])
            # the old sleeve goes; what is cut by the first ring keeps a straight edge there, the skin of the wrist goes inside the cuff
            tc=cKDTree(C); near_i=tc.query(ce)[1]; s0=(X-C[0])@Tn[0]; s1=(X-C[-1])@Tn[-1]; dist=tc.query(ce)[0]; mine=limb&(dist<.14); beyond=(s0>0)&(near_i[:,None]<len(C)//2)|(near_i[:,None]>=len(C)//2); skin=~blue&(near_i>len(C)-8)
            dead=mine&beyond.all(1)&((s1.min(1)<-.012)|(~skin&(s1.min(1)<.02))|(blue&(s1.min(1)<.07))); gone|=dead; part=np.nonzero(mine&~dead&beyond.any(1)&(near_i<12))[0]
            for f in part:
                for q_ in range(3):
                    if s0[f,q_]>0: extra.append((I0[f,q_],P[I0[f,q_]]-Tn[0]*(s0[f,q_]-.002))); I[f,q_]=base+len(extra)-1
            hv=np.nonzero(Wt[:,[b_,h_]].sum(1)>.5)[0]; hv=hv[tc.query(P[hv])[0]<.12]; d=P[hv]-C[-1]; al=d@Tn[-1]; q2=np.stack([d@E1[-1],d@E2[-1]],1); l=np.linalg.norm(q2,axis=1); lim=np.interp(np.arctan2(q2[:,1],q2[:,0]),th,rr[-1],period=2*np.pi)-.0045; w=np.clip(1-(al-.006)/.028,0,1); w=w*w*(3-2*w)*(al>-.03); f=np.where(l>lim,lim/np.maximum(l,1e-6),1); f=1-(1-f)*w; P[hv]=P[hv]-(q2*(1-f)[:,None])@np.stack([E1[-1],E2[-1]])
            # above the first ring, what sticks out on the hidden side is drawn in to the shape of the sleeve
            hv=np.nonzero(Wt[:,[a_,b_,h_]].sum(1)>.35)[0]; d=P[hv]-C[0]; al=d@Tn[0]; q2=np.stack([d@E1[0],d@E2[0]],1); l=np.linalg.norm(q2,axis=1); z=(al<.003)&(al>-.16)&(l<.17); hv,al,q2,l=hv[z],al[z],q2[z],l[z]; lim=np.interp(np.arctan2(q2[:,1],q2[:,0]),th,rr[0],period=2*np.pi)*.97-.002; w=np.clip((Wt[hv][:,[a_,b_,h_]].sum(1)-.35)/.3,0,1)*np.clip((.35-(q2/np.maximum(l,1e-6)[:,None])@up[0])/.3,0,1); f=1-(1-np.where(l>lim,lim/np.maximum(l,1e-6),1))*w; P[hv]=P[hv]-(q2*(1-f)[:,None])@np.stack([E1[0],E2[0]]); drawn=int((f<.98).sum())
            # what is left beside the new sleeve belongs to the body and no longer follows the arm
            keep=np.unique(I0[~gone&~np.isin(np.arange(len(I0)),part)&(ce[:,0]*JP[a_][0]>0)]); d=P[keep]-C[0]; al=d@Tn[0]; lt=np.linalg.norm(d-al[:,None]*Tn[0],axis=1); z=(al>-.16)&(tc.query(P[keep])[0]<.22)&(tc.query(P[keep])[1]<len(C)-14); keep,al,lt=keep[z],al[z],lt[z]; arm=[a_,b_,h_]; body=np.array([q_ for q_ in range(nb) if q_ not in (5,6,7,8,9,10)]); aw=Wt[keep][:,arm].sum(1); f=np.maximum(np.clip((al+.005)/.03,0,1)*np.clip((aw-.35)/.25,0,1),np.clip((al+.13)/.05,0,1)*np.clip((lt/R[0]-1.08)/.25,0,1)); bw=Wt[keep][:,body]; none=bw.sum(1)<.02
            if none.any(): far=np.nonzero(Wt[:,body].sum(1)>.9)[0]; bw[none]=Wt[far[cKDTree(P[far]).query(P[keep[none]])[1]]][:,body]
            bw=bw/bw.sum(1,keepdims=True); G=Wt[keep]; G[:,arm]*=(1-f)[:,None]; G[:,body]+=bw*(aw*f)[:,None]; Wt[keep]=G; moved=int(((aw>.1)&(f>.1)).sum()); chg[keep]=True
            # and the web of cloth between body and sleeve follows both evenly, without corners that stick out
            ff=np.nonzero(~gone&~np.isin(np.arange(len(I0)),part)&(ce[:,0]*JP[a_][0]>0)&(np.abs((ce-C[0])@Tn[0])<.16)&(np.linalg.norm(ce-C[0]-((ce-C[0])@Tn[0])[:,None]*Tn[0],axis=1)<.17))[0]; vv,iv=np.unique(I0[ff],return_inverse=True); _,wi=np.unique(np.round(P[vv],4),axis=0,return_inverse=True); wi=wi.reshape(-1); T3=wi[iv.reshape(-1,3)]; nw=wi.max()+1; cnt=np.bincount(wi,minlength=nw).clip(1)[:,None]; avg=lambda z:np.stack([np.bincount(wi,z[:,q_],nw) for q_ in range(z.shape[1])],1)/cnt; Xw,Gw=avg(P[vv]),avg(Wt[vv]); ph_=np.zeros(nw,bool); ph_[T3[photo[ff]]]=True; e=np.concatenate([T3[:,[0,1]],T3[:,[1,2]],T3[:,[2,0]]]); i_,j_=np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]]; M_=coo_matrix((np.ones(len(i_)),(i_,j_)),shape=(nw,nw)).tocsr(); M_.data[:]=1; dg=np.asarray(M_.sum(1)).clip(1); d=Xw-C[0]; al=d@Tn[0]; rad=d-al[:,None]*Tn[0]; l=np.linalg.norm(rad,axis=1); hs=np.clip(.45-(np.stack([rad@E1[0],rad@E2[0]],1)/l[:,None])@up[0],0,.3)/.3; m=(np.clip((.13-np.abs(al))/.04,0,1)*np.clip((.16-l)/.03,0,1)*hs)[:,None]
            for _ in range(40): Gw=Gw+.6*m*(M_@Gw/dg-Gw)
            for _ in range(14): Xw=Xw+.55*m*~ph_[:,None]*(M_@Xw/dg-Xw); Xw=Xw-.5*m*~ph_[:,None]*(M_@Xw/dg-Xw)
            z=m[wi,0]>.01; Wt[vv[z]]=Gw[wi[z]]; P[vv[z]]=Xw[wi[z]]; chg[vv[z]]=True
            # the skin of the wrist goes on down into the cuff
            hf=np.nonzero(limb&~gone&(near_i>len(C)-10)&(s1.min(1)<.05)&(tc.query(ce)[0]<.13))[0]; _,wd=np.unique(np.round(P[I[hf]].reshape(-1,3),4),axis=0,return_inverse=True); wd=wd.reshape(-1,3); e=np.concatenate([wd[:,[0,1]],wd[:,[1,2]],wd[:,[2,0]]]); ei_=np.concatenate([I[hf][:,[0,1]],I[hf][:,[1,2]],I[hf][:,[2,0]]]); K_=wd.max()+1; op=~np.isin(e[:,0]*K_+e[:,1],e[:,1]*K_+e[:,0])&(e[:,0]!=e[:,1]); h1=(P[ei_]-C[-1])@Tn[-1]; op&=(h1.max(1)<.04)
            for i_,j_ in ei_[op]:
                qq=[]
                for v_ in (i_,j_): d_=P[v_]-C[-1]; a1=d_@Tn[-1]; rad=d_-Tn[-1]*a1; extra.append((v_,C[-1]+rad*.9-Tn[-1]*.022)); qq.append(base+len(extra)-1)
                more_f.append([j_,i_,qq[0]]); more_f.append([j_,qq[0],qq[1]])
            print('   drawn in',drawn,'corners at the shoulder,',moved,'given back to the body; wrist edges',int(op.sum()))
            # rings: tucked in at the top, down the arm, round the edge of the cuff and back up inside it
            V=[np.repeat(ring(0,rr[0]-.01,-.02).mean(0)[None],NT,0),ring(0,rr[0]-.006,-.012)]+[ring(i,rr[i]-(.0015 if i==0 else 0)) for i in k]+[ring(-1,rr[-1]-.0012,.0022),ring(-1,rr[-1]-.0038,.0026),ring(-1,rr[-1]-.006,.0008),ring(-1,rr[-1]-.0068,-.014),ring(-1,rr[-1]-.012,-.03)]; V.append(np.repeat(V[-1].mean(0)[None],NT,0)); m_=len(V); V=np.concatenate(V)      # closed inside, so that nobody looks into the arm
            f0=(np.arange(m_-1)[:,None]*NT+np.arange(NT)).reshape(-1); f1_=(np.arange(m_-1)[:,None]*NT+(np.arange(NT)+1)%NT).reshape(-1); F=np.concatenate([np.stack([f0,f1_,f1_+NT],1),np.stack([f0,f1_+NT,f0+NT],1)]); x=V[F]; c_=np.cross(x[:,1]-x[:,0],x[:,2]-x[:,0]); Nn=np.zeros_like(V); [np.add.at(Nn,F[:,q_],c_) for q_ in range(3)]
            mid_=np.repeat(np.concatenate([C[:1],C[:1],C,C[[-1]*6]]),NT,0)
            if ((unit(Nn)*unit(V-mid_)).sum(1)[2*NT:NT*len(C)]>0).mean()<.5: F=F[:,[0,2,1]]; Nn=-Nn
            # weights: those of the old sleeve, evened out along the arm and round it
            ov=np.nonzero(Wt[:,[a_,b_,h_]].sum(1)>.6)[0]; ov=ov[(tc.query(P[ov])[0]<.12)]; dd,ii=cKDTree(P[ov]).query(V,k=12); w=1/(dd+.004)**2; G=(Wt[ov][ii]*w[...,None]).sum(1)/w.sum(1)[:,None]; G=G.reshape(m_,NT,nb); mean=G.mean(1,keepdims=True); mean=mean*np.isin(np.arange(nb),(a_,b_,h_)); mean/=mean.sum(2,keepdims=True); mean=nd.gaussian_filter1d(mean,1.5,axis=0,mode='nearest'); f=np.clip((np.arange(m_)-2)/10,0,1)[:,None,None]; G=nd.gaussian_filter(G,(.8,1.2,0),mode=('nearest','wrap','nearest')); G=G*(1-f)+mean*f
            if G[...,h_].max()>.4: ex=np.maximum(0,G[...,h_]-.4); G[...,h_]-=ex; G[...,b_]+=ex
            G=G.reshape(-1,nb); G/=G.sum(1,keepdims=True)
            # colours of the old sleeve where it was good
            pf=np.nonzero(limb&photo&blue&(dist<.12))[0]; pf=pf[((nr[pf]*unit(ce[pf]-C[near_i[pf]])).sum(1)>.4)&(np.abs(np.linalg.norm(ce[pf]-C[near_i[pf]],axis=1)-R[near_i[pf]])<.014)]; cm=np.median(col[pf],0); pf=pf[np.abs(col[pf]-cm).max(1)<22]; dd,ii=cKDTree(ce[pf]).query(V,k=24,distance_upper_bound=.014); hv_=dd<9; cc_=(np.append(col[pf],[[0,0,0]],0)[ii]*hv_[...,None]).sum(1)/np.maximum(1,hv_.sum(1))[:,None]; good=hv_.sum(1)>=6
            along=np.r_[np.full(2*NT,1.),np.repeat(np.linalg.norm(C[-1]-C,axis=1)*0+(len(C)-1-k)*STEP,NT),np.zeros(6*NT)]; sp=np.nonzero(photo&blue&limb)[0]; sp=I0[sp[np.linalg.norm(col[sp]-cm,axis=1).argmin()]][0]
            # where each corner lies on the cloth when the sleeve is cut open along its hidden side and laid flat (unwrap.py): round it, from the middle of the visible side, and down it
            vm=V.reshape(m_,NT,3).mean(1); rad=np.linalg.norm(V.reshape(m_,NT,3)-vm[:,None],axis=2).mean(1); ds=np.linalg.norm(np.diff(V.reshape(m_,NT,3),axis=0),axis=2).mean(1); j0=int(round(np.arctan2(*up[len(up)//2][::-1])/(2*np.pi/NT)))%NT; lay=np.stack([np.tile((np.arange(NT)-j0+NT//2)%NT-NT//2,m_),np.repeat(rad*2*np.pi/NT,NT),np.repeat(np.r_[0,np.cumsum(ds)],NT)],1)
            lays.append(np.column_stack([lay,np.full(len(V),len(lays))]))
            new.append((V,unit(Nn),F,G,sp,cc_,good,along,C[-1],Tn[-1])); print(n,'rings',len(C),'radius',(Rn[[0,20,30,-9,-1]]*1000).round(),'read off the old sleeve',round(has.mean(),2),'old faces gone',int(dead.sum()),'cut',len(part),'colour',cm.round())
        # put together: old corners, corners moved to the straight edge, the two sleeves
        ei=np.array([i for i,_ in extra],int); src=np.r_[np.arange(base),ei]; Q=np.concatenate([P]+[np.array([p for _,p in extra])]+[v[0] for v in new]); off=base+len(ei); F=[I[~gone],np.array(more_f)]; o=np.argsort(-Wt[chg],1)[:,:4]; w=np.take_along_axis(Wt[chg],o,1); JN,WN=JO.copy(),WE.copy(); JN[chg]=o; WN[chg]=w/w.sum(1,keepdims=True); D['JOINTS_0'],D['WEIGHTS_0']=JN.astype(D['JOINTS_0'].dtype),WN.astype(D['WEIGHTS_0'].dtype); att={k_:[v_[src]] for k_,v_ in D.items()}
        for V,Nn,f,G,sp,*_ in new:
            F.append(f+off); off+=len(V); o=np.argsort(-G,1)[:,:4]; w=np.take_along_axis(G,o,1); w/=w.sum(1,keepdims=True); att['NORMAL'].append(Nn); att['JOINTS_0'].append(o); att['WEIGHTS_0'].append(w); att['TEXCOORD_0'].append(np.tile(T[sp],(len(V),1))); att['COLOR_0'].append(np.tile(D['COLOR_0'][sp],(len(V),1)))
        att={k_:np.concatenate(v_).astype(D[k_].dtype) for k_,v_ in att.items() if k_!='POSITION'}; att['POSITION']=Q.astype('<f4'); F=np.concatenate(F); use=np.unique(F); re_=np.full(len(Q),-1); re_[use]=np.arange(len(use)); F=re_[F].astype('<u4')
        buf=bytearray(); views=[]; acc=[]; swap={A[k_]:v_[use] for k_,v_ in att.items()}; swap[pr['indices']]=F.reshape(-1,1)
        def put(d):
            while len(buf)%4: buf.append(0)
            views.append({'buffer':0,'byteOffset':len(buf),'byteLength':len(d)}); buf.extend(d); return len(views)-1
        for i,a in enumerate(J['accessors']):
            a=dict(a); v=swap.get(i); v=rd(i) if v is None else v; a['bufferView']=put(np.ascontiguousarray(v).tobytes()); a.pop('byteOffset',None); a['count']=len(v)
            if i==A['POSITION']: a['min'],a['max']=v.min(0).tolist(),v.max(0).tolist()
            acc.append(a)
        for im in J['images']: v=J['bufferViews'][im['bufferView']]; o=v.get('byteOffset',0); im['bufferView']=put(B[o:o+v['byteLength']])
        while len(buf)%4: buf.append(0)
        J['accessors'],J['bufferViews'],J['buffers']=acc,views,[{'byteLength':len(buf)}]; js=json.dumps(J,separators=(',',':')).encode(); js+=b' '*(-len(js)%4)
        open(f'{OUT}/r_{n}.glb','wb').write(struct.pack('<4sII',b'glTF',2,28+len(js)+len(buf))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(buf),b'BIN\0')+bytes(buf)); shutil.copy(f'{SRC}/kind_{n}.json',OUT)
        a,b=lays; m=.5*(a[:,1:3]+b[:,1:3]); a[:,1:3]=m; b[:,1:3]=m; key=lambda l:{(int(round(q_[0])),i//NT):i for i,q_ in enumerate(l)}; ka=key(a); mi=np.array([ka[(int(-q_[0]) if q_[0]>-NT//2 else -NT//2,i//NT)] for i,q_ in enumerate(b)])      # the two are cut from the same pattern and have the same colours
        c1,g1,c2,g2=new[0][5],new[0][6],new[1][5],new[1][6]; w1,w2=g1[mi]*1.,g2*1.; cm=(c1[mi]*w1[:,None]+c2*w2[:,None])/np.maximum(1,w1+w2)[:,None]; c2[:]=cm; c1[mi]=cm; g2[:]=(w1+w2)>0; g1[mi]=g2
        np.savez_compressed(f'{OUT}/sleeve_{n}.npz',pos=np.concatenate([v[0] for v in new]).astype('f4'),col=np.concatenate([v[5] for v in new]),good=np.concatenate([v[6] for v in new]),lay=np.concatenate(lays),along=np.concatenate([v[7] for v in new]),end=np.array([v[8] for v in new]),dir=np.array([v[9] for v in new])); print(n,'triangles',len(I),'now',len(F))
