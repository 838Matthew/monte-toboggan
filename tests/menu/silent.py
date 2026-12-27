import re
s=open('/tmp/kt/serve.js').read()
s=s.replace("let c={down:0,","let c={hush:0,down:0,").replace("if(c.slow)await","if(c.hush>0&&q.url.includes('?h=')===false&&/\\.(webp|mp3|bin)/.test(q.url)){c.hush--;const z=fs.readFileSync(f);r.writeHead(200,{'Content-Type':'application/octet-stream','Content-Length':z.length});r.write(z.slice(0,z.length>>1));return} if(c.slow)await",1)
open('/tmp/kt/serve2.js','w').write(s)
