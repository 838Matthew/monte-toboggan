# python3 -I bsheet.py "1 2 3" [n] [w]: stills of the old-next-to-new clips, one row each -> /tmp/cs/bs.jpg
import sys,subprocess,io
from PIL import Image
R=[];n=int(sys.argv[2]) if len(sys.argv)>2 else 7;w=int(sys.argv[3]) if len(sys.argv)>3 else 285
for b in sys.argv[1].split():
    f=f'/tmp/act/tpb/b{b}.mp4'; d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout); r=[]
    for i in range(n):
        t=0.55+(d-1.2)*i/(n-1); j=subprocess.run(['ffmpeg','-v','error','-ss',f'{t:.2f}','-i',f,'-frames:v','1','-f','image2','-c:v','mjpeg','-'],capture_output=True).stdout; r.append(Image.open(io.BytesIO(j)).resize((w,round(w*1090/1096))))
    R.append(r)
h=R[0][0].size[1]; o=Image.new('RGB',(w*n,h*len(R)))
for y,r in enumerate(R):
    for x,i in enumerate(r): o.paste(i,(x*w,y*h))
o.save('/tmp/cs/bs.jpg',quality=90)
