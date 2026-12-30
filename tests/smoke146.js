// v12.15.2, etapa 28: a estrela de quem chegou ao máximo. Spec: docs/spec-v12.15.2.md. CA1 a CA3.
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const todos=n=>[n].concat(...(n.children||[]).map(todos));
const H=load({historia:true}), {g,L}=H; H.doc.createTextNode=t=>({textContent:String(t),children:[]});
const ids=['bia','tonhao','dani','joca','cami','anselmo','lia'];
const MAX={ equipe:{ tonhao:8, dani:4, joca:4, cami:5, anselmo:3, lia:3 }, daniCursos:{ atend:1, cozinha:1, confCaseira:1, confGourmet:1, confAlta:1 }, jocaCursos:{ atend:1, cozinha:1, espresso:1, cafesEsp:1 },
  camiCursos:{ agil:1, mesa:1, salao:1, gerente:1 }, anselmoCursos:{ festa:1, classica:1, autor:1 }, liaCursos:{ praca:1, autor:1 } };
const estrelas=extra=>{ g.save=L.normSave(Object.assign({ histV:1, cap:14, dia:80, maxDay:80, v10:1, manual:ids.map(q=>'e-'+q) }, MAX, extra||{})); g.salvo=null;
  Object.assign(g.save.equipe, (extra||{}).equipe || MAX.equipe);
  L.abrirManual('e-tonhao','menu'); const box=H.els['manual-grid']||H.doc.getElementById('manual-grid');
  const r={}; todos(box).filter(n=>n.getAttribute&&/^e-/.test(n.getAttribute('data-id')||'')).forEach(c=>{ r[c.getAttribute('data-id').slice(2)]=todos(c).some(n=>n.className==='estrela'); }); return r; };
let r=estrelas();
ids.filter(q=>q!=='bia').forEach(q=>ok(r[q]===true,'CA1 '+q+' no máximo tem a estrela'));
const BIA=['amortece','bandejaG','sudoku','pochete','luvas','gala'], up=ids2=>Object.fromEntries(ids2.map(i=>[i,true]));
ok(r.bia===false,'CA3 a Bia sem os itens não tem');
ok(estrelas({ up:up(BIA) }).bia===true,'CA3 a Bia com os seis itens tem');
BIA.forEach(x=>ok(estrelas({ up:up(BIA.filter(i=>i!==x)) }).bia===false,'CA3 a Bia sem '+x+' não tem'));
ids.filter(q=>q!=='bia').forEach(q=>{ const e=Object.assign({},MAX.equipe); e[q]--; ok(estrelas({ equipe:e })[q]===false,'CA2 '+q+' um nível abaixo, sem estrela'); });
ok(estrelas({ daniCursos:{ confCaseira:1, confGourmet:1, confAlta:1 } }).dani===true,'CA2 (v12.15.4) dani sem os cursos básicos tem a estrela');
ok(estrelas({ daniCursos:{ atend:1, cozinha:1, confCaseira:1, confGourmet:1 } }).dani===false,'CA2 dani sem um curso com item');
ok(estrelas({ jocaCursos:{ espresso:1, cafesEsp:1 } }).joca===true,'CA2 (v12.15.4) joca sem os cursos básicos tem a estrela');
ok(estrelas({ jocaCursos:{ atend:1, cozinha:1, espresso:1 } }).joca===false,'CA2 joca sem um curso com item');
console.log('smoke146: '+total+' checagens, fails = '+fails);
process.exit(fails?1:0);
