import re,base64,json,struct,io
import numpy as np
from PIL import Image
def load(path='/tmp/w59/descida/models/carreiro.js'):
    s=open(path,encoding='latin1').read(); m=re.search(r'["\']([A-Za-z0-9+/=]{1000,})["\']',s); b=base64.b64decode(m.group(1)); jl=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+jl]); bo=28+jl
    CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
    def rd(i):
        a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; dt=np.dtype(CT[a['componentType']]); c=NC[a['type']]; off=bo+v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride',0) or dt.itemsize*c
        if st==dt.itemsize*c: return np.frombuffer(b,dt,a['count']*c,off).reshape(-1,c).copy()
        return np.stack([np.frombuffer(b,dt,c,off+k*st) for k in range(a['count'])])
    return s,m,b,J,bo,rd
