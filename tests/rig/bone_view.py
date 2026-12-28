# bone_view.py DIR NAME BONES OUT rad bone "yaw,pitch;.." : like hips_view.py, round any bone
import sys; from kn2 import *; from real import bones,put
d,n,b,out,rad,bn,vw=sys.argv[1:8]; I,D,JP,tex=unbin(f'{d}/r_{n}.bin'); M,J=bones(b); a,bb=[int(v) for v in open(f'{d}/ab_{n}.txt').read().split()]; st=J['dr']['start']>0; print('standing',st,J['dr']); I=I[a:] if st else I[:len(I)-bb]; bn=int(bn); P,N=put(D,M); c=M[bn][:3,:3]@JP[bn]+M[bn][:3,3]
cv2.imwrite(out,cv2.cvtColor(np.hstack([pose.draw(P,N,I,dict(D),tex,*[float(v) for v in q.split(',')],c,float(rad),560,None)[0] for q in vw.split(';')]),cv2.COLOR_RGB2BGR),[1,92])
