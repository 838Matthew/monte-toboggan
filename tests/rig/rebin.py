# rebin.py : writes a packed model again after its corners or triangles were changed (the reverse of unbin.py); pictures, bones and everything else stay as they are
import struct,json,zlib,numpy as np
def zz(a): a=a.astype(np.int32); return ((a<<1)^(a>>31)).astype(np.uint32)
def planes(d): return b''.join((d[:,c]&255).astype('u1').tobytes()+((d[:,c]>>8)&255).astype('u1').tobytes() for c in range(d.shape[1]))
def delta(q): d=np.diff(q.astype(np.int32),axis=0,prepend=np.zeros((1,q.shape[1]),np.int32)); return zz(((d+32768)&65535)-32768)&65535
def octa(n): n=n/np.maximum(np.abs(n).sum(1,keepdims=True),1e-9); x,y,z=n.T; m=z<0; return np.stack([np.where(m,(1-np.abs(y))*np.where(x>=0,1,-1),x),np.where(m,(1-np.abs(x))*np.where(y>=0,1,-1),y)],1)
def rebin(src,dst,I,D):
    """I: triangles, D: columns as unbin gives them. Corners are put in the order in which the triangles use them"""
    b=open(src,'rb').read(); m,lz,lb=struct.unpack('<4sII',b[:12]); body=zlib.decompress(b[12:12+lz],-15); hl=struct.unpack('<I',body[:4])[0]; H=json.loads(body[4:4+hl]); o=4+hl; old={}
    for i,l in H['s']: old[i]=body[o:o+l]; o+=l
    G=H['g']; pr=G['meshes'][0]['primitives'][0]; at=pr['attributes']; ix=I.reshape(-1).astype(np.int64); u,first=np.unique(ix,return_index=True); order=u[np.argsort(first)]; rm=np.full(len(D['POSITION']),-1,np.int64); rm[order]=np.arange(len(order)); ix=rm[ix]; n=len(order); acc=G['accessors']; S=H['a']; new={}
    hw=np.maximum.accumulate(np.concatenate([[-1],ix]))[:-1]+1; out=bytearray()
    for v in (hw-ix).tolist():
        while v>127: out.append((v&127)|128); v>>=7
        out.append(v)
    k=pr['indices']; S[k]={'k':'i','n':len(ix),'b':len(out)}; new[k]=bytes(out); acc[k]['count']=len(ix); acc[k]['componentType']=5123 if n<65536 else 5125
    for nm,i in at.items():
        acc[i]['count']=n; s=S[i]; s['n']=n
        if s['k']=='q':
            a=D[nm][order].astype('f8')
            if nm in('_UP','_UN'): st=s['sc'][0]; q=np.round(a/st).astype(np.int32); lo=q.min(0); s['lo']=(lo*st).round(6).tolist(); new[i]=planes(delta(q-lo)); continue
            lo=a.min(0); sc=(a.max(0)-lo)/(65535 if nm=='POSITION' else 16383); sc[sc==0]=1; s['lo']=lo.tolist(); s['sc']=sc.tolist(); new[i]=planes(delta(np.round((a-lo)/sc).astype(np.int32)))
            if nm=='POSITION': acc[i]['min']=[float(np.float32(v)) for v in a.min(0)]; acc[i]['max']=[float(np.float32(v)) for v in a.max(0)]
        elif s['k']=='o': new[i]=planes(delta(np.round((octa(D[nm][order].astype('f8'))+1)*1023.5).astype(np.int32)))
        elif s['k']=='w': a=D['W'][order]; q=np.round(a*255).astype('u1'); new[i]=b''.join(q[:,c].tobytes() for c in range(4))
        else: q=np.clip(np.round(D[nm][order]),0,255).astype('u1'); new[i]=b''.join(q[:,c].tobytes() for c in range(q.shape[1]))
    st=[(i,new.get(i,old[i])) for i,_ in H['s']]; H['s']=[[i,len(d)] for i,d in st]; h=json.dumps(H,separators=(',',':')).encode(); body=struct.pack('<I',len(h))+h+b''.join(d for _,d in st); c=zlib.compressobj(9,zlib.DEFLATED,-15,9); z=c.compress(body)+c.flush(); open(dst,'wb').write(struct.pack('<4sII',b'MTM1',len(z),len(body))+z+b[12+lz:]); return n
