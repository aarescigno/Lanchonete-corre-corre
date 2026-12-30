// v12.15.4: o atalho da Cami para o Salão e o que falta no Luxo. Spec: docs/spec-v12.15.4.md. CA1 a CA3.
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const todos=n=>[n].concat(...(n.children||[]).map(todos));
const H=load({historia:true}), {g,L}=H; H.doc.createTextNode=t=>({textContent:String(t),children:[]});
const grid=()=>todos(H.els['shop-grid']||H.doc.getElementById('shop-grid'));
const abre=(sec,extra,cami)=>{ g.save=L.normSave(Object.assign({ histV:1, cap:14, dia:80, maxDay:80, v10:1, bank:9000, salao:{ ponto:'terraco' }, convCard:1, convDiv:1, libera:{ joca:2, confeitaria:2, cami:2, anselmo:2, lia:2 }, camiCursos:{ agil:1, mesa:1, salao:1, gerente:1 } },extra||{})); g.up=g.save.up; Object.assign(g.save.equipe,{ cami:cami==null?5:cami }); g.salvo=null; g.tablesKey=''; g.buildTables(); g.goShop(80); g.conversa=null; L.setShopTab(sec); };
const atalho=()=>grid().find(n=>/ir-salao/.test(n.className||''));
abre('cami'); const b=atalho(); ok(!!b&&b.textContent==='Escolher as mesas','CA1 o botão no cartão da Cami');
if (b){ (b.listeners&&b.listeners.click||[b.onclick]).forEach(f=>f&&f.call(b,{})); ok(!atalho(),'CA1 o botão leva para fora do cartão'); }
abre('cami',{},2); ok(!atalho(),'CA1 abaixo do nível 3, sem botão');
const falta=()=>{ const n=grid().find(n=>n.className==='luxo-falta'); return n?n.textContent:''; };
abre('luxo',{ divulga:'boca' }); ok(/^Falta: .*Fama \(Redes sociais e nota no Gúgou\)\.$/.test(falta()),'CA2 boca a boca e sem nota: '+falta());
abre('luxo',{ divulga:'redes' }); ok(/Fama \(nota no Gúgou\)/.test(falta()),'CA2 com redes: '+falta());
abre('luxo',{ salao:{ ponto:'avenida' } }); ok(falta()==='','CA3 fora do Terraço, sem aviso');
console.log('smoke148: '+total+' checagens, fails = '+fails);
process.exit(fails?1:0);
