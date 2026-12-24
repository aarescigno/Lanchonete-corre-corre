const {g,L,win}=require('./h.js')({}); const E=win.__x.ev; const f=E('avalComentario'); const c={};
for(let i=0;i<4000;i++){ const t=f([2,4.5,4.5,4.5,4.5],false,false,4,[],false,false,'casal',false); c[t]=(c[t]||0)+1; }
console.log('Terraco, espera ruim:',Object.entries(c).filter(([k])=>/calçada|lá fora/.test(k)).map(([k,v])=>k+' '+(v/40).toFixed(0)+'%').join(' | '));
const d={}; for(let i=0;i<8000;i++){ const t=f([4.8,4.8,4.8,4.8,5],false,false,4,['tulipa'],false,false,'casal',false); d[t]=(d[t]||0)+1; } console.log('Terraco, com tulipas:',Object.entries(d).filter(([k])=>/calçada/.test(k)).map(([k,v])=>k+' '+(v/80).toFixed(0)+'%').join());
console.log('tulipa combina no Terraco:',L.decorCombina(L.DECOR.find(x=>x.id==='tulipa'),4),'| anturio combina:',L.PONTOS.filter(p=>L.decorCombina(L.DECOR.find(x=>x.id==='anturio'),p)).map(p=>p.id).join(),'| ficha:',E('MANUAL').find(m=>m.id==='x-anturio').linha);
console.log('CURSO_DIA por ponto',L.PONTOS.map(p=>p.id+' '+E('CURSO_DIA')[p.nivel]).join(', '));
