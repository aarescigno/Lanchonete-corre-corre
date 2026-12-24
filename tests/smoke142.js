// v12.14.6: só deitado, e as avaliações que faltavam (etapa 24g). Spec: docs/spec-v12.14.6.md. CA1 a CA8 (o CA9 é o balance; o CA10, a captura shot_v12_14_6.js).
const fs=require('fs'), path=require('path');
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const bloco=async(nome,fn)=>{ try{ await fn(); }catch(e){ total++; fails++; console.log('FAIL: '+nome+' lançou '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ')); } };
const tique=()=>new Promise(r=>setTimeout(r,0));
const ov=(H,id)=>H.els[id].classList.contains('show');
const gira=(H,emPe)=>{ H.midia.retrato=emPe; (H.win._l.resize||[]).forEach(f=>f({})); };
const tela=o=>{ const H=load(Object.assign({ toque:true },o||{})); H.doc.createTextNode=t=>({textContent:String(t),children:[]}); return H; };
/* o laço: n quadros, com o relógio do navegador andando de ms em ms */
let relogio=1000; const quadros=(H,n,ms)=>{ for(let i=0;i<n;i++){ relogio+=ms||16; H.win.__frame(relogio); } };
const som=H=>{ const r=[]; const S=H.L.Sfx; S.suspend=()=>r.push('suspend'); S.resume=()=>r.push('resume'); return r; };
const desenhos=H=>{ const c={ n:0 }; H.ctx.setTransform=()=>{ c.n++; }; return c; };
const dia=o=>{ const H=tela(o), {g}=H; g.startDay(1); H.els['btn-start'].fire('click'); return H; };
const tecla=(H,key)=>{ let pd=0; (H.win._l.keydown||[]).forEach(f=>f({ key, preventDefault(){ pd++; }, target:{ tagName:'DIV' } })); return pd; };
const acha=(e,t)=>{ if(e.textContent===t) return e; for(const c of (e.children||[])){ const r=acha(c,t); if(r) return r; } return null; };

(async()=>{
await bloco('CA1',()=>{
  const H=tela({ retrato:true });
  ok(ov(H,'girar') && H.els['stage'].inert===true,'CA1: toque e em pé, o #girar aparece e o #stage fica inert');
  const P=load({ retrato:true, toque:false });
  ok(!ov(P,'girar') && !P.els['stage'].inert,'CA1: em pé sem toque, não aparece');
  const D=tela();
  ok(!ov(D,'girar') && !D.els['stage'].inert,'CA1: deitado com toque, não aparece'); });

await bloco('CA2',()=>{
  const H=dia(), {g}=H, r=som(H), d=desenhos(H);
  quadros(H,30); ok(g.state==='playing' && d.n>0,'CA2: o dia roda e o laço desenha');
  gira(H,true); ok(g.state==='paused' && r.includes('suspend') && ov(H,'girar'),'CA2: em pé, o dia pausa e o som para');
  const c0=g.clock, d0=d.n; quadros(H,60);
  ok(g.clock===c0 && d.n===d0,'CA2: 60 quadros não mudam o relógio nem desenham');
  r.length=0; gira(H,false);
  ok(!ov(H,'girar') && !H.els['stage'].inert && r.includes('resume') && g.state==='paused' && ov(H,'ov-pause'),'CA2: ao virar, o aviso some, o som volta e o dia segue na pausa');
  quadros(H,2); ok(d.n>d0,'CA2: depois de virar, o laço volta a desenhar'); });

await bloco('CA3',()=>{
  const H=tela({ abertura:true }), {L}=H;
  quadros(H,5); const ab=L.aberturaAtual();
  ok(!!ab,'CA3: a abertura está tocando');
  gira(H,true); const t0=ab.t, i0=ab.i, tm0=ab.tm; quadros(H,60);
  ok(ab.t===t0 && ab.i===i0 && ab.tm===tm0,'CA3: na abertura, 60 quadros com o aviso não avançam nada');
  gira(H,false); relogio+=5000; quadros(H,1);
  ok(ab.tm-tm0<=0.0501 && ab.tm>=tm0,'CA3: ao virar, o 1º quadro da abertura avança no máximo 0,05 s ('+(ab.tm-tm0).toFixed(3)+')');
  const C=tela(), {g}=C; g.conversa=new C.L.Conversa(C.L.HISTORIA[0].antes,null,false); g.setState('menu');
  const cv=g.conversa; quadros(C,5);
  gira(C,true); const c0=cv.t; quadros(C,60);
  ok(cv.t===c0 && cv.i===0,'CA3: na conversa, 60 quadros com o aviso não avançam nada');
  gira(C,false); relogio+=5000; quadros(C,1);
  ok(cv.t-c0<=0.0501 && cv.t>=c0,'CA3: ao virar, o 1º quadro da conversa avança no máximo 0,05 s ('+(cv.t-c0).toFixed(3)+')'); });

await bloco('CA4',()=>{
  const hist={ voltou:0, push:0, pushState(){ this.push++; }, back(){ this.voltou++; } };
  const H=dia({ history:hist }), {g,L}=H, r=som(H);
  const pop=()=>(H.win._l.popstate||[]).forEach(f=>f({}));
  gira(H,true);
  const e0=g.state, m=['Enter',' ','Escape','p','P'].map(k=>tecla(H,k)).reduce((a,b)=>a+b,0);
  ok(g.state===e0 && g.state==='paused' && !m,'CA4: Enter, espaço, Esc e P não fazem nada');
  pop(); ok(g.state==='paused' && ov(H,'ov-pause') && !hist.voltou,'CA4: o voltar no dia não muda o state nem fecha a pausa');
  L.abrirManual(null,'menu'); g.setState('menu'); H.els['ov-manual'].classList.add('show'); H.els['ov-menu'].classList.remove('show');
  pop(); ok(ov(H,'ov-manual') && !hist.voltou,'CA4: o voltar num painel não o fecha');
  H.els['ov-manual'].classList.remove('show'); H.els['ov-menu'].classList.add('show');
  pop(); ok(hist.voltou===1,'CA4: no menu, o voltar sai, como hoje');
  r.length=0; H.doc.hidden=true; (H.doc._l.visibilitychange||[]).forEach(f=>f()); H.doc.hidden=false; (H.doc._l.visibilitychange||[]).forEach(f=>f());
  ok(!r.includes('resume'),'CA4: a volta da página escondida não chama resume'); });

await bloco('CA5',async()=>{
  const prepara=(o)=>{ const chamadas=[], H=tela(Object.assign({ screen:{ orientation:o.semLock?{}:{ lock:q=>{ chamadas.push('lock:'+q); return o.recusa?Promise.reject(new Error('não')):Promise.resolve(); } } } },o));
    H.doc.fullscreenEnabled=true; H.doc.documentElement={ requestFullscreen(){ chamadas.push('tela'); return Promise.resolve(); } }; H.doc.exitFullscreen=()=>{ chamadas.push('sai'); return Promise.resolve(); };
    gira(H,true); return { H, chamadas }; };
  const vis=(H,id)=>H.els[id].style.display!=='none';
  const A=prepara({});
  ok(vis(A.H,'btn-girar') && !vis(A.H,'girar-dica'),'CA5: com tela cheia e lock, o botão aparece e a dica não');
  A.H.els['btn-girar'].fire('click'); await tique(); await tique();
  ok(A.chamadas.join()==='tela,lock:landscape','CA5: o clique chama requestFullscreen e lock("landscape") nessa ordem ('+A.chamadas.join()+')');
  const B=prepara({ semLock:true });
  ok(!vis(B.H,'btn-girar') && vis(B.H,'girar-dica'),'CA5: sem o lock, só a dica');
  const C=prepara({ recusa:true }); C.H.els['btn-girar'].fire('click'); await tique(); await tique(); await tique();
  ok(C.chamadas.includes('sai') && !vis(C.H,'btn-girar') && vis(C.H,'girar-dica'),'CA5: com o lock recusado, sai da tela cheia, o botão some e a dica aparece ('+C.chamadas.join()+')'); });

await bloco('CA6',()=>{
  const h=fs.readFileSync(path.join(__dirname,'..','lanchonete.html'),'utf8');
  ['Vire a tela para jogar','Jogar deitado','Se a tela não virar, ligue a rotação automática.','Ver o aviso de virar'].forEach(t=>ok(h.includes(t),'CA6: o texto "'+t+'" está no lanchonete.html')); });

await bloco('CA7',()=>{
  const H=load(), {g,L}=H; H.doc.createTextNode=t=>({textContent:String(t),children:[]});
  L.DEV.on=true; L.DEV.real=true; L.DEV.aba='historia'; g.setState('menu'); L.abrirDev();
  const b=acha(H.els['dev-body'],'Ver o aviso de virar');
  ok(!!b,'CA7: o botão está no painel do modo dev');
  b.fire('click'); ok(ov(H,'girar') && H.els['stage'].inert===true,'CA7: mostra o aviso em qualquer aparelho');
  H.els['btn-girar'].fire('click'); H.els['girar'].fire('click',{ target:H.els['btn-girar'] });
  ok(ov(H,'girar'),'CA7: o toque no botão não fecha');
  H.els['girar'].fire('click',{ target:H.els['girar'] }); ok(!ov(H,'girar') && !H.els['stage'].inert,'CA7: um toque fora do botão fecha'); });

await bloco('CA8',()=>{
  const N_JOGOS=40, AG=50; let maus=0, poucos=0, n=0;
  for(let j=0;j<N_JOGOS;j++){
    const H=load({ historia:true }), {g,L}=H;
    g.save=L.normSave({ histV:1, cap:8, dia:10, maxDay:10, bank:5000, v10:1, up:{ tenis:true, fogaoInd:true }, daniCursos:{ confCaseira:1 }, equipe:{ tonhao:3, dani:2, anselmo:2 }, salao:{ ponto:'terraco' } }); g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.startDay(10);
    const d=Object.assign({},g.day,{ vip:0.1+0.02*(j%10), groups:4+j%9 });
    for(let i=0;i<AG;i++){ const sc=g.buildSchedule(d); const comuns=sc.filter(s=>!(s.vip) && !s.exig); const av=comuns.filter(s=>s.av).length; n++;
      if(comuns.length<7) poucos++; if(av!==Math.min(L.AVAL.porDia,comuns.length)) maus++; } }
  ok(n===2000 && maus===0,'CA8: em '+n+' agendas do Terraço, avaliam sempre min(4, comuns) ('+maus+' erradas)');
  ok(poucos>0,'CA8: há dias com menos de 7 comuns na conta ('+poucos+')'); });

console.log('\nsmoke142: '+total+' checagens, fails='+fails); process.exit(fails?1:0);
})();
