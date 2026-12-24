// quantas visitas do fiscal ficam sem resultado porque o dia acaba antes (bot da suíte; f sorteado como no jogo)
const {jogo}=require('./base.js'); const mkbot=require('./bot.js'); const N=+process.argv[2]||12;
for(const p of ['avenida','terraco']) for(const tipo of ['comum','afiado']){ let sem=0,nem=0,fs=[],t=0;
 for(let r=0;r<N;r++){ const H=jogo(p,{dia:p==='avenida'?50:65,equipe:{tonhao:5,dani:4,daniTasks:['doce'],joca:4,jocaTasks:['pratos','lavar'],anselmo:2,couvert:true,taxa:true},daniCursos:{confCaseira:1},up:{tenis:true,bandeja:true,fogaoInd:true}}); const {g,L}=H; const bot=mkbot(g,L,{afiado:tipo==='afiado'});
  g.startDay(g.save.dia); g.begin(); const f=0.3+0.4*(r+0.5)/N; const F=g.fiscal=new L.Fiscal(g,{f});
  let st=0; while(g.state==='playing'&&st<20000){ bot(); g.update(0.05); st++; }
  t+=g.elapsed/g.day.time; if(!F.res){ sem++; fs.push(f.toFixed(2)+(F.st==='espera'?'(nem entrou)':'('+F.st+')')); } }
 console.log(p,tipo,'visitas',N,'| sem resultado',sem,'|',fs.join(' '),'| dia acaba em média a',(100*t/N).toFixed(0)+'% do turno'); }
