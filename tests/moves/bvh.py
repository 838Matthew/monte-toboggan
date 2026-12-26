import numpy as np, re
class B: pass
def load(fn):
    L=open(fn).read().split('\n'); J=[];st=[];i=0
    while i<len(L):
        w=L[i].split(); i+=1
        if not w: continue
        if w[0] in('ROOT','JOINT'): j=B(); j.n=w[1]; j.p=st[-1] if st else -1; j.ch=[]; J.append(j); cur=len(J)-1
        elif w[0]=='End': j=B(); j.n=J[st[-1]].n+'_e'; j.p=st[-1]; j.ch=[]; J.append(j); cur=len(J)-1
        elif w[0]=='{': st.append(cur)
        elif w[0]=='}': st.pop()
        elif w[0]=='OFFSET': J[st[-1]].o=np.array([float(x) for x in w[1:4]])
        elif w[0]=='CHANNELS': J[st[-1]].ch=w[2:]
        elif w[0]=='MOTION': break
    nf=int(L[i].split()[1]); ft=float(L[i+1].split()[2]); D=np.array([[float(x) for x in l.split()] for l in L[i+2:i+2+nf] if l.strip()])
    def R(ax,a):
        c,s=np.cos(a),np.sin(a); m=np.zeros((len(a),3,3)); 
        if ax=='X': m[:,0,0]=1;m[:,1,1]=c;m[:,1,2]=-s;m[:,2,1]=s;m[:,2,2]=c
        if ax=='Y': m[:,1,1]=1;m[:,0,0]=c;m[:,0,2]=s;m[:,2,0]=-s;m[:,2,2]=c
        if ax=='Z': m[:,2,2]=1;m[:,0,0]=c;m[:,0,1]=-s;m[:,1,0]=s;m[:,1,1]=c
        return m
    k=0; F=len(D); W=[];P=[]
    for j in J:
        r=np.tile(np.eye(3),(F,1,1)); t=np.tile(j.o,(F,1))
        for c in j.ch:
            v=D[:,k]; k+=1
            if c.endswith('position'): t=t.copy(); t[:, 'XYZ'.index(c[0])]=v if j.p<0 else j.o['XYZ'.index(c[0])]+v
            else: r=r@R(c[0],np.radians(v))
        if j.p<0: W.append(r);P.append(t)
        else: W.append(W[j.p]@r); P.append(P[j.p]+np.einsum('fij,fj->fi',W[j.p],t))
    m=B(); m.J=J; m.n={j.n:i for i,j in enumerate(J)}; m.R=np.array(W).transpose(1,0,2,3); m.P=np.array(P).transpose(1,0,2); m.dt=ft; m.F=F; return m
if __name__=='__main__': # bvh.py NAME[:from:to] ... : stick figures of a few recordings, to choose from
    import sys,glob
    from PIL import Image,ImageDraw
    a=load('/tmp/mocap/b/90_17.bvh'); print([ (j.n,j.p) for j in a.J]); print(a.F,a.dt,a.P[0].min(0),a.P[0].max(0))
    H=150; W=118; N=14; fs=sys.argv[1:]; S=Image.new('RGB',(N*W+70,H*len(fs)),(20,24,32)); d=ImageDraw.Draw(S)
    for r,f in enumerate(fs):
        f,*rg=f.split(':'); m=load(f'/tmp/mocap/b/{f}.bvh'); a0,a1=(float(rg[0]),float(rg[1])) if rg else (0,m.F*m.dt); d.text((2,r*H+4),f'{f}\n{m.F*m.dt:.1f}s\n{a0:.1f}-{a1:.1f}',fill=(255,220,120))
        up=np.percentile(m.P[:,:,1].min(1),5); sc=(H*0.72)/(m.P[0,:,1].max()-m.P[0,:,1].min()+1e-6)
        vis=m.P[:,0]; mv=vis[-1]-vis[0]
        for c in range(N):
            i=min(m.F-1,int((a0+(a1-a0)*c/(N-1))/m.dt)); p=m.P[i]; ox=70+c*W+W/2; oy=r*H+H-14; rt=p[0]
            # side view: along x+z mix (a three-quarter view)
            q=[(ox+((v[0]-rt[0])*0.55+(v[2]-rt[2])*0.83)*sc, oy-(v[1]-up)*sc) for v in p]
            d.line((70+c*W,oy,70+c*W+W-4,oy),fill=(70,80,90))
            for k,j in enumerate(m.J):
                if j.p>=0 and not('Finger' in j.n or 'Thumb' in j.n or 'Index' in j.n): col=(255,120,90) if 'Left' in j.n else (110,190,255) if 'Right' in j.n else (240,240,240); d.line((*q[j.p],*q[k]),fill=col,width=3)
            h=q[m.n['Head_e']]; d.ellipse((h[0]-7,h[1]-7,h[0]+7,h[1]+7),outline=(240,240,240)); d.text((72+c*W,r*H+2),f'{a0+(a1-a0)*c/(N-1):.1f}',fill=(130,140,150))
    S.save('/tmp/mocap/s.png'); print(S.size)
