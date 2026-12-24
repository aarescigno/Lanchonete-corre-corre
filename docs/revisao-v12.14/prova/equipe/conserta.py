p='game-conserto.js'; s=open(p,encoding='utf8').read()
def t(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a); s=s.replace(a,b)
import re
# A
i=s.index('function normEquipe('); j=s.index('\n}',i); f=s[i:j]
print('cortes em normEquipe:',re.findall(r'\w+Tasks: [^,]*?\.slice\(0,\d\)|\.slice\(0,\d\)',f))
g=re.sub(r'(indexOf\(t\) === i\))\.slice\(0,\d\)',r'\1',f); assert g!=f; s=s[:i]+g+s[j:]
# B
t('como as fases this.golFeito = false; this.golT = 0;','como as fases\n    this.golFeito = false; this.golT = 0;')
# C
t("    this.salaoSel = -1; this.estoqueSel = -1; this.salaoUndo = []; this.salaoMsg = ''; this.cursoMsg = '';\n    if (this.save.cursoAviso","    { const e = this.save.equipe; e.jocaFora = e.camiFora = e.anselmoFora = e.liaFora = false; }\n    this.salaoSel = -1; this.estoqueSel = -1; this.salaoUndo = []; this.salaoMsg = ''; this.cursoMsg = '';\n    if (this.save.cursoAviso")
# D: cafeteira quebrada: sem mesa para o café, joga fora; e ao chegar nela quebrada, não pega
t("t.group.daniCoffee = true; return this.go(this.nearestAp(t), { type:'serve', t }); }\n    }","t.group.daniCoffee = true; return this.go(this.nearestAp(t), { type:'serve', t }); }\n      if (g.quebrado('cafeteira')){ this.hands.splice(this.hands.indexOf(coffee), 1); return; }\n    }")
t("      if (this.hands.length < DANI_HANDS) this.hands.push({ kind:'coffee' });","      if (this.hands.length < DANI_HANDS && !this.g.quebrado('cafeteira')) this.hands.push({ kind:'coffee' });")
# E
t("    t.group = g; g.table = t;\n    if (g.people.some(p => p.veg)","    t.group = g; g.table = t; if (this.sel === g) this.sel = null;\n    if (g.people.some(p => p.veg)")
# J: quem comeu e saiu bravo deixa a mesa suja
t("  leaveCommon(g){\n    if (g.table){\n","  leaveCommon(g){\n    if (g.table){\n      if (this.mode !== 'treino' && !this.ending && (g.tempos ? g.principalDado : g.state === 'eating' || g.state === 'wantBill')){ g.table.dirty = true; g.table.dirtyN = g.size; g.table.sujaT = 0; }\n")
# K: a entrada não gasta prato limpo
t("      if (!p || p.group !== group) return p;\n      this.sinkN++;","      if (!p || p.group !== group) return p;\n      if (p.tempo === 0) return null;\n      this.sinkN++;")
open(p,'w',encoding='utf8').write(s)
