const load=require('./harness.js');
const novo=(x)=>{ const H=load({historia:true,imprevistos:true}), {g,L}=H; g.mode='carreira'; g.save=L.normSave(Object.assign({histV:1,capV:6,v10:1,cap:14,dia:92,maxDay:92,pontoDia:60,bank:20000,estrelas:300,salao:{ponto:'terraco'},conversa:null,equipe:{tonhao:6,dani:4,joca:3,cami:3,anselmo:3,lia:2},libera:{}},x)); g.up=g.save.up; g.tablesKey=''; g.buildTables(); return H; };
// A) barraca paga e perdida quando a noite é marcada para o dia da festa
{ const H=novo({evento:{sem:12,d:92,ev:'junina'}}),{g,L,els}=H; g.goShop(92);
  console.log('A) loja do dia 92: eventoDe =',g.eventoDe(92),'| barracaVisivel',g.barracaVisivel,'preço',g.barracaPreco);
  const b0=g.save.bank; console.log('   compra a barraca:',g.buyBarraca(),'caixa',b0,'->',g.save.bank);
  console.log('   marca a noite:',g.marcaNoite()); g.startDay(92); console.log('   dia: noite',!!g.noite,'evento "'+g.evento+'" barracaOn',g.barracaOn); }
{ const H=novo({evento:{sem:12,d:92,ev:'junina'}}),{g}=H; g.goShop(92); g.marcaNoite(); console.log('A2) noite já marcada: barracaVisivel',g.barracaVisivel,'compra',g.buyBarraca()); }
// B) boato (cap. 13, 2ª visita) no dia da festa
{ const H=novo({cap:13,capV:6,evento:{sem:12,d:92,ev:'junina'},guia:{n:1,prox:92,v:[]}}),{g}=H; g.goShop(92); console.log('B) cap',g.save.cap,'visita',JSON.stringify(g.criticoDia(92)),'barracaVisivel',g.barracaVisivel); const b0=g.save.bank; console.log('   compra',g.buyBarraca(),b0,'->',g.save.bank); g.startDay(92); console.log('   evento "'+g.evento+'" barracaOn',g.barracaOn); }
// C) sorteio velho: começa o dia, sai pelo menu, marca a noite, começa de novo
{ const H=novo({manut:{sorteio:{d:92,clima:'chuva',ev:'',quebra:[{id:'fogao',f:0.3}]}}}),{g,store,L}=H; g.goShop(92); g.startDay(92); console.log('C) 1ª vez: clima',g.clima&&g.clima.id||g.clima,'noite',!!g.noite); g.begin(); for(let i=0;i<100;i++) g.update(0.05); g.pause(); g.encerrar(); g.setState('menu');
  g.goShop(92); console.log('   marca a noite',g.marcaNoite()); g.startDay(92); console.log('   2ª vez: noite',!!g.noite,'clima',g.clima&&g.clima.id||g.clima,'sorteio',JSON.stringify(g.save.manut.sorteio)); }
// D) o fiscal na noite: quantas noites sorteiam o fiscal
{ let n=0; for(let i=0;i<400;i++){ const H=i?null:null; } const H=novo({}),{g}=H; g.goShop(92); g.marcaNoite(); for(let i=0;i<2000;i++){ delete g.save.manut.sorteio; g.sortear(92); if(g.save.manut.sorteio.fiscal) n++; } console.log('D) fiscal sorteado em',n,'de 2000 noites'); }
