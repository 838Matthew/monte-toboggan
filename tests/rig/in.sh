# in.sh DIR : the four riders of DIR into the game, with the numbers for riders.js
cd /tmp/kn; for n in ricardo tomas matilde agostinho; do cp $1/r_$n.bin /tmp/w63/descida/models/; done
python3 -I - $1 <<'E'
import re,sys
f='/tmp/w63/descida/riders.js'; s=open(f).read()
for n in ('ricardo','tomas','matilde','agostinho'):
    a,b=open(f'/tmp/kn/{sys.argv[1]}/ab_{n}.txt').read().split(); s,k=re.subn(n+r': \[\d+, \d+\]',f'{n}: [{a}, {b}]',s); assert k==1,(n,k)
open(f,'w').write(s); i=s.index('sofia: ['); print(s[i:i+140])
E
