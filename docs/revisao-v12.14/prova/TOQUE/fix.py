s=open('game.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# 1 toalha e linho zeram o Desfazer
r("    m.t = 1; Sfx.coin();\n    return this.salaoSaved();","    m.t = 1; this.salaoUndo = []; Sfx.coin();\n    return this.salaoSaved();")
r("    l.forEach(m => { m.t = 1; }); Sfx.coin();","    l.forEach(m => { m.t = 1; }); this.salaoUndo = []; Sfx.coin();")
r("      com.forEach(x => { delete x.t; });","      com.forEach(x => { delete x.t; }); this.salaoUndo = [];")
# 2 mudança
r("    sv.salao = normSalao(sv.salao);\n    sv.equipe = normEquipe(sv.equipe, para);","    sv.salao = normSalao(sv.salao); this.salaoUndo = []; this.salaoSel = -1; this.estoqueSel = -1; this.salaoMsg = '';\n    sv.equipe = normEquipe(sv.equipe, para);")
# 3 sel
r("    this.queue.splice(this.queue.indexOf(g), 1);\n    this.reslot();\n    this.maqCancela(g);","    this.queue.splice(this.queue.indexOf(g), 1);\n    if (this.sel === g) this.sel = null;\n    this.reslot();\n    this.maqCancela(g);")
open('game_fix.js','w').write(s)
m=open('macaco.js').read()
def q(a,b):
    global m
    assert m.count(a)==1,(m.count(a),a[:80]); m=m.replace(a,b)
q("const visivel=","const canon=x=>JSON.stringify(x,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.keys(v).sort().reduce((o,k)=>{o[k]=v[k];return o;},{}):v); let div=new Set();\n    const visivel=")
i=m.index("      if(g.state==='shop'){ const o=JSON.parse(store["); j=m.index("    const faz=(nome,fn)")
m=m[:i]+"""      if(g.state==='shop'&&!g.salvo){ const o=JSON.parse(store[dev&&L.DEV.on?'lcc2_save_dev':'lcc2_save']||'null'); const m=JSON.parse(JSON.stringify(sv)); if(!o) return; const agora=new Set();
        const D=(tipo,k,msg)=>{ agora.add(tipo+k); if(!div.has(tipo+k)) anota(tipo,msg); };
        ['bank','salao','decor','moveis','equipe','up','cursos','manut'].forEach(k=>{ if(canon(o[k])!==canon(m[k])) D('gravado',k,k+' da memória difere do gravado após '+nome); });
        { const n=L.normSave(JSON.parse(JSON.stringify(o))); const S=x=>({p:x.ponto,m:x.mesas,e:x.estoque||[]});
          Object.keys(n).forEach(k=>{ if(k==='equipe'||k==='guia'||!(k in o)) return; const a=canon(k==='salao'?S(n.salao):n[k]), b=canon(k==='salao'?S(o.salao):o[k]); if(a!==b) D('recarga',k,k+' muda ao recarregar após '+nome+': '+String(b).slice(0,400)+' → '+String(a).slice(0,400)); });
          const eq=o.equipe,en=n.equipe; Object.keys(en).forEach(k=>{ if(canon(eq[k])!==canon(en[k])) D('recarga','eq.'+k,'equipe.'+k+' muda ao recarregar após '+nome+': '+JSON.stringify(eq[k])+' → '+JSON.stringify(en[k])); }); }
        div=agora; }
    };
"""+m[j:]
q("k==='couvert'||k==='tv'||k==='som'||k==='taxa'?mr()<.7:R(6); return","k==='couvert'||k==='tv'||k==='som'||k==='taxa'?mr()<.7:R(6); if((k==='taxa'&&(g.ponto.nivel!==3||!g.save.equipe.couvert))||((k==='tv'||k==='som')&&g.ponto.nivel>1)) return ['nada',()=>0]; return")
open('macaco.js','w').write(m)
