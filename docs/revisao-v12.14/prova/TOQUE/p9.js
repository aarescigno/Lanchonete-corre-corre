// mudança para o Terraço com 8 mesas de 2 e a de 4 no meio: a arrumação automática falha e o salão vira o kit
const {jogo}=require('./base.js');
const tenta=(seq)=>{ const H0=jogo('avenida'); const {L}=H0; const P=L.PONTOS[2];
  const mesas=L.salaoAuto([...seq].map((s,i)=>({x:0,y:0,seats:+s,c:i%4})),P);
  const H=jogo('avenida',{avalEsc:2,cap:15,aval:Array(20).fill([4.6,4.6,4.6,4.6,4.6]),salao:{ponto:'avenida',mesas}}); const {g}=H; const M=()=>g.save.salao.mesas;
  const ordem=M().map(m=>m.seats).join(''); const b0=g.save.bank, n0=M().length, l0=g.lugaresTot;
  const r=g.mudarPonto(); const l1=g.lugaresTot;
  console.log(seq,'| Avenida:',ordem,n0,'mesas',l0,'lugares → Terraço:',M().map(m=>m.seats).join(''),M().length,'mesas',l1,'lugares | voltou por venda R$',5000-(b0-g.save.bank),'| estoque',g.estoque.length, r?'':'NÃO MUDOU');
  return l1; };
['222242222','2222422222','22224222222','222224222'].forEach(tenta);
// quantas ordens de 24, 22 e 20 lugares da Avenida caem no kit?
const H=jogo('avenida'); const {L}=H; const A=L.PONTOS[2],T=L.PONTOS[3]; let n=0,ruim=[];
for(let k=1;k<=12;k++) for(let b=0;b<(1<<k);b++){ let s=0,q=''; for(let i=0;i<k;i++){ const z=b>>i&1?4:2; s+=z; q+=z; } if(s>24||s<20) continue; const m=L.salaoAuto([...q].map(x=>({x:0,y:0,seats:+x,c:0})),A); if(!m) continue; n++; let l=L.salaoOrdena(m); while(L.salaoLugares(l)>20) l=l.slice(0,-1); if(!L.salaoAuto(l,T)) ruim.push(q); }
console.log('ordens de 20 a 24 lugares:',n,'| caem no kit:',ruim.length,ruim.join(' '));
