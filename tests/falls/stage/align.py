# where the blow is in each recording: from all the cues, not only the first (the first pictures of a sketch can be slow)
import json,statistics as st
Q=json.loads(open('/tmp/act/cues.json').read()); Q=json.loads(Q) if isinstance(Q,str) else Q
for n in 'perfect waltz banana house bay palm cliff shift gone golo'.split():
    d=json.loads(open(f'/tmp/act/snd/{n}.log').read().strip().split('\n')[-1]); C=d['cue']; q=Q[n]
    dif=[(round(c[1]-1000*k[1]),c[0]) for c,k in zip(C,q) if c[0]==k[0]]
    late=[x[0] for x in dif[2:]]; m=st.median(late); print(n,'n',len(late),'tc',round(d['tc']),'zero',round(m),'spread',min(late),max(late),'first',dif[0][0],'last',dif[-1][0],'n',len(C),len(q),'-> use',round(m-130))
