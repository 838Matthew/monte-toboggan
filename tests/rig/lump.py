# lump.py IN OUT TAIL : the turned up hem at the back of Tomas' knees was painted half like skin and half black. Its bad triangles get corners of their own
# that point at an even spot of cloth in the picture. TAIL = how many triangles at the end are his standing clothes.
import sys; sys.path.insert(0,"/tmp/kn"); from kn2 import *; from rebin import rebin
src,dst,tail=sys.argv[1],sys.argv[2],int(sys.argv[3])
I,D,JP,tex=unbin(src); H=tex.shape[0]; P=D['POSITION'].astype(float); uv=D['TEXCOORD_0'].astype(float); ct=P[I].mean(1); n=len(I); N=D['NORMAL'].astype(float)
px=lambda u:cv2.blur(tex,(3,3))[np.clip((u[...,1]*H).astype(int),0,H-1),np.clip((u[...,0]*H).astype(int),0,H-1)].astype(float)
sm=np.concatenate([uv[I],uv[I].mean(1,keepdims=True)],1); c=px(sm); r=(c[...,0]-c[...,2])/np.maximum(c.max(2),8); lum=c.mean(2)*D['COLOR_0'][I][...,:3].astype(float).mean((1,2))[:,None]/255
ax=np.abs(ct[:,0]); lump=(np.arange(n)<n-tail)&(ax>.10)&(ax<.187)&(ct[:,1]<-.325)&(ct[:,1]>-.42)&(ct[:,2]<.21)&(ct[:,2]>.0)
if len(sys.argv)>4: lump&=ax<float(sys.argv[4])
bad=lump&((r.max(1)>.10)|(lum.min(1)<62)); good=lump&~bad; print('lump',lump.sum(),'bad',bad.sum())
tg=np.median(c[good].mean(1),0); fl=(c.max(1)-c.min(1)).max(1); k=np.nonzero((r.max(1)<.05)&(fl<5)&(np.linalg.norm(c.mean(1)-tg,axis=1)<30))[0]; k=k[np.argmin(np.linalg.norm(c[k].mean(1)-tg,axis=1))]; sp=uv[I[k]].mean(0); print('cloth',tg.round(),'spot',px(sp[None])[0])
vb=np.unique(I[bad]); base=len(uv); rm=np.arange(base); rm[vb]=base+np.arange(len(vb))
for q in list(D): D[q]=np.concatenate([D[q],D[q][vb]])
D['TEXCOORD_0'][base:]=sp; D['COLOR_0'][base:,:3]=np.median(D['COLOR_0'][np.unique(I[good]),:3],0); I=I.copy(); I[bad]=rm[I[bad]]; us=np.unique(I); new=np.zeros(len(D['POSITION']),int); new[us]=np.arange(len(us)); print('corners',base,'to',len(D['POSITION']),'in use',len(us)); D={q:D[q][us] for q in D}; I=new[I].astype(np.int64); assert len(D['POSITION'])<65536
rebin(src,dst,I,D)
