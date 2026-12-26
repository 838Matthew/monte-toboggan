/* Settings, used like a finger would. node settings.js [BASE]
   Every switch and choice is tapped twice: what is kept must change and change back, and the switch must show it. The text must fit the card, also on a short screen, the last row must be reachable,
   and after a ride the card "How it runs here" must show it. */
const { chromium } = require('playwright'), BASE = process.argv[2] || 'http://localhost:8790/descida/';
const Z = (ms) => new Promise((r) => setTimeout(r, ms)), bad = []; let n = 0;
const ARGS = ['--no-sandbox', '--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

async function fits(p, w, h) { /* nothing outside the screen, no word cut off */
  bad.push(...await p.evaluate(([w, h]) => { const c = document.getElementById('setC').getBoundingClientRect(), o = [];
    if (c.left < 0 || c.right > w + 1 || c.top < 0 || c.bottom > h + 1) o.push(w + ' x ' + h + ': the card is larger than the screen');
    for (const e of document.querySelectorAll('#setC b,#setC small,#setC h2,#setC .sg button')) if (e.scrollWidth > e.clientWidth + 1) o.push(w + ' x ' + h + ': cut off: ' + e.textContent);
    return o; }, [w, h])); }

async function tapAll(p) { for (const k of ['mtSC', 'mtSJ', 'mtSD', 'mtSM', 'mtSF', 'mtFx', 'mtCheat']) {
  const get = () => p.evaluate((k) => localStorage.getItem(k) || '0', k), a = await get(), sw = await p.$('.sr[data-k=' + k + ']');
  if (sw) { const s0 = await sw.getAttribute('aria-checked'); await sw.tap(); const v1 = await get(), s1 = await sw.getAttribute('aria-checked'); await sw.tap(); const v2 = await get(); n += 2; if (v1 === a || v2 !== a || s1 === s0) bad.push(k + ': ' + [a, v1, v2, s0, s1]); continue; }
  const q = await p.$$('.sg button[data-k=' + k + ']'), on = await p.$('.sg button.on[data-k=' + k + ']');
  for (const x of q) { await x.tap(); n++; if (await get() !== await x.getAttribute('data-v') || (await p.$$('.sg button.on[data-k=' + k + ']')).length !== 1) bad.push(k + ': choice not kept'); }
  await on.tap(); n++; if (await get() !== a) bad.push(k + ': not back'); } }

async function main() {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ARGS }), p = await (await b.newContext({ viewport: { width: 440, height: 798 }, hasTouch: true, isMobile: true })).newPage();
  p.on('pageerror', (e) => bad.push('error: ' + e.message)); await p.goto(BASE + '#unl=1');
  for (let i = 0; i < 400; i++) { if (await p.evaluate(() => !!(window.__dbg && __dbg.S.home && !document.getElementById('load') && window.__go))) break; await Z(250); }
  await p.evaluate(() => { document.getElementById('sc').style.display = 'none'; window.__nodraw = true; }); await Z(600);
  for (const [w, h] of [[440, 798], [375, 560], [844, 390], [820, 1180]]) {
    await p.setViewportSize({ width: w, height: h }); await Z(400); await p.tap('#setBtn'); await Z(600); await fits(p, w, h); if (w === 440) await tapAll(p);
    await p.evaluate(() => { document.getElementById('setRows').scrollTop = 9999; }); await Z(150); await p.tap('[data-to=rep]'); await Z(200);
    const t = await p.evaluate(() => [document.querySelector('#setC h2').textContent, document.getElementById('setRows').textContent]); if (t[0] !== 'How it runs here' || !/Ride one level/.test(t[1])) bad.push('report before a ride: ' + t.join(' / '));
    await p.tap('#setBk'); await Z(100); await p.tap('#setX'); await Z(500); n += 4; if (await p.evaluate(() => getComputedStyle(document.getElementById('setP')).visibility) !== 'hidden') bad.push(w + ' x ' + h + ': does not close'); }
  await p.setViewportSize({ width: 440, height: 798 });
  const L = await p.evaluate(async () => { const Z = (ms) => new Promise((r) => setTimeout(r, ms)), S = __dbg.S; __play(3); for (let i = 0; i < 100 && S.state !== 'intro'; i++) await Z(50); S.auto = true; S.state = 'run'; S.introT = 9; await Z(9000); S.home = true; S.state = 'ready'; await Z(800); return [window.__rep.list(), localStorage.mtLoadT]; });
  if (L[0].length !== 1 || L[0][0][0] !== 4 || !(L[0][0][1] > 240) || !(+L[1] > 0)) bad.push('ride not noted: ' + JSON.stringify(L)); else console.log('ride noted', JSON.stringify(L));
  console.log(n + ' taps, ' + bad.length + ' faults'); bad.forEach((x) => console.log('  ' + x)); await b.close(); process.exit(bad.length ? 1 : 0); }
main();
