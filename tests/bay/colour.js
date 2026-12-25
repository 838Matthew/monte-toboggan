(()=>{const R=__finale.R,r=__g.renderer,sc=__g.scene,out=[];const W=768,H=512,rt=new THREE.WebGLRenderTarget(W,H);rt.texture.encoding=THREE.sRGBEncoding;
for(let k=0;k<4;k++){const c=new THREE.PerspectiveCamera(24,W/H,20,6000);c.position.set(R.x,R.wy+1.5,R.z);const a=-0.7+k*0.6;c.lookAt(R.x-Math.cos(a)*100,R.wy+1.5+14,R.z-Math.sin(a)*100);c.updateMatrixWorld();c.layers.set(0);
r.setRenderTarget(rt);r.clear();r.render(sc,c);const b=new Uint8Array(W*H*4);r.readRenderTargetPixels(rt,0,0,W,H,b);let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));out.push(btoa(s));}
r.setRenderTarget(null);return JSON.stringify(out)})()
