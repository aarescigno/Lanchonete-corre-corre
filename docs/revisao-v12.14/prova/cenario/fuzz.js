process.env.GAMEJS=process.env.GAMEJS||'game_i.js';
const load=require('./harness_s.js'), SX=require('./strict.js'); const mkBot=require('/home/user/Lanchonete-corre-corre/tests/bot.js');
const PONTOS=['garagem','industrial','avenida','terraco'], DIA={garagem:10,industrial:35,avenida:50,terraco:65};
const CLIMAS=['','chuva','feriado'], EV=['','junina','jogo']; let quadros=0, combos=0;
const TODAS=['tenis','corrida','maquina','cafeteira','bandeja','sudoku','ventilador','triturador','luvas','bandejaG','amortece','pochete','gala','cardMesa','compactador','campainha','arcond','lavaLoucas','luzJantar','clima','balcaoDrinks','confCaseira','confGourmet','confAlta','espresso','cafesEsp','coqClassica','coqAutor','coqFesta','fogaoInd','tvs'];
function novo(p,rm,cheio,nivel){
  const H=load({rm,imprevistos:true}), {g,L}=H, n=PONTOS.indexOf(p)+1;
  L.DEV.on=true; L.DEV.real=false;
  const up={}; if(cheio) TODAS.forEach(k=>up[k]=true); if(cheio){ up.pratos=4; up.louca=true; up.assento=['banco','cadeira','sofa','poltrona'][n-1]; }
  const eq=cheio?{tonhao:8,dani:4,daniTasks:['pratos','lavar','lixo'],joca:4,cami:nivel||5,camiTasks:['pratos'],camiModo:'tudo',anselmo:3,lia:3,musica:rm?1:2,couvert:true,taxa:true,tv:true,som:true,tvs:1}:{};
  g.save=L.normSave({cap:14,dia:DIA[p],maxDay:DIA[p],bank:9e5,up,salao:{ponto:p},equipe:eq}); g.up=g.save.up; Object.assign(g.up,up);
  if(cheio){ const s=g.save; s.cursos=L.cursosAte(p); ['daniCursos','jocaCursos','camiCursos','anselmoCursos','liaCursos'].forEach(c=>{ if(s[c]) Object.keys(s[c]).forEach(k=>s[c][k]=1); }); s.rosa=1; s.barraca=DIA[p]; s.selo=99999; g.tablesKey=''; g.buildTables(); g.devLuxoTudo(); L.DECOR.forEach(d=>{ if(L.decorCombina(d,g.ponto)) s.decor[d.id]=1; }); }
  g.mode='carreira'; return H; }
function render(H,o){ SX.setOnde(o); const c=H.els.__c||(H.els.__c=SX.mk('teste')); c.__zera(); c.setTransform(2,0,0,2,0,0); try{ H.L.render(H.g,c); }catch(e){} quadros++; if(c.__d) SX.LOG.set('sobra de save no fim do render | '+c.__d,{n:1,ex:o}); }
function cena(p,clima,ev,cheio,noite,rm){
  combos++; const o=[p,clima||'sem clima',ev||'sem evento',cheio?'cheio':'vazio',noite?'noite':'dia',rm?'rm':'mov'].join('/'), H=novo(p,rm,cheio), {g,L}=H, n=DIA[p];
  if(noite){ g.save.histV=1; g.save.cap=14; g.save.guia=L.normGuia({n:2,prox:0,v:[{d:n-8,it:[2,2,2,1,1]},{d:n-4,it:[2,2,2,1,1]}],noite:n}); }
  L.DEV.forca={clima:clima||'sem',evento:ev||'nada',quebra:'fogao',fiscal:'vem'}; 
  g.startDay(n); render(H,o+' intro'); g.begin();
  g.clima=clima; g.evento=ev; if(noite) g.noite=true;
  if(ev==='jogo'&&!g.gol) g.gol=30;
  const bot=mkBot(g,L); let k=0, prox=0;
  while(g.state==='playing'&&k<7000){ bot(); g.update(0.05); k++;
    if(k%61===0){ render(H,o+' t'+k);
      if(k%(61*8)===0){ ['bia','dani','joca','cami','tonhao','lia','anselmo','rosa','luna','campainha','pianista','trio','musico','fiscal','braulio'].forEach(q=>{ g.eggs[q]={n:0,t:0,p:Math.random()}; }); g.festa=1.2; g.festaI=1; }
      if(k===61*10){ L.DEV.on=true; g.devChegada(); g.devQuebraAgora('geladeira'); g.devQuebraAgora('cafeteira'); }
      if(k===61*14){ g.devChegada(); g.trash=12; g.golT=2; g.devRelampago(); }
      if(k===61*20&&g.queue[0]){ g.sel=g.queue[0]; g.hover=g.tables[0]; g.hoverOk=true; }
      if(k===61*21){ g.hoverOk=false; if(g.queue[0]) g.drag={g:g.queue[0],x:300,y:300,moved:true}; }
      if(k===61*22){ g.sel=null; g.drag=null; g.hover=null; }
      if(k===61*25&&g.ponto.id!=='terraco') try{ g.spawn({type:'entregador',color:0,vip:false}); }catch(e){}
      if(k===61*40) g.setState('paused'); if(k===61*41) g.setState('playing');
    }
    if(k===61*40){ render(H,o+' pausado'); g.setState('playing'); }
  }
  render(H,o+' fim'); g.goShop(n+1); render(H,o+' loja'); g.setState('menu'); render(H,o+' menu');
}
const so=process.env.SO; 
for(const p of PONTOS) for(const c of CLIMAS) for(const e of EV) for(const ch of [true,false]) for(const nt of [false,true]) for(const rm of [false,true]){ if(so&&!p.startsWith(so)) continue; if(nt&&p!=='terraco'&&(c||e)&&!process.env.TUDO) {} cena(p,c,e,ch,nt,rm); }
console.log('combinações',combos,'quadros',quadros);
const L2=[...SX.LOG].sort((a,b)=>b[1].n-a[1].n); console.log('ocorrências distintas',L2.length); L2.slice(0,+process.env.N||80).forEach(([k,v])=>console.log(v.n+'x',k,'  ex:',v.ex));
require('fs').writeFileSync(__dirname+'/chamadas_'+(so||'todos')+'.json',JSON.stringify([...SX.T]));
