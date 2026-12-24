const {jogo}=require('./base.js'); const H=jogo('garagem'); const {L}=H;
for(const P of L.PONTOS){ let ruins=[],n=0; const N=Math.floor(P.lugares/2);
  for(let k=1;k<=N;k++) for(let bits=0;bits<(1<<k);bits++){ const m=[]; let s=0; for(let i=0;i<k;i++){ const seats=bits>>i&1?4:2; s+=seats; m.push({x:0,y:0,seats,c:0}); } if(s>P.lugares) continue; n++; const r=L.salaoAuto(m,P); if(!r||L.salaoProblema(r,P)) ruins.push(m.map(q=>q.seats).join('')); }
  console.log(P.id,'arranjos',n,'que não cabem',ruins.length,ruins.slice(0,5)); }
