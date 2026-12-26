/* press.js: every button answers the finger at once. A phone shows a pressed button only while the finger is down, and a quick tap is over before anything can be seen;
   so the button stays pressed for a good tenth of a second. In a list that can be pushed along it waits a moment first: whoever scrolls does not press. */
(() => { let q = null, t = 0, w = 0; const on = () => { clearTimeout(w); w = 0; if (q) { q.classList.add('pr'); t = performance.now(); } }, off = (el, ms) => setTimeout(() => { if (q !== el) el.classList.remove('pr'); }, ms);
  addEventListener('pointerdown', (e) => { const b = e.target.closest && e.target.closest('button,.tap'); if (q) { const o = q; q = null; clearTimeout(w); off(o, 0); } if (!b || b.disabled) return; q = b; if (b.closest('#shRow,#mpS,#setRows,#shTabs')) w = setTimeout(on, 70); else on(); }, { capture: true, passive: true });
  addEventListener('pointerup', () => { if (!q) return; if (w) on(); const o = q; q = null; off(o, Math.max(30, 140 - (performance.now() - t))); }, { capture: true, passive: true });
  addEventListener('pointercancel', () => { if (!q) return; clearTimeout(w); w = 0; const o = q; q = null; off(o, 0); }, { capture: true, passive: true });
  document.addEventListener('touchstart', () => {}, { passive: true }); /* without a listener an iPhone does not show :active at all */ })();
