// joga dias inteiros nos 4 pontos com invariantes
const load=require('./harness.js'), mkBot=require('./bot.js');
const N=+process.env.N||6, DIAS=+process.env.DIAS||12, SEM=+process.env.SEM||1;
let seed=SEM; function rnd(){ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }
if(!process.env.LIVRE) Math.random=rnd;
const R=(a,b)=>Math.floor(a+rnd()*(b-a+1)), P=a=>a[R(0,a.length-1)];
const CFG={
 garagem:{ponto:'garagem',cap:1,dia:1,novo:true},
 industrial:{cap:4,dia:14,bank:3000,eq:{tonhao:2,dani:2}},
 avenida:{cap:6,dia:30,bank:6000,eq:{tonhao:4,dani:3,joca:2}},
 terraco:{cap:9,dia:50,bank:15000,eq:{tonhao:6,dani:4,joca:3,cami:2,anselmo:2}},
 t12:{ponto:'terraco',cap:12,dia:70,bank:20000,eq:{tonhao:8,dani:4,joca:4,cami:5,anselmo:3,lia:3}},
 t13:{ponto:'terraco',cap:13,dia:80,bank:20000,eq:{tonhao:8,dani:4,joca:4,cami:5,anselmo:3,lia:3},x:{guia:{n:0,prox:82,v:[]}}},
 t14:{ponto:'terraco',cap:14,dia:90,bank:20000,eq:{tonhao:8,dani:4,joca:4,cami:5,anselmo:3,lia:3},x:{guia:{n:2,prox:0,v:[{d:80,it:[2,2,2,1,1]},{d:85,it:[2,2,2,1,1]}]}}} };
const falhas={}; const F=(k,m)=>{ (falhas[k]=falhas[k]||[]).push(m); };
let dias=0, stats={tom:0,forc:0,atr:0,soc:0,enc:0,caps:{}};
for(const pt of (process.env.PT||'garagem,industrial,avenida,terraco').split(',')) for(let c=0;c<N;c++){
  const C=CFG[pt], H=load({historia:true,imprevistos:true,notaBaixa:true}), {g,L}=H;
  if(C.novo) g.save=L.normSave({}); else g.save=L.normSave({histV:1,capV:6,v10:1,cardV:1,cap:C.cap,dia:C.dia,maxDay:C.dia,pontoDia:C.dia,bank:C.bank,equipe:C.eq,conversa:'antes',salao:{ponto:C.ponto||pt},up:{tenis:true},libera:{},treino:true,daniCursos:C.dia>14?{confCaseira:1}:{},jocaCursos:C.dia>30?{espresso:1}:{},evento:undefined,...(C.x||{})});
  if(process.env.POBRE) g.save.bank=R(-100,200);
  g.up=g.save.up; g.tablesKey=''; g.buildTables();
  const tag=()=>pt+' c'+c+' d'+g.save.dia+' cap'+g.save.cap;
  let saldo=g.save.bank;   // último saldo conferido
  const chk=(onde)=>{ const s=g.save;
    if(!Number.isInteger(s.bank)) F('bank','bank='+s.bank+' '+onde+' '+tag());
    const walk=(o,p)=>{ for(const k in o){ const v=o[k]; if(typeof v==='number'&&!isFinite(v)) F('NaN',p+k+'='+v+' '+onde+' '+tag()); else if(v&&typeof v==='object') walk(v,p+k+'.'); } }; walk(s,'');
    ['dia','estrelas','pontosTot','neg','daniTar','jocaTar','liaPrato','capAzul','capVezes','docesTot'].forEach(k=>{ if(!(s[k]>=0)) F('neg',k+'='+s[k]+' '+onde+' '+tag()); });
    const p=s.caixaPend; const delta=-p.mel-p.sal-p.man+p.emp-p.par; if(saldo+delta!==s.bank) F('livro','saldo '+saldo+' + pend '+delta+' != bank '+s.bank+' '+onde+' '+tag()+' '+JSON.stringify(p));
    const a=JSON.parse(JSON.stringify(s)), b=JSON.parse(JSON.stringify(L.normSave(JSON.parse(JSON.stringify(s)))));
    a.equipe.taxa=b.equipe.taxa; ['jocaFora','camiFora','anselmoFora','liaFora'].forEach(k=>delete a.equipe[k]);
    const ord=o=>Array.isArray(o)?o.map(ord):o&&typeof o==='object'?Object.keys(o).sort().reduce((r,k)=>{ if(o[k]!==0&&o[k]!==false&&o[k]!==undefined) r[k]=ord(o[k]); return r; },{}):o;
    for(const k of new Set([...Object.keys(a),...Object.keys(b)])){ a[k]=ord(a[k]); b[k]=ord(b[k]); }
    if(!a.vipVisto) b.vipVisto=a.vipVisto;
    for(const k of new Set([...Object.keys(a),...Object.keys(b)])) if(JSON.stringify(a[k])!==JSON.stringify(b[k])) F('norm','campo '+k+': '+JSON.stringify(a[k])+' -> '+JSON.stringify(b[k])+' ['+onde+'] '+tag());
  };
  const vivos={g,L};
  const flux=()=>{ let k=0; // passa as conversas
    while((g.conversa||L.aberturaAtual())&&k++<200){ if(g.conversa) g.conversa.pular(); else { const ab=L.aberturaAtual(); ab.pular(); } }
    for(const id of ['btn-guia','btn-continua']) if(H.els[id]) H.els[id].fire('click');
    if((g.conversa||L.aberturaAtual())&&k<200) return flux(); };
  try{
   for(let d=0;d<DIAS;d++){
    // lojinha
    if(g.save.dia>=2){ L.fluxoHistoria(()=>g.goShop(g.save.dia)); flux(); if(g.state!=='shop') g.goShop(g.save.dia); chk('loja');
      for(let i=0;i<R(0,14);i++){ const antes=g.save.bank, sv=g.save; let r, nome='';
        const op=R(0,24);
        if(op<=2){ const u=P(L.UPGRADES); nome='buy '+u.id; r=g.buy(u.id); }
        else if(op===3){ const u=P(L.CURSOS); nome='curso '+u.id; r=g.buyCurso(u.id); }
        else if(op===4){ const u=P(L.DANI_CURSOS); nome='dcurso '+u.id; r=g.buyDaniCurso(u.id); }
        else if(op===5){ const u=P(L.JOCA_CURSOS); nome='jcurso '+u.id; r=g.buyJocaCurso(u.id); }
        else if(op===6){ const u=P(L.CAMI_CURSOS); nome='ccurso '+u.id; r=g.buyCamiCurso(u.id); }
        else if(op===7){ const u=P(L.ANSELMO_CURSOS); nome='acurso '+u.id; r=g.buyAnselmoCurso(u.id); }
        else if(op===8){ const u=P(L.LIA_CURSOS); nome='lcurso '+u.id; r=g.buyLiaCurso(u.id); }
        else if(op<=10){ nome='mesa'; r=g.buyMesa(P([2,4])); }
        else if(op===11){ nome='virar'; r=g.virarMesa(R(0,6),rnd()<0.3); }
        else if(op===12){ nome='vender'; r=g.venderMesa(R(0,8),rnd()<0.3); }
        else if(op===13){ nome='decor'; r=g.buyDecor(P(L.DECOR).id); }
        else if(op===14){ nome='movel'; r=g.buyMovel(P(L.MOVEIS).id); }
        else if(op===15){ nome='toalha'; r=rnd()<0.3?g.buyToalhas():g.buyToalha(R(0,5),false); }
        else if(op===16){ nome='revisar'; r=g.revisar(P(['fogao','geladeira','cafeteira'])); }
        else if(op===17){ nome='emprestar'; r=g.emprestar(P([200,500,1000])); }
        else if(op===18){ nome='amortizar'; r=g.amortizar(R(1,400)); }
        else if(op===19){ nome='ind'; r=g.comprarInd(P(['tvs','fogaoInd','assento']),P(['cadeira','banco','sofa','poltrona'])); }
        else if(op===20){ nome='barraca'; r=g.buyBarraca(); }
        else if(op===21){ nome='rosa'; r=g.buyRosa(); }
        else if(op===22){ const k=P(['dani','joca','cami','anselmo','lia','tonhao','couvert','taxa','musica','tv','som','tvs']); const v=P([true,false]); nome='staff '+k; r=g.setStaff(k,['couvert','taxa','tv','som'].includes(k)?v:R(0,4)); }
        else if(op===23){ nome='divulga'; r=g.setDivulga(P(['boca','panfleto','redes'])); }
        else if(op===24){ nome='guarda'; r=rnd()<0.5?g.guardarMesa(R(0,5)):rnd()<0.5?g.tirarMesa(0):g.desfazerSalao(); }
        if(!r&&g.save.bank!==antes) F('falhaCobra',nome+' devolveu falso e mudou o caixa '+antes+'->'+g.save.bank+' '+tag());
        if(r&&g.save.bank<0&&antes>=0) F('compraNeg',nome+' deixou o caixa negativo '+antes+'->'+g.save.bank+' '+tag());
        chk(nome);
      }
      if(rnd()<0.25&&g.mudancaVisivel&&!g.mudancaFalta){ g.mudarPonto(); chk('mudar'); }
      if(g.noiteVisivel&&rnd()<0.5&&g.marcaNoite()) stats.noite=(stats.noite||0)+1;
      if(rnd()<0.2) g.setCorta(rnd()<0.6);
    } else { L.fluxoHistoria(()=>{}); flux(); }
    const n=g.save.dia; g.startDay(n); g.begin(); chk('begin'); 
    let bot=mkBot(g,L,{afiado:rnd()<0.6,conserto:rnd()<0.5?'todos':false}), k=0, bs=0, larga=rnd()<0.12?R(200,3000):0;
    const pratos=()=>{ if(!isFinite(g.kitchen.clean)) return null; const K=g.kitchen; };
    while(g.state==='playing'&&k++<12000){ if((bs=++bs%5)===0&&!(process.env.SEMBOT)) bot(); g.update(0.05);
      if(k%40===0){ for(const q of ['money','custo','pontos','trash']) if(!(g[q]>=0)) F('diaNeg',q+'='+g[q]+' '+tag()); if(g.kitchen.sinkN<0||g.kitchen.clean<0) F('diaNeg','pratos '+g.kitchen.sinkN+'/'+g.kitchen.clean+' '+tag()); }
      if(larga&&k===larga){ g.pause(); const e=g.encerrar(); stats.enc++; if(e){ const ul=g.save.caixa[g.save.caixa.length-1]; if(ul.saldo!==g.save.bank) F('enc','saldo da linha'); saldo-=e.multa; } g.startDay(n); g.begin(); chk('reinicio'); larga=0; }
    }
    if(g.state==='playing'){ F('trava','dia não acabou '+tag()+' clock '+g.clock); break; }
    dias++;
    const row=g.save.caixa[g.save.caixa.length-1];
    const esper=saldo+row.fat-row.ingr-row.contas-row.folha-row.div-row.mel-row.sal-row.man+(row.emp||0)-(row.par||0);
    if(esper!==row.saldo||row.saldo!==g.save.bank) F('linha','esperado '+esper+' saldo '+row.saldo+' bank '+g.save.bank+' '+JSON.stringify(row)+' '+tag());
    saldo=g.save.bank;
    if(row.tom) stats.tom++; if(row.forc) stats.forc++; if(row.atr) stats.atr++;
    stats.caps[g.save.cap]=(stats.caps[g.save.cap]||0)+1;
    if(g.state==='falencia') break;
    chk('fimdia');
    flux();
    if(rnd()<0.3){ // recarrega a página
      g.save=L.normSave(JSON.parse(H.store.lcc2_save)); g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.state='menu'; chk('recarga'); }
   }
  }catch(e){ F('excecao',tag()+' '+String(e.stack).split('\n').slice(0,5).join(' | ')); }
}
console.log('dias jogados',dias,JSON.stringify(stats));
Object.keys(falhas).forEach(k=>{ const m={}; falhas[k].forEach(x=>{ const kk=x.replace(/\d+/g,'#').slice(0,60); (m[kk]=m[kk]||[]).push(x); }); console.log('== '+k+' '+falhas[k].length); Object.values(m).slice(0,12).forEach(v=>console.log('   x'+v.length+' '+v[0].slice(0,330))); });
if(!Object.keys(falhas).length) console.log('nenhuma falha');
