# armhole.py IN OUT : the edge of Sofia's dress under the arms was frayed (never seen with the arms down); it gets one smooth line, as the hems of hemcut.py
import sys,os; from hemcut import cut; from ball import *
def view(n,I,D,JP,tex,rm,b,last): P,N,c,o=armview(n,D,JP,b); return P,ball(I,D,tex,rm,P,c,o,np.sign(JP[b][0]),len(I))
src,dst=sys.argv[1:3]; R=float(sys.argv[3]) if len(sys.argv)>3 else 84; os.makedirs(dst,exist_ok=True); I=unbin(f'{src}/r_sofia.bin')[0]
import re; a,b=[int(v) for v in re.search(r"sofia: \[(\d+), (\d+)\]",open('/tmp/kn/riders0.js').read()).groups()]
cut('sofia',src,dst,parts=(5,8),view=view,rm=classes('sofia'),band=(-.022,.030),lo=.05,rough=lambda a:np.abs(a)>np.radians(R),tones=(.80,.90),sm=(31,9),ab=(a,b),every=True,fine=.006)
