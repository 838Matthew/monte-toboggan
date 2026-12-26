# bake.py BVHDIR OUT.js : pieces of recorded human movement (Carnegie Mellon Graphics Lab Motion Capture Database, mocap.cs.cmu.edu, "free for use in research and commercial projects") for the stage in descida/act.js
# A moment is 45 bytes: the turn of the hips, spine, chest and head against each other, the eight limb rods, both feet, where the hips are over the ground and how high the lowest point of the body is above it.
# Directions instead of bones, so that any of our people can do it; lengths are in legs.
import sys,base64,numpy as np
sys.path.insert(0,__import__('os').path.dirname(__file__)); from bvh import load
src,out=sys.argv[1:3]; FPS=24
# name: (recording, from, to, moment at which he looks straight ahead, rate)
C={'slip':('90_17',2.05,4.35,2.4,1),'splat':('90_16',2.55,4.5,2.6,1),'rug':('90_18',0.55,2.1,0.6,1),'backflop':('90_12',3.3,5.3,3.4,1),'roll':('127_23',0.12,2.9,0.3,1),'roll2':('128_10',0.2,3.6,0.4,1),
 'upfront':('140_01',0.9,5.0,4.9,1),'upback':('139_18',0.6,5.4,5.3,1),'stumble':('104_13',0.3,4.6,0.4,1),'giggle':('79_70',0.9,4.6,1.0,1),'belly':('14_17',0.9,7.3,0.9,1),'peer':('77_01',0.7,5.2,0.8,1),'swing':('43_02',0.35,7.2,1.2,1),'chicken':('20_01',0.9,5.4,1.0,1),'wheel':('88_05',0.06,1.2,1.1,1),'trip':('91_59',0.15,1.75,0.2,1)}
RAD={'LeftUpLeg':.147,'RightUpLeg':.147,'LeftArm':.124,'RightArm':.124,'Head_e':.12,'LeftForeArm':.06,'RightForeArm':.06,'LeftHand':.055,'RightHand':.055,'LeftLeg':.076,'RightLeg':.076,'LeftFoot':.1,'RightFoot':.1}
def quat(m):
    t=np.trace(m); q=np.zeros(4)
    if t>0: s=2*np.sqrt(t+1); q[:]=[(m[2,1]-m[1,2])/s,(m[0,2]-m[2,0])/s,(m[1,0]-m[0,1])/s,s/4]
    else:
        i=int(np.argmax(np.diag(m))); j=(i+1)%3; k=(i+2)%3; s=2*np.sqrt(1+m[i,i]-m[j,j]-m[k,k]); q[i]=s/4; q[j]=(m[j,i]+m[i,j])/s; q[k]=(m[k,i]+m[i,k])/s; q[3]=(m[k,j]-m[j,k])/s
    return q
def yxz(m): return np.array([np.arcsin(np.clip(-m[1,2],-1,1)),np.arctan2(m[0,2],m[2,2]),np.arctan2(m[1,0],m[1,1])])
O=[]
for name,(f,t0,t1,tr,rate) in C.items():
    m=load(f'{src}/{f}.bvh'); n=m.n; J=m.J; ln=lambda a:np.linalg.norm(J[n[a]].o); leg=ln('LeftLeg')+ln('LeftFoot')
    low=np.min([m.P[:,n[k],1]-r*leg for k,r in RAD.items()],0); a,b=int(t0/m.dt),min(m.F-1,int(t1/m.dt)); floor=np.percentile(low[max(1,a):b],12); ref=m.R[int(tr/m.dt),0]; y=np.arctan2(ref[0,2],ref[2,2]); c,s=np.cos(-y),np.sin(-y); Y=np.array([[c,0,s],[0,1,0],[-s,0,c]])
    T=np.arange(0,(t1-t0)/rate,1/FPS); buf=bytearray(); org=None; pq=None
    for t in T:
        i=min(m.F-1,int(round((t0+t*rate)/m.dt))); R=m.R[i]; P=m.P[i]; H=Y@R[0]; Sp=Y@R[n['Spine']]; Ch=Y@R[n['Spine1']]; Hd=Y@R[n['Head']]; q=quat(H)
        if pq is not None and q@pq<0: q=-q
        pq=q; v=[*(q*127)]
        for r in (H.T@Sp,Sp.T@Ch,Ch.T@Hd): v+=[*(yxz(r)*40)]
        for sd in('Left','Right'):
            for p0,p1 in((sd+'Arm',sd+'ForeArm'),(sd+'ForeArm',sd+'Hand')): d=Ch.T@(Y@(P[n[p1]]-P[n[p0]])); v+=[*(d/np.linalg.norm(d)*127)]
        for sd in('Left','Right'):
            for p0,p1 in((sd+'UpLeg',sd+'Leg'),(sd+'Leg',sd+'Foot')): d=H.T@(Y@(P[n[p1]]-P[n[p0]])); v+=[*(d/np.linalg.norm(d)*127)]
        for sd in('Left','Right'): v.append(yxz((R[n[sd+'Leg']]).T@R[n[sd+'Foot']])[0]*40)
        w=Y@P[0]; org=w if org is None else org; h=max(0,(low[i]-floor)/leg); h=0 if h<0.035 else h-0.035
        buf+=np.clip(np.round(v),-127,127).astype(np.int8).tobytes()+np.array([(w[0]-org[0])/leg*1000,(w[2]-org[2])/leg*1000,h*1000]).round().astype('<i2').tobytes()
    print(name,f,len(T),'moments',round(len(T)/FPS,2),'s  goes',round((w[2]-org[2])/leg,2),round((w[0]-org[0])/leg,2),' highest',max(np.frombuffer(bytes(buf),'<i1').reshape(-1,45)[:,43:45].copy().view('<i2')[:,0])/1000)
    O.append(f"  {name}: '{base64.b64encode(bytes(buf)).decode()}'")
open(out,'w').write("/* moves.js: pieces of real human movement for the falls: a slip, a dive roll, a fall flat on the face, swinging from a bar, getting up again.\n   Recorded by the Carnegie Mellon Graphics Lab (mocap.cs.cmu.edu; database created with funding from NSF EIA-0196217), free to use. Made by tests/moves/bake.py, read by act.js. Twenty-four moments a second, 45 bytes each */\nwindow.MOVES = {\n"+",\n".join(O)+"\n};\n")
