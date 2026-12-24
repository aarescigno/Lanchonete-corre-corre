// v12.14.1: a campanha que não se perde (etapa 24b). Spec: docs/spec-v12.14.1.md. CA1 a CA11.
const load=require('./harness.js'), fs=require('fs'), vm=require('vm'), path=require('path');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const bloco=async(nome,fn)=>{ try{ await fn(); }catch(e){ total++; fails++; console.log('FAIL: '+nome+' lançou '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ')); } };
const dorme=ms=>new Promise(r=>setTimeout(r,ms));
const HIST={ histV:1, capV:4, cap:14, conversa:null, v10:1, tonDeg:1 };
const salva=(ponto,extra)=>Object.assign({}, HIST, { dia:65, maxDay:65, bank:99999, equipe:{ tonhao:2 }, salao:{ ponto }, libera:{ confeitaria:2, joca:2, cami:2, anselmo:2, lia:2 }, manual:[] }, extra||{});
const jogo=(ponto,extra,opts)=>{ const H=load(opts), {g,L}=H; g.mode='carreira'; g.save=L.normSave(salva(ponto,extra)); g.up=g.save.up; g.tablesKey=''; g.buildTables(); return H; };
const mostra=(H,id)=>H.els[id]&&H.els[id].classList.contains('show');
const tecla=(H,k,extra)=>(H.win._l.keydown||[]).forEach(f=>f(Object.assign({ key:k, preventDefault(){} },extra||{})));
const visivel=(H,oculta)=>{ H.doc.hidden=oculta; (H.doc._l.visibilitychange||[]).forEach(f=>f()); };
const HIS={ pushState(){}, back(){ this.voltou=(this.voltou||0)+1; } };

(async()=>{
await bloco('CA1',()=>{ const html=fs.readFileSync(path.join(__dirname,'..','lanchonete.html'),'utf8'), b=fs.readFileSync(path.join(__dirname,'..','app','build.py'),'utf8');
  ok(!/Abrir a v/.test(html) && html.indexOf('href="versoes/')<0,'CA1 (1): nenhum link para versões antigas no lanchonete.html');
  ok(b.indexOf('versoes')<0,'CA1 (1): o app/build.py não cita versoes'); });

await bloco('CA2',async()=>{
  const H=load(), {g,els}=H; g.setState('menu');
  const bts=[['btn-reset',()=>{}]];
  const confere=async(id,prep,confirmou)=>{ const H=load(), {g,els}=H; prep(H); const b=els[id];
    b.fire('click'); ok(b.style.pointerEvents==='none','CA2 (2): '+id+' ignora toques depois do 1º');
    await dorme(850); ok(!b.style.pointerEvents,'CA2 (2): '+id+' volta ao normal em 0,7 s ('+b.style.pointerEvents+')');
    b.fire('click'); ok(confirmou(H),'CA2 (2): '+id+', o 2º toque depois confirma'); };
  const dia=H=>{ const {g,L}=H; g.mode='carreira'; g.save=L.normSave(salva('garagem',{ dia:5 })); g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.startDay(5); g.begin(); g.pause(); };
  await confere('btn-reset',H=>{ const {g,L}=H; g.save=L.normSave(salva('garagem',{ dia:9 })); g.setState('menu'); },H=>H.g.save.dia<=1);
  await confere('btn-restart',dia,H=>H.g.state==='intro'||H.g.state==='playing');
  await confere('btn-pause-menu',dia,H=>H.g.state==='menu'); });

await bloco('CA3',async()=>{
  for(const modo of ['recusado','ok:false']){
    const log=[]; const navigator={ serviceWorker:{ getRegistrations:()=>Promise.resolve([{ unregister:()=>{ log.push('unregister'); return Promise.resolve(); } }]) } };
    const fetch=()=>modo==='recusado'?Promise.reject(new Error('rede')):Promise.resolve({ ok:false, text:()=>Promise.resolve('') });
    const H=load({ navigator, fetch, location:{ href:'https://x/index.html', reload:()=>log.push('reload') } }), {L,els}=H;
    H.win.caches={ keys:()=>Promise.resolve(['lcc-velho']), delete:k=>{ log.push('delete'); return Promise.resolve(true); } };
    await L.atuAplica(); await dorme(20);
    ok(!log.length,'CA3 (3): fetch '+modo+': nada apagado nem recarregado ('+log.join()+')');
    ok(els['atu-txt'].textContent===L.ATU_TXT.erro,'CA3 (3): fetch '+modo+': o texto de erro aparece ('+els['atu-txt'].textContent+')'); }
  const log=[]; const H=load({ navigator:{ serviceWorker:{ getRegistrations:()=>Promise.resolve([{ unregister:()=>{ log.push('unregister'); return Promise.resolve(); } }]) } }, fetch:()=>Promise.resolve({ ok:true, text:()=>Promise.resolve('x') }), location:{ href:'https://x/index.html', reload:()=>log.push('reload') } });
  H.win.caches={ keys:()=>Promise.resolve(['lcc-velho']), delete:k=>{ log.push('delete'); return Promise.resolve(true); } };
  await H.L.atuAplica(); await dorme(20);
  ok(log.join()==='unregister,delete,reload','CA3 (3): com a versão nova na mão, apaga a antiga e recarrega ('+log.join()+')'); });

await bloco('CA4',async()=>{
  const src=fs.readFileSync(path.join(__dirname,'..','app','sw.template.js'),'utf8').replace('__VERSAO__','x').replace('__PRECACHE__',JSON.stringify(['./','index.html']));
  const sw=(fetch)=>{ const h={}, puts=[], tempos=[], adds=[];
    const c={ addAll:l=>{ adds.push(...l); return Promise.resolve(); }, put:(r,v)=>{ puts.push(r.url); return Promise.resolve(); } };
    const ctx={ URL, Promise, setTimeout:(f,ms)=>{ tempos.push({ f, ms }); }, fetch, Response:{ error:()=>({ erro:true }) },
      Request:function(u,o){ this.url=u; this.cache=o&&o.cache; },
      caches:{ open:()=>Promise.resolve(c), match:()=>Promise.resolve({ guardada:true }), keys:()=>Promise.resolve([]), delete:()=>Promise.resolve() },
      self:{ addEventListener:(n,f)=>h[n]=f, skipWaiting(){}, clients:{ claim(){} }, location:{ origin:'https://x' } } };
    ctx.location=ctx.self.location; vm.createContext(ctx); vm.runInContext(src,ctx); return { h, puts, tempos, adds }; };
  const nav={ method:'GET', mode:'navigate', url:'https://x/index.html' };
  const pede=(s)=>{ let r; s.h.fetch({ request:nav, respondWith:p=>{ r=p; }, waitUntil(){} }); return r; };
  { const s=sw(()=>new Promise(()=>{})), r=pede(s); ok(s.tempos.length===1&&s.tempos[0].ms===4000,'CA4 (4): o prazo da guardada é de 4 s');
    s.tempos.forEach(t=>t.f()); const v=await r; ok(v&&v.guardada,'CA4 (4): sem resposta, abre a guardada'); }
  { const s=sw(()=>Promise.resolve({ ok:false, clone(){ return this; } })), v=await pede(s); await dorme(10);
    ok(v&&v.guardada,'CA4 (4): resposta com erro abre a guardada'); ok(!s.puts.length,'CA4 (4): resposta com erro não é guardada'); }
  { const s=sw(()=>Promise.resolve({ ok:true, boa:true, clone(){ return this; } })), v=await pede(s); await dorme(10);
    ok(v&&v.boa&&s.puts.length===1,'CA4 (4): resposta boa é mostrada e guardada'); }
  { const s=sw(()=>new Promise(()=>{})); let p; s.h.install({ waitUntil:x=>{ p=x; } }); await p;
    ok(s.adds.length===2&&s.adds.every(x=>x.cache==='reload'),'CA4 (4): o install baixa com cache:\'reload\''); } });

await bloco('CA5',()=>{ const {L}=load(); const ruins=[]; let n=0;
  L.PONTOS.forEach(p=>{ const anda=(seq,soma)=>{ [2,4].forEach(k=>{ if(soma+k>p.lugares) return; const s=seq.concat(k); n++;
      if(!L.salaoAuto(s.map((seats,i)=>({ x:i*10, y:0, seats, c:0 })),p)) ruins.push(p.id+':'+s.join('')); anda(s,soma+k); }); }; anda([],0); });
  ok(n>100 && !ruins.length,'CA5 (5): '+n+' misturas de mesas, todas arrumadas'+(ruins.length?' → '+ruins.length+', ex. '+ruins.slice(0,4).join(' '):''));
  const mesas='222242222'.split('').map((s,i)=>({ x:i*10, y:0, seats:+s, c:0, t:1 }));
  const H=jogo('avenida'), {g}=H; g.save.salao={ ponto:'avenida', mesas, estoque:[] };
  g.trocaPonto(H.L.PONTOS.find(p=>p.id==='terraco'));
  const m=g.save.salao.mesas;
  ok(m.length===9&&H.L.salaoLugares(m)===20&&m.every(x=>x.t),'CA5 (5): Avenida → Terraço com 222242222: '+m.length+' mesas, '+H.L.salaoLugares(m)+' lugares, '+m.filter(x=>x.t).length+' toalhas'); });

await bloco('CA6',()=>{ const DT=['lixo','pratos','cafe','doce'], JT=['lixo','pratos','lavar','suco'], CT=['lixo','pratos','lavar','suco','marmita'];
  const eq={ tonhao:2, dani:4, joca:4, cami:3, camiModo:'tarefas', daniTasks:DT, jocaTasks:JT, camiTasks:CT };
  const H=jogo('avenida',{ equipe:eq }), {g,L}=H;
  const n=L.normEquipe(eq,L.PONTOS.find(p=>p.id==='avenida'));
  ok(n.daniTasks.join()===DT.join()&&n.jocaTasks.join()===JT.join()&&n.camiTasks.join()===CT.join(),'CA6 (6): normEquipe guarda as listas inteiras ('+n.daniTasks.length+', '+n.jocaTasks.length+', '+n.camiTasks.length+')');
  g.up.confCaseira=true; g.up.maquina=true; g.up.espresso=false;
  const ve=()=>[g.dani.tasks, g.joca.tasks, g.cami.tasks].map(x=>x.join('+')).join(' | ');
  g.save.equipe=Object.assign(g.save.equipe,eq); const antes=ve();
  g.save=L.normSave(g.save); g.up=g.save.up; g.up.confCaseira=true; g.up.maquina=true; ok(ve()===antes,'CA6 (6): iguais depois de normSave: '+antes+' / '+ve());
  g.trocaPonto(L.PONTOS.find(p=>p.id==='terraco')); g.up.confCaseira=true; g.up.maquina=true;
  ok(ve()===antes && g.save.equipe.daniTasks.length===4 && g.save.equipe.jocaTasks.length===4 && g.save.equipe.camiTasks.length===5,'CA6 (6): iguais depois de trocaPonto: '+ve()); });

await bloco('CA7',()=>{ const H=jogo('avenida'), {g,L}=H; const p=g.ponto, v=()=>g.save.salao.mesas.concat(g.estoque).filter(m=>m.t).length;
  const move=()=>{ const m=g.save.salao.mesas[0]; const r=g.moverMesa(0,m.x+10,m.y); return r && g.salaoUndo.length>0; };
  ok(move(),'CA7 (7): a mesa se move e há o que desfazer'); ok(g.buyToalhas(),'CA7 (7): compra as toalhas'); const t=v();
  ok(g.desfazerSalao()===false && v()===t,'CA7 (7): depois das toalhas não desfaz ('+t+' → '+v()+')');
  const H2=jogo('avenida'), g2=H2.g; const m=g2.save.salao.mesas[0]; g2.moverMesa(0,m.x+10,m.y);
  g2.buyToalha(0); ok(g2.desfazerSalao()===false,'CA7 (7): depois de uma toalha também não');
  const H3=jogo('avenida'), g3=H3.g; const m3=g3.save.salao.mesas[0]; g3.moverMesa(0,m3.x+10,m3.y);
  g3.trocaPonto(H3.L.PONTOS.find(p=>p.id==='terraco')); ok(g3.desfazerSalao()===false,'CA7 (7): depois da mudança de ponto não'); });

await bloco('CA8',()=>{ const {L}=load(); const cv=Array.from({length:49},(_,i)=>'c'+i);
  const s=L.normSave(salva('terraco',{ cardVisto:cv })); ok(s.cardVisto.length===49,'CA8 (8): os 49 cartões vistos voltam ('+s.cardVisto.length+')'); });

await bloco('CA9',()=>{ const H=load(), {L,els,store}=H; ok(!L.Sfx.muted,'CA9 (9): começa com som'); els['btn-som-menu'].fire('click');
  ok(L.Sfx.muted && store.lcc2_mudo==='1','CA9 (9): o botão do menu desliga e guarda');
  const H2=load({ store }); ok(H2.L.Sfx.muted,'CA9 (9): abrindo de novo, segue desligado');
  ok(H2.els['btn-som-menu'].classList.contains('mudo') && H2.els['btn-som-menu'].title==='Ligar o som' && H2.els['btn-som-menu'].getAttribute('aria-label')==='Ligar o som','CA9 (9): o botão diz "Ligar o som"');
  H2.els['btn-som-pausa'].fire('click'); ok(!H2.L.Sfx.muted && H2.store.lcc2_mudo==='' && H2.els['btn-som-menu'].title==='Desligar o som','CA9 (9): o botão da pausa liga e grava vazio'); });

const volta=H=>(H.win._l.popstate||[]).forEach(f=>f({}));
await bloco('CA10',()=>{ const H=jogo('garagem',{ dia:5 },{ history:HIS }), {g,els,L}=H;
  g.startDay(5); g.begin(); ok(g.state==='playing','CA10 (10): o dia roda'); volta(H); ok(g.state==='paused','CA10 (10): voltar pausa ('+g.state+')');
  volta(H); ok(g.state==='playing','CA10 (10): na pausa, voltar continua ('+g.state+')');
  g.setState('menu'); els['btn-manual'].fire('click'); ok(mostra(H,'ov-manual'),'CA10 (10): o Manual abre'); volta(H); ok(!mostra(H,'ov-manual') && mostra(H,'ov-menu'),'CA10 (10): voltar fecha o Manual');
  g.pause(); g.startDay(5); g.begin(); g.pause(); els['btn-pause-manual']&&els['btn-pause-manual'].fire('click');
  g.setState('playing'); L.falar([['bia','oi'],['bia','tchau']],()=>{}); const i=g.conversa&&g.conversa.i; volta(H);
  ok(g.conversa && g.conversa.i===i && g.state==='playing','CA10 (10): na conversa, voltar não faz nada');
  const H2=jogo('garagem',{ dia:5 },{ history:{ pushState(){}, back(){ this.voltou=1; } } }); H2.g.setState('menu'); volta(H2); ok(H2.g.state==='menu','CA10 (10): no menu, sai'); });

await bloco('CA11',()=>{ const H=jogo('garagem',{ dia:5 }), {g,els,L}=H;
  g.startDay(5); g.begin(); g.pause(); els['ov-pause'].classList.add('show'); els['ov-pause'].classList.remove('show'); els['ov-manual'].classList.add('show');
  tecla(H,' '); ok(g.state==='paused','CA11 (11): com o Manual aberto pela pausa, o espaço não recomeça ('+g.state+')');
  els['ov-manual'].classList.remove('show'); els['ov-pause'].classList.add('show'); tecla(H,' '); ok(g.state==='playing','CA11 (11): com a pausa à vista, o espaço continua');
  L.falar([['bia','oi'],['bia','tchau']],()=>{}); const i=g.conversa.i; tecla(H,'Enter',{ repeat:true }); ok(g.conversa.i===i,'CA11 (11): Enter segurado não muda a fala');
  const log=[]; L.Sfx.ctx={ state:'running', suspend(){ log.push('suspend'); this.state='suspended'; }, resume(){ log.push('resume'); this.state='running'; } };
  visivel(H,true); visivel(H,false); ok(log.join()==='suspend,resume','CA11 (11): escondida, o som para e volta ('+log.join()+')'); });

console.log('\n'+(total-fails)+'/'+total+' ok; fails = '+fails); process.exit(fails?1:0);
})();
