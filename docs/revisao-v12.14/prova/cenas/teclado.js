const nav = require('./nav.js');
(async () => { const { b, pg, errs } = await nav({});
  const cena = () => pg.evaluate(() => { const a = window.__lcc.aberturaAtual(); return (a ? a.i + ':' + a.cena.id : 'fora') + ' foco=' + (document.activeElement.id || document.activeElement.tagName); });
  await pg.click('#btn-historia'); await pg.waitForTimeout(200); console.log('abriu', await cena());
  for (const k of ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft']){ await pg.keyboard.press(k); await pg.waitForTimeout(100); console.log(k, '→', await cena()); }
  await pg.click('#btn-ab-voltar'); await pg.waitForTimeout(100); console.log('clique em Voltar →', await cena());
  for (const k of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'Enter']){ await pg.keyboard.press(k); await pg.waitForTimeout(100); console.log(k, '→', await cena()); }
  // conversa: mesma coisa com o Pular? (ele fecha a conversa, então o foco não fica nele)
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(100); console.log('Esc →', await cena());
  // som: o contexto nasce suspenso na abertura automática? a tecla acorda?
  console.log(errs); await b.close();
  const n2 = await nav({ abertura:false }); const S = () => n2.pg.evaluate(() => { const a = window.__lcc.aberturaAtual(); const x = window.__lcc.Sfx && window.__lcc.Sfx.ctx; return (a ? a.i + ':' + a.cena.id : 'fora') + ' som=' + (x ? x.state + ' ' + x.currentTime.toFixed(2) : 'sem ctx exposto'); });
  console.log('abertura automática:', await S()); await n2.pg.keyboard.press('ArrowRight'); await n2.pg.waitForTimeout(600); console.log('seta direita:', await S());
  await n2.pg.click('#btn-ab-voltar'); await n2.pg.waitForTimeout(600); console.log('Voltar (clique):', await S());
  await n2.pg.mouse.click(400, 300); await n2.pg.waitForTimeout(600); console.log('toque no canvas:', await S()); await n2.b.close(); })();
