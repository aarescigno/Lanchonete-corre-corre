# v12.14.1: nada de perder a campanha
K='src/10-constantes.js'; C='src/12-clientes.js'; J='src/16-jogo.js'; S='src/43-telas.js'; W='app/sw.template.js'
# CA: a mudança de ponto e a compra de mesa acham lugar para qualquer mistura de mesas (DIA-1, TOQUE-1)
T(K,"  const l = salaoOrdena(mesas), wid = m => 2 * tableHalfW(m);","  let l = salaoOrdena(mesas); const wid = m => 2 * tableHalfW(m);")
i=ler(K).index("function salaoAuto("); f=ler(K)[i:i+2200]; a="  if (!best) return null;"
assert f.count(a)==1,f.count(a)
P[K]=ler(K)[:i]+f.replace(a,"  if (!best){ l = l.slice().sort((a, b) => b.seats - a.seats); go(0, 0, [], 0); }   // v12.14.1: não coube na ordem do salão: as de 4 primeiro\n"+a)+ler(K)[i+2200:]
# as tarefas da equipe não são mais cortadas ao recarregar nem na mudança (EQUIPE-1)
T(C,"jocaTasks: jt.filter((t,i) => jt.indexOf(t) === i).slice(0,3)","jocaTasks: jt.filter((t,i) => jt.indexOf(t) === i)")
T(C,"daniTasks: tasks.filter((t,i) => tasks.indexOf(t) === i).slice(0,3)","daniTasks: tasks.filter((t,i) => tasks.indexOf(t) === i)")
T(C,"camiTasks: ct.filter((t,i) => ct.indexOf(t) === i).slice(0,4)","camiTasks: ct.filter((t,i) => ct.indexOf(t) === i)")
T(C,"s.cardVisto.filter(x => typeof x === 'string').slice(0, 40)","s.cardVisto.filter(x => typeof x === 'string').slice(-80)")
# o Desfazer do salão (LOJA-2, LOJA-4)
T(J,"    sv.salao = normSalao(sv.salao);\n    sv.equipe = normEquipe(sv.equipe, para);","    sv.salao = normSalao(sv.salao); this.salaoUndo = []; this.salaoSel = -1; this.estoqueSel = -1; this.salaoMsg = '';\n    sv.equipe = normEquipe(sv.equipe, para);")
T(J,"    m.t = 1; Sfx.coin();\n    return this.salaoSaved();","    m.t = 1; this.salaoUndo = []; Sfx.coin();\n    return this.salaoSaved();")
T(J,"    l.forEach(m => { m.t = 1; }); Sfx.coin();","    l.forEach(m => { m.t = 1; }); this.salaoUndo = []; Sfx.coin();")
T(J,"      com.forEach(x => { delete x.t; });","      com.forEach(x => { delete x.t; }); this.salaoUndo = [];")
# o toque duplo não confirma (TELAS-2)
T(S,"  if (!resetPede){ resetPede = true; $('btn-reset').textContent","  if (!resetPede){ resetPede = true; seguraToque('btn-reset'); $('btn-reset').textContent")
T(S,"function pausaConfirma(id, normal){","function seguraToque(id){ const b = $(id); if (!b) return; b.style.pointerEvents = 'none'; setTimeout(() => { b.style.pointerEvents = ''; }, 700); }   // v12.14.1: o 2º toque de um toque duplo não confirma\nfunction pausaConfirma(id, normal){")
i=ler(S).index("function pausaConfirma("); f=ler(S)[i:i+700]; assert f.count("  return false;\n}")==1
P[S]=ler(S)[:i]+f.replace("  return false;\n}","  seguraToque(id); return false;\n}")+ler(S)[i+700:]
# atualizar: primeiro baixa, só depois apaga (TELAS-3)
T(S,"  return passo(() => navigator.serviceWorker && navigator.serviceWorker.getRegistrations().then(rs => Promise.all(rs.map(r => r.unregister()))))\n","  let nova; try { nova = Promise.resolve(window.fetch(location.href.split(/[?#]/)[0] + '?atu=' + Date.now(), { cache:'no-store' })); } catch(e) { nova = Promise.reject(e); }   // v12.14.1: só com a versão nova na mão apaga a antiga\n  return nova.then(r => { if (!r || !r.ok) throw 0; return r.text(); }).then(() =>\n    passo(() => navigator.serviceWorker && navigator.serviceWorker.getRegistrations().then(rs => Promise.all(rs.map(r => r.unregister()))))\n")
T(S,"    .then(() => passo(() => window.fetch(location.href.split('#')[0], { cache:'reload' })))\n    .then(() => { try { location.reload(); } catch(e) {} return true; });","    .then(() => { try { location.reload(); } catch(e) {} return true; }), () => { atuMostra('erro'); return false; });")
# o app instalado (TELAS-4, 5 e 10)
T(W,"c.addAll(PRECACHE))","c.addAll(PRECACHE.map(u => new Request(u, { cache:'reload' }))))")
T(W,"""    e.respondWith(fetch(req).then(r => {
      const copia = r.clone(); caches.open(CACHE).then(c => c.put(req, copia)); return r;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
""","""    // v12.14.1: rede primeiro, mas só guarda e só mostra resposta boa; sem resposta em 4 s, abre a guardada e a rede termina por trás
    const guardada = () => caches.match(req).then(r => r || caches.match('index.html'));
    const rede = fetch(req).then(r => {
      if (r.ok){ const copia = r.clone(); return caches.open(CACHE).then(c => c.put(req, copia)).then(() => r, () => r); }
      return guardada().then(g => g || r);
    });
    e.waitUntil(rede.catch(() => {}));
    const espera = new Promise(ok => setTimeout(ok, 4000)).then(guardada).then(g => g || rede);
    e.respondWith(Promise.race([rede.catch(() => guardada().then(g => g || Response.error())), espera]));
""")
# em pé, os painéis usam a altura toda (TELAS-6)
T('src/40-interface.js',"  const sh = Math.max(H*s, Math.min(vh, H * Math.min(vw / W, vh / H)));","  const sh = vh > vw ? vh : Math.max(H*s, Math.min(vh, H * Math.min(vw / W, vh / H)));   // v12.14.1: em pé, a altura toda, para a lojinha caber")
# tecla segurada não repete, e só a pausa à vista recomeça o dia (TELAS-9)
T(S,"  const k = e.key;\n  if (e.target && (e.target.tagName === 'INPUT'","  const k = e.key;\n  if (e.repeat) return;   // v12.14.1\n  if (e.target && (e.target.tagName === 'INPUT'")
T(S,"    else if (game.state === 'paused' && k !== 'Escape'){ game.resume(); e.preventDefault(); }","    else if (game.state === 'paused' && k !== 'Escape' && $('ov-pause').classList.contains('show')){ game.resume(); e.preventDefault(); }")
# escondeu a página, o som para (TELAS-11)
T(S,"document.addEventListener('visibilitychange', () => { if (document.hidden) game.pause(); });","document.addEventListener('visibilitychange', () => { if (document.hidden){ game.pause(); Sfx.suspend(); } else Sfx.resume(); });")
T('src/11-base.js',"  resume(){ try { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); } catch(e) {} },","  resume(){ try { if (this.ctx && this.ctx.state !== 'running' && this.ctx.state !== 'closed') this.ctx.resume(); } catch(e) {} },\n  suspend(){ try { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend(); } catch(e) {} },   // v12.14.1: com a página escondida")
# TELAS-1: o painel Versões vira só a lista; o site não leva mais as versões antigas
import re
H='src/02-telas.html'; c=ler(H); c,q=re.subn(r'<br><a href="versoes/v\d+\.html" target="_blank" rel="noopener">Abrir a v\d+</a>','',c); assert q==11,q; P[H]=c
B='app/build.py'; c=ler(B); i=c.index("# ---------- versões antigas (links do painel Versões) ----------"); j=c.index("# ---------- versao.json"); P[B]=c[:i]+c[j:]
# TELAS-7: o som lembra a escolha e tem botão no menu e na pausa
T('src/12-clientes.js',"const LS = { save:'lcc2_save',","const LS = { mudo:'lcc2_mudo', save:'lcc2_save',")
T('src/16-jogo.js',"else if (h.k === 'sound'){ Sfx.muted = !Sfx.muted; if (!Sfx.muted) Sfx.tap(); this.addGlow('som'); }","else if (h.k === 'sound'){ somTroca(); this.addGlow('som'); }")
ico='<button class="ver-ico %s" id="%s" type="button">%s</button>'
svg='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="som-on" d="M15.5 9.2a4 4 0 0 1 0 5.6M18 6.8a7.4 7.4 0 0 1 0 10.4"/><path class="som-off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>'
a='          <button class="ver-ico" id="btn-atu"'
T(H,a,'          '+ico % ('btn-som','btn-som-menu',svg)+'\n'+a)
a='          <button class="btn alt" id="btn-pause-menu">Menu</button>\n'
T(H,a,a+'          '+ico % ('btn-som','btn-som-pausa',svg)+'\n')
T('src/01-estilo.css',".ver-ico + .ver-ico{margin-left:0}",".ver-ico + .ver-ico{margin-left:0}\n.btn-som .som-off,.btn-som.mudo .som-on{display:none}\n.btn-som.mudo .som-off{display:inline}\n#btn-som-pausa{margin-left:0;align-self:center}")
T(S,"on('btn-ver',        () => {","/* v12.14.1: o som (menu, pausa e barra do dia): a escolha fica guardada no aparelho */\nfunction somMostra(){ ['btn-som-menu','btn-som-pausa'].forEach(id => { const b = $(id); if (!b) return; b.classList[Sfx.muted ? 'add' : 'remove']('mudo'); const t = Sfx.muted ? 'Ligar o som' : 'Desligar o som'; b.title = t; b.setAttribute('aria-label', t); }); }\nfunction somTroca(){ Sfx.muted = !Sfx.muted; lsSet(LS.mudo, Sfx.muted ? '1' : ''); if (!Sfx.muted){ Sfx.init(); Sfx.tap(); } somMostra(); }\nSfx.muted = lsGet(LS.mudo) === '1'; somMostra();\non('btn-som-menu',  somTroca); on('btn-som-pausa', somTroca);\non('btn-ver',        () => {")
# TELAS-8: o botão voltar do aparelho
T(S,"document.addEventListener('visibilitychange', () => {","""/* v12.14.1: o voltar do aparelho: no dia, pausa; num painel, o mesmo que o botão de fechar dele; no menu, sai; na abertura e nas conversas, nada */
const VOLTA = { 'ov-pause':'btn-resume', 'ov-manual':'btn-manual-voltar', 'ov-desafios':'btn-desafios-voltar', 'ov-teste':'btn-teste-menu-volta', 'ov-teste-fase':'btn-teste-fase-volta', 'ov-intro':'btn-intro-menu', 'ov-escolha':'btn-esc-voltar', 'ov-rank':'btn-rank-back', 'ov-app':'btn-app-close', 'ov-atu':'btn-atu-close', 'ov-ver':'btn-ver-close', 'ov-dev':'btn-dev-close' };
let voltaPreso = false;
function voltaArma(){ if (voltaPreso) return; try { history.pushState({ lcc:1 }, ''); voltaPreso = true; } catch(e) {} }
function voltaAparelho(){
  voltaPreso = false;
  const a = id => { const e = $(id); return !!e && e.classList.contains('show'); }, k = Object.keys(VOLTA).find(a);
  if (retratosTela) fechaRetratos();
  else if (k) $(VOLTA[k]).click();
  else if (a('ov-shop') && $('btn-shop-voltar').offsetParent) $('btn-shop-voltar').click();
  else if (a('ov-menu')){ try { history.back(); } catch(e) {} return; }
  else if (game.state === 'playing' && !game.conversa && !abertura) game.pause();
  voltaArma();
}
window.addEventListener('popstate', voltaAparelho);
document.addEventListener('pointerdown', voltaArma, true);   // o 1º toque arma (o Android ignora entradas criadas sem toque)
document.addEventListener('visibilitychange', () => {""")
