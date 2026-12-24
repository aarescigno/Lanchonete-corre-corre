const load=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
const H=load({historia:false}); const {g,L}=H;
g.save=L.normSave({histV:1,capV:6,cap:12,dia:50,bank:90000,tonDeg:1,equipe:{tonhao:4,dani:4,joca:4,cami:5,camiTasks:['lixo','pratos','lavar']},daniCursos:{confCaseira:1},salao:{ponto:'terraco'},libera:{confeitaria:2,joca:2,cami:2,anselmo:2}}); g.up=g.save.up; g.tablesKey='';
g.resetDay(50); g.setState('intro'); g.begin(); g.schedule=[{t:99999,type:'estudante',color:0}]; g.nextIdx=0; g.day=Object.assign({},g.day,{time:400}); g.clock=400;
console.log('Cami gerente?', !!g.gerenteOn, 'nível', g.save.equipe.cami, 'mesas', g.tables.length);
// uma mesa ocupada pedindo a conta (o que o jogador quer tocar depois) e um grupo na fila, selecionado por toque
const a=g.spawn({type:'estudante',color:0,vip:false}); const ta=g.tables[0].seats>=a.size?g.tables[0]:g.tables.find(t=>t.seats>=a.size); g.seatGroup(a,ta); a.path=[]; a.x=ta.cx; a.setState('wantBill'); a.juiceWant=0; a.dishes=a.dishes;
const b=g.spawn({type:'estudante',color:1,vip:false}); g.queue.includes(b)||g.queue.push(b); g.sel=b;
console.log('selecionado:',g.sel===b,'na fila:',g.queue.includes(b));
let i=0; while(g.queue.includes(b)&&i++<2000){ a.hearts=5; b.hearts=5; if(a.state!=='wantBill') a.setState('wantBill'); g.update(0.05); }
console.log('depois de',(i*0.05).toFixed(1),'s a Cami sentou o grupo: na fila',g.queue.includes(b),'mesa',b.table&&b.table.id,'| ainda selecionado:',g.sel===b);
g.bia.acts.length=0; const cam0=g.camX||0;
const toca=()=>{ const n=g.bia.acts.length; a.setState('wantBill'); a.table=ta; ta.group=a; g.onDown(ta.cx+g.cam, ta.cy, 0); g.onUp(ta.cx+g.cam,ta.cy); return g.bia.acts.length-n; };
console.log('1º toque na mesa da conta: tarefas criadas',toca(),'| sel',g.sel===null?'limpo':'preso');
console.log('2º toque na mesa da conta: tarefas criadas',toca());
