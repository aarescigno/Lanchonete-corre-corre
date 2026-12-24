// "Já vou!": o último coração não cai com a Bia andando até a mesa com algo para o grupo. Vale p/ suco e drink; doce, cafés e cafezinho do motorista?
const {jogo,dia}=require('./base.js');
const casos={
 suco:[g=>{},{kind:'juice'},q=>{ q.juiceOpen=true; q.juicePending=1; q.juiceWant=1; }],
 doce:[g=>{},{kind:'doce'},q=>{ q.doces=['bolo']; q.docesDados=0; }],
 cafeesp:[g=>{},{kind:'cafeesp'},q=>{ q.cafes=['espresso']; q.cafesDados=0; }],
 'cafezinho (motorista)':[g=>{},{kind:'coffee'},q=>{ q.cafePede=true; }],
};
for(const k in casos){ const H=jogo(k.startsWith('cafezinho')?'industrial':'avenida',{dia:40,equipe:{tonhao:4},up:{confCaseira:true,bandeja:true}}); const {g,L}=H; dia(H);
 const grp=g.spawn({type:k.startsWith('cafezinho')?'motorista':'casal',color:0,vip:false}); const t=g.tables[g.tables.length-1]; g.seatGroup(grp,t); grp.path=[]; g.update(0.05);
 grp.doces=[]; grp.cafes=[]; grp.drinks=grp.drinks||[]; casos[k][2](grp); grp.vontadeFeita=true; grp.setState('eating'); grp.timer=0; grp.esperaSuco=true; grp.hearts=1; grp.patLeft=0.3;
 g.bia.x=100; g.bia.y=300; g.bia.hands=[Object.assign({},casos[k][1])];
 g.tapTable(t); let r='',jaVem=grp.jaVem;
 for(let i=0;i<200;i++){ g.update(0.05); if(grp.state==='leaving'){ r='foi embora bravo '+(i*.05).toFixed(1)+'s, com a Bia a '+Math.round(Math.hypot(g.bia.x-t.cx,g.bia.y-t.cy))+' px'; break; } if(grp.state==='wantBill'||!g.bia.hands.length){ r='recebeu ('+(i*.05).toFixed(1)+'s), corações '+grp.hearts; break; } }
 console.log(k.padEnd(22),'jaVem =',jaVem,'→',r||grp.state);
}
