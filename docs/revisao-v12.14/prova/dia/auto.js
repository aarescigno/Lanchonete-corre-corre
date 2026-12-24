const load=require('./harness.js'); const {L}=load(); 
const f={}; ['salaoAuto','PONTOS','salaoProblema','salaoKit','salaoLugares'].forEach(k=>{ f[k]=L[k]; if(!L[k]) console.log('não exposto',k); });
L.PONTOS.forEach(p=>{ let n=0, bad=[]; const go=(seq,s)=>{ if(seq.length){ n++; const ms=seq.map((k,i)=>({x:100+i,y:200,seats:k,c:0})); if(!L.salaoAuto(ms,p)) bad.push(seq.join('')); } [2,4].forEach(k=>{ if(s+k<=p.lugares) go(seq.concat(k),s+k); }); }; go([],0);
 console.log(p.id,'ordens testadas',n,'sem arrumação',bad.length,bad.slice(0,12).join(' ')); });
