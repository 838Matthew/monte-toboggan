// v44 home: painted key art, typographic logo, gold motes, staged entrance
(function () {
  const h = new Date().getHours(); if (/tod=night/.test(location.hash) || h >= 19 || h < 7) document.documentElement.classList.add('n44');
  const add = () => { const hm = document.getElementById('hm'); if (!hm || document.getElementById('k44')) return !!hm; if (document.documentElement.classList.contains('n44')) document.body.classList.add('n44');
    const k = document.createElement('div'); k.id = 'k44';
    k.innerHTML = '<div class="lgo"><i class="hat"></i><h1>' + 'MONTE'.split('').map((c, i) => `<span style="animation-delay:${0.25 + i * 0.09}s">${c}</span>`).join('') + '</h1><p class="sub">TOBOGGAN RUN</p><div class="rl"><em></em><span>Funchal · Madeira</span><em></em></div><div class="shn"></div></div>';
    const sh = document.getElementById('hmShade'); hm.insertBefore(k, sh ? sh.nextSibling : hm.firstChild);
    for (let i = 0; i < 14; i++) { const m = document.createElement('i'); m.className = 'mote'; m.style.cssText = `left:${Math.random() * 100}%;top:${30 + Math.random() * 45}%;animation-duration:${7 + Math.random() * 7}s;animation-delay:${Math.random() * 8}s;--dx:${(Math.random() - 0.5) * 80}px;transform:scale(${0.5 + Math.random()})`; hm.insertBefore(m, k); }
    return true; };
  const t = setInterval(() => { if (add()) clearInterval(t); }, 200);
})();
