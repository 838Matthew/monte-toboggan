import subprocess,os
p='/tmp/w63/descida/falls.js'; s=open(p).read(); i=s.index('/* ---------- 4. "Through the house"'); s=s[:i].rstrip()+"\n\n"+"\n\n".join(open('/tmp/au/'+f).read().rstrip() for f in ['window.js','bay.js','palm.js','cliff.js','shift.js','gone.js','golo.js'])+"\n"
open('/tmp/au/_f.js','w').write(s); r=subprocess.run(['node','-e',"new Function(require('fs').readFileSync('/tmp/au/_f.js','utf8'))"],capture_output=True,text=True)
if r.returncode: print(r.stderr[:600])
else: open(p+'.n','w').write(s); os.replace(p+'.n',p); print('ok',len(s))
