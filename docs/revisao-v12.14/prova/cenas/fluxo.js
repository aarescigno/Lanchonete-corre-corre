// o fim do cap. 14 com e sem fechar o app no meio do final (harness; o "fechar" é carregar o jogo de novo com o mesmo localStorage)
const load = require('/home/user/Lanchonete-corre-corre/tests/harness.js');
const nova = store => load({ historia:true, store:Object.assign({}, store) });
const tela = H => { if (H.L.aberturaAtual()) return 'FINAL:' + H.L.aberturaAtual().cenas.map(c => c.id).join('>') + ' na ' + H.L.aberturaAtual().cena.id; if (H.g.conversa) return 'conversa "' + H.g.conversa.falas[0].s.slice(0, 26) + '..."'; const v = Object.keys(H.els).filter(k => /^ov-/.test(k) && H.els[k].classList.contains('show')); return v.join('+') + (v[0] === 'ov-continua' ? ' [' + H.els['cont-h'].textContent + ']' : '') + ' (' + H.g.state + ')'; };
const resumo = H => { const s = JSON.parse(H.store.lcc2_save || '{}'); return 'save: cap ' + s.cap + ' conversa ' + s.conversa + ' guia.est ' + (s.guia && s.guia.est) + ' visto ' + (s.guia && s.guia.visto) + ' ver ' + (s.guia && s.guia.ver); };
function base(est, visto, ver, cap, conv){ const H = nova({}), s = JSON.parse(JSON.stringify(H.g.save));
  Object.assign(s, { cap, conversa:conv, dia:66, treino:1, guia:{ n:2, prox:0, v:[{ d:60, it:[2,2,2,2,2] }, { d:62, it:[2,2,2,2,2] }], noite:0, ult:65, est, rec:0, bol:[1,1,1,1,1,1], convRec:0, ver, visto } });
  s.salao = Object.assign({}, s.salao, { ponto:'terraco' }); if (typeof H.L.normSave === 'function'){ const n = H.L.normSave(JSON.parse(JSON.stringify(s))); if (n) return JSON.parse(JSON.stringify(n)); } return s; }
// joga a partir do botão Jogar: anota as telas; em `fecha`, "fecha o app" quando a tela casa com o texto (uma vez)
function campanha(nome, save, fecha){ let store = { lcc2_save:JSON.stringify(save) }, H = nova(store), seq = [], fechou = false; H.els['btn-play'].fire('click');
  for (let k = 0; k < 40; k++){ const t = tela(H); seq.push(t);
    if (fecha && !fechou && fecha(H, t)){ fechou = true; seq.push('   *** FECHA O APP *** ' + resumo(H)); H = nova(H.store); H.els['btn-play'].fire('click'); continue; }
    if (H.L.aberturaAtual()){ H.L.aberturaAtual().pular(); continue; } if (H.g.conversa){ H.g.conversa.pular(); continue; }
    if (/ov-continua/.test(t)){ H.els['btn-continua'].fire('click'); continue; } if (/ov-guia/.test(t)){ H.els['btn-guia'].fire('click'); continue; } break; }
  console.log('\n== ' + nome); seq.forEach(s => console.log('  ' + s)); console.log('  ' + resumo(H)); return seq; }
module.exports = { nova, tela, base, campanha, resumo };
if (require.main === module){
  const s14 = base(2, 0, 1, 14, 'depois'); console.log('ponto do save', JSON.stringify(s14.salao.ponto), 'cap', s14.cap, JSON.stringify(s14.guia));
  campanha('cap. 14, sem fechar', s14);
  campanha('cap. 14, fecha no meio do final', s14, H => { const a = H.L.aberturaAtual(); if (!a) return false; for (let i = 0; i < 300; i++) a.update(1 / 20); return true; });
  campanha('cap. 14, fecha no boletim', s14, (H, t) => /ov-guia/.test(t));
  campanha('cap. 14, fecha no cartão do fim', s14, (H, t) => /ov-continua/.test(t));
  campanha('estrela nova (2ª e 3ª), sem fechar', base(3, 1, 1, 15, null));
  campanha('estrela nova, fecha no meio', base(3, 1, 1, 15, null), H => !!H.L.aberturaAtual());
}
