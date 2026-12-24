const P={garagem:{},industrial:{assento:'banco'},avenida:{assento:'sofa',equipe:{couvert:1}},terraco:{assento:'poltrona',equipe:{musica:1}}};
const pratos="const gs=g.tables.map(t=>t.group).filter(Boolean);for(let i=0;i<g.kitchen.plates.length;i++){const q=gs[i%gs.length];g.kitchen.plates[i]={dish:'burger',group:q,table:(q.table&&q.table.id)||i+1,age:2,crit:i===0,vip:i===1};}";
const fila="for(const c of ['aguarda','bebPed']){} ";
const out={};
for(const p in P){
  out[p+'_passe']=Object.assign({ponto:p,js:pratos},P[p]);
  out[p+'_lotado']=Object.assign({ponto:p,fx:1,js:"g.bounce({type:'executiva',color:1});for(let i=0;i<14;i++)g.__up0(1/60);"},P[p]);
}
module.exports=out;
