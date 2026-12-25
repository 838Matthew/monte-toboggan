// loading bar on the opening screen, and the Rover that drives along the bottom of the home menu
(function () {
  // the wicker loading bar, a line of advice above it and how far along it is below
  const TIPS = ['Swipe up to push, down to brake', 'Hit the jumps straight for big air', 'Wicker breaks! Avoid the walls', 'Coins in the air are worth chasing', 'Every 10th level is a night festa', 'Collect stars to open the next district', 'Watch out for dogs, goats and cats!'];
  const ready = () => { const L = document.getElementById('load'); if (!L) return false; L.classList.add('v36'); const br = L.querySelector('.br'); if (br && !L.querySelector('.tip')) { const bg0 = document.createElement('div'); bg0.className = 'bg0'; br.insertBefore(bg0, br.firstChild); const tip = document.createElement('div'); tip.className = 'tip'; br.parentNode.insertBefore(tip, br); let k = Math.floor(Math.random() * TIPS.length); const nx = () => { tip.style.opacity = 0; setTimeout(() => { tip.textContent = TIPS[k++ % TIPS.length]; tip.style.opacity = 1; }, 350); }; nx(); L._ti = setInterval(nx, 3600);
      const fb = L.querySelector('#ldb'); const pc = document.createElement('div'); pc.className = 'pc'; br.parentNode.insertBefore(pc, br.nextSibling); const mo = () => { const w = parseFloat(fb.style.width) || 0, v = w >= 100 ? 100 : Math.min(99, Math.max(0, Math.round((w - 4) / 0.95))); pc.textContent = v >= 100 ? 'Ready!' : (performance.now() > 40000 ? 'Slow connection, still loading… ' : 'Loading Funchal… ') + v + '%'; }; L._mi = setInterval(mo, 120); } return true; };
  if (!ready()) document.addEventListener('DOMContentLoaded', ready);
  // the bar stops ticking once the game is in
  let loaded = false; document.addEventListener('DOMContentLoaded', () => { const w = setInterval(() => { const L = document.getElementById('load'); if (L && !L.dataset.done) return; clearInterval(w); loaded = true; if (L) { clearInterval(L._ti); clearInterval(L._mi); } }, 150); });
  // v41: the owner's Rover drives along the bottom, pauses at the Garage button, then drives on; tap = horn
  let rvAdded = false; setInterval(() => { if (rvAdded) return; const hm = document.getElementById('hm'), g = document.querySelector('#hmNav button[data-go=gar]'); if (!hm || !g || !loaded) return; rvAdded = true;
    const r = document.createElement('div'); r.id = 'hmRover'; r.title = 'Rover 216 GSi'; r.innerHTML = '<div class="bd"></div>'; hm.appendChild(r);
    const vis = () => document.body.classList.contains('hm') && hm.dataset.sec === 'home' && !document.hidden;
    const go = (a, b, ms, ez, done) => { r.classList.add('drv'); const an = r.animate([{ transform: `translateX(${a}px)` }, { transform: `translateX(${b}px)` }], { duration: ms, easing: ez, fill: 'forwards' }); an.onfinish = () => { r.classList.remove('drv'); done(); }; };
    const cycle = () => { if (!vis()) return setTimeout(cycle, 1500); const rw = r.offsetWidth, gr = g.getBoundingClientRect(), park = Math.round(gr.left + gr.width / 2 - rw / 2);
      go(innerWidth + 20, park, 2300, 'cubic-bezier(.2,.65,.3,1)', () => setTimeout(() => { if (!vis()) return setTimeout(cycle, 1500); go(park, -rw - 40, 3200, 'cubic-bezier(.5,0,.75,.55)', () => setTimeout(cycle, 6500)); }, 4200)); };
    r.style.transform = `translateX(${innerWidth + 20}px)`; setTimeout(cycle, 900);
    r.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); r.classList.remove('hk'); void r.offsetWidth; r.classList.add('hk');
      try { const A = window.__AC || (window.__AC = new (window.AudioContext || window.webkitAudioContext)()); const t = A.currentTime; [0, 0.24].forEach((d, i) => [392, 494].forEach((f) => { const o = A.createOscillator(), g = A.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.09, t + d + 0.02); g.gain.setValueAtTime(0.09, t + d + (i ? 0.3 : 0.15)); g.gain.exponentialRampToValueAtTime(0.0001, t + d + (i ? 0.34 : 0.19)); o.connect(g).connect(A.destination); o.start(t + d); o.stop(t + d + 0.4); })); } catch (er) {} }, true);
  }, 400);
})();
