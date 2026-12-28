# shirts.py : the small portraits (rp_NAME.jpg) wear the same shirt colours as the riders in the game (OWNC in game.js). White cloth at the lower edge is dyed, skin, hair, beard and sky stay.
import numpy as np,cv2,sys; D=sys.argv[1] if len(sys.argv)>1 else '/tmp/w63/descida/textures/'; OUT=sys.argv[2] if len(sys.argv)>2 else D
W=dict(ricardo=((0x74,0x94,0xbb),[[(20,300),(60,268),(92,246),(101,250),(108,300)],[(192,300),(200,250),(206,244),(240,268),(290,300)]]),
       matilde=((0xc4,0x7a,0x8b),[[(60,300),(80,284),(96,286),(104,300)],[(196,300),(204,286),(214,284),(250,300)]]),
       agostinho=((0x86,0x3a,0x44),[[(50,300),(62,276),(84,262),(94,268),(99,300)],[(203,300),(206,266),(214,262),(240,280),(255,300)]]))
for n,(c,P) in W.items():
    a=cv2.imread(D+f'rp_{n}.jpg')[...,::-1].astype(float); m=np.zeros(a.shape[:2],np.uint8); [cv2.fillPoly(m,[np.array(q,np.int32)],255) for q in P]; m=cv2.GaussianBlur(m,(0,0),.8)/255.; mx=a.max(2); sat=(mx-a.min(2))/np.maximum(mx,1); w=m*np.clip((.33-sat)/.13,0,1); lum=a.mean(2); ref=np.percentile(lum[w>.9],70); f=np.clip(lum/ref,.35,1.25)[...,None]
    b=a+(np.array(c,float)*f*1.03-a)*w[...,None]; cv2.imwrite(OUT+f'rp_{n}.jpg',np.clip(b,0,255).round().astype(np.uint8)[...,::-1],[1,90]); print(n,'dyed %.1f %%'%(w.mean()*100))
