const P={garagem:{},industrial:{assento:'banco'},avenida:{assento:'sofa',equipe:{couvert:1}},terraco:{assento:'poltrona',equipe:{musica:1}}};
const out={};
for(const p in P){
  out[p+'_aval']=Object.assign({ponto:p,fx:1,js:"g.fx=[];const ts=g.tables.slice().sort((a,b)=>a.cy-b.cy||b.cx-a.cx).slice(0,2);ts.forEach((t,i)=>g.fx.push({k:'text',box:true,x:t.cx,y:t.cy-146,vy:-12,life:2.8,max:2.8,text:i?'4,8★ Atendimento nota dez!':'4,6★ A sobremesa da casa é uma delícia!',color:'#2F9E44',size:13}));for(let i=0;i<40;i++)g.__up0(1/60);"},P[p]);
  out[p+'_maos']=Object.assign({ponto:p,fx:1,js:"g.fx=[];g.bia.x=744;g.bia.y=300;g.bia.path=[];g.bia.fail('Mãos cheias!');for(let i=0;i<8;i++)g.__up0(1/60);"},P[p]);
}
out.conv={ponto:'garagem',js:"window.__cv=1;g.fx=[];const r=window.__ev('render');const f={q:'tonhao',nota:'enxugando o olho no avental',s:'Igualzinho ao dela.'};const c=window.__ev('ctx');const d=window.__ev('drawConversa');const o=d;setInterval(()=>{c.save();const s=c.canvas.width/1220;c.setTransform(s,0,0,s,0,0);d(c,g,{fala:f,falas:[f],entra:1,evita:null});c.restore();},16);"};
module.exports=out;
