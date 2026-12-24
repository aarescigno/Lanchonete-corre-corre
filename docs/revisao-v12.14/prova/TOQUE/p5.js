// dois dedos: o 1º arrasta um grupo; o 2º toca noutro lugar (as duas mãos no celular)
const {jogo}=require('./base.js');
const H=jogo('garagem'); const {g,L,els}=H, c=els.c;
const ev=(x,y,id)=>({clientX:x*960/1220,clientY:y,pointerId:id,pointerType:'touch',preventDefault(){}});
g.startDay(g.shopNext); g.begin(); g.schedule=g.schedule.slice(0,0); g.save.equipe.dani=0; g.dani.reset();
g.schedule=[{t:9999,type:'estudante'}];
g.spawn({type:'estudante',color:1,vip:false}); for(let i=0;i<100;i++) g.update(0.05);
const a=g.queue[0], livres=g.tables.filter(t=>t.free&&t.seats>=a.size), alvo=livres[0], outra=livres[1];
const at=()=>'arrastando='+!!g.drag+' estado='+a.state+' mesa='+(a.table?a.table.id:'-')+' ações da Bia='+g.bia.acts.length;
c.fire('pointerdown',ev(a.x+g.cam,a.y-20,1)); c.fire('pointermove',ev(a.x+g.cam+80,a.y-20,1)); console.log('dedo 1 pega e começa a arrastar:',at());
// dedo 2 toca na pia (sink)
const s=L.STATIONS.sink.rect, x=s.x+s.w/2+g.cam, y=s.y+s.h/2;
c.fire('pointerdown',ev(x,y,2)); console.log('dedo 2 desce na pia:',at());
c.fire('pointerup',ev(x,y,2)); console.log('dedo 2 sobe da pia:',at());
c.fire('pointermove',ev(alvo.cx+g.cam,alvo.cy,1)); c.fire('pointerup',ev(alvo.cx+g.cam,alvo.cy,1)); console.log('dedo 1 solta na mesa',alvo.id,':',at());
// caso 2: o dedo 2 toca numa mesa
c.fire('pointerdown',ev(a.x+g.cam,a.y-20,1)); c.fire('pointermove',ev(a.x+g.cam+80,a.y-20,1));
c.fire('pointerdown',ev(outra.cx+g.cam,outra.cy,2)); c.fire('pointerup',ev(outra.cx+g.cam,outra.cy,2)); console.log('de novo, o dedo 2 toca na mesa',outra.id,'enquanto o 1 ainda arrasta:',at());
