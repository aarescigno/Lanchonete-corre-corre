// percorre todas as cenas com um canvas "rigoroso": NaN, raio negativo, save/restore, globalAlpha, parada de gradiente inválida, Math.random
const RM = process.argv.includes('--rm');
const H = require('/home/user/Lanchonete-corre-corre/tests/harness.js')({ historia:true, rm:RM });
const { L } = H, err = {};
let onde = '';
const nota = m => { const k = m + ' @ ' + onde.split('|')[0]; (err[k] = err[k] || []).push(onde.split('|')[1]); };
let st, stack; const zera = () => { st = { globalAlpha:1, globalCompositeOperation:'source-over', lineDash:'' }; stack = []; };
let nops = 0, conta = {};
const num = (n, a) => { for (const v of a) if (typeof v === 'number' && !Number.isFinite(v)) nota('NaN/Inf em ' + n); else if (v === undefined) nota('undefined em ' + n); };
const M = {
  save(){ stack.push(Object.assign({}, st)); }, restore(){ if (!stack.length) nota('restore a mais'); else st = stack.pop(); },
  arc(...a){ num('arc', a); if (a[2] < 0) nota('raio negativo arc'); }, ellipse(...a){ num('ellipse', a); if (a[2] < 0 || a[3] < 0) nota('raio negativo ellipse'); }, arcTo(...a){ num('arcTo', a); if (a[4] < 0) nota('raio negativo arcTo'); },
  measureText(s){ const sz = +(/(\d+)px/.exec(st.font || '10px') || [0, 10])[1]; return { width:String(s).length * sz * 0.55 }; },
  createRadialGradient(...a){ num('radial', a); if (a[2] < 0 || a[5] < 0) nota('raio negativo radial'); return grad(); }, createLinearGradient(...a){ num('linear', a); return grad(); },
};
const corOk = v => typeof v === 'object' || /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v) || /^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*(,\s*(-?\d*\.?\d+(e-?\d+)?)\s*)?\)$/.test(v) || /^(white|black|transparent)$/.test(v);
const alfa = v => { const m = /^rgba\([^)]*,\s*(-?[\d.e-]+)\)$/.exec(v); if (m && (+m[1] < -1e-9 || +m[1] > 1.0001)) nota('alfa fora de 0..1 na cor (' + (+m[1] < 0 ? '<0' : '>1') + ')'); };
function grad(){ return { addColorStop(p, c){ if (!(p >= 0 && p <= 1)) nota('addColorStop fora'); if (!corOk(c)) nota('cor inválida no degradê: ' + c); else alfa(c); } }; }
const ctx = new Proxy({}, { get(o, k){ if (k in M) return (...a) => { nops++; conta[k] = (conta[k] || 0) + 1; return M[k](...a); }; if (k in st) return st[k]; return (...a) => { nops++; conta[k] = (conta[k] || 0) + 1; num(String(k), a); }; },
  set(o, k, v){ if (typeof v === 'number' && !Number.isFinite(v)) nota('NaN em ' + String(k)); if (k === 'globalAlpha' && (v < -1e-9 || v > 1.000001)) nota('globalAlpha fora (' + v.toFixed(3) + ')'); if ((k === 'fillStyle' || k === 'strokeStyle')){ if (!corOk(v)) nota('cor inválida: ' + v); else if (typeof v === 'string') alfa(v); } if (k === 'lineWidth' && v < 0) nota('lineWidth < 0'); st[k] = v; return true; } });
const rnd = Math.random; let nr = 0;
const TW = L.TW;
const res = [];
function roda(nome, ab, passo){
  // toca como no jogo: update(dt) e drawAbertura, até o fim
  let q = 0; const max = {};
  ab.onCena = () => {}; let fim = false; ab.onFim = () => { fim = true; };
  if (ab.rm){ for (let i = 0; i < ab.n; i++){ ab.i = i; quadro(nome, ab); q++; } }
  else while (!fim && q < 60000){ quadro(nome, ab, max); ab.update(passo); q++; }
  res.push(nome + ': ' + q + ' quadros; chamadas/quadro (máx por cena): ' + Object.entries(max).map(([k, v]) => k + ' ' + v).join(' '));
}
function quadro(nome, ab, max){
  onde = nome + '/' + ab.cena.id + '|' + ab.t.toFixed(2); zera(); nops = 0;
  try { L.drawAbertura(ctx, ab); } catch (e){ nota('EXCEÇÃO ' + e.message + ' ' + String(e.stack).split('\n')[1]); }
  if (stack.length) nota('save sem restore (' + stack.length + ')'); if (st.globalAlpha !== 1) nota('globalAlpha vazou ' + st.globalAlpha); if (st.globalCompositeOperation !== 'source-over') nota('composite vazou');
  if (max) max[ab.cena.id] = Math.max(max[ab.cena.id] || 0, nops);
}
roda('abertura', new L.Abertura('menu', RM, L.ABERTURA), 1 / 60);
for (const est of [1, 2, 3]) roda('final' + est, new L.Abertura('menu', RM, L.FINAL, { est, desde:0, creditos:true }), 1 / 60);
for (const [e, d] of [[2, 1], [3, 1], [3, 2]]) roda('final' + e + 'desde' + d, new L.Abertura('menu', RM, L.FINAL, { est:e, desde:d, creditos:false }), 1 / 60);
// cada cena sozinha: o estado que ela deixa (globalAlpha, save) antes do restore do drawAbertura
const ab0 = new L.Abertura('menu', RM, L.ABERTURA), abF = new L.Abertura('menu', RM, L.FINAL, { est:3, creditos:true });
var EXPR0 = L.exprAtual();
for (const ab of [ab0, abF]) ab.cenas.forEach(c => { for (let k = 0; k <= 400; k++){ const p = k / 400; onde = 'isolada/' + c.id + '|' + (p * c.t).toFixed(2); zera(); L.AB_VIVO.est = 3;
  try { L.AB2_CENAS[c.id](ctx, p, RM ? 0 : 5 + p * c.t, L.ab2Cam(c, p)); } catch (e){ nota('EXCEÇÃO ' + e.message); }
  if (stack.length) nota('cena: save sem restore'); if (st.globalAlpha !== 1) nota('cena: globalAlpha vazou ' + st.globalAlpha); if (st.globalCompositeOperation !== 'source-over') nota('cena: composite vazou ' + st.globalCompositeOperation); if (EXPR0 !== L.exprAtual()) nota('EXPR vazou'); } });

console.log(res.join('\n'));
console.log('--- erros'); Object.entries(err).forEach(([k, v]) => console.log(k, '| n=' + v.length, '| t de', v[0], 'a', v[v.length - 1]));
