// v12.14.4: tudo no lugar (etapa 24e). Spec: docs/spec-v12.14.4.md. CA1 a CA12 (o CA13 é o balance, o CA14 a captura).
const fs=require('fs');
// expõe as funções de dentro do jogo para o teste espiar (set troca a função pelo nome; get devolve)
fs.writeFileSync(__dirname+'/game_v140.js', fs.readFileSync(__dirname+'/game.js','utf8').replace('window.__lcc = {', 'window.__h = { set:(n,f)=>{ eval(n+"=f"); }, get:n=>eval(n) };\nwindow.__lcc = {'));
process.env.GAMEJS='game_v140.js';
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const bloco=(nome,fn)=>{ try{ fn(); }catch(e){ total++; fails++; console.log('FAIL: '+nome+' lançou '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ')); } };
const PONTOS_ID=['garagem','industrial','avenida','terraco'];
const DIA={ garagem:5, industrial:35, avenida:50, terraco:65 };
const jogo=(ponto,o)=>{ o=o||{}; const H=load({ rm:o.rm }), {g,L}=H; g.mode='carreira';
  g.save=L.normSave({ cap:14, dia:DIA[ponto], maxDay:DIA[ponto], bank:99999, up:Object.assign({ tenis:true },o.up||{}), equipe:Object.assign({ tonhao:2, dani:2, joca:2, cami:2, anselmo:2, lia:1 },o.equipe||{}), salao:{ ponto } });
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.startDay(DIA[ponto]); g.state='playing'; g.fx=[]; return H; };
/* contexto que acompanha a transformação (translate, scale, save, restore) e anota onde cada traço caiu, na tela */
const grava=H=>{ const c=H.ctx, rec={ pts:[], txt:[], n:0 }; let m={ x:0, y:0, sx:1, sy:1 }; const pilha=[];
  const p=(x,y)=>{ const q={ x:m.x+x*m.sx, y:m.y+y*m.sy }; rec.pts.push(q); rec.n++; return q; };
  c.save=()=>{ pilha.push(Object.assign({},m)); }; c.restore=()=>{ if(pilha.length) m=pilha.pop(); };
  c.translate=(x,y)=>{ m.x+=x*m.sx; m.y+=y*m.sy; rec.translates=(rec.translates||0)+1; }; c.scale=(a,b)=>{ m.sx*=a; m.sy*=b; };
  c.moveTo=(x,y)=>p(x,y); c.lineTo=(x,y)=>p(x,y); c.arcTo=(a,b,d,e)=>{ p(a,b); p(d,e); };
  c.arc=(x,y,r)=>{ p(x-r,y-r); p(x+r,y+r); p(x,y); rec.pts[rec.pts.length-1].arc=r; };
  c.ellipse=(x,y,rx,ry)=>{ p(x-rx,y-ry); p(x+rx,y+ry); }; c.quadraticCurveTo=(a,b,x,y)=>p(x,y); c.bezierCurveTo=(a,b,d,e,x,y)=>p(x,y);
  c.rect=(x,y,w,h)=>{ p(x,y); p(x+w,y+h); }; c.fillRect=(x,y,w,h)=>{ p(x,y); p(x+w,y+h); };
  c.fillText=(t,x,y)=>{ const q=p(x,y); rec.txt.push({ t:String(t), x:q.x, y:q.y }); };
  return rec; };
/* troca a função `nome` por uma que anota os argumentos e chama a original */
const espia=(H,nome)=>{ const h=H.win.__h, raw=h.get(nome), chamadas=[]; h.set(nome,function(){ chamadas.push(Array.from(arguments)); return raw.apply(this,arguments); }); return chamadas; };

bloco('CA1',()=>{ const H=jogo('garagem'), {g}=H;
  for(let i=0;i<4;i++) g.addText(300,175,'T'+i,'#000',18);
  for(let i=0;i<60;i++) g.updateFx(1/60);
  const ys=g.fx.filter(f=>f.k==='text').map(f=>Math.max(f.y,170)).sort((a,b)=>a-b);
  ok(ys.length===4 && ys.every((y,i)=>!i || y-ys[i-1]>=18),'CA1 (1): depois de 1 s nenhum par a menos de 18 px ('+ys.map(y=>y.toFixed(1))+')');
  const sobe=n=>{ const h=jogo('garagem'); h.g.addText(300,400,'A','#000',18); for(let i=0;i<n;i++) h.g.updateFx(1/n); return h.g.fx.find(f=>f.k==='text').y; };
  const a=sobe(60), b=sobe(20); ok(Math.abs(a-b)<3,'CA1 (1): dt 1/60 e dt 1/20 param a menos de 3 px ('+a.toFixed(1)+' / '+b.toFixed(1)+')'); });

bloco('CA2',()=>{ const H=jogo('garagem'), {g,L}=H;
  g.queue.length=0; for(let i=0;i<L.QUEUE.max;i++) g.spawn({ type:'estudante', color:i%4 });
  g.fx=[]; g.bounce({ type:'estudante', color:0 }); const t=g.fx.find(f=>f.text==='Lotado!');
  ok(t && t.y>500,'CA2 (2): "Lotado!" embaixo da fila (y '+(t&&t.y)+')');
  g.fx=[]; g.bia.x=800; g.bia.y=400; g.bia.fail('Mãos cheias!'); const m=g.fx.find(f=>f.text==='Mãos cheias!');
  ok(m && m.x===690,'CA2 (2): "Mãos cheias!" com a Bia em x 800 sai em x 690 ('+(m&&m.x)+')'); });

bloco('CA3',()=>{ const cena=box=>{ const H=jogo('garagem',{ rm:true }), {g,L}=H; const rec=grava(H); g.fx=box?[{ k:'text', box:true, x:400, y:40, vy:0, life:1, max:1, text:'Muito bom', color:'#000', size:14 }]:[]; L.render(g,H.ctx); return rec; };
  const com=cena(true), sem=cena(false), extra=com.pts.slice(), usados=sem.pts.slice();
  usados.forEach(q=>{ const i=extra.findIndex(e=>e.x===q.x&&e.y===q.y); if(i>=0) extra.splice(i,1); });
  const topo=Math.min(...extra.map(q=>q.y)), t=com.txt.find(x=>x.t==='Muito bom');
  ok(t && t.y===108 && Math.abs(topo-95)<0.01,'CA3 (3): o balão da avaliação em y 40 é desenhado de y 95 (topo '+topo+', texto '+(t&&t.y)+')'); });

bloco('CA4',()=>{ const H=jogo('avenida',{ rm:true }), {g,L}=H; const Q=L.QUEUE; ok(Q.max>=5,'CA4 (4): a Avenida tem '+Q.max+' lugares');
  g.queue.length=0; g.groups.length=0;
  for(let i=0;i<Q.max;i++) g.spawn({ type:'casal', color:i%4, vip:true });
  g.queue.forEach((grp,i)=>{ grp.slot=i; grp.x=Q.x; grp.y=Q.ys[i]; grp.path=[]; grp.state='queue'; grp.aguarda=true; });
  const H_=espia(H,'drawHearts'), B=espia(H,'drawWaitBadge'), V=espia(H,'drawVipBadge');
  L.render(g,H.ctx);
  g.queue.forEach((grp,i)=>{ const y=Q.ys[i], dentro=v=>v!=null && v>=y-35 && v<=y+10, coracao=v=>i ? dentro(v) : v===y+15;   // o lugar 1: embaixo do grupo
    const h=H_.find(a=>a[1]===grp), b=B.find(a=>Math.abs(a[2]-y)<60 && a[1]-grp.x>40 && Math.abs(a[2]-(y-29))<12) || B.find(a=>a[2]>y-50 && a[2]<y+15), v=V.find(a=>Math.abs(a[2]-y)<=20);
    ok(h && coracao(h[3]) && b && dentro(b[2]) && v && dentro(v[2]),'CA4 (4): lugar '+i+': corações '+(h&&h[3]-y)+', relógio '+(b&&b[2]-y)+', VIP '+(v&&v[2]-y)+' (entre -35 e 10; corações do lugar 1 em 15)'); }); });

bloco('CA5',()=>{ const H=jogo('terraco',{ rm:true }), {g,L}=H; const rec=grava(H);
  const grp={ state:'eating', hearts:5, patLeft:Infinity, tempos:false, vipAberto:false, juiceOpen:true, juicePending:2,
    doceBalao:true, doces:[L.DOCES.caseira[0].id,L.DOCES.caseira[0].id], docesDados:0, cafeEspBalao:true, cafes:[L.CAFES.lista[0].id], cafesDados:0, drinkOpen:true, drinks:[L.DRINKS.autor?L.DRINKS.autor[0].id:L.DRINKS.lista[0].id], drinksDados:0 };
  const O=H.win.__h.get('drawTableOverlay'); O(H.ctx,g,{ cx:500, cy:420, hx:62, open:true, dirty:false, group:grp },0,false);
  const max=Math.max(...rec.pts.map(q=>q.y)); ok(max<540,'CA5 (5): os 4 pendentes em cy 420 terminam antes de y 540 ('+max.toFixed(1)+')');
  const D=espia(H,'drawDish'); const g2={ state:'ordered', hearts:4, patLeft:Infinity, tempos:false, vipAberto:false, pratoVez:'pf', carnes:[] };
  g.kitchen.plates=[null,null,null]; g.bia.hands=[]; g.dani.hands=[]; g.joca.hands=[]; g.cami.hands=[{ kind:'dish', group:g2 }];
  O(H.ctx,g,{ cx:300, cy:300, hx:36, open:true, dirty:false, group:g2 },0,false);
  ok(D.length===1,'CA5 (5): o prato só na mão da Cami: o balão segue com o prato ('+D.length+' drawDish)'); });

bloco('CA6',()=>{ const H=jogo('avenida',{ rm:true, up:{ campainha:true } }), {g}=H; const rec=grava(H);
  const f=H.win.__h.get('typeof drawCampainhaPasse==="function" ? drawCampainhaPasse : null'); ok(!!f,'CA6 (6): existe drawCampainhaPasse');
  if(f){ f(H.ctx,g); const c=rec.pts.find(q=>q.arc===6);
    ok(c && c.x===790 && c.y===238,'CA6 (6): a cúpula em (790,238) ('+(c&&c.x)+','+(c&&c.y)+')'); }
  const src=fs.readFileSync(__dirname+'/../src/21-cenario.js','utf8'), n={}; (src.match(/^function\s+[\w$]+/gm)||[]).forEach(s=>n[s]=(n[s]||0)+1);
  const rep=Object.keys(n).filter(k=>n[k]>1); ok(!rep.length,'CA6 (6): nenhum nome de função repetido em 21-cenario.js'+(rep.length?' → '+rep:'')); });

bloco('CA7',()=>{ const H=jogo('garagem',{ rm:true }), {g,L}=H; const falas=[], visto=new Set();
  const anda=o=>{ if(!o||typeof o!=='object'||visto.has(o)) return; visto.add(o); if(typeof o.nota==='string'&&typeof o.s==='string'&&o.q) falas.push(o); Object.values(o).forEach(anda); };
  Object.keys(L).filter(k=>/^HIST/.test(k)).forEach(k=>anda(L[k]));
  ok(falas.length>5,'CA7 (7): achou as falas com nota ('+falas.length+')');
  H.ctx.measureText=function(s){ const m=/(\d+)px/.exec(this.font||''); return { width:String(s).length*(m?+m[1]:16)*0.52 }; };
  const D=H.win.__h.get('drawConversa'), ruins=[];
  falas.forEach(f=>{ const conv={ fala:f, falas:[f], entra:1 }; D(H.ctx,g,conv); H.ctx.font='italic '+L.CONV_UI.nota+'px x'; const n=H.ctx.measureText('('+f.nota+')').width+40+L.RETRATO.larg; if(conv.caixa.w<n-0.01) ruins.push(f.nota+' ('+conv.caixa.w.toFixed(0)+' < '+n.toFixed(0)+')'); });
  ok(!ruins.length,'CA7 (7): a caixa cabe a nota em toda fala'+(ruins.length?' → '+ruins.slice(0,3).join(' | '):'')); });

bloco('CA8',()=>{ PONTOS_ID.forEach(p=>{ const t=p==='terraco';
    [['junina',true,{ evento:'junina' }],['jogo',t,{ evento:'jogo' }],['feriado',t,{ clima:'feriado' }],['dia comum',false,{}]].forEach(([nome,deve,set])=>{
      const H=jogo(p,{ rm:true }), {g,L}=H; g.evento=''; g.clima=''; Object.assign(g,set); const c=H.win.__h.get('typeof drawPostesFesta') ;
      if(c!=='function'){ ok(false,'CA8 (8): existe drawPostesFesta'); return; }
      const C=espia(H,'drawPostesFesta'); L.render(g,H.ctx); ok((C.length>0)===deve,'CA8 (8): '+p+', '+nome+': postezinhos '+(deve?'sim':'não')+' ('+C.length+')'); }); });
  const H=jogo('garagem',{ rm:true }), {g}=H; const f=H.win.__h.get('typeof drawPostesFesta==="function" ? drawPostesFesta : null');
  if(f){ const um=tm=>{ const rec=grava(H); f(H.ctx,g,tm,['#111','#222']); return JSON.stringify(rec.pts); }; ok(um(0)===um(5),'CA8 (8): com movimento reduzido, dois tm diferentes saem iguais'); } });

/* arrumações automáticas do ponto: todas as misturas de mesas de 2 e de 4, das duas ordens, de 2 mesas ao teto */
const arrumacoes=(L,ponto)=>{ const P=L.PONTOS.find(p=>p.id===ponto), out=[], vistos=new Set();
  for(let n4=0;n4*4<=P.lugares;n4++) for(let n2=0;n4*4+n2*2<=P.lugares;n2++){ if(n4+n2<2) continue;
    [[4,2],[2,4]].forEach(([a,b])=>{ const seats=[].concat(Array(a===4?n4:n2).fill(a),Array(b===4?n4:n2).fill(b)); const r=L.salaoAuto(seats.map((s,i)=>({ x:0, y:0, seats:s, c:i%4 })),P); if(!r) return;
      const k=JSON.stringify(r.map(m=>[m.x,m.y,m.seats])); if(!vistos.has(k)){ vistos.add(k); out.push(r); } }); }
  return out; };
const mesasDe=r=>r.map(m=>({ cx:m.x, cy:m.y, hx:m.seats===2?36:62, seats:m.seats }));

bloco('CA9',()=>{ PONTOS_ID.forEach(p=>{ const H=jogo(p), {g,L}=H; const fn=H.win.__h.get('typeof camiCasa==="function" ? camiCasa : null'); if(!fn){ ok(false,'CA9 (9): existe camiCasa'); return; }
    const vaos=H.win.__h.get('CAMI_VAOS'), ruins=[]; let n=0, com=0;
    arrumacoes(L,p).forEach(r=>{ const tables=mesasDe(r), baixo=tables.filter(t=>t.cy>330), livre=x=>!baixo.some(t=>Math.abs(t.cx-x)<t.hx+16); n++;
      if(!vaos.some(livre)) return; com++; g.tables=tables; g.camiCasa=null; const c=fn(g); if(!livre(c.x)) ruins.push(c.x+' em '+baixo.map(t=>t.cx).join('/')); });
    ok(n>3 && !ruins.length,'CA9 (9): '+p+': a Cami espera fora das mesas de baixo em '+com+' de '+n+' arrumações'+(ruins.length?' → '+ruins.slice(0,3).join(' | '):'')); }); });

bloco('CA10',()=>{ const dia=mus=>{ const H=load(), {g,L}=H; g.save=L.normSave({ dia:65, maxDay:65, bank:99999, up:{ tenis:true }, equipe:{ tonhao:1 }, salao:{ ponto:'terraco' } });
      g.save.equipe.couvert=true; g.save.equipe.musica=mus; g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.startDay(65); g.begin(); g.bia.x=400; g.bia.y=300; g.bia.acts=[]; g.bia.path=[]; return H; };
  const cinco=(g,x,y)=>{ for(let i=0;i<5;i++){ g.onDown(x+g.cam,y,0); for(let t=0;t<6;t++) g.update(0.05); } };
  const vazio=(g,x)=>{ for(let y=398;y>=328;y-=4) if([-6,0,6].every(d=>!g.pickAt(x+d,y,0))) return y; return null; };
  const TR=dia(1).L.TRIO;
  ok(TR.map(q=>q.x).join()==='44,83,122','CA10 (10): o trio em x 44, 83 e 122 ('+TR.map(q=>q.x)+')');
  TR.forEach((q,i)=>{ const {g}=dia(1); const y=vazio(g,q.x); ok(y!=null,'CA10 (10): trio '+i+': há altura sem alvo entre 328 e 398'); if(y!=null){ cinco(g,q.x,y); ok(g.eggs.trio&&g.eggs.trio.p>0,'CA10 (10): 5 toques no '+i+'º do trio disparam o floreio'); } });
  { const {g}=dia(0); const y=(()=>{ for(let y=528;y>=440;y-=4) if([-6,0,6].every(d=>!g.pickAt(250+d,y,0))) return y; return null; })(); cinco(g,250,y); ok(g.eggs.musico&&g.eggs.musico.p>0,'CA10 (10): 5 toques no músico (x 250) disparam o floreio'); } });

bloco('CA11',()=>{ const H=jogo('garagem'), {L}=H; const V=espia(H,'drawVegSelo'); const falta=[]; let n=0;
  Object.keys(L.CARDAPIO).forEach(k=>{ if(!L.CARDAPIO[k].veg) return; n++; const antes=V.length; L.drawDish(H.ctx,k,100,100,1); if(V.length===antes) falta.push(k); });
  ok(n>20 && !falta.length,'CA11 (11): os '+n+' pratos sem carne levam o selo'+(falta.length?' → faltam '+falta:'')); });

bloco('CA12',()=>{ const H=jogo('terraco',{ rm:true }), {g,L}=H; const f=H.win.__h.get('drawTempoTrilha');
  const grp=st=>({ state:st, tempos:true, notaT:[null,null,null,null], drinks:[1], juiceWant:false, extras:[true], doces:null, docesFalta:0, bebFalta:1, tempo:0, game:{ up:{ confCaseira:true } } });
  ['reading','wantOrder'].forEach(st=>{ const rec=grava(H); f(H.ctx,grp(st),500,300,0); ok(rec.n===0,'CA12 (12): em '+st+' não desenha nada ('+rec.n+')'); });
  { const rec=grava(H); f(H.ctx,grp('ordered'),500,300,0); const xs=rec.pts.map(q=>q.x), ys=rec.pts.map(q=>q.y);
    ok(rec.translates===4,'CA12 (12): depois do pedido, 4 marcas ('+rec.translates+')');
    ok(Math.min(...xs)===465 && Math.max(...xs)===535 && Math.min(...ys)===290.5 && Math.max(...ys)===309.5,'CA12 (12): a plaquinha de 70×19 ('+[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)]+')'); }
  const tx=H.win.__h.get('typeof trilhaX==="function" ? trilhaX : null'), lx=H.win.__h.get('typeof lustreX==="function" ? lustreX : null');
  if(!tx||!lx){ ok(false,'CA12 (12): existem trilhaX e lustreX'); return; }
  const juntas=[], perto=[], semVao=['190/300/410/520/630','200/330/460/590']; let n=0;
  arrumacoes(L,'terraco').forEach(r=>{ const tables=mesasDe(r), cima=tables.filter(t=>t.cy<330); g.tables=tables; n++;
    const pos=tables.map(t=>({ x:tx(g,t), y:t.cy })).sort((a,b)=>a.y-b.y||a.x-b.x);
    pos.forEach((p,i)=>{ const q=pos[i+1]; if(q&&q.y===p.y&&q.x-p.x<71) juntas.push(p.x+'/'+q.x); });
    const k=cima.map(t=>t.cx).sort((a,b)=>a-b).join('/'), x=lx(g); if(!semVao.includes(k) && cima.some(t=>Math.abs(t.cx-x)<68)) perto.push(x+' em '+k); });
  ok(g.anselmoAtivo,'CA12 (12): o Anselmo está no salão');
  ok(n>3 && !juntas.length,'CA12 (12): '+n+' arrumações: plaquinhas a 71 px ou mais'+(juntas.length?' → '+juntas.slice(0,4).join(' | '):''));
  ok(!perto.length,'CA12 (12): o lustre a 68 px ou mais das mesas de cima'+(perto.length?' → '+perto.slice(0,4).join(' | '):'')); });

fs.unlinkSync(__dirname+'/game_v140.js');
console.log('smoke140: total = '+total+'  fails = '+fails); process.exit(fails?1:0);
