import sys,glob; from PIL import Image
# grid.py DIR out first last step cols w
d,o,a,b,st,c,w=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:8]); L=[f'{d}/f{i:04d}.jpg' for i in range(a,b+1,st)]; ims=[Image.open(f).convert('RGB') for f in L if glob.glob(f)]
h=int(ims[0].height*w/ims[0].width); r=(len(ims)+c-1)//c; W=Image.new('RGB',(c*(w+4),r*(h+4)))
for i,m in enumerate(ims): W.paste(m.resize((w,h)),((i%c)*(w+4),(i//c)*(h+4)))
W.save(o,quality=88); print(W.size)
