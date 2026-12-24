// gera game_i.js: a cópia de game.js com todas as funções de desenho embrulhadas (window.__wrap)
const fs=require('fs'); let s=fs.readFileSync(__dirname+'/'+(process.argv[2]||'game.js'),'utf8');
const names=[...s.matchAll(/^function ([A-Za-z0-9_]+)\s*\(([^)]*)\)/gm)].filter(m=>/^\s*ctx\b/.test(m[2])||/^render$/.test(m[1])).map(m=>m[1]);
const u=[...new Set(names)];
const inj='if(window.__wrap){ '+u.map(n=>`${n}=window.__wrap('${n}',${n});`).join(' ')+' }\nwindow.__setRM=v=>{RM=v;}; window.__defs='+JSON.stringify(u)+';\n';
const mark="window.__game = game;"; if(s.split(mark).length!==2) throw 'marca'; s=s.replace(mark,()=>inj+mark);
fs.writeFileSync(__dirname+'/'+(process.argv[3]||'game_i.js'),s); console.log(u.length,'funções de desenho');
