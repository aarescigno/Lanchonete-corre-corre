// CA/regra da v10.5.3: 0,3 por vontade não atendida. No Terraço (tempos) a do café não entra
const {jogo,dia}=require('./base.js');
const H=jogo('terraco',{dia:60,equipe:{tonhao:5,anselmo:2},up:{confCaseira:true}}); const {g,L}=H; dia(H); g.save.cursos=L.cursosAte(4); g._z=0;
function nota(tempos,vontade){ Math.random=()=>0.5; const grp=g.spawn({type:'casal',color:0,vip:false}); const t=g.tables.find(q=>q.free); g.seatGroup(grp,t); grp.path=[]; grp.setState('wantBill'); grp.tempos=tempos; grp.notaComida=5; grp.pratoQ=5; grp.vontade=vontade; grp.avalia=true; const n=g.avals.length; g.avaliar(grp); const s=g.avals[n].s; t.group=null; g.groups=g.groups.filter(q=>q!==grp); return s; }
console.log('vontades do ponto', JSON.stringify(L.VONTADE));
for(const tp of [false,true]) for(const v of [{}, {cafe:true}, {doce:true}, {doce:true,cafe:true}]) console.log(tp?'refeição completa':'comum            ',JSON.stringify(v),'cardápio (s[3]) =',nota(tp,v)[3]);
