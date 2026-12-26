# clip.py FRAMES SOUND.webm TC OUT.mp4 [last picture] : pictures and sound together, the blow on the blow
import json,sys,subprocess,glob
d,snd,tc,out=sys.argv[1:5]; L=[e for e in json.load(open(f'/tmp/cs/{d}/log.json')) if e.get('pic') not in (None,'')]; i=next(k for k,e in enumerate(L) if e['st']=='crash'); n=int(sys.argv[5]) if len(sys.argv)>5 else len(glob.glob(f'/tmp/cs/{d}/p*.jpg'))
fps=(len(L)-1-i)/(L[-1]['t']-L[i]['t']); off=float(tc)/1000-i/fps; T=n/fps+0.7; print('fps',round(fps,2),'blow at picture',i,'offset',round(off,3),'length',round(T,2))
a=['ffmpeg','-v','error','-y','-framerate',f'{fps:.3f}','-start_number','0','-i',f'/tmp/cs/{d}/p%03d.jpg','-ss',f'{max(0,off):.3f}','-i',snd,'-filter_complex',f'[0:v]trim=end_frame={n},tpad=stop_mode=clone:stop_duration=0.7,fade=t=out:st={T-0.35:.2f}:d=0.35,format=yuv420p[v];[1:a]{"adelay=%d:all=1,"%(-off*1000) if off<0 else ""}volume=-2.5dB,alimiter=limit=0.9,afade=t=in:d=0.08,afade=t=out:st={T-0.6:.2f}:d=0.6[a]','-map','[v]','-map','[a]','-t',f'{T:.2f}','-c:v','libx264','-crf','27','-preset','slow','-movflags','+faststart','-c:a','aac','-b:a','128k',out]
subprocess.run(a,check=True)
