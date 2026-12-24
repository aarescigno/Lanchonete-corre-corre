s=open('game.base.js',encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a); s=s.replace(a,b)
# 1 gol
r("como as fases this.golFeito = false; this.golT = 0;   // o gol do jogo: o segundo do turno em que sai","como as fases\n    this.golFeito = false; this.golT = 0;")
# 2 prato
r("""      g.x = tableApproach(g.table)[0].x; g.y = tableApproach(g.table)[0].y;
      g.table.group = null;""","""      g.x = tableApproach(g.table)[0].x; g.y = tableApproach(g.table)[0].y;
      if (g.state === 'wantBill' || (g.state === 'eating' && !(g.tempos && g.tempo === 0))){ g.table.dirty = true; g.table.dirtyN = g.size; }
      g.table.group = null;""")
# 3 entrada
r("""      this.sinkN++;
      this.game.addText(PLATE_SLOTS[p.slot].x, PLATE_SLOTS[p.slot].y - 34, 'Pra pia!', PAL.faixa, 14);""","""      if (p.tempo === 0) return null;
      this.sinkN++;
      this.game.addText(PLATE_SLOTS[p.slot].x, PLATE_SLOTS[p.slot].y - 34, 'Pra pia!', PAL.faixa, 14);""")
r("this.hands = this.hands.filter(h => h.group !== group || h.kind === 'dish');","this.hands = this.hands.filter(h => h.group !== group || (h.kind === 'dish' && h.tempo !== 0));")
r("a.hands.filter(h => h.kind === 'dish' && h.group === g).forEach","a.hands.filter(h => h.kind === 'dish' && h.group === g && h.tempo !== 0).forEach")
# 4 rosa x cami
r("if ((ach.p.group && ach.p.group.cami) || ach.p.camiVai) return this.fail('É da Cami!');","if (g.daCami(ach.p)) return this.fail('É da Cami!');")
r("l.filter(livre).filter(p => !(p.group && p.group.cami) && !p.camiVai).sort","l.filter(livre).filter(p => !this.daCami(p)).sort")
r("const cami = k2.plates.find(q => livre(q) && ((q.group && q.group.cami) || q.camiVai));","const cami = k2.plates.find(q => livre(q) && this.daCami(q));")
r("  salaoBagunca(){","  daCami(p){ return !!(p.camiVai || (p.group && p.group.cami && !(p.casa && this.save.rosa))); }\n  salaoBagunca(){")
# 5 drink
r("      g.stats.trash += fora.length;\n","      g.stats.trash += fora.length;\n      fora.forEach(h => { if (h.kind === 'drink' && h.group && h.group.seated && h.group.drinksFalta > 0) g.drinkQ.push({ grp:h.group, id:h.id }); });\n")
# 7 vontade
r(": TEMPOS.semBar) : 0 + (vo.doce",": TEMPOS.semBar) : 0) + (vo.doce")
r("menos = g.tempos ? (this.up.confCaseira","menos = (g.tempos ? (this.up.confCaseira")
# 8 ja vou
r("(h.group === this || (h.kind === 'juice' && this.juiceOpen && this.juicePending > 0)));","(h.group === this || (h.kind === 'juice' && this.juiceOpen && this.juicePending > 0) || (this.esperaSuco && ((h.kind === 'doce' && this.docesFalta > 0) || (h.kind === 'cafeesp' && this.cafesFalta > 0))) || (h.kind === 'coffee' && this.cafeBalao)));")
open('game.fix.js','w',encoding='utf8').write(s)
