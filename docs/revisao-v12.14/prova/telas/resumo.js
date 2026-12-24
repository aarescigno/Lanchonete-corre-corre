const H=require('/home/user/Lanchonete-corre-corre/tests/harness.js')({historia:true,imprevistos:true}); const {g,L,els}=H;
for (const cap of [3,5,8,12]){ const s=g.montaCap(cap,{marca:{},conversa:false,maximo:true}); delete s._desafio; s.bank=5000; g.save=L.normSave(s); g.up=g.save.up;
 for(let d=0;d<2;d++){ g.startDay(g.proxDia); g.begin(); let i=0; while(g.state==='playing'&&i++<20000) g.update(0.05); const flat=e=>(e.textContent||'')+' '+(e.children||[]).map(flat).join(' ');
  const t=['end-title','end-money','end-msg','end-stats','end-aval','end-baloes'].map(k=>flat(els[k])).join(' | '); if(/undefined|NaN|null|\[object/.test(t)) console.log('RUIM',cap,t); if(d) console.log(cap, t.replace(/\s+/g,' ').slice(0,900)); 
  let k=0; while(g.conversa&&k++<40) g.conversa.pular(); }
 const r=L.caixaResumo(g.save); console.log(r.split('\n').slice(-2).join('\n')); if(/undefined|NaN/.test(r)) console.log('RUIM resumo');
 g.setState('menu'); }
