const {L,win}=require('./h.js')({}); const E=win.__x.ev, f=E('avalComentario'), c={};
for(let i=0;i<4000;i++){ const t=f([1.5,4,4,4,4],false,false,4,[],false,false,'casal',false); c[t]=(c[t]||0)+1; }
console.log('Terraco, espera ruim [1.5,4,4,4,4]:',Object.entries(c).map(([k,v])=>k+' '+(v/40).toFixed(0)+'%').join(' | '));
