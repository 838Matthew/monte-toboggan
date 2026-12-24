// v36 painted opening scene: shared by the loading screen and the home menu
(function () {
  const h = new Date().getHours(), night = /tod=night/.test(location.hash) || h >= 19 || h < 7;
  const S = document.createElement('div'); S.id = 'scn'; if (night) S.className = 'night';
  const P = (n) => 'ui/lg_p' + n + '.webp';
  let html = '<div class="L sky"></div>';
  [[1, 9, 46, 0], [2, 22, 70, -30], [3, 4, 58, -14], [1, 15, 90, -50]].forEach(([k, top, dur, del]) => { html += `<div class="cl" style="background-image:url(ui/op_cloud${k}.webp);top:${top}%;width:${30 + k * 9}vw;aspect-ratio:${k == 1 ? 1.55 : k == 2 ? 1.98 : 1.74};animation-duration:${dur}s;animation-delay:${del}s"></div>`; });
  html += '<div class="L bay"></div>';
  html += '<div class="gl" style="top:24%"><b></b><b></b></div><div class="gl" style="top:30%;animation-delay:-7s;animation-duration:21s;width:7vw"><b></b><b></b></div>';
  html += '<div class="L town"></div><div class="L church"></div><div class="L nite"></div><div class="rail"><div class="cab"><i></i></div></div><div class="L fg sway"></div>';
  for (let i = 0; i < 7; i++) html += `<div class="pt" style="left:${15 + Math.random() * 85}%;background-image:url(${P(1 + (i % 11))});animation-duration:${7 + Math.random() * 6}s;animation-delay:${2 + i * 1.6}s"></div>`;
  html += '<div class="tob"></div>';
  html += '<div class="lg"><div class="bst"></div><div class="brd"><b>MONTE</b><span>TOBOGGAN RUN</span><div class="hat"></div></div><div class="rb"><span>FUNCHAL · MADEIRA</span></div></div>';
  S.innerHTML = html; /* v57: the old painted scene is never added to the page */
  const tob = S.querySelector('.tob');
  let tobA = null;
  function tobSpot() { const c = document.getElementById('hmCrs'); const tw = tob.offsetWidth, th = tob.offsetHeight; const ct = c ? c.getBoundingClientRect().top : innerHeight * 0.6; return [(innerWidth - tw) / 2, Math.max(innerHeight * 0.28, ct - th + 6)]; }
  function arrive() { if (tobA) tobA.cancel(); tob.classList.remove('go', 'idle'); tob.classList.add('hm'); tob.style.translate = '0px 0px'; tob.style.opacity = 1; void tob.offsetWidth;
    const [x, y] = tobSpot(), W = innerWidth;
    tobA = tob.animate([{ transform: `translate(${W + 30}px,${y - 70}px) rotate(-9deg) scale(.7)` }, { offset: .62, transform: `translate(${x - 14}px,${y + 8}px) rotate(3.5deg) scale(1.04)`, easing: 'ease-in-out' }, { offset: .8, transform: `translate(${x + 5}px,${y - 4}px) rotate(-1.8deg) scale(.99)`, easing: 'ease-in-out' }, { offset: .92, transform: `translate(${x - 1}px,${y + 1}px) rotate(.5deg) scale(1)` }, { transform: `translate(${x}px,${y}px) rotate(0deg) scale(1)` }], { duration: 1900, easing: 'cubic-bezier(.2,.75,.3,1)', fill: 'forwards' });
    tobA.onfinish = () => { tob.style.translate = x + 'px ' + y + 'px'; tobA.cancel(); tobA = null; tob.classList.add('idle'); };
    trail(); }
  addEventListener('resize', () => { if (tob.classList.contains('idle')) { const [x, y] = tobSpot(); tob.style.translate = x + 'px ' + y + 'px'; } });
  function whoosh() { if (S.classList.contains('home')) return arrive(); tob.classList.remove('go'); void tob.offsetWidth; tob.classList.add('go'); trail(); }
  function trail() {
    // petal trail
    for (let i = 0; i < 9; i++) setTimeout(() => { const p = document.createElement('div'); p.className = 'tp'; p.style.backgroundImage = `url(${P(1 + Math.floor(Math.random() * 11))})`; const r = tob.getBoundingClientRect(); p.style.left = (r.left + r.width * 0.8) + 'px'; p.style.top = (r.top + r.height * (0.3 + Math.random() * 0.5)) + 'px'; S.appendChild(p);
      p.animate([{ opacity: 1, transform: 'translate(0,0) rotate(0)' }, { opacity: 0, transform: `translate(${40 + Math.random() * 90}px,${-30 + Math.random() * 120}px) rotate(${Math.random() * 500}deg)` }], { duration: 1300, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => p.remove(); }, 500 + i * 170);
  }
  setTimeout(whoosh, 3000); setInterval(() => { if (S.isConnected && !document.hidden && !S.classList.contains('home')) whoosh(); }, 19000);
  // loading bar: toboggan rider + rotating tips
  const TIPS = ['Swipe up to push, down to brake', 'Hit the jumps straight for big air', 'Wicker breaks! Avoid the walls', 'Coins in the air are worth chasing', 'Every 10th level is a night festa', 'Collect stars to open the next district', 'Watch out for dogs, goats and cats!'];
  const ready = () => { const L = document.getElementById('load'); if (!L) return false; L.classList.add('v36'); const br = L.querySelector('.br'); if (br && !L.querySelector('.tb')) { const bg0 = document.createElement('div'); bg0.className = 'bg0'; br.insertBefore(bg0, br.firstChild); const tb = document.createElement('div'); tb.className = 'tb'; tb.innerHTML = '<div class=c></div><div class=t></div>'; br.appendChild(tb); const tip = document.createElement('div'); tip.className = 'tip'; br.parentNode.insertBefore(tip, br); let k = Math.floor(Math.random() * TIPS.length); const nx = () => { tip.style.opacity = 0; setTimeout(() => { tip.textContent = TIPS[k++ % TIPS.length]; tip.style.opacity = 1; }, 350); }; nx(); L._ti = setInterval(nx, 3600);
      const fb = L.querySelector('#ldb'); const pc = document.createElement('div'); pc.className = 'pc'; br.parentNode.insertBefore(pc, br.nextSibling); const mo = () => { tb.style.left = (fb.offsetLeft + fb.offsetWidth - 40) + 'px'; const w = parseFloat(fb.style.width) || 0, v = w >= 100 ? 100 : Math.min(99, Math.max(0, Math.round((w - 6) / 0.9))); pc.textContent = v >= 100 ? 'Ready!' : (performance.now() > 40000 ? 'Slow connection, still loading… ' : 'Loading Funchal… ') + v + '%'; }; L._mi = setInterval(mo, 120); } return true; };
  if (!ready()) document.addEventListener('DOMContentLoaded', ready);
  // after loading: logo up, scene behind the menu; hidden during play
  let loaded = false, wasHome = null, dr = false; document.addEventListener('DOMContentLoaded', () => { dr = true; });
  setInterval(() => {
    const L = document.getElementById('load');
    if (!dr) return; if (!loaded && (!L || L.dataset.done)) { loaded = true; if (L) { clearInterval(L._ti); clearInterval(L._mi); } S.classList.add('home'); setTimeout(whoosh, 350); }
    if (!loaded) return;
    const home = document.body.classList.contains('hm'), hm = document.getElementById('hm'), sec = hm && hm.dataset.sec;
    S.classList.toggle('off', !home || sec === 'ward' || sec === 'gar'); S.classList.toggle('sec', !!sec && sec !== 'home');
    if (home && wasHome === false) setTimeout(whoosh, 500);
    wasHome = home;
  }, 150);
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
  window.__whoosh = whoosh;
})();
