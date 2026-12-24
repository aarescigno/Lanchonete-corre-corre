// página de prova: as partes de src/ juntas, no scratchpad (não usa o arquivo montado do repositório)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const SRC = '/home/user/Lanchonete-corre-corre/src', W = path.join(__dirname, 'pagina_' + process.pid + '.html');
let jogo = fs.readdirSync(SRC).filter(f => /\.(html|css|js)$/.test(f)).sort().map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('');
if (process.env.TROCAS) JSON.parse(fs.readFileSync(process.env.TROCAS, 'utf8')).forEach(([a, b]) => { if (jogo.split(a).length !== 2) throw new Error('troca: ' + jogo.split(a).length + ' ' + a.slice(0, 60)); jogo = jogo.replace(a, () => b); });
fs.writeFileSync(W, '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + jogo + '</body></html>');
process.on('exit', () => { try { fs.unlinkSync(W); } catch(e) {} });
module.exports = async (o) => { o = o || {};
  const b = await chromium.launch({ proxy: process.env.HTTPS_PROXY ? { server:process.env.HTTPS_PROXY } : undefined });
  const ctx = await b.newContext({ viewport:{ width:o.w || 1220, height:o.h || 600 }, deviceScaleFactor:o.dsf || 1, reducedMotion:o.rm ? 'reduce' : 'no-preference', hasTouch:!!o.toque, isMobile:!!o.toque });
  await ctx.addInitScript("try{" + (o.abertura === false ? '' : "localStorage.setItem('lcc2_abertura','1');") + (o.save ? "if(!localStorage.getItem('lcc2_save'))localStorage.setItem('lcc2_save'," + JSON.stringify(JSON.stringify(o.save)) + ");" : '') + "}catch(e){}");
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e.stack).split('\n').slice(0, 3).join(' <- ')));
  await pg.goto('file://' + W); await pg.waitForTimeout(o.espera || 1500);
  return { b, ctx, pg, errs };
};
