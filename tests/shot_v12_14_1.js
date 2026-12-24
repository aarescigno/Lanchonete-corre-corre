// capturas da v12.14.1 em ../capturas/v12_14_1 (CA13): o botão do som no menu e na pausa (ligado e desligado) e a lojinha e o menu em pé. Confira e apague. Uso: node shot_v12_14_1.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'capturas', 'v12_14_1'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(__dirname, 'wrapped.html'); fs.writeFileSync(W, html);
const PREP = '(()=>{try{document.querySelectorAll(".ov").forEach(o=>o.classList.remove("show"));const g=window.__game,L=window.__lcc;g.mode="carreira";g.save=L.normSave({histV:1,capV:6,cap:15,conversa:null,treino:true,dia:70,maxDay:70,bank:12345,v10:1,tonDeg:1,salao:{ponto:"terraco"}});g.up=g.save.up;g.tablesKey="";g.buildTables();';
const TELAS = { menu:'g.setState("menu");', pausa:'g.startDay(60);g.begin();g.setState("paused");', lojinha:'g.goShop(70);L.setShopGrupo("lanchonete");L.setShopTab("melhorias");' };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [tam, vp, telas] of [['pc', { width:960, height:600 }, ['menu', 'pausa']], ['pe', { width:390, height:844 }, ['menu', 'lojinha']]]){
    const ctx = await b.newContext({ viewport:vp, deviceScaleFactor:2 });
    await ctx.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}");
    const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(String(e.stack).split('\n').slice(0, 3).join(' <- ')));
    for (const nome of telas) for (const mudo of ['', '1']){
      if (mudo && nome === 'lojinha') continue;
      await pg.goto('file://' + W); await pg.evaluate(m => localStorage.setItem('lcc2_mudo', m), mudo); await pg.reload(); await pg.waitForTimeout(400);
      const r = await pg.evaluate(PREP + TELAS[nome] + 'return ""}catch(e){return String(e.stack)}})()'); if (r) console.log('prep', nome, r);
      await pg.waitForTimeout(400); await pg.screenshot({ path:path.join(OUT, nome + '_' + tam + (mudo ? '_mudo' : '') + '.png') });
    }
    await ctx.close();
  }
  console.log(errs.length ? 'ERROS: ' + errs.join(' | ') : 'sem erros de página; capturas em ' + OUT); await b.close(); fs.unlinkSync(W);
})();
