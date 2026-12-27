# unbin.py FILE.bin : a packed model back into arrays, in the very order the game has them
import struct,json,zlib,io,numpy as np
from PIL import Image
def unbin(f):
    b=open(f,'rb').read(); m,lz,lb=struct.unpack('<4sII',b[:12]); body=zlib.decompress(b[12:12+lz],-15); hl=struct.unpack('<I',body[:4])[0]; H=json.loads(body[4:4+hl]); o=4+hl; A={}; S=H['a']
    def unz(v): v=v.astype(np.int64); return (v>>1)^-(v&1)
    def planes(d,n,c): u=np.frombuffer(d,'u1').reshape(c*2,n).astype(np.int64); return np.stack([u[2*i]|u[2*i+1]<<8 for i in range(c)],1)
    for i,l in H['s']:
        d=body[o:o+l]; o+=l; s=S[i]; k=s['k']; n=s['n']
        if k=='i':
            out=np.empty(n,np.int64); hw=0; p=0
            for q in range(n):
                v=0; sh=0
                while True:
                    c=d[p]; p+=1; v|=(c&127)<<sh; sh+=7
                    if c<128: break
                x=hw-v; out[q]=x
                if x>=hw: hw=x+1
            A[i]=out
        elif k in 'qo':
            c=s.get('c',2); q=np.cumsum(unz(planes(d,n,c)),0)&65535
            if k=="q": A[i]=q*np.array(s["sc"])+np.array(s["lo"])
            else:
                e=q/1023.5-1; z=1-np.abs(e).sum(1); t=np.maximum(-z,0); x=e[:,0]+np.where(e[:,0]>=0,-t,t); y=e[:,1]+np.where(e[:,1]>=0,-t,t); v=np.stack([x,y,z],1); A[i]=v/np.linalg.norm(v,axis=1,keepdims=True)
        elif k in 'wj': c=s['c']; A[i]=np.frombuffer(d,'u1').reshape(c,n).T.copy()
        else: A[i]=d
    G=H['g']; pr=G['meshes'][0]['primitives'][0]; at=pr['attributes']; I=A[pr['indices']].reshape(-1,3); D={k:A[v] for k,v in at.items()}
    W=D['WEIGHTS_0'].astype(float); D['W']=W/W.sum(1,keepdims=True)
    sk=G['skins'][0]; ib=np.frombuffer(A[sk['inverseBindMatrices']],'<f4').reshape(-1,4,4).transpose(0,2,1); JP=np.linalg.inv(ib)[:,:3,3]; im=b[12+lz:12+lz+H['im'][0]]; tex=np.array(Image.open(io.BytesIO(im)).convert('RGB'))
    return I,D,JP,tex
