# tc may be the word auto
# ten.py OUT.mp4 "N DIR SND TC [last]" ... : the falls one after the other, each with its name; and ten.py -ba OUT.mp4 "N DIR SND TC OLD.mp4 OLDBLOW" ... old next to new
import json,sys,subprocess,glob,os
ba=sys.argv[1]=='-ba'; a=sys.argv[2:] if ba else sys.argv[1:]; out=a[0]; parts=[]
os.makedirs('/tmp/act/tpb',exist_ok=True)
def auto(L,s0,snd): # the sketch began at that moment of the film and at that moment of the recording: laid on each other
    med=lambda v: sorted(v)[len(v)//2]
    tz=med([e['t']-e['ct'] for e in L if e['st']=='crash' and e['ct']>0.3]); c=json.loads(open(snd.replace('.webm','.log')).read().strip().split('\n')[-1])['cue']; sz=med([q[1]/1000-q[2] for q in c if q[2]>0.3]); return sz-(tz-L[s0]['t'])
for k,x in enumerate(a[1:]):
    q=x.split(); n,d,snd,tc=q[:4]; L=[e for e in json.load(open(f'/tmp/cs/{d}/log.json')) if e.get('pic') not in (None,'')]; i=next(j for j,e in enumerate(L) if e['st']=='crash')
    N=len(glob.glob(f'/tmp/cs/{d}/p*.jpg'))-3;  # the card comes up in the last two pictures
    fps=30.0; pre=12; s0=i-pre; T=(N-s0)/fps+0.6; soff=float(tc)/1000-pre/fps if tc!='auto' else auto(L,s0,snd); o=f'/tmp/act/tpb/{"b" if ba else "t"}{n}.mp4'
    print(n,'fps %.2f blow %d len %.2f sound from %.2f'%(fps,i,T,soff))
    inp=['-framerate',f'{fps:.3f}','-start_number',str(s0),'-i',f'/tmp/cs/{d}/p%03d.jpg','-ss',f'{max(0,soff):.3f}','-i',snd,'-loop','1','-t',f'{T:.2f}','-i',f'/tmp/act/lab_{n}.png']
    au=f'[1:a]volume=-2.5dB,alimiter=limit=0.9,afade=t=in:d=0.08,afade=t=out:st={T-0.5:.2f}:d=0.5,apad[a]'
    if not ba:
        v=f'[0:v]trim=end_frame={N-s0},fps=30,tpad=stop_mode=clone:stop_duration=0.6[m];[2:v]format=rgba,fade=t=in:st=0:d=0.15:alpha=1,fade=t=out:st=2.0:d=0.3:alpha=1[l];[m][l]overlay=0:1150:shortest=0,format=yuv420p,fade=t=in:d=0.12,fade=t=out:st={T-0.2:.2f}:d=0.2[v]'
    else:
        old,ob,oe=q[4],float(q[5]),float(q[6]); st=max(0,ob-pre/fps); inp+=['-ss',f'{st:.3f}','-t',f'{oe-st:.3f}','-i',old,'-i','/tmp/act/lab_b.png','-i','/tmp/act/lab_n.png']
        v=f'[0:v]trim=end_frame={N-s0},fps=30,tpad=stop_mode=clone:stop_duration=0.6,scale=540:980[m];[3:v]fps=30,scale=540:980,setsar=1,tpad=stop_mode=clone:stop_duration=6,trim=duration={T:.2f}[u];color=0x121c33:s=1096x1090:r=30:d={T:.2f}[bg];[bg][u]overlay=0:90[x];[x][m]overlay=556:90[y];[4:v]scale=540:90[lb];[5:v]scale=540:90[ln];[y][lb]overlay=0:0[z];[z][ln]overlay=556:0[zz];[2:v]scale=540:90,format=rgba,fade=t=out:st=2.0:d=0.3:alpha=1[l];[zz][l]overlay=556:952,format=yuv420p,fade=t=in:d=0.12,fade=t=out:st={T-0.2:.2f}:d=0.2[v]'
    subprocess.run(['ffmpeg','-v','error','-y']+inp+['-filter_complex',v+';'+au,'-map','[v]','-map','[a]','-t',f'{T:.2f}','-r','30','-c:v','libx264','-crf','27','-preset','medium','-c:a','aac','-ar','48000','-ac','2','-b:a','128k',o],check=True); parts.append(o)
open('/tmp/act/tpb/l.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','/tmp/act/tpb/l.txt','-c','copy','-movflags','+faststart',out],check=True); print(out,os.path.getsize(out)//1000,'KB')
