const fs=require('fs'); let s=fs.readFileSync('game_auto.js','utf8'); const T=(a,b)=>{ if(s.split(a).length!==2) throw new Error(s.split(a).length-1+' vezes: '+a); s=s.replace(a,()=>b); };
// 1 gol
T("// v10.6: a fração é da janela de chegadas (speed × turno), como as fases this.golFeito = false; this.golT = 0;   // o gol do jogo: o segundo do turno em que sai","// v10.6\n    this.golFeito = false; this.golT = 0;");
// 2 tarefas
T("jocaTasks: jt.filter((t,i) => jt.indexOf(t) === i).slice(0,3)","jocaTasks: jt.filter((t,i) => jt.indexOf(t) === i)");
T("daniTasks: tasks.filter((t,i) => tasks.indexOf(t) === i).slice(0,3)","daniTasks: tasks.filter((t,i) => tasks.indexOf(t) === i)");
T("camiTasks: ct.filter((t,i) => ct.indexOf(t) === i).slice(0,4)","camiTasks: ct.filter((t,i) => ct.indexOf(t) === i)");
// 3 barraca
T("    return eventoSemana(this.save, n);\n  }","    const v = this.criticoDia(n); if (this.noiteDia(n) || (v && v.boato)) return '';\n    return eventoSemana(this.save, n);\n  }");
T("g.noite = g.noite === this.shopNext ? 0 : this.shopNext; this.manualVer('l-noite');","g.noite = g.noite === this.shopNext ? 0 : this.shopNext;\n    if (g.noite && sv.barraca === g.noite){ const p = this.barracaPreco(); if (!devLivre()){ sv.bank += p; caixaGasto(sv, 'mel', -p); } delete sv.barraca; }\n    this.manualVer('l-noite');");
T("const amanha = MANUT.on ? eventoSemana(sv, d.n + 1) : '';","const v1 = this.criticoDia(d.n + 1), amanha = MANUT.on && !(v1 && v1.boato) ? eventoSemana(sv, d.n + 1) : '';");
// 4 exigBravo
T("if (g.exigente && !g.disfarce) this.save.exigBravo = this.day.n;","if (g.exigente && !g.disfarce) this.stats.exigBravo = 1;");
T("    if (this.aprovado) sv.selo = d.n + FISCAL.selo - 1;","    if (this.stats.exigBravo) sv.exigBravo = d.n;\n    if (this.aprovado) sv.selo = d.n + FISCAL.selo - 1;");
// 5 sorteio velho na noite
T("if (m.sorteio && m.sorteio.d === n){ if (","if (m.sorteio && m.sorteio.d === n){ if (this.noiteDia(n)) Object.assign(m.sorteio, { clima:'', ev:'', quebra:[] }); if (");
fs.writeFileSync('game_ok.js',s);
