// campos gravados no save que o normSave não devolve
const fs=require('fs'), dir='/home/user/Lanchonete-corre-corre/src/'; const {load}=require('./base.js'); const {L}=load();
const s=fs.readdirSync(dir).filter(f=>/\.js$/.test(f)).map(f=>[f,fs.readFileSync(dir+f,'utf8')]);
const keys=new Set(Object.keys(L.normSave({})));
const usados={}; s.forEach(([f,t])=>{ const re=/\b(?:sv|save|s2|out)\.([A-Za-z_]\w*)/g; let m; while(m=re.exec(t)){ (usados[m[1]]=usados[m[1]]||new Set()).add(f); } });
console.log('usados e não devolvidos pelo normSave({}):'); Object.keys(usados).filter(k=>!keys.has(k)).forEach(k=>console.log('  ',k,[...usados[k]].join(',')));
console.log('devolvidos e nunca usados fora do normSave:'); keys.forEach(k=>{ const n=s.reduce((a,[f,t])=>a+(t.match(new RegExp('\\.'+k+'\\b','g'))||[]).length,0); if(n<=2) console.log('  ',k,n); });
