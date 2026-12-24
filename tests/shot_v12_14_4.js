// v12.14.4, CA14 (o que se vê; capturas em ../capturas/v12_14_4): o Terraço com mesas em todos os tempos da refeição (uma exigente, uma perto do balcão de drinks),
// os 4 pontos na festa junina com tudo comprado e a equipe toda, o Terraço em jogo e em feriado, a espera cheia de cada ponto e a chuva na Garagem. Confira e apague.
// Uso: node shot_v12_14_4.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = process.env.OUT || path.join(__dirname, '..', 'capturas', 'v12_14_4'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(__dirname, 'wrapped.html'); fs.writeFileSync(W, html);
const DIA = { garagem:20, industrial:35, avenida:50, terraco:65 };
/* monta o dia do ponto com tudo comprado, congela a lógica (o desenho segue) e roda `extra` */
const PREP = (ponto, extra) => `(()=>{try{document.querySelectorAll(".ov").forEach(o=>o.classList.remove("show"));const g=window.__game,L=window.__lcc;g.mode="carreira";
  const up={}; ["tenis","corrida","bandeja","bandejaG","sudoku","luvas","amortece","pochete","gala","maquina","campainha","luzJantar","espresso","lixeira","vent","ar"].forEach(k=>up[k]=true); up.assento=${JSON.stringify({ garagem:'banco', industrial:'sofa', avenida:'sofa', terraco:'poltrona' })}[${JSON.stringify(ponto)}];
  g.save=L.normSave({histV:1,capV:5,cap:14,v10:1,tonDeg:1,conversa:null,convCard:1,convDiv:1,convEnt:1,convPlanta:1,convExig:1,convQuit:1,convTeto:1,convSocorro:1,convCrit:1,dia:${DIA[ponto]},maxDay:${DIA[ponto]},bank:99999,up:up,equipe:{tonhao:3,dani:3,joca:3,cami:2,anselmo:2,lia:2},salao:{ponto:${JSON.stringify(ponto)}},libera:{confeitaria:2,joca:2,cami:2,anselmo:2,lia:2}});
  const P=L.PONTOS.find(p=>p.id===${JSON.stringify(ponto)}); g.save.salao.mesas=L.salaoKit(P);
  g.save.decor={}; L.DECOR.forEach(d=>g.save.decor[d.id]=1); g.save.moveis={}; L.MOVEIS.forEach(m=>g.save.moveis[m.id]=1);
  g.save.equipe.tv=${ponto === 'garagem' || ponto === 'industrial'}; g.save.equipe.som=false; g.save.equipe.couvert=${ponto === 'avenida'}; g.save.equipe.musica=${ponto === 'terraco' ? 1 : 0}; g.save.equipe.taxa=false;
  g.up=g.save.up; g.tablesKey=""; g.buildTables(); g.startDay(${DIA[ponto]}); g.begin(); g.schedule=[]; g.nextIdx=0; g.evento=""; g.clima=""; g.update=function(){}; g.fx=[];
  ${extra || ''}; return ""}catch(e){return String(e.stack)}})()`;
const SENTA = `const senta=(t,i,o)=>{ const grp=g.spawn({type:t.seats>2?"familia":"casal",color:i%4}); g.queue.splice(g.queue.indexOf(grp),1); Object.assign(grp,{table:t,x:t.cx,y:t.cy,path:[],moving:false,hearts:4},o); t.group=grp; t.open=true; return grp; };`;
const FILA = `g.queue.length=0; g.groups.length=0; const Q=L.QUEUE; for(let i=0;i<Q.max;i++){ const grp=g.spawn({type:["casal","familia","estudante","vovos","negocios","executiva"][i%6],color:i%4,vip:i===1||i===3}); }
  g.fx=[]; g.queue.forEach((grp,i)=>{ grp.slot=i; grp.x=Q.x; grp.y=Q.ys[i]; grp.path=[]; grp.state="queue"; grp.hearts=5-(i%3); grp.aguarda=i%2===0; });`;
let falhas = 0;
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport:{ width:1220, height:700 }, deviceScaleFactor:2 }); await ctx.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}");
  const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(String(e.stack).split('\n').slice(0, 3).join(' <- '))); await pg.goto('file://' + W); await pg.waitForTimeout(500);
  const foto = async (nome, ponto, extra) => { const r = await pg.evaluate(PREP(ponto, extra)); if (r){ falhas++; console.log('prep', nome, r); } await pg.waitForTimeout(350); await pg.screenshot({ path:path.join(OUT, nome + '.png') }); };
  // Terraço com mesas em todos os tempos: 10 mesas de 2 (x 190 a 630 em cima, a da direita perto do balcão de drinks)
  await foto('tempos', 'terraco', SENTA + `const P2=L.PONTOS.find(p=>p.id==="terraco"); g.save.salao.mesas=L.salaoAuto(Array.from({length:10},(_,i)=>({x:0,y:0,seats:2,c:i%4})),P2); g.tablesKey=""; g.buildTables(); g.tables.forEach(t=>t.open=true);
    const base=(o)=>Object.assign({tempos:true,notaT:[null,null,null,null],drinks:[1],extras:[true],doces:null},o);
    const lista=[{state:"reading"},{state:"wantOrder"},base({state:"ordered",tempo:0}),base({state:"ordered",tempo:1,notaT:[5,4,null,null]}),base({state:"eating",notaT:[5,3,2,null]}),base({state:"wantBill",notaT:[5,4,4,5]}),
      base({state:"ordered",tempo:0,vip:true,exigente:true}),base({state:"ordered",tempo:1,notaT:[1,4,null,null]}),base({state:"eating",notaT:[4,4,5,null],vip:true,exigente:true}),base({state:"wantBill",notaT:[3,3,3,3]})];
    g.tables.forEach((t,i)=>senta(t,i,lista[i]));`);
  for (const p of Object.keys(DIA)){
    await foto('junina_' + p, p, `g.evento="junina"`);
    await foto('espera_' + p, p, FILA);
  }
  await foto('jogo_terraco', 'terraco', `g.evento="jogo"`);
  await foto('feriado_terraco', 'terraco', `g.clima="feriado"`);
  await foto('chuva_garagem', 'garagem', `g.clima="chuva"`);
  console.log(errs.length ? 'ERROS: ' + errs.join(' | ') : 'sem erros de página'); console.log('shot_v12_14_4: ' + falhas + ' falhas; capturas em ' + OUT);
  await b.close(); fs.unlinkSync(W);
})();
