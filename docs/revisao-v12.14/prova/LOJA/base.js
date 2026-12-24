const load=require('./harness.js');
const txt=n=>(n.textContent||'')+(n.children||[]).map(txt).join(' ');
const todos=(e,f,o)=>{ o=o||[]; if(f(e)) o.push(e); (e.children||[]).forEach(c=>todos(c,f,o)); return o; };
const DIA={ garagem:20, industrial:35, avenida:50, terraco:65 };
const jogo=(ponto,extra,opts)=>{ const H=load(opts), {g,L}=H; H.doc.createTextNode=t=>({textContent:String(t),children:[]});
  g.mode='carreira'; g.save=L.normSave(Object.assign({ histV:1, capV:4, cap:14, dia:DIA[ponto], maxDay:DIA[ponto], bank:99999, v10:1, up:{}, equipe:{ tonhao:2, dani:2, joca:2, cami:1, anselmo:2, lia:1 }, salao:{ ponto }, conversa:null, libera:{ confeitaria:2, joca:2, cami:2, anselmo:2, lia:2 }, manual:[] }, extra||{}));
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(g.save.dia); return H; };
const GRUPO={ cardapio:'lanchonete', melhorias:'lanchonete', luxo:'lanchonete', manut:'lanchonete', divulga:'lanchonete', salao:'lanchonete', bia:'equipe', tonhao:'equipe', dani:'equipe', joca:'equipe', cami:'equipe', anselmo:'equipe', lia:'equipe', banco:'dinheiro', mudanca:'dinheiro', caixa:'dinheiro' };
const abre=(H,sec)=>{ H.L.setShopGrupo(GRUPO[sec]); H.L.setShopTab(sec); return H.els['shop-grid']; };
module.exports={load,txt,todos,DIA,jogo,GRUPO,abre};
const reset=(H,ponto,extra)=>{ const {g,L}=H; g.mode='carreira'; g.state='menu'; g.save=L.normSave(Object.assign({ histV:1, capV:4, cap:14, dia:DIA[ponto], maxDay:DIA[ponto], bank:99999, v10:1, up:{}, equipe:{ tonhao:2, dani:2, joca:2, cami:1, anselmo:2, lia:1 }, salao:{ ponto }, conversa:null, libera:{ confeitaria:2, joca:2, cami:2, anselmo:2, lia:2 }, manual:[] }, JSON.parse(JSON.stringify(extra||{}))));
  g.up=g.save.up; g.tablesKey=''; g.buildTables(); g.goShop(g.save.dia); return H; };
module.exports.reset=reset;
module.exports.variantes={ zero:{}, degraus:{ up:{ tenis:true, corrida:true, bandeja:true, triturador:true, ventilador:true, cafeteira:true }, anselmoCursos:{festa:1}, moveis:{ acolch:1 }, cursos:{ pastel:{garagem:1}, chapa:{garagem:2}, fritos:{garagem:1,industrial:1}, assados:{industrial:1} } },
 tudoAntes:{ up:{ tenis:true, corrida:true, bandeja:true, triturador:true, ventilador:true, arcond:true, compactador:true, confCaseira:true, confGourmet:true, espresso:true, assento:'cadeira' }, daniCursos:{confCaseira:1,confGourmet:1}, jocaCursos:{espresso:1}, camiCursos:{agil:1,mesa:1,salao:1}, liaCursos:{praca:1}, manut:{fogao:0.2,geladeira:0.5,cafeteira:0.8}, equipe:{ tonhao:2, dani:2, joca:2, cami:4, anselmo:2, lia:2 }, emp:{resto:1000,amort:200,j:0.03}, cursos:{ pastel:{garagem:1,industrial:1,avenida:1}, chapa:{garagem:2,avenida:1}, fritos:{garagem:1,industrial:1}, assados:{industrial:1,avenida:1}, pf:{industrial:2,avenida:1} } } };
