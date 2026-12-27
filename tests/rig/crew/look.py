import sys; sys.path.insert(0,'/tmp/au'); import pose; from pose import *
b=open(sys.argv[1],'rb').read(); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+L]); B=b[28+L:]
def rd(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; return np.frombuffer(B,CT[a['componentType']],a['count']*NC[a['type']],v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']]).copy()
pr=J['meshes'][0]['primitives'][0]; A=pr['attributes']; I=rd(pr['indices']).reshape(-1,3).astype(int); D={k:rd(A[k]) for k in A}; tex=np.array(Image.open(sys.argv[2]).convert('RGB')); P=D['POSITION'].astype(float); N=D['NORMAL'].astype(float); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
print(P.min(0),P.max(0),len(I),tex.shape,{k:v.shape for k,v in D.items()})
