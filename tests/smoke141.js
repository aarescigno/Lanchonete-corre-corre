// v12.14.5: as cenas e a leveza (etapa 24f). Spec: docs/spec-v12.14.5.md. CA1 a CA10 (o CA11 é a captura shot_v12_14_5.js).
const fs=require('fs'), path=require('path');
const load=require('./harness.js');
let fails=0,total=0; const ok=(c,m)=>{ total++; if(!c){fails++;console.log('FAIL:',m);} else console.log('ok  :',m); };
const bloco=(nome,fn)=>{ try{ fn(); }catch(e){ total++; fails++; console.log('FAIL: '+nome+' lançou '+String(e&&e.stack||e).split('\n').slice(0,3).join(' | ')); } };
const PONTOS_ID=['garagem','industrial','avenida','terraco'], DIA={ garagem:5, industrial:35, avenida:50, terraco:65 };
const txt=e=>(e.textContent||'')+(e.children||[]).map(txt).join(' ');
/* ferramentas do canvas de mentira: o harness só tem um ctx (o das camadas e folhas à parte é o mesmo) */
const comTela=H=>{ H.ctx.canvas={ width:960, height:600 }; H.ctx.getTransform=()=>({ a:1,b:0,c:0,d:1,e:0,f:0 }); };
const jogo=(ponto,o)=>{ const H=load(o||{}), {g,L}=H; g.mode='carreira';
  g.save=L.normSave({ cap:14, dia:DIA[ponto], maxDay:DIA[ponto], bank:99999, up:{ tenis:true }, equipe:{ tonhao:2, dani:2, joca:2, cami:2, anselmo:2, lia:1 }, salao:{ ponto } });
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.startDay(DIA[ponto]); g.state='playing'; g.fx=[]; return H; };

bloco('CA1',()=>{ const js=fs.readFileSync(__dirname+'/game.js','utf8'), {L,ctx}=load();
  ok(!/abBia\(cc,bx,Y,\{(?!\s*s:)/.test(js),'CA1: toda chamada abBia(cc,bx,Y,{ passa o s:');
  const c=L.FINAL.cenas.find(q=>q.id==='roda'), r=L.AB2_CENAS.roda(ctx,0.5,5,L.ab2Cam(c,0.5));
  ok(r.bia[2]===-230,'CA1: na roda, o balão da Bia sai com dx -230 ('+r.bia[2]+')'); });

bloco('CA2',()=>{ const H=load(), {L,ctx}=H; ctx.measureText=s=>({ width:String(s).length*9.6 });
  const ver=(nome,rot,id,t)=>{ const ab=new L.Abertura('menu',false,rot,{ est:3 }); ab.i=ab.cenas.findIndex(c=>c.id===id); ab.t=t; ab.tm=t; const pts=[];
    ctx.arcTo=(a,b,c,d,r)=>{ if(r===16){ pts.push([a,b]); pts.push([c,d]); } }; L.drawAbertura(ctx,ab);
    const maus=pts.filter(q=>q[1]<84 && q[0]>990.001);
    ok(pts.length>=8 && !maus.length,'CA2: '+nome+', nenhum canto de balão no alto passa de x 990 ('+pts.length+' pontos'+(maus.length?', maior x '+Math.max(...maus.map(q=>q[0])).toFixed(1):'')+')'); };
  ver('o telefone em 2,5 s',L.FINAL,'telefone',2.5); ver('a aurora em 5 s',L.ABERTURA,'aurora',5); });

bloco('CA3',()=>{ const {L,ctx}=load(), c=L.FINAL.cenas.find(q=>q.id==='escola'), r=L.AB2_CENAS.escola(ctx,0.5,4,L.ab2Cam(c,0.5));
  ok(Math.abs(r.dani[1]-306.8)<0.1 && r.dani[2]===110,'CA3: o balão da Dani acima da cabeça e à direita (y '+r.dani[1].toFixed(1)+', dx '+r.dani[2]+')');
  const H=load({ rm:true }), ab=new H.L.Abertura('menu',true,H.L.FINAL,{ est:3 }); ab.i=1;
  ok(ab.cena.id==='placa' && ab.p===0.95,'CA3: com movimento reduzido, a placa para em p 0,95 ('+ab.p+')'); });

bloco('CA4',()=>{ const GUIA=()=>({ n:2, prox:0, v:[{ d:52, it:[2,2,2,2,2] },{ d:56, it:[2,2,2,2,2] }], noite:0, ult:60, est:2, rec:0, bol:[1,1,1,1,1,1], convRec:1, ver:1, visto:0 });
  const salvar=()=>{ const H=load({ historia:true }), {g,L}=H; g.save=L.normSave({ histV:1, capV:6, cap:14, dia:61, maxDay:61, bank:6000, v10:1, rosa:1, up:{ tenis:true }, equipe:{ tonhao:3 }, salao:{ ponto:'terraco' }, conversa:'depois', pontoDia:5, libera:{ confeitaria:2, joca:2, cami:2, anselmo:2, lia:2 }, convCard:1, convDiv:1, convEnt:1, convPlanta:1, convQuit:1, convTeto:1, convExig:1, convSocorro:1, convCrit:1, guia:GUIA() });
    H.L.lsSet(L.saveKey,JSON.stringify(g.save)); return H; };
  const passa=g=>{ let n=0; while(g.conversa && n<60){ g.conversa.seguir(); n++; } };
  const abre=H=>{ H.els['btn-play'].fire('click'); passa(H.g); };
  const fim=H=>{ H.L.aberturaAtual().pular(); ok(H.els['ov-guia'].classList.contains('show'),'CA4: depois do final, o boletim'); H.els['btn-guia'].fire('click');
    ok(H.els['ov-continua'].classList.contains('show') && H.els['cont-h'].textContent==='Fim da história','CA4: e então o cartão "Fim da história" ('+H.els['cont-h'].textContent+')'); };
  const A=salvar(); abre(A); ok(A.L.aberturaAtual() && A.L.aberturaAtual().cena.id==='telefone','CA4: sem fechar, o final toca'); fim(A);
  const B=salvar(); abre(B); ok(!!B.L.aberturaAtual(),'CA4: fechando no meio, o final começou');
  const C=load({ historia:true, store:Object.assign({},B.store) }); abre(C);
  ok(C.L.aberturaAtual() && C.L.aberturaAtual().cena.id==='telefone','CA4: ao voltar, o final toca de novo'); fim(C); });

bloco('CA5',()=>{ const H=load(), {g,L}=H, bot={ tagName:'BUTTON' };
  const tecla=key=>(H.win._l.keydown||[]).forEach(f=>f({ key, target:bot, preventDefault(){} }));
  L.abrirAbertura('menu'); const ab=L.aberturaAtual(); tecla('Enter'); ok(ab.i===0,'CA5: Enter com o foco num botão não avança a abertura'); tecla('ArrowRight'); ok(ab.i===1,'CA5: a seta para a direita avança a abertura'); ab.pular();
  L.falar([{ q:'bia', s:'um' },{ q:'bia', s:'dois' },{ q:'bia', s:'três' }],()=>{}); const c=g.conversa; tecla('Enter'); ok(c.i===0,'CA5: Enter com o foco num botão não avança a conversa'); tecla('ArrowRight'); ok(c.i===1,'CA5: a seta para a direita avança a conversa'); });

bloco('CA6',()=>{ const H=load(), {L,ctx}=H; H.els['c']=H.doc.getElementById('c'); H.els['c'].width=1220; H.els['c'].height=600;
  let n=0; ['beginPath','fill','stroke','fillRect','strokeRect','lineTo','arcTo','arc','ellipse','quadraticCurveTo','bezierCurveTo','fillText','strokeText','drawImage'].forEach(k=>ctx[k]=()=>{ n++; });
  const ab=new L.Abertura('menu',false,L.FINAL,{ est:3 }); ab.i=ab.cenas.findIndex(c=>c.id==='equipe'); ab.t=ab.cena.t*0.8; ab.tm=ab.t;
  L.drawAbertura(ctx,ab); const a=n; n=0; L.drawAbertura(ctx,ab);
  ok(n<a*0.6,'CA6: na foto da equipe, o 2º quadro gasta menos de 60% do 1º ('+n+' de '+a+')'); });

bloco('CA7',()=>{ const H=jogo('garagem'), {g,L,ctx}=H; comTela(H); const chamadas=[]; ctx.drawImage=function(){ chamadas.push(Array.from(arguments)); };
  g.fx=[{ k:'glow', key:g.tables[0], life:0.1, max:0.4 }]; L.render(g,ctx);
  const com9=chamadas.filter(a=>a.length===9);
  ok(com9.length===2 && com9.every(a=>a[7]<960 && a[8]<600 && a[3]<960),'CA7: o brilho da mesa copia só o pedaço dela ('+com9.length+' cópias, '+(com9[0]&&Math.round(com9[0][3])+'×'+Math.round(com9[0][4]))+')'); });

bloco('CA8',()=>{ const H=jogo('garagem'), {g,L,ctx}=H; comTela(H); let chao=0; const CIM='#C9C4B9';
  ctx.fillRect=function(x,y,w,h){ if(ctx.fillStyle===CIM && y===90 && h===450) chao++; };
  const n=()=>{ const a=chao; L.render(g,ctx); return chao-a; };
  ok(n()===1,'CA8: no 1º render o chão é pintado'); ok(n()===0,'CA8: no 2º, não');
  ctx.canvas={ width:1220, height:600 }; ok(n()===1 && n()===0,'CA8: trocar o tamanho do canvas pinta de novo, uma vez');
  const P=L.PONTOS.find(p=>p.id==='industrial'); g.save.salao.ponto='industrial'; g.tablesKey=''; g.buildTables(); g.ponto=P;
  let ind=0; ctx.fillRect=function(x,y,w,h){ if(y===90 && h===450 && w===L.LAYOUT.W) ind++; };
  L.render(g,ctx); const um=ind; L.render(g,ctx); ok(um===1 && ind===um,'CA8: trocar de ponto pinta o chão novo, uma vez ('+um+', '+ind+')'); });

bloco('CA9',()=>{ const H=jogo('terraco'), {g,L,els}=H; let canvas=0; const raw=H.doc.createElement; H.doc.createElement=t=>{ if(t==='canvas') canvas++; return raw(t); };
  g.goShop(DIA.terraco); L.setShopGrupo('lanchonete'); L.setShopTab('cardapio'); const a=canvas; ok(a>0,'CA9: a seção Cardápio desenha os ícones ('+a+' canvas)'); canvas=0;
  L.setShopTab('cardapio'); ok(canvas===0,'CA9: o 2º buildShop não cria canvas novo ('+canvas+')'); ok(txt(els['shop-grid']).length>0,'CA9: e a seção continua montada'); });

bloco('CA10',()=>{ const dir=path.join(__dirname,'..','src'), nomes={}, rep=[];
  fs.readdirSync(dir).filter(f=>f.endsWith('.js')).forEach(f=>fs.readFileSync(path.join(dir,f),'utf8').split('\n').forEach(l=>{ const m=l.match(/^(?:async )?function (\w+)\s*\(/); if(m){ if(nomes[m[1]]) rep.push(m[1]+' ('+nomes[m[1]]+', '+f+')'); else nomes[m[1]]=f; } }));
  ok(!rep.length,'CA10: nenhuma função declarada duas vezes em src/'+(rep.length?': '+rep.join(', '):''));
  const js=fs.readFileSync(path.join(dir,'43-telas.js'),'utf8'), i=js.indexOf('window.__lcc = {')+'window.__lcc = {'.length; let d=0, atual='', itens=[];
  for(let k=i;k<js.length;k++){ const c=js[k]; if('([{'.includes(c)) d++; else if(')]}'.includes(c)){ if(d===0) break; d--; } if(c===',' && d===0){ itens.push(atual); atual=''; } else atual+=c; }
  itens.push(atual); const ch=itens.map(x=>x.trim().split(':')[0].trim()).filter(Boolean), dup=ch.filter((k,n)=>ch.indexOf(k)!==n);
  ok(ch.length>300 && !dup.length,'CA10: nenhuma chave repetida no window.__lcc ('+ch.length+' chaves'+(dup.length?', repetidas: '+dup.join(', '):'')+')'); });

console.log('smoke141: '+total+' checagens, fails = '+fails);
process.exit(fails?1:0);
