// macaco: toques, botões da tela e chamadas públicas aleatórias. node macaco.js SEED PASSOS [modo]
const fs=require('fs'); const load=require('./harness.js');
const prng=s=>{ let a=(s*2654435761)>>>0; return ()=>{ a=(a+0x6D2B79F5)|0; let t=Math.imul(a^(a>>>15),1|a); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }; };
const html=fs.readFileSync('/home/user/Lanchonete-corre-corre/src/02-telas.html','utf8');
// ids por tela (para saber que botões estão à vista)
const TELAS={}; { let cur=null; html.split('\n').forEach(l=>{ const m=l.match(/<div class="ov[^"]*" id="(ov-[a-z-]+)"/); if(m){ cur=m[1]; TELAS[cur]=[]; } (l.match(/id="([^"]+)"/g)||[]).forEach(x=>{ const id=x.slice(4,-1); if(cur&&id!==cur) TELAS[cur].push(id); }); }); }
const BOTOES=new Set((html.match(/<button[^>]*id="([^"]+)"/g)||[]).map(x=>x.match(/id="([^"]+)"/)[1]));
const DIAS={ garagem:12, industrial:30, avenida:45, terraco:65 }, CAPS={ garagem:[1,2,3,4], industrial:[4,5,6], avenida:[6,7,8,9], terraco:[9,10,11,12,13,14,15] };
module.exports.TELAS=TELAS;
module.exports.roda=function(seed,passos,modo,opt){
  opt=opt||{}; const mr=prng(seed), R=n=>Math.floor(mr()*n), P=a=>a[R(a.length)];
  const realRand=Math.random; Math.random=prng(seed+77777);
  const falhas=[]; const vistos=new Set(); const trilha=[];
  try{
    const ponto=opt.ponto||P(['garagem','industrial','avenida','terraco']), cap=P(CAPS[ponto]);
    const rich=mr()<0.7;
    const sv0={ cardV:1,histV:1,capV:6,tonDeg:1,torneira:true,daniXp:1,avalEsc:2,v10:1,balcaoV:1, dia:DIAS[ponto], cap, conversa:null, bank:rich?20000+R(20000):R(1500), salao:{ponto}, up:{}, cursos:{}, treino:true,
      aval:Array.from({length:15},()=>[4,4,4,4,4].map(x=>x-mr())), equipe:{tonhao:R(3),dani:1+R(3)}, daniCursos:{confCaseira:mr()<.6}, jocaCursos:{espresso:mr()<.4}, vipVisto:1 };
    if(sv0.daniCursos.confCaseira) sv0.equipe.joca=2; if(ponto!=='garagem'&&mr()<.5) sv0.equipe.cami=1;
    const dev=modo==='dev';
    const ini={ lcc2_save:JSON.stringify(sv0) }; if(dev){ ini.lcc2_dev="1"; ini.lcc2_dev_real=mr()<.5?"1":"0"; ini.lcc2_save_dev=JSON.stringify(sv0); }
    const H=load({historia:true,imprevistos:true,notaBaixa:true,store:ini}); const {g,L,els,ctx}=H; const store=H.store, real0=store.lcc2_save;
    g.setCorta(true);
    const anota=(tipo,msg)=>{ const k=tipo+'|'+String(msg).replace(/[-\d.]+/g,'#').slice(0,160); if(vistos.has(k)) return; vistos.add(k); falhas.push({tipo,msg,passo:trilha.length,ult:trilha.slice(-6)}); };
    const canon=x=>JSON.stringify(x,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.keys(v).sort().reduce((o,k)=>{o[k]=v[k];return o;},{}):v); let div=new Set();
    const visivel=()=>Object.keys(TELAS).filter(id=>els[id]&&els[id].classList.contains('show'));
    const botoes=()=>{ const o=[]; let v=visivel(); if(v.indexOf('ov-dev')>=0) v=['ov-dev'];
      v.forEach(t=>TELAS[t].forEach(id=>{ const e=els[id]; if(!e) return; if(BOTOES.has(id)){ if(!e.disabled&&e.style.display!=='none'&&(e.listeners.click||[]).length) o.push([e,'#'+id]); }
        const rec=(x,pr)=>{ (x.children||[]).forEach((c,i)=>{ if(c.tagName==='BUTTON'&&!c.disabled&&(c.listeners.click||[]).length&&c.style.display!=='none') o.push([c,pr+'>'+(c.textContent||(c.attrs&&(c.attrs['data-ficha']||c.attrs['aria-label']))||i)]); rec(c,pr); }); }; if(!BOTOES.has(id)) rec(e,'#'+id); }));
      if(dev&&els.devbadge&&v.indexOf('ov-dev')<0) o.push([els.devbadge,'#devbadge']);
      return o; };
    const fin=(n,v)=>{ if(typeof v!=='number'||!isFinite(v)) anota('NaN',n+'='+v); };
    const checa=(nome,b0)=>{
      const sv=g.save, sal=sv.salao;
      fin('bank',sv.bank); fin('money',g.money); fin('custo',g.custo); fin('pontos',g.pontos); fin('bia.x',g.bia.x); fin('bia.y',g.bia.y); fin('contas',g.contas); fin('paid',g.paid); fin('lucro',g.lucro); fin('estrelas',sv.estrelas); fin('lucroTot',sv.lucroTot); fin('liaPrato',sv.liaPrato);
      const lug=L.salaoLugares(sal.mesas)+L.salaoLugares(sal.estoque||[]);
      if(g.mode!=='semfim'&&g.mode!=='treino'){ if(lug>g.ponto.lugares) anota('salao','lugares '+lug+' > '+g.ponto.lugares+' em '+g.ponto.id+' após '+nome); const w=L.salaoProblema(sal.mesas,g.ponto); if(w) anota('salao',w+' em '+g.ponto.id+' após '+nome); if(g.tables.length!==sal.mesas.length&&!g.treino) anota('salao','tables '+g.tables.length+' != mesas '+sal.mesas.length+' após '+nome+' st '+g.state); }
      if(sv.bank<0&&b0>=0&&g.state==='shop') anota('dinheiro','negativo na lojinha após '+nome+': '+b0+' → '+sv.bank);
      if(g.state==='playing'||g.state==='paused'){
        const nq=new Set(); g.queue.forEach(q=>{ if(nq.has(q)) anota('fila','duplicado na fila após '+nome); nq.add(q); if(q.state!=='queue') anota('fila','estado '+q.state+' na fila após '+nome); if(g.groups.indexOf(q)<0) anota('fila','na fila e fora de groups após '+nome); });
        g.tables.forEach(t=>{ if(t.group){ if(t.group.table!==t) anota('mesa','grupo sem a mesa certa ('+t.group.state+') após '+nome); if(g.groups.indexOf(t.group)<0) anota('mesa','grupo da mesa fora de groups ('+t.group.state+') após '+nome); if(t.dirty) anota('mesa','mesa suja com grupo após '+nome); if(t.seats<t.group.size) anota('mesa','grupo maior que a mesa após '+nome); } });
        g.groups.forEach(q=>{ if(q.table&&q.table.group!==q) anota('mesa','q.table não aponta de volta ('+q.state+') após '+nome); if(!(q.hearts>=0&&q.hearts<=5)) anota('coracao','hearts '+q.hearts+' '+q.state); });
        if(g.sel&&g.queue.indexOf(g.sel)<0) anota('sel','selecionado fora da fila ('+g.sel.state+') após '+nome);
        if(g.drag&&g.queue.indexOf(g.drag.g)<0) anota('drag','arrastado fora da fila ('+g.drag.g.state+') após '+nome);
        const cs=g.cmdFree; if(new Set(cs).size!==cs.length) anota('cmd','número de comanda repetido após '+nome);
        if(g.bia.acts.length>L.filaMax(g.up)) anota('bia','fila de ações '+g.bia.acts.length+' > '+L.filaMax(g.up)+' após '+nome);
        if(g.kitchen.clean<0) anota('louca','pratos limpos '+g.kitchen.clean+' após '+nome); if(g.trash<0) anota('lixo','lixo '+g.trash);
      }
      if(dev&&store.lcc2_save!==real0) anota('save','save de verdade mudou no modo dev após '+nome);
      // o que está gravado é o que está na memória (fora de jogo de mentira)
      if(g.state==='shop'&&!g.salvo){ const o=JSON.parse(store[dev&&L.DEV.on?'lcc2_save_dev':'lcc2_save']||'null'); const m=JSON.parse(JSON.stringify(sv)); if(!o) return; const agora=new Set();
        const D=(tipo,k,msg)=>{ agora.add(tipo+k); if(!div.has(tipo+k)) anota(tipo,msg); };
        ['bank','salao','decor','moveis','equipe','up','cursos','manut'].forEach(k=>{ if(canon(o[k])!==canon(m[k])) D('gravado',k,k+' da memória difere do gravado após '+nome); });
        { const n=L.normSave(JSON.parse(JSON.stringify(o))); const S=x=>({p:x.ponto,m:x.mesas,e:x.estoque||[]});
          Object.keys(n).forEach(k=>{ if(k==='equipe'||k==='guia'||k==='caixa'||!(k in o)) return; const a=canon(k==='salao'?S(n.salao):n[k]), b=canon(k==='salao'?S(o.salao):o[k]); if(a!==b) D('recarga',k,k+' muda ao recarregar após '+nome+': '+String(b).slice(0,400)+' → '+String(a).slice(0,400)); });
          const eq=o.equipe,en=n.equipe; Object.keys(en).forEach(k=>{ if(canon(eq[k])!==canon(en[k])) D('recarga','eq.'+k,'equipe.'+k+' muda ao recarregar após '+nome+': '+JSON.stringify(eq[k])+' → '+JSON.stringify(en[k])); }); }
        div=agora; }
    };
    const faz=(nome,fn)=>{ trilha.push(nome); const b0=g.save.bank; try{ fn(); }catch(e){ anota('excecao',nome+': '+String(e&&e.stack||e).split('\n').slice(0,4).join(' | ')); } checa(nome.replace(/\(.*/,''),b0); };
    const ev=(x,y,id,tp)=>({clientX:x*960/1220,clientY:y,pointerId:id||1,pointerType:tp||'touch',preventDefault(){}});
    const c=els.c;
    const ups=['tenis','corrida','cafeteira','bandeja','sudoku','ventilador','triturador','pratos','louca','luvas','maquina','bandejaG','amortece','pochete','gala','cardMesa','compactador','campainha','arcond','lavaLoucas','luzJantar','clima','balcaoDrinks'];
    const loja=[
      ()=>{const i=P(ups); return ['buy('+i+')',()=>g.buy(i)];}, ()=>{const s=P([2,4]); return ['buyMesa('+s+')',()=>g.buyMesa(s)];},
      ()=>{const i=R(12),e=mr()<.3; return ['virarMesa('+i+','+e+')',()=>g.virarMesa(i,e)];}, ()=>{const i=R(12),e=mr()<.3; return ['venderMesa('+i+','+e+')',()=>g.venderMesa(i,e)];},
      ()=>{const i=R(12),k=R(4),e=mr()<.3; return ['pintarMesa('+i+','+k+','+e+')',()=>g.pintarMesa(i,k,e)];}, ()=>{const i=R(12),x=R(80)*10,y=100+R(45)*10; return ['moverMesa('+i+','+x+','+y+')',()=>g.moverMesa(i,x,y)];},
      ()=>{const i=R(12); return ['guardarMesa('+i+')',()=>g.guardarMesa(i)];}, ()=>{const i=R(4); if(mr()<.5) return ['tirarMesa('+i+')',()=>g.tirarMesa(i)]; const x=R(80)*10,y=100+R(45)*10; return ['tirarMesa('+i+','+x+','+y+')',()=>g.tirarMesa(i,x,y)];},
      ()=>{const d=P(L.DECOR).id; return ['buyDecor('+d+')',()=>g.buyDecor(d)];}, ()=>{const d=P(L.DECOR).id,o=mr()<.5; return ['mostraDecor('+d+','+o+')',()=>g.mostraDecor(d,o)];},
      ()=>{const d=P(L.MOVEIS).id; return ['buyMovel('+d+')',()=>g.buyMovel(d)];}, ()=>{const i=R(12),e=mr()<.3; return ['buyToalha('+i+','+e+')',()=>g.buyToalha(i,e)];}, ()=>['buyToalhas()',()=>g.buyToalhas()],
      ()=>['arrumarSalao()',()=>g.arrumarSalao()], ()=>['desfazerSalao()',()=>g.desfazerSalao()], ()=>{const i=R(12); return ['camiMesa('+i+')',()=>g.camiMesa(i)];},
      ()=>{const k=P(['tonhao','dani','joca','cami','anselmo','lia','couvert','musica','tvs','tv','som','taxa']),v=k==='couvert'||k==='tv'||k==='som'||k==='taxa'?mr()<.7:R(6); if((k==='taxa'&&(g.ponto.nivel!==3||!g.save.equipe.couvert))||((k==='tv'||k==='som')&&g.ponto.nivel>1)) return ['nada',()=>0]; return ['setStaff('+k+','+v+')',()=>g.setStaff(k,v)];},
      ()=>{const i=P(L.CURSOS).id; return ['buyCurso('+i+')',()=>g.buyCurso(i)];}, ()=>{const i=P(L.DANI_CURSOS).id; return ['buyDaniCurso('+i+')',()=>g.buyDaniCurso(i)];}, ()=>{const i=P(L.JOCA_CURSOS).id; return ['buyJocaCurso('+i+')',()=>g.buyJocaCurso(i)];},
      ()=>{const i=P(L.CAMI_CURSOS).id; return ['buyCamiCurso('+i+')',()=>g.buyCamiCurso(i)];}, ()=>{const i=P(L.ANSELMO_CURSOS).id; return ['buyAnselmoCurso('+i+')',()=>g.buyAnselmoCurso(i)];}, ()=>{const i=P(L.LIA_CURSOS).id; return ['buyLiaCurso('+i+')',()=>g.buyLiaCurso(i)];},
      ()=>{const a=P([['tvs'],['fogaoInd'],['assento','cadeira'],['assento','banco'],['assento','sofa'],['assento','poltrona']]); return ['comprarInd('+a+')',()=>g.comprarInd(a[0],a[1])];},
      ()=>{const v=P([500,1000,2000,4000,8000]); return ['emprestar('+v+')',()=>g.emprestar(v)];}, ()=>{const v=R(900); return ['amortizar('+v+')',()=>g.amortizar(v)];}, ()=>['quitar()',()=>g.quitar()],
      ()=>{const d=P(L.DIVULGA).id; return ['setDivulga('+d+')',()=>g.setDivulga(d)];}, ()=>['revisarTudo()',()=>g.revisarTudo()], ()=>['mudarPonto()',()=>mr()<.3&&g.mudarPonto()], ()=>['buyBarraca()',()=>g.buyBarraca()], ()=>['buyRosa()',()=>g.buyRosa()], ()=>['marcaNoite()',()=>g.marcaNoite()], ()=>{const o=mr()<.5; return ['setCorta('+o+')',()=>g.setCorta(o)];},
      ()=>{const q=P(['toggleDaniTask','toggleJocaTask','toggleCamiTask']),t=P(['pratos','lavar','suco','lixo','cafe','doces','pedido']); return [q+'('+t+')',()=>g[q](t)];}, ()=>{const m=P(['tarefas','mesas','tudo']); return ['setCamiModo('+m+')',()=>g.setCamiModo(m)];} ];
    const render=()=>{ L.render(g,ctx); };
    const evita=opt.evita||(()=>false);
    let id=1;
    for(let n=0;n<passos;n++){
      const st=g.state;
      if(g.conversa){ faz('conv',()=>c.fire('pointerdown',ev(500,300))); if(mr()<.3&&g.conversa) faz('convpula',()=>els['btn-conv-pular'].fire('click')); faz('upd',()=>g.update(0.05)); continue; }
      const devAberto=els['ov-dev']&&els['ov-dev'].classList.contains('show');
      if(st==='playing'&&!devAberto){
        const r=mr();
        if(r<.55){ const k=1+R(opt.rapido?200:40); faz('upd('+k+')',()=>{ for(let i=0;i<k&&g.state==='playing';i++) g.update(0.05); }); if(mr()<.2) faz('render',render); }
        else if(r<.93){ // toque num alvo de verdade ou num ponto qualquer
          let x,y; const q=mr();
          if(q<.3&&g.queue.length){ const a=P(g.queue); x=a.x+g.cam; y=a.y-20; } else if(q<.65){ const t=P(g.tables); x=t.cx+g.cam; y=t.cy; } else if(q<.85){ const k=P(Object.keys(L.STATIONS)), rr=L.STATIONS[k].rect; x=rr.x+rr.w/2+g.cam; y=rr.y+rr.h/2; } else { x=R(1220); y=R(600); }
          const tp=P(['touch','mouse']);
          faz('down('+Math.round(x)+','+Math.round(y)+')',()=>c.fire('pointerdown',ev(x,y,1,tp)));
          if(g.drag&&mr()<.6){ const t=P(g.tables), k=R(30); if(mr()<.4) faz('upd('+k+')',()=>{ for(let i=0;i<k&&g.state==='playing';i++) g.update(0.05); }); faz('move',()=>{ c.fire('pointermove',ev(t.cx+g.cam-60,t.cy+30,1,tp)); c.fire('pointermove',ev(t.cx+g.cam,t.cy,1,tp)); }); if(mr()<.3) faz('upd('+k+')',()=>{ for(let i=0;i<k&&g.state==='playing';i++) g.update(0.05); }); if(mr()<.1) faz('pause',()=>g.pause()); faz('up',()=>c.fire('pointerup',ev(t.cx+g.cam,t.cy,1,tp))); }
          else if(mr()<.95) faz('up',()=>c.fire('pointerup',ev(x,y,1,tp)));
        } else if(r<.95) faz('pause',()=>g.pause());
        else if(dev&&r<.96) faz('devbadge',()=>els.devbadge.fire('click'));
        else faz('upd(600)',()=>{ for(let i=0;i<600&&g.state==='playing';i++) g.update(0.05); });
        continue;
      }
      if(st==='shop'&&!devAberto&&mr()<.6){ const [nome,fn]=P(loja)(); if(!evita(nome)) faz(nome,fn); if(mr()<.03) faz('render',render); continue; }
      if((st==='paused')&&!devAberto&&mr()<.5){ faz('resume',()=>g.resume()); continue; }
      if(st==='shop'&&!devAberto&&mr()<.05){ faz('#btn-shop-go',()=>els['btn-shop-go'].fire('click')); continue; }
      if(st==='intro'&&mr()<.7){ faz('#btn-start',()=>els['btn-start'].fire('click')); continue; }
      const bs=botoes().filter(b=>!/btn-reset$|btn-atu|btn-app|btn-dev-off|copia|Copiar/.test(b[1]));
      if(!bs.length){ faz('canvas',()=>c.fire('pointerdown',ev(R(1220),R(600)))); faz('upd',()=>{ for(let i=0;i<10;i++) g.update(0.05); }); if(!botoes().length&&st===g.state) { if(opt.verb) console.log('sem botões em',st,visivel()); if(st!=='playing') anota('preso','sem botão à vista no estado '+st+' '+visivel()); } continue; }
      const b=P(bs); if(!evita(b[1])) faz(b[1]+' @'+st,()=>b[0].fire('click')); if(mr()<.05) faz('render',render);
    }
    return { falhas, trilha, g, H, info:{ponto,cap,dia:g.save.dia,estado:g.state,bank:g.save.bank} };
  } finally { Math.random=realRand; }
};
if(require.main===module){
  const [,,s0,s1,passos,modo]=process.argv; const cont={}, ex={}; let dias=0,t=Date.now();
  for(let s=+s0;s<=+s1;s++){ let r; try{ r=module.exports.roda(s,+passos,modo); }catch(e){ console.log('seed',s,'MACACO quebrou',e.stack.split('\n').slice(0,4).join('|')); continue; }
    r.falhas.forEach(f=>{ const k=f.tipo+'|'+String(f.msg).replace(/[-\d.]+/g,'#').slice(0,200); cont[k]=(cont[k]||0)+1; if(!ex[k]) ex[k]={seed:s,passo:f.passo,msg:String(f.msg).slice(0,420),ult:f.ult}; });
    if(process.env.V) console.log(s,JSON.stringify(r.info));
    r.falhas.forEach(f=>{ const k=f.tipo+'|'+String(f.msg).replace(/[-\d.]+/g,'#').slice(0,200); if(cont[k]===1) console.log('NOVA seed '+s+' passo '+f.passo+' ['+f.tipo+'] '+String(f.msg).slice(0,700)+'\n      '+f.ult.join(' ; ')); }); console.log('fim da semente',s,JSON.stringify(r.info),((Date.now()-t)/1000|0)+'s'); }
  Object.keys(cont).sort((a,b)=>cont[b]-cont[a]).forEach(k=>console.log(cont[k]+'x',k.slice(0,150)));
  console.log('tempo',Date.now()-t,'ms');
}
