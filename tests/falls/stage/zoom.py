# zoom.py OUT NAME "frames" x0 y0 x1 y1 cols : the same piece of several pictures, side by side
import sys
from PIL import Image
o,n,fr,a,b,c,d,cols=sys.argv[1:9]; a,b,c,d=map(float,(a,b,c,d)); cols=int(cols)
I=[]
for k in fr.split():
    im=Image.open(f'/tmp/cs/{o}/p{int(k):03d}.jpg'); W,H=im.size; I.append(im.crop((int(a*W),int(b*H),int(c*W),int(d*H))))
w,h=I[0].size; s=min(1.6,2000/(cols*w)); w,h=int(w*s),int(h*s); rows=-(-len(I)//cols); S=Image.new('RGB',(cols*w,rows*h))
for i,im in enumerate(I): S.paste(im.resize((w,h),Image.LANCZOS),((i%cols)*w,(i//cols)*h))
S.save(f'/tmp/cs/{n}.jpg',quality=90)
