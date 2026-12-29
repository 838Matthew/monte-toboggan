/* (c) 2026 Monte Toboggan Run. All rights reserved. */
(()=>{let E=null;try{E=localStorage.getItem('mtLang');}catch(V){}
if(E!=='pt'&&E!=='en')E=/^pt\b/i.test((navigator.languages&&navigator.languages[0])||navigator.language||'')?'pt':'en';window.LANG=E;window.TR=(X)=>X;if(E==='pt'){document.documentElement.lang='pt-PT';const Z=((document.currentScript||{}).src||'').split('?')[1];document.write('<script src="ui/pt.js'+(Z?'?'+Z:'')+'"><\/script>');}})();
