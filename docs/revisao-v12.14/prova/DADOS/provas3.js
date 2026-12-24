const src=require('fs').readFileSync('provas.js','utf8'); eval(src.slice(0,src.indexOf("console.log('--- 1")).replace('const H','var H'));
console.log('--- 4 vontade de cafe na refeicao completa (Terraco) x mesa comum (Avenida)');
[['terraco',true],['avenida',false]].forEach(([p,t])=>{ const {g,L,E}=novo(p); g.mode='carreira';
  const f=(v)=>{ const gr={ avalia:true, type:'negocios', state:'done', perdFila:0, perdMesa:0, vontade:v, doces:[], cafes:[], drinks:[], drinksDados:0, table:null, notaComida:5, pratoQ:5 }; if(t){ gr.tempos=['a','b','c','d']; gr.perdTempo=[0,0,0,0]; gr.completa=true; } g.avals=[]; g.avaliar(gr,0,0); return g.avals[0].s; };
  console.log(p,'criterios (espera,agil,comida,cardapio,amb) sem vontade',JSON.stringify(f({doce:false,cafe:false}))); console.log(p,'com vontade de espresso          ',JSON.stringify(f({doce:false,cafe:true}))); });
console.log('--- 5 devCapitulo e a Cami');
{ const {g,L,E}=novo('garagem'); E('DEV').on=true; for(const n of [8,9,10,11,12]){ g.devCapitulo(n); console.log('cap',n,g.ponto.id,'cami',g.save.equipe.cami,JSON.stringify(g.save.camiCursos),'anselmo',g.save.equipe.anselmo,JSON.stringify(g.save.anselmoCursos),'autor',!!g.up.coqAutor); }
  g.devCapitulo(10); g.save.bank=9999; const a=g.save.equipe.cami, r=g.buyCamiCurso&&g.buyCamiCurso('agil'); console.log('cap 10: compra agil',r,'R$',9999-g.save.bank,'nivel antes',a,'depois',g.save.equipe.cami); 
  const v=g.save.equipe.anselmo; const c=g.save.bank; const r2=g.buyAnselmoCurso&&g.buyAnselmoCurso('festa'); console.log('anselmo festa',r2,'nivel antes',v,'depois',g.save.equipe.anselmo,'R$',c-g.save.bank); }
console.log('--- 8 vontadeFalas sem o Joca'); { const {L,E}=novo('avenida'); const sv={equipe:{joca:0,dani:1}}; E('vontadeFalas')('cafe',sv).forEach(f=>console.log('  ',f.q+': '+f.s)); E('vontadeFalas')('doce',{equipe:{dani:0}}).forEach(f=>console.log('  ',f.q+': '+f.s)); }
console.log('--- 15 normSave'); { const {L}=novo('garagem'); console.log('stars abc -> dia',L.normSave({stars:{abc:2}}).dia, '| up array:',JSON.stringify(L.normSave({dia:5,cardV:1,up:[]}).up)); }
