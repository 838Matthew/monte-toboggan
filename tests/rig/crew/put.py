# put.py OLD.bin NORMALS.npy PICTURE.png NEW.bin : new surface directions and a new picture into a packed model, everything else untouched
import sys,struct,zlib,json,io; import numpy as np; from PIL import Image
b=open(sys.argv[1],'rb').read(); mg,zl,bl=struct.unpack('<4sII',b[:12]); body=zlib.decompress(b[12:12+zl],-15); hl=struct.unpack('<I',body[:4])[0]; H=json.loads(body[4:4+hl]); rest=body[4+hl:]; im=b[12+zl:]
def zz(a): a=a.astype(np.int32); return ((a<<1)^(a>>31)).astype(np.uint32)
def planes(d): d=d.astype(np.uint32); return b''.join((d[:,c]&255).astype('u1').tobytes()+((d[:,c]>>8)&255).astype('u1').tobytes() for c in range(d.shape[1]))
def delta(q): d=np.diff(q.astype(np.int32),axis=0,prepend=np.zeros((1,q.shape[1]),np.int32)); return zz(((d+32768)&65535)-32768)&65535
def octa(n):
    n=n/np.maximum(np.abs(n).sum(1,keepdims=True),1e-9); x,y,z=n.T; m=z<0; return np.stack([np.where(m,(1-np.abs(y))*np.where(x>=0,1,-1),x),np.where(m,(1-np.abs(x))*np.where(y>=0,1,-1),y)],1)
parts=[]; o=0
for i,l in H['s']: parts.append([i,rest[o:o+l]]); o+=l
assert o==len(rest)
if sys.argv[2]!='-':
    N=np.load(sys.argv[2]).astype('f8'); k=[i for i,a in enumerate(H['a']) if a and a.get('k')=='o']; assert len(k)==1 and H['a'][k[0]]['n']==len(N); new=planes(delta(np.round((octa(N)+1)*1023.5).astype(np.int32)))
    for p in parts:
        if p[0]==k[0]: assert len(new)==len(p[1]); p[1]=new
if sys.argv[3]!='-': f=io.BytesIO(); Image.open(sys.argv[3]).convert('RGB').save(f,'WEBP',quality=90,method=6); d=f.getvalue(); im=d+im[H['im'][0]:]; H['im'][0]=len(d)
head=json.dumps(H,separators=(',',':')).encode(); body=struct.pack('<I',len(head))+head+b''.join(p[1] for p in parts); c=zlib.compressobj(9,zlib.DEFLATED,-15,9); z=c.compress(body)+c.flush(); open(sys.argv[4],'wb').write(struct.pack('<4sII',b'MTM1',len(z),len(body))+z+im); print(len(b),'->',12+len(z)+len(im))
