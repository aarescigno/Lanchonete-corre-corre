// quanto de cada balão fica debaixo dos botões Voltar e Pular (e por quantos segundos)
const nav = require('./nav.js');
(async () => { for (const [w, h, toque] of [[1220, 600, 0], [1920, 1080, 0], [844, 390, 1], [740, 360, 1], [667, 375, 1], [1024, 768, 1]]){
  const { b, pg } = await nav({ w, h, toque });
  const r = await pg.evaluate(() => { const L = window.__lcc, out = {}; L.DEV.on = true; const cv = document.getElementById('c');
    const varre = (q) => { const ab = L.aberturaAtual(); ab.update = () => {}; const cr = cv.getBoundingClientRect(), k = cr.width / L.TW;
      const bt = [...document.querySelectorAll('button')].filter(e => /^(Voltar|Pular)$/.test(e.textContent.trim()) && e.getBoundingClientRect().width > 0 && getComputedStyle(e).visibility !== 'hidden').map(e => { const x = e.getBoundingClientRect(); return [(x.left - cr.left) / k, (x.top - cr.top) / k, x.width / k, x.height / k]; });
      out._bt = bt.map(x => x.map(Math.round).join(',')).join(' | ') + ' canvas ' + Math.round(cr.width) + 'x' + Math.round(cr.height);
      ab.cenas.forEach((c, i) => { for (let t = 0; t < c.t - (c.sai === 'escuro' ? 0 : 0.5); t += 0.05){ ab.i = i; ab.t = t; ab.tm = 10 + t; window.__bal = []; window.__cx = window.__cx || (() => { const m = document.createElement('canvas').getContext('2d'), st = {}; const g = { addColorStop(){} }; return new Proxy(st, { get(o, k){ if (k === 'measureText') return x => { m.font = st.font; return m.measureText(x); }; if (/^create/.test(String(k))) return () => g; if (k in o) return o[k]; return () => {}; }, set(o, k, v){ o[k] = v; return true; } }); })(); L.drawAbertura(window.__cx, ab);
        window.__bal.forEach(([s, x, y, w, h]) => { let cob = 0; bt.forEach(q => { const ox = Math.min(x + w - 17, q[0] + q[2]) - Math.max(x + 17, q[0]), oy = Math.min(y + h - 9, q[1] + q[3]) - Math.max(y + 9, q[1]); if (ox > 0 && oy > 0) cob += ox; });
          if (cob > 0){ const o = out[q + ' ' + c.id + ' "' + s + '"'] = out[q + ' ' + c.id + ' "' + s + '"'] || { seg:0, max:0, larg:Math.round(w - 34), de:t }; o.seg = +(o.seg + 0.05).toFixed(2); o.max = Math.max(o.max, Math.round(cob)); o.ate = +t.toFixed(2); } }); } }); };
    L.devAssistir(0); varre('ab'); L.aberturaAtual() && L.aberturaAtual().pular && L.aberturaAtual().pular(); L.devFinal(3, L.FINAL); varre('fin'); return out; });
  console.log(w + 'x' + h, JSON.stringify(r, null, 0)); await b.close(); } })();
