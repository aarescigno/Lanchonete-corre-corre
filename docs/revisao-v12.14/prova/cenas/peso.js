// ms por quadro de cada cena (drawAbertura + flush com getImageData de 1 px), no Chromium com a CPU 4x mais lenta e a tela do celular deitado (dsf 3)
const nav = require('./nav.js');
const [k, w, h, dsf] = [4, 844, 390, 3];
(async () => { const { b, ctx, pg } = await nav({ w, h, dsf, toque:true }); const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate:k });
  const r = await pg.evaluate(() => { const L = window.__lcc, cv = document.getElementById('c'); L.DEV.on = true; const out = ['canvas ' + cv.width + 'x' + cv.height], c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const x = c.getContext('2d');
    window.requestAnimationFrame = () => 0;
    const mede = (ab, i, p) => { ab.i = i; ab.t = ab.cenas[i].t * p; ab.tm = 10 + ab.t; const v = []; for (let n = 0; n < 5; n++){ const t0 = performance.now(); x.setTransform(c.width / L.TW, 0, 0, c.height / 600, 0, 0); L.drawAbertura(x, ab); x.getImageData(0, 0, 1, 1); v.push(performance.now() - t0); } v.sort((a, b) => a - b); return v[2]; };
    const roda = (n, ab) => ab.cenas.forEach((cn, i) => { const m = [0.1, 0.35, 0.6, 0.85, 1 - 0.25 / cn.t].map(p => +mede(ab, i, p).toFixed(0)); out.push([n + ' ' + cn.id, m.slice(0, 4).join(' '), 'troca ' + m[4]]); });
    roda('ab', new L.Abertura('menu', false, L.ABERTURA)); roda('fin', new L.Abertura('menu', false, L.FINAL, { est:3, creditos:true })); return out; });
  console.log(r.map(l => Array.isArray(l) ? l[0].padEnd(16) + l[1].padEnd(22) + l[2] : l).join('\n')); await b.close(); })();
