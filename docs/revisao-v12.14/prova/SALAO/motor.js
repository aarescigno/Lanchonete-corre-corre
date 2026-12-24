// motorista + cafeteira quebrada: pede o cafezinho e não há como servir
const {jogo,dia}=require('./base.js');
for(const q of [false,true]) for(const dani of [0,1]){ const H=jogo('industrial',{dia:40,equipe:{tonhao:4,dani:dani?4:0,daniTasks:['cafe']},daniCursos:{barista:1,cafe:1},up:{bandeja:true}}); const {g,L}=H; dia(H);
 if(q) g.quebras=[{id:'cafeteira',t:0,on:true,fixed:false}];
 const grp=g.spawn({type:'motorista',color:0,vip:false}); grp.cafePede=true; const t=g.tables[0]; g.seatGroup(grp,t); grp.path=[]; g.update(0.05); grp.doces=[]; grp.cafes=[]; grp.vontadeFeita=true; grp.setState('eating'); grp.timer=0; 
 let fim='',ult=''; const T=[]; const at=g.addText.bind(g); g.addText=function(x,y,s){ T.push(s); return at.apply(g,arguments); };
 for(let i=0;i<2400;i++){ if(i%40===0&&!g.bia.acts.length){ if(g.bia.hands.length) g.tapTable(t); else if(grp.cafeBalao&&!dani) g.tapStation('coffee',810,350); } g.update(0.05); if(grp.state==='leaving'){ fim='foi embora '+(grp.angry?'BRAVO':'')+' aos '+(i*.05).toFixed(0)+'s'; break; } if(grp.state==='wantBill'){ fim='pediu a conta aos '+(i*.05).toFixed(0)+'s'; break; } }
 console.log('cafeteira quebrada:',q&&g.quebrado('cafeteira'),'| Dani:',!!dani,'→',fim||grp.state,'|',[...new Set(T)].slice(0,4).join(' / ')); }
