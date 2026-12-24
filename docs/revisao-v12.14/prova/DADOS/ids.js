const fs=require('fs'); const {g,L,win}=require('./h.js')({}); const E=win.__x.ev;
const T=s=>{try{return E(s)}catch(e){return undefined}};
const diff=(n,a,b)=>{ const fa=a.filter(x=>!b.includes(x)), fb=b.filter(x=>!a.includes(x)); console.log(n, fa.length||fb.length?('SO EM A: '+fa+' | SO EM B: '+fb):'ok'); };
const M=L.MANUAL||E('MANUAL'), mid=M.map(m=>m.id);
console.log('MANUAL',M.length,'repetidos:',mid.filter((x,i)=>mid.indexOf(x)!==i).join()||'nenhum');
const dec=L.DECOR.map(d=>d.id);
diff('DECOR x AVAL_DECOR',dec.concat(['toalha']),Object.keys(E('AVAL_DECOR')));
console.log('DECOR_POS', typeof T('DECOR_POS'), T('DECOR_POS')&&JSON.stringify(Object.keys(E('DECOR_POS'))));
console.log('DECOR sem ficha:',dec.filter(d=>!mid.some(m=>m.endsWith('-'+d))).join());
const ups=[...new Set(L.UPGRADES.map(u=>u.id))]; console.log('UPGRADES sem ficha:',ups.filter(d=>!mid.includes('l-'+d)).join(), '| repetidos', L.UPGRADES.length-ups.length);
diff('DESAFIOS x d-',E('DESAFIOS').map(d=>d.id),mid.filter(x=>x.startsWith('d-')).map(x=>x.slice(2)));
const C=E('CARDAPIO'), cur=L.CURSOS.map(c=>c.id);
console.log('CARDAPIO curso desconhecido:',Object.keys(C).filter(k=>C[k].curso&&!cur.includes(C[k].curso)).join()||'nenhum','| tec:',Object.keys(C).filter(k=>C[k].tec&&!cur.includes(C[k].tec)).join()||'nenhuma');
// prato vendido num ponto em que o curso nao existe
L.PONTOS.forEach(p=>Object.keys(C).forEach(k=>{ const c=C[k]; if(c.preco[p.id]&&c.curso){ const cc=L.CURSOS.find(x=>x.id===c.curso); if(!cc) return; if(!cc.degraus[p.id]) console.log('prato',k,'em',p.id,'sem degrau de',c.curso); else if(c.nivel===2&&!cc.degraus[p.id].av) console.log('prato avancado',k,p.id,'sem av'); }}));
const cad=E('CADERNO'); const kk=[]; L.CURSOS.forEach(c=>Object.keys(c.degraus).forEach(p=>{ const d=c.degraus[p]; if(d.preco||d.av) kk.push(c.id+'.'+p); })); diff('CURSOS x CADERNO',kk,Object.keys(cad));
Object.keys(cad).forEach(k=>{const [c,p]=k.split('.'); const d=L.CURSOS.find(x=>x.id===c).degraus[p]; if(/\d/.test(JSON.stringify(cad[k]))) console.log('CADERNO digito',k,JSON.stringify(cad[k]).slice(0,220)); });
// tipos
const tipos=Object.keys(E('CUSTOMER_TYPES')); console.log('tipos',tipos.join());
L.PONTOS.forEach(p=>{Object.keys(p.tipos||{}).forEach(t=>{ if(!tipos.includes(t)) console.log('tipo?',p.id,t); if(!E('GOSTOS')[t]) console.log('sem gosto',t); ['DOCES','CAFES','DRINKS'].forEach(x=>{ if(E(x).pede[t]===undefined) console.log(x+'.pede sem',t,'('+p.id+')'); }); });});
// GOSTOS pratos/categorias
console.log('GOSTOS', JSON.stringify(E('GOSTOS')).slice(0,700));
// expressoes e quem fala
const EXP=T('EXPRESSOES')||T('CONV_EXPR'); const nomes=E('HIST_NOMES'); const exps=new Set(), qs=new Set(); 
const src=fs.readFileSync('/home/user/Lanchonete-corre-corre/src/10-constantes.js','utf8'); for(const m of src.matchAll(/\{ ?q:'(\w+)'(?:, e:'(\w+)')?/g)){qs.add(m[1]); if(m[2])exps.add(m[2]);}
console.log('falam:',[...qs].join(),'| nomes:',Object.keys(nomes).join(),'| expressoes usadas:',[...exps].join(),'| EXPRESSOES',JSON.stringify(EXP));
console.log('EVENTOS',JSON.stringify(T('EVENTOS')).slice(0,1500));
// LIBERA x SHOP_SECOES
const LB=E('LIBERA'); console.log('LIBERA',LB.map(l=>l.id).join()); console.log('SECOES',Object.keys(E('SHOP_SECOES')).join());
// digitos no manual
console.log('com digito:',M.filter(m=>/\d/.test((m.nome||'')+(m.linha||'')+JSON.stringify(m.tracos||'').replace(/\[|\]|\d+(?=[,\]])/g,''))).map(m=>m.id+': '+m.nome+' / '+m.linha).join('\n   '));
fs.writeFileSync('manual.txt',M.map(m=>m.id+' ['+m.aba+'] '+m.nome+' — '+m.linha+(m.tracos?' '+JSON.stringify(m.tracos):'')).join('\n'));
