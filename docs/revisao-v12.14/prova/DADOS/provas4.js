const src=require('fs').readFileSync('provas.js','utf8'); eval(src.slice(0,src.indexOf("console.log('--- 1")).replace('const H','var H'));
{ const {g,L,E,sv}=novo('terraco'); g.mode='carreira'; sv.daniCursos={confCaseira:1}; sv.equipe.anselmo=2; L.CURSOS.forEach(c=>Object.keys(c.degraus).forEach(p=>{(sv.cursos[c.id]=sv.cursos[c.id]||{})[p]=1;})); g.up.confCaseira=true; 
  console.log('anselmoAtivo',g.anselmoAtivo,'confCaseira',g.up.confCaseira,'espresso',!!g.up.espresso);
  const f=(v,t)=>{ const gr={ avalia:true, type:'negocios', state:'done', perdFila:0, perdMesa:0, vontade:v, doces:[], cafes:[], drinks:[], drinksDados:1, table:null, notaComida:5, pratoQ:5 }; if(t){ gr.tempos=['a','b','c','d']; gr.perdTempo=[0,0,0,0]; gr.completa=true; } g.avals=[]; g.avaliar(gr,0,0); return g.avals[0].s; };
  console.log('refeicao completa: cardapio sem vontade',f({},true)[3],'| com vontade de espresso',f({cafe:true},true)[3],'| mesa sem tempos com a mesma vontade',f({cafe:true},false)[3],'(sem vontade',f({},false)[3]+')');
  // a vontade acontece mesmo na refeicao completa?
  console.log('chance de vontade de cafe no Terraco, dia 5 no ponto:',(sv.pontoDia=26,E('vontadeChance')(g,'cafe','negocios',false)), 'dia',g.day&&g.day.n, 'vontadeDia', E('vontadeDia')(sv,g.ponto,'cafe',30)); }
{ const {g,L,E,sv}=novo('terraco'); g.mode='carreira'; sv.pontoDia=26; g.day=Object.assign({},g.day,{n:30}); console.log('chance no dia 30 (5o no Terraco), negocios/casal:',E('vontadeChance')(g,'cafe','negocios',false),E('vontadeChance')(g,'cafe','casal',false)); }
