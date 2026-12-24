const {jogo,GRUPO,abre,todos,txt,DIA,load,reset}=require('./base.js');
const bts=e=>todos(e,x=>x.tagName==='BUTTON');
// dev: percorre todas as abas e todos os botões, nos dois jeitos
{ let n=0,err=0; for(const real of [false,true]) for(const aba of ['pular','historia','hoje','dinheiro','equipe']) { const novo=()=>{ const H=load({historia:true}),{g,L,doc}=H; doc.createTextNode=t=>({textContent:String(t),children:[]}); g.setDev(true); g.devReal(real); g.setState('menu'); L.DEV.aba=aba; L.buildDev(); return H; };
   const box=H=>H.els['dev-body']; const H0=novo(); const cont=Object.keys(H0.els).filter(k=>/dev/.test(k)); const c=box(H0); if(!c){ console.log('els dev:',cont); break; }
   const k=bts(c).length; for(let i=0;i<k;i++){ const H=novo(), b=bts(box(H))[i]; if(!b||b.disabled) continue; n++; try{ b.fire('click'); H.g.update&&H.g.update(0.016); if(H.g.state==='shop') for(const s of Object.keys(GRUPO)) abre(H,s); }catch(e){ err++; console.log('ERRO dev',real,aba,txt(b),e.message.split('\n')[0],(e.stack.split('\n')[1]||'').trim()); } } }
  console.log('dev: botões',n,'erros',err); }
