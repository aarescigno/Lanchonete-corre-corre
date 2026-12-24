// capturas da v12.13 em ../capturas/v12_13 (CA17): a Bia com a bandeja larga, a pochete e os tênis (Avenida), o HUD das mãos, as luvas na pia (área industrial),
// a gravata-borboleta (Terraço) e os 5 ícones da seção Bia (modo dev). Confira ampliando (PIL) e apague. Uso: node shot_v12_13.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'capturas', 'v12_13'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(__dirname, 'wrapped.html'); fs.writeFileSync(W, html);
const CENAS = {
  avenida: { dia:50, up:"{tenis:true,corrida:true,bandeja:true,bandejaG:true,amortece:true,pochete:true,luvas:true}", maos:"[{kind:'dish',dish:'pf',q:3},{kind:'dish',dish:'pf',q:3},{kind:'dish',dish:'pf',q:3},{kind:'ticket',table:1},{kind:'ticket',table:2}]" },
  industrial: { dia:35, up:"{tenis:true,bandeja:true,luvas:true}", maos:"[]", lava:true },
  terraco: { dia:65, up:"{tenis:true,corrida:true,bandeja:true,bandejaG:true,amortece:true,pochete:true,luvas:true,gala:true}", maos:"[{kind:'coffee'},{kind:'coffee'}]" }
};
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport:{ width:1220, height:650 }, deviceScaleFactor:2 });
  await ctx.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}");
  const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(String(e.stack).split('\n').slice(0, 3).join(' <- ')));
  for (const [nome, c] of Object.entries(CENAS)) {
    await pg.goto('file://' + W); await pg.waitForTimeout(400);
    const r = await pg.evaluate('(()=>{try{document.querySelectorAll(".ov").forEach(o=>o.classList.remove("show"));const g=window.__game,L=window.__lcc;g.mode="carreira";' +
      'g.save=L.normSave({dia:' + c.dia + ',maxDay:' + c.dia + ',bank:99999,up:' + c.up + ',salao:{ponto:"' + nome + '"}});g.up=g.save.up;g.tablesKey="";g.buildTables();g.startDay(' + c.dia + ');g.begin();g.update=function(){};' +
      'g.bia.x=450;g.bia.y=330;g.bia.dir=1;g.bia.hands=' + c.maos + ';' + (c.lava ? 'g.kitchen.sinkN=2;g.bia.doing={type:"sink",wash:2};' : '') + 'return ""}catch(e){return String(e.stack)}})()');
    if (r) console.log('prep', nome, r);
    await pg.waitForTimeout(300);
    await pg.screenshot({ path:path.join(OUT, nome + '.png') });
  }
  // os ícones da seção Bia (modo dev)
  await pg.goto('file://' + W); await pg.waitForTimeout(400);
  const r = await pg.evaluate('(()=>{try{const g=window.__game,L=window.__lcc;g.setDev(true);g.mode="carreira";g.save=L.normSave({dia:65,maxDay:65,bank:99999,salao:{ponto:"terraco"}});g.up=g.save.up;g.goShop(65);L.setShopTab("bia");return ""}catch(e){return String(e.stack)}})()');
  if (r) console.log('prep loja', r);
  await pg.waitForTimeout(400); await pg.screenshot({ path:path.join(OUT, 'loja.png') });
  console.log(errs.length ? 'ERROS: ' + errs.join(' | ') : 'sem erros de página; capturas em ' + OUT); await b.close(); fs.unlinkSync(W);
})();
