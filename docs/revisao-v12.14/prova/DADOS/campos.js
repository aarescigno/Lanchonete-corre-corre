const fs=require('fs'); const {win}=require('./h.js')({}); const ev=win.__x.ev;
const allt=fs.readFileSync('allt.txt','utf8');
const src=fs.readFileSync('/home/user/Lanchonete-corre-corre/src/10-constantes.js','utf8');
const names=[...src.matchAll(/^const ([A-Z][A-Z0-9_]*) *=/gm)].map(m=>m[1]);
const words=new Map(); for(const m of allt.matchAll(/\.\s*([A-Za-z_$][\w$]*)/g)) words.set(m[1],(words.get(m[1])||0)+1);
for(const m of allt.matchAll(/['"]([A-Za-z_$][\w$]*)['"]/g)) words.set("'"+m[1],(words.get("'"+m[1])||0)+1);
for(const n of names){ let v; try{ v=ev(n); }catch(e){ continue; }
  const seen=new Set(), out=[];
  (function walk(o,p,d){ if(!o||typeof o!=='object'||d>5) return; if(Array.isArray(o)){ o.forEach(x=>walk(x,p+'[]',d+1)); return; } Object.keys(o).forEach(k=>{ const key=p+'.'+k; if(!seen.has(key)){ seen.add(key); if(!words.has(k)) out.push(key+(words.has("'"+k)?" (só como string)":'')); } walk(o[k],p+'.'+k,d+1); }); })(v,'',0);
  if(out.length) console.log(n,out.join(' '));
}
