const {jogo,GRUPO,abre,todos,txt,DIA,load}=require('./base.js');
{ for(const lv of [1,2,3,4]) { const H=jogo('terraco',{equipe:{tonhao:4,dani:lv,joca:0,cami:0}}); const t=todos(abre(H,'dani'),e=>e.tagName==='B').map(txt)[0]; console.log('eq.dani',lv,'→ cartão "'+t+'" | resumo:',H.L.caixaResumo(H.g.save).match(/Tonhão nível[^·]*/)[0]); } }
{ const seen={}; for(const p of Object.keys(DIA)) for(const s of ['tonhao','dani','joca','cami','anselmo','lia']) for(const e of [{tonhao:0,dani:1,joca:0,cami:0},{tonhao:2,dani:2,joca:2,cami:1,anselmo:2,lia:1},{tonhao:4,dani:3,joca:3,cami:3,anselmo:2,lia:2}]){ const H=jogo(p,{equipe:e}); todos(abre(H,s),x=>x.tagName==='SPAN'&&/\(igual\)/.test(txt(x))).forEach(x=>seen[s+': '+txt(x)]=1); } console.log(Object.keys(seen).join('\n')); }
// selo novo e cartão fechado
{ const H=load({historia:true}),{g,L,els}=H; H.doc.createTextNode=t=>({textContent:String(t),children:[]}); g.mode='carreira'; g.save=L.normSave({histV:1,capV:4,cap:1,dia:3,maxDay:3,bank:2000,v10:1,libera:{}}); g.up=g.save.up; g.buildTables(); g.goShop(3); L.setShopGrupo('equipe'); 
 console.log('cap1: aberto?',g.cartaoAberto('cardapio'),'bia',g.cartaoAberto('bia'),'novos',g.cardapioNovo.length); }
// ícone do balcão
{ const H=jogo('terraco',{equipe:{tonhao:2,dani:2,joca:2,cami:1,anselmo:2,lia:1}}),{g,L}=H; const U=L.UPGRADES.filter(u=>u.anselmo||/balcao/.test(u.id)); console.log(U.map(u=>u.id+' '+JSON.stringify(L.upgradeDe?L.upgradeDe(u,g.ponto):''))); }
