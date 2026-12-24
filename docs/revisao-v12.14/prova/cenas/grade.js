// uma folha só: node grade.js ab|fin est saida [--rm] [--p x]
const nav = require('./nav.js'), fs = require('fs'), { execFileSync } = require('child_process');
const [qual, est, saida] = process.argv.slice(2), rm = process.argv.includes('--rm'), p = process.argv.includes('--p') ? +process.argv[process.argv.indexOf('--p') + 1] : 0;
(async () => { const { b, pg, errs } = await nav({ rm });
  const cs = await pg.evaluate(([q, e]) => { const L = window.__lcc; L.DEV.on = true; if (q === 'ab') L.devAssistir(0); else L.devFinal(+e, L.FINAL); const ab = L.aberturaAtual(); ab.update = () => {}; return ab.cenas.map(c => [c.id, c.t]); }, [qual, est]);
  const fr = []; for (let i = 0; i < cs.length; i++){ await pg.evaluate(([i, t]) => { const ab = window.__lcc.aberturaAtual(); ab.i = i; ab.t = t; ab.tm = 10 + t; }, [i, cs[i][1] * p]); await pg.waitForTimeout(250); const f = 'cap/_g' + i + '_' + saida + '.png'; await pg.screenshot({ path:f }); fr.push(f); }
  execFileSync('python3', ['-c', `
import sys
from PIL import Image
fs=sys.argv[2:]; W=660; ims=[Image.open(f).convert('RGB').resize((W,325),Image.LANCZOS) for f in fs]
r=(len(ims)+2)//3; S=Image.new('RGB',(3*W+12,r*331),'white')
for k,i in enumerate(ims): S.paste(i,((k%3)*(W+6),(k//3)*331))
S.save(sys.argv[1])`, 'cap/' + saida + '.png', ...fr]); fr.forEach(f => fs.unlinkSync(f)); console.log(errs); await b.close(); })();
