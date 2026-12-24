// harness copiado (usa game.js do diretório; GAMEJS troca)
process.env.GAMEJS = process.env.GAMEJS || 'game.base.js';
const load=require('./harness.js');
exports.load=load;
exports.jogo=(ponto,sv,o)=>{ const H=load(Object.assign({historia:true},o||{})); const {g,L}=H; const n=(sv&&sv.dia)||60;
  g.mode='carreira'; g.save=L.normSave(Object.assign({ histV:1, capV:6, cap:14, dia:n, maxDay:n, bank:99999, v10:1, up:{ tenis:true, bandeja:true }, equipe:{ tonhao:3 }, salao:{ ponto }, conversa:null, pontoDia:5, treino:true, tonDeg:1, libera:{ confeitaria:2, joca:2, cami:2, anselmo:2, lia:2 } }, sv||{}));
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(n); return H; };
exports.dia=(H)=>{ const {g}=H; g.startDay(g.save.dia); g.begin(); g.schedule=[{ t:99999, type:'casal', color:0, vip:false }]; g.nextIdx=0; return H; };
exports.roda=(g,s,f)=>{ const N=Math.round(s/0.05); for(let i=0;i<N;i++){ g.update(0.05); if(f&&f(i)) return i*0.05; } return s; };
