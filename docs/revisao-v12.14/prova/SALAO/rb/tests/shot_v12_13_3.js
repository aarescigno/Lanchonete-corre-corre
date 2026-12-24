// capturas da v12.13.3 em ../capturas/v12_13_3 (CA10): o balcão de drinks da Avenida com 4 copos e, na lojinha, o cartão do Balcão (Melhorias) e o do curso de festa (Anselmo). Confira ampliando (PIL) e apague. Uso: node shot_v12_13_3.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'capturas', 'v12_13_3'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(__dirname, 'wrapped.html'); fs.writeFileSync(W, html);
const SV = 'dia:50,maxDay:50,bank:99999,cap:6,up:{tenis:true,balcaoDrinks:true},equipe:{tonhao:2,dani:3,joca:3,cami:2,anselmo:2},libera:{joca:2,confeitaria:2,cami:2,anselmo:2},salao:{ponto:"avenida"}';
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport:{ width:1220, height:650 }, deviceScaleFactor:2 });
  await ctx.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}");
  const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(String(e.stack).split('\n').slice(0, 3).join(' <- ')));
  await pg.goto('file://' + W); await pg.waitForTimeout(400);
  let r = await pg.evaluate('(()=>{try{document.querySelectorAll(".ov").forEach(o=>o.classList.remove("show"));const g=window.__game,L=window.__lcc;g.mode="carreira";g.save=L.normSave({' + SV + '});g.up=g.save.up;g.tablesKey="";g.buildTables();g.startDay(50);g.begin();g.update=function(){};g.drinkPronto=[{id:"por"},{id:"brisa"},{id:"esmeralda"},{id:"por"}];return ""}catch(e){return String(e.stack)}})()');
  if (r) console.log('prep', r);
  await pg.waitForTimeout(400); await pg.screenshot({ path:path.join(OUT, 'salao.png') });
  for (const [nome, tab, grupo] of [['melhorias','melhorias','lanchonete'],['anselmo','anselmo','equipe']]) {
    await pg.goto('file://' + W); await pg.waitForTimeout(400);
    r = await pg.evaluate('(()=>{try{const g=window.__game,L=window.__lcc;g.mode="carreira";g.save=L.normSave({' + SV.replace('balcaoDrinks:true','') + '});g.up=g.save.up;g.goShop(50);L.setShopGrupo("' + grupo + '");L.setShopTab("' + tab + '");return ""}catch(e){return String(e.stack)}})()');
    if (r) console.log('prep loja', r);
    await pg.waitForTimeout(400); await pg.screenshot({ path:path.join(OUT, nome + '.png') });
  }
  console.log(errs.length ? 'ERROS: ' + errs.join(' | ') : 'sem erros de página; capturas em ' + OUT); await b.close(); fs.unlinkSync(W);
})();
