const {jogo}=require('./base.js');
const novo=()=>{ const H=jogo('avenida',{dia:50,equipe:{tonhao:5,dani:3},treino:false}); return H; };
const est=(g,s,n)=>console.log(n.padEnd(34),'save de verdade:',g.save===s,'| _treino:',!!g.save._treino,'| modo',g.mode,'| ponto',g.ponto.id,'| up===save.up',g.up===g.save.up,'| mesas',g.tables.length,'| estado',g.state,'| treino',!!g.treino,'| salvo',!!g.salvo);
const saidas={
 'pular e menu':g=>{ g.pularTreino(); g.setState('menu'); },
 'pular e continuar o dia':g=>{ g.pularTreino(); g.startDay(g.proxDia); },
 'concluir e menu':g=>{ g.acabouTreino(); g.setState('menu'); },
 'pausa, menu':g=>{ g.pause&&g.pause(); g.encerrar(); g.encerrado=null; g.setState('menu'); },
 'pausa, menu, turno sem fim':g=>{ g.pause&&g.pause(); g.encerrar(); g.setState('menu'); g.startEndless(); },
 'reiniciar 2x e pular':g=>{ g.startTreino(); g.startTreino(); g.pularTreino(); g.setState('menu'); },
 'pausa, menu, desafio, menu':g=>{ g.pause&&g.pause(); g.setState('menu'); g.startDesafio(H.L.DESAFIOS[0].id); g.setState('desafios'); g.setState('menu'); },
};
let H; for(const k in saidas){ H=novo(); const {g}=H, s=g.save, antes=JSON.stringify(s); g.startTreino(); for(let i=0;i<200;i++) g.update(0.05); g.bia.enqueue({type:'coffee'}); g.update(.1); saidas[k](g); est(g,s,k); const d=JSON.parse(antes),e=JSON.parse(JSON.stringify(g.save)); const dif=Object.keys(Object.assign({},d,e)).filter(x=>JSON.stringify(d[x])!==JSON.stringify(e[x])); if(dif.length) console.log('    campos que mudaram:',dif.map(x=>x+': '+JSON.stringify(d[x])+' → '+JSON.stringify(e[x])).join('; ').slice(0,300)); }
