// v46 home: logo + painting. v53: images are fetched with retries and handed to CSS as blob URLs, so a failed or purged load cannot leave the home screen blank.
(function(){
const add=()=>{const hm=document.getElementById('hm');if(!hm||document.getElementById('h46'))return !!hm;const d=document.createElement('div');d.id='h46';d.innerHTML='<div class="lg"></div><div class="fr"><i></i><u></u></div>';const a=document.getElementById('hmArt');hm.insertBefore(d,a?a.nextSibling:hm.firstChild);return true};
const t=setInterval(()=>{if(add())clearInterval(t)},200);
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
async function blobUrl(u){for(let i=0;i<6;i++){try{const r=await fetch(u+(i?'?r='+Date.now()+i:''),{cache:i?'reload':'default'});if(r.ok){const b=await r.blob();if(b.size>2000)return URL.createObjectURL(b)}}catch(_){}await sleep(600*(i+1))}return null}
async function run(){const root=document.documentElement;
 const night=()=>document.body&&document.body.classList.contains('n44');
 const logo=await blobUrl('ui/l46_logo.webp');if(logo)root.style.setProperty('--l46logo','url('+logo+')');
 const art=await blobUrl('ui/l46_'+(night()?'night':'day')+'.webp');if(art)root.style.setProperty('--l46art','url('+art+')');}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,300));else setTimeout(run,300);
})();
