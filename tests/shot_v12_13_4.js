// capturas da v12.13.4 em ../capturas/v12_13_4 (CA8): pernas (espera e mesas nos quatro pontos), o aviso do Bráulio e o do crítico, as plaquinhas e o caderninho. Confira ampliando (PIL) e apague. Uso: node shot_v12_13_4.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'capturas', 'v12_13_4'); fs.mkdirSync(OUT, { recursive:true });
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + fs.readFileSync(path.join(__dirname, '..', 'lanchonete.html'), 'utf8') + '</body></html>';
const W = path.join(__dirname, 'wrapped.html'); fs.writeFileSync(W, html);
const DIA = { garagem:20, industrial:35, avenida:50, terraco:65 }, ASS = { garagem:'banco', industrial:'banco', avenida:'sofa', terraco:'poltrona' };
/* monta um dia parado com 4 grupos na espera (1 a 4 pessoas) e todas as mesas cheias; extra: o que fazer depois */
const prep = (p, extra) => '(()=>{try{document.querySelectorAll(".ov").forEach(o=>o.classList.remove("show"));const g=window.__game,L=window.__lcc;g.mode="carreira";g.save=L.normSave({histV:1,capV:4,cap:13,dia:' + DIA[p] + ',maxDay:' + DIA[p] + ',bank:9000,v10:1,up:{tenis:true,assento:"' + ASS[p] + '"},equipe:{tonhao:3,anselmo:2},salao:{ponto:"' + p + '"},conversa:null,vipVisto:1,exigVisto:1,libera:{confeitaria:2,joca:2,cami:2,anselmo:2,lia:2}});g.up=g.save.up;g.tablesKey="";g.buildTables();g.startDay(' + DIA[p] + ');g.begin();g.schedule=[];g.nextIdx=0;const real=g.update.bind(g);g.update=function(){};window.__real=real;' + extra + ';return ""}catch(e){return String(e.stack)}})()';
const MESAS = 'g.tables.filter(t=>t.open).forEach((t,i)=>{const q=g.spawn({type:"familia",color:i%4,av:true});while(q.people.length<t.seats)q.people.push(q.people[0]);q.people.length=t.seats;q.size=t.seats;g.seatGroup(q,t);q.path=[];q.seated=true;q.setState("eating");q.x=t.cx;q.y=t.cy;});';
const FILA = 'for(const n of [1,2,3,4]){const q=g.spawn({type:n>2?"familia":"estudante",color:n%4,av:true});while(q.people.length<n)q.people.push(q.people[0]);q.people.length=n;q.size=n;}g.reslot();g.queue.forEach(q=>{q.path=[];});';
const POS = 'g.queue.forEach(q=>{const d=q.path[q.path.length-1];if(d){q.x=d.x;q.y=d.y;}q.path=[];});';
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport:{ width:1220, height:650 }, deviceScaleFactor:2 });
  await ctx.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}");
  const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(String(e.stack).split('\n').slice(0, 3).join(' <- ')));
  const vai = async (nome, p, extra) => { await pg.goto('file://' + W); await pg.waitForTimeout(400);
    const r = await pg.evaluate(prep(p, extra)); if (r) console.log('prep', nome, r); await pg.waitForTimeout(700); await pg.screenshot({ path:path.join(OUT, nome + '.png') }); };
  const PATH = 'g.groups.forEach(q=>{if(q.state==="queue"){for(let i=0;i<200&&q.path.length;i++)window.__real(0.05);}})';
  for (const p of Object.keys(DIA)){
    await vai('pernas_' + p, p, MESAS + FILA.replace('g.queue.forEach(q=>{q.path=[];});', '') + 'for(let i=0;i<300;i++)window.__real(0.05);g.groups.forEach(q=>{q.hearts=5;q.patLeft=999;});g.chegada=null');
  }
  for (const k of ['braulio', 'critico'])
    await vai('aviso_' + k, 'terraco', 'const q=g.spawn({type:"executiva",color:1,vip:true,exig:true,av:true,' + k + ':true});for(let i=0;i<120;i++)window.__real(0.05);q.patLeft=999;g.chegada={quem:"' + k + '",pessoa:q.people[0],t:2}');
  await vai('placas_mesa', 'terraco', 'const a=g.spawn({type:"executiva",color:1,vip:true,exig:true,av:true,braulio:true}),c=g.spawn({type:"executiva",color:2,vip:true,exig:true,av:true,critico:true}),d=g.spawn({type:"executiva",color:3,vip:true,exig:true,av:true,critico:true,disfarce:true});const M=g.tables.filter(t=>t.open);[a,c,d].forEach((q,i)=>{g.seatGroup(q,M[i]);q.path=[];q.seated=true;q.setState("reading");q.x=M[i].cx;q.y=M[i].cy;});d.caderno=3;g.chegada=null');
  console.log(errs.length ? 'ERROS: ' + errs.join(' | ') : 'sem erros de página; capturas em ' + OUT); await b.close(); fs.unlinkSync(W);
})();
