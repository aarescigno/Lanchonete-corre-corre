// em que pontos da tela o toque num personagem (eggAt) vence um alvo do jogo, e quais alvos estão um em cima do outro
const {jogo}=require('./base.js');
for(const p of ['garagem','industrial','avenida','terraco']){
  const H=jogo(p,{daniCursos:{confCaseira:1,confGourmet:1},jocaCursos:{espresso:1},anselmoCursos:{},liaCursos:{},rosa:1,up:{tenis:true,maquina:true},convEnt:1}); const {g,L}=H;
  g.startDay(g.shopNext); g.begin();
  const on=Object.keys(L.STATIONS).filter(k=>g.estacaoOn(k)); console.log('==',p,'estações:',on.join(' '));
  const cont={}, box={};
  for(let x=-260;x<960;x+=2) for(let y=0;y<540;y+=2){ const h=g.pickAt(x,y,0), e=g.eggAt(x,y);
    const r=on.filter(k=>{const r=L.STATIONS[k].rect; return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}); if(r.length>1){ const k='sobrepostas '+r.join('+'); cont[k]=(cont[k]||0)+1; }
    const t=g.tables.filter(t=>{const r=L.tableRect?L.tableRect(t):{x:t.cx-t.hx-10,y:t.cy-62,w:t.hx*2+20,h:132}; return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}); if(t.length>1) cont['duas mesas']=(cont['duas mesas']||0)+1; if(t.length&&r.length){ const k='mesa+'+r.join('+'); cont[k]=(cont[k]||0)+1; }
    if(e&&h&&(e==='campainha'||e==='tonhao'||e==='lia')){ const k='egg '+e+' vence '+(h.st||h.k); cont[k]=(cont[k]||0)+1; const b=box[k]||(box[k]=[1e9,1e9,-1e9,-1e9]); b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y); }
  }
  Object.keys(cont).forEach(k=>console.log('  ',k,cont[k]*4,'px²',box[k]||''));
}
