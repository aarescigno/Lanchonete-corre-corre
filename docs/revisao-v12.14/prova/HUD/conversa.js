// mede todas as falas do jogo no balao (drawConversa) com a fonte de verdade
const {createRequire}=require('module'); const rq=createRequire('/home/user/Lanchonete-corre-corre/tests/x.js'); const {chromium}=rq('playwright');
const fs=require('fs'); const D='/tmp/claude-0/s/621181760904/scratchpad/prova/HUD/', S='/home/user/Lanchonete-corre-corre/src/';
const src=fs.readFileSync(S+'10-constantes.js','utf8'); const re=/\{ q:'(\w+)'(?:, e:'(\w+)')?(?:, nota:'((?:\\'|[^'])*)')?, s:'((?:\\'|[^'])*)'/g; const F=[]; let m;
src.split('\n').forEach((l,i)=>{ re.lastIndex=0; while((m=re.exec(l))) F.push({ln:i+1,q:m[1],e:m[2],nota:m[3]&&m[3].replace(/\\'/g,"'"),s:m[4].replace(/\\'/g,"'")}); });
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1220,height:600}}); await pg.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}"); await pg.goto('file://'+D+'jogo_h.html'); await pg.waitForTimeout(400); await pg.evaluate(()=>document.fonts.ready);
 const r=await pg.evaluate(F=>{ const ev=window.__ev; const out={n:F.length,nota:[],linhas:{},cobre:[],fora:[],larg:0};
  const g=ev('game'),c=ev('ctx'),dc=ev('drawConversa'),cab=ev('convCabeca'),U=ev('CONV_UI'),RW=ev('RETRATO').larg,FB=ev('FB');
  document.querySelectorAll('.ov').forEach(e=>e.classList.remove('show'));
  for(const f of F){ const conv={fala:f,falas:[f],entra:1,evita:null}; dc(c,g,conv); const k=conv.caixa; c.font='italic '+U.nota+'px '+FB; const nw=f.nota?c.measureText('('+f.nota+')').width:0; const lin=ev('treinoLinhas')(c,f.s,U.w,U.texto).length;
   out.linhas[lin]=(out.linhas[lin]||0)+1; if(nw>k.w-RW-18-10) out.nota.push([f.ln,f.q,f.nota,'nota '+nw.toFixed(0)+' px, cabe '+(k.w-RW-18-10).toFixed(0)]); out.larg=Math.max(out.larg,k.w);
   const a=cab(g,f.q); if(a[0]>k.x&&a[0]<k.x+k.w&&a[1]>k.y&&a[1]<k.y+k.h) out.cobre.push([f.ln,f.q,k.h.toFixed(0)]); if(k.x<0||k.x+k.w>1220||k.y<0||k.y+k.h>600) out.fora.push([f.ln,f.q]); }
  return out; },F);
 console.log('falas',r.n,'linhas',JSON.stringify(r.linhas),'largura max',r.larg.toFixed(0)); console.log('NOTA maior que o balao:',r.nota.length); r.nota.forEach(x=>console.log(' ',x.join(' | '))); console.log('balao cobre a cabeca de quem fala:',r.cobre.length, r.cobre.slice(0,6).join(' ; ')); console.log('fora da tela',r.fora.length); await b.close(); })();
