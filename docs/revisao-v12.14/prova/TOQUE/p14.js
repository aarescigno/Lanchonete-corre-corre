// cursos e compras em dobro, no mesmo dia, de outro ponto e depois da mudança
const {jogo}=require('./base.js'); const H=jogo('garagem'); const {g,L}=H; const b=()=>g.save.bank;
const nomes=Object.getOwnPropertyNames(Object.getPrototypeOf(g)).filter(n=>/^buy|Curso$/.test(n)); console.log(nomes.join(' '));
const t=(rot,f)=>{ const b0=b(); let r; try{ r=f(); }catch(e){ r='ERRO '+e.message; } console.log(rot,'→',r,'| caixa',b()-b0); };
t('chapa garagem',()=>g.buyCurso('chapa','garagem')); t('chapa de novo',()=>g.buyCurso('chapa','garagem')); t('fritos no mesmo dia',()=>g.buyCurso('fritos','garagem')); t('veg avenida',()=>g.buyCurso('veg','avenida'));
['Dani','Joca','Cami','Anselmo','Lia'].forEach(p=>{ const ids=L[p.toUpperCase()+'_CURSOS']||[]; ids.forEach(c=>{ t(p+' '+c.id,()=>g['buy'+p+'Curso'](c.id)); t(p+' '+c.id+' de novo',()=>g['buy'+p+'Curso'](c.id)); }); });
