const {jogo,GRUPO,abre,todos,txt,DIA,load,reset}=require('./base.js');
const bts=e=>todos(e,x=>x.tagName==='BUTTON');
{ const H=jogo('avenida',{}),{g,L,els}=H; const b=bts(abre(H,'cardapio')).find(x=>/Comprar/.test(txt(x))); b.fire('click'); if(b.getAttribute('data-ok')) b.fire('click'); console.log('msg:',g.cursoMsg);
  for(const s of ['tonhao','dani','joca','cami','anselmo','lia','cardapio']) console.log('  ',s,todos(abre(H,s),e=>/cursomsg/.test(e.className||'')).map(txt));
  const b2=bts(abre(H,'cardapio')).filter(x=>/Comprar/.test(txt(x))&&!x.disabled); console.log('  2º curso no mesmo dia ainda aceso na Avenida:',b2.length); if(b2[0]){ b2[0].fire('click'); console.log('  comprou 2º:',g.cursoMsg,'| restantes acesos',bts(abre(H,'cardapio')).filter(x=>/Comprar/.test(txt(x))&&!x.disabled).length, els['shop-limit'].textContent); } }
// aria da manutenção com selo novo
{ const H=jogo('garagem',{manut:{fogao:0.05,geladeira:0.5,cafeteira:0.5}},{historia:true}),{g,L,els}=H; Object.defineProperty(g,'liberaNovo',{configurable:true,get:()=>['manut']}); L.setShopGrupo('lanchonete'); console.log('manut:',bts(els['shop-grid']).filter(b=>/Manuten/.test(txt(b))).map(b=>[b.className,b.getAttribute('aria-label')])); }
// dev: percorre todas as abas e todos os botões, nos dois jeitos
{ let n=0,err=0; for(const real of [false,true]) for(const aba of ['pular','historia','hoje','dinheiro','equipe']) { const novo=()=>{ const H=load({historia:true}),{g,L,doc}=H; doc.createTextNode=t=>({textContent:String(t),children:[]}); g.setDev(true); g.devReal(real); g.setState('menu'); L.DEV.aba=aba; L.buildDev(); return H; };
   const box=H=>H.els['dev-body']; const H0=novo(); const cont=Object.keys(H0.els).filter(k=>/dev/.test(k)); const c=box(H0); if(!c){ console.log('els dev:',cont); break; }
   const k=bts(c).length; for(let i=0;i<k;i++){ const H=novo(), b=bts(box(H))[i]; if(!b||b.disabled) continue; n++; try{ b.fire('click'); H.g.update&&H.g.update(0.016); if(H.g.state==='shop') for(const s of Object.keys(GRUPO)) abre(H,s); }catch(e){ err++; console.log('ERRO dev',real,aba,txt(b),e.message.split('\n')[0],(e.stack.split('\n')[1]||'').trim()); } } }
  console.log('dev: botões',n,'erros',err); }
