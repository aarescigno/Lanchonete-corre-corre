const {jogo,GRUPO,abre,todos,txt,DIA}=require('./base.js');
// 1) contas na linha do rodapé (sem aluguel) e "Luz e gás" (com aluguel)
for(const p of Object.keys(DIA)){ const H=jogo(p), {g,L,els}=H; abre(H,'divulga');
  const c=todos(els['shop-grid'],e=>/item/.test(e.className||'')).pop();
  console.log(p,'aluguel',g.ponto.aluguel,'| rodapé:',els['shop-folha'].textContent.match(/contas R\$ \d+/)[0],'| cartão:',txt(c).replace(/\s+/g,' '),'| cobrado no dia:',L.contasDia(g.tables,g.ponto));
  abre(H,'salao'); console.log('   salão:',todos(els['shop-grid'],e=>/ed-contas|ed-ponto/.test(e.className||'')).slice(0,2).map(txt).join(' || ')); console.log('   limite:',els['shop-limit'].textContent,' cursos do Tonhão por lojinha:',L.CURSO_DIA?L.CURSO_DIA[g.ponto.nivel]:'?');
}
// 2) toalha paga some no Desfazer
{ const H=jogo('garagem',{bank:1000}), {g,L}=H; abre(H,'salao');
  const m=g.save.salao.mesas; console.log('mesas',m.map(x=>[x.x,x.y,x.seats]).join(' | '), 'bank',g.save.bank);
  const ok=g.arrumarSalao(); console.log('arrumar',ok,'undo',g.salaoUndo.length);
  if(!g.salaoUndo.length){ const v=[[20,0],[-20,0],[0,20],[0,-20],[40,0],[0,40]].find(d=>g.moverMesa(0,g.save.salao.mesas[0].x+d[0],g.save.salao.mesas[0].y+d[1])); console.log('moveu',v,'undo',g.salaoUndo.length); }
  const b0=g.save.bank; console.log('buyToalhas',g.buyToalhas(),'gastou',b0-g.save.bank,'com toalha',g.save.salao.mesas.filter(x=>x.t).length);
  console.log('desfazer',g.desfazerSalao(),'com toalha',g.save.salao.mesas.filter(x=>x.t).length,'bank',g.save.bank); }
// 3) Desfazer depois da mudança
{ const H=jogo('avenida',{bank:99999, cap:9, aval:[], salao:{ponto:'avenida',mesas:[]}}), {g,L}=H;
  while(g.lugaresTot+4<=g.ponto.lugares) g.buyMesa(4); while(g.lugaresTot+2<=g.ponto.lugares) g.buyMesa(2);
  g.notaSave(5); g.guardarMesa(0); console.log('avenida: lugares',g.lugaresTot,'undo',g.salaoUndo.length,'visivel',g.mudancaVisivel,'falta',g.mudancaFalta);
  const b=g.save.bank; console.log('muda',g.mudarPonto(),'ponto',g.ponto.id,'lugares',g.lugaresTot,'de',g.ponto.lugares,'saiu',b-g.save.bank,'pend sal',g.save.caixaPend.sal);
  console.log('desfazer',g.desfazerSalao(),'lugares agora',g.lugaresTot,'salão',g.save.salao.mesas.length,'mesas; teto',g.ponto.lugares,'problema:',L.salaoProblema?L.salaoProblema(g.save.salao.mesas,g.ponto):'');
}
