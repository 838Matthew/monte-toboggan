# holes.py : the arms and hands had small holes (up to 6 cm) along their outer edge, through which the shirt behind showed as a patch on the skin. Each one is closed with a few faces of the colour round it
import json,struct,sys
from fixw import load,np,cv2,arms
from collections import Counter,defaultdict
D='/tmp/ppl_new/'
for n in sys.argv[1:]:
    j,_,P,N,U,I,si,sw=load(n); im=cv2.imread(D+n+'.webp'); H,W=im.shape[:2]; aw=arms(j,si,sw); lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32); swn=sw/sw.sum(1,keepdims=True)
    q=np.round(P*4000).astype(int); u,g=np.unique(q,axis=0,return_inverse=True); g=g.ravel(); rep=np.full(len(u),-1); 
    for v in range(len(P)-1,-1,-1): rep[g[v]]=v
    cr=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); I=np.where(((cr*N[I].sum(1)).sum(1)<0)[:,None],I[:,[0,2,1]],I); G=g[I]; e=Counter(); own={}
    for t,(a,b,c) in enumerate(G):
        if a==b or b==c or a==c: continue
        for x,y in ((a,b),(b,c),(c,a)): e[(min(x,y),max(x,y))]+=1; own[(min(x,y),max(x,y))]=(x,y,t)
    bd=[own[k] for k,v in e.items() if v==1]; nb=defaultdict(set)
    for a,b,_t in bd: nb[a].add(b); nb[b].add(a)
    lo=cv2.blur(lab,(5,5)); sd=np.sqrt(np.maximum(cv2.blur(lab[...,0]**2,(5,5))-lo[...,0]**2,0)); edge=np.zeros((H,W),bool); edge[:4]=edge[-4:]=True; edge[:,:4]=edge[:,-4:]=True
    pos=[];uvs=[];nr=[];ss_=[];ww=[];tri=[]; base=len(P); seen=set(); k=0
    for s in list(nb):
        if s in seen: continue
        st=[s]; comp=[]
        while st:
            x=st.pop()
            if x in seen: continue
            seen.add(x); comp.append(x); st+=list(nb[x]-seen)
        r=rep[comp]
        if aw[r].mean()<.6 or len(comp)<3 or len(comp)>24: continue
        cs=set(comp); ed=[(a,b,t) for a,b,t in bd if a in cs]; tx=[]
        for a,b,t in ed: # the colour of the faces round the hole
            c=U[I[t]].mean(0); tx.append(lab[min(H-1,int(c[1]*H)),min(W-1,int(c[0]*W))])
        ref=np.median(np.array(tx),0); cost=np.abs(lo-ref).sum(-1)+1.5*sd; cost[edge]=1e9; y,x=np.unravel_index(cost.argmin(),cost.shape); f=np.array([(x+.5)/W,(y+.5)/H]); ci=base+len(pos); cen=P[r].mean(0); near=r[np.linalg.norm(P[r]-cen,axis=1).argmin()]; m=N[r].sum(0); m=m/max(np.linalg.norm(m),1e-6)
        pos.append(cen); uvs.append(f); nr.append(m); ss_.append(si[near]); ww.append(swn[near]); at={}
        for c in comp: v=rep[c]; at[c]=base+len(pos); pos.append(P[v]); uvs.append(f); nr.append(N[v]); ss_.append(si[v]); ww.append(swn[v])
        for a,b,t in ed: tri.append((at[b],at[a],ci))
        k+=1
    raw=open(D+n+'.bin','rb').read(); L=struct.unpack('<I',raw[:4])[0]; hd=json.loads(raw[4:4+L]); c=hd['n']; assert c==base; o=4+L; oP=raw[o:o+c*6]; o+=c*6+(2 if c%2 else 0); oU=raw[o:o+c*4]; o+=c*4; oN=raw[o:o+c*4]; o+=c*4; oS=raw[o:o+c*4]; o+=c*4; oW=raw[o:o+c*4]; o+=c*4; oI=raw[o:]; assert len(oI)==len(I)*6
    if k:
        w=np.round(np.array(ww)*255); w[np.arange(len(w)),w.argmax(1)]+=255-w.sum(1); oP+=np.round(np.array(pos)*8000).astype('<i2').tobytes(); oU+=np.round(np.array(uvs)*65535).astype('<u2').tobytes(); oN+=np.concatenate([np.round(np.array(nr)*127),np.zeros((len(nr),1))],1).astype(np.int8).tobytes(); oS+=np.array(ss_).astype(np.uint8).tobytes(); oW+=w.astype(np.uint8).tobytes(); oI+=np.array(tri).astype('<u2').tobytes()
    c2=c+len(pos); hd['n']=c2; hd['i']=len(oI)//2; h=json.dumps(hd,separators=(',',':')).encode(); h+=b' '*((4-len(h)%4)%4); open(D+n+'.bin','wb').write(struct.pack('<I',len(h))+h+oP+(b'\0\0' if c2%2 else b'')+oU+oN+oS+oW+oI); print(n,'holes closed',k,'points',c,'->',c2,'faces +',len(tri))
