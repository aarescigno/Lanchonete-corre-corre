// v12.14.7, CA9 (spec: docs/spec-v12.14.7.md): as abas do Anselmo e da Lia no Terraço, com o curso de autor. Capturas em ../capturas/v12_14_7 (ou em OUT): confira e apague.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = process.env.OUT || path.join(__dirname, '..', 'capturas', 'v12_14_7'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(OUT, 'wrapped.html'); fs.writeFileSync(W, html);
let falhas = 0; const errs = [];
(async () => {
  const b = await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium') && fs.statSync('/opt/pw-browsers/chromium').isFile() ? { executablePath:'/opt/pw-browsers/chromium' } : {});
  for (const [w, h] of [[1000, 461], [1280, 720]]){
    const pg = await b.newPage({ viewport:{ width:w, height:h } }); pg.on('pageerror', e => errs.push(e.message));
    await pg.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}"); await pg.goto('file://' + W); await pg.evaluate('document.fonts.ready');
    for (const [nome, tab, niv, extra] of [['anselmo_n1', 'anselmo', 2, { classica:1 }], ['anselmo_n2', 'anselmo', 3, { classica:1, autor:1 }], ['lia_n2', 'lia', 2, { classica:1 }]]){
      await pg.evaluate(([tab, niv, extra]) => { const g = window.__game, L = window.__lcc;
        g.save = L.normSave({ histV:1, cap:11, dia:65, maxDay:65, bank:9000, v10:1, up:{ tenis:true }, salao:{ ponto:'terraco' }, convCard:1, convDiv:1, anselmoCursos:extra, liaCursos:{ praca:1 }, arco:{ liaRosa:1, liaPetala:1 },
          libera:{ joca:2, confeitaria:2, cami:2, anselmo:2, lia:2 }, equipe:{ tonhao:2, dani:3, joca:3, cami:2, anselmo:niv, lia:2 } });
        g.up = g.save.up; g.tablesKey = ''; g.buildTables(); g.goShop(65); g.conversa = null; L.setShopGrupo('equipe'); L.setShopTab(tab); }, [tab, niv, extra]);
      await pg.waitForTimeout(400);
      // cada texto e botão dentro do seu cartão, sem cortar (o "?" do canto fica fora da conta do scroll; a folga de 3 px da grade já vem de todas as abas)
      const corta = await pg.evaluate(() => { const r = [];
        for (const card of document.querySelectorAll('#shop-grid .item')){ const c = card.getBoundingClientRect();
          for (const e of card.querySelectorAll('*')){ const q = e.getBoundingClientRect(); if (!q.width || !q.height) continue;
            if (q.left < c.left - 1 || q.right > c.right + 1 || q.top < c.top - 1 || q.bottom > c.bottom + 1 || (!e.classList.contains('qm') && /^(B|SPAN|STRONG|BUTTON)$/.test(e.tagName) && e.clientWidth && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1))) r.push((card.dataset.ficha || '') + ' ' + e.tagName + ' ' + e.textContent); } }
        const g = document.getElementById('shop-grid'); if (g.scrollWidth > g.clientWidth + 4) r.push('grade com rolagem lateral'); return r; });
      console.log(nome + ' ' + w + 'x' + h + ': ' + JSON.stringify(await pg.evaluate(() => [...document.querySelectorAll('#shop-grid .item')].map(e => { const c = e.getBoundingClientRect(); return [Math.round(c.x), Math.round(c.y), Math.round(c.width), Math.round(c.height)]; }))));
      if (corta.length){ falhas++; console.log('FAIL: cortado em ' + nome, JSON.stringify(corta)); }
      await pg.screenshot({ path:path.join(OUT, nome + '_' + w + 'x' + h + '.png') });
    }
    await pg.close();
  }
  console.log('shot_v12_14_7: falhas ' + falhas + (errs.length ? ' erros ' + errs.join(' | ') : ', sem erros de página')); await b.close(); fs.unlinkSync(W); process.exit(falhas || errs.length ? 1 : 0);
})();
