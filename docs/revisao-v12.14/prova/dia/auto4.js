// quão raro: mesas de 2 e 4 postas ao acaso na Avenida até 20 lugares+, e a mudança com o botão de arrumar ou à mão
const load=require('./harness.js'); const {L}=load(); const av=L.PONTOS[2], te=L.PONTOS[3];
let tot=0, perde=0; for(let mask=0;mask<512;mask++){ const seq=[...Array(9)].map((_,i)=>mask>>i&1?4:2); const s=seq.reduce((a,b)=>a+b,0); if(s!==20) continue; tot++; const m=L.salaoAuto(seq.map((k,i)=>({x:100+i,y:200,seats:k,c:0})),av); if(!m){console.log('avenida não arruma',seq.join(''));continue;} if(!L.salaoAuto(m,te)) perde++, console.log('perde com',m.map(x=>x.seats).join('')); }
console.log('composições de 9 mesas e 20 lugares:',tot,'perdem',perde);
