# front.py DIR OUT names: standing at ease and one step, from the front and the sides, hips close
import sys; sys.path.insert(0,'/tmp/au'); from pose import *
d,out,*names=sys.argv[1:]
ST=both(dict(aLu=(.38,-.9,.1),aLf=(.2,-1,.25),lLu=(.12,-1,.03),lLf=(.03,-1,-.04)))
WA=dict(ST); WA.update(lLu=(.1,-.9,.45),lLf=(.04,-1,-.1),lRu=(-.1,-.95,-.3),lRf=(-.05,-.8,-.6))
rows=[]
for n in names:
    I,D,JP,tex=load(f'{d}/r_{n}.glb'); r=[]; ab=[int(v) for v in open(f'{d}/ab_{n}.txt').read().split()] if __import__('os').path.exists(f'{d}/ab_{n}.txt') else [0,0]; I=I[ab[0]:]
    for p,a,b in((ST,0,3),(ST,50,3),(ST,90,3),(WA,0,3),(WA,-55,3),(WA,20,-25)):
        P,N=skin(D,JP,p); R,T=bones(JP,p); c=T[0]+np.array([0,-.1,0]); r.append(draw(P,N,I,D,tex,a,b,c,.62,430)[0])
    rows.append(np.hstack(r))
cv2.imwrite(out,cv2.cvtColor(np.vstack(rows),cv2.COLOR_RGB2BGR),[1,90])
