// capturas da v12.14 em ../capturas/v12_14 (CA11): as três fichas de música destacadas, a aba Cursos e a aba Luxo, no computador e no celular deitado. Confira e apague. Uso: node shot_v12_14.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'capturas', 'v12_14'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(__dirname, 'wrapped.html'); fs.writeFileSync(W, html);
const PREP = '(()=>{try{document.querySelectorAll(".ov").forEach(o=>o.classList.remove("show"));const g=window.__game,L=window.__lcc;g.mode="carreira";g.save=L.normSave({histV:1,capV:4,cap:14,dia:65,maxDay:65,bank:99999,v10:1,up:{tenis:true},equipe:{tonhao:2,dani:2,joca:2,cami:2,anselmo:2,lia:1},salao:{ponto:"terraco"},conversa:null,libera:{confeitaria:2,joca:2,cami:2,anselmo:2,lia:2}});g.up=g.save.up;g.tablesKey="";g.buildTables();g.goShop(65);';
const TELAS = { musica:'L.setShopGrupo("lanchonete");L.setShopTab("luxo");const c=[...document.querySelectorAll("#shop-grid .item")].find(x=>x.querySelector("b").textContent==="Música ao vivo");c.querySelector(".qm").click();',
  cursos:'["cardapio","dani","joca","cami","anselmo","lia"].forEach(s=>{L.setShopGrupo(s==="cardapio"?"lanchonete":"equipe");L.setShopTab(s)});L.abrirManual("k-pastel-terraco-1","menu");',
  luxo:'L.setShopGrupo("lanchonete");L.setShopTab("luxo");L.abrirManual("x-ikebana","menu");' };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [tam, vp] of [['pc', { width:1220, height:700 }], ['cel', { width:812, height:375 }]]){
    const ctx = await b.newContext({ viewport:vp, deviceScaleFactor:2 });
    await ctx.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}");
    const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(String(e.stack).split('\n').slice(0, 3).join(' <- ')));
    for (const [nome, js] of Object.entries(TELAS)){
      await pg.goto('file://' + W); await pg.waitForTimeout(400);
      const r = await pg.evaluate(PREP + js + 'return ""}catch(e){return String(e.stack)}})()'); if (r) console.log('prep', nome, r);
      await pg.waitForTimeout(400); await pg.screenshot({ path:path.join(OUT, nome + '_' + tam + '.png') });
    }
    await ctx.close();
  }
  console.log(errs.length ? 'ERROS: ' + errs.join(' | ') : 'sem erros de página; capturas em ' + OUT); await b.close(); fs.unlinkSync(W);
})();
