# skin.py IN.png OUT.png : the men's skin was brick red and went orange in the evening sun; a tan instead, with less contrast in the palms
import sys,numpy as np,cv2; from PIL import Image
t=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32); r,g,b=t[...,0],t[...,1],t[...,2]; d=r-b; q=(r-g)/np.maximum(d,1); ss=lambda a,b_,x: (lambda k:k*k*(3-2*k))(np.clip((x-a)/(b_-a),0,1))
m=ss(18,34,d)*ss(.47,.58,q)*ss(28,60,r); m=cv2.GaussianBlur(m,(0,0),1.2); L=t@np.array([.3,.59,.11],np.float32)
print('mean skin',t[m>.9].mean(0).round(),'share',(m>.9).mean().round(3))
L2=L*1.0; lo=62.; L2=np.where(L<lo,lo-(lo-L)*.72,L); tan=np.array([1.235,.93,.735],np.float32); tan/=tan@np.array([.3,.59,.11],np.float32)
c=t-L[...,None]; c1=L[...,None]*(tan-1); new=(L2*1.12)[...,None]+c*.58+c1*.62
Image.fromarray(np.clip(t*(1-m[...,None])+new*m[...,None],0,255).round().astype(np.uint8)).save(sys.argv[2])
a=np.hstack([t[1024:,:512],np.array(Image.open(sys.argv[2]))[1024:,:512]]).clip(0,255).astype(np.uint8); Image.fromarray(a).save('/tmp/cs/y.png')
