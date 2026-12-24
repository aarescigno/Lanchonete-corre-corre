const {jogo,GRUPO,abre,todos,txt,DIA}=require('./base.js');
for(const p of Object.keys(DIA)) for(const [nm,cursos] of [['nenhum curso',{}],['veg básico',{veg:{[p]:1}}],['pastel+chapa da Garagem',{pastel:{garagem:1},chapa:{garagem:1},veg:{[p]:1}}]]){ const H=jogo(p,{cursos}); 
  const r=todos(abre(H,'cardapio'),e=>/item/.test(e.className||'')).filter(c=>/Vegetar|Vegan/.test(txt(c))).map(c=>txt(c).replace(/\s+/g,' ')+' [desligado: '+todos(c,e=>e.tagName==='BUTTON')[0].disabled+']');
  if(r.length) console.log(p,'/',nm,'→',r.join(' ## ')); }
// undefined/NaN em qualquer texto, title ou aria da lojinha
let n=0; for(const p of Object.keys(DIA)) for(const v of [{}, {equipe:{},up:{},cursos:{}}, {emp:{resto:500,amort:100,j:0.03,atr:true},bank:-50,neg:1}, {bank:0}]) for(const s of Object.keys(GRUPO)){ const H=jogo(p,JSON.parse(JSON.stringify(v)),{historia:true}); const g=abre(H,s);
  todos(g,e=>true).concat([H.els['shop-folha'],H.els['shop-livre'],H.els['shop-limit']]).forEach(e=>{ const t=[e.textContent,e.title,(e.attrs||{})['aria-label'],e.className].join('|'); if(/undefined|NaN|null/.test(t.replace(/^\||undefined\|/g,m=>m==='undefined|'?'':m)) && /undefined|NaN/.test(String(e.textContent)+String(e.title||'')+String((e.attrs||{})['aria-label']||''))){ n++; console.log('RUIM',p,s,JSON.stringify(v).slice(0,60),e.tagName,t.slice(0,120)); } }); }
console.log('textos ruins:',n);
