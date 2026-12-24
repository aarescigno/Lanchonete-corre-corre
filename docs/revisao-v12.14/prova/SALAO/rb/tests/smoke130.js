// v12.12.2: os cursos do Joca no nível máximo. Spec: docs/spec-v12.12.2.md. CA1 a CA5.
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const bloco=(nome,fn)=>{ try{ fn(); }catch(e){ total++; fails++; console.log('FAIL: '+nome+' lançou '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ')); } };
const txt=n=>(n.textContent||'')+(n.children||[]).map(txt).join(' ');
const joca=(joca,tar,cursos)=>{ const H=load(), {g,L,els}=H;
  g.save=L.normSave({ dia:35, maxDay:35, bank:9000, equipe:{ tonhao:1, dani:2, joca }, jocaTar:tar, jocaCursos:cursos||{}, salao:{ ponto:'industrial' } });
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(35); L.setShopTab('joca');
  return txt(els['shop-grid']); };
const AT='Curso de Atendimento ao cliente', OC='Curso de Organização da cozinha';
bloco('CA1',()=>{ const t=joca(4,60); ok(t.indexOf('Nível máximo')>=0 && t.indexOf(AT)<0 && t.indexOf(OC)<0,'CA1: no nível máximo, sem os dois cursos de experiência'); });
bloco('CA2',()=>{ const t=joca(3,60); ok(t.indexOf('Pronto para o aumento')>=0 && t.indexOf(AT)<0 && t.indexOf(OC)<0,'CA2: experiência no máximo e aumento por pagar: os cursos também somem'); });
bloco('CA3',()=>{ const t=joca(4,52,{ atend:1 }); ok(t.indexOf(AT)>=0 && t.indexOf('Curso feito')>=0 && t.indexOf(OC)<0,'CA3: o curso feito fica ("Curso feito") e o outro some'); });
bloco('CA4',()=>{ const t=joca(2,0); ok(t.indexOf(AT)>=0 && t.indexOf(OC)>=0 && (t.match(/Comprar R\$/g)||[]).length>=2,'CA4: abaixo do máximo, os dois cursos com "Comprar"'); });
bloco('CA5',()=>{ const {L}=load(); ok(/^v12\.12\.([2-9]|\d\d)$|^v12\.(1[3-9]|[2-9]\d)|^v1[3-9]/.test(L.VERSAO),'CA5: a VERSAO é v12.12.2 ou mais nova ('+L.VERSAO+')'); });
console.log(fails?`\n${fails} de ${total} FALHARAM`:`\nTODOS OS ${total} PASSARAM`); process.exit(fails?1:0);
