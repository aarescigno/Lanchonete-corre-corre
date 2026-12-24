// v12.14.6, CA10 (o que se vê; spec: docs/spec-v12.14.6.md): o aviso de virar no Chromium de verdade, com hasTouch e isMobile.
// Em pé (390×844, 320×640, 768×1024), com e sem o botão, e o mesmo jogo deitado; confere também a regra 1 no dia, na abertura e na lojinha.
// Capturas em ../capturas/v12_14_6 (ou em OUT): confira e apague.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = process.env.OUT || path.join(__dirname, '..', 'capturas', 'v12_14_6'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(OUT, 'wrapped_v1216.html'); fs.writeFileSync(W, html);
let falhas = 0, total = 0; const ok = (c, m) => { total++; if (!c) falhas++; console.log((c ? 'ok  : ' : 'FAIL: ') + m); };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const abre = async (vw, vh, opts) => { opts = opts || {};
    const ctx = await b.newContext({ viewport:{ width:vw, height:vh }, deviceScaleFactor:2, hasTouch:opts.toque !== false, isMobile:opts.toque !== false, reducedMotion:opts.rm ? 'reduce' : 'no-preference' });
    if (!opts.abertura) await ctx.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}");
    if (opts.semLock) await ctx.addInitScript("try{Object.defineProperty(screen.orientation,'lock',{value:undefined,configurable:true})}catch(e){}");
    if (opts.recusa) await ctx.addInitScript("try{Object.defineProperty(screen.orientation,'lock',{value:()=>Promise.reject(new Error('recusado')),configurable:true})}catch(e){}");
    const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(String(e.stack).split('\n').slice(0, 3).join(' <- '))); await pg.goto('file://' + W); await pg.evaluate('document.fonts.ready'); await pg.waitForTimeout(400); return pg; };
  const est = pg => pg.evaluate(`(()=>{const g=window.__game,v=id=>{const e=document.getElementById(id);return getComputedStyle(e).display!=='none'};
    return {girar:v('girar'),rotate:v('rotate'),inert:document.getElementById('stage').inert,state:g.state,clock:g.clock,botao:v('btn-girar'),dica:v('girar-dica'),foco:document.activeElement&&document.activeElement.id}})()`);
  const vira = async (pg, w, h) => { await pg.setViewportSize({ width:w, height:h }); await pg.waitForTimeout(350); };
  const foto = (pg, n) => pg.screenshot({ path:path.join(OUT, n + '.png') });

  // o aviso em pé, com e sem o botão, nos três tamanhos
  for (const [w, h] of [[390, 844], [320, 640], [768, 1024]]) for (const [tag, o] of [['botao', {}], ['dica', { semLock:true }]]){
    const pg = await abre(w, h, o), s = await est(pg);
    ok(s.girar && s.inert && !s.rotate && s.botao === (tag === 'botao') && s.dica === (tag === 'dica'), `${w}x${h} ${tag}: aviso ${JSON.stringify(s)}`);
    await foto(pg, `empe_${w}x${h}_${tag}`);
    await vira(pg, h, w); const d = await est(pg); ok(!d.girar && !d.inert, `${w}x${h} ${tag}: deitado, sem o aviso`);
    if (tag === 'botao') await foto(pg, `deitado_${h}x${w}`);
    await pg.context().close();
  }
  // no meio de um dia
  { const pg = await abre(844, 390);
    await pg.evaluate('(()=>{const g=window.__game; g.startDay(1); document.getElementById("btn-start").click();})()'); await pg.waitForTimeout(600);
    let s = await est(pg); ok(s.state === 'playing' && !s.girar, 'dia: rodando deitado');
    await vira(pg, 390, 844); const a = await est(pg); await pg.waitForTimeout(1200); const b2 = await est(pg);
    ok(a.girar && a.state === 'paused' && b2.clock === a.clock, `dia: em pé pausa e o relógio para (${a.clock} -> ${b2.clock})`);
    ok(a.foco === 'btn-girar', 'dia: o foco vai para o botão');
    await pg.keyboard.press('p'); await pg.keyboard.press('Escape'); ok((await est(pg)).state === 'paused', 'dia: o teclado não age');
    await foto(pg, 'dia_empe');
    await vira(pg, 844, 390); s = await est(pg); ok(!s.girar && !s.inert && s.state === 'paused', 'dia: ao virar, volta na pausa com o Continuar'); await foto(pg, 'dia_deitado_pausa');
    await pg.tap('#btn-resume'); await pg.waitForTimeout(500); ok((await est(pg)).state === 'playing', 'dia: o Continuar retoma');
    await pg.context().close(); }
  // na abertura
  { const pg = await abre(844, 390, { abertura:true });
    const q = () => pg.evaluate('(()=>{const a=window.__lcc.aberturaAtual(); return a?[a.i,a.tm]:null})()');
    await vira(pg, 390, 844); const a = await q(); await pg.waitForTimeout(1200); const c = await q();
    ok(a && c && a[0] === c[0] && a[1] === c[1], 'abertura: parada em pé ' + JSON.stringify([a, c]));
    await vira(pg, 844, 390); await pg.waitForTimeout(500); const d = await q(); ok(d && (d[0] > c[0] || d[1] > c[1]) && d[1] - c[1] < 1.2, 'abertura: segue ao virar, sem pular tempo ' + JSON.stringify(d)); await foto(pg, 'abertura_deitado');
    await pg.context().close(); }
  // na lojinha
  { const pg = await abre(844, 390);
    await pg.evaluate('(()=>{window.__game.goShop(2)})()'); await pg.waitForTimeout(400);
    await vira(pg, 390, 844); let s = await est(pg); ok(s.girar && s.inert && s.state === 'shop', 'lojinha: em pé, aviso por cima'); await foto(pg, 'lojinha_empe');
    await vira(pg, 844, 390); s = await est(pg); const vis = await pg.evaluate('document.getElementById("ov-shop").classList.contains("show")'); ok(!s.girar && s.state === 'shop' && vis, 'lojinha: ao virar, a mesma tela'); await foto(pg, 'lojinha_deitado');
    await pg.context().close(); }
  // o botão: tela cheia no toque (o headless aceita o lock mas não gira a tela); com o lock recusado, sai da tela cheia e sobra a dica
  { const pg = await abre(390, 844);
    await pg.tap('#btn-girar'); await pg.waitForTimeout(800); ok(await pg.evaluate('!!document.fullscreenElement'), 'botão: o toque põe em tela cheia'); await pg.context().close(); }
  { const pg = await abre(390, 844, { recusa:true });
    await pg.tap('#btn-girar'); await pg.waitForTimeout(800); const s = await est(pg), tc = await pg.evaluate('!!document.fullscreenElement');
    ok(!tc && !s.botao && s.dica, 'botão: lock recusado, sai da tela cheia, some e fica a dica ' + JSON.stringify([tc, s.botao, s.dica])); await foto(pg, 'recusado'); await pg.context().close(); }
  // movimento reduzido: o desenho fica parado e deitado
  { const pg = await abre(390, 844, { rm:true }); const t = await pg.evaluate('getComputedStyle(document.querySelector("#girar svg")).animationName + "|" + getComputedStyle(document.querySelector("#girar svg")).transform');
    ok(t.startsWith('none|matrix(') && t !== 'none|none', 'movimento reduzido: parado e deitado ' + t); await foto(pg, 'empe_rm'); await pg.context().close(); }
  // computador: a janela estreita segue como antes; o botão do modo dev mostra e fecha
  { const pg = await abre(390, 844, { toque:false }); let s = await est(pg); ok(!s.girar && s.rotate, 'computador em pé: só o aviso pequeno'); await pg.context().close(); }
  { const pg = await abre(1220, 700, { toque:false });
    await pg.evaluate('(()=>{const L=window.__lcc; L.DEV.on=true; L.DEV.real=true; L.DEV.aba="historia"; window.__game.setState("menu"); L.abrirDev();})()'); await pg.waitForTimeout(300);
    await pg.click('text=Ver o aviso de virar'); let s = await est(pg); ok(s.girar && s.inert, 'modo dev: o botão mostra o aviso'); await foto(pg, 'dev_aviso');
    await pg.mouse.click(30, 30); s = await est(pg); ok(!s.girar && !s.inert, 'modo dev: um toque fora do botão fecha'); await pg.context().close(); }

  console.log(errs.length ? 'ERROS: ' + errs.join(' | ') : 'sem erros de página'); console.log('shot_v12_14_6: ' + total + ' conferências, ' + falhas + ' falhas; capturas em ' + OUT);
  await b.close(); fs.unlinkSync(W); process.exit(falhas || errs.length ? 1 : 0);
})();
