const src=require('fs').readFileSync('provas.js','utf8'); eval(src.slice(0,src.indexOf("console.log('--- 1")).replace('const H','var H'));
console.log('--- 1b cardVisto com os basicos do Terraco feitos');
{ const {g,L,E,sv}=novo('terraco'); sv.bank=99999; sv.cardVisto=[]; ['garagem','industrial','avenida'].forEach(p=>L.CURSOS.forEach(c=>{const d=c.degraus[p]; if(!d) return; if(d.preco>0) sv.cardVisto.push(c.id+'.'+p+'.1'); if(d.av) sv.cardVisto.push(c.id+'.'+p+'.2');}));
  g.cardVer(); L.CURSOS.forEach(c=>{ if(c.degraus.terraco){ (sv.cursos[c.id]=sv.cursos[c.id]||{}).terraco=1; }}); sv.bank=99999;
  console.log('avancados novos',g.cardapioNovo.length); g.cardVer(); console.log('depois de abrir o cartao',g.cardapioNovo.length,'vistas',g.save.cardVisto.length);
  const rec=L.normSave(JSON.parse(JSON.stringify(g.save))); g.save=rec; g.up=rec.up; console.log('ao recarregar a pagina: vistas',rec.cardVisto.length,'| "novo" aceso por',g.cardapioNovo.join(' ')); }
console.log('--- 4 vontade de cafe na refeicao completa');
{ const {g,L,E}=novo('terraco'); g.startDay?g.startDay(30):0; try{g.begin()}catch(e){}; g.mode='carreira'; 
  const mk=(v)=>({ avalia:true, type:'negocios', state:'done', tempos:['drink','entrada','prato','sobremesa'], notaComida:5, perdFila:0, perdMesa:0, perdTempo:[0,0,0,0], vontade:v, doces:[], cafes:[], drinks:[], table:null, completa:true });
  const s=(v,t)=>{ const gr=mk(v); if(!t) { delete gr.tempos; gr.pratoQ=5; } const L0=g.avalDia; let out; const old=E('AVAL.humor.var'); E('AVAL').humor.var=0; const R=Math.random; E('Math').random=()=>0.99; const sv=g.save; const n0=JSON.stringify(g.aval||{}); g.avaliar(gr,0,0); E('Math').random=R; E('AVAL').humor.var=old; return gr.r||gr.nota||gr; };
  const show=o=>JSON.stringify(o.r||o.aval||o).slice(0,300);
  const a=s({doce:false,cafe:false},true), b=s({doce:false,cafe:true},true); console.log(Object.keys(g).filter(k=>/aval|guru/i.test(k)));
  console.log('tempos sem vontade',show(a)); console.log('tempos com vontade de cafe',show(b)); }
