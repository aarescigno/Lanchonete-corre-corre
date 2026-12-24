const H=require('./h.js'); let S=+(process.argv[2]||1), N=+(process.argv[3]||300), MUT=process.argv[4]!=='0';
function rnd(){ S|=0; S=S+0x6D2B79F5|0; let t=Math.imul(S^S>>>15,1|S); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }
const pick=a=>a[Math.floor(rnd()*a.length)];
const h=H({historia:true,saveAntigo:true,imprevistos:true,notaBaixa:true}); const {g,L,win,store}=h, E=win.__x.ev;
const erros={}; const reg=(k,e,s)=>{ const id=k+': '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ').replace(/\(?\S*game\.js/g,'').slice(0,260); if(k.startsWith('VOLTA')){ (erros[k]=erros[k]||{n:0,s:String(e)+' '+s}).n++; return; } (erros[id]=erros[id]||{n:0,s}).n++; };
const lixo=()=>pick(['x','12',-5,0,1e9,true,false,null,[],{},'NaN',[1,2],{a:1},3.7]);
const nan=(o,p,out,d)=>{ if(d>6||!o) return; if(typeof o==='number'){ if(!isFinite(o)) out.push(p); return; } if(typeof o==='object') for(const k of Object.keys(o)) nan(o[k],p+'.'+(Array.isArray(o)?'#':k),out,d+1); };
const DEVN=E('DEV_CAPS').length; const bases=[]; E('DEV').on=true; for(let n=1;n<=DEVN;n++){ g.devCapitulo(n); bases.push(JSON.stringify(g.save)); } E('DEV').on=false; E('DEV').forca={};
const secs=Object.keys(E('SHOP_SECOES')); const tag={};
for(let i=0;i<N;i++){
  const o=JSON.parse(pick(bases)); let desc=[];
  if(MUT) for(let k=0,q=1+Math.floor(rnd()*3);k<q;k++){ let t=o, ks=Object.keys(t), path=[]; let key=pick(ks); path.push(key); while(t[key]&&typeof t[key]==='object'&&Object.keys(t[key]).length&&rnd()<0.6){ t=t[key]; key=pick(Object.keys(t)); path.push(key);} if(rnd()<0.25){ delete t[key]; desc.push('del '+path.join('.')); } else { const v=lixo(); t[key]=v; desc.push(path.join('.')+'='+JSON.stringify(v)); } }
  const d=desc.join('; ');
  try{ store.lcc2_save=JSON.stringify(o); g.save=E('loadSave')(); g.up=g.save.up; g.ponto; }catch(e){ reg('load',e,d); continue; }
  try{ if(g.salaoSaved) g.salaoSaved(); E('game.state="menu"'); g.shopNext=g.save.dia; g.buildTables(); }catch(e){ reg('mesas',e,d); continue; }
  for(const s of secs){ try{ global.__sec=global.__sec||{}; L.setShopTab?L.setShopTab(s):E('(s=>{shopTab=s})')(s); E('buildShop')(); __sec[s]=Math.max(__sec[s]||0,h.els['shop-grid'].children.length); }catch(e){ reg('loja '+s,e,d); } }
  try{ E('buildManual')&&E('buildManual')(); }catch(e){ if(!/not defined/.test(e.message)) reg('manual',e,d); }
  try{ g.startDay(g.save.dia); g.begin(); for(let k=0;k<9000 && !g.result;k++) g.update(0.1); if(!g.result&&g.endDay) {} }catch(e){ reg('dia',e,d); }
  global.__fim=(global.__fim||0)+(g.result?1:0); { const a=JSON.parse(JSON.stringify(g.save)), b=JSON.parse(JSON.stringify(E('normSave')(JSON.parse(JSON.stringify(g.save))))); (function df(x,y,p){ if(x===y) return; if(x&&y&&typeof x==='object'&&typeof y==='object'){ new Set([...Object.keys(x),...Object.keys(y)]).forEach(k=>df(x[k],y[k],p+'.'+(Array.isArray(x)?'#':k))); return; } reg('VOLTA '+p+' '+(typeof x)+'->'+(typeof y), JSON.stringify(x)+' -> '+JSON.stringify(y), d); })(a,b,'save'); }
  const out=[]; nan(g.save,'save',out,0); ['bank','money','fat','contas','lucro'].forEach(k=>{ if(typeof g[k]==='number'&&!isFinite(g[k])) out.push('g.'+k); }); [...new Set(out)].forEach(p=>reg('nan',p,d));
}
Object.entries(erros).sort((a,b)=>b[1].n-a[1].n).slice(0,30).forEach(([k,v])=>console.log(v.n,k,'\n     ex:',v.s.slice(0,200)));
console.log('rodadas',N,'tipos de erro',Object.keys(erros).length,'secoes',secs.length);
console.log('dias terminados',__fim,JSON.stringify(__sec));
