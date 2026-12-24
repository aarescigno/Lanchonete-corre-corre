const H=require('./h.js'); const {g,L,win}=H({historia:true,saveAntigo:true}), E=win.__x.ev; const norm=E('normSave');
E('DEV').on=true; const out={}; let casos=0, idem=0, err=[];
const flags=['tonDeg','capV','avalEsc','balcaoV','v10','torneira','cardV','daniXp','arco','manual','cardVisto'];
for(let n=1;n<=E('DEV_CAPS').length;n++){ g.devCapitulo(n); const b=JSON.stringify(g.save); E('DEV').on=false;
 for(let m=0;m<(1<<6);m++){ const o=JSON.parse(b); flags.slice(0,6).forEach((f,i)=>{ if(m>>i&1) delete o[f]; }); if(m&1){ o.cursos={pastel:2,fritos:1,assados:1,pf:1,restaurante:2,entradas:1}; o.equipe.tonhao=3; }
  casos++; try{ const a=JSON.parse(JSON.stringify(norm(JSON.parse(JSON.stringify(o))))); const c=JSON.parse(JSON.stringify(norm(JSON.parse(JSON.stringify(a))))); if(JSON.stringify(a)===JSON.stringify(c)) idem++; else err.push([n,m,Object.keys(a).filter(k=>JSON.stringify(a[k])!==JSON.stringify(c[k])).join()]);
   const pt=L.PONTOS.findIndex(p=>p.id===o.salao.ponto); if(m&1&&!(m&32)){ out[n]=[L.PONTOS[pt].id,'banco +'+(a.bank-o.bank),'tonhao',a.equipe.tonhao,JSON.stringify(a.cursos),'cap',o.cap,'->',a.cap,'aviso',a.cursoAviso].join(' '); } }catch(e){ err.push([n,m,e.message]); } }
 E('DEV').on=true; }
console.log('casos',casos,'idempotentes',idem,'erros',err.length,JSON.stringify(err.slice(0,8))); Object.values(out).forEach(x=>console.log(x)); console.log(JSON.stringify(E('CURSOS_ANTIGOS')),JSON.stringify(E('CURSOS_PONTO_ANTIGO')));
