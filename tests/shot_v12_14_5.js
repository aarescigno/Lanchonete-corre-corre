// v12.14.5, CA11 (o que se vê; spec: docs/spec-v12.14.5.md). Duas coisas, escolhidas pelo 1º argumento:
//   node shot_v12_14_5.js salao [pasta]   o salão dos 4 pontos, parado (mesma semente, mesmo quadro), com e sem brilho de toque:
//                                         rode antes e depois de mexer no desenho e compare com python3 compara_png.py antes depois
//   node shot_v12_14_5.js cenas [pasta]   roda (p 0,3 e 0,6), telefone, escola e placa em 844×390
// Capturas em ../capturas/v12_14_5 (ou em OUT): confira e apague.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const MODO = process.argv[2] || 'cenas', OUT = process.argv[3] || process.env.OUT || path.join(__dirname, '..', 'capturas', 'v12_14_5'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(OUT, 'wrapped_v1215.html'); fs.writeFileSync(W, html);
const DIA = { garagem:20, industrial:35, avenida:50, terraco:65 };
const SEM = `(()=>{let s=12345;Math.random=()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}})()`;
const PREP = (ponto, extra) => `(()=>{try{document.querySelectorAll(".ov").forEach(o=>o.classList.remove("show"));const g=window.__game,L=window.__lcc;g.mode="carreira";
  const up={}; ["tenis","corrida","bandeja","bandejaG","sudoku","luvas","amortece","pochete","gala","maquina","campainha","luzJantar","espresso","lixeira","vent","ar"].forEach(k=>up[k]=true); up.assento=${JSON.stringify({ garagem:'banco', industrial:'sofa', avenida:'sofa', terraco:'poltrona' })}[${JSON.stringify(ponto)}];
  g.save=L.normSave({histV:1,capV:5,cap:14,v10:1,tonDeg:1,conversa:null,convCard:1,convDiv:1,convEnt:1,convPlanta:1,convExig:1,convQuit:1,convTeto:1,convSocorro:1,convCrit:1,dia:${DIA[ponto]},maxDay:${DIA[ponto]},bank:99999,up:up,equipe:{tonhao:3,dani:3,joca:3,cami:2,anselmo:2,lia:2},salao:{ponto:${JSON.stringify(ponto)}},libera:{confeitaria:2,joca:2,cami:2,anselmo:2,lia:2}});
  const P=L.PONTOS.find(p=>p.id===${JSON.stringify(ponto)}); g.save.salao.mesas=L.salaoKit(P);
  g.save.decor={}; L.DECOR.forEach(d=>g.save.decor[d.id]=1); g.save.moveis={}; L.MOVEIS.forEach(m=>g.save.moveis[m.id]=1);
  g.up=g.save.up; g.tablesKey=""; g.buildTables(); g.startDay(${DIA[ponto]}); g.begin(); g.schedule=[]; g.nextIdx=0; g.evento=""; g.clima=""; g.fx=[];
  g.queue.length=0; g.groups.length=0; const Q=L.QUEUE; for(let i=0;i<3;i++){ const grp=g.spawn({type:["casal","familia","vovos"][i],color:i%4}); grp.slot=i; grp.x=Q.x; grp.y=Q.ys[i]; grp.path=[]; grp.state="queue"; }
  g.update=function(){}; g.anim=12.34; g.elapsed=100; g.fx=[];
  ${extra || ''}; return ""}catch(e){return String(e.stack)}})()`;
const GLOW = `g.fx=[{k:"glow",key:g.tables[0],life:0.15,max:0.4},{k:"glow",key:g.queue[1],life:0.1,max:0.4},{k:"glow",key:"retirada",life:0.2,max:0.4},{k:"glow",key:"maquina",life:0.2,max:0.4},{k:"glow",key:"som",life:0.2,max:0.4},{k:"glow",key:"acao0",life:0.2,max:0.4}]`;
/* cada mesa ocupada (em estados diferentes) e a espera cheia, todas brilhando: a caixa de cada brilho tem de caber o desenho */
const CHEIO = `const tt=g.tables; tt.forEach((t,i)=>{ const grp=g.spawn({type:t.seats>2?"familia":"casal",color:i%4,vip:i%2===1}); g.queue.splice(g.queue.indexOf(grp),1); Object.assign(grp,{table:t,x:t.cx,y:t.cy,path:[],moving:false,hearts:4},[{state:"reading"},{state:"wantOrder"},{state:"wantBill",notaT:[5,4,4,5],tempos:true,drinks:[1],extras:[true]},{state:"eating",tempos:true,notaT:[1,4,null,null],drinks:[1],extras:[true],exigente:true,vip:true}][i%4]); t.group=grp; t.open=true; });
  g.queue.length=0; g.groups=g.groups.filter(q=>q.state!=="queue"); const Q2=L.QUEUE; for(let i=0;i<Q2.max;i++){ const grp=g.spawn({type:["casal","familia","estudante","vovos","negocios","executiva"][i%6],color:i%4,vip:i===1||i===3}); }
  g.queue.forEach((grp,i)=>{ grp.slot=i; grp.x=Q2.x; grp.y=Q2.ys[i]; grp.path=[]; grp.state="queue"; grp.hearts=5-(i%3); grp.aguarda=i%2===0; });
  g.fx=tt.map(t=>({k:"glow",key:t,life:0.1,max:0.4})).concat(g.queue.map(q=>({k:"glow",key:q,life:0.1,max:0.4})),[{k:"glow",key:"maquina",life:0.1,max:0.4}])`;
let falhas = 0;
(async () => {
  const b = await chromium.launch(); const errs = [];
  const tela = async (vw, vh, dpr) => { const ctx = await b.newContext({ viewport:{ width:vw, height:vh }, deviceScaleFactor:dpr });
    await ctx.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}"); await ctx.addInitScript(SEM);
    const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(String(e.stack).split('\n').slice(0, 3).join(' <- '))); await pg.goto('file://' + W); await pg.evaluate('document.fonts.ready'); await pg.waitForTimeout(500); return pg; };
  const canvasPng = async (pg, nome) => { const d = await pg.evaluate('document.getElementById("c").toDataURL()'); fs.writeFileSync(path.join(OUT, nome + '.png'), Buffer.from(d.split(',')[1], 'base64')); };
  if (MODO === 'salao'){
    for (const [tag, vw, vh, dpr] of [['pc', 1220, 700, 2], ['cel', 844, 390, 2], ['p1', 960, 600, 1]]){
      const pg = await tela(vw, vh, dpr);
      for (const p of Object.keys(DIA)) for (const [n, extra] of [['', ''], ['_brilho', GLOW], ['_chuva', 'g.clima="chuva"'], ['_cheio', CHEIO]]){
        await pg.evaluate(SEM); const r = await pg.evaluate(PREP(p, extra)); if (r){ falhas++; console.log('prep', p, r); }
        await pg.waitForTimeout(250); await canvasPng(pg, tag + '_' + p + n);
      }
      // a porta do elevador aberta (Terraço): um grupo na porta
      await pg.evaluate(SEM); await pg.evaluate(PREP('terraco', 'g.queue[0].x=window.__lcc.DOOR.x; g.queue[0].y=window.__lcc.DOOR.y')); await pg.waitForTimeout(250); await canvasPng(pg, tag + '_terraco_porta');
    }
  } else {
    const pg = await tela(844, 390, 2);
    await pg.evaluate('(()=>{window.__lcc.DEV.on=true; window.__game.setState("menu"); window.__lcc.devFinal(3)})()');
    for (const [id, p] of [['roda', 0.3], ['roda', 0.6], ['telefone', 0.45], ['escola', 0.5], ['placa', 0.95]]){
      const r = await pg.evaluate(`(()=>{try{const ab=window.__lcc.aberturaAtual(); ab.i=ab.cenas.findIndex(c=>c.id==="${id}"); ab.t=ab.cena.t*${p}; ab.tm=20; ab.update=function(){}; return ""}catch(e){return String(e.stack)}})()`);
      if (r){ falhas++; console.log('cena', id, r); } await pg.waitForTimeout(250); await pg.screenshot({ path:path.join(OUT, id + '_' + String(p).replace('.', '') + '.png') });
    }
  }
  console.log(errs.length ? 'ERROS: ' + errs.join(' | ') : 'sem erros de página'); console.log('shot_v12_14_5 ' + MODO + ': ' + falhas + ' falhas; capturas em ' + OUT);
  await b.close(); fs.unlinkSync(W);
})();
