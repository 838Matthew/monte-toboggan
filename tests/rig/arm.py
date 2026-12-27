# arm.py DIR OUT names "yaw,pitch;.." S rad [arms-up index] : armpits with the arms up, with the second shape of the shoulders, as in the game
import sys; from kn2 import *; import pose as P0, stv, os
d,out,ns,vw,S,rad=sys.argv[1:7]; S=int(S); rad=float(rad); V=[tuple(float(v) for v in q.split(',')) for q in vw.split(';')]; rows=[]; up=UPA[int(sys.argv[7]) if len(sys.argv)>7 else 0]
for n in ns.split(','):
    I,D,JP,tex=unbin(f'{d}/r_{n}.bin'); D['JOINTS_0']=np.where(D['JOINTS_0']>16,0,D['JOINTS_0']).astype(np.uint8); JP=JP[:17]; f=f'{d}/ab_{n}.txt'; a=int(open(f).read().split()[0]) if os.path.exists(f) else stv.BR.get(n,(0,0))[0]; I=I[a:]; q=P0.both(dict(stv.POSES['st'],aLu=up[0],aLf=up[1])); E=dict(D); k=(E['POSITION'][:,1]>0)[:,None]*ups(JP,up[0],1); E['NORMAL']=un(E['NORMAL']+E.get('_UN',0*E['NORMAL'])*k); E['POSITION']=E['POSITION']+E.get('_UP',0*E['POSITION'])*k
    P,N=P0.skin(E,JP,q); R,T=P0.bones(JP,q); r=[]
    for b in (5,8): c=T[b]+np.array([0,-.10,0]); r+=[P0.draw(P,N,I,E,tex,y,p,c,rad,S)[0] for y,p in V]
    rows.append(np.hstack(r))
cv2.imwrite(out,cv2.cvtColor(np.vstack(rows),cv2.COLOR_RGB2BGR),[1,92]); print(np.vstack(rows).shape)
