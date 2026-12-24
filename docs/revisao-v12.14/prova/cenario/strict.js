// ctx falso rigoroso: guarda estado, confere save/restore, raio negativo, NaN e valores inválidos
const LOG=new Map(); let onde='', pilha=[];
function rep(tipo,det){ const f=pilha[pilha.length-1]||'?', k=tipo+' | '+pilha.slice(-3).join('>')+' | '+det; const e=LOG.get(k)||{n:0,ex:onde}; e.n++; LOG.set(k,e); }
const NUM={moveTo:2,lineTo:2,arc:5,arcTo:5,ellipse:7,rect:4,fillRect:4,strokeRect:4,clearRect:4,quadraticCurveTo:4,bezierCurveTo:6,translate:2,scale:2,rotate:1,transform:6};
const cor=v=>typeof v==='object'&&v?true:typeof v==='string'&&(/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v)||/^(transparent|white|black|red|none)$/i.test(v)||(/^rgba?\(/.test(v)&&!/NaN|undefined|e-/.test(v)));
function mk(nome){
  const ini=()=>({globalAlpha:1,fillStyle:'#000000',strokeStyle:'#000000',lineWidth:1,lineCap:'butt',lineJoin:'miter',font:'10px sans-serif',textAlign:'start',textBaseline:'alphabetic',shadowBlur:0,shadowColor:'transparent',shadowOffsetX:0,shadowOffsetY:0,filter:'none',globalCompositeOperation:'source-over',lineDashOffset:0,miterLimit:10,imageSmoothingEnabled:true,dash:[],m:[1,0,0,1,0,0]});
  let S=ini(); const st=[]; const C={canvas:{width:2400,height:1200},_nome:nome};
  const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
  const M={
    save(){ st.push(Object.assign({},S,{dash:S.dash.slice(),m:S.m.slice()})); }, restore(){ if(!st.length) rep('restore a mais',''); else S=st.pop(); },
    beginPath(){},closePath(){},fill(){},stroke(){},clip(){},
    fillText(t,x,y){ num('fillText',[x,y]); if(t==null||/undefined|NaN|\[object/.test(String(t))) rep('texto ruim',String(t)); },
    strokeText(t,x,y){ num('strokeText',[x,y]); },
    measureText(t){ return {width:String(t).length*8}; },
    createLinearGradient(...a){ num('createLinearGradient',a); return grad(); }, createRadialGradient(...a){ num('createRadialGradient',a); if(a[2]<0||a[5]<0) rep('raio negativo','radialGradient'); return grad(); },
    createPattern(){ return {}; }, setLineDash(a){ if(!Array.isArray(a)||a.some(v=>!isFinite(v)||v<0)) rep('lineDash ruim',String(a)); S.dash=a.slice(); }, getLineDash(){ return S.dash; },
    drawImage(i,...a){ if(!i) rep('drawImage sem imagem',''); num('drawImage',a); }, getTransform(){ return {a:S.m[0],b:S.m[1],c:S.m[2],d:S.m[3],e:S.m[4],f:S.m[5]}; },
    setTransform(...a){ if(a.length===1&&typeof a[0]==='object'){ const o=a[0]; S.m=[o.a,o.b,o.c,o.d,o.e,o.f]; } else { num('setTransform',a); S.m=a.slice(0,6); } }, resetTransform(){ S.m=[1,0,0,1,0,0]; },
    translate(x,y){ num('translate',[x,y]); S.m=mul(S.m,[1,0,0,1,x,y]); }, scale(x,y){ num('scale',[x,y]); S.m=mul(S.m,[x,0,0,y,0,0]); }, rotate(r){ num('rotate',[r]); const c=Math.cos(r),s=Math.sin(r); S.m=mul(S.m,[c,s,-s,c,0,0]); },
    transform(...a){ num('transform',a); S.m=mul(S.m,a); }, getImageData(){ return {data:[]}; }, putImageData(){}, roundRect(...a){ num('roundRect',a.slice(0,4)); }
  };
  function grad(){ return { addColorStop(p,c){ if(!(p>=0&&p<=1)) rep('addColorStop fora de 0..1',String(p)); if(!cor(c)) rep('cor inválida (gradiente)',String(c)); } }; }
  function num(fn,a){ if(NUM[fn]&&a.length<NUM[fn]&&!(fn==='scale')) rep('argumentos a menos',fn+' '+a.length); a.forEach(v=>{ if(typeof v==='boolean'&&(fn==='arc'||fn==='ellipse')) return; if(typeof v!=='number'||!isFinite(v)) rep('NaN/undefined',fn+'('+a.map(x=>typeof x==='number'?(isFinite(x)?'n':x):typeof x).join(',')+')'); }); }
  for(const k of Object.keys(NUM)) if(!M[k]) M[k]=(...a)=>{ num(k,a); if(k==='arc'&&a[2]<0) rep('raio negativo','arc '+a[2].toFixed(2)); if(k==='arcTo'&&a[4]<0) rep('raio negativo','arcTo '+a[4].toFixed(2)); if(k==='ellipse'&&(a[2]<0||a[3]<0)) rep('raio negativo','ellipse '+a[2].toFixed(2)+','+a[3].toFixed(2)); };
  const P=new Proxy(C,{ get(o,k){ if(k==='__S') return S; if(k==='__d') return st.length; if(k==='__zera') return ()=>{ S=ini(); st.length=0; }; if(k in S&&k!=='m'&&k!=='dash') return S[k]; if(M[k]) return M[k]; if(k in o) return o[k]; if(typeof k==='string') rep('método ou propriedade desconhecida',k); return undefined; },
    set(o,k,v){ if(k in S){ if((k==='fillStyle'||k==='strokeStyle'||k==='shadowColor')&&!cor(v)) rep('cor inválida',k+'='+String(v)); if(k==='globalAlpha'&&!(v>=0&&v<=1)) rep('globalAlpha fora de 0..1',String(v)); if((k==='lineWidth')&&!(v>0)) rep('lineWidth ruim',String(v)); if(k==='font'&&/undefined|NaN/.test(v)) rep('font ruim',v); S[k]=v; } else { rep('propriedade desconhecida',String(k)); } return true; } });
  return P;
}
const VAZA=['globalAlpha','shadowBlur','filter','globalCompositeOperation','lineCap','lineJoin','lineDashOffset'];
const T=new Map(), V=new Map();
function wrap(n,f){ const w=function(c,...a){ if(n==='render') c=a[0]; const ok=c&&c._nome!==undefined; const d0=ok?c.__d:0, s0=ok?c.__S:null, sv=ok?Object.assign({},s0,{m:s0.m.slice(),dash:s0.dash.slice()}):null; pilha.push(n); T.set(n,(T.get(n)||0)+1);
    try{ return f.apply(this,arguments); } catch(e){ if(!e.__v){ e.__v=1; rep('EXCEÇÃO',String(e&&e.stack||e).split('\n').slice(0,3).join(' <- ')); } throw e; }
    finally{ if(ok){ if(c.__d!==d0) rep('save/restore desbalanceado',(c.__d-d0)+''); else { const s=c.__S; VAZA.forEach(k=>{ if(s[k]!==sv[k]) rep('vaza '+k,sv[k]+' -> '+s[k]); }); if(s.dash.join()!==sv.dash.join()) rep('vaza lineDash',sv.dash+' -> '+s.dash); if(s.m.some((v,i)=>Math.abs(v-sv.m[i])>1e-6)) rep('vaza transform',''); } } pilha.pop(); } };
  return w; }
module.exports={mk,wrap,LOG,T,setOnde:s=>{onde=s;pilha.length=0;}};
