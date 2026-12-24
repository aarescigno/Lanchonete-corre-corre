const {jogo,GRUPO,abre,todos,txt,DIA}=require('./base.js');
// para cada ponto, seção e botão com R$ no texto: compara o preço escrito com o que sai do caixa (o save é clonado: um jogo novo por botão)
const variantes={ zero:{}, degraus:{ up:{ tenis:true, corrida:true, bandeja:true, triturador:true, ventilador:true, cafeteira:true }, anselmoCursos:{festa:1}, moveis:{ acolch:1 }, cursos:{ pastel:{garagem:1}, chapa:{garagem:2}, fritos:{garagem:1,industrial:1}, assados:{industrial:1} } },
 tudoAntes:{ up:{ tenis:true, corrida:true, bandeja:true, triturador:true, ventilador:true, arcond:true, compactador:true, confCaseira:true, confGourmet:true, espresso:true }, daniCursos:{confCaseira:1,confGourmet:1}, jocaCursos:{espresso:1}, camiCursos:{agil:1,mesa:1,salao:1}, liaCursos:{praca:1}, manut:{fogao:0.2,geladeira:0.5,cafeteira:0.8}, equipe:{ tonhao:2, dani:2, joca:2, cami:4, anselmo:2, lia:2 }, emp:{resto:1000,amort:200,j:0.03}, cursos:{ pastel:{garagem:1,industrial:1,avenida:1}, chapa:{garagem:2,avenida:1}, fritos:{garagem:1,industrial:1}, assados:{industrial:1,avenida:1}, pf:{industrial:2,avenida:1} } } };
let n=0, ruins=0; const nm=t=>t.match(/R\$ (\d+)/);
for(const p of Object.keys(DIA)) for(const v of Object.keys(variantes)) for(const sec of Object.keys(GRUPO)){
  if(sec==='caixa') continue;
  const botoes=H=>todos(abre(H,sec),e=>e.tagName==='BUTTON');
  let H; try { H=jogo(p,JSON.parse(JSON.stringify(variantes[v])),{historia:true}); } catch(e){ console.log('ERRO',p,v,e.message); continue; }
  if(sec==='mudanca'&&!H.g.mudancaVisivel) continue;
  if(sec!=='mudanca' && H.L.SHOP_GRUPOS===undefined){}
  const k=botoes(H).length;
  for(let i=0;i<k;i++){
    const J=jogo(p,JSON.parse(JSON.stringify(variantes[v])),{historia:true}), b=botoes(J)[i], t=txt(b), m=nm(t);
    if(!m||/\/dia/.test(t)) continue;
    n++;
    const antes=J.g.save.bank, dis=b.disabled; b.fire('click'); if(b.getAttribute('data-ok')) b.fire('click');
    const d=antes-J.g.save.bank, val=+m[1], pend=Object.entries(J.g.save.caixaPend).filter(x=>x[1]).map(x=>x.join('=')).join(' ');
    const esperado=/Vender/.test(t)||(!/Amortizar|Quitar/.test(t)&&sec==='banco')?-val:val;
    if(dis?d!==0:d!==esperado){ ruins++; console.log('DIVERGE',p,v,sec,'"'+t+'"','saiu',d,'disabled',dis,pend); }
  }
}
console.log('botões com preço testados:',n,'divergentes:',ruins);
