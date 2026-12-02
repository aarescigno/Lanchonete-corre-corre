// capturas da v12.13.1 em ../capturas/v12_13_1 (CA13): o cardapinho nas mesas e o Compactador com a lixeira cheia (área industrial), a campainha no passe e o Ar na parede (Avenida e Terraço) e os 4 ícones nas Melhorias (modo dev). Confira ampliando (PIL) e apague. Uso: node shot_v12_13_1.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'capturas', 'v12_13_1'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(__dirname, 'wrapped.html'); fs.writeFileSync(W, html);
const CENAS = {
  industrial: { dia:35, up:"{triturador:true,cardMesa:true,compactador:true}", lixo:9 },
  avenida: { dia:50, up:"{ventilador:true,cardMesa:true,compactador:true,triturador:true,campainha:true,arcond:true}", lixo:3, prato:true },
  terraco: { dia:65, up:"{ventilador:true,cardMesa:true,compactador:true,triturador:true,campainha:true,arcond:true}", lixo:3, prato:true }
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
      'g.trash=' + c.lixo + ';g.bia.x=450;g.bia.y=330;' +
      'const t1=g.tables[0],t2=g.tables[1];const a=g.spawn({type:"casal",color:0});g.seatGroup(a,t1);a.setState("reading");' +
      (c.prato ? 'g.kitchen.plates[0]={id:1,table:2,group:null,dish:"pf",slot:0,age:2,crit:false,q:4,vip:false};g.kitchen.campT=0.1;' : '') + 'return ""}catch(e){return String(e.stack)}})()');
    if (r) console.log('prep', nome, r);
    await pg.waitForTimeout(300);
    await pg.screenshot({ path:path.join(OUT, nome + '.png') });
  }
  await pg.goto('file://' + W); await pg.waitForTimeout(400);
  const r = await pg.evaluate('(()=>{try{const g=window.__game,L=window.__lcc;g.setDev(true);g.mode="carreira";g.save=L.normSave({dia:65,maxDay:65,bank:99999,salao:{ponto:"terraco"}});g.up=g.save.up;g.goShop(65);L.setShopTab("melhorias");return ""}catch(e){return String(e.stack)}})()');
  if (r) console.log('prep loja', r);
  await pg.waitForTimeout(400); await pg.screenshot({ path:path.join(OUT, 'loja.png') });
  console.log(errs.length ? 'ERROS: ' + errs.join(' | ') : 'sem erros de página; capturas em ' + OUT); await b.close(); fs.unlinkSync(W);
})();
