const H=require('./h.js'); 
function novo(pid, o){ const h=H(Object.assign({historia:false},o||{})); const {g,L,win}=h; h.E=win.__x.ev;
  const base=L.normSave({treino:true}); const sv=Object.assign(base,{histV:1,cap:4,conversa:null,dia:30,bank:9000}); g.save=sv; g.up=sv.up; 
  const i=L.PONTOS.findIndex(p=>p.id===pid); for(let k=1;k<=i;k++) g.trocaPonto(L.PONTOS[k]); sv.bank=9000; return Object.assign(h,{sv}); }
console.log('--- 1 cardVisto');
{ const {g,L,E,sv}=novo('terraco'); sv.bank=99999; const keys=[]; L.CURSOS.forEach(c=>Object.keys(c.degraus).forEach(p=>{const d=c.degraus[p]; if(d.preco>0||d.av){ if(d.preco>0) keys.push(c.id+'.'+p+'.1'); if(d.av) keys.push(c.id+'.'+p+'.2'); }})); console.log('chaves possiveis',keys.length);
  // os pontos em ordem, como um jogador ve; no fim abre o cartao do Cardapio no Terraco
  const ord=['garagem','industrial','avenida']; sv.cardVisto=[]; ord.forEach(p=>keys.filter(k=>k.split('.')[1]===p).forEach(k=>sv.cardVisto.push(k))); console.log('vistas antes do Terraco',sv.cardVisto.length);
  console.log('novas antes de abrir',g.cardapioNovo.length); g.cardVer(); console.log('novas depois de abrir',g.cardapioNovo.length,'| vistas',g.save.cardVisto.length);
  const rec=L.normSave(JSON.parse(JSON.stringify(Object.assign({tonDeg:1},g.save)))); console.log('tonDeg',rec.tonDeg,'vistas depois de recarregar',rec.cardVisto.length); g.save=rec; g.up=rec.up; console.log('novas depois de recarregar (selo "novo" volta):',g.cardapioNovo.join()); }
console.log('--- 2 cursos por dia');
{ const h=novo('avenida'); const {g,L,E,sv,els}=h; g.shopNext=30; const mk=()=>{E('buildShop')();}; try{ g.openShop?0:0; }catch(e){} 
  E('game.state="shop"'); try{ mk(); }catch(e){ console.log('erro buildShop',e.message); } console.log('texto:',els['shop-limit'].textContent,'| CURSO_DIA',JSON.stringify(E('CURSO_DIA')));
  console.log('compra 1',g.buyCurso('pastel'),'trava',g.cursoTrava,'| compra 2',g.buyCurso('chapa'),'trava',g.cursoTrava,'| compra 3',g.buyCurso('fritos'));
  console.log('--- 3 folha sem aluguel'); ['garagem','industrial','avenida','terraco'].forEach(p=>{ const x=novo(p); x.g.shopNext=30; x.E('game.state="shop"'); x.E('buildShop')(); const real=x.L.contasDia?x.L.contasDia(x.g.tables,x.g.ponto):x.E('contasDia(game.tables,game.ponto)'); console.log(p,'| tela:',x.els['shop-folha'].textContent.match(/contas R\$ [\d.,]+/)[0],'| cobrado no fim do dia:',real,'(aluguel',x.g.ponto.aluguel+')'); }); }
