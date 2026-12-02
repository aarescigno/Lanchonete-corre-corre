// v12.13.2: as melhorias novas da lanchonete no Terraço (etapa 21c). Spec: docs/spec-v12.13.2.md. CA1 a CA10.
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const bloco=(nome,fn)=>{ try{ fn(); }catch(e){ total++; fails++; console.log('FAIL: '+nome+' lançou '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ')); } };
const txt=n=>(n.textContent||'')+(n.children||[]).map(txt).join(' ');
const DIA={ garagem:5, industrial:35, avenida:50, terraco:65 };
const jogo=(ponto,up,extra)=>{ const H=load(), {g,L}=H;
  g.save=L.normSave(Object.assign({ cap:6, dia:DIA[ponto], maxDay:DIA[ponto], bank:9000, up:up||{}, salao:{ ponto } },extra||{}));
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(g.save.dia); return H; };
const mel=H=>{ H.L.setShopTab('melhorias'); return txt(H.els['shop-grid']); };
const R=s=>'Comprar R$ '+s;
const N3=['Lava-louças','Iluminação de jantar','Climatização central'];
// CA1
bloco('CA1',()=>{ const a=mel(jogo('avenida',{ ventilador:true, arcond:true }));
  ok(N3.every(n=>a.indexOf(n)<0),'CA1: na Avenida, nenhuma das três aparece');
  const b=mel(jogo('terraco',{ ventilador:true, arcond:true })), c=mel(jogo('terraco',{ ventilador:true })), d=mel(jogo('terraco',{}));
  ok(N3.every(n=>b.indexOf(n)>=0) && b.indexOf('Louça fina')>=0 && b.indexOf('Ar-condicionado')<0,'CA1: no Terraço, as três e a Louça fina aparecem, e o Ar não');
  ok(b.indexOf(R(1325))>=0,'CA1: a Climatização com o Ar custa R$ 1.325');
  ok(c.indexOf(R(1810))>=0,'CA1: só com o Ventilador, R$ 1.810');
  ok(d.indexOf(R(2000))>=0,'CA1: sem nenhum, R$ 2.000'); });
// CA2
bloco('CA2',()=>{ const {g}=jogo('terraco',{ ventilador:true, arcond:true }); const b0=g.save.bank; const r=g.buy('clima');
  ok(r && b0-g.save.bank===1325 && g.up.clima && g.up.arcond && g.up.ventilador,'CA2: a Climatização com o Ar desconta R$ 1.325 e deixa as três ligadas'); });
// CA3
const dia=H=>{ const {g}=H; g.mode='carreira'; g.startDay(g.save.dia); H.els['btn-start'].fire('click'); g.schedule=[{ t:99999, type:'casal', color:0 }]; g.nextIdx=0; return H; };
bloco('CA3',()=>{ const H=dia(jogo('terraco',{ lavaLoucas:true })), {g}=H; g.bia.hands=[]; g.kitchen.sinkN=3; g.kitchen.washT=0; g.kitchen.lavaT=0;
  const b=g.bia, ba=b.update; let t=0; const lixo=g.trash;
  // ninguém lava: a Bia fica parada longe da pia
  const passo=s=>{ const n=Math.round(s/0.05); for(let i=0;i<n;i++){ g.kitchen.update(0.05); t+=0.05; } };
  passo(10.2); ok(g.kitchen.sinkN===2,'CA3: depois de 10 s sobram 2 ('+g.kitchen.sinkN+')');
  passo(20); ok(g.kitchen.sinkN===0,'CA3: depois de 30 s, 0 ('+g.kitchen.sinkN+')');
  const H2=dia(jogo('terraco',{})), g2=H2.g; g2.kitchen.sinkN=3; for(let i=0;i<700;i++) g2.kitchen.update(0.05); ok(g2.kitchen.sinkN===3,'CA3: sem o Lava-louças, a pia fica como está'); });
// CA4
bloco('CA4',()=>{ const med=up=>{ const H=jogo('terraco',up), {g}=H; g.mode='carreira'; g.startDay(g.save.dia); H.els['btn-start'].fire('click'); let s=0,n=0;
    for(let i=0;i<80;i++){ const grp=g.spawn({ type:'casal', color:0 }), t=g.tables.find(q=>!q.group&&q.seats>=grp.size)||null; if(!t) break; g.seatGroup(grp,t); g.entregaPrato(grp,{ tempo:-1 },t); s+=grp.timer/((grp.T.eat[0]+grp.T.eat[1])/2); n++; g.tables.forEach(q=>{ q.group=null; q.dirty=false; }); g.groups=[]; }
    return s/Math.max(1,n); };
  const a=med({}), b=med({ clima:true,arcond:true,ventilador:true }), c=med({ clima:true });
  ok(Math.abs(b/a-0.65)<0.15 && Math.abs(c/a-0.65)<0.15,'CA4: com a Climatização, o tempo de comer é ~0,65 do de sem nada, com ou sem o Ar ('+a.toFixed(2)+' → '+b.toFixed(2)+' / '+c.toFixed(2)+')');
  const src=require('fs').readFileSync(require('path').join(__dirname,'../src/16-jogo.js'),'utf8'); ok(/this\.up\.clima \? CLIMA_CENTRAL\.eat : this\.up\.arcond \? AR\.eat/.test(src),'CA4: a ordem é Climatização > Ar > Ventilador'); });
// CA5
bloco('CA5',()=>{ const pega=(up,est)=>{ const H=jogo('terraco',up), {g}=H; g.mode='carreira'; g.startDay(g.save.dia); H.els['btn-start'].fire('click'); const grp=g.spawn({ type:'casal', color:0 }), t=g.tables.find(q=>!q.group&&q.seats>=grp.size); g.seatGroup(grp,t); grp.setState(est); return grp.patPer(); };
  const a=pega({},'ordered'), e=(x,y,m)=>ok(Math.abs(x-y)<1e-9,m);
  e(pega({ clima:true },'ordered'),a/0.85,'CA5: ÷ 0,85 com a Climatização');
  e(pega({ luzJantar:true },'ordered'),a/0.9,'CA5: ÷ 0,9 com a Iluminação');
  e(pega({ clima:true,luzJantar:true },'ordered'),a/0.75,'CA5: ÷ 0,75 com as duas');
  e(pega({ arcond:true,luzJantar:true },'ordered'),a/(1-(load().L.AR.pac+0.1)),'CA5: ÷ (1 − AR.pac − 0,1) com o Ar e a Iluminação (AR.pac é 0,05 desde a 21b: ÷ 0,85)');
  e(pega({ clima:true,arcond:true },'ordered'),a/0.85,'CA5: Climatização e Ar não somam');
  e(pega({ clima:true,luzJantar:true },'queue'),pega({},'queue'),'CA5: na fila, não muda'); });
// CA6
bloco('CA6',()=>{ const amb=up=>{ const {g,L}=jogo('terraco',up); return L.luxoPts(g).amb; }; const a=amb({}), b=amb({ luzJantar:true });
  ok(b===a+2,'CA6: com a Iluminação, o Ambiente do luxo sobe 2 ('+a+' → '+b+')'); });
// CA7
bloco('CA7',()=>{ const H=jogo('avenida',{ lavaLoucas:true,luzJantar:true,clima:true,arcond:true,ventilador:true }), {g}=H; g.trocaPonto(H.L.PONTOS[3]);
  ok(['lavaLoucas','luzJantar','clima'].every(k=>g.up[k]===true),'CA7: a mudança de ponto mantém as três'); });
// CA8
bloco('CA8',()=>{ const H=jogo('garagem',{}), {g}=H; g.setDev(true); g.mode='carreira'; g.goShop(5); const t=mel(H);
  ok(N3.every(n=>t.indexOf(n)>=0),'CA8: no modo dev, as três aparecem em qualquer ponto');
  g.devToggle('clima'); ok(g.up.clima && g.up.arcond && g.up.ventilador,'CA8: ligar a Climatização liga o Ar e o Ventilador'); });
// CA9
bloco('CA9',()=>{ const {L}=load(); const ids=['l-lavaLoucas','l-luzJantar','l-clima']; ok(ids.every(i=>L.MANUAL.some(f=>f.id===i && f.aba==='lojinha')),'CA9: as três fichas existem no MANUAL (aba Lojinha)');
  const H=jogo('terraco',{ ventilador:true, arcond:true }), {g}=H; mel(H); ok(g.manualAberta&&ids.every(i=>g.manualAberta(i)),'CA9: abrem ao ver o cartão'); });
// CA10
bloco('CA10',()=>{ const {L}=load(); ok(/^v12\.(13\.[2-9]|1[4-9]|[2-9]\d)|^v1[3-9]/.test(L.VERSAO),'CA10: a VERSAO é v12.13.2 ou mais nova ('+L.VERSAO+')'); });
console.log(fails?`\n${fails} de ${total} FALHARAM`:`\nTODOS OS ${total} PASSARAM`); process.exit(fails?1:0);
