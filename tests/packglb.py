# packglb.py src_dir(out of models/*.js) out_dir [names] : packs the 3D models small for slow connections.
# Points to 16 bits, surface directions to 11, picture places to 14; neighbours stored as differences; pictures to webp at the size the game shows; unused tangents dropped; then deflated.
# unpackGlb() in game.js turns a .bin back into an ordinary GLB, so nothing after loading changes.
import re,base64,json,struct,glob,os,io,sys,zlib
import numpy as np
from PIL import Image
SRC,OUT=sys.argv[1],sys.argv[2]; ONLY=sys.argv[3:]
FULL={'tob','r_agostinho','r_amelia','r_matilde','r_ricardo','r_sofia','r_sofia3','r_tomas'}   # 2048 pictures; the rest are shown at 1024
CT={5120:('i1',1),5121:('u1',1),5122:('i2',2),5123:('u2',2),5125:('u4',4),5126:('f4',4)}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def zz(a): a=a.astype(np.int32); return ((a<<1)^(a>>31)).astype(np.uint32)
def planes(d): # n x c small ints -> low bytes of each column, then high bytes
    d=d.astype(np.uint32); return b''.join((d[:,c]&255).astype('u1').tobytes()+((d[:,c]>>8)&255).astype('u1').tobytes() for c in range(d.shape[1]))
def delta(q): d=np.diff(q.astype(np.int32),axis=0,prepend=np.zeros((1,q.shape[1]),np.int32)); return zz(((d+32768)&65535)-32768)&65535
def octa(n):
    n=n/np.maximum(np.abs(n).sum(1,keepdims=True),1e-9); x,y,z=n.T; m=z<0; x2=np.where(m,(1-np.abs(y))*np.where(x>=0,1,-1),x); y2=np.where(m,(1-np.abs(x))*np.where(y>=0,1,-1),y); return np.stack([x2,y2],1)
def pack(name,path):
    s=open(path,encoding='latin1').read(); b=base64.b64decode(re.search(r'["\']([A-Za-z0-9+/=]{1000,})["\']',s).group(1)); jl=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+jl]); bo=28+jl
    def rd(i):
        a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; dt,sz=CT[a['componentType']]; c=NC[a['type']]; off=bo+v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride',0) or sz*c
        if st==sz*c: return np.frombuffer(b,'<'+dt,a['count']*c,off).reshape(-1,c).copy()
        return np.stack([np.frombuffer(b,'<'+dt,c,off+k*st) for k in range(a['count'])])
    st=[]; done={}; acc=J['accessors']; spec=[None]*len(acc)
    for me in J['meshes']:
        for p in me['primitives']:
            A=p['attributes']; A.pop('TANGENT',None); assert 'indices' in p and p['indices'] not in done; ix=rd(p['indices']).reshape(-1).astype(np.int64); nv=acc[A['POSITION']]['count']
            u,first=np.unique(ix,return_index=True); order=u[np.argsort(first)]; remap=np.full(nv,-1,np.int64); remap[order]=np.arange(len(order)); ix=remap[ix]
            # indices: distance below the highest number used so far
            hw=np.maximum.accumulate(np.concatenate([[-1],ix]))[:-1]+1; d=(hw-ix).astype(np.uint32); out=bytearray()
            big=d>=128
            for v in d.tolist():
                while v>127: out.append((v&127)|128); v>>=7
                out.append(v)
            spec[p['indices']]={'k':'i','n':len(ix),'b':len(out)}; st.append((p['indices'],bytes(out))); done[p['indices']]=1; acc[p['indices']]['componentType']=5123 if len(order)<65536 else 5125
            for nme,i in A.items():
                assert i not in done,(name,nme); done[i]=1; a=rd(i)[order]; acc[i]['count']=len(order); n=len(order)
                if nme=='POSITION':
                    a=a.astype('f8'); lo=a.min(0); sc=(a.max(0)-lo)/65535; sc[sc==0]=1; q=np.round((a-lo)/sc).astype(np.int32); spec[i]={'k':'q','n':n,'c':3,'lo':lo.tolist(),'sc':sc.tolist()}; st.append((i,planes(delta(q)))); acc[i]['min']=[float(np.float32(x)) for x in a.min(0)]; acc[i]['max']=[float(np.float32(x)) for x in a.max(0)]
                elif nme=='NORMAL': q=np.round((octa(a.astype('f8'))+1)*1023.5).astype(np.int32); spec[i]={'k':'o','n':n}; st.append((i,planes(delta(q)))); acc[i].pop('min',None); acc[i].pop('max',None)
                elif nme.startswith('TEXCOORD'):
                    a=a.astype('f8'); lo=a.min(0); sc=(a.max(0)-lo)/16383; sc[sc==0]=1; q=np.round((a-lo)/sc).astype(np.int32); spec[i]={'k':'q','n':n,'c':2,'lo':lo.tolist(),'sc':sc.tolist()}; st.append((i,planes(delta(q)))); acc[i].pop('min',None); acc[i].pop('max',None)
                elif nme.startswith('WEIGHTS'): a=a.astype('f8')/(255 if acc[i]['componentType']==5121 else 65535 if acc[i]['componentType']==5123 else 1); q=np.round(a*255).astype('u1'); spec[i]={'k':'w','n':n,'c':4}; acc[i]['componentType']=5126; acc[i].pop('normalized',None); st.append((i,b''.join(q[:,c].tobytes() for c in range(4))))
                elif nme.startswith('JOINTS'): assert a.max()<256; spec[i]={'k':'j','n':n,'c':4}; acc[i]['componentType']=5121; st.append((i,b''.join(a.astype('u1')[:,c].tobytes() for c in range(4)))); acc[i].pop('min',None); acc[i].pop('max',None)
                elif nme.startswith('COLOR'): assert acc[i]['componentType']==5121; q=a.astype('u1'); spec[i]={'k':'j','n':n,'c':q.shape[1]}; acc[i]['normalized']=True; st.append((i,b''.join(q[:,c].tobytes() for c in range(q.shape[1])))); acc[i].pop('min',None); acc[i].pop('max',None)
                else: raise Exception(nme)
    # animation, bones: as they are
    used=set(done); 
    for an in J.get('animations',[]):
        for sm in an['samplers']: used|={sm['input'],sm['output']}
    for sk in J.get('skins',[]):
        if 'inverseBindMatrices' in sk: used.add(sk['inverseBindMatrices'])
    for i in sorted(used-set(done)): a=rd(i); spec[i]={'k':'r','n':a.nbytes}; st.append((i,a.tobytes()))
    ims=[]
    for im in J.get('images',[]):
        v=J['bufferViews'][im['bufferView']]; d=b[bo+v.get('byteOffset',0):][:v['byteLength']]; I=Image.open(io.BytesIO(d))
        if I.size[0]>8:
            m=2048 if name in FULL else 1024; I=I.convert('RGB')
            if I.size[0]>m: I=I.resize((m,m*I.size[1]//I.size[0]),Image.LANCZOS)
            o=io.BytesIO(); I.save(o,'WEBP',quality=90,method=6); d=o.getvalue(); im['mimeType']='image/webp'
        ims.append(d)
    for a in acc: a.pop('bufferView',None); a.pop('byteOffset',None)
    J.pop('bufferViews'); J.pop('buffers',None)
    head=json.dumps({'g':J,'a':spec,'s':[[i,len(d)] for i,d in st],'im':[len(d) for d in ims]},separators=(',',':')).encode(); body=struct.pack('<I',len(head))+head+b''.join(d for _,d in st)
    c=zlib.compressobj(9,zlib.DEFLATED,-15,9); z=c.compress(body)+c.flush(); im=b''.join(ims); res=struct.pack('<4sII',b'MTM1',len(z),len(body))+z+im
    open(f'{OUT}/{name}.bin','wb').write(res); return len(s),len(res),len(z),len(im)
T=[0,0]
for f in sorted(glob.glob(SRC+'/*.js')):
    n=os.path.basename(f)[:-3]
    if n=='ghost' or (ONLY and n not in ONLY): continue
    r=pack(n,f); T[0]+=r[0]; T[1]+=r[1]; print(f'{n:14s} {r[0]//1024:6d}K -> {r[1]//1024:5d}K  (shape {r[2]//1024}K, picture {r[3]//1024}K)',flush=True)
print('total',T[0]//1024,'K ->',T[1]//1024,'K')
