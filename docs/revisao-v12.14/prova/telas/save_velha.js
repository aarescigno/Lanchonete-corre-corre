const H14=require('/home/user/Lanchonete-corre-corre/tests/harness.js');
const a=H14({historia:true,saveAntigo:true});
// save rico da v12.14, montado pelo proprio jogo: Terraco, capitulo final, tudo no maximo do ponto
const real=a.g.montaCap(12,{marca:{},conversa:false,maximo:true});
delete real._desafio; delete real._treino;
real.desafios={}; a.L.DESAFIOS.forEach(d=>real.desafios[d.id]=3);
real.dia=70; real.bank=4321; real.cap=15; real.conversa=null;
const s14=a.L.normSave(real);
const store={lcc2_save:JSON.stringify(s14),lcc2_abertura:'1'};
const v7=require('./t127/harness.js')({historia:true,saveAntigo:true,store:Object.assign({},store)});
console.log('versao velha', v7.L.VERSAO, 'leu dia', v7.g.save.dia, 'caixa', v7.g.save.bank);
v7.g.startDay(v7.g.proxDia); v7.g.begin();   // so abrir um dia na versao velha ja grava
const dep=JSON.parse(v7.store.lcc2_save);
const perd=[]; (function cmp(x,y,p){ if (x&&typeof x==='object'&&!Array.isArray(x)){ Object.keys(x).forEach(k=>cmp(x[k],y&&typeof y==='object'?y[k]:undefined,p?p+'.'+k:k)); } else if (JSON.stringify(x)!==JSON.stringify(y)) perd.push(p+': '+JSON.stringify(x).slice(0,60)+' -> '+(JSON.stringify(y)||'(sumiu)').slice(0,60)); })(s14,dep,'');
console.log('campos mudados', perd.length); console.log(perd.slice(0,60).join('\n'));
const volta=H14({historia:true,saveAntigo:true,store:{lcc2_save:v7.store.lcc2_save,lcc2_abertura:'1'}});
const f=volta.g.save; const p2=[]; (function cmp(x,y,p){ if (x&&typeof x==='object'&&!Array.isArray(x)){ Object.keys(x).forEach(k=>cmp(x[k],y&&typeof y==='object'?y[k]:undefined,p?p+'.'+k:k)); } else if (JSON.stringify(x)!==JSON.stringify(y)) p2.push(p+': '+JSON.stringify(x).slice(0,60)+' -> '+(JSON.stringify(y)||'(sumiu)').slice(0,60)); })(s14,f,'');
console.log('\nde volta na v12.14:', p2.length); console.log(p2.slice(0,60).join('\n'));
