// v12.13.1: as melhorias novas da lanchonete (etapa 21b). Spec: docs/spec-v12.13.1.md. CA1 a CA11.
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
const N4=['Cardápio na mesa','Compactador','Campainha no passe','Ar-condicionado'];
// CA1
bloco('CA1',()=>{ const a=mel(jogo('garagem',{ triturador:true, ventilador:true }));
  ok(N4.every(n=>a.indexOf(n)<0),'CA1: na Garagem, nenhuma das quatro aparece');
  const b=mel(jogo('industrial',{ triturador:true })), c=mel(jogo('industrial',{}));
  ok(b.indexOf('Cardápio na mesa')>=0 && b.indexOf(R(200))>=0 && b.indexOf('Compactador')>=0 && b.indexOf(R(315))>=0 && b.indexOf('Triturador')<0,'CA1: na área industrial, o Cardápio R$ 200 e o Compactador R$ 315 com o Triturador, que sai');
  ok(c.indexOf(R(450))>=0 && c.indexOf('Triturador')<0 && b.indexOf('Campainha')<0 && b.indexOf('Ar-condicionado')<0,'CA1: sem o Triturador, o Compactador custa R$ 450; Campainha e Ar ainda não'); });
// CA2
bloco('CA2',()=>{ const a=mel(jogo('avenida',{ ventilador:true })), b=mel(jogo('avenida',{}));
  ok(a.indexOf('Campainha no passe')>=0 && a.indexOf(R(250))>=0 && a.indexOf('Ar-condicionado')>=0 && a.indexOf(R(710))>=0 && a.indexOf('Ventilador')<0,'CA2: na Avenida, a Campainha R$ 250 e o Ar R$ 710 com o Ventilador, que sai');
  ok(b.indexOf(R(900))>=0 && b.indexOf('Ventilador')<0,'CA2: sem o Ventilador, o Ar custa R$ 900'); });
// CA3
bloco('CA3',()=>{ const H=jogo('avenida',{ ventilador:true, triturador:true }), {g}=H; let b0=g.save.bank; const r=g.buy('arcond');
  ok(r && b0-g.save.bank===710 && g.up.arcond && g.up.ventilador,'CA3: o Ar com o Ventilador desconta R$ 710 e deixa os dois ligados');
  b0=g.save.bank; const r2=g.buy('compactador'); ok(r2 && b0-g.save.bank===315 && g.up.compactador && g.up.triturador,'CA3: o Compactador desconta R$ 315 e deixa os dois ligados');
  ok(mel(H).indexOf('Já comprado')>=0,'CA3: comprado, fica "Já comprado"');
  const H2=jogo('avenida',{}); const c0=H2.g.save.bank; H2.g.buy('compactador'); ok(c0-H2.g.save.bank===450 && H2.g.up.triturador,'CA3: sem o degrau de baixo, R$ 450 e o Triturador também fica ligado'); });
// CA4: o timer do reading
const leitura=up=>{ const H=jogo('industrial',up), {g}=H; g.mode='carreira'; g.startDay(g.save.dia); H.els['btn-start'].fire('click'); g.schedule=[]; g.nextIdx=0;
  const grp=g.spawn({ type:'casal', color:0 }), t=g.tables.find(q=>!q.group&&!q.dirty&&q.seats>=grp.size); g.seatGroup(grp,t);
  for(let i=0;i<200&&grp.state!=='reading';i++) g.update(0.1);
  return grp; };
bloco('CA4',()=>{ const med=up=>{ let s=0,n=0; for(let i=0;i<60;i++){ const g=leitura(up); if(g.state==='reading'){ s+=g.timer/ ((g.T.read[0]+g.T.read[1])/2); n++; } } return s/Math.max(1,n); };
  const K=load().L.CARD_MESA.ler, a=med({}), b=med({ cardMesa:true }); ok(a>K && Math.abs(b/a-K)<0.15,'CA4: o timer do reading com o Cardápio é ~CARD_MESA.ler ('+K+') do de sem ('+a.toFixed(2)+' → '+b.toFixed(2)+')');
  const H=jogo('industrial',{ cardMesa:true }), {g}=H; g.mode='carreira'; g.startDay(g.save.dia); H.els['btn-start'].fire('click'); const grp=g.spawn({ type:'casal', color:0 }), t=g.tables.find(q=>!q.group&&q.seats>=grp.size); g.seatGroup(grp,t);
  const L=H.L; for(let i=0;i<200&&grp.state!=='reading';i++) g.update(0.1);
  ok(grp.state==='reading' && grp.timer<=grp.T.read[1]*L.CARD_MESA.ler+1e-9,'CA4: o timer no máximo T.read[1] × CARD_MESA.ler ('+grp.timer.toFixed(2)+')'); });
// CA5
const dia=H=>{ const {g}=H; g.mode='carreira'; g.startDay(g.save.dia); H.els['btn-start'].fire('click'); g.schedule=[{ t:99999, type:'casal', color:0 }]; g.nextIdx=0; return H; };
bloco('CA5',()=>{ const H=dia(jogo('industrial',{ triturador:true, compactador:true })), {g,L}=H; g.trash=0;
  g.addTrash(20); ok(g.trash===9 && g.trashFull,'CA5: com o Compactador, a lixeira cabe 9 ('+g.trash+')'); g.trash=8; ok(!g.trashFull,'CA5: com 8, ainda não está cheia');
  g.trash=1; g.trituraT=0; g.up.compactador=true; let t=0; while(g.trash===1&&t<40){ g.update(0.05); t+=0.05; } ok(g.trash===0 && t>14.5 && t<16,'CA5: com o Compactador, um lixo some em 15 s ('+t.toFixed(1)+')');
  const H2=dia(jogo('industrial',{ triturador:true })), g2=H2.g; g2.addTrash(20); ok(g2.trash===6 && g2.trashFull,'CA5: sem ele, 6');
  g2.trash=1; g2.trituraT=0; t=0; while(g2.trash===1&&t<40){ g2.update(0.05); t+=0.05; } ok(g2.trash===0 && t>29.5 && t<31,'CA5: sem ele, com o Triturador, 30 s ('+t.toFixed(1)+')'); });
// CA6
bloco('CA6',()=>{ const {L}=load(); const up={ campainha:true };
  ok(L.pratoPerde(12,up)===0 && L.pratoPerde(20,up)>0,'CA6: com a Campainha, pratoPerde(12) é 0 e pratoPerde(20) é maior que 0');
  ok(L.pratoPerde(12)>0 && L.pratoPerde(12,{})>0,'CA6: sem ela, pratoPerde(12) já é maior que 0');
  ok(L.pratoVapor(12,up)===1 && L.pratoVapor(12)<1,'CA6: o vapor acompanha'); });
// CA7
bloco('CA7',()=>{ const eat=up=>{ const H=jogo('avenida',up), {g}=H; g.mode='carreira'; g.startDay(g.save.dia); H.els['btn-start'].fire('click'); return g; };
  const pega=(up,est)=>{ const g=eat(up); const grp=g.spawn({ type:'casal', color:0 }), t=g.tables.find(q=>!q.group&&q.seats>=grp.size); g.seatGroup(grp,t); grp.setState(est); return grp; };
  const a=pega({},'ordered').patPer(), b=pega({ arcond:true },'ordered').patPer(), c=pega({ arcond:true,ventilador:true },'ordered').patPer();
  ok(Math.abs(b-a/(1-load().L.AR.pac))<1e-9 && Math.abs(c-b)<1e-9,'CA7: o patPer de um grupo ordered é o de sem o ar ÷ (1 − AR.pac) ('+a.toFixed(2)+' → '+b.toFixed(2)+')');
  const gq=up=>{ const g=eat(up); const grp=g.spawn({ type:'casal', color:0 }); grp.setState('queue'); return grp.patPer(); };
  ok(Math.abs(gq({})-gq({ arcond:true }))<1e-9,'CA7: o patPer na fila não muda');
  const L=load().L; ok(L.AR.eat===0.75,'CA7: AR.eat é 0,75, no lugar dos 0,85 do Ventilador'); });
bloco('CA7b',()=>{ const src=require('fs').readFileSync(require('path').join(__dirname,'../src/16-jogo.js'),'utf8'); ok(/this\.up\.arcond \? AR\.eat : this\.up\.ventilador \? 0\.85 : 1/.test(src),'CA7: o tempo de comer usa AR.eat sem somar o 0,85'); });
// CA8
bloco('CA8',()=>{ const H=jogo('industrial',{ cardMesa:true, compactador:true, triturador:true, campainha:true, arcond:true, ventilador:true }), {g}=H; g.trocaPonto(H.L.PONTOS[2]);
  ok(['cardMesa','compactador','campainha','arcond'].every(k=>g.up[k]===true),'CA8: a mudança de ponto mantém as quatro'); });
// CA9
bloco('CA9',()=>{ const H=jogo('garagem',{}), {g,L}=H; g.setDev(true); g.mode='carreira'; g.goShop(5); const t=mel(H);
  ok(N4.every(n=>t.indexOf(n)>=0) && (t.match(/Ligar/g)||[]).length>=4,'CA9: no modo dev, as quatro aparecem em qualquer ponto com "Ligar"');
  g.devToggle('compactador'); ok(g.up.compactador && g.up.triturador,'CA9: ligar o Compactador liga o Triturador');
  g.devToggle('arcond'); ok(g.up.arcond && g.up.ventilador,'CA9: ligar o Ar liga o Ventilador'); });
// CA10
bloco('CA10',()=>{ const {L}=load(); const ids=['l-cardMesa','l-compactador','l-campainha','l-arcond']; ok(ids.every(i=>L.MANUAL.some(f=>f.id===i && f.aba==='lojinha')),'CA10: as quatro fichas existem no MANUAL (aba Lojinha)');
  const H=jogo('avenida',{ ventilador:true, triturador:true }), {g}=H; mel(H); ok(g.manualAberta&&ids.every(i=>g.manualAberta(i)),'CA10: abrem ao ver o cartão'); });
// CA11
bloco('CA11',()=>{ const {L}=load(); ok(/^v12\.(13\.[1-9]|1[4-9]|[2-9]\d)|^v1[3-9]/.test(L.VERSAO),'CA11: a VERSAO é v12.13.1 ou mais nova ('+L.VERSAO+')'); });
console.log(fails?`\n${fails} de ${total} FALHARAM`:`\nTODOS OS ${total} PASSARAM`); process.exit(fails?1:0);
