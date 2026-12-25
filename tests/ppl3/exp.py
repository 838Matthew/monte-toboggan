# exp.py : packs each solid person for the game: models/people/<name>.bin (points, skin weights, triangles, joints) and the picture next to it
import json,struct,sys,numpy as np,cv2,os
D=os.environ.get('OUT','/tmp/ppl_new/'); os.makedirs(D,exist_ok=True); tot=0
for n in sys.argv[1:]:
    d=json.load(open('/tmp/ppl3/%s.json'%n)); pos=np.array(d['pos'],np.float32).reshape(-1,3); nor=np.array(d['nor'],np.float32).reshape(-1,3); uv=np.array(d['uv'],np.float32).reshape(-1,2); si=np.array(d['si'],np.uint8).reshape(-1,4); sw=np.array(d['sw'],np.float32).reshape(-1,4); ix=np.array(d['idx'],np.uint32); N=len(pos); assert N<65536
    sw=np.round(sw/np.maximum(sw.sum(1,keepdims=True),1e-6)*255); sw[np.arange(N),sw.argmax(1)]+=255-sw.sum(1); hd=json.dumps(dict(n=N,i=len(ix),j=[[round(float(x),4) for x in q] for q in [d['j'][k] for k in d['names']]],names=d['names']),separators=(',',':')).encode(); hd+=b' '*((4-len(hd)%4)%4)
    b=struct.pack('<I',len(hd))+hd+np.round(pos*8000).clip(-32767,32767).astype('<i2').tobytes()+(b'\0\0' if N%2 else b'')+np.round(uv.clip(0,1)*65535).astype('<u2').tobytes()+np.concatenate([np.round(nor*127),np.zeros((N,1))],1).astype(np.int8).tobytes()+si.tobytes()+sw.astype(np.uint8).tobytes()+ix.astype('<u2').tobytes()
    open(D+n+'.bin','wb').write(b); im=cv2.imread('/tmp/ppl3/%s.webp'%n); cv2.imwrite(D+n+'.webp',im,[cv2.IMWRITE_WEBP_QUALITY,84]); a,c=len(b),os.path.getsize(D+n+'.webp'); tot+=a+c; print(n,N,len(ix)//3,im.shape[:2],a//1000,c//1000,'KB  joints',len(d['j']))
print('all',tot//1000,'KB')
