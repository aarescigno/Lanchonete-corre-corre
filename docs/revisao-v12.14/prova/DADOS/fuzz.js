const H=require('./h.js')({historia:true, saveAntigo:true}); const {g,L,win,els,store}=H; const X=win.__x;
const norm=L.normSave;
let seed=+process.argv[2]||1; const N=+process.argv[3]||3000;
function rnd(){ seed=(seed+0x6D2B79F5)|0; let t=seed; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)), pk=a=>a[ri(0,a.length-1)];
const LIXO=[null,undefined,NaN,'','abc','3','-5',-1,-1e9,1e9,1e15,0,1,2,3,0.5,true,false,[],{},[1],[null],{a:1},'pend','__proto__','constructor','toString',Infinity,-Infinity,[[]],'2.7',[3]];
const pontos=['garagem','industrial','avenida','terraco'];
function base(){
  const p=pk(pontos), d=ri(1,80);
  const s={dia:d,bank:ri(-500,20000),histV:1,cardV:1,capV:pk([1,2,3,4,5,6,6,6,undefined]),cap:ri(1,16),tonDeg:pk([1,1,undefined]),torneira:true,balcaoV:pk([1,undefined]),avalEsc:pk([2,2,1,undefined]),
   salao:{ponto:p,mesas:Array.from({length:ri(0,14)},()=>({x:ri(0,900),y:ri(0,600),seats:pk([2,4]),c:ri(0,3),t:pk([0,1]),cami:pk([0,1])})),estoque:Array.from({length:ri(0,4)},()=>({seats:pk([2,4]),c:ri(0,3)}))},
   up:{}, equipe:{tonhao:ri(0,8),dani:ri(0,4),joca:ri(0,4),cami:ri(0,5),anselmo:ri(0,3),lia:ri(0,3),couvert:pk([true,false]),taxa:true,musica:ri(0,2),tv:true,som:true,tvs:ri(0,2),daniTasks:['cafe','doce'],camiModo:pk(['mesas','tudo','tarefas'])},
   decor:{}, moveis:{madeira:1,acolch:ri(0,1),linho:ri(0,1),marmore:ri(0,1)}, cursos:pk([{pastel:{garagem:2,terraco:1},pf:{industrial:2}},{pastel:2,chapa:1,alta:2,pf:2}]),
   daniCursos:{confCaseira:ri(0,1),confGourmet:ri(0,1),confAlta:ri(0,1)}, jocaCursos:{espresso:ri(0,1),cafesEsp:ri(0,1)}, camiCursos:{agil:1,mesa:ri(0,1)}, anselmoCursos:{festa:ri(0,1),classica:ri(0,1),autor:ri(0,1)}, liaCursos:{praca:ri(0,1),autor:ri(0,1)},
   aval:Array.from({length:ri(0,35)},()=>[3,4.5,null,2,5]), avalCom:Array.from({length:ri(0,35)},()=>({d:ri(1,50),n:ri(10,50),t:'oi',k:pk(['estudante','xx','casal'])})),
   caixa:Array.from({length:ri(0,16)},(_, i)=>({d:i+1,fat:200,lucro:50,saldo:100,st:2,av:33})), caixaPend:{mel:10,sal:-20}, emp:pk([null,{resto:500,amort:100,j:.03,atr:pk([true,undefined])},{resto:400,n:4},{resto:1000,amort:100,j:.01,ini:2,ref:true}]),
   manut:{fogao:rnd(),geladeira:rnd(),cafeteira:rnd(),sorteio:pk([null,{d:d,clima:'chuva',ev:'junina',quebra:[{id:'fogao',f:.3}],fiscal:{f:.4}}])},
   guia:pk([null,{n:1,prox:d+2,v:[{d:d,it:[2,1,0,2,2]}],est:1,visto:1}]), manual:pk([undefined,['p-garagem','l-decor','c-vip','zz','cad:pastel.garagem']]), manualNovo:['c-vip'], arco:{desanimo:1}, libera:pk([undefined,{bia:2,decor:1}]), evento:pk([undefined,{sem:2,d:15,ev:'jogo'}]), barraca:pk([undefined,d]), conversa:pk(['antes','depois',null,undefined]), desafios:{soBia:2,vips:9}, stars:pk([undefined,{1:3,2:1}]), maxDay:pk([undefined,5]), pontoDia:pk([undefined,ri(1,90)]), liaPrato:ri(0,3), rosa:ri(0,1), selo:ri(0,90), cardVisto:['a','b'], divulga:pk(['boca','panfleto','redes','x']) };
  L.UPGRADES.forEach(u=>{ if(rnd()<.4) s.up[u.id]=true; }); if(rnd()<.3) s.up.assento=pk(['cadeira','banco','sofa','poltrona','zz']); if(rnd()<.3) s.up.pratos=ri(0,9); if(rnd()<.3){s.up.tvs=true;} if(rnd()<.3) s.up.fogaoInd=1; if(rnd()<.1) s.up.jukebox=1; if(rnd()<.1) s.up.chapa=1;
  L.DECOR.forEach(u=>{ if(rnd()<.4) s.decor[u.id]=pk([0,1]); });
  return s;
}
function mutate(o,depth){ const ks=Object.keys(o); if(!ks.length) return; const k=pk(ks); if(o[k]&&typeof o[k]==='object'&&rnd()<.6&&depth<4) return mutate(o[k],depth+1); if(rnd()<.15) delete o[k]; else o[k]=pk(LIXO); }
function badnum(o,path,out){ if(typeof o==='number'){ if(!isFinite(o)) out.push(path+'='+o); } else if(o&&typeof o==='object') Object.keys(o).forEach(k=>badnum(o[k],path+'.'+k,out)); else if(o===undefined) out.push(path+'=undef'); }
function dif(a,b,p,out){ if(JSON.stringify(a)===JSON.stringify(b)) return; if(a&&b&&typeof a==='object'&&typeof b==='object'){ new Set([...Object.keys(a),...Object.keys(b)]).forEach(k=>dif(a[k],b[k],p+'.'+k,out)); } else out.push(p+': '+JSON.stringify(a)+' -> '+JSON.stringify(b)); }
const erros={}, ex={}; const add=(k,s)=>{ erros[k]=(erros[k]||0)+1; if(!ex[k]) ex[k]=s; };
const NM=+process.argv[4]; const semMut=NM===0;
for(let i=0;i<N;i++){
  const s=base(); const m=semMut?0:ri(1,3); for(let j=0;j<m;j++) mutate(s,0);
  const viaJson=rnd()<.8; let inp; try{ inp=viaJson?JSON.parse(JSON.stringify(s)):s; }catch(e){ continue; }
  const src=JSON.stringify(inp);
  let a; try{ a=norm(inp); }catch(e){ add('THROW '+e.message+' '+(e.stack.split('\n')[1]||'').trim(),src); continue; }
  const bn=[]; badnum(a,'',bn); bn.forEach(b=>add('RUIM '+b,src));
  const j1=JSON.parse(JSON.stringify(a)); const d0=[]; dif(a,j1,'',d0); d0.forEach(d=>add('JSON '+d.replace(/\d+/g,'#'),src));
  let b; try{ b=norm(JSON.parse(JSON.stringify(a))); }catch(e){ add('THROW2 '+e.message,src); continue; }
  const d=[]; dif(j1,JSON.parse(JSON.stringify(b)),'',d); d.forEach(x=>add('IDEM '+x.replace(/\d+/g,'#'),src));
}
const ks=Object.keys(erros).sort((a,b)=>erros[b]-erros[a]); console.log('casos',N,'tipos de falha',ks.length); ks.slice(0,40).forEach(k=>console.log(erros[k],k.slice(0,260)));
if(process.env.EX){ const k=ks.find(x=>x.includes(process.env.EX)); console.log(k,'\n',ex[k]); }
