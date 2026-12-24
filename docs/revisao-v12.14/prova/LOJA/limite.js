const {jogo,GRUPO,abre,todos,txt,DIA,reset,variantes}=require('./base.js');
const H=jogo('garagem',{}, {historia:true}); const {g,L}=H; let n=0,ruins=0;
L.DEV; 
for(const junina of [0,1]) for(const p of Object.keys(DIA)) for(const v of Object.keys(variantes)) for(const sec of Object.keys(GRUPO)){
  if(sec==='caixa'||sec==='mudanca') continue; if(junina&&sec!=='cardapio') continue;
  const prep=bank=>{ reset(H,p,variantes[v]); if(junina) Object.defineProperty(g,'barracaVisivel',{configurable:true,get:()=>true}); g.save.bank=bank; return todos(abre(H,sec),e=>e.tagName==='BUTTON'); };
  const k=prep(99999).map(txt);
  k.forEach((t,i)=>{ const m=t.match(/R\$ (\d+)/); if(!m||/\/dia|Vender/.test(t)||sec==='banco'&&!/Amort|Quitar/.test(t)) return; const pr=+m[1]; n++;
    for(const [rot,b] of [['1 a menos',pr-1],['exato',pr]]){ const bs=prep(b), x=bs[i]; if(!x||txt(x).replace(/^.*?(\D+)$/,'$1')==null) continue; if(txt(x)!==t){ console.log('MUDOU',p,v,sec,t,'→',txt(x)); continue; }
      const dis=!!x.disabled, a=g.save.bank; if(!dis){ x.fire('click'); if(x.getAttribute('data-ok')) x.fire('click'); } const saiu=a-g.save.bank;
      if(rot==='1 a menos'?!dis:(dis||saiu!==pr)){ ruins++; console.log('RUIM',p,v,sec,'"'+t+'"',rot,'disabled',dis,'saiu',saiu); } } }); }
console.log('testados',n,'ruins',ruins);
