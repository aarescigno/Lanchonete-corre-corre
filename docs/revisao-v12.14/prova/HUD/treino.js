// titulos da Missao zero x botao "Pular tutorial"; e balao de avaliacao x relogio/cardapio
const {createRequire}=require('module'); const rq=createRequire('/home/user/Lanchonete-corre-corre/tests/x.js'); const {chromium}=rq('playwright');
const fs=require('fs'); const D='/tmp/claude-0/s/621181760904/scratchpad/prova/HUD/';
const tits=[...fs.readFileSync('/home/user/Lanchonete-corre-corre/src/17-treino.js','utf8').matchAll(/tit:\s*'((?:\\'|[^'])*)'/g)].map(m=>m[1]);
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1220,height:600}}); await pg.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}"); await pg.goto('file://'+D+'jogo_h.html'); await pg.waitForTimeout(400); await pg.evaluate(()=>document.fonts.ready);
 const r=await pg.evaluate(T=>{ const c=window.__ev('ctx'),FD=window.__ev('FD'); c.font='22px '+FD; return T.map(t=>[t,c.measureText(t).width]); },tits);
 console.log(r.length,'titulos; cabem 316 px antes do botao; maiores:'); r.sort((a,b)=>b[1]-a[1]).slice(0,5).forEach(x=>console.log(' ',x[1].toFixed(0),x[0]));
 await b.close(); })();
