# stv.py MODELS OUT names "yaw,pitch;..." [pose] : riders standing (what the game draws when they stand), hips to knees
import sys; from real import *; import pose as P0
BR=dict(tomas=(9978,8964),matilde=(4349,5381),sofia=(1998,5104))
import re
s=open('/tmp/kn/riders0.js').read()
for n,a,b in re.findall(r"(\w+): \[(\d+), (\d+)\]",s): BR[n]=(int(a),int(b))
POSES=dict(st=dict(lLu=(.1,-1,.02),lLf=(.06,-1,-.04),aLu=(.8,-.5,0),aLf=(.8,-.4,.1)),wide=dict(lLu=(.3,-1,.16),lLf=(.12,-1,-.2),aLu=(.8,-.5,0),aLf=(.8,-.4,.1)),step=dict(lLu=(.12,-1,.45),lRu=(-.12,-1,-.35),lLf=(.06,-1,-.1),lRf=(-.06,-1,-.5),aLu=(.8,-.5,0),aLf=(.8,-.4,.1),aRu=(-.8,-.5,0),aRf=(-.8,-.4,.1)),bend=dict(lLu=(.35,-1,.7),lLf=(.1,-1,-.35),aLu=(.8,-.5,0),aLf=(.8,-.4,.1)))
if __name__=='__main__':
    V=[tuple(float(v) for v in q.split(',')) for q in sys.argv[4].split(';')]; S=int(sys.argv[6]) if len(sys.argv)>6 else 480; dy,rad=[float(v) for v in (sys.argv[7] if len(sys.argv)>7 else '-.2,.4').split(',')]; rows=[]
    for n in sys.argv[3].split(','):
        I,D,JP,tex=unbin(f'{sys.argv[1]}/r_{n}.bin'); a,b=BR.get(n,(0,0)); import os; f=f'{sys.argv[1]}/ab_{n}.txt'; a=int(open(f).read().split()[0]) if os.path.exists(f) else a; I=I[a:]
        for ps in sys.argv[5].split(','):
            q=POSES[ps]; q=P0.both(q) if 'lRu' not in q else q; P,N=P0.skin(D,JP,q); R,T=P0.bones(JP,q); c=(T[11]+T[14])/2+np.array([0,dy,0]); rows.append(np.hstack([P0.draw(P,N,I,D,tex,y,p,c,rad,S)[0] for y,p in V]))
    cv2.imwrite(sys.argv[2],cv2.cvtColor(np.vstack(rows),cv2.COLOR_RGB2BGR),[1,92]); print(np.vstack(rows).shape)
