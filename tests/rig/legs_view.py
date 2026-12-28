# legs_view.py "DIR DIR .." NAME BONES OUT "yaw,pitch;.." [rad]: whole legs of a standing rider, one row for each folder
import sys; from kn2 import *; from real import bones,put
ds,n,b,out,vw=sys.argv[1:6]; rad=float(sys.argv[6]) if len(sys.argv)>6 else .62; rows=[]
for d in ds.split():
    I,D,JP,tex=unbin(f'{d}/r_{n}.bin'); M,J=bones(b); a=int(open(f'{d}/ab_{n}.txt').read().split()[0]); I=I[a:]; P,N=put(D,M); K=[M[q][:3,:3]@JP[q]+M[q][:3,3] for q in(11,14)]; c=(K[0]+K[1])/2+np.array([0,-.46,0]); rows.append(np.hstack([pose.draw(P,N,I,dict(D),tex,*[float(v) for v in q.split(',')],c,rad,640,None)[0][:,110:530] for q in vw.split(';')]))
cv2.imwrite(out,cv2.cvtColor(np.hstack(rows) if len(rows)*rows[0].shape[1]<1900 else np.vstack(rows),cv2.COLOR_RGB2BGR),[1,92])
