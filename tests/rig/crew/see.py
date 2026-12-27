# see.py OUT.jpg PIC.png DEG "az,el,x,y,z,half" ... : the finished man offline (laid edges, lining, taken-out faces), arms lifted by DEG
import sys; av=sys.argv[1:]
s=open('/tmp/crew/arm.py').read(); i=s.index("for u,f,hh,sz in"); exec(s[:i]); i=s.index("def pose_"); j=s.index("o=[]"); exec(s[i:j])
tex=cv2.cvtColor(cv2.imread(av[1]),cv2.COLOR_BGR2RGB); L=np.load('/tmp/crew/lining.npz'); keep[L['D']]=False; nP=len(P); P=np.vstack([np.load('/tmp/crew/p3.npy').astype(float),L['V']]); N=np.vstack([np.load('/tmp/crew/n3.npy').astype(float),L['N']]); full=np.vstack([full,L['F']]); IA=np.vstack([I[keep],L['T']+nP]); DD=dict(D); DD['TEXCOORD_0']=np.vstack([D['TEXCOORD_0'],np.tile([.61,.865],(len(L['V']),1))]).astype(np.float32)
Q,M=pose_(float(av[2]),P); o=[]
for v in av[3:]: a,e,x,y,z,h=[float(q) for q in v.split(',')]; o.append(draw(Q,M,IA,DD,tex,a,e,np.array([x,y,z]),h,640)[0])
cv2.imwrite(av[0],cv2.cvtColor(np.hstack(o),cv2.COLOR_RGB2BGR))
