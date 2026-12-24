// folhas de contato: node folha.js ab|fin [ids] [ps] [--rm] [--cel] [--est N]
const nav = require('./nav.js'), fs = require('fs'), { execFileSync } = require('child_process');
const a = process.argv.slice(2), qual = a[0], ids = a[1] && !a[1].startsWith('--') ? a[1].split(',') : null, ps = (a[2] && !a[2].startsWith('--') ? a[2] : '.1,.28,.45,.62,.8,.95').split(',').map(Number);
const rm = a.includes('--rm'), cel = a.includes('--cel'), est = a.includes('--est') ? +a[a.indexOf('--est') + 1] : 3, suf = (rm ? '_rm' : '') + (cel ? '_cel' : '') + (a.includes('--est') ? '_e' + est : '') + (a.includes('--x') ? '_x' : '');
(async () => {
  const { b, pg, errs } = await nav({ rm, w:cel ? 844 : 1220, h:cel ? 390 : 600, dsf:cel ? 2 : 1, toque:cel });
  const cenas = await pg.evaluate(([q, e]) => { const L = window.__lcc; L.DEV.on = true; if (q === 'ab') L.devAssistir(0); else L.devFinal(e, L.FINAL); const ab = L.aberturaAtual(); ab.update = () => {}; return ab.cenas.map(c => [c.id, c.t]); }, [qual, est]);
  for (let i = 0; i < cenas.length; i++){ const [id, t] = cenas[i]; if (ids && !ids.includes(id)) continue;
    const fr = []; for (const p of (rm ? [0] : ps)){ await pg.evaluate(([i, t, p]) => { const ab = window.__lcc.aberturaAtual(); ab.i = i; ab.t = t * p; ab.tm = 10 + i * 7 + t * p; }, [i, t, p]); await pg.waitForTimeout(120); const f = 'cap/_' + id + '_' + p + '.png'; await pg.screenshot({ path:f }); fr.push(f); }
    execFileSync('python3', ['-c', `
import sys
from PIL import Image
fs=sys.argv[2:]; ims=[Image.open(f).convert('RGB') for f in fs]; W=780 if len(ims)>1 else 1220; ims=[i.resize((W,int(i.height*W/i.width)),Image.LANCZOS) for i in ims]
c=2 if len(ims)>1 else 1; h=ims[0].height; r=(len(ims)+c-1)//c; S=Image.new('RGB',(c*W+(c-1)*6,r*h+(r-1)*6),'white')
for k,i in enumerate(ims): S.paste(i,((k%c)*(W+6),(k//c)*(h+6)))
S.save(sys.argv[1])`, 'cap/' + qual + '_' + String(i + 1).padStart(2, '0') + '_' + id + suf + '.png', ...fr]); fr.forEach(f => fs.unlinkSync(f)); }
  console.log(errs.length ? errs : 'sem erro de página', fs.readdirSync('cap').join(' ')); await b.close();
})();
