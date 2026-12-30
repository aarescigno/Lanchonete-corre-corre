// v12.13: as melhorias novas da Bia (etapa 21a). Spec: docs/spec-v12.13.md. CA1 a CA15.
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const bloco=(nome,fn)=>{ try{ fn(); }catch(e){ total++; fails++; console.log('FAIL: '+nome+' lançou '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ')); } };
const txt=n=>(n.textContent||'')+(n.children||[]).map(txt).join(' ');
const DIA={ garagem:5, industrial:35, avenida:50, terraco:65 };
const jogo=(ponto,up,extra)=>{ const H=load(), {g,L}=H;
  g.save=L.normSave(Object.assign({ cap:6, dia:DIA[ponto], maxDay:DIA[ponto], bank:9000, up:up||{}, salao:{ ponto } },extra||{}));
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(g.save.dia); return H; };
const bia=H=>{ H.L.setShopTab('bia'); return txt(H.els['shop-grid']); };
const R=s=>'Comprar R$ '+s;
// CA1
bloco('CA1',()=>{ const a=bia(jogo('garagem')); ok(a.indexOf('Luvas')<0 && a.indexOf('Bandeja grande')<0 && a.indexOf('Uniforme de gala')<0,'CA1: na Garagem, sem Luvas, Bandeja grande nem Uniforme de gala');
  const b=bia(jogo('industrial')); ok(b.indexOf('Luvas de borracha')>=0 && b.indexOf(R(180))>=0 && b.indexOf('Bandeja grande')<0 && b.indexOf('Uniforme de gala')<0,'CA1: na área industrial, as Luvas por R$ 180 (sem a grande nem o uniforme)'); });
// CA2 e CA3
bloco('CA2',()=>{ const t=(up)=>{ const H=jogo('industrial',up); H.g.kitchen.sinkN=2; H.g.bia.hands=[]; return { bia:H.g.bia.duration({ type:'sink' }), H }; };
  const {WASH,LUVAS}=jogo('industrial').L; const sem=t({}), com=t({ luvas:true });
  ok(Math.abs(sem.bia-(WASH.base+2*WASH.perPile))<1e-9,'CA2: sem as Luvas, WASH.base + 2 × perPile ('+sem.bia+')');
  ok(LUVAS.lava===0.6 && Math.abs(com.bia-(WASH.base+2*WASH.perPile*0.6))<1e-9,'CA2: com as Luvas, WASH.base + 2 × perPile × 0,6 ('+com.bia+')');
  const d=(up)=>{ const H=jogo('industrial',up); H.g.kitchen.sinkN=2; H.g.dani.hands=[]; return H.g.dani.duration({ type:'sink' }); };
  ok(d({})===d({ luvas:true }),'CA3: as Luvas não mudam o tempo de lavar da Dani ('+d({})+')'); });
// CA4 e CA5
bloco('CA4',()=>{ const a=bia(jogo('avenida',{ bandeja:true }));
  ok(a.indexOf('Bandeja grande')>=0 && a.indexOf(R(435))>=0 && !/Bandeja(?! grande)/.test(a.replace(/Bandeja grande/g,'')),'CA4: com a Bandeja, o cartão "Bandeja grande" com Comprar R$ 435 e sem a Bandeja comum');
  const b=bia(jogo('avenida',{})); ok(b.indexOf('Bandeja grande')>=0 && b.indexOf(R(600))>=0 && b.indexOf(R(220))<0,'CA4: sem a Bandeja, Comprar R$ 600'); });
bloco('CA5',()=>{ const H=jogo('avenida',{ bandeja:true }), {g}=H; const b0=g.save.bank; const r=g.buy('bandejaG'); ok(r && b0-g.save.bank===435 && g.up.bandeja===true && g.up.bandejaG===true,'CA5: a compra da grande desconta R$ 435 e deixa bandeja e bandejaG ligadas ('+(b0-g.save.bank)+')');
  ok(bia(H).indexOf('Já comprado')>=0,'CA5: comprada, fica como "Já comprado"');
  const H2=jogo('avenida',{}); const c0=H2.g.save.bank; H2.g.buy('bandejaG'); ok(c0-H2.g.save.bank===600 && H2.g.up.bandeja===true,'CA5: sem a bandeja, R$ 600 e ela também fica ligada'); });
// CA6 (os limites da bandeja, pelo trayOk; o handLayout ainda aceita 1 item a mais na mão livre)
bloco('CA6',()=>{ const {L}=load(); const it=(k,n)=>Array.from({length:n},()=>({kind:k})), T=L.trayOk, H=L.handLayout;
  ok(T(it('dish',3),true) && T(it('dish',2).concat(it('coffee',1)),true) && T(it('dish',1).concat(it('coffee',2)),true) && T(it('coffee',4),true) && T(it('dirty',3),true),'CA6: com a grande, 3 pratos, 2 pratos e 1 bebida, 1 prato e 2 bebidas, 4 bebidas e 3 pilhas');
  ok(!T(it('dish',4),true) && !T(it('coffee',5),true) && !T(it('dish',1).concat(it('dirty',1)),true) && !T(it('dirty',4),true) && !T(it('dish',2).concat(it('coffee',2)),true),'CA6: com a grande, recusa 4 pratos, 5 bebidas, louça junto de prato, 4 pilhas e 2 pratos com 2 bebidas');
  ok(!T(it('dish',3)) && T(it('dish',2)) && T(it('coffee',3)) && !T(it('coffee',4)) && T(it('dirty',2)) && !T(it('dirty',3)) && T(it('dish',1).concat(it('coffee',1))) && !T(it('dish',2).concat(it('coffee',1))),'CA6: com a comum, os limites de hoje');
  const h=H(it('dish',3),'grande'), c=H(it('dish',3),true); ok(h && h[0].length===3 && h[1].length===0 && c && c[0].length===2 && c[1].length===1,'CA6: o handLayout põe os 3 pratos na bandeja grande; na comum, 2 e 1 na mão'); });
// CA7 e CA8
const vip=(vipOn,tCami,upGala,ponto)=>{ const H=jogo(ponto||'terraco',upGala?{ gala:true }:{}), {g}=H; g.mode='carreira'; g.startDay(g.save.dia); H.els['btn-start'].fire('click'); g.schedule=[{ t:99999, type:'casal', color:0, vip:vipOn }]; g.nextIdx=0;
  const grp=g.spawn({ type:'casal', color:0, vip:vipOn }), t=g.tables.find(q=>!q.group&&!q.dirty&&q.seats>=grp.size); if(tCami) t.cami=1; g.seatGroup(grp,t); grp.setState('wantOrder'); grp.hearts=2; grp.bill=100;
  const h0=grp.hearts; g.bia.hands=[]; g.bia.doTable(t); const h1=grp.hearts; grp.setState('wantBill'); grp.hearts=5; grp.bebConta=0; const m0=g.money; g.collectBill(grp,t); return { grp, ganho:h1-h0, gor:g.money-m0, bill:grp.bill, vip:grp.vip }; };
bloco('CA7',()=>{ const a=vip(true,false,false), b=vip(true,false,true); ok(a.vip && b.ganho===a.ganho+1 && b.grp.gala===true && !a.grp.gala,'CA7: no Terraço, a mesa VIP com o Uniforme ganha 1 coração a mais ao anotar ('+a.ganho+' → '+b.ganho+')');
  ok(Math.abs((b.gor-a.gor)-b.bill*0.05)<=1.01 && b.gor>a.gor,'CA7: a gorjeta da conta fica 5% do valor acima ('+a.gor+' → '+b.gor+')'); });
bloco('CA8',()=>{ const c=vip(true,true,true), c0=vip(true,true,false), n=vip(false,false,true), n0=vip(false,false,false);
  ok(c.ganho===c0.ganho+1 && c.grp.gala===true && c.gor>c0.gor,'CA8: mesa VIP da Cami (v12.15): o uniforme vale como nas outras');
  ok(n.ganho===n0.ganho && !n.grp.gala && n.gor===n0.gor,'CA8: mesa que não é VIP: o uniforme não dá nada'); });
// CA9
bloco('CA9',()=>{ const H=jogo('industrial',{ luvas:true, bandejaG:true, bandeja:true, amortece:true, corrida:true, tenis:true, pochete:true, gala:true }), {g}=H; g.trocaPonto(H.L.PONTOS[2]);
  ok(['luvas','bandejaG','amortece','pochete','gala'].every(k=>g.up[k]===true),'CA9: a mudança de ponto mantém as cinco'); });
// CA10
bloco('CA10',()=>{ const H=jogo('garagem',{}), {g,L}=H; g.setDev(true); g.mode='carreira'; g.goShop(5); L.setShopTab('bia'); const t=bia(H);
  ok(['Luvas de borracha','Bandeja grande','Tênis de amortecimento','Pochete','Uniforme de gala'].every(n=>t.indexOf(n)>=0) && (t.match(/Ligar/g)||[]).length>=7,'CA10: no modo dev, as cinco aparecem em qualquer ponto com "Ligar"');
  g.devToggle('bandejaG'); ok(g.up.bandejaG && g.up.bandeja,'CA10: ligar a bandejaG liga a bandeja');
  g.devToggle('amortece'); ok(g.up.amortece && g.up.corrida && g.up.tenis,'CA10: ligar o amortece liga o corrida e o tenis'); });
// CA11
bloco('CA11',()=>{ const {L}=load(); const ids=['l-luvas','l-bandejaG','l-amortece','l-pochete','l-gala']; ok(ids.every(i=>L.MANUAL.some(f=>f.id===i && f.aba==='lojinha')),'CA11: as cinco fichas existem no MANUAL (aba Lojinha)');
  const H=jogo('avenida',{ bandeja:true }), {g}=H; bia(H); ok(g.manualAberta&&['l-bandejaG','l-amortece','l-pochete','l-luvas'].every(i=>g.manualAberta(i)),'CA11: abrem ao ver o cartão');
  const T=jogo('terraco',{}); bia(T); ok(T.g.manualAberta('l-gala'),'CA11: a ficha do uniforme abre no Terraço'); });
// CA12
bloco('CA12',()=>{ const {L}=load(); ok(/^v12\.(1[3-9]|[2-9]\d)|^v1[3-9]/.test(L.VERSAO),'CA12: a VERSAO é v12.13 ou mais nova ('+L.VERSAO+')'); });
// CA13
bloco('CA13',()=>{ const a=bia(jogo('avenida',{ tenis:true, corrida:true })), b=bia(jogo('avenida',{ tenis:true }));
  ok(a.indexOf('Tênis de amortecimento')>=0 && a.indexOf(R(635))>=0 && b.indexOf(R(785))>=0,'CA13: com os de corrida, R$ 635; só com os Tênis novos, R$ 785');
  ok(a.indexOf('Tênis novos')<0 && a.indexOf('Tênis de corrida')<0 && b.indexOf('Tênis novos')<0 && b.indexOf('Tênis de corrida')<0,'CA13: os Tênis novos e os de corrida não aparecem na Avenida');
  const H=jogo('avenida',{ tenis:true, corrida:true }), {g,L}=H; g.buy('amortece'); const sp=g.bia.speed; ok(g.up.amortece && g.up.corrida && g.up.tenis && Math.abs(sp-L.BIA_SPEED.base*1.3)<1e-9 && L.BIA_SPEED.amortece===1.3,'CA13: a velocidade da Bia é base × 1,3 ('+sp+')'); });
// CA14
bloco('CA14',()=>{ const {L}=load(); const it=(k,n)=>Array.from({length:n},()=>({kind:k})), H=L.handLayout;
  const mao=it('ticket',3).concat(it('dish',2),it('coffee',1));
  const r=H(mao,true,3,true); ok(!!r && r.length===3 && r[2].length===3 && r[2].every(h=>h.kind==='ticket') && r[0].length+r[1].length===3,'CA14: com a Pochete, 3 comandas + 2 pratos + 1 item na mão livre, e as comandas na 3ª lista');
  ok(H(mao,true,3,false)===null,'CA14: sem a Pochete, a mesma mão recusa');
  ok(H(it('ticket',4),true,3,true)===null && H(it('ticket',3),false,3,true)[2].length===3 && H(it('ticket',1).concat(it('dish',2)),false,3,true)[1].length===1,'CA14: o limite de comandas é o das bocas; sem bandeja, as duas mãos ficam para o resto');
  ok(H(it('dish',1),false,3,false).length===2,'CA14: sem a Pochete, devolve 2 listas'); });
// CA15
bloco('CA15',()=>{ const {L}=load(), U=id=>L.UPGRADES.find(u=>u.id===id);
  ok(L.upPreco(U('bandejaG'),{ bandeja:true })===435 && L.upPreco(U('amortece'),{ tenis:true, corrida:true })===635 && L.upPreco(U('amortece'),{ tenis:true })===785,'CA15: upPreco dá 435, 635 e 785');
  ok(L.upPreco(U('bandejaG'),{})===600 && L.upPreco(U('amortece'),{})===900 && L.upPreco(U('luvas'),{})===180,'CA15: sem nenhum degrau, o cost cheio'); });
console.log(fails?`\n${fails} de ${total} FALHARAM`:`\nTODOS OS ${total} PASSARAM`); process.exit(fails?1:0);
