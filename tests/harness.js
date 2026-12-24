const fs=require('fs'), vm=require('vm');
function mkCtx(){
  const t={};
  return new Proxy(t,{get:(o,k)=>{
    if(k in o) return o[k];
    if(k==='measureText') return ()=>({width:10});
    if(/^create(Linear|Radial)Gradient$/.test(k)) return ()=>({addColorStop(){}});
    return ()=>{};
  }, set:(o,k,v)=>{o[k]=v;return true;}});
}
// opts: {claude: stub|undefined, online:bool (v8.3.3: liga o ranking compartilhado, que o jogo deixa desligado), store: initial localStorage object, noStorage:bool, rm:boolean, imprevistos:bool, notaBaixa:bool (v11.11.1: liga a conversa da 1ª nota baixa), retrato:bool e toque:bool (v12.14.6: o aparelho em pé e de toque; H.midia muda no meio do teste), screen:obj (v12.14.6: window.screen), saveAntigo:bool (v8.6.9: não marca o save injetado como do cardápio novo), app:bool (v11.16.1: window.LCC_APP=1), fetch:fn (v11.16.1: vira window.fetch)}
module.exports=function load(opts){
  opts=opts||{};
  const code=fs.readFileSync(__dirname+'/'+(process.env.GAMEJS||'game.js'),'utf8');
  const ctx=mkCtx();
  const els={};
  function mkEl(id){
    const e={id, listeners:{}, style:{setProperty(){}}, children:[], textContent:'', disabled:false, className:'', width:960, height:600, value:'', tagName:'DIV', maxLength:0,
      classList:{_s:new Set(), add(c){this._s.add(c)}, remove(c){this._s.delete(c)}, contains(c){return this._s.has(c)}},
      appendChild(c){this.children.push(c);c.parentNode=this;return c},
      insertBefore(c,ref){ if(c.parentNode) c.parentNode.children=c.parentNode.children.filter(x=>x!==c); this.children=this.children.filter(x=>x!==c); const i=ref?this.children.indexOf(ref):-1; if(i<0) this.children.push(c); else this.children.splice(i,0,c); c.parentNode=this; return c },
      removeChild(c){this.children=this.children.filter(x=>x!==c)},
      get firstChild(){return this.children[0]||null},
      addEventListener(n,f){(this.listeners[n]=this.listeners[n]||[]).push(f)},
      fire(n,ev){(this.listeners[n]||[]).forEach(f=>f(ev||{preventDefault(){}}))},
      click(){ this.fire('click') },
      setAttribute(k,v){(this.attrs=this.attrs||{})[k]=v}, getAttribute(k){return (this.attrs||{})[k]},
      querySelectorAll(){ return this.children.filter(c=>c.tagName==='BUTTON'); },
      getBoundingClientRect(){return{left:0,top:0,width:960,height:600}}, getContext(){return ctx}};
    return e;
  }
  const dl={}, wl={}, ouve=(o)=>(n,f)=>{(o[n]=o[n]||[]).push(f)};
  const doc={_l:dl, createTextNode:t=>{const e=mkEl('#text'); e.textContent=String(t); return e;}, getElementById:id=>els[id]||(els[id]=mkEl(id)), createElement:t=>{const e=mkEl(t); e.tagName=String(t).toUpperCase(); return e;}, addEventListener:ouve(dl), hidden:false};
  // v12.14.6: o matchMedia responde por consulta (antes respondia `rm` a tudo)
  const midia={ rm:!!opts.rm, retrato:!!opts.retrato, toque:!!opts.toque };
  const casa=q=>{ const s=String(q); if(s.includes('prefers-reduced-motion')) return midia.rm; if(!s.includes('orientation:portrait')) return false; return midia.retrato && (!s.includes('pointer:coarse') || midia.toque); };
  const win={_l:wl,innerWidth:960,innerHeight:600,devicePixelRatio:1,addEventListener:ouve(wl),requestAnimationFrame(f){ if(f&&f.name==='frame') win.__frame=f; },matchMedia:q=>({get matches(){ return casa(q); }})};
  if(opts.screen) win.screen=opts.screen;
  const store=Object.assign(opts.abertura?{}:{lcc2_abertura:'1'}, opts.store||{});
  // v8.6.9: um save injetado sem cardV valeria como antigo e recomeçaria do dia 1; os testes que não são do save antigo ganham o cardV (opts.saveAntigo: deixa como veio)
  if(!opts.saveAntigo&&store.lcc2_save){ try{ const o=JSON.parse(store.lcc2_save); if(o&&typeof o==='object'&&o.cardV==null){ o.cardV=1; store.lcc2_save=JSON.stringify(o); } }catch(e){} }   // v8.5: abertura já vista, a não ser que o teste peça (opts.abertura)
  // v8.7: os saves injetados valem como da História pronta (cap 4, sem conversa, sem a reforma), a não ser que o teste peça (opts.historia) ou seja de save antigo
  if(!opts.saveAntigo&&!opts.historia&&store.lcc2_save){ try{ const o=JSON.parse(store.lcc2_save); if(o&&typeof o==='object'&&o.histV==null){ o.histV=1; o.cap=4; o.conversa=null; store.lcc2_save=JSON.stringify(o); } }catch(e){} }
  // v12.10: os saves dos testes valem como já convertidos para os degraus por ponto (tonDeg 1: o nível do Tonhão e os cursos como vêm, sem a conversão do save antigo); opts.saveAntigo deixa como veio (smoke117, a conversão)
  if(!opts.saveAntigo&&store.lcc2_save){ try{ const o=JSON.parse(store.lcc2_save); if(o&&typeof o==='object'&&o.tonDeg==null){ o.tonDeg=1; store.lcc2_save=JSON.stringify(o); } }catch(e){} }
  const ls = opts.noStorage ? undefined : { getItem:k=>Object.prototype.hasOwnProperty.call(store,k)?store[k]:null, setItem:(k,v)=>{store[k]=String(v)}, removeItem:k=>{delete store[k]} };
  if (opts.throwStorage) { /* acessos lançam */ }
  const sandbox={window:win,document:doc,console,Math,Date,JSON,Object,Array,Set,Number,String,Infinity,isFinite,parseInt,parseFloat,setTimeout,clearTimeout,Promise,RegExp,Error,TypeError};
  if (ls) sandbox.localStorage=ls;
  if (opts.location) sandbox.location=opts.location;   // v12.14.1: atualização
  if (opts.history) sandbox.history=opts.history;     // v12.14.1: o voltar do aparelho
  if (opts.navigator) sandbox.navigator=opts.navigator;   // v12.3.2: o aparelho do relatório do teste (userAgent, maxTouchPoints)
  if (opts.throwStorage) Object.defineProperty(sandbox,'localStorage',{get(){throw new Error('SecurityError');}});
  if (opts.claude!==undefined) win.claude=opts.claude;
  if (opts.app) win.LCC_APP=1;   // v11.16.1: o jogo dentro do app (o app/build.py põe window.LCC_APP=1 no head)
  if (opts.fetch) win.fetch=opts.fetch;   // v11.16.1: um fetch falso (o jogo chama window.fetch)
  win.window=win;
  if(!opts.historia) win.__semHist=true;   // v8.7: o save novo dos testes antigos não tem a História (sem a reforma, a conversa e a Dani de graça); opts.historia liga
  vm.createContext(sandbox);
  vm.runInContext(code,sandbox);
  // v8: sem quebras, chuva nem feriado, a não ser que o teste peça (opts.imprevistos)
  if (!opts.imprevistos && win.__lcc && win.__lcc.MANUT) win.__lcc.MANUT.on=false;
  if (!opts.notaBaixa && win.__lcc && win.__lcc.HIST_NOTA) win.__lcc.HIST_NOTA.on=false;   // v11.11.1: a conversa da 1ª nota baixa toca quase todo fim de dia 1; os testes das outras conversas a desligam (opts.notaBaixa liga, como no smoke87)
  if (opts.online && win.__lcc){ const R=win.__lcc.Rank; R.online=true; R.ready=null; R.done=false; }
  if(!opts.saveAntigo&&win.__lcc&&win.__lcc.normSave){ const raw=win.__lcc.normSave; win.__lcc.normSave=function(x,...r){ return raw(x&&typeof x==='object'&&x.tonDeg==null?Object.assign({},x,{tonDeg:1}):x,...r); }; }   // v12.10: o normSave dos testes também (ver acima)
  return { g:win.__game, L:win.__lcc, els, win, ctx, store, doc, midia };
};
