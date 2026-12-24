const {jogo,GRUPO,abre,todos,txt,DIA}=require('./base.js');
const fs=require('fs'); 
// diárias: staffNext
{ const H=jogo('garagem'),{L}=H; if(L.STAFF){ for(const k of Object.keys(L.STAFF)) (L.STAFF[k].levels||[]).forEach((x,i)=>{ console.log(k,i,x&&x.pay,x&&x.name); }); } else console.log('sem L.STAFF', Object.keys(L).filter(x=>/STAFF|CURSO|payroll|caixa/i.test(x)).join(' ')); }
// resumo do caixa
{ const cx=[{d:10,fat:500,ingr:100,contas:42,folha:50,lucro:308,meta:300,ok:true,sal:-60,saldo:900},{d:11,dev:120,devK:'cursos',saldo:1020},{d:11,dev:30,devK:'decor',saldo:1050}];
  const H=jogo('terraco',{caixa:cx,equipe:{tonhao:4,dani:4,joca:4,cami:4,anselmo:3,lia:3}}),{L,els}=H; abre(H,'caixa'); const t=todos(els['shop-grid'],e=>e.tagName==='TD'&&/cx-dev/.test(e.className||'')).map(txt); console.log('tabela:',t);
  const ta=todos(els['shop-grid'],e=>/caixa|btn/.test(e.className||'')).map(e=>e.tagName+':'+txt(e).slice(0,60)); console.log(ta);
  const b=todos(els['shop-grid'],e=>e.tagName==='BUTTON')[0]; let cop=''; global.navigator=undefined; console.log('caixaResumo exposto',typeof L.caixaResumo); if(L.caixaResumo) console.log(L.caixaResumo(H.g.save)); }
