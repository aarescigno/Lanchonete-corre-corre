/* ============================================================
   CONVERSAS DO MODO HISTÓRIA (v8.7)
   Falas (HISTORIA em 10-constantes.js) em balões sobre o salão parado; o desenho fica em 26-conversa.js. Um toque, clique,
   Enter ou espaço passa para a próxima fala, "Pular" fecha a conversa; no fim, fim() segue o fluxo (tela de 43-telas.js).
   Com movimento reduzido, o balão aparece direto, sem a entrada animada.
   ============================================================ */
/* v12.15.5 (docs/spec-v12.15.5.md): o resultado do dia vem do save (falar reinicia o dia): a última linha do caixa que não é devolução */
function ultimoDia(sv){ const c = (sv && sv.caixa) || []; for (let i = c.length - 1; i >= 0; i--) if (!c[i].dev) return c[i]; return null; }
/* as falas como tocam: a versão B troca os campos de `b`, e `{nota}` vira a nota geral do save (sem nota, a `n0` da fala). Sem nada a trocar, a mesma lista */
function falasDoEstado(falas, b, sv){
  if (!falas.some(f => (b && f.b) || String(f.s).indexOf('{nota}') >= 0)) return falas;
  const ge = avalGeral((sv && sv.aval) || []);
  return falas.map(f => { const g = b && f.b ? Object.assign({}, f, f.b) : f; return String(g.s).indexOf('{nota}') < 0 ? g : Object.assign({}, g, { s:g.s.replace('{nota}', fmtNota(ge ? ge.nota : g.n0)) }); });
}
class Conversa {
  constructor(falas, fim, rm){
    this.falas = falas; this.fim = fim; this.rm = !!rm;
    this.i = 0; this.t = 0; this.acabou = false;
    this.onFala = null;   // chamado a cada fala nova (o leitor de tela)
  }
  get fala(){ return this.falas[this.i]; }
  // quanto o balão já entrou, de 0 a 1 (com movimento reduzido, sempre 1)
  get entra(){ return this.rm ? 1 : clamp(this.t / 0.18, 0, 1); }
  // a fala para o leitor de tela
  texto(){ const f = this.fala; return f ? HIST_NOMES[f.q] + ': ' + (f.nota ? f.nota + '. ' : '') + f.s : ''; }
  update(dt){ if (!this.acabou) this.t += dt; }
  seguir(){
    if (this.acabou) return;
    if (this.i + 1 >= this.falas.length) return this.terminar();
    this.i++; this.t = 0;
    if (this.onFala) this.onFala(this);
  }
  pular(){ this.terminar(); }
  terminar(){ if (this.acabou) return; this.acabou = true; if (this.fim) this.fim(this); }
}
