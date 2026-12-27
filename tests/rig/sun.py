# sun.py DIR OUT names "yaw,pitch;.." pose S "dy,rad" [plain] : the torso in low light from the side (as in the evening street); plain = without the picture of the cloth, so that only the form shows
import sys; sys.path.insert(0,'/tmp/kn'); from real import *; import pose as P0, stv, os, inspect
src=inspect.getsource(P0.draw).replace('l=np.array([.35,.5,.8])','l=np.array(LT)').replace('sh=.45+.55*np.clip(n@l,0,1)','sh=.42+.75*np.clip(n@l,0,1)+.12*n[:,1]')
d,out,ns,vw,ps,S,dr=sys.argv[1:8]; plain=len(sys.argv)>8; S=int(S); dy,rad=map(float,dr.split(',')); V=[tuple(float(v) for v in q.split(',')) for q in vw.split(';')]; rows=[]
for n in ns.split(','):
    I,D,JP,tex=unbin(f'{d}/r_{n}.bin'); f=f'{d}/ab_{n}.txt'; a=int(open(f).read().split()[0]) if os.path.exists(f) else stv.BR.get(n,(0,0))[0]; I=I[a:]; q=P0.both(stv.POSES[ps]) if 'lRu' not in stv.POSES[ps] else stv.POSES[ps]
    P,N=P0.skin(D,JP,q); R,T=P0.bones(JP,q); c=(T[11]+T[14])/2+np.array([0,dy,0]); r=[]
    if plain: tex=np.full_like(tex,200); D=dict(D,COLOR_0=np.full_like(D['COLOR_0'],255))
    for LT in ((.9,.25,.45),(-.9,.25,.45)):
        g=dict(P0.__dict__,LT=LT); exec(src,g); r+=[g['draw'](P,N,I,D,tex,y,p,c,rad,S)[0] for y,p in V]
    rows.append(np.hstack(r))
cv2.imwrite(out,cv2.cvtColor(np.vstack(rows),cv2.COLOR_RGB2BGR),[1,92]); print(np.vstack(rows).shape)
