// v12.14.3, CA12 (conferência no navegador: foco, Esc e o "?" no celular deitado) e CA13 (capturas em ../capturas/v12_14_3: um cartão apagado, um "Já comprado",
// o cartão do Joca no Terraço e o Vegetariano travado). Confira e apague. Uso: node shot_v12_14_3.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'capturas', 'v12_14_3'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(__dirname, 'wrapped.html'); fs.writeFileSync(W, html);
const PREP = (ponto, extra) => '(()=>{try{document.querySelectorAll(".ov").forEach(o=>o.classList.remove("show"));const g=window.__game,L=window.__lcc;g.mode="carreira";g.save=L.normSave(Object.assign({histV:1,capV:5,cap:14,v10:1,tonDeg:1,conversa:null,convCard:1,convDiv:1,convEnt:1,convPlanta:1,convExig:1,convQuit:1,convTeto:1,convSocorro:1,convCrit:1,dia:65,maxDay:65,bank:99999,up:{tenis:true},equipe:{tonhao:2,dani:2,joca:2,cami:2,anselmo:2,lia:1},salao:{ponto:"' + ponto + '"},libera:{confeitaria:2,joca:2,cami:2,anselmo:2,lia:2}},' + JSON.stringify(extra || {}) + '));g.up=g.save.up;g.tablesKey="";g.buildTables();g.goShop(65);return ""}catch(e){return String(e.stack)}})()';
const GR = { cardapio:'lanchonete', melhorias:'lanchonete', salao:'lanchonete', luxo:'lanchonete', manut:'lanchonete', divulga:'lanchonete', bia:'equipe', tonhao:'equipe', dani:'equipe', joca:'equipe', cami:'equipe', anselmo:'equipe', lia:'equipe', banco:'dinheiro', mudanca:'dinheiro' };
const abre = sec => `window.__lcc.setShopGrupo("${GR[sec]}");window.__lcc.setShopTab("${sec}")`;
let falhas = 0; const conf = (c, m) => { if (!c) falhas++; console.log((c ? 'ok  : ' : 'FAIL: ') + m); };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const nova = async (vp) => { const ctx = await b.newContext({ viewport:vp, deviceScaleFactor:2 }); await ctx.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}");
    const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(String(e.stack).split('\n').slice(0, 3).join(' <- '))); await pg.goto('file://' + W); await pg.waitForTimeout(500); return [ctx, pg]; };
  const prep = async (pg, ponto, extra) => { const r = await pg.evaluate(PREP(ponto, extra)); if (r) console.log('prep', r); };

  // ---------- CA12: foco e Esc ----------
  { const [ctx, pg] = await nova({ width:1220, height:700 });
    await prep(pg, 'terraco', { bank:99999 }); await pg.evaluate(abre('melhorias'));
    const btn = pg.locator('#shop-grid .item .btn:not([disabled])').first(); await btn.focus(); await pg.keyboard.press('Enter'); await pg.waitForTimeout(150);
    let r = await pg.evaluate(() => ({ tag:document.activeElement.tagName, txt:document.activeElement.textContent, dentro:document.getElementById('shop-grid').contains(document.activeElement) }));
    conf(r.dentro, 'CA12: depois de comprar o foco segue em #shop-grid (' + r.tag + ' "' + r.txt + '")');
    await pg.locator('#shop-grid .qm').nth(2).focus(); const ficha = await pg.evaluate(() => document.activeElement.getAttribute('data-ficha'));
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(200);
    r = await pg.evaluate(() => ({ man:document.getElementById('ov-manual').classList.contains('show'), foco:document.activeElement.id }));
    conf(r.man && r.foco === 'btn-manual-voltar', 'CA12: abrir o "?" foca o Voltar do Manual (' + r.foco + ')');
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(200);
    r = await pg.evaluate(() => ({ loja:document.getElementById('ov-shop').classList.contains('show'), c:document.activeElement.className, f:document.activeElement.getAttribute('data-ficha') }));
    conf(r.loja && /qm/.test(r.c) && r.f === ficha, 'CA12: Esc fecha o Manual e o foco volta ao "?" (' + r.f + ')');
    await ctx.close(); }

  // ---------- CA12: o "?" não cruza o nome nem o Comprar ----------
  for (const vp of [{ width:568, height:320 }, { width:844, height:390 }]){
    const [ctx, pg] = await nova(vp); const tag = vp.width + 'x' + vp.height; let n = 0; const cruza = [], toque = [];
    for (const ponto of ['garagem', 'industrial', 'avenida', 'terraco']){
      await prep(pg, ponto, {});
      for (const sec of Object.keys(GR)){
        await pg.evaluate(abre(sec));
        const r = await pg.evaluate(() => [...document.querySelectorAll('#shop-grid .item')].map(c => {
          const q = c.querySelector(':scope > .qm'), nome = c.querySelector(':scope > b'); if (!q || !nome) return null;
          c.scrollIntoView({ block:'center' });
          const a = q.getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(nome);
          const x = (p, s) => p.left < s.right - .5 && p.right > s.left + .5 && p.top < s.bottom - .5 && p.bottom > s.top + .5;
          const textos = [...rg.getClientRects()], bts = [...c.querySelectorAll('.btn')];
          let fundo = 0, frac = 0, alt = 0; bts.forEach(bt => { const s = bt.getBoundingClientRect(); let t = 0, k = 0; for (let px = s.left + .5; px < s.right; px += 1) for (let py = s.top + .5; py < s.bottom; py += 1){ t++; if (document.elementFromPoint(px, py) === q){ k++; if (py - s.top + .5 > fundo){ fundo = py - s.top + .5; alt = s.height; } } } frac = Math.max(frac, k / t); });
          const hit = fundo > 0 ? fundo.toFixed(0) + 'px de ' + alt.toFixed(0) + ' do botão, ' + (frac * 100).toFixed(0) + '% da área' : '';
          return { t:nome.textContent, des:textos.some(s => x(a, s)) || bts.some(bt => x(a, bt.getBoundingClientRect())), hit, w:a.width };
        }).filter(Boolean));
        r.forEach(c => { n++; if (c.des) cruza.push(ponto + '/' + sec + ': ' + c.t); if (c.hit) toque.push(c.hit + ' em ' + ponto + '/' + sec + ': ' + c.t); });
      }
    }
    conf(!cruza.length, 'CA12: ' + tag + ': em ' + n + ' cartões o desenho do "?" não cruza o nome nem o Comprar' + (cruza.length ? ' → ' + cruza.slice(0, 6).join(' | ') : ''));
    console.log('info: ' + tag + ': área de toque do "?" sobre um botão em ' + toque.length + ' cartões' + (toque.length ? ' → ' + toque.sort((a, b) => parseInt(b) - parseInt(a)).slice(0, 4).join(' | ') : ''));
    await ctx.close();
  }

  // ---------- CA13: o que se vê ----------
  for (const [tam, vp] of [['pc', { width:1220, height:700 }], ['cel', { width:844, height:390 }]]){
    const [ctx, pg] = await nova(vp);
    const foto = async (nome) => { await pg.waitForTimeout(300); await pg.screenshot({ path:path.join(OUT, nome + '_' + tam + '.png') }); };
    await prep(pg, 'terraco', { bank:100, up:{ tenis:true, fogaoInd:true } }); await pg.evaluate(abre('manut')); await foto('apagado_comprado');
    await prep(pg, 'terraco', { equipe:{ tonhao:3, dani:2, joca:3, cami:1 }, jocaCursos:{ espresso:1 }, up:{ tenis:true, espresso:true, maquina:true } }); await pg.evaluate(abre('joca')); await foto('joca_terraco');
    await prep(pg, 'industrial', { cursos:{} }); await pg.evaluate(abre('cardapio')); await pg.evaluate(() => { const c = [...document.querySelectorAll('#shop-grid .item')].find(x => /Vegetariano/.test(x.textContent)); if (c) c.scrollIntoView({ block:'center' }); }); await foto('vegetariano');
    await ctx.close();
  }
  console.log(errs.length ? 'ERROS: ' + errs.join(' | ') : 'sem erros de página'); console.log('shot_v12_14_3: ' + falhas + ' falhas; capturas em ' + OUT);
  await b.close(); fs.unlinkSync(W);
})();
