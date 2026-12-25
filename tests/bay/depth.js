(()=>{const R=__finale.R,r=__g.renderer,sc=__g.scene,out=[];const D=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});
const W=768,H=512,rt=new THREE.WebGLRenderTarget(W,H);const hid=[];
sc.traverse(o=>{if(o.isPoints||o.isSprite||(o.material&&(Array.isArray(o.material)?o.material:[o.material]).some(m=>m.transparent&&!m.alphaTest))){if(o.visible){hid.push(o);o.visible=false}}});
let sled=null;sc.traverse(o=>{if(o.userData&&o.userData.sled)sled=o});
const om=sc.overrideMaterial;sc.overrideMaterial=D;const ob=sc.background;sc.background=null;const cc=new THREE.Color();r.getClearColor(cc);const ca=r.getClearAlpha();
const info=[];
for(let k=0;k<4;k++){const c=new THREE.PerspectiveCamera(24,W/H,20,6000);c.position.set(R.x,R.wy+1.5,R.z);const a=-0.7+k*0.6+0.0;c.lookAt(R.x-Math.cos(a)*100,R.wy+1.5+14,R.z-Math.sin(a)*100);c.updateMatrixWorld();c.layers.set(0);
r.setRenderTarget(rt);r.setClearColor(0xffffff,1);r.clear();r.render(sc,c);const b=new Uint8Array(W*H*4);r.readRenderTargetPixels(rt,0,0,W,H,b);
let s='';const CH=8192;for(let i=0;i<b.length;i+=CH)s+=String.fromCharCode.apply(null,b.subarray(i,i+CH));
out.push({a,m:Array.from(c.matrixWorld.elements),p:Array.from(c.projectionMatrixInverse.elements),d:btoa(s)});}
r.setRenderTarget(null);r.setClearColor(cc,ca);sc.overrideMaterial=om;sc.background=ob;hid.forEach(o=>o.visible=true);
return JSON.stringify({W,H,near:20,far:6000,R:[R.x,R.wy,R.z],out})})()
