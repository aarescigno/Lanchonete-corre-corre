// v12.15.3, etapa 28: o banquinho do trio à vista. Spec: docs/spec-v12.15.3.md. CA1 e CA3.
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const src=require('fs').readFileSync(__dirname+'/../src/21-cenario.js','utf8');
const banco=+/const TRIO_BANCO = (\d+);/.exec(src)[1], quadril=+/if \(quadril\)\{ rr\(ctx,x - (\d+),/.exec(src)[1];
const a=src.indexOf('function drawTrio('), trio=src.slice(a,src.indexOf('\n}',a));
ok(banco>=quadril+5,'CA1 o assento passa do quadril dos dois lados: '+banco+' x '+quadril);
ok(/ell\(ctx,x,y - 17,TRIO_BANCO,/.test(trio),'CA1 o trio usa esse assento');
const todos=n=>[n].concat(...(n.children||[]).map(todos));
const H=load({historia:true}), {g,L}=H; H.doc.createTextNode=t=>({textContent:String(t),children:[]});
const menu=tonhao=>{ g.save=L.normSave({ histV:1, cap:14, dia:80, maxDay:80, v10:1 }); Object.assign(g.save.equipe,{ tonhao }); g.salvo=null; g.goShop(80); g.conversa=null; L.setShopGrupo('equipe');
  const r={}; todos(H.els['shop-grid']||H.doc.getElementById('shop-grid')).filter(n=>n.getAttribute&&n.getAttribute('data-sec')).forEach(b=>{ r[b.getAttribute('data-sec')]=todos(b).some(n=>n.className==='estrela'); }); return r; };
let r=menu(8); ok(r.tonhao===true&&r.dani===false,'CA3 Tonhão no máximo tem a estrela no menu; a Dani não '+JSON.stringify(r));
r=menu(7); ok(r.tonhao===false,'CA3 Tonhão um nível abaixo não tem');
console.log('smoke147: '+total+' checagens, fails = '+fails);
process.exit(fails?1:0);
