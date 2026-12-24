const {createRequire}=require('module'); const rq=createRequire('/home/user/Lanchonete-corre-corre/tests/x.js'); const {chromium}=rq('playwright');
const D='/tmp/claude-0/s/621181760904/scratchpad/prova/HUD/';
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1220,height:600}}); await pg.addInitScript("try{localStorage.setItem('lcc2_abertura','1')}catch(e){}"); await pg.goto('file://'+D+'jogo_h.html'); await pg.waitForTimeout(500); await pg.evaluate(()=>document.fonts.ready);
 const r=await pg.evaluate(()=>{ const ev=window.__ev,g=ev('game'),c=ev('ctx'),FB=ev('FB'),FD=ev('FD'); const W=(s,f)=>{c.font=f;return c.measureText(s).width;}; const o=[];
  const casos=[['garagem',12,8],['industrial',28,13],['avenida',49,30],['terraco',64,50],['terraco',90,50],['terraco',120,50]];
  for(const [p,dia,pd] of casos){ const sv=ev('normSave')({dia,maxDay:dia,bank:9,salao:{ponto:p},pontoDia:pd,cap:12}); g.mode='carreira'; g.save=sv; g.up=sv.up; const d=g.diaPonto(ev('diaOf')(dia)); const bom=ev('bomGoal')(d);
   const est=(m,t,n)=>{ const l=102+W('R$ '+m,'24px '+FD), r=320-W(t,'14px '+FB)-(n?9+(n-1)*13+6:0); return +(r-l).toFixed(0); };
   o.push([p,'dia',dia,'meta',d.meta,'2a',bom,'3a',d.expert,'| folga em px: abaixo da meta',est(d.meta-1,'meta R$ '+d.meta,0),'| entre meta e 2a',est(bom-1,'R$ '+bom,2),'| entre 2a e 3a',est(d.expert-1,'R$ '+d.expert,3),'| negativo -'+Math.round(d.meta*0.6),+(320-W('meta R$ '+d.meta,'14px '+FB)-102-W('R$ −'+Math.round(d.meta*0.6),'24px '+FD)).toFixed(0),'| 3a perdida',+(320-W('3ª estrela perdida','12.5px '+FB)-102-W('R$ '+bom,'24px '+FD)).toFixed(0)].join(' ')); }
  for(const [m,p,a] of [[850,420,12],[1500,900,30],[2600,1800,48],[5200,3600,90],[12000,9000,160]]){ const l=102+W('R$ '+m,'24px '+FD), t=Math.min(120,W(p+' pts · atendidos '+a,'12px '+FB)); o.push('semfim R$ '+m+' / '+p+' pts: folga '+(320-t-l).toFixed(0)); }
  o.push('semfim proxima 0/8: largura '+W('próxima: 0/8 (5 corações)','10.5px '+FB).toFixed(0)+' (cabe 104, espremida pelo maxW)');
  o.push('Dia 100 em 20px: '+W('Dia 100','20px '+FD).toFixed(0)+' px na etiqueta de 74; Dia 64 '+W('Dia 64','20px '+FD).toFixed(0));
  const bg=W('BANDEJA GRANDE · MÃO','9px '+FB), po=W('POCHETE','8px '+FB); o.push('BANDEJA GRANDE · MÃO: x '+(749-bg/2).toFixed(1)+' a '+(749+bg/2).toFixed(1)+'; POCHETE: x '+(817-po/2).toFixed(1)+' a '+(817+po/2).toFixed(1)+'; petalas em 683 e 696 (a 2a ate ~702); pausa comeca em 836');
  o.push('BANDEJA · MÃO 10px: '+(749-W('BANDEJA · MÃO','10px '+FB)/2).toFixed(1)+'..'+(749+W('BANDEJA · MÃO','10px '+FB)/2).toFixed(1)+' petalas 690,703');
  return o; });
 console.log(r.join('\n')); await b.close(); })();
