// v12.15, CA16 (spec: docs/spec-v12.15.md): a Cami no Terraço junto do grupo na fila, andando com o grupo até a mesa, com drink na mão, o avental nas 2 mesas e o cartão dela nos níveis 3 e 5.
// Capturas em ../capturas/v12_15 (ou em OUT): confira e apague. Também confere, pelo estado e pelo DOM, o que cada captura deve mostrar.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = process.env.OUT || path.join(__dirname, '..', 'capturas', 'v12_15'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(OUT, 'wrapped.html'); fs.writeFileSync(W, html);
let falhas = 0; const errs = [];
const confere = (ok, msg, info) => { if (!ok) falhas++; console.log((ok ? 'ok  : ' : 'FAIL: ') + msg + (info ? ' ' + JSON.stringify(info) : '')); };
(async () => {
  const b = await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium') && fs.statSync('/opt/pw-browsers/chromium').isFile() ? { executablePath:'/opt/pw-browsers/chromium' } : {});
  for (const [w, h] of [[1000, 461], [1280, 720]]){
    const tag = '_' + w + 'x' + h;
    const pg = await b.newPage({ viewport:{ width:w, height:h } }); pg.on('pageerror', e => errs.push(e.message));
    await pg.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}"); await pg.goto('file://' + W); await pg.evaluate('document.fonts.ready');
    const monta = (nivel) => pg.evaluate(nivel => { const g = window.__game, L = window.__lcc;
      const cursos = [{}, {}, { agil:1 }, { agil:1, mesa:1 }, { agil:1, mesa:1, salao:1 }, { agil:1, mesa:1, salao:1, gerente:1 }][nivel];
      g.save = L.normSave({ histV:1, cap:12, dia:65, maxDay:65, bank:9000, v10:1, up:{ tenis:true }, salao:{ ponto:'terraco' }, convCard:1, convDiv:1, camiCursos:cursos,
        libera:{ joca:2, confeitaria:2, cami:2, anselmo:2, lia:2 }, equipe:{ tonhao:3, dani:1, daniTasks:[], cami:nivel, camiTasks:['lixo', 'lavar', 'pratos'], anselmo:2 } });
      g.save.salao.mesas.forEach((m, i) => { if (i < 2) m.cami = 1; }); g.up = g.save.up; g.tablesKey = ''; g.buildTables(); g.goShop(65); g.conversa = null; }, nivel);
    // o dia: o laço da página só desenha; o teste anda o jogo passo a passo (__anda)
    await monta(5);
    await pg.evaluate(() => { const g = window.__game; g.startDay(g.save.dia); document.getElementById('btn-start').click(); g.schedule = [{ t:99999, type:'casal', color:0, vip:false }]; g.nextIdx = 0; g.mode = 'carreira';
      const u = g.update.bind(g); g.update = () => {}; window.__anda = (cond, max) => { for (let i = 0; i < (max || 600); i++){ g.groups.forEach(x => { x.hearts = 4; x.patLeft = x.patPer(); }); if (cond(g)) return true; u(0.05); } return false; };
      window.__anda(() => false, 30); });
    const foto = async nome => { await pg.waitForTimeout(250); await pg.screenshot({ path:path.join(OUT, nome + tag + '.png') }); };
    let r = await pg.evaluate(() => { const g = window.__game, L = window.__lcc; window.__grp = g.spawn({ type:'casal', color:0, vip:false, av:true });
      const ok = window.__anda(g => g.cami.plan && g.cami.plan.type === 'leva' && !g.cami.path.length, 600), gr = window.__grp, ap = L.esperaAp(gr.slot);
      return { ok, estado:gr.state, dist:Math.round(Math.hypot(g.cami.x - ap.x, g.cami.y - ap.y)), cami:[Math.round(g.cami.x), Math.round(g.cami.y)] }; });
    confere(r.ok && r.estado === 'queue' && r.dist < 3, 'a Cami junto do grupo na fila' + tag, r); await foto('1_fila');
    r = await pg.evaluate(() => { const gr = window.__grp; const ok = window.__anda(() => gr.state !== 'queue', 100); window.__anda(() => false, 20); const g = window.__game;
      return { ok, mesa:gr.table && gr.table.id, plano:g.cami.plan && g.cami.plan.type, texto:g.fx.some(f => /^Mesa \d+!$/.test(f.text || '')), dist:Math.round(Math.hypot(g.cami.x - gr.x, g.cami.y - gr.y)) }; });
    confere(r.ok && r.plano === 'junto' && r.texto, 'a Cami andando com o grupo até a mesa' + tag, r); await foto('2_junto');
    r = await pg.evaluate(() => { const g = window.__game, gr = window.__grp; window.__anda(() => !g.cami.plan && gr.state !== 'toTable', 600);
      const t = g.tables[0], m = g.spawn({ type:'casal', color:1, vip:false, av:true }); window.__anda(() => m.state === 'queue', 100); if (gr.table !== t) g.seatGroup(m, t); window.__anda(() => m.seated, 400);
      const x = t.group; x.tempos = null; x.setState('ordered'); x.drinks = ['por', 'por']; x.drinksPedidos = true; x.drinksDados = 0; g.drinkPronto = [{ grp:x, id:'por' }, { grp:x, id:'por' }];
      const ok = window.__anda(g => g.cami.hands.filter(h => h.kind === 'drink').length === 2, 600); window.__anda(() => false, 4);
      return { ok, maos:g.cami.hands.map(h => h.kind) }; });
    confere(r.ok, 'a Cami com drink na mão' + tag, r); await foto('3_drink');
    r = await pg.evaluate(() => { const g = window.__game; return { marcadas:g.tables.filter(t => t.cami).map(t => t.id), mesas:g.camiMesasOn, rects:g.tables.filter(t => t.cami).map(t => [t.cx + t.hx - 22 + g.cam, t.cy - 4]) }; });
    confere(r.mesas && r.marcadas.length === 2, 'o avental nas 2 mesas' + tag, r); await foto('4_avental');
    for (const nivel of [3, 5]){
      await monta(nivel);
      await pg.evaluate(() => { const L = window.__lcc; L.setShopGrupo('equipe'); L.setShopTab('cami'); }); await pg.waitForTimeout(400);
      r = await pg.evaluate(() => { const corta = [], grid = document.getElementById('shop-grid'), texto = grid.textContent;
        for (const card of grid.querySelectorAll('.item')){ const c = card.getBoundingClientRect();
          for (const e of card.querySelectorAll('*')){ const q = e.getBoundingClientRect(); if (!q.width || !q.height) continue;
            if (q.left < c.left - 1 || q.right > c.right + 1 || q.top < c.top - 1 || q.bottom > c.bottom + 1 || (!e.classList.contains('qm') && /^(B|SPAN|STRONG|BUTTON)$/.test(e.tagName) && e.clientWidth && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1))) corta.push(e.tagName + ' ' + e.textContent); } }
        if (grid.scrollWidth > grid.clientWidth + 4) corta.push('grade com rolagem lateral');
        return { corta, modo:/Modo:|Minhas mesas|Ajuda em tudo/.test(texto), tarefas:/Tarefas \(/.test(texto), mesas:/Mesas da Cami: 2 de 2/.test(texto), fila:/Organiza a fila:/.test(texto) }; });
      confere(!r.corta.length && !r.modo && r.tarefas && r.mesas && r.fila === (nivel === 5), 'o cartão dela no nível ' + nivel + tag, r); await foto('5_cartao' + nivel);
    }
    await pg.close();
  }
  console.log('shot_v12_15: falhas ' + falhas + (errs.length ? ' erros ' + errs.join(' | ') : ', sem erros de página')); await b.close(); fs.unlinkSync(W); process.exit(falhas || errs.length ? 1 : 0);
})();
