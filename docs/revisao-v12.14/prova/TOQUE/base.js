const load=require('./harness.js');
const DIA={ garagem:20, industrial:35, avenida:50, terraco:65 };
module.exports.load=load;
module.exports.jogo=(ponto,extra,opts)=>{ const H=load(opts||{}), {g,L}=H; 
  g.mode='carreira'; g.save=L.normSave(Object.assign({ histV:1, capV:6, cap:15, dia:DIA[ponto], maxDay:DIA[ponto], bank:99999, v10:1, up:{ tenis:true }, equipe:{ tonhao:2, dani:2, joca:2, cami:1, anselmo:2, lia:1 }, salao:{ ponto }, conversa:null, libera:{ salao:2, luxo:2, melhorias:2, bia:2, manut:2, confeitaria:2, joca:2, cami:2, anselmo:2, lia:2 }, manual:[] }, extra||{}));
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(g.save.dia); return H; };
