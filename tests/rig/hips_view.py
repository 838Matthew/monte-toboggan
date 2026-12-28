# hips_view.py DIR NAME BONES.json OUT S rad "yaw,pitch;..." : what the game draws of a standing rider, round the hips, in bones taken from the game
import sys; from kn2 import *; from real import bones,put
n=sys.argv[2]; I,D,JP,tex=unbin(f'{sys.argv[1]}/r_{n}.bin'); M,J=bones(sys.argv[3]); S=int(sys.argv[5]); rad=float(sys.argv[6]); V=[tuple(float(v) for v in q.split(',')) for q in sys.argv[7].split(';')]; a,b=[int(v) for v in open(f'{sys.argv[1]}/ab_{n}.txt').read().split()]; I=I[a:]
P,N=put(D,M); K=[M[b_][:3,:3]@JP[b_]+M[b_][:3,3] for b_ in(11,14)]; c=(K[0]+K[1])/2+np.array([0,-rad*.35,0]); o=np.hstack([pose.draw(P,N,I,dict(D),tex,a_,b_,c,rad,S)[0] for a_,b_ in V]); cv2.imwrite(sys.argv[4],cv2.cvtColor(o,cv2.COLOR_RGB2BGR),[1,92])
