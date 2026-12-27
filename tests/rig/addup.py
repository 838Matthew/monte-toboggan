# addup.py UP_DIR MODELS_DIR [names] : last step of all. Puts the second shoulder shape (corr.py) into the packed models as two more columns, _UP and _UN; everything else in the file stays as it is.
import sys,struct,json,zlib,numpy as np
up,md,*names=sys.argv[1:]
def zz(a): a=a.astype(np.int32); return ((a<<1)^(a>>31)).astype(np.uint32)
def planes(d): return b''.join((d[:,c]&255).astype('u1').tobytes()+((d[:,c]>>8)&255).astype('u1').tobytes() for c in range(d.shape[1]))
def delta(q): d=np.diff(q.astype(np.int32),axis=0,prepend=np.zeros((1,q.shape[1]),np.int32)); return zz(((d+32768)&65535)-32768)&65535
for n in names:
    f=f'{md}/r_{n}.bin'; b=open(f,'rb').read(); m,lz,lb=struct.unpack('<4sII',b[:12]); body=zlib.decompress(b[12:12+lz],-15); hl=struct.unpack('<I',body[:4])[0]; H=json.loads(body[4:4+hl]); st=[]; o=4+hl
    for i,l in H['s']: st.append((i,body[o:o+l])); o+=l
    G=H['g']; A=G['meshes'][0]['primitives'][0]['attributes']; old={A.pop(k) for k in ('_UP','_UN') if k in A}
    if old: k=min(old); G['accessors']=G['accessors'][:k]; H['a']=H['a'][:k]; st=[s for s in st if s[0]<k]
    Z=np.load(f'{up}/up_{n}.npz'); nv=G['accessors'][A['POSITION']]['count']
    for k,q0,step in (('_UP','up',.0002),('_UN','un',.012)):
        v=Z[q0].astype('f8'); assert len(v)==nv; q=np.round(v/step).astype(np.int32); lo=q.min(0); i=len(G['accessors']); G['accessors'].append({'componentType':5126,'count':nv,'type':'VEC3'}); H['a'].append({'k':'q','n':nv,'c':3,'lo':(lo*step).round(6).tolist(),'sc':[step]*3}); A[k]=i; st.append((i,planes(delta(q-lo))))
    H['s']=[[i,len(d)] for i,d in st]; h=json.dumps(H,separators=(',',':')).encode(); body=struct.pack('<I',len(h))+h+b''.join(d for _,d in st); c=zlib.compressobj(9,zlib.DEFLATED,-15,9); z=c.compress(body)+c.flush(); open(f,'wb').write(struct.pack('<4sII',b'MTM1',len(z),len(body))+z+b[12+lz:]); print(n,len(b)//1024,'K ->',(12+len(z)+len(b)-12-lz)//1024,'K')
