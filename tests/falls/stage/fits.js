/* node fits.js "0,4,8" OUT : which falls fit at which cars, level by level */
const p = require('/tmp/pp/node_modules/puppeteer-core'), fs = require('fs'); (async () => { const [, , L, out] = process.argv, R = {};
  const b = await p.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 300000, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const c of L.split(',')) { const pg = await b.newPage(); await pg.setViewport({ width: 220, height: 399 }); await pg.evaluateOnNewDocument(() => { window.__nodraw = true; localStorage.mtCheat = '1'; localStorage.mtRA = '2'; localStorage.mtRB = '1'; });
    await pg.goto('http://localhost:8791/ride.html#auto,unl=1,pr=0.3,crs=' + c, { waitUntil: 'domcontentloaded' }).catch(() => 0); for (let i = 0; i < 400; i++) { if (await pg.evaluate('!document.getElementById("load")').catch(() => false)) break; await new Promise((r) => setTimeout(r, 200)); }
    await new Promise((r) => setTimeout(r, 600)); R[c] = await pg.evaluate(fs.readFileSync('/tmp/act/fitl.js', 'utf8')).catch((e) => String(e).slice(0, 200)); console.log(+c + 1, String(R[c]).replace(/\[([0-9,]*)\]/g, (m, q) => q ? q.split(',').length : 0)); await pg.close(); }
  await b.close(); })();
