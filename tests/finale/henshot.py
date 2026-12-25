import subprocess,json,base64,io,sys
from PIL import Image
def ev(js):
    r=subprocess.run(['curl','-s','-m','90','-X','POST','localhost:8798/eval','--data-binary',js],capture_output=True,text=True).stdout
    try: return json.loads(r)
    except Exception: print(r[:500]); sys.exit()
views=json.loads(sys.argv[1]); out=sys.argv[2]
q=json.loads(ev("""(async()=>{const c=__cam,V=c.position.constructor;const O=[];const im=__hens.im,e=im.instanceMatrix.array;const P=[];for(let i=0;i<im.count;i++)P.push(new V(e[i*16+12],e[i*16+13],e[i*16+14]));const m=P.reduce((a,b)=>a.add(b.clone().multiplyScalar(1/P.length)),new V());const s=__sled.position.clone();const d=s.sub(m).setY(0).normalize();c.clearViewOffset&&c.clearViewOffset();const f=c.fov;for(const [a,h,r,fv] of %s){const x=d.x*Math.cos(a)-d.z*Math.sin(a),z=d.x*Math.sin(a)+d.z*Math.cos(a);c.position.set(m.x+x*r,m.y+h,m.z+z*r);c.fov=fv;c.updateProjectionMatrix();c.lookAt(m.x,m.y+.18,m.z);c.updateMatrixWorld();for(let k=0;k<2;k++)__FX.draw();O.push(document.querySelector('canvas#c').toDataURL('image/jpeg',.92));}c.fov=f;c.updateProjectionMatrix();return JSON.stringify(O)})()"""%json.dumps(views)))
L=[Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))) for u in q]; W,H=L[0].size; o=Image.new('RGB',(W*len(L),900)); [o.paste(i.crop((0,400,W,1300)),(k*W,0)) for k,i in enumerate(L)]; o.save(out)
