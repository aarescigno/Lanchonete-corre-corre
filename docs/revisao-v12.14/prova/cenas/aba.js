// a aba escondida durante a abertura: a imagem para (o navegador não chama o rAF) e o som?
const nav = require('./nav.js');
(async () => { const { b, pg } = await nav({}); await pg.click('#btn-historia'); await pg.waitForTimeout(1000);
  const S = () => pg.evaluate(() => { const a = window.__lcc.aberturaAtual(), x = window.__lcc.Sfx.ctx; return { cena:a.cena.id, t:+a.t.toFixed(2), som:x.state, relogio:+x.currentTime.toFixed(2) }; });
  console.log('antes', await S());
  await pg.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable:true, get:() => true }); window.__raf = window.requestAnimationFrame; window.__fila = null; window.requestAnimationFrame = f => { window.__fila = f; return 0; }; document.dispatchEvent(new Event('visibilitychange')); });
  await pg.waitForTimeout(5000); console.log('5 s escondida', await S());
  await pg.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable:true, get:() => false }); window.requestAnimationFrame = window.__raf; document.dispatchEvent(new Event('visibilitychange')); window.__raf(window.__fila); });
  await pg.waitForTimeout(500); console.log('de volta', await S()); await b.close(); })();
