# tx.py get BIN OUT.png | put BIN IN.png OUT.bin : takes the picture out of a packed model and puts another back in
import sys,struct,zlib,json,io
from PIL import Image
op,f=sys.argv[1:3]; b=open(f,'rb').read(); mg,zl,bl=struct.unpack('<4sII',b[:12]); body=zlib.decompress(b[12:12+zl],-15); hl=struct.unpack('<I',body[:4])[0]; H=json.loads(body[4:4+hl]); rest=body[4+hl:]; im=b[12+zl:]
if op=='get': print(H['im'],[a.get('k') for a in H['a'] if a]); Image.open(io.BytesIO(im[:H['im'][0]])).convert('RGB').save(sys.argv[3])
else:
    o=io.BytesIO(); Image.open(sys.argv[3]).convert('RGB').save(o,'WEBP',quality=90,method=6); d=o.getvalue(); im=d+im[H['im'][0]:]; H['im'][0]=len(d); head=json.dumps(H,separators=(',',':')).encode(); body=struct.pack('<I',len(head))+head+rest; c=zlib.compressobj(9,zlib.DEFLATED,-15,9); z=c.compress(body)+c.flush(); open(sys.argv[4],'wb').write(struct.pack('<4sII',b'MTM1',len(z),len(body))+z+im); print(len(b),12+len(z)+len(im))
