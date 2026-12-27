import subprocess,sys,json,numpy as np
A='/tmp/w63/descida/'
import glob,os
def au(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','8000','-f','s16le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.int16).astype(np.float32)/32768
F=dict(perfect=('f1',1.675),waltz=('f2',.186),banana=('f3',1.9),bay=('f5',1.48),cliff=('f7',.36))
root=[p for p in glob.glob(A+'**/f1.mp3',recursive=True)][0].replace('f1.mp3','')
for n in sys.argv[1:]:
    f,at=F[n]; a=au(f'/tmp/act/snd/{n}.webm'); b=au(root+f+'.mp3')
    N=1<<int(np.ceil(np.log2(len(a)+len(b)))); hp=lambda x: np.diff(x,prepend=0)
    c=np.fft.irfft(np.fft.rfft(hp(a),N)*np.conj(np.fft.rfft(hp(b),N)),N); k=int(np.argmax(np.abs(c))); k=k-N if k>N//2 else k
    s=json.loads(open(f'/tmp/act/snd/{n}.log').read().strip().split('\n')[-1])['cue']; z=np.median([q[1]/1000-q[2] for q in s if q[2]>.3])
    pk=abs(c[k])/np.sqrt((hp(a)**2).sum()*(hp(b)**2).sum())
    print(n,'music starts in recording at',round(k/8000,3),'sketch time',round(k/8000-z,3),'wanted',at,'match',round(float(pk),2))
