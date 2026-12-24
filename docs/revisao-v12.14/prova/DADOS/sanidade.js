// sanidade do fuzz: o save entra mesmo, o dia corre e a loja desenha
const s=require('fs').readFileSync('fuzzjogo.js','utf8').replace("const out=[]; nan(", "global.__san=(global.__san||[]); __san.push([g.ponto.id,g.save.dia===o.dia,g.state,g.groups.length+g.stats.served+g.stats.lost,win.document?0:0,h.els['shop-grid']?h.els['shop-grid'].children.length:-1,!!g.result]); const out=[]; nan(");
require('fs').writeFileSync('fuzzsan.js',s+"\nconsole.log(__san.slice(0,14).join('\\n'));");
