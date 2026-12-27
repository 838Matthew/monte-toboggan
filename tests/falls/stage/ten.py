# ten.py OUT.mp4 "N DIR SND TC [last]" ... : the falls one after the other, each with its name; and ten.py -ba OUT.mp4 "N DIR SND TC OLD.mp4 OLDBLOW" ... old next to new
import json,sys,subprocess,glob,os
ba=sys.argv[1]=='-ba'; a=sys.argv[2:] if ba else sys.argv[1:]; out=a[0]; parts=[]
os.makedirs('/tmp/act/tp',exist_ok=True)
for k,x in enumerate(a[1:]):
    q=x.split(); n,d,snd,tc=q[:4]; L=[e for e in json.load(open(f'/tmp/cs/{d}/log.json')) if e.get('pic') not in (None,'')]; i=next(j for j,e in enumerate(L) if e['st']=='crash')
    N=next((j for j,e in enumerate(L) if e.get('n')=='card'),len(L));  # up to the picture before the card comes up
    fps=(len(L)-1-i)/(L[-1]['t']-L[i]['t']); pre=12; s0=i-pre; T=(N-s0)/fps+0.6; soff=float(tc)/1000-pre/fps; o=f'/tmp/act/tp/{"b" if ba else "t"}{n}.mp4'
    print(n,'fps %.2f blow %d len %.2f sound from %.2f'%(fps,i,T,soff))
    inp=['-framerate',f'{fps:.3f}','-start_number',str(s0),'-i',f'/tmp/cs/{d}/p%03d.jpg','-ss',f'{max(0,soff):.3f}','-i',snd,'-loop','1','-t',f'{T:.2f}','-i',f'/tmp/act/lab_{n}.png']
    au=f'[1:a]volume=-2.5dB,alimiter=limit=0.9,afade=t=in:d=0.08,afade=t=out:st={T-0.5:.2f}:d=0.5,apad[a]'
    if not ba:
        v=f'[0:v]trim=end_frame={N-s0},fps=30,tpad=stop_mode=clone:stop_duration=0.6[m];[2:v]format=rgba,fade=t=in:st=0:d=0.15:alpha=1,fade=t=out:st=2.0:d=0.3:alpha=1[l];[m][l]overlay=0:1150:shortest=0,format=yuv420p,fade=t=in:d=0.12,fade=t=out:st={T-0.2:.2f}:d=0.2[v]'
    else:
        old,ob=q[4],float(q[5]); inp+=['-ss',f'{max(0,ob-pre/fps):.3f}','-i',old,'-i','/tmp/act/lab_b.png','-i','/tmp/act/lab_n.png']
        v=f'[0:v]trim=end_frame={N-s0},fps=30,tpad=stop_mode=clone:stop_duration=0.6,scale=540:980[m];[3:v]fps=30,scale=540:980,setsar=1,tpad=stop_mode=clone:stop_duration=6,trim=duration={T:.2f}[u];color=0x121c33:s=1096x1090:r=30:d={T:.2f}[bg];[bg][u]overlay=0:90[x];[x][m]overlay=556:90[y];[4:v]scale=540:90[lb];[5:v]scale=540:90[ln];[y][lb]overlay=0:0[z];[z][ln]overlay=556:0[zz];[2:v]format=rgba,fade=t=out:st=2.0:d=0.3:alpha=1[l];[zz][l]overlay=188:940,format=yuv420p,fade=t=in:d=0.12,fade=t=out:st={T-0.2:.2f}:d=0.2[v]'
    subprocess.run(['ffmpeg','-v','error','-y']+inp+['-filter_complex',v+';'+au,'-map','[v]','-map','[a]','-t',f'{T:.2f}','-r','30','-c:v','libx264','-crf','27','-preset','medium','-c:a','aac','-ar','48000','-ac','2','-b:a','128k',o],check=True); parts.append(o)
open('/tmp/act/tp/l.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','/tmp/act/tp/l.txt','-c','copy','-movflags','+faststart',out],check=True); print(out,os.path.getsize(out)//1000,'KB')
