# bake.py OLD.bin PICTURE.png|- NEW.bin LINING.js : after field.py. Puts the laid-down edges (p3.npy, n3.npy) into the packed model and writes the lining as a small script
import sys,struct,zlib,json,io,base64; import numpy as np
b=open(sys.argv[1],'rb').read(); mg,zl,bl=struct.unpack('<4sII',b[:12]); body=zlib.decompress(b[12:12+zl],-15); hl=struct.unpack('<I',body[:4])[0]; H=json.loads(body[4:4+hl]); rest=body[4+hl:]; im=b[12+zl:]
def zz(a): a=a.astype(np.int32); return ((a<<1)^(a>>31)).astype(np.uint32)
def planes(d): d=d.astype(np.uint32); return b''.join((d[:,c]&255).astype('u1').tobytes()+((d[:,c]>>8)&255).astype('u1').tobytes() for c in range(d.shape[1]))
def delta(q): d=np.diff(q.astype(np.int32),axis=0,prepend=np.zeros((1,q.shape[1]),np.int32)); return zz(((d+32768)&65535)-32768)&65535
def octa(n):
    n=n/np.maximum(np.abs(n).sum(1,keepdims=True),1e-9); x,y,z=n.T; m=z<0; return np.stack([np.where(m,(1-np.abs(y))*np.where(x>=0,1,-1),x),np.where(m,(1-np.abs(x))*np.where(y>=0,1,-1),y)],1)
P=np.load('/tmp/crew/p3.npy').astype('f8'); N=np.load('/tmp/crew/n3.npy').astype('f8'); parts=[]; o=0
for i,l in H['s']: parts.append([i,rest[o:o+l]]); o+=l
ip=[i for i,a in enumerate(H['a']) if a and a.get('k')=='q' and a['c']==3 and a['n']==len(P)]; io_=[i for i,a in enumerate(H['a']) if a and a.get('k')=='o']; assert len(ip)==1 and len(io_)==1; a=H['a'][ip[0]]
q=np.round((P-np.array(a['lo']))/np.array(a['sc'])); assert q.min()>=-1 and q.max()<=65536; q=np.clip(q,0,65535).astype(np.int32)
old=next(p for p in parts if p[0]==ip[0]); chk=planes(delta(q)); assert len(chk)==len(old[1]); print('same bytes',np.mean(np.frombuffer(chk,'u1')==np.frombuffer(old[1],'u1')).round(3)); old[1]=chk
n=next(p for p in parts if p[0]==io_[0]); new=planes(delta(np.round((octa(N)+1)*1023.5).astype(np.int32))); assert len(new)==len(n[1]); n[1]=new
head=json.dumps(H,separators=(',',':')).encode(); body=struct.pack('<I',len(head))+head+b''.join(p[1] for p in parts); c=zlib.compressobj(9,zlib.DEFLATED,-15,9); z=c.compress(body)+c.flush(); open(sys.argv[3],'wb').write(struct.pack('<4sII',b'MTM1',len(z),len(body))+z+im); print(len(b),'->',12+len(z)+len(im))
L=np.load('/tmp/crew/lining.npz'); V,F=L['V'],L['F']; out=[]; pts=[]; nrs=[]; o=0
for M,R in ((18,22),(18,22),(32,21)):
    v=V[o:o+M*R].reshape(R,M,3); f=F[o:o+M*R:M]; nr=L['N'][o:o+M*R].reshape(R,M,3); o+=M*R; q=v[R//2]; p=v[R//2-1]; s=0
    for i in range(M): k=(i+1)%M; nn=np.cross(q[i]-p[i],q[k]-p[i]); s+=nn@(q[i]-q.mean(0))
    if s<0: v=v[:,::-1]; nr=nr[:,::-1]
    rows=[]
    for w in f: j=np.argsort(-w)[:3]; ww=np.round(w[j]/w[j].sum()*100).astype(int); ww[0]+=100-ww.sum(); rows.append([int(x) for x in j]+[int(x) for x in ww])
    out.append([M,rows]); pts.append(v.reshape(-1,3)); nrs.append(nr.reshape(-1,3))
assert o==len(V); q=np.round(np.vstack(pts)*50000).astype('<i2'); js="/* the lining of the men's shirts, made by tests/rig/crew/field.py and bake.py: rings of points round each arm and round the body, and the bones each ring hangs on */\nwindow.LINING = "+json.dumps({'r':out,'p':base64.b64encode(q.tobytes()).decode(),'n':base64.b64encode(np.round(np.vstack(nrs)*127).astype('i1').tobytes()).decode(),'x':[int(v) for v in np.diff(np.sort(L['D']),prepend=0)]},separators=(',',':'))+";\n"; open(sys.argv[4],'w').write(js); print('lining',len(q),len(js))
