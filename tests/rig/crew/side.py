import sys; pic=sys.argv[1]
s=open('/tmp/crew/arm.py').read(); i=s.index("ang=np.radians"); s=s[:i]; exec(s[:s.rindex('\n')])
tex=cv2.cvtColor(cv2.imread(pic),cv2.COLOR_BGR2RGB); L=np.load('/tmp/crew/lining.npz'); keep=~gone; keep[L['D']]=False; o=[]
for p_,n_,li in (('p0','n0',0),('p3','n3',1)):
    P1=P.astype(float) if p_=='p0' else np.load('/tmp/crew/p3.npy').astype(float); N1=np.load('/tmp/crew/n2.npy').astype(float) if p_=='p0' else np.load('/tmp/crew/n3.npy').astype(float); k=(~gone if not li else keep)&((full@isF)[I].max(1)<.5); IA=I[k]; DD=dict(D)
    if li: IA=np.vstack([IA,L['T'][-(14*24*2):]+len(P)]); P1=np.vstack([P1,L['V']]); N1=np.vstack([N1,L['N']]); DD['TEXCOORD_0']=np.vstack([D['TEXCOORD_0'],np.tile([.61,.865],(len(L['V']),1))]).astype(np.float32)
    for w in (tex,np.full_like(tex,200)): o.append(draw(P1,N1,IA,DD,w,320,0,np.array([0,.11,.05]),.09,460)[0])
cv2.imwrite('/tmp/cs/x.jpg',cv2.cvtColor(np.vstack([np.hstack(o[:2]),np.hstack(o[2:])]),cv2.COLOR_RGB2BGR))
