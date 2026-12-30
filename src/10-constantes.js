/* ============================================================
   CONSTANTES
   ============================================================ */
const W = 960, H = 600;
const PAL = {
  piso1:'#CFE8D6', piso2:'#F4EBD6', azulejo:'#FBFAF5', faixa:'#1F4FA3',
  formica:'#D8432F', cromo:'#B9C2CC', mostarda:'#F2B33D', tinta:'#22201C',
  ok:'#3E9B5A', alerta:'#E26A2C', perigo:'#C2362B',
  creme:'#F7EFD8', cromoEsc:'#8E99A6', inox:'#DDE3E9', cozinha:'#A9BCC4',
  madeira:'#B5733A', madeiraEsc:'#8A5226', branco:'#FFFFFF'
};
const FD = '"Bagel Fat One","Arial Black",system-ui,sans-serif';
const FB = 'Rubik,system-ui,-apple-system,"Segoe UI",sans-serif';

let RM = false;
/* v12.11.1: a espera fica na rua (e a chuva cai nela) só na Garagem e na área industrial; na Avenida e no Terraço a chuva só aparece nas janelas do fundo */
function chuvaNaRua(ponto){ const id = ponto && ponto.id ? ponto.id : ponto; return id !== 'avenida' && id !== 'terraco'; }
try { RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch(e) {}

const CHAIRS = [
  { n:'vermelha', c:'#E0523C', d:'#B33A27' },
  { n:'azul',     c:'#3C7BD9', d:'#2B5AA6' },
  { n:'amarela',  c:'#F2C23D', d:'#C99A1E' },
  { n:'verde',    c:'#3E9B5A', d:'#2C7343' }
];
/* comandas: 6 cores distintas das cadeiras */
const CMD = [
  { n:'roxa',     c:'#7B4FB5' }, { n:'rosa',  c:'#E0559A' }, { n:'turquesa', c:'#1FA6A0' },
  { n:'laranja',  c:'#C9671E' }, { n:'marrom', c:'#7A4A2A' }, { n:'lima',    c:'#8DB531' }
];
const MOOD = { ok:'#3E9B5A', warn:'#F2B33D', bad:'#C2362B' };
const SKINS  = ['#F7D9BE','#EAB98F','#CE9566','#A8693F','#7B4A2C','#4E2D1B'];
const HAIRC  = ['#1B1512','#2F1D12','#5B3A21','#A67B43','#8C8C8C','#E8E8E8','#7A2E1B'];
const PANTS  = ['#2F3E5C','#4A4036','#5B5F6B','#3C5A4A','#6A3F52'];
/* cardápio (v12.7, o cardápio de cada ponto): `preco` é um objeto com o R$ de cada prato por ponto (as chaves são os ids de PONTOS); o prato só é vendido nos pontos que têm preço
   (pratoSabido). Garagem e área industrial são lanchonete; a Avenida Brasil, restaurante executivo; o Terraço Suíça, cozinha fina (sem PF, coxinha nem pastel).
   `curso` é a técnica do Tonhão que ensina o prato (CURSOS; null: já se sabe); `tec` é a técnica do avançado quando o prato é de base (curso:null) ou do curso 'pf' (o que ensina o PF
   de cada ponto); `nivel`, `dep`, `pfv`, `veg`, `vegano`, `semAv`, `fino` como antes. cat: a categoria do gosto dos clientes (GOSTOS); carne: false marca os sem carne; cor: a cor do
   desenho (as artes próprias dos pratos novos são da v12.8). A cozinha começa sabendo o prato de base do ponto (pratoBase) e o frito de base. Antes (v8.3.8 a v12.6): preço da Garagem × PONTOS.cardapio */
const CARDAPIO = {
  pf:      { nome:'PF',              preco:{ garagem:30, industrial:34 }, cat:'pf',     curso:null,      tec:'pf',     carne:true,  cor:'#A0522D' },
  coxinha: { nome:'Coxinha',         preco:{ garagem:10, industrial:11 }, cat:'frito',  curso:null,      tec:'fritos', carne:true,  cor:'#E8912A' },
  risoles: { nome:'Risoles',         preco:{ garagem:7,  industrial:8 },  cat:'frito',  curso:'fritos',  carne:true,  cor:'#D98A32' },
  kibe:    { nome:'Kibe',            preco:{ garagem:8,  industrial:9 },  cat:'frito',  curso:'fritos',  carne:true,  cor:'#9A5B2B' },
  bolinho: { nome:'Bolinho japonês', preco:{ garagem:10, industrial:11 }, cat:'frito',  curso:'fritos',  carne:true,  cor:'#E2A64A' },
  empada:  { nome:'Empada',          preco:{ industrial:12 }, cat:'assado', curso:'assados', carne:true,  cor:'#E3A84A' },
  esfihaA: { nome:'Esfiha aberta',   preco:{ industrial:9 },  cat:'assado', curso:'assados', carne:true,  cor:'#C8452B' },
  esfihaF: { nome:'Esfiha fechada',  preco:{ industrial:9 },  cat:'assado', curso:'assados', carne:true,  cor:'#D79A4B' },
  misto:   { nome:'Misto quente',    preco:{ garagem:12, industrial:13 }, cat:'chapa',  curso:'chapa',   carne:true,  cor:'#D9A25B' },
  bauru:   { nome:'Bauru',           preco:{ garagem:14, industrial:16 }, cat:'chapa',  curso:'chapa',   carne:true,  cor:'#C98A4B' },
  paoChapa:{ nome:'Pão na chapa',    preco:{ garagem:8,  industrial:9 },  cat:'chapa',  curso:'chapa',   carne:false, cor:'#E0B070' },
  pastel:  { nome:'Pastel de carne', preco:{ garagem:12, industrial:13 }, cat:'pastel', curso:'pastel',  carne:true,  cor:'#E5A33C' },
  pastelQ: { nome:'Pastel de queijo',preco:{ garagem:12, industrial:13 }, cat:'pastel', curso:'pastel',  carne:false, cor:'#EBB44E' },
  pastelP: { nome:'Pastel de pizza', preco:{ garagem:13, industrial:15 }, cat:'pastel', curso:'pastel',  carne:true,  cor:'#DE9438' },
  /* v12.10, os pratos de estrada da área industrial (cursos de estrada; desenho do parecido até a v12.10.1, ver DESENHO_BASE) */
  pastelFrango:   { nome:'Pastel de frango com catupiry',   preco:{ industrial:14 }, cat:'pastel', curso:'pastel',  carne:true, cor:'#E8A93E', lento:true },
  pastelCarneSeca:{ nome:'Pastel de carne-seca com queijo', preco:{ industrial:16 }, cat:'pastel', curso:'pastel',  carne:true, cor:'#D98F34' },
  xSalada:        { nome:'X-salada',                        preco:{ industrial:16 }, cat:'chapa',  curso:'chapa',   carne:true, cor:'#C98A4B', lento:true },
  xTudo:          { nome:'X-tudo',                          preco:{ industrial:21 }, cat:'chapa',  curso:'chapa',   carne:true, cor:'#B97A3F' },
  enroladinho:    { nome:'Enroladinho de salsicha',         preco:{ industrial:8 },  cat:'frito',  curso:'fritos',  carne:true, cor:'#DDA03E', lento:true },
  bolinhoCarneSeca:{ nome:'Bolinho de carne-seca',          preco:{ industrial:12 }, cat:'frito',  curso:'fritos',  carne:true, cor:'#D99A44' },
  /* v8.6.11, o curso Vegetariano (veg:true leva o "v" verde no desenho; dep: precisa do básico desse outro curso; pfv: prato principal sem carne,
     que quem não é vegetariano pede em VEG.pfTroca das vezes que pede o prato de PF) e o avançado, Pratos veganos (nivel:2, vegano:true: a
     folhinha; semAv: o avançado não sobe o preço, que já é o do prato comum) */
  pfVeg:        { nome:'PF vegetariano',    preco:{ industrial:32 }, cat:'pf',     curso:'veg', carne:false, cor:'#A0522D', veg:true, pfv:true },
  empadaPalmito:{ nome:'Empada de palmito', preco:{ industrial:12 }, cat:'assado', curso:'veg', carne:false, cor:'#C9B35A', veg:true, dep:'assados' },
  kibeAbobora:  { nome:'Kibe de abóbora',   preco:{ industrial:9 },  cat:'frito',  curso:'veg', carne:false, cor:'#D98A32', veg:true, dep:'fritos' },
  pfVegano:     { nome:'PF vegano',         preco:{ industrial:32 }, cat:'pf',     curso:'veg', carne:false, cor:'#A0522D', veg:true, vegano:true, pfv:true, nivel:2, semAv:true },
  coxinhaJaca:  { nome:'Coxinha de jaca',   preco:{ industrial:11 }, cat:'frito',  curso:'veg', carne:false, cor:'#E8B04A', veg:true, vegano:true, dep:'fritos',  nivel:2, semAv:true },
  pastelPalmito:{ nome:'Pastel de palmito', preco:{ industrial:13 }, cat:'pastel', curso:'veg', carne:false, cor:'#E9B85A', veg:true, vegano:true, dep:'pastel',  nivel:2, semAv:true },
  esfihaSoja:   { nome:'Esfiha de soja',    preco:{ industrial:9 },  cat:'assado', curso:'veg', carne:false, cor:'#A9743A', veg:true, vegano:true, dep:'assados', nivel:2, semAv:true },
  mistoVegano:  { nome:'Misto vegano',      preco:{ industrial:13 }, cat:'chapa',  curso:'veg', carne:false, cor:'#D9B27A', veg:true, vegano:true, dep:'chapa',   nivel:2, semAv:true },
  /* v12.7, a Avenida Brasil (restaurante executivo). Os de base (curso null ou 'pf') a cozinha já sabe; os outros vêm da técnica de `curso` */
  execFrango:   { nome:'Executivo de frango grelhado', preco:{ avenida:39 }, cat:'pf',    curso:null,    tec:'pf',     carne:true,  cor:'#C98A4B' },
  strogonoff:   { nome:'Strogonoff de carne',          preco:{ avenida:44 }, cat:'pf',    curso:'pf',    carne:true,  cor:'#B5663A', lento:true },
  mandioca:     { nome:'Mandioca frita',               preco:{ avenida:26 }, cat:'frito', curso:null,    tec:'fritos', carne:false, cor:'#F0D58A', veg:true, vegano:true },
  isca:         { nome:'Isca de peixe',                preco:{ avenida:36 }, cat:'frito', curso:'fritos',  carne:true,  cor:'#E0B46A', lento:true },
  torta:        { nome:'Torta de frango',              preco:{ avenida:22 }, cat:'assado',curso:'assados', carne:true,  cor:'#D9A55B', lento:true },
  empadao:      { nome:'Empadão de palmito',           preco:{ avenida:22 }, cat:'assado',curso:'assados', carne:false, cor:'#CDB866', veg:true },
  beirute:      { nome:'Beirute',                      preco:{ avenida:38 }, cat:'chapa', curso:'chapa',   carne:true,  cor:'#C4814A' },
  coalho:       { nome:'Queijo coalho na chapa',       preco:{ avenida:24 }, cat:'chapa', curso:'chapa',   carne:false, cor:'#EBC96B', veg:true, lento:true },
  panqueca:     { nome:'Panqueca de carne',            preco:{ avenida:34 }, cat:'pastel',curso:'pastel',  carne:true,  cor:'#E9C27A', lento:true },
  panquecaEsp:  { nome:'Panqueca de espinafre',        preco:{ avenida:32 }, cat:'pastel',curso:'pastel',  carne:false, cor:'#B9C77A', veg:true },
  execVeg:      { nome:'Executivo vegetariano',        preco:{ avenida:36 }, cat:'pf',    curso:'veg', carne:false, cor:'#A9B56A', veg:true, pfv:true, lento:true },
  escondidinho: { nome:'Escondidinho de abóbora',      preco:{ avenida:34 }, cat:'assado',curso:'veg', carne:false, cor:'#E3A04A', veg:true },
  execVegano:   { nome:'Executivo vegano',             preco:{ avenida:36 }, cat:'pf',    curso:'veg', carne:false, cor:'#8FB05A', veg:true, vegano:true, pfv:true, nivel:2, semAv:true },
  moquecaBanana:{ nome:'Moqueca de banana-da-terra',   preco:{ avenida:42 }, cat:'pf',    curso:'veg', carne:false, cor:'#E0B040', veg:true, vegano:true, pfv:true, nivel:2, semAv:true },
  // v9.1, o curso Cozinha de restaurante (só com ponto.nivel >= 3): o filé à parmegiana na Avenida; no Terraço (v12.7), o mesmo curso ensina o filé ao molho de vinho
  parmegiana:   { nome:'Filé à parmegiana', preco:{ avenida:58 }, cat:'pf', curso:'restaurante', carne:true, cor:'#B5432E' },
  vinho:        { nome:'Filé ao molho de vinho', preco:{ terraco:92 }, cat:'pf', curso:'restaurante', carne:true, cor:'#7A2E3A', lento:true },
  /* v12.7, o Terraço Suíça (cozinha fina). Os principais são da categoria pf; as entradas, das outras */
  galeto:       { nome:'Galeto com legumes',           preco:{ terraco:72 }, cat:'pf',    curso:null,    tec:'pf',     carne:true,  cor:'#C98A4B' },
  escalope:     { nome:'Escalope ao molho de cogumelos', preco:{ terraco:78 }, cat:'pf',  curso:'pf',    carne:true,  cor:'#9A6A45', lento:true },
  dadinho:      { nome:'Dadinho de tapioca',           preco:{ terraco:32 }, cat:'frito', curso:null,    tec:'fritos', carne:false, cor:'#EBD79A', veg:true },
  croquete:     { nome:'Croquete de costela',          preco:{ terraco:38 }, cat:'frito', curso:'fritos',  carne:true,  cor:'#B8793A', lento:true },
  folhado:      { nome:'Folhado de brie',              preco:{ terraco:36 }, cat:'assado',curso:'assados', carne:false, cor:'#E6C27A', veg:true },
  empadinhaCam: { nome:'Empadinha de camarão',         preco:{ terraco:38 }, cat:'assado',curso:'assados', carne:true,  cor:'#E7A972', lento:true },
  coalhoMel:    { nome:'Queijo coalho com melaço',     preco:{ terraco:32 }, cat:'chapa', curso:'chapa',   carne:false, cor:'#E8B650', veg:true, lento:true },
  crostini:     { nome:'Crostini de presunto cru',     preco:{ terraco:36 }, cat:'chapa', curso:'chapa',   carne:true,  cor:'#D79A8A' },
  pastelCamarao:{ nome:'Pastelzinho de camarão',       preco:{ terraco:38 }, cat:'pastel',curso:'pastel',  carne:true,  cor:'#EBAE7A', lento:true },
  ravioli:      { nome:'Ravioli frito de queijo',      preco:{ terraco:34 }, cat:'pastel',curso:'pastel',  carne:false, cor:'#EED08A', veg:true },
  nhoque:       { nome:'Nhoque de abóbora na sálvia',  preco:{ terraco:62 }, cat:'pf',    curso:'veg', carne:false, cor:'#E8B455', veg:true, pfv:true },
  polenta:      { nome:'Polenta com legumes grelhados',preco:{ terraco:58 }, cat:'pf',    curso:'veg', carne:false, cor:'#EBCB6A', veg:true, pfv:true, lento:true },
  curry:        { nome:'Curry de grão-de-bico',        preco:{ terraco:62 }, cat:'pf',    curso:'veg', carne:false, cor:'#D99A3A', veg:true, vegano:true, pfv:true, nivel:2, semAv:true },
  moquecaPalmito:{ nome:'Moqueca de palmito',          preco:{ terraco:64 }, cat:'pf',    curso:'veg', carne:false, cor:'#E5A94A', veg:true, vegano:true, pfv:true, nivel:2, semAv:true },
  /* v10.2, a alta gastronomia do Terraço (fino:true: entra na regra do prato fino de pedePrato e pedePrincipal; as entradas são das categorias
     chapa/frito/assado, os principais da categoria pf, sem pfv, para o risoto não ser trocado pelo PF vegetariano) */
  bruschetta:   { nome:'Bruschetta',                preco:{ terraco:34 }, cat:'chapa',  curso:'entradas', carne:false, cor:'#D9A25B', veg:true, fino:true },
  bacalhau:     { nome:'Bolinho de bacalhau',       preco:{ terraco:42 }, cat:'frito',  curso:'entradas', carne:true,  cor:'#E2A64A', fino:true },
  quiche:       { nome:'Quiche de alho-poró',       preco:{ terraco:38 }, cat:'assado', curso:'entradas', carne:false, cor:'#E3B25A', veg:true, fino:true },
  risoto:       { nome:'Risoto de cogumelos',       preco:{ terraco:82 }, cat:'pf',     curso:'alta',     carne:false, cor:'#E8D9A8', veg:true, fino:true },
  peixe:        { nome:'Peixe do dia',              preco:{ terraco:94 }, cat:'pf',     curso:'alta',     carne:true,  cor:'#D9A25B', fino:true },
  medalhao:     { nome:'Medalhão ao molho madeira', preco:{ terraco:108 }, cat:'pf',    curso:'alta',     carne:true,  cor:'#8A4B2A', fino:true },
  /* v12.5, o prato da Lia (curso Cozinha de autor): curso:'liaAutor' não existe em CURSOS (como os da barraca junina), então nunca é "sabido" pelo caminho comum; entra em pedePrincipal só com o curso feito e a Lia no dia (liaRisotoOn) */
  liaRisoto:    { nome:'Risoto de feijão-manteiguinha', preco:{ terraco:88 }, cat:'pf', curso:'liaAutor', carne:false, cor:'#C9A26B', veg:true, fino:true },
  /* v10.6, a barraca da festa junina (v12.7: um cardápio por ponto, ver EVENTOS.junina.pratos): curso:'junina' não existe em CURSOS, então nunca são sabidos nem entram no cardápio comum; só saem nos pedidos do dia da festa com a barraca montada */
  pamonha:      { nome:'Pamonha',                   preco:{ garagem:10, industrial:10 }, cat:'junina', curso:'junina',   carne:false, cor:'#E6D27A' },
  milho:        { nome:'Milho cozido',              preco:{ garagem:8,  industrial:8 },  cat:'junina', curso:'junina',   carne:false, cor:'#F2C94C' },
  canjica:      { nome:'Canjica',                   preco:{ garagem:9,  industrial:9 },  cat:'junina', curso:'junina',   carne:false, cor:'#F6EBC8' },
  curau:        { nome:'Curau',                     preco:{ avenida:14 }, cat:'junina', curso:'junina', carne:false, cor:'#F2D86B' },
  milhoCoalho:  { nome:'Milho com queijo coalho',   preco:{ avenida:16 }, cat:'junina', curso:'junina', carne:false, cor:'#F2C94C' },
  bolo:         { nome:'Bolo de fubá com goiabada', preco:{ avenida:14 }, cat:'junina', curso:'junina', carne:false, cor:'#E8B85A' },
  cremeMilho:   { nome:'Creme de milho com crocante', preco:{ terraco:26 }, cat:'junina', curso:'junina', carne:false, cor:'#F2D86B' },
  pamonhaMel:   { nome:'Pamonha de queijo com mel', preco:{ terraco:24 }, cat:'junina', curso:'junina', carne:false, cor:'#E6D27A' },
  canjicaCoco:  { nome:'Canjica de coco com cumaru',preco:{ terraco:26 }, cat:'junina', curso:'junina', carne:false, cor:'#F6EBC8' }
};
/* os cursos do Tonhão (v8.6.9): um por lojinha (v12.10.3: dois na Avenida e no Terraço, CURSO_DIA). v12.7: o curso é uma técnica. v12.10: cada técnica tem um DEGRAU por ponto (`degraus`, as chaves são os ids de PONTOS): o básico (nome, preco) ensina os pratos do degrau
   (CARDAPIO[k].curso === técnica e degrauDe(k) === ponto) e o avançado (av: nome, preco, receita) soma CURSO_AV.preco ao preço e CURSO_AV.crit à chance de caprichado. preco 0 no degrau: o básico já vem feito (o PF da Garagem e da área
   industrial; só o avançado se compra). O degrau novo inclui o antigo (buyCurso) e cobra só a troca (cursoProx). save.cursos: { técnica: { ponto: 1 (básico) | 2 (avançado) } } */
const CURSOS = [
  { id:'pastel', degraus:{
    garagem:    { nome:'Pastel de feira',   preco:140, av:{ nome:'Pastel de feira de verdade', preco:270, receita:'carne com ovo e azeitona, queijo com orégano, pizza com calabresa' } },
    industrial: { nome:'Pastel de estrada', preco:150, av:{ nome:'Pastel de estrada recheado', preco:310 } },
    avenida:    { nome:'Panquecas',         preco:200, av:{ nome:'Panqueca gratinada', preco:380 } },
    terraco:    { nome:'Massas finas',      preco:700, av:{ nome:'Massa fresca da casa', preco:1400 } } } },
  { id:'chapa', degraus:{
    garagem:    { nome:'Chapa',             preco:170, av:{ nome:'Pão francês da padaria e requeijão de corte', preco:330, receita:'misto de presunto defumado com queijo minas, bauru clássico com rosbife e picles' } },
    industrial: { nome:'Lanche de chapa',   preco:190, av:{ nome:'Hambúrguer de verdade', preco:370 } },
    avenida:    { nome:'Chapa de restaurante', preco:210, av:{ nome:'Beirute da casa', preco:420 } },
    terraco:    { nome:'Chapa fina',        preco:770, av:{ nome:'Pão de fermentação natural', preco:1540 } } } },
  { id:'fritos', degraus:{
    garagem:    { nome:'Salgados fritos',   preco:200, av:{ nome:'Coxinha de massa de batata com catupiry', preco:400, receita:'vale também para a coxinha; risoles de camarão, kibe com coalhada, bolinho japonês com queijo' } },
    industrial: { nome:'Fritos de estrada', preco:220, av:{ nome:'Carne-seca desfiada na hora', preco:430 } },
    avenida:    { nome:'Peixe empanado',    preco:240, av:{ nome:'Empanado crocante', preco:470 } },
    terraco:    { nome:'Croquetes',         preco:840, av:{ nome:'Croquete de costela de 12 horas', preco:1680 } } } },
  { id:'assados', degraus:{
    industrial: { nome:'Salgados assados',  preco:200, av:{ nome:'Massa podre da vó Nilza', preco:390, receita:'empada de frango com azeitona, esfihas com coalhada e limão' } },
    avenida:    { nome:'Tortas',            preco:240, av:{ nome:'Torta de massa folhada', preco:470 } },
    terraco:    { nome:'Folhados',          preco:840, av:{ nome:'Folhado na manteiga', preco:1680 } } } },
  { id:'veg', degraus:{
    industrial: { nome:'Vegetariano',       preco:120, av:{ nome:'Pratos veganos', preco:230, receita:'PF vegano (sem o ovo), coxinha de jaca, pastel de palmito, esfiha de soja e misto vegano com queijo de castanha' } },
    avenida:    { nome:'Vegetariano de restaurante', preco:170, av:{ nome:'Veganos de restaurante', preco:340 } },
    terraco:    { nome:'Vegetariano fino',  preco:630, av:{ nome:'Veganos finos', preco:1260 } } } },
  { id:'pf', degraus:{
    garagem:    { preco:0 },
    industrial: { preco:0, av:{ nome:'Carnes variadas', preco:310, receita:'o PF vem com bife, filé de frango grelhado, peixe frito ou bife a cavalo' } },
    avenida:    { nome:'Molhos de panela',  preco:260, av:{ nome:'Carnes ao ponto', preco:510 } },
    terraco:    { nome:'Molhos finos',      preco:980, av:{ nome:'Carnes nobres', preco:1960 } } } },
  { id:'restaurante', degraus:{
    avenida:    { nome:'Cozinha de restaurante', preco:300, av:{ nome:'Parmegiana da casa', preco:420, receita:'molho de tomate de 6 horas e queijo gratinado na hora' } },
    terraco:    { nome:'Molho de vinho',    preco:1050, av:{ nome:'Redução de vinho da casa', preco:1750 } } } },
  { id:'entradas', degraus:{
    terraco:    { nome:'Entradas finas',    preco:840, av:{ nome:'Entradas de chef', preco:1260, receita:'bruschetta de tomate confitado, bolinho de bacalhau cremoso e quiche de alho-poró na massa folhada' } } } },
  { id:'alta', degraus:{
    terraco:    { nome:'Alta gastronomia',  preco:1260, av:{ nome:'Menu do chef', preco:1960, receita:'risoto de cogumelos frescos, peixe do dia na manteiga de ervas e medalhão ao molho madeira' } } } }
];
/* os preços dos cursos até a v12.9.1 (a técnica toda, sem ponto), só para a conversão do save antigo (normSave): o que vale ser devolvido quando o curso de antes deixou de valer */
const CURSOS_ANTIGOS = { pastel:[150, 300], chapa:[180, 360], fritos:[220, 440], assados:[250, 500], pf:[0, 400], veg:[150, 300], restaurante:[400, 600], entradas:[600, 900], alta:[900, 1400] };
/* v12.10: o ponto onde cada técnica do save antigo passa a valer (o degrau novo em que ela cai) */
const CURSOS_PONTO_ANTIGO = { pastel:'garagem', chapa:'garagem', fritos:'garagem', assados:'industrial', veg:'industrial', pf:'industrial', restaurante:'avenida', entradas:'terraco', alta:'terraco' };
/* v12.10: quantos cursos do Tonhão se compram numa lojinha (pelo ponto.nivel): um, e dois na Avenida e no Terraço (v12.10.3: a Avenida passou de 1 para 2, para o Tonhão chegar ao teto dela a tempo) */
const CURSO_DIA = { 1:1, 2:1, 3:2, 4:2 };
const pontoId = p => typeof p === 'string' ? p : (p && p.id) || PONTOS[0].id;
const pontoIdx = p => Math.max(0, PONTOS.findIndex(x => x.id === pontoId(p)));
/* v12.10: o degrau tem curso para comprar? (o básico, com preco > 0; o avançado, com av) */
function cursoOk(c, ponto){ return !!c && !!c.degraus[pontoId(ponto)]; }
/* vegetarianos (v8.6.11): chance de cada pessoa (menos o entregador) ser vegetariana; quem não é pede o PF sem carne em pfTroca das
   vezes que pede PF; mov: o curso Vegetariano traz +5% de movimento no básico e mais +5% no avançado */
const VEG = { chance:0.1, pfTroca:0.2, mov:0.05 };
function vegMov(cursos){ return 1 + VEG.mov * cursoNivel(cursos, 'veg'); }   // v12.10: o maior nível entre os degraus
const CURSO_AV = { preco:1.25, crit:1.5 };   // v12.10.3: o preço do prato de curso avançado, de 1,15 para 1,25 (o avançado passa a render de verdade nos pontos baixos)
function cursoOf(id){ return CURSOS.find(c => c.id === id) || null; }
/* v12.10: os ids dos pontos que têm degrau da técnica, na ordem de PONTOS */
function degrausDe(id){ const c = cursoOf(id); return c ? PONTOS.map(p => p.id).filter(i => c.degraus[i]) : []; }
/* o degrau do prato: o primeiro ponto (na ordem de PONTOS) que o vende */
function degrauDe(k){ const p = CARDAPIO[k]; if (!p) return null; const q = PONTOS.find(x => p.preco[x.id] != null); return q ? q.id : null; }
/* nível do curso: 0 (nada), 1 (básico) ou 2 (avançado). Com `ponto` (objeto ou id), o do degrau; sem ele, o maior entre os degraus (os usos de "tem a técnica?"). O degrau sem básico a comprar (preco 0: o PF) já nasce no 1 */
function cursoNivel(cursos, id, ponto){
  const c = cursoOf(id); if (!c) return 0;
  const raw = cursos && typeof cursos[id] === 'object' && cursos[id] ? cursos[id] : null;
  const lv = d => { const g = c.degraus[d]; if (!g) return 0; const n = Math.max(0, Math.min(2, Math.floor(+(raw && raw[d]) || 0))); return g.preco > 0 ? n : Math.max(1, n); };
  return ponto != null ? lv(pontoId(ponto)) : Math.max(0, ...Object.keys(c.degraus).map(lv));
}
/* v12.10: o Tonhão tem o básico (ou mais) de algum degrau da técnica até o ponto (inclusive)? */
function tecFeita(cursos, id, ponto){ const pi = pontoIdx(ponto); return degrausDe(id).some(d => pontoIdx(d) <= pi && cursoNivel(cursos, id, d) >= 1); }
/* v12.10: o nível ao alcance do Tonhão (índice 0 a 8) no ponto: no ponto de índice p (1 a 4), o nível 2p-1 vem com todos os básicos dos degraus de lá e o 2p com todos os básicos e avançados; vale o maior
   entre o ponto atual e os anteriores (os degraus que ele já tem contam no ponto deles) */
function tonhaoNivelAlc(cursos, ponto){
  const pi = pontoIdx(ponto); let best = 0;
  for (let i = 0; i <= pi; i++){
    const f = tonhaoDegrausPonto(i), okB = f.bas.every(c => cursoNivel(cursos, c.id, PONTOS[i].id) >= 1), okA = f.avs.every(c => cursoNivel(cursos, c.id, PONTOS[i].id) >= 2);
    if (okB && f.bas.length) best = Math.max(best, 2 * (i + 1) - 1);
    if (okB && okA && f.bas.length) best = Math.max(best, 2 * (i + 1));
  }
  return best;
}
/* v12.10: o save de cursos com todos os degraus (no avançado) até o ponto (sem ponto, todos): o modo dev, o Teste e os Desafios */
function cursosAte(ponto){ const pi = ponto == null ? 99 : pontoIdx(ponto), o = {}; CURSOS.forEach(c => Object.keys(c.degraus).forEach(d => { if (pontoIdx(d) <= pi && (c.degraus[d].preco > 0 || c.degraus[d].av)){ (o[c.id] || (o[c.id] = {}))[d] = 2; } })); return normCursos(o); }
/* os cursos de um ponto (índice i): os que têm básico para comprar (bas) e os que têm avançado (avs) */
function tonhaoDegrausPonto(i){ const id = PONTOS[i].id, t = CURSOS.filter(c => c.degraus[id]); return { bas:t.filter(c => c.degraus[id].preco > 0), avs:t.filter(c => c.degraus[id].av) }; }
/* quantos dos cursos do próximo nível do ponto já estão feitos: { feitos, total } (os básicos até todos; depois os avançados também); total 0 quando não há mais nada a fazer no ponto */
function tonhaoProgresso(cursos, ponto){
  const i = pontoIdx(ponto), id = PONTOS[i].id, f = tonhaoDegrausPonto(i), nb = f.bas.filter(c => cursoNivel(cursos, c.id, id) >= 1).length, na = f.avs.filter(c => cursoNivel(cursos, c.id, id) >= 2).length;
  if (nb < f.bas.length) return { feitos:nb, total:f.bas.length };
  if (na < f.avs.length) return { feitos:nb + na, total:f.bas.length + f.avs.length };
  return { feitos:f.bas.length + f.avs.length, total:0 };
}
/* experiência da Dani (v8.9): +1 a cada `tarefas` tarefas que ela termina (save.daniTar, o total da carreira) e +2 por curso dela
   (save.daniCursos: { id:1 }); na Garagem, 4 de cursos (só atendimento; o barista saiu em 01/11: café é com o Joca, e a Dani segue nos doces) */
const DANI_XP = { tarefas:5, curso:2 };
/* nivel: o ponto de onde o curso aparece (padrão 1); item: o curso traz um item de cardápio (fica no cartão Cardápio, com o rosto dela); pay (v10.5): a diária do degrau da carreira (diariaDani) */
const DANI_CURSOS = [
  { id:'atend',   nome:'Atendimento ao cliente', preco:120 },
  { id:'cozinha', nome:'Organização da cozinha', preco:120 },
  { id:'confCaseira', nome:'Confeitaria caseira', preco:180, nivel:2, item:true, pay:75 },   // v9.2: a geladeirinha de doces (DOCES)
  { id:'confGourmet', nome:'Confeitaria gourmet', preco:350, nivel:3, dep:'confCaseira', item:true, pay:105 },   // v9.3: a vitrine refrigerada e os doces gourmet (só depois da caseira)
  { id:'confAlta', nome:'Alta confeitaria', preco:600, nivel:4, dep:'confGourmet', item:true, pay:145 }   // v10.2: o entremet, o mil-folhas e os macarons do Terraço (DOCES.alta)
];
/* v9.2: o curso aparece no ponto de `nivel` em diante (no modo dev, sempre) */
function cursoDaniVis(c, ponto){ return devLivre() || (c.nivel || 1) <= (ponto || PONTOS[0]).nivel; }
function daniXp(save){
  const s = save || {};
  return DANI_XP.curso * DANI_CURSOS.filter(c => s.daniCursos && s.daniCursos[c.id]).length + Math.floor(Math.max(0, +s.daniTar || 0) / DANI_XP.tarefas);
}
/* o maior nível (índice 1 a 4) cuja xp cabe na experiência dela; o 1 (aprendiz) vale desde que ela chega */
function daniNivelXp(save){
  const x = daniXp(save); let n = 1;
  STAFF.dani.levels.forEach((l, i) => { if (l && x >= l.xp) n = i; });
  return n;
}
/* v12.7: a técnica do prato: a `tec` (os de base, curso:null) ou o `curso` que o ensina; o PF de cada ponto é da técnica 'pf', a coxinha e a mandioca, de 'fritos' */
function tecnicaDe(k){ const p = CARDAPIO[k]; return p ? p.tec || p.curso || null : null; }
/* o prato é de um degrau avançado que já foi feito? (v12.10: o degrau do prato; o prato de base, sem curso, também vale com o avançado da técnica no ponto atual: a coxinha na área industrial, com o avançado de fritos da Garagem ou o de lá) */
function pratoAv(k, cursos, ponto){
  const t = tecnicaDe(k); if (!t || !cursoOf(t)) return false;
  if (cursoNivel(cursos, t, degrauDe(k)) >= 2) return true;
  return !CARDAPIO[k].curso && ponto != null && cursoNivel(cursos, t, ponto) >= 2;
}
/* v12.10: os pratos de um degrau (técnica `id` no ponto `ponto`: os que ele ensina; nivel: 1 o básico, 2 o avançado: os que só o avançado ensina), na ordem do cardápio */
function pratosCurso(id, ponto, nivel){ const d = pontoId(ponto); return Object.keys(CARDAPIO).filter(k => CARDAPIO[k].curso === id && degrauDe(k) === d && (CARDAPIO[k].nivel || 1) === (nivel || 1)); }
/* o save: só os níveis que existem (o PF só tem o avançado, 2) */
/* v10.5: a diária da Dani é a do degrau mais alto que ela alcançou: o do nível ou o do curso de confeitaria (o que for maior); cursos = save.daniCursos */
function diariaDani(eq, cursos){
  if (!eq || !eq.dani) return 0;
  let v = STAFF.dani.levels[eq.dani].pay;
  DANI_CURSOS.forEach(c => { if (c.pay && cursos && cursos[c.id] && c.pay > v) v = c.pay; });
  return v;
}
function normDaniCursos(c){ const o = {}; DANI_CURSOS.forEach(x => { if (c && c[x.id]) o[x.id] = 1; }); return o; }
/* v9.2, o Joca (o colega de colégio da Dani): níveis 2 a 4 como os da Dani. Experiência: +1 a cada `tarefas` tarefas (save.jocaTar, só dia
   completo) e +2 por curso (save.jocaCursos); o aumento consolida o nível. espresso (item) é da 3b-3; aqui só entra na lista, escondido abaixo do nível 3 */
const JOCA_XP = { tarefas:5, curso:2 };
const JOCA_CURSOS = [
  { id:'atend',    nome:'Atendimento ao cliente', preco:120, nivel:2 },
  { id:'cozinha',  nome:'Organização da cozinha', preco:120, nivel:2 },
  { id:'espresso', nome:'Barista: espresso',      preco:350, nivel:3, item:true, pay:100 },
  { id:'cafesEsp', nome:'Cafés especiais',        preco:600, nivel:4, dep:'espresso', item:true, pay:125 }   // v10.3: coado, prensa francesa e cold brew (CAFES.metodos)
];
const JOCA_HOME = { x:672, y:531 };
/* v9.3, a Cami (atendimento; o Joca passa o bastão para ela na Avenida): chega no nível 1 e sobe só por curso (o salário sobe junto):
   nível = 1 + cursos feitos. v12.15: ela cuida da casa e cresce um passo por curso: os pratos (nível 3) e os drinks (4) das mesas dela (até CAMI_MESAS_MAX, marcadas
   no editor do salão: `salao.mesas[i].cami = 1`) e a porta (5). Nunca anota pedido, leva comanda nem cobra */
const CAMI_HOME = { x:498, y:530 };
const CAMI_CURSOS = [
  { id:'agil', nome:'Atendimento ágil',     preco:400, nivel:3 },
  { id:'mesa', nome:'Atendimento de mesa',  preco:600, nivel:3, dep:'agil' },
  { id:'salao', nome:'Atendimento de salão', preco:900, nivel:4, dep:'mesa' },   // v10.3: o topo do salão (nível 4); v12.15: os drinks das mesas dela
  { id:'gerente', nome:'Gerência de salão', preco:1200, nivel:4, dep:'salao', cap:12 }   // v10.8: o nível 5 (só no Terraço, a partir do cap. 12): ela cuida da porta (v12.15: vai até o grupo e o leva)
];
const ANSELMO_HOME = { x:650, y:118 };   // v9.5: atrás do balcão de drinks
/* v10.3: os cursos do Anselmo (um por dia: save.anselmoCursos e anselmoCursoDia). v12.13.3: `festa` (só na Avenida; `ate:3` o tira da lojinha do nível 4 em diante) deixa o preparo mais rápido; `classica` (só no Terraço, sem pedir a de festa; `de` é o degrau de baixo, que dá desconto) mais rápido ainda; `autor` sobe o nível dele, troca os drinks e liga o carrinho de boas-vindas */
const ANSELMO_CURSOS = [
  { id:'festa', nome:'Coquetelaria de festa', preco:350, nivel:3, ate:3 },
  { id:'classica', nome:'Coquetelaria clássica', preco:500, nivel:4, de:'festa' },
  { id:'autor', nome:'Coquetelaria de autor', preco:800, nivel:4, dep:'classica', item:true }
];
/* v12.13.3: o preço do curso (quem já tem o curso de `de` paga o preço menos 3/4 do dele, para baixo de 5 em 5, como o upPreco) e se o cartão aparece no ponto (o modo dev vê tudo) */
function anselmoCursoPreco(c, sv){
  const b = c.de && sv && sv.anselmoCursos && sv.anselmoCursos[c.de] ? ANSELMO_CURSOS.find(x => x.id === c.de) : null;
  return b ? Math.floor((c.preco - 0.75 * b.preco) / 5) * 5 : c.preco;
}
function anselmoCursoVis(c, ponto){ return cursoDaniVis(c, ponto) && (devLivre() || !c.ate || (ponto || PONTOS[0]).nivel <= c.ate); }
function normAnselmoCursos(c){ const o = {}; ANSELMO_CURSOS.forEach(x => { if (c && c[x.id] && (!x.dep || c[x.dep])) o[x.id] = 1; }); return o; }
/* v12.5: os cursos da Lia (só no Terraço, um por dia: save.liaCursos e liaCursoDia). Cada um sobe o nível dela (equipe.lia): `praca` leva ao 2 (a praça das entradas), `autor` ao 3 (o Risoto de feijão-manteiguinha, no Cardápio) */
const LIA_CURSOS = [
  { id:'praca', nome:'Chefe de praça', preco:700, nivel:4 },
  { id:'autor', nome:'Cozinha de autor', preco:1000, nivel:4, dep:'praca', item:true }
];
function normLiaCursos(c){ const o = {}; LIA_CURSOS.forEach(x => { if (c && c[x.id] && (!x.dep || c[x.dep])) o[x.id] = 1; }); return o; }
/* a Lia do nível da equipe eq (STAFF.lia.levels), ou null sem ela */
function liaCfg(eq){ return eq && eq.lia > 0 ? STAFF.lia.levels[Math.min(eq.lia, STAFF.lia.levels.length - 1)] : null; }
const CAMI_MESAS_MAX = 2;   // v9.6: quantas mesas o jogador pode marcar como da Cami (v9.6.1: 3 → 2, rebalanceamento da 3b-7)
/* v9.6: quantas mesas do salão estão marcadas como da Cami */
function camiMesasN(save){ return ((save && save.salao && save.salao.mesas) || []).filter(m => m.cami).length; }
/* v12.15: a Cami no nível que leva pratos (3 ou mais) e com pelo menos 1 mesa marcada */
function camiComMesas(save){
  const eq = save && save.equipe;
  return !!eq && eq.cami > 0 && !!STAFF.cami.levels[eq.cami].mesas && camiMesasN(save) > 0;
}
function normCamiCursos(c){ const o = {}; CAMI_CURSOS.forEach(x => { if (c && c[x.id]) o[x.id] = 1; }); return o; }
/* o nível dela pelos cursos: 1 + os feitos (o 2º só conta com o 1º) */
function camiNivelCursos(save){
  const c = (save && save.camiCursos) || {};
  return 1 + (c.agil ? 1 : 0) + (c.agil && c.mesa ? 1 : 0) + (c.agil && c.mesa && c.salao ? 1 : 0) + (c.agil && c.mesa && c.salao && c.gerente ? 1 : 0);
}
function jocaXp(save){
  const s = save || {};
  return JOCA_XP.curso * JOCA_CURSOS.filter(c => s.jocaCursos && s.jocaCursos[c.id]).length + Math.floor(Math.max(0, +s.jocaTar || 0) / JOCA_XP.tarefas);
}
/* o maior nível (índice 2 a 4) cuja xp cabe na experiência dele */
function jocaNivelXp(save){
  const x = jocaXp(save); let n = 2;
  STAFF.joca.levels.forEach((l, i) => { if (l && x >= l.xp) n = i; });
  return n;
}
/* v10.5: idem para o Joca (barista: espresso 100, cafés especiais 125); cursos = save.jocaCursos */
function diariaJoca(eq, cursos){
  if (!eq || !eq.joca) return 0;
  let v = STAFF.joca.levels[eq.joca].pay;
  JOCA_CURSOS.forEach(c => { if (c.pay && cursos && cursos[c.id] && c.pay > v) v = c.pay; });
  return v;
}
function normJocaCursos(c){ const o = {}; JOCA_CURSOS.forEach(x => { if (c && c[x.id]) o[x.id] = 1; }); return o; }
/* v9.0.1: o Tonhão já fez algum curso (v12.10: de qualquer degrau; o que vem feito, como o PF, não conta) */
function cursoFeito(cursos){ return CURSOS.some(c => Object.keys(c.degraus).some(d => !!c.degraus[d] && (c.degraus[d].preco > 0 ? cursoNivel(cursos, c.id, d) >= 1 : cursoNivel(cursos, c.id, d) >= 2))); }
/* v12.10: o save de cursos { técnica: { ponto: 1|2 } }, só com técnicas e pontos que têm degrau (o degrau sem básico, o PF, só tem o 2) */
function normCursos(c){
  const o = {};
  CURSOS.forEach(x => {
    const r = c && typeof c[x.id] === 'object' && c[x.id] ? c[x.id] : null; if (!r) return;
    Object.keys(x.degraus).forEach(d => { const n = Math.min(2, Math.floor(+r[d]) || 0); if (n >= (x.degraus[d].preco > 0 ? 1 : 2)){ (o[x.id] || (o[x.id] = {}))[d] = n; } });
  });
  return o;
}
/* v12.7: o prato é vendido no ponto (tem preço lá)? sem ponto, a Garagem */
function vendeNoPonto(k, ponto){ const p = CARDAPIO[k]; return !!p && p.preco[(ponto || PONTOS[0]).id] != null; }
/* v12.10: o prato é sabido pelo degrau dele (o básico; os veganos, nivel 2, o avançado); o prato que ele estranha (lento) também, sem o básico, desde que o Tonhão tenha o básico de um degrau anterior da técnica (no PF, a Garagem
   conta como feita); o `dep` pede o básico de qualquer degrau da técnica do dep até o ponto atual */
function pratoSabido(k, cursos, ponto){
  const p = CARDAPIO[k];
  if (DEV.on && DEV.forca.saberTudo && p && p.cat !== 'junina' && p.curso !== 'liaAutor') return vendeNoPonto(k, ponto);   // v12.7, modo dev "Saber tudo do ponto"
  if (!p || !vendeNoPonto(k, ponto)) return false;
  if (p.dep && !tecFeita(cursos, p.dep, ponto || PONTOS[0])) return false;   // v8.6.11: dep, o prato que precisa de outro curso
  if (!p.curso) return true;
  if (!cursoOf(p.curso)) return false;   // a barraca junina e o prato da Lia não vêm de curso nenhum
  const d = degrauDe(k), need = p.nivel || 1;
  if (cursoNivel(cursos, p.curso, d) >= need) return true;
  const comprado = x => { const g = cursoOf(p.curso).degraus[x], r = cursos && cursos[p.curso] && cursos[p.curso][x]; return (+r || 0) >= (g.preco > 0 ? 1 : 2); };   // v12.10.3: o degrau comprado de verdade (a Garagem e o básico da área industrial vêm de graça e não contam)
  return !!p.lento && need === 1 && degrausDe(p.curso).some(x => pontoIdx(x) < pontoIdx(d) && (p.curso === 'pf' && d === 'terraco' ? comprado(x) : cursoNivel(cursos, p.curso, x) >= 1));   // v12.10.3: o escalope (Terraço) pede algum degrau de PF comprado; o strogonoff (Avenida) continua com a Garagem
}
/* v12.7: os pratos do cardápio que o ponto vende (sem os da barraca junina nem o da Lia), na ordem do cardápio (o painel do modo dev) */
function pratosDoPonto(ponto){ return Object.keys(CARDAPIO).filter(k => vendeNoPonto(k, ponto) && CARDAPIO[k].cat !== 'junina' && CARDAPIO[k].curso !== 'liaAutor'); }
/* v12.10.1: o prato que ele estranha: lento, sabido só pela regra do estranho (sem o básico do degrau dele); o modo dev "Prato estranho" vale para todo prato lento sabido */
const ESTRANHO = { cook:1.4, crit:0.5 };
const EMPRATA = { nivel:7, coracao:1, gorjeta:1.25, peso:2 };   // v12.10.1: prato caprichado em mesa VIP com o Tonhão no nível 7 em diante
function pratoEstranho(k, cursos, ponto){
  const p = CARDAPIO[k]; if (!p || !p.lento || !p.curso || !pratoSabido(k, cursos, ponto)) return false;
  return !!(DEV.on && DEV.forca.estranho) || cursoNivel(cursos, p.curso, degrauDe(k)) < 1;
}
function pratosSabidos(cursos, ponto){ return Object.keys(CARDAPIO).filter(k => pratoSabido(k, cursos, ponto)); }
/* os cursos de um modo sem a lojinha: o Turno sem fim sabe os 3 básicos da Garagem (sem avançado); a Missão zero, só o PF e a coxinha */
const CURSOS_SEMFIM = { pastel:{ garagem:1 }, chapa:{ garagem:1 }, fritos:{ garagem:1 } };   // v12.10: os 3 básicos da Garagem (os assados saíram dela)
/* v12.7: o prato de base de cada ponto (o que se sabe sem curso, no lugar do PF) e o frito de base (no lugar da coxinha) */
const PRATO_BASE = { garagem:['pf', 'coxinha'], industrial:['pf', 'coxinha'], avenida:['execFrango', 'mandioca'], terraco:['galeto', 'dadinho'] };
function pratoBase(ponto){ return (PRATO_BASE[(ponto || PONTOS[0]).id] || PRATO_BASE.garagem)[0]; }
function fritoBase(ponto){ return (PRATO_BASE[(ponto || PONTOS[0]).id] || PRATO_BASE.garagem)[1]; }
/* o nome curto do prato de base nas placas do salão (o preço sai de precoPrato) */
const ROTULO_BASE = { pf:'PF', coxinha:'Coxinha', execFrango:'Executivo', mandioca:'Mandioca', galeto:'Galeto', dadinho:'Dadinho' };
/* v12.7: o R$ do prato no ponto, sem o avançado (sem preço no ponto, o primeiro preço que ele tem: só para não dar NaN) */
function precoCarta(k, ponto){ const p = CARDAPIO[k].preco, v = p[(ponto || PONTOS[0]).id]; return v != null ? v : Object.values(p)[0]; }
function precoPrato(k, ponto, cursos){ return Math.round(precoCarta(k, ponto) * (pratoAv(k, cursos, ponto) && !CARDAPIO[k].semAv ? CURSO_AV.preco : 1)); }
/* as proteínas do PF com o avançado "Carnes variadas" (v8.6.10): cada pessoa que pede PF sorteia uma (guardada em grupo.carnes) */
const CARNES = ['bife', 'frango', 'peixe', 'cavalo'];
/* os gostos de cada tipo (v8.6.9): pesos por categoria, na ordem de GOSTOS_CAT; o entregador muda de ideia por terço do turno */
const GOSTOS_CAT = ['pf', 'frito', 'assado', 'chapa', 'pastel'];
const GOSTOS = {
  estudante:  [2, 3, 1, 2, 2],
  executiva:  [4, 0, 2, 1, 0],
  familia:    [4, 1, 0, 1, 2],
  vovos:      [3, 0, 3, 1, 0],
  entregador: [[0, 3, 2, 1, 0], [1, 0, 0, 0, 0], [0, 4, 1, 0, 1]],
  turma:      [5, 1, 0, 1, 1],
  motorista:  [4, 1, 2, 1, 0],
  negocios:   [5, 0, 1, 1, 0],  // v9.1
  casal:      [4, 1, 2, 1, 1]   // v10
};
GOSTOS.encomenda = GOSTOS.turma;
/* o que a pessoa pede: sorteia a categoria pelos pesos do tipo (só entre as que têm algum prato que a cozinha sabe) e depois um prato
   sabido dela, com a mesma chance. Sem categoria possível, PF (com semPf, o 2º item, coxinha) */
function pedePrato(tipo, game, semPf, veg){
  // v8.6.11: veg (a pessoa é vegetariana) pede só prato sem carne; sem opção, o 2º item some e o prato é uma coxinha (e o grupo reclama)
  let sab = pratosSabidos(game.cursos, game.ponto).filter(k => !veg || !CARDAPIO[k].carne);
  // v10.2, a regra do prato fino: no Terraço (nivel 4), se a cozinha sabe alguma entrada fina, a entrada sai só entre as finas (peso do gosto da categoria + 1)
  const fino = !!semPf && game.mode === 'carreira' && !!game.ponto && game.ponto.nivel >= 4 && sab.some(k => CARDAPIO[k].fino && CARDAPIO[k].cat !== 'pf');
  if (fino) sab = sab.filter(k => CARDAPIO[k].fino && CARDAPIO[k].cat !== 'pf');
  let w = GOSTOS[tipo] || GOSTOS.estudante;
  if (Array.isArray(w[0])){
    const t = game.day && game.day.time > 0 ? clamp(1 - game.clock / game.day.time, 0, 0.999) : Math.random();
    w = w[Math.floor(t * 3)];
  }
  const cats = GOSTOS_CAT.map((c, i) => ({ w:semPf && c === 'pf' ? 0 : w[i] + (fino ? 1 : 0), l:sab.filter(k => CARDAPIO[k].cat === c && (veg || !CARDAPIO[k].pfv)) })).filter(x => x.w > 0 && x.l.length);
  if (!cats.length){
    if (veg){ const alt = sab.filter(k => !semPf || CARDAPIO[k].cat !== 'pf'); return alt.length ? pick(alt) : semPf ? null : fritoBase(game.ponto); }
    return semPf ? fritoBase(game.ponto) : pratoBase(game.ponto);   // v12.7: o prato de base do ponto
  }
  let r = Math.random() * cats.reduce((a, x) => a + x.w, 0);
  const c = cats.find(x => (r -= x.w) < 0) || cats[cats.length - 1];
  const k = pick(c.l);
  if (!veg && tecnicaDe(k) === 'pf' && !CARDAPIO[k].pfv && Math.random() < VEG.pfTroca){ const pv = sab.filter(x => CARDAPIO[x].pfv); if (pv.length) return pick(pv); }
  return k;
}
/* o 2º item (v8.3.8): na hora de pedir, cada pessoa pode querer mais um salgado (chance `mais` do tipo; no máximo 2 itens
   por pessoa). Vai na mesma comanda e no mesmo prato, para não travar a mesa; a cozinha leva `cozinha` a mais de tempo
   por item a mais (em fração dos itens do grupo). Pedir depois de comer travava a mesa e derrubava o lucro */
/* v8.6.13: quem pede salgado (qualquer prato que não é do tipo PF) pede um 2º item em `salgado` das vezes (salgado se pede
   de dois); sem isso, cada curso trocava PF de R$ 30 por salgado de R$ 8 e derrubava o lucro do dia */
const MAIS = { cozinha:0.4, salgado:0.8 };   // v8.6.9: o 2º item sai de pedePrato(..., true), pelos gostos do tipo, sem o PF
/* pontos de atendimento (v8.3.8): as ações da Bia não dão mais dinheiro, dão pontos (a nota da lanchonete virá
   deles). A corrente e a cor certa também viram pontos */
const PONTOS_ACAO = { sit:10, take:15, deliver:20, clear:10, coffee:5, juice:5, bill:20, cor:15, marmita:20, lote:20, doce:5, cafeEsp:5, drink:5, completa:30 };
/* v10, a refeição completa (pontos com `tempos`, só na carreira): bebida, entrada, prato principal e sobremesa. A entrada cozinha em `cook` do tempo e
   come em `eat` do tempo da refeição; cada coração perdido esperando um tempo tira `porCoracao` da nota dele; sem a confeitaria o cardápio do Gúgou
   perde `semSobremesa`, e sem o Anselmo no dia, `semBar`; `pts`: os pontos da refeição completa (as 4 coisas servidas) */
const TEMPOS = { entrada:{ cook:0.6, eat:0.5 }, porCoracao:1, semSobremesa:1, semBar:0.5, pts:30 };
/* o prato principal da refeição completa: da categoria PF (PF, PF vegetariano, parmegiana). Vegetariano: só sem carne (sem opção, o PF, e o grupo reclama);
   quem não é, troca o PF pelo vegetariano em VEG.pfTroca das vezes, como no pedePrato */
/* v12.5: o risoto da Lia está no cardápio do dia (curso de autor feito e a Lia trabalhando) */
function liaRisotoOn(game){ return game.mode === 'carreira' && game.liaAtiva && !!game.save.liaCursos && !!game.save.liaCursos.autor; }
function pedePrincipal(tipo, game, veg){
  let sab = pratosSabidos(game.cursos, game.ponto).filter(k => CARDAPIO[k].cat === 'pf');
  if (liaRisotoOn(game)) sab.push('liaRisoto');   // v12.5
  const fi = game.ponto && game.ponto.nivel >= 4 ? sab.filter(k => CARDAPIO[k].fino) : [];   // v10.2, a regra do prato fino: sabendo algum principal fino, só entre os finos
  if (fi.length) sab = fi;
  if (veg){ const v = sab.filter(k => !CARDAPIO[k].carne); return v.length ? pick(v) : pratoBase(game.ponto); }   // v12.7: sem opção, o prato de base do ponto
  const c = sab.filter(k => !CARDAPIO[k].pfv), k = c.length ? pick(c) : pratoBase(game.ponto);
  if (tecnicaDe(k) === 'pf' && !CARDAPIO[k].pfv && Math.random() < VEG.pfTroca){ const pv = sab.filter(x => CARDAPIO[x].pfv); if (pv.length) return pick(pv); }
  return k;
}

/* calçada (v7.5): o mundo vai de -CALCADA.w (a rua) até W; a espera fica lá fora, no lugar da fila de antes.
   Tela larga (v7.6): a tela tem TW px e mostra o mundo inteiro, sem rolar (Game.cam = CALCADA.w: onde o mundo
   começa na tela). No celular deitado (~2:1), tudo fica do mesmo tamanho de antes */
const CALCADA = { w:260 };
const TW = W + CALCADA.w;
/* lugares da espera, do 1º da fila ao último (v8.1.2): o 1º fica embaixo, perto da torneira, e quem chega depois
   fica acima dele, do lado da rua por onde chega. v8.6: um pouco mais juntos e mais para baixo (eram 436 a 178), para
   caber o balcão de retirada no alto da calçada */
const QUEUE = { x:-132, ys:[476, 396, 316, 236], max:4 };
/* v9.1: os lugares da espera seguem o ponto (ponto.espera: 4, 5 e 6). Muda o mesmo array no lugar, como as vagas de prato. Com 4 ficam como
   sempre; com 5 ou 6 o de baixo desce um pouco e o de cima continua em 236 (mais juntos). Até a v9 a 5ª vaga da área industrial não tinha posição */
function queueYsFor(n){
  QUEUE.ys.length = 0; QUEUE.max = n;
  for (let i = 0; i < n; i++) QUEUE.ys.push(n <= 4 ? 476 - 80 * i : Math.round(492 - i * (492 - 236) / (n - 1)));
}
/* fila de retirada (v8.6): os entregadores esperam em pé no alto da calçada, à esquerda do balcão de retirada (o 1º
   encostado nele); balcao: o tampo com a prateleira das marmitas (3 vagas: x de cada uma) */
const RETIRADA = { fila:[{ x:-114, y:160 }, { x:-160, y:160 }, { x:-206, y:160 }], balcao:{ x0:-92, x1:-14, y:112 }, vagas:[-76, -53, -30] };
const DOOR  = { x:-300, y:106 };                     // de onde a freguesia vem (e para onde vai): a rua, à esquerda (v10: no Terraço, a porta do elevador, ver doorFor)
function doorFor(ponto){ const t = ponto && ponto.id === 'terraco'; DOOR.x = t ? -230 : -300; DOOR.y = t ? 116 : 106; }
/* HUD na tela larga (v7.6): dia e lucro à esquerda, como antes; a fila de ações anda `fila` px e as mãos, a pausa e
   o som, `dir` px (para a direita) */
const HUDX = { fila:CALCADA.w / 2, dir:CALCADA.w };
const STATIONS = {
  drinks: { ap:{x:700,y:150}, rect:{x:620,y:92,w:60,h:50} },   // v9.5: o balcão de drinks do Anselmo, na parede do fundo (o ap fica no corredor à direita das mesas)
  espresso:{ ap:{x:744,y:350}, rect:{x:694,y:318,w:46,h:56} },   // v9.3: a máquina de espresso (curso do Joca), no chão ao lado da bancada do café, na mesma boca de atendimento
  order:  { ap:{x:744,y:150}, rect:{x:766,y:96, w:194,h:108} },
  marmj:  { ap:{x:700,y:150}, rect:{x:686,y:104,w:48,h:92} },   // v9.6.11: a mesinha das marmitas prontas (no lugar da geladeira); a Bia pega ali e leva ao entregador
  plates: { ap:{x:744,y:256}, rect:{x:766,y:206,w:194,h:98 } },
  coffee: { ap:{x:744,y:350}, rect:{x:766,y:306,w:97, h:88 } },
  juice:  { ap:{x:744,y:350}, rect:{x:863,y:306,w:97, h:88 } },
  sink:   { ap:{x:744,y:452}, rect:{x:766,y:396,w:194,h:140} },
  trash:  { ap:{x:684,y:520}, rect:{x:700,y:474,w:46,h:62 } },  // lixeira no chão, ao lado do balcão
  retirada:{ ap:{x:16,y:156}, rect:{x:-94,y:98,w:90,h:80 } },
  adiantar:{ ap:{x:744,y:150}, rect:{x:852,y:150,w:62,h:36} },  // o botãozinho de adiantar marmita (v8.6), na janela de pedidos  // balcão de retirada das marmitas (v8.6), na calçada, ao lado do portão (a Bia atende de dentro)
  doces:  { ap:{x:744,y:226}, rect:{ x:690, y:200, w:52, h:60 } },   // v9.2: a geladeirinha de doces (curso Confeitaria caseira), no chão logo abaixo da geladeira grande (o plano previa (690,92), onde já fica a geladeira)
  maquina:{ ap:{x:-26,y:498}, rect:{x:-110,y:452,w:62,h:84 } }  // bebida da espera (v7.5), na calçada: na Garagem, a torneira (v7.7)
};
/* v10.3: no Terraço a estação da bebida da espera (o carrinho de boas-vindas) fica no alto do foyer, onde nos outros pontos fica o balcão de retirada */
const MAQUINA_LUGAR = { padrao:{ ap:{x:-26,y:498}, rect:{x:-110,y:452,w:62,h:84} }, terraco:{ ap:{x:16,y:156}, rect:{x:-94,y:98,w:90,h:80} }, industrial:{ ap:{x:-72,y:520}, rect:{x:-60,y:450,w:52,h:86} } };   // v11.16.1: a jarra de suco da área industrial, fora do lugar 1 da espera
function maquinaLugarFor(ponto){ const l = ponto && ponto.bebida === 'coquetel' ? MAQUINA_LUGAR.terraco : ponto && ponto.bebida === 'suco' ? MAQUINA_LUGAR.industrial : MAQUINA_LUGAR.padrao; STATIONS.maquina.ap = l.ap; STATIONS.maquina.rect = l.rect; }
const PLATE_SLOTS = [ {x:806,y:270}, {x:848,y:270}, {x:890,y:270}, {x:932,y:270} ];
/* v9: o balcão de pratos tem as vagas do ponto (ponto.pratos): 4 na Garagem, 5 na área industrial, 6 na Avenida Brasil (mais juntas). Muda o mesmo array no lugar */
function plateSlotsFor(n){ PLATE_SLOTS.length = 0; for (let i = 0; i < n; i++) PLATE_SLOTS.push({ x:(n >= 6 ? 791 + 29 * i : n >= 5 ? 792 + 36 * i : 806 + 42 * i), y:270 }); }   // v9.1: 6 vagas na Avenida Brasil
/* v9.6.5: a fileira própria das marmitas na janela de PRONTOS (ponto.marmJanela vagas: 2, 3 e 3), acima da fileira dos pratos */
const MARMJ_SLOTS = [ {x:710,y:124}, {x:710,y:148}, {x:710,y:172} ];   // v9.6.11: na mesinha das marmitas (no lugar da geladeira), empilhadas
function marmJSlotsFor(n){ MARMJ_SLOTS.length = 0; for (let i = 0; i < n; i++) MARMJ_SLOTS.push({ x:710, y:124 + 24 * i }); }
const BOUNDS = { x0:16 - CALCADA.w, y0:112, x1:744, y1:528 };
const LAYOUT = { W, H, TW, HUDX, CALCADA, QUEUE, RETIRADA, DOOR, STATIONS, PLATE_SLOTS, MARMJ_SLOTS, BOUNDS };
/* ============================================================
   PONTOS (v7.4): o nível do salão é o ponto. Garagem, área industrial (v9) e Avenida Brasil (v9.1); o Terraço Suíça
   vem na etapa 4 do plano.
   nivel: o nível do salão (1 a 4); lugares: teto de lugares; area: onde as mesas podem ficar (a mesa inteira, com
   as cadeiras); espera: lugares lá fora (v7.5); assento: como se espera lá fora e
   bebida: o que se serve lá (v7.7; ver BEBIDA_ESPERA). Na Garagem, de pé e água da torneira. credito: o limite do
   empréstimo no banco (v8.3)
   ============================================================ */
const PONTOS = [
  { id:'garagem', nome:'Garagem da mãe da Bia', nivel:1, lugares:16, aluguel:0, mudanca:0, credito:1000, area:{ x0:196, y0:150, x1:684, y1:500 }, espera:4, assento:'pe', bebida:'agua', pratos:4, marmJanela:2, prateleira:2, vip:0, deixa:'a TV, o som e a torneira ficam' },   // traz/deixa: o que o ponto novo traz e o que fica para trás ao sair deste (texto do cartão Mudança, v9.1)
  // v9: a primeira mudança (a área é a da Garagem alargada em 36 px à esquerda: 20 lugares não cabiam na arrumação automática). tipos: os pesos do sorteio da clientela (no lugar do day.types); encomenda: a chance diária da encomenda do setor;
  // apito: o pico do meio do dia (as primeiras `max` turmas chegam juntas a partir de `quando` do turno, uma a cada `gap` s, avisadas `aviso` s antes);
  // patPressa: a paciência de quem vem sozinho ou em dupla; vip: a chance de VIP; metaF: o fator das metas (v9.6.1: 1,25 → 2,3 e 1,7 → 3,2); expertF (v9.6.1): o da expert, a 3ª estrela (sem ele, o metaF); prateleira: as vagas do balcão de retirada;
  // grupos: o fator dos grupos do dia (os 20 lugares já trazem +60% de movimento; sem ele, nem o bot afiado fechava o dia sem perder ninguém)
  { id:'industrial', nome:'Lanchonete na área industrial', nivel:2, lugares:20, aluguel:120, mudanca:800, credito:2000, area:{ x0:150, y0:150, x1:684, y1:500 }, espera:5, assento:'pe', bebida:'suco', pratos:5, marmJanela:3, prateleira:4,
    tipos:{ estudante:1, executiva:1, familia:0.5, vovos:0.7, entregador:2, turma:2, motorista:1 }, encomenda:0.6, apito:{ quando:0.45, max:3, gap:[8, 12], aviso:10 }, patPressa:0.85, vip:0.2, metaF:1.3, expertF:1.0, grupos:0.8,   // v12.7: metaF 2,3 → 1,5 e expertF 1,5 → 1,0 (os preços da lanchonete deixaram de ser ×1,5: PF R$ 45 → 34; metas em ~86%)
   
    traz:'a freguesia da fábrica e da estrada', deixa:'as TVs, o assento da espera e a jarra de suco ficam' },
  // v9.1: o 2º ponto novo (cap. 6 e 7). Sem apito, sem encomenda e sem patPressa: a turma, o motorista e a encomenda não vêm. vip: ×2 (restaurante atrai mais VIP)
  { id:'avenida', nome:'Restaurante na Avenida Brasil', nivel:3, lugares:24, aluguel:400, mudanca:2000, credito:4000, area:{ x0:40, y0:150, x1:684, y1:500 }, espera:6, assento:'pe', bebida:'saborizada', pratos:6, marmJanela:3, prateleira:4,
    tipos:{ estudante:0.5, executiva:2, familia:1.5, vovos:1, entregador:1, negocios:1.5 }, vip:2, metaF:2.5, expertF:3.4, grupos:0.7,   // v12.7: metaF 3,1 → 2,5 (metas em ~90%; o ganho do dia ficou ~6% abaixo)
      // v9.6.4: 3,2 e 3,8 → 3,0 e 3,6 (o VIP mais exigente deixou a Avenida abaixo do alvo)
    traz:'o almoço de negócios e mais VIPs', art:'o', deixa:'os sofás, as águas saborizadas e o couvert ficam' },
  // v10: o último ponto da escada (cap. 8 e 9). 20 lugares, aluguel R$ 1.000, cardápio ×2,5. Sem entregador (semRetirada), sem bebida da espera (bebida:null até a 4a-4) e com o casal;
  // tempos: a refeição completa (bebida, entrada, prato e sobremesa; ver TEMPOS)
  { id:'terraco', nome:'Terraço Suíça', nivel:4, lugares:20, aluguel:1200, mudanca:5000, credito:8000, area:{ x0:150, y0:150, x1:684, y1:500 }, espera:6, assento:'pe', bebida:'coquetel', pratos:6, marmJanela:2, prateleira:0,
    tipos:{ executiva:0.5, familia:1, vovos:1, negocios:1.5, casal:2 }, vip:2.5, metaF:18, expertF:13.5, grupos:0.5, tempos:true, semRetirada:true, exigente:true,   // v12.7 (medido em 19/11, 40 rodadas, equipe toda com o bot afiado): metaF 8 → 18 e expertF 6 → 13,5 (os pratos de R$ 72 a 108 dobraram o ganho do dia: R$ 3.370 → ~R$ 6.100; metas em ~93% e 3★ em ~80%, como a noite da estrela pede);   // v10.4 (medido em 11/11, 80 rodadas, equipe toda com JOCA=4 CONFEITARIA=1): cardápio 2,4 → 1,3 (o ganho sobre a Avenida era de R$ 2.800 por dia e foi a ~R$ 850), metaF 9 → 12 e expertF 6 → 8,5 (metas em ~90% e 3★ em ~60%);   // v10 (medido em 10/11, equipe toda com o bot afiado): grupos 0,45 → 0,50 (mesas vazias em 33% do turno), metaF 4 → 9 e expertF 5 → 6 (91% das metas e 3★ em 61%), aluguel 1.000 → 1.200 e cardápio 2,5 → 2,4 (o ganho sobre a Avenida de R$ 918 caiu para ~R$ 700)
   
    traz:'a refeição completa e a freguesia mais fina', art:'o' }
];
function pontoOf(id){ return PONTOS.find(p => p.id === id) || PONTOS[0]; }
/* ============================================================
   SALÃO (v7.4): as mesas (já com as cadeiras) são compradas uma a uma até o teto
   de lugares do ponto e arrumadas no editor da lojinha. Cada mesa fica a pelo
   menos `gap` px das outras e com caminho da Bia até ela; ao arrastar, encaixa
   numa grade de `grid` px. Os números seguem a ordem no salão (de cima para
   baixo, da esquerda para a direita). v12.11: a folga caiu de 46 para 30 e a área da Avenida ganhou o lado esquerdo (até o teto
   de lugares, qualquer mistura de mesas cabe na arrumação automática e no arrasto)
   ============================================================ */
const SALAO = { gap:30, grid:10, kit:[2,2,2,4], mesa2:150, mesa4:250, virar:100, venda:0.5,
  v6:{ chairs:16, chairPrice:60, tablePrice:300 } };   // v6: o salão da v6 à v7.3, para a devolução
const MESA = { top:50, bot:62 };                     // a mesa ocupa do centro 50 px para cima (cadeiras de trás) e 62 para baixo
function mesaPreco(seats){ return seats === 4 ? SALAO.mesa4 : SALAO.mesa2; }
/* retângulo da mesa no chão (obstáculo dos caminhos) */
function mesaBox(x, y, seats){ const hx = tableHalfW({ seats }); return { x0:x - hx, x1:x + hx, y0:y - MESA.top, y1:y + MESA.bot }; }
function salaoLugares(mesas){ return mesas.reduce((a, m) => a + m.seats, 0); }
/* por que a mesa i não pode ficar onde está ('' se pode): fora da área útil ou perto demais de outra */
function mesaProblema(mesas, i, ponto){
  const m = mesas[i], a = ponto.area, b = mesaBox(m.x, m.y, m.seats), G = SALAO.gap;
  if (b.x0 < a.x0 || b.x1 > a.x1 || b.y0 < a.y0 || b.y1 > a.y1) return 'Fora do salão.';
  for (let j = 0; j < mesas.length; j++){
    if (j === i) continue;
    const o = mesaBox(mesas[j].x, mesas[j].y, mesas[j].seats);
    if (b.x0 < o.x1 + G && o.x0 < b.x1 + G && b.y0 < o.y1 + G && o.y0 < b.y1 + G) return 'Perto demais de outra mesa.';
  }
  return '';
}
/* a Bia (do balcão) e a freguesia (da fila) chegam a um dos lados de cada mesa? Usa os obstáculos do arranjo
   e devolve os do salão de antes */
function salaoCaminho(mesas, ponto){
  const prev = OBST.slice();
  setObst(mesas.map(m => ({ cx:m.x, cy:m.y, seats:m.seats })), fixosDe(ponto));   // v10: com o piano do Terraço
  const from = [STATIONS.order.ap, { x:QUEUE.x, y:QUEUE.ys[0] }];
  const ok = mesas.every(m => tableApproach({ cx:m.x, cy:m.y, seats:m.seats }).some(p =>
    p.x >= BOUNDS.x0 && p.x <= BOUNDS.x1 && !inObst(p.x, p.y) && from.every(f => pathOk(f, p))));
  OBST.length = 0; prev.forEach(o => OBST.push(o));
  return ok;
}
/* o arranjo todo ('' se vale): de 1 mesa ao teto de lugares, cada uma no lugar e com caminho */
function salaoProblema(mesas, ponto){
  if (!mesas.length) return 'O salão precisa de pelo menos 1 mesa.';
  if (salaoLugares(mesas) > ponto.lugares) return 'Passa de ' + ponto.lugares + ' lugares.';
  for (let i = 0; i < mesas.length; i++){ const w = mesaProblema(mesas, i, ponto); if (w) return w; }
  return salaoCaminho(mesas, ponto) ? '' : 'A Bia não chega a todas as mesas.';
}
/* números das mesas: de cima para baixo (mesas a menos de meia mesa de altura contam na mesma fileira), da esquerda para a direita */
function salaoOrdena(mesas){
  const by = mesas.slice().sort((a, b) => a.y - b.y || a.x - b.x), out = [];
  let row = [], y0 = 0;
  const flush = () => { out.push.apply(out, row.sort((a, b) => a.x - b.x)); row = []; };
  by.forEach(m => { if (row.length && m.y - y0 >= (MESA.top + MESA.bot) / 2) flush(); if (!row.length) y0 = m.y; row.push(m); });
  flush();
  return out;
}
const snapG = v => Math.round(v / SALAO.grid) * SALAO.grid;
/* arrumação automática: fileiras que ocupam a área de cima a baixo. As mesas mantêm a ordem do salão (números) e
   são divididas em fileiras seguidas, com a fileira mais larga o mais curta possível; na fileira, espaçadas por
   igual. Arrumar de novo não muda nada. null se não cabem */
function salaoAuto(mesas, ponto){
  const a = ponto.area, G = SALAO.gap, S = SALAO.grid, hRow = MESA.top + MESA.bot, W0 = a.x1 - a.x0;
  const nRows = Math.max(1, Math.floor((a.y1 - a.y0 - 2 * S + G) / (hRow + G)));
  const yTop = a.y0 + S + MESA.top, yBot = a.y1 - S - MESA.bot;
  const ys = []; for (let r = 0; r < nRows; r++) ys.push(Math.floor((nRows > 1 ? yTop + (yBot - yTop) * r / (nRows - 1) : (yTop + yBot) / 2) / S) * S);
  let l = salaoOrdena(mesas); const wid = m => 2 * tableHalfW(m);
  const width = (i, j) => l.slice(i, j).reduce((s, m) => s + wid(m) + G + S, -G);   // com folga para o encaixe na grade
  // melhor divisão em até nRows fileiras seguidas (as mesas cabem em poucas fileiras: busca completa)
  let best = null, bestW = Infinity;
  const go = (i, r, cuts, mx) => {
    if (mx >= bestW) return;
    if (i === l.length){ best = cuts; bestW = mx; return; }
    if (r === nRows) return;
    for (let j = i + 1; j <= l.length; j++){ const w = width(i, j); if (w > W0) break; go(j, r + 1, cuts.concat([[i, j]]), Math.max(mx, w)); }
  };
  go(0, 0, [], 0);
  if (!best){ l = l.slice().sort((a, b) => b.seats - a.seats); go(0, 0, [], 0); }   // v12.14.1: não coube na ordem do salão: as de 4 primeiro
  if (!best) return null;
  const out = [];
  best.forEach((c, r) => {
    const row = l.slice(c[0], c[1]), k = row.length;
    const free = W0 - row.reduce((s, m) => s + wid(m), 0);
    let gap = Math.max(free / k, G + S);
    if (gap * (k - 1) > free - k * S) gap = G;
    let x = a.x0 + Math.max(0, (free - gap * (k - 1)) / 2 - k * S / 2), right = 0;
    const xs = row.map(m => { const hx = tableHalfW(m), cx = Math.ceil((x + hx) / S) * S; x = cx + hx + gap; right = cx + hx; return cx; });
    const shift = right > a.x1 ? Math.ceil((right - a.x1) / S) * S : 0;
    row.forEach((m, i) => out.push(Object.assign({}, m, { x:xs[i] - shift, y:ys[best.length === 1 ? 0 : r] })));
  });
  const res = salaoOrdena(out);
  return salaoProblema(res, ponto) ? null : res;
}
/* primeiro lugar livre para uma mesa nova de `seats` lugares: primeiro nas fileiras que já existem, depois em
   qualquer altura (de cima para baixo, da esquerda para a direita); null se não há */
function salaoVaga(mesas, seats, ponto){
  const a = ponto.area, S = SALAO.grid, hx = tableHalfW({ seats });
  const ys = mesas.map(m => m.y).filter((y, i, l) => l.indexOf(y) === i).sort((p, q) => p - q);
  for (let y = Math.ceil((a.y0 + MESA.top) / S) * S; y + MESA.bot <= a.y1; y += S) if (ys.indexOf(y) < 0) ys.push(y);
  for (const y of ys){
    for (let x = Math.ceil((a.x0 + hx) / S) * S; x + hx <= a.x1; x += S){
      const l = mesas.concat([{ x, y, seats }]);
      if (!mesaProblema(l, l.length - 1, ponto) && salaoCaminho(l, ponto)) return { x, y };
    }
  }
  return null;
}
/* lugar válido mais perto de (x, y) para a mesa i (ao virar mesa de 4 ou ao soltar perto); null se não há */
function salaoPerto(mesas, i, ponto){
  const m = mesas[i], S = SALAO.grid;
  for (let d = 0; d <= 30; d++){
    for (let dy = -d; dy <= d; dy++) for (let dx = -d; dx <= d; dx++){
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== d) continue;
      const l = mesas.slice(); l[i] = Object.assign({}, m, { x:m.x + dx * S, y:m.y + dy * S });
      if (!mesaProblema(l, i, ponto) && salaoCaminho(l, ponto)) return l;
    }
  }
  return null;
}
/* v12.11: a mesa `m` (a do salão de índice `i`, ou uma do estoque, com i = -1) solta em (x, y): as mesas que ficam no caminho
   saem e voltam uma a uma, na ordem do salão, no lugar livre mais perto de onde estavam (salaoPerto), sem empurrar nenhuma
   outra; a que não acha lugar vai para o estoque (sem a marca da Cami). Devolve { mesas, est, movidas, ids } (o salão novo; as
   mesas que vão para o estoque; quantas se deslocaram no salão; os índices, em `mesas`, de todas as que saíram do lugar) ou { why } */
function salaoTroca(mesas, i, m, x, y, ponto){
  const base = mesas.filter((_, k) => k !== i), solta = Object.assign({}, m, { x, y }), G = SALAO.gap;
  const fora = mesaProblema([solta], 0, ponto);
  if (fora) return { why:fora };
  const b = mesaBox(x, y, m.seats), ids = [];
  const noCaminho = base.filter(o => { const q = mesaBox(o.x, o.y, o.seats); return b.x0 < q.x1 + G && q.x0 < b.x1 + G && b.y0 < q.y1 + G && q.y0 < b.y1 + G; });
  if (!noCaminho.length){
    const l = base.concat([solta]), why = salaoProblema(l, ponto);
    return why ? { why } : { mesas:l, est:[], movidas:0, ids };
  }
  noCaminho.forEach(o => ids.push(mesas.indexOf(o)));
  const resto = base.filter(o => noCaminho.indexOf(o) < 0), ordem = salaoOrdena(noCaminho);
  let l = resto.concat([solta]), est = [], movidas = 0, why = salaoProblema(l, ponto);
  if (why) return { why };   // a mesa solta sozinha já tapa o caminho da Bia ou passa do teto
  ordem.forEach(o => {
    const t = l.concat([o]), r = salaoPerto(t, t.length - 1, ponto);
    if (r){ l = r; movidas++; } else est.push(o);
  });
  if (salaoProblema(l, ponto)){   // o arranjo final ainda tem problema: todas as deslocadas vão para o estoque
    l = resto.concat([solta]); est = ordem; movidas = 0;
  }
  return { mesas:l, est:est.map(o => Object.assign({ seats:o.seats, c:o.c }, o.t ? { t:1 } : {})), movidas, ids };
}
/* cor da cadeira de uma mesa nova: a menos usada no salão */
function salaoCor(mesas){
  const n = [0, 0, 0, 0]; mesas.forEach(m => n[m.c]++);
  return n.indexOf(Math.min.apply(null, n));
}
function salaoKit(ponto){ return salaoAuto(SALAO.kit.map((seats, c) => ({ x:0, y:0, seats, c:c % 4 })), ponto); }
/* save do salão: { ponto, mesas:[{ x, y, seats, c, t? }], estoque:[{ seats, c, t? }] } (t: a toalha, v8.6.5). O estoque (v8.3.5) guarda mesas
   fora do salão: não abrem no dia nem pagam luz e gás, mas contam no teto de lugares. Mesa estragada sai; passou
   do teto, saem as do estoque e depois as últimas do salão; arranjo inválido vira o automático (e, se nem assim,
   o kit inicial) */
function normSalao(s){
  s = (s && typeof s === 'object') ? s : {};
  const ponto = pontoOf(s.ponto);
  const lista = l => (Array.isArray(l) ? l : []).filter(m => m && typeof m === 'object' && (+m.seats === 2 || +m.seats === 4))
    .map((m, i) => Object.assign({ x:Math.round(+m.x) || 0, y:Math.round(+m.y) || 0, seats:+m.seats, c:(+m.c >= 0 && +m.c <= 3) ? Math.round(+m.c) : i % 4 }, m.t ? { t:1 } : {}, m.cami ? { cami:1 } : {}));
  let mesas = lista(s.mesas);
  { let n = 0; mesas.forEach(m => { if (m.cami && ++n > CAMI_MESAS_MAX) delete m.cami; }); }   // v9.6: até CAMI_MESAS_MAX mesas da Cami
  const estoque = lista(s.estoque).map(m => Object.assign({ seats:m.seats, c:m.c }, m.t ? { t:1 } : {})), tot = () => salaoLugares(mesas) + salaoLugares(estoque);
  while (tot() > ponto.lugares && estoque.length) estoque.pop();
  while (salaoLugares(mesas) > ponto.lugares) mesas.pop();
  mesas = salaoOrdena(mesas);
  if (!mesas.length && estoque.length) mesas = salaoAuto([estoque.shift()], ponto) || [];
  if (!mesas.length) mesas = salaoKit(ponto);
  else if (salaoProblema(mesas, ponto)) mesas = salaoAuto(mesas, ponto) || salaoKit(ponto);
  while (tot() > ponto.lugares) estoque.pop();
  return { ponto:ponto.id, mesas, estoque };
}
/* salão da v6 à v7.3 (cadeiras e mesas numa planta fixa): o que o jogador gastou nele, para devolver */
function salaoDevolucao(s){
  if (!s || typeof s !== 'object' || Array.isArray(s.mesas) || !('chairs' in s || 'seats' in s)) return 0;
  const V = SALAO.v6, mesas = clamp(Math.round(+s.mesas) || 0, 0, 2);
  const pares = clamp(Math.floor(((Math.round(+s.chairs) || 0) - V.chairs - 2 * mesas) / 2), 0, 4);
  return mesas * V.tablePrice + pares * V.chairPrice;
}
/* Turno sem fim (v7.4): salão fixo de 6 mesas e 16 lugares (o de antes), igual para todo mundo no ranking */
const SALAO_SEMFIM = [2,2,2,4,2,4];
/* ============================================================
   DECORAÇÃO (v8.6.5, pedido do usuário): enfeites da Garagem, comprados na aba Decoração da lojinha, à vontade.
   Desde a v8.6.6, contam no Ambiente do Gúgou (AVAL.amb: planta, rosa e toalha).
   - plantas: as espadas-de-são-jorge da calçada (da v7.7, que vinham de graça) e a samambaia na parede;
   - cantinho da Rosa: a foto da mãe da Bia, o quadro de giz com o prato do dia e a plaquinha "Comida é afeto".
   Comprado, o enfeite pode ser guardado e posto de volta de graça: save.decor[id] = 1 (à mostra) ou 0 (guardado).
   A toalha xadrez (com o porta-guardanapo e a florzinha) é de cada mesa: { t:1 } na mesa do salão ou do estoque,
   vai junto quando a mesa muda de lugar e some quando ela é vendida
   ============================================================ */
const DECOR = [
  { id:'espada',    grupo:'plantas', name:'Espada-de-são-jorge', fam:'simples', lux:1 },
  { id:'lata',      grupo:'plantas', name:'Temperos na lata', fam:'simples', lux:1 },
  { id:'samambaia', grupo:'plantas', name:'Samambaia', fam:'simples', lux:1 },
  // v9, só a partir da área industrial: as plantas da calçada (+0,1 cada no Ambiente)
  { id:'violeta',   grupo:'plantas', name:'Cactos', nivel:2, amb:0.1, fam:'simples', lux:1 },
  { id:'anturio',   grupo:'plantas', name:'Antúrio', nivel:2, amb:0.1, fam:'simples', lux:1 },
  { id:'pendente',  grupo:'plantas', name:'Jiboia pendurada', nivel:2, amb:0.1, fam:'simples', lux:1 },
  // v9.1, só na Avenida Brasil: as flores da calçada (+0,15 cada no Ambiente)
  { id:'tulipa',    grupo:'plantas', name:'Tulipas', nivel:3, amb:0.15, fam:'fina', lux:1 },
  { id:'copo',      grupo:'plantas', name:'Copos-de-leite', nivel:3, amb:0.15, fam:'fina', lux:1 },
  { id:'orquidea',  grupo:'plantas', name:'Orquídeas', nivel:3, amb:0.15, fam:'fina', lux:1 },
  // v10.4, só no Terraço: as flores finas do foyer (+0,2 cada no Ambiente)
  { id:'ikebana',   grupo:'plantas', name:'Ikebana',  nivel:4, amb:0.2, fam:'fina', lux:1 },
  { id:'orqArranjo', grupo:'plantas', name:'Bonsai', nivel:4, amb:0.2, fam:'fina', lux:1 },
  { id:'campo',     grupo:'plantas', name:'Flores do campo',  nivel:4, amb:0.2, fam:'fina', lux:1 },
  { id:'foto',      grupo:'rosa',    name:'Foto da dona Rosa', lux:1 },
  { id:'giz',       grupo:'rosa',    name:'Quadro de giz', fam:'simples', lux:1 },
  { id:'placa',     grupo:'rosa',    name:'Plaquinha', fam:'simples', lux:1 },
  // v10.7, os enfeites do luxo (2 pontos cada; à venda do ponto do `nivel` em diante)
  { id:'pisca',     grupo:'enfeites', name:'Pisca-pisca',   nivel:1, fam:'simples', lux:2 },
  { id:'chita',     grupo:'enfeites', name:'Cortina de chita',   nivel:1, fam:'simples', lux:2 },
  { id:'luminaria', grupo:'enfeites', name:'Luminárias de fábrica', nivel:2, fam:'simples', lux:2 },
  { id:'quadros',   grupo:'enfeites', name:'Quadros de artista',  nivel:3, fam:'fina', lux:3 },
  { id:'lustre',    grupo:'enfeites', name:'Lustre de cristal', nivel:4, fam:'fina', lux:3 },
  // v12.9, só na Avenida e no Terraço: a família fina (a regra de quem vale em cada ponto é da v12.9.1)
  { id:'espelho',   grupo:'enfeites', name:'Espelho de moldura',  nivel:3, fam:'fina', lux:2 },
  { id:'palmeira',  grupo:'plantas',  name:'Palmeiras na entrada', nivel:3, fam:'fina', lux:2 },
  { id:'vinhos',    grupo:'enfeites', name:'Estante de vinhos',  nivel:3, fam:'fina', lux:2 },
  { id:'cortina',   grupo:'enfeites', name:'Cortinas de linho',  nivel:3, fam:'fina', lux:3 },
  { id:'arandela',  grupo:'enfeites', name:'Arandelas',  nivel:3, fam:'fina', lux:3 }
];
const DECOR_GRUPOS = [
  { id:'plantas', nome:'Plantas' },
  { id:'rosa',    nome:'Cantinho da Rosa' },
  { id:'enfeites', nome:'Enfeites' }   // v10.7
];
const TOALHA = { cost:12, devolve:0.5 };   // por mesa; v12.8.4: ao comprar as toalhas de linho, o enfeite das mesas sai e volta pela metade (devolve)
/* v11.16.1: o upgrade da mesa (id interno 'toalha', campo t) é o enfeite da mesa e muda com o ponto: só o desenho e o nome */
const ENFEITE_MESA = {
  garagem:{ nome:'Toalha xadrez', elogio:'A toalha xadrez dá um charme!' },
  industrial:{ nome:'Violeta', elogio:'A violeta na mesa é um charme!' },
  avenida:{ nome:'Galheteiro', elogio:'Azeite e vinagre na mesa: que capricho!' },
  terraco:{ nome:'Vela', elogio:'A vela na mesa deixa tudo mais aconchegante!' }
};
function enfeiteDe(pid){ return ENFEITE_MESA[pid] || ENFEITE_MESA.garagem; }
function enfeiteMesa(g){ return enfeiteDe(g && g.ponto && g.ponto.id); }
function decorOf(id){ return DECOR.find(d => d.id === id); }
/* v12.9.1: duas famílias de enfeite. A simples (`fam:'simples'`, nível 1 e 2) é da Garagem e da área industrial; a fina (`fam:'fina'`, nível 3 e 4), da Avenida e do Terraço; a foto da dona Rosa
   não tem família e vale nos quatro pontos. O preço vem do luxo do enfeite e do ponto em que se compra (índice = nível do ponto − 1); na mudança para a Avenida, os simples saem por DECOR_VENDA do preço */
const DECOR_PRECO = { 1:[15, 30, 60, 150], 2:[30, 180, 200, 600], 3:[0, 0, 450, 1500] };
const DECOR_VENDA = 0.5;
function decorNv(p){ return p && typeof p === 'object' ? (p.nivel || 1) : (+p || 1); }
function decorCombina(d, p){
  const nv = decorNv(p);
  if (!d || (d.nivel || 1) > nv) return false;
  return !d.fam || (d.fam === 'simples' ? nv <= 2 : nv >= 3);
}
function decorPreco(d, p){ const l = DECOR_PRECO[d.lux]; return l ? l[clamp(decorNv(p), 1, 4) - 1] : 0; }
/* o que a mudança para a Avenida (ou o save antigo lá) faz com os enfeites simples: { ids (os que saem), v (o que volta ao dinheiro) }; `semEspada`: a espada da dona Cida (do Modo História) sai sem entrar na conta */
function decorSimplesVenda(decor, semEspada){
  const ids = [], soma = Object.keys(decor || {}).reduce((a, id) => {
    const d = decorOf(id); if (!d || d.fam !== 'simples') return a;
    ids.push(id); return a + (semEspada && id === 'espada' ? 0 : DECOR_PRECO[d.lux][(d.nivel || 1) - 1]);
  }, 0);
  return { ids, v:Math.round(soma * DECOR_VENDA) };
}
/* save.decor: { id: 1 à mostra, 0 guardado }; só os enfeites que existem */
function normDecor(d){
  const out = {};
  if (d && typeof d === 'object') DECOR.forEach(x => { if (x.id in d) out[x.id] = d[x.id] ? 1 : 0; });
  return out;
}
/* o enfeite id está à mostra no jogo g? (no menu e na Missão zero, o save do jogo) */
function decorOn(g, id){ return !!(g && g.save && g.save.decor && g.save.decor[id]); }

/* ============================================================
   NÍVEL DE LUXO (v10.7): 0 a 5, em cinco barras (pontos inteiros, `tot` de 0 a 100; nível = tot ÷ 20, no máximo 5). Não vai no save:
   é calculado na hora, de tudo o que está comprado e à mostra.
   - end (máx. 40): o endereço, pelo `nivel` do ponto (LUXO.endereco);
   - dec (máx. 25): cada enfeite à mostra vale o seu `lux` (DECOR: os antigos 1, os novos 2);
   - mov (máx. 20): a toalha xadrez (3 × mesas com toalha ÷ mesas), os degraus do jogo de mesas (MOVEIS), o assento da espera e a louça fina;
   - amb (máx. 10): o que está ligado no ponto (TV e som, TVs, couvert, música ao vivo);
   - fama (máx. 5): a divulgação do dia (0 a 2) e a nota do Gúgou (0 a 3, pela fração do teto do ponto).
   Mais luxo traz mais VIPs (LUXO.vip por nível), exigentes na Avenida (LUXO.exigAv, do nível 3) e a nota de Ambiente do Gúgou
   (`pede`: os pontos que dão o Ambiente cheio, por nível do ponto)
   ============================================================ */
const LUXO = {
  endereco:[0, 10, 20, 40], pede:[20, 40, 60, 90], vip:0.1, exigAv:0.25, passo:20, nomes:['Endereço', 'Decoração', 'Móveis', 'Ambiente', 'Fama'], max:[40, 25, 20, 10, 5],
  assento:{ cadeira:1, banco:2, sofa:2, poltrona:3 }, louca:3, toalha:3, divulga:{ boca:0, panfleto:1, redes:2 }, nota:3, ambMax:3,
  luz:2, tv:2, som:2, tvs:[0, 3, 5], couvert:7, musica:[0, 8, 10], estrela:1   // v10.10: cada estrela do Michelzão vale 1 ponto de Fama
};
/* o jogo de mesas: uma escada (cada degrau só depois do anterior); save.moveis = { madeira, acolch, linho, marmore } (0 ou 1) */
const MOVEIS = [
  { id:'madeira', name:'Mesas de madeira',     cost:200,  nivel:1, lux:3 },
  { id:'acolch',  name:'Cadeiras acolchoadas', cost:350,  nivel:2, lux:2 },
  { id:'linho',   name:'Toalhas de linho',     cost:600,  nivel:3, lux:2 },
  { id:'marmore', name:'Mesas de mármore',     cost:2000, nivel:4, lux:4 }
];
function normMoveis(m){
  const out = {}; let ant = true;
  MOVEIS.forEach(x => { const v = !!(m && typeof m === 'object' && m[x.id]) && ant; out[x.id] = v ? 1 : 0; ant = v; });
  return out;
}
/* o degrau mais alto do jogo de mesas (0 = nenhum, 1 a 4) */
function movelNivel(g){ const m = g && g.save && g.save.moveis; let n = 0; if (m) MOVEIS.forEach((x, i) => { if (m[x.id]) n = i + 1; }); return n; }
function luxoPts(g){
  const sv = g.save, pn = clamp(((g.ponto || PONTOS[0]).nivel || 1), 1, 4), eq = sv.equipe || {}, up = g.up || {};
  const end = LUXO.endereco[pn - 1];
  const dec = DECOR.reduce((a, d) => a + (decorOn(g, d.id) ? (d.lux || 0) : 0), 0);
  const mesas = (sv.salao && sv.salao.mesas) || [], mt = mesas.filter(m => m.t).length;
  const linho = !!(sv.moveis && sv.moveis.linho);
  let mov = linho ? LUXO.toalha : mesas.length ? Math.round(LUXO.toalha * mt / mesas.length) : 0;
  MOVEIS.forEach(x => { if (sv.moveis && sv.moveis[x.id]) mov += x.lux; });
  if (up.assento) mov += LUXO.assento[up.assento] || 0;
  if (up.louca) mov += LUXO.louca;
  const amb = (up.luzJantar ? LUXO.luz : 0) + (eq.tv ? LUXO.tv : 0) + (eq.som ? LUXO.som : 0) + (up.tvs ? LUXO.tvs[eq.tvs || 0] || 0 : 0) + (eq.couvert ? LUXO.couvert : 0) + (LUXO.musica[eq.musica || 0] || 0);
  const ge = avalGeral(sv.aval || []);
  const fama = (g.div ? LUXO.divulga[g.div.id] || 0 : 0) + (ge ? Math.round(LUXO.nota * clamp(avalFrac(ge.nota, avalTeto(g.ponto)), 0, 1)) : 0) + (sv.guia ? LUXO.estrela * (sv.guia.est || 0) : 0);
  const o = { end, dec, mov: Math.min(mov, LUXO.max[2]), amb: Math.min(amb, LUXO.max[3]), fama: Math.min(fama, LUXO.max[4]) };
  o.dec = Math.min(o.dec, LUXO.max[1]);
  o.tot = o.end + o.dec + o.mov + o.amb + o.fama;
  return o;
}
/* o nível forçado no modo dev (DEV.forca.luxo = 0 a 5), ou -1 */
function luxoForca(){ const f = DEV.on ? DEV.forca.luxo : undefined; return typeof f === 'number' && f >= 0 && f <= 5 ? f : -1; }
/* os pontos de luxo que valem agora: os de verdade, ou o nível forçado × 20 */
function luxoTot(g){ const f = luxoForca(); return f >= 0 ? f * LUXO.passo : luxoPts(g).tot; }
/* o nível de luxo (0 a 5); fora da carreira, 0 */
function luxoNivel(g){ if (g.mode !== 'carreira') return 0; return Math.min(5, Math.floor(luxoTot(g) / LUXO.passo)); }

/* gorjeta pelos corações na hora da conta (v8.3.8; antes, com 5 corações a conta saía 50% maior): no máximo +10%;
   com 1 ou 2 o grupo reclama e ganha desconto */
const GORJETA = [0, -0.2, -0.1, 0, 0.05, 0.1];
const PAT = { queue:7, wantOrder:6, ordered:9, wantBill:7, retirada:9 };   // segundos por coração (base); retirada (v8.6): o entregador no balcão
/* jogo justo (v7.1): sem mesa livre onde o grupo caiba, a paciência na fila corre mais devagar (ritmo; 0,4 até a v7.4)
   e, na carreira, não passa de 1 coração com metade da paciência dele (piso). Mesa suja conta como
   mesa que serve (é só recolher a louça). No Turno sem fim vale o ritmo, mas não o piso */
const FILA_JUSTA = { ritmo:0.6, piso:0.5 };
/* porta que respeita a lotação (v7.1, carreira): com todas as mesas ocupadas e 3 ou mais grupos na fila,
   a próxima chegada espera (até `max` s cada uma; no total, até `total` do tempo do dia). O total de
   grupos do dia não muda, só o ritmo */
const PORTA = { fila:3, max:8, total:0.2 };
/* v9.6.4: a porta fecha quando o relógio zera (quem está na espera vai embora sem multa; quem está nas mesas e no balcão termina);
   `max`: passados tantos segundos do relógio zerado, quem ainda estiver no salão vai embora de qualquer jeito */
const FECHA = { max:60 };

/* o gosto de cada tipo está em GOSTOS (v8.6.9); mais: chance de cada pessoa pedir um 2º item (v8.3.8);
   tip: gorjeta a mais, em fração da conta */
const CUSTOMER_TYPES = {
  estudante:  { label:'Estudante',   pat:1.0,  eat:[4.5,6.5], read:[3,4.5], size:[1,2], mais:0.3, tip:0 },
  executiva:  { label:'Executiva',   pat:0.65, eat:[5,7],     read:[3,4],   size:[1,1], mais:0.1, tip:0.1 },
  familia:    { label:'Família',     pat:0.95, eat:[7,9],     read:[5,6],   size:[3,4], mais:0.35,  tip:0 },
  vovos:      { label:'Vovô e vovó', pat:1.8,  eat:[8,9],     read:[4,6],   size:[2,2], mais:0.25,  tip:0 },
  entregador: { label:'Entregador',  pat:0.5,  eat:[3.5,5],   read:[3,3.5], size:[1,1], mais:0.1, tip:0, retira:true },
  // v9, só na área industrial (PONTOS[1].tipos): a turma da fábrica (o apito), o motorista de caminhão (pede o cafezinho no fim) e a
  // encomenda do setor (uma pessoa que busca `lote` marmitas na fila de retirada, sem Efood)
  turma:      { label:'Turma da fábrica',      pat:0.8, eat:[4,5.5], read:[3,4], size:[3,4], mais:0.15, tip:0, ind:true },
  motorista:  { label:'Motorista de caminhão', pat:1.4, eat:[6,8],   read:[3,4], size:[1,1], mais:0.6,  tip:0.1, pedeCafe:0.8, cafeTip:0.05, ind:true },
  encomenda:  { label:'Encomenda do setor',    pat:2,   eat:[3.5,5], read:[3,3.5], size:[1,1], mais:0, tip:0.1, retira:true, lote:[4, 6], efood:0, ind:true },
  // v9.1, só na Avenida Brasil (PONTOS[2].tipos): o almoço de negócios (3 ou 4 colegas de blazer ou camisa social; vale o vegetariano; não é VIP)
  negocios:   { label:'Almoço de negócios',    pat:0.8, eat:[7,9],   read:[4,5], size:[3,4], mais:0.2, tip:0.15 },
  // v10, só no Terraço Suíça (PONTOS[3].tipos): o casal da data especial (duas pessoas adultas de roupa de sair; sem pressa e com gorjeta boa)
  casal:      { label:'Casal',                 pat:1.3, eat:[8,10],  read:[4,5.5], size:[2,2], mais:0.2, tip:0.15 }
};
/* cliente VIP: modificador de grupo (qualquer tipo menos entregador). Fura a fila, tem menos
   paciência, paga gorjeta extra e dá bônus se sair com 5 corações; bravo, a multa dobra. */
/* ============================================================
   EQUIPE (v5): a folha do dia fica reservada ao abrir a lanchonete e é paga
   no fim do dia (v8.2.2); sem dinheiro para pagar, o funcionário não trabalha naquele dia
   ============================================================ */
const STAFF = {
  // Tonhão: cozinha mais rápido (cook = fator do tempo), mais pratos caprichados (crit) e,
  // com aumento, lava 1 pilha da pia a cada `wash` segundos
  // v8.8 (v12.10: sem experiência; o nível ao alcance vem dos cursos do ponto, ver tonhaoNivelAlc): com o nível ao alcance ele fica pronto para subir e o aumento
  // de salário consolida o nível. Só a falta de dinheiro para a folha o derruba (folhaCorta)
  // v10.5: o `pay` é a diária inteira do nível (50 · 65 · 80 · 100 · 120; antes era só o aumento: 0 · 15 · 20 · 25 · 30), perto de 80% do que o cargo custa de verdade
  // v12.10: 9 níveis (0 a 8): dois por ponto (o ímpar com os básicos dos cursos do ponto, o par com os avançados; ver tonhaoNivelAlc); o aumento só consolida o nível
  tonhao:  { levels:[ { slots:3, cook:1, crit:0.05, wash:0, pay:50 }, { slots:3, cook:0.92, crit:0.08, wash:0, pay:58 }, { slots:3, cook:0.85, crit:0.11, wash:0, pay:66 },
                      { slots:3, cook:0.78, crit:0.15, wash:7, pay:76 }, { slots:3, cook:0.71, crit:0.19, wash:5.5, pay:86 }, { slots:3, cook:0.64, crit:0.24, wash:4.5, pay:98 },
                      { slots:3, cook:0.57, crit:0.29, wash:3.5, pay:112 }, { slots:3, cook:0.51, crit:0.34, wash:3, pay:130 }, { slots:3, cook:0.45, crit:0.40, wash:2.5, pay:160 } ] },
  // Dani (v8.7): entra no cap. 2 como aprendiz (nível 1; v10.5: ajuda de custo de R$ 15/dia); os níveis 2 a 4 são os aumentos da lojinha; os cursos de confeitaria dela dão a diária do degrau (DANI_CURSOS.pay, diariaDani)
  // v8.9: o nível também é experiência (xp: o trabalho dela e os cursos, ver DANI_XP); o aumento só consolida o nível
  dani:    { levels:[ null, { speed:0.4, tasks:1, pay:15, xp:0 }, { speed:0.5, tasks:2, pay:25, xp:4 }, { speed:0.65, tasks:2, pay:32, xp:8 }, { speed:0.8, tasks:3, pay:40, xp:13 } ] },
  // Joca (v9.2): o conhecido da Dani; entra na área industrial no nível 2 (R$ 65/dia desde a v10.5) e sobe até o 4, como ela; faz o básico da casa
  joca:    { levels:[ null, null, { speed:0.5, tasks:2, pay:65, xp:0 }, { speed:0.65, tasks:2, pay:78, xp:6 }, { speed:0.8, tasks:3, pay:90, xp:12 } ] },
  // Cami (v9.3): garçonete de rodízio que o Joca indica; entra na Avenida já rápida e fica com o básico. Sobe só por curso (CAMI_CURSOS)
  cami:    { levels:[ null, { speed:0.9, tasks:3, pay:95 }, { speed:1.1, tasks:4, pay:115 }, { speed:1.25, tasks:4, pay:135, mesas:true }, { speed:1.35, tasks:4, pay:160, mesas:true, drinks:true }, { speed:1.35, tasks:4, pay:200, mesas:true, drinks:true, gerente:true } ] },   // v10.3: o nível 4 (curso de salão, só no Terraço); v10.8: o 5 (gerência); v12.15: mesas = pratos das mesas dela, drinks = os drinks delas, gerente = a porta
  // Anselmo (v9.5): coqueteleiro, só na Avenida; entra já no nível 2 (R$ 105/dia desde a v10.5), não faz tarefas da lista; o nível 3 vem dos cursos do Terraço (4a)
  anselmo: { levels:[ null, null, { speed:0.8, pay:105, xp:0 }, { speed:1.0, pay:150, xp:0 } ] },
  // Lia (v10.2): ajudante de cozinha, só no Terraço; com ela no dia todo pedido da cozinha leva `cook` × o tempo. Contratar é definitivo.
  // v12.5: por nível (equipe.lia 0 a 3: 1 + cursos feitos, como a Cami): 2 (Chefe de praça) cuida das entradas na praça dela, 3 (Cozinha de autor) faz o Risoto de feijão-manteiguinha
  lia:     { levels:[ null, { cook:0.85, pay:80 }, { cook:0.75, pay:100, praca:true }, { cook:0.75, pay:120, praca:true, autor:true } ] },
  // couvert artístico: só do nível 3 do salão em diante (Avenida Brasil, etapa 3 do plano)
  couvert: { pay:200, fee:8, effect:0.2, feeCut:0.5, nivel:3 },
  // ambiente da Garagem (v7.4.3): TV e som ligados o dia todo; o custo é a conta de luz (pay) e entra na folha
  tv:      { pay:3, effect:0.05 },
  som:     { pay:2, effect:0.05 }
};
/* v9, área industrial: as 3 televisões com sertanejo (instalar uma vez; depois, por dia: 0 desligadas, 1 com anúncios, 2 sem anúncios),
   o fogão industrial, a espera sentada e a jarra de suco (a melhoria `maquina` do ponto). Quem usa o quê: nivel === 2 */
const INDUSTRIAL = {
  tvs:{ instalar:120, modos:[ null, { nome:'com anúncios', pay:9, effect:0.1 }, { nome:'sem anúncios', pay:29, effect:0.15 } ] },
  fogao:{ cost:400, emerg:160, fator:0.5, slots:1 },
  // v12.8.4: uma escada: as cadeirinhas e, acima, os banquinhos (mais paciência e mais luxo); quem tem as cadeirinhas paga só a `troca` (90 menos 3/4 de 60) e não volta ao plástico
  assento:{ cadeira:{ nome:'Cadeirinhas de plástico', cost:60, slow:0.15 }, banco:{ nome:'Banquinhos de madeira', cost:90, troca:45, slow:0.2 } }
};
function tvsModo(eq){ return INDUSTRIAL.tvs.modos[eq && eq.tvs] || null; }
/* v9.1, Avenida Brasil: os sofás da espera (o assento `up.assento = 'sofa'`; compra única; quem espera sentado nele perde a paciência
   `slow` mais devagar). O couvert artístico (STAFF.couvert) e as flores (DECOR nivel:3) também são só daqui para cima */
const AVENIDA = { sofa:{ nome:'Sofás com almofadas', cost:250, slow:0.25 } };
/* quanto a espera sentada alivia a paciência: o sofá da Avenida 25%, a cadeirinha da área industrial 15% e o banquinho 20% (v12.8.4) */
/* v10, Terraço Suíça: o foyer (a calçada do andar) com poltronas de veludo (compra única, `up.assento = 'poltrona'`; a espera 35% mais devagar) e o piano de cauda que
   já vem com o ponto: obstáculo fixo dos caminhos (fora da área das mesas; quem toca chega na 4a-5) */
const TERRACO = { poltrona:{ nome:'Poltronas do foyer', cost:600, slow:0.35 }, piano:{ x0:28, y0:404, x1:148, y1:520 },
  /* v10.4: a música ao vivo (equipe.musica: 0 sem, 1 trio de cordas, 2 pianista; só no Terraço): effect = a paciência nas mesas cai tanto mais devagar; amb = soma no Ambiente do Gúgou; piano = a afinação por dia */
  musica:[ null, { nome:'Trio de cordas', pay:500, effect:0.35, amb:1, rodada:{ chance:0.7, valor:0.2 } }, { nome:'Pianista', pay:300, piano:5, effect:0.25, amb:1.5, rodada:{ chance:0.5, valor:0.2 } } ] };
function musicaDe(eq){ return TERRACO.musica[eq && eq.musica] || null; }
function musicaPay(m){ return m ? m.pay + (m.piano || 0) : 0; }
function musicaOk(ponto){ return (ponto || PONTOS[0]).nivel === 4; }   // nem no modo dev: a música é só do Terraço
/* v12.8.4: quanto custa o assento `tipo` da área industrial para quem já tem `cur`: das cadeirinhas aos banquinhos, só a troca */
function assentoPreco(cur, tipo){ const A = INDUSTRIAL.assento; return cur === 'cadeira' && tipo === 'banco' ? A.banco.troca : A[tipo].cost; }
function assentoSlow(a){ return a === 'sofa' ? AVENIDA.sofa.slow : a === 'poltrona' ? TERRACO.poltrona.slow : INDUSTRIAL.assento[a] ? INDUSTRIAL.assento[a].slow : 0; }
/* obstáculos fixos do ponto (além das mesas): o piano do Terraço, no formato dos de mesaBox */
function fixosDe(ponto){ return ponto && ponto.id === 'terraco' ? [{ x0:TERRACO.piano.x0, y0:TERRACO.piano.y0, x1:TERRACO.piano.x1, y1:TERRACO.piano.y1 }] : []; }
const DANI_TASKS = [
  { id:'lixo',   name:'Tirar o lixo',   short:'Lixo' },
  { id:'pratos', name:'Retirar pratos sujos', short:'Recolher' },
  { id:'lavar',  name:'Lavar a louça',  short:'Lavar' },
  { id:'cafe',   name:'Servir cafezinho', short:'Cafezinho' },
  { id:'suco',   name:'Levar a água da espera', short:'Água', need:'maquina' },   // o suco da espera da v7.5 (água na Garagem desde a v7.7)
  { id:'marmita', name:'Levar as marmitas', short:'Marmita' },   // v8.6: da janela de prontos ao balcão de retirada
  { id:'doce', name:'Servir doces', short:'Doce', need:'confCaseira' }   // v9.2: depende do curso de Confeitaria caseira (up.confCaseira)
];
/* v9.2: as tarefas básicas da casa (lixo, pratos sujos, louça, água/suco da espera, marmitas): ficam com o ajudante mais novo do dia */
const BASICAS = ['lixo', 'pratos', 'lavar', 'suco', 'marmita'];
const DANI_PADRAO = ['pratos', 'lavar'], JOCA_PADRAO = ['lixo', 'lavar'], CAMI_PADRAO = ['lixo', 'pratos', 'lavar'];
/* tarefa que a Dani já pode exercer (a do suco da espera depende da máquina) */
/* a tarefa como o ponto a chama (v9: na área industrial a espera é suco, não água; v9.1: na Avenida, água saborizada) */
function daniTaskDe(t, ponto){
  const n = (ponto || PONTOS[0]).nivel;
  if (t.id !== 'suco' || n < 2) return t;
  if (n === 4) return Object.assign({}, t, { name:'Levar o coquetel', short:'Coquetel' });   // v12.14.3
  return n === 2 ? Object.assign({}, t, { name:'Levar o suco da espera', short:'Suco' }) : Object.assign({}, t, { name:'Levar a água saborizada', short:'Água' });   // v9.1: pela bebida do ponto
}
function daniTaskOk(id, up, ponto){ const t = DANI_TASKS.find(d => d.id === id); return !!t && !(id === 'marmita' && ponto && ponto.semRetirada) && (!t.need || !!(up && up[t.need])) && !(id === 'cafe' && up && up.espresso); }   // v9.3: com o espresso, o cafezinho é do Joca
/* prato caprichado (acerto crítico do Tonhão): +1 coração e bônus na entrega */
const CRIT = { bonus:10, vipBonus:20 };   // pontos (v8.3.8; eram R$)
const WASH = { base:0.3, perPile:2.5 };               // segundos na pia
const TRASH = { cap:6, empty:2, smell:0.3, tritura:30, fumaca:{ cresce:30, raio:900 }, pos:{ x:723, y:530 } };   // v9.6.11: fumaca: cresce = segundos até o raio máximo (px); pos = onde fica a lixeira   // lixeira: capacidade, tempo para esvaziar, cheiro quando cheia, segundos do Triturador por gominho (v8.3.10)
function couvertEffect(eq){ return STAFF.couvert.effect * (eq.taxa ? 1 - STAFF.couvert.feeCut : 1); }
function couvertOk(ponto){ const n = (ponto || PONTOS[0]).nivel; return n === STAFF.couvert.nivel || (devLivre() && n < STAFF.couvert.nivel); }   // v10.4: só na Avenida (no modo dev, também nos níveis 1 e 2); no Terraço quem toca é a música
/* ambiente do salão: quanto a paciência nas mesas cai mais devagar (TV, som e couvert se somam) */
function ambienteEffect(eq){
  const tm = tvsModo(eq);
  return (eq.tv ? STAFF.tv.effect : 0) + (eq.som ? STAFF.som.effect : 0) + (eq.couvert ? couvertEffect(eq) : 0) + (tm ? tm.effect : 0) + (musicaDe(eq) ? musicaDe(eq).effect : 0);
}
/* v10.5: os cursos que dão degrau de salário, no formato do 2º parâmetro do payroll (o save: save.daniCursos e save.jocaCursos) */
function cursosPay(save){ return { dani:save && save.daniCursos, joca:save && save.jocaCursos }; }
/* cp: { dani, joca } (cursosPay); sem ele, conta como sem curso */
function payroll(eq, cp){
  let v = STAFF.tonhao.levels[eq.tonhao].pay;
  v += diariaDani(eq, cp && cp.dani);   // v10.5: o degrau do curso de confeitaria
  if (eq.joca && !eq.jocaFora) v += diariaJoca(eq, cp && cp.joca);   // v9.2; v10.5: o degrau do curso de barista
  if (eq.cami && !eq.camiFora) v += STAFF.cami.levels[eq.cami].pay;   // v9.3
  if (eq.anselmo && !eq.anselmoFora) v += STAFF.anselmo.levels[eq.anselmo].pay;   // v9.5
  if (eq.lia && !eq.liaFora) v += liaCfg(eq).pay;   // v10.2; v12.5: a diária do nível
  if (eq.couvert) v += STAFF.couvert.pay;
  v += musicaPay(musicaDe(eq));   // v10.4
  if (eq.tv) v += STAFF.tv.pay;
  if (eq.som) v += STAFF.som.pay;
  const tm = tvsModo(eq); if (tm) v += tm.pay;
  return v;
}
/* v8.1: dinheiro comprometido. A folha e a divulgação ficam reservadas ao abrir o dia (e saem no fim dele); o que não
   couber fica de fora, nesta ordem (a divulgação vira boca a boca antes de tudo) */
const FOLHA_CORTE = [['musica', 'música'], ['couvert', 'Couvert'], ['som', 'som'], ['tv', 'TV'], ['tvs', 'TVs'], ['liaFora', 'a Lia'], ['anselmoFora', 'o Anselmo'], ['camiFora', 'a Cami'], ['jocaUp', 'aumento do Joca'], ['dani', 'aumento da Dani'], ['tonhao', 'aumento do Tonhão'], ['jocaFora', 'o Joca']];   // v9.3: a Cami; v9.5: o Anselmo vem antes dela
/* tira de eq o próximo item da folha (o Tonhão e a Dani perdem 1 nível de aumento; a Dani não sai da equipe) e devolve o nome; nada a tirar: null */
function folhaCorta(eq, cp){
  /* v10.5: tirar um nível só vale se baixa a diária (quem já está no degrau do curso fica) */
  const baixa = (f, key) => { const cs = cp && cp[key]; return f(eq, cs) > f(Object.assign({}, eq, { [key]:eq[key] - 1 }), cs); };
  const c = FOLHA_CORTE.find(k => k[0] === 'tonhao' ? eq.tonhao > 0 : k[0] === 'dani' ? eq.dani > 1 && baixa(diariaDani, 'dani') : k[0] === 'jocaUp' ? eq.joca > 2 && !eq.jocaFora && baixa(diariaJoca, 'joca') : k[0] === 'jocaFora' ? eq.joca > 0 && !eq.jocaFora : k[0] === 'camiFora' ? eq.cami > 0 && !eq.camiFora : k[0] === 'anselmoFora' ? eq.anselmo > 0 && !eq.anselmoFora : k[0] === 'liaFora' ? eq.lia > 0 && !eq.liaFora : eq[k[0]]);
  if (!c) return null;
  if (c[0] === 'tonhao' || c[0] === 'dani') eq[c[0]]--;
  else if (c[0] === 'jocaUp') eq.joca--;   // o Joca perde 1 nível de aumento (não sai da equipe)
  else if (c[0] === 'jocaFora') eq.jocaFora = true;   // "não vem": só neste dia (normEquipe não guarda), continua contratado
  else if (c[0] === 'camiFora') eq.camiFora = true;   // v9.3: idem para a Cami
  else if (c[0] === 'anselmoFora') eq.anselmoFora = true;   // v9.5: e para o Anselmo
  else if (c[0] === 'liaFora') eq.liaFora = true;   // v10.2: e para a Lia (vem logo depois das TVs)
  else eq[c[0]] = c[0] === 'tvs' || c[0] === 'musica' ? 0 : false;
  return c[0] === 'jocaFora' ? 'o Joca (sem salário hoje)' : c[0] === 'camiFora' ? 'a Cami (sem salário hoje)' : c[0] === 'anselmoFora' ? 'o Anselmo (sem salário hoje)' : c[0] === 'liaFora' ? 'a Lia (sem salário hoje)' : c[1];
}
/* o que fica de fora ao abrir o dia com `bank` no caixa (sem mexer em eq) */
function folhaCortes(eq, div, bank, cp){
  eq = Object.assign({}, eq); let dc = div ? div.cost : 0; const out = [];
  while (payroll(eq, cp) + dc > bank){
    if (dc){ out.push(div.name.toLowerCase()); dc = 0; continue; }
    const n = folhaCorta(eq, cp); if (!n) break;
    out.push(n);
  }
  return out;
}
/* o que a folha e a divulgação pagam, pelo nome (para a lojinha) */
function folhaItens(eq, div){
  const out = [];
  out.push('Tonhão');   // v10.5: o salário dele entra sempre
  if (eq.dani > 0) out.push('Dani');
  if (eq.joca > 0) out.push('Joca');
  if (eq.cami > 0) out.push('Cami');
  if (eq.anselmo > 0) out.push('Anselmo');
  if (eq.lia > 0) out.push('Lia');
  if (eq.couvert) out.push('couvert');
  if (eq.musica) out.push(eq.musica === 2 ? 'pianista e afinação' : 'trio de cordas');   // v10.4
  if (eq.tv) out.push('TV');
  if (eq.som) out.push('som');
  if (eq.tvs) out.push('TVs');
  if (div && div.cost) out.push(div.name.toLowerCase());
  return out;
}
/* Jogos de pratos comprados (v8.3.6: acumulam; save antigo guardava true = 1) */
function pratosDe(up){ return up ? Math.max(0, Math.floor(+up.pratos || 0)) : 0; }
function listaE(a){ return a.join(', ').replace(/, ([^,]*)$/, ' e $1'); }
/* pratos limpos na cozinha: sem limite nos dias 1 e 2; depois, 4; no Turno sem fim, 5 (+1 por Jogo de pratos comprado) */
function dishStock(day, up){
  const extra = pratosDe(up);
  if (day.endless) return 5 + extra;
  if (day.n <= 2) return Infinity;
  return 4 + extra;
}

/* sucos: alguns grupos pedem junto com a comida; cada copo entregue vale sucoPreco(ponto) (v12.7: JUICE.price é o da Garagem) */
const JUICE = { price:8, prep:0.6 };
/* v12.7, bebidas com preço por ponto: o cafezinho e o suco da mesa (Garagem, área industrial, Avenida, Terraço) */
const PRECO_BEB = { cafe:{ garagem:4, industrial:4, avenida:6, terraco:8 }, suco:{ garagem:8, industrial:9, avenida:12, terraco:18 } };
function cafePreco(ponto){ return PRECO_BEB.cafe[(ponto || PONTOS[0]).id] || PRECO_BEB.cafe.garagem; }
function sucoPreco(ponto){ return PRECO_BEB.suco[(ponto || PONTOS[0]).id] || PRECO_BEB.suco.garagem; }
/* o custo do copo de suco da mesa: INGRED.suco (R$ 3, o da Garagem) na mesma proporção do preço */
function sucoIngred(ponto){ return Math.round(INGRED.suco * sucoPreco(ponto) / JUICE.price); }
/* valor de cada bebida; jogar uma na lixeira custa metade dele (a da espera, 'suco', vale o preço da BEBIDA_ESPERA) */
const DRINK_PRICE = { coffee:PRECO_BEB.cafe.garagem, juice:JUICE.price, doce:9, cafeesp:10, drink:42 };   // v9.2: o doce também custa o preço se for para o lixo (metade); v12.7: os valores da Garagem (no jogo, cada ponto tem o seu: cafePreco, sucoPreco, docePreco, cafePrecoDe, drinkPreco)
/* bebida da espera (v7.5, melhoria no lugar da Água saborizada; o que se serve vem do ponto, BEBIDA_ESPERA): `pede` s
   depois de chegar ao lugar lá fora, o grupo pede 1 copo por pessoa; a Bia (ou a Dani) pega na estação e entrega,
   e quem bebe perde a paciência da espera `slow` mais devagar. Quem sai da espera antes cancela o que não foi pego */
const MAQUINA = { pede:2.5, slow:0.4 };
const ENTREGA_CHEGA = { brilho:1.2, letreiro:0.8 };   // v11.16.1: a encomenda brilha ao chegar (segundos); v12.4.2: o entregador do eFood acende o letreiro grande no alto do salão (segundos)
/* marmitas (v8.6): o entregador de moto não come no salão. Ele espera na fila de retirada (RETIRADA, no máximo `fila`) e
   leva o prato do cardápio numa marmita: o pedido chega pela Efood (o app de entrega) e vai sozinho ao Tonhão. A marmita
   ocupa uma boca do fogão como um prato, mas não usa prato limpo; os ingredientes e a `embalagem` saem quando ela fica
   pronta (se ninguém levar, fica o prejuízo). A Bia (ou a Dani) leva a marmita pronta ao balcão de retirada; o entregador
   paga o preço do prato, com a gorjeta dos corações, e a Efood fica com `efood` do preço. Adiantar: tocando no "+ marmita"
   da janela de pedidos (STATIONS.adiantar), o Tonhão faz uma marmita de `prato` sem dono (até `vagas` ao mesmo tempo), que fica na prateleira
   do balcão e esfria em `validade` s (aí vai para o lixo); o entregador que pede esse prato leva uma na hora. A prateleira
   tem mais `reserva` vaga, a da encomenda feita para quem está esperando. Ideias para depois: prateleira de 4 e estufa */
/* prato quente (v8.6.8): o prato que espera no balcão da cozinha fica quente até `quente` s; depois perde nota de comida
   (até `perde`, em `rampa` s). `friaDe` é a perda a partir da qual o cliente reclama que veio frio */
const PRATO = { quente:8, perde:1.5, rampa:20, friaDe:0.5 };
/* v12.13.1 (etapa 21b): as melhorias novas da lanchonete. Cardápio na mesa: quem senta lê em `ler` do tempo de hoje; Compactador: mói o lixo a cada `tritura` s e a lixeira cabe `cap`;
   Campainha no passe: o prato fica quente `quente` s (no lugar de PRATO.quente); Ar-condicionado: `eat` do tempo de comer (no lugar dos 0,85 do Ventilador) e a paciência nas mesas cai `pac` mais devagar */
const CARD_MESA = { ler:0.75 };
const COMPACTA = { tritura:15, cap:9 };
const CAMPAINHA = { quente:14 };
const AR = { eat:0.75, pac:0.05 };
/* v12.13.2 (etapa 21c): as melhorias novas da lanchonete no Terraço. Lava-louças: lava 1 pilha da pia a cada `seg` s; Iluminação de jantar: a paciência nas mesas cai `pac` mais devagar e soma `LUXO.luz` no Ambiente;
   Climatização central (degrau acima do Ar): `eat` do tempo de comer e `pac` na paciência das mesas, no lugar do Ar e do Ventilador (CLIMA já é o clima de chuva, por isso CLIMA_CENTRAL) */
const LAVA = { seg:10 };
const LUZ = { pac:0.1 };
const CLIMA_CENTRAL = { eat:0.65, pac:0.15 };
/* a paciência nas mesas: a soma do maior entre a Climatização e o Ar com a Iluminação (patPer divide por 1 - isto) */
function pacMesa(up){ if (!up) return 0; return Math.max(up.clima ? CLIMA_CENTRAL.pac : 0, up.arcond ? AR.pac : 0) + (up.luzJantar ? LUZ.pac : 0); }
function trashCap(up){ return up && up.compactador ? COMPACTA.cap : TRASH.cap; }
function pratoQuente(up){ return up && up.campainha ? CAMPAINHA.quente : PRATO.quente; }
function pratoPerde(age, up){ return PRATO.perde * clamp((age - pratoQuente(up)) / PRATO.rampa, 0, 1); }
/* quanto do vapor ainda resta (1 quente, 0 frio de vez) */
function pratoVapor(age, up){ return 1 - clamp((age - pratoQuente(up)) / PRATO.rampa, 0, 1); }
const MARMITA = { adiantar:false,   // v9.6.2: o '+ marmita' desligado até vir a estufa (retorno de 01/11); o código fica
  embalagem:2, efood:0.15, vagas:2, reserva:1, validade:60, prato:'pf', fila:3,
  gap:12 };   // v9.6.5: dois entregadores comuns chegam com pelo menos `gap` s de diferença
const MULTA = 10;                                     // grupo que vai embora bravo (com 0 corações) desconta isto do dia
const VIP = { pat:0.65, tip:0.1, perfect:40, angry:10, dish:12, cook:1.8, types:['estudante','vovos','familia','executiva','casal'] };
/* v10.1, o VIP exigente (só no ponto com `exigente`, o Terraço Suíça: todo VIP de lá é exigente). Prato da casa no lugar do prato especial (`casa.preco` na conta; o principal
   leva `casa.cook` × o tempo, ou `cookBom` × e sai caprichado com o Tonhão no nível `casa.nivel` em diante), bebida antes da entrada, salão em ordem (mesa suja há mais de `sujaT` s),
   gorjeta `tip` (mais `generosa` com 5 corações), sempre avalia (a nota conta `peso` vezes), bravo tira `1 - bravoMov` do movimento do dia seguinte e a reputação (nota do Gúgou)
   multiplica a chance de VIP de `rep[0]` (nota 1) a `rep[1]` (nota 5). LOUCA: a Louça fina deixa o prato da casa e o prato especial 25% mais rápidos */
const EXIGENTE = { tip:0.2, generosa:0.2, casa:{ preco:40, cook:2, cookBom:1.3, nivel:6 }, sujaT:6, peso:2, bravoMov:0.9, rep:[0.6, 1.4], acc:['chapeu', 'lenco', 'echarpe'],
  cores:['#B23A48', '#2F5F8A', '#3E7B4A', '#7A4FA0', '#C98A2B', '#2A8C8C', '#8C6A4A'], aviso:'Um cliente exigente saiu bravo ontem: hoje vem menos gente.' };
const LOUCA = { cook:0.75 };
/* v10.8, o molho da Rosa (cap. 12, só no Terraço): compra única na lojinha (save.rosa). A Bia pega pétalas no vaso (`vaso`: o ap e o rect no armário do corredor da cozinha), `pega` s
   para encher `max` pétalas (zeram a cada dia); com pétala, o prato da casa sai Prato da Rosa (rosa e crit): `coracao` coração a mais, `mais` R$ na conta, `pts` pontos; `coment` é o
   comentário no Gúgou (metade das vezes). `cap`: o capítulo da história em que o cartão aparece */
const ROSA = { preco:800, max:2, pega:0.8, mais:20, coracao:1, pts:20, cap:12, coment:'Que molho é esse?!',
  vaso:{ ap:{ x:700, y:150 }, rect:{ x:686, y:104, w:48, h:92 } } };
STATIONS.rosas = ROSA.vaso;   // v10.8: o vaso de rosas no armário do corredor, onde nos outros pontos fica a mesinha das marmitas
/* v10.9, o crítico do Michelzão (cap. 13, só no Terraço): vem duas vezes, sozinho e sem se apresentar (`tipo`, entre `chega` da janela de chegadas), a 1ª `primeira` e a 2ª `segunda` dias à frente
   (sorteio de dias). Parece um freguês qualquer (`disfarce`), mas por dentro é VIP exigente e tira o caderninho (`caderno` s) ao sentar e depois de cada tempo servido. A ficha tem 5 itens
   (`itens`), de 0 a 2 garfos; `salaoT`: segundos de salão bagunçado que ainda valem 1 garfo; `pac`: fator da paciência dele (medido em 13/11 com o bot: sem ele, o crítico, executiva e VIP, ia embora bravo em ~60% das visitas e a ficha média ficava em 4,0 e 2,4). Na 2ª visita o Bráulio espalha o `boato` e vem `lotada` × os grupos do dia. `coment`: o comentário plantado no Gúgou */
const CHEGADA = { dur:3.5, entra:0.25, braulio:'O Bráulio chegou!', critico:'O crítico do Michelzão chegou!' };   // v12.13.4: o aviso de chegada do Bráulio e do crítico sem disfarce
const CRITICO = { tipo:'executiva', chega:[0.3, 0.6], primeira:[1, 3], segunda:[2, 3], caderno:3.2, lotada:1.25, salaoT:6, cap:13, pac:2,
  itens:['Recepção', 'Atendimento', 'Prato', 'Salão', 'Refeição'],
  boato:'Boato na cidade: dizem que hoje a casa dá sobremesa de graça. Vai lotar!',
  coment:'Ouvi dizer que o molho de lá é copiado.' };
function normGuia(g){   // save.guia: { n:0 a 2, prox:≥ 0, v:[{ d, it:[5 inteiros de 0 a 2] }], noite, ult, est, rec, bol, convRec, ver, visto }; inválido, null (v10.10: os campos da noite da estrela, cada um limpo sozinho; v11: `visto`, as estrelas da última cena final vista, de 0 a 3)
  if (!g || typeof g !== 'object') return null;
  const n = Math.round(+g.n), prox = Math.round(+g.prox);
  if (!(n >= 0 && n <= 2) || !(prox >= 0) || !Array.isArray(g.v) || g.v.length > 2) return null;
  const v = g.v.map(f => f && typeof f === 'object' && Math.round(+f.d) >= 0 && Array.isArray(f.it) && f.it.length === 5 && f.it.every(x => x >= 0 && x <= 2 && x === Math.round(x)) ? { d:Math.round(+f.d), it:f.it.slice() } : null);
  if (v.some(f => !f)) return null;
  const nat = x => Math.max(0, Math.round(+x) || 0), bol = Array.isArray(g.bol) && g.bol.length === 6 && g.bol.every(x => typeof x === 'number' && x >= 0 && x <= 1) ? g.bol.slice() : null;
  return { n, prox, v, noite:nat(g.noite), ult:nat(g.ult), est:nat(g.est) <= 3 ? nat(g.est) : 0, rec:g.rec === 1 ? 1 : 0, bol, convRec:g.convRec === 1 ? 1 : 0, ver:g.ver === 1 ? 1 : 0, visto:nat(g.visto) <= 3 ? nat(g.visto) : 0 };
}
/* v10.10, a noite da estrela (cap. 14, só no Terraço): o dia que o jogador marca na lojinha. `groups` e `meta`: os grupos e as metas do dia × isso; `critico` e `braulio`: a faixa da janela de chegadas em que cada um chega;
   `brauPat`: a paciência do Bráulio; `brauFeliz`: os corações com que ele sai feliz; `espera`: dias até poder marcar outra noite; `volta`: a chance diária do crítico depois da 1ª noite. `pts`: os pontos do guia por linha
   (visita × a soma de três fichas; nota geral: [piso, pontos]; luxo e estrelas do dia por nível; salão e Bráulio: tudo ou nada); `cortes`: os pontos de cada estrela */
const NOITE = { groups:1.3, meta:1.2, critico:[0.35, 0.45], braulio:[0.5, 0.6], brauPat:0.7, brauFeliz:4, espera:3, volta:0.12,
  pts:{ visita:1.5, nota:[[4.8, 15], [4.6, 10], [4.4, 5]], luxo:[0, 0, 0, 5, 10, 15], dia:[0, 5, 10, 15], salao:5, braulio:5 },
  cortes:[44, 66, 75],   // v10.10: calibrado em 13/11 (a spec dizia 50, 72 e 90); v11.19: a 3ª estrela baixou de 90 para 75 (calibrada em 17/11 com o bot afiado)
  linhas:['Crítico', 'Gúgou', 'Luxo', 'A noite', 'Salão', 'Bráulio'],
  aviso:'Noite da estrela: casa cheia, o crítico à mesa e o Bráulio de olho.',
  selo:['Recomendado pelo Michelzão', '★ no Michelzão', '★★ no Michelzão', '★★★ no Michelzão'],
  falas:{ senta:'Vim provar a cópia.', prova:'Esse molho...', feliz:'...', bravo:'Sabia! Amadores.' } };
/* v10.10: os pontos do guia, até 100, em seis linhas (na ordem de NOITE.linhas). o = { fichas:[as três fichas, cada uma de 0 a 10], nota:a geral com uma casa, luxo:0 a 5, dia:as estrelas do dia (0 a 3), salao:true se ninguém saiu bravo, braulio:true se ele saiu feliz }.
   Devolve { linhas:[6 pontos], max:[45, 15, 15, 15, 5, 5], tot } */
function guiaPontos(o){
  const P = NOITE.pts, nota = o.nota == null ? 0 : Math.round(o.nota * 10) / 10, fi = (o.fichas || []).slice(0, 3);
  const cri = Math.round(fi.reduce((a, x) => a + x, 0) * P.visita * 10) / 10, gur = (P.nota.find(([m]) => nota >= m) || [0, 0])[1];
  const linhas = [cri, gur, P.luxo[clamp(o.luxo | 0, 0, 5)], P.dia[clamp(o.dia | 0, 0, 3)], o.salao ? P.salao : 0, o.braulio ? P.braulio : 0];
  return { linhas, max:[Math.round(30 * P.visita), P.nota[0][1], P.luxo[5], P.dia[3], P.salao, P.braulio], tot:Math.round(linhas.reduce((a, x) => a + x, 0) * 10) / 10 };
}
/* as estrelas dos pontos: 0 a 3 (NOITE.cortes) */
function guiaEstrelas(tot){ return NOITE.cortes.filter(c => tot >= c).length; }
/* o comentário plantado do boato (1 estrela, marcado `boato`): entra no topo da lista do Gúgou e fora da conta da nota (a nota vem de save.aval); uma vez só */
function plantaBoato(lista, dia){
  const l = normAvalCom(lista);
  return l.some(c => c.boato) ? l : normAvalCom(l.concat([{ d:dia, n:10, t:CRITICO.coment, k:'estudante', boato:true }]));
}
/* v10.8, a Cami gerente de salão (curso `gerente`, nível 5); v12.15: ela vai até o 1º grupo da fila parado há `espera` s ou mais, com mesa livre em que caiba, e o leva */
const GERENTE = { espera:2 };
const vipDish = grp => grp.exigente ? EXIGENTE.casa.preco : VIP.dish;
function casaBoa(grp, game){ return !!grp.exigente && game.save.equipe.tonhao >= EXIGENTE.casa.nivel; }
function vipCook(grp, game){ if (!grp.vip) return 1; return (grp.exigente ? (casaBoa(grp, game) ? EXIGENTE.casa.cookBom : EXIGENTE.casa.cook) : VIP.cook) * (game.up.louca ? LOUCA.cook : 1); }
function exigRep(nota){ return nota == null ? 1 : EXIGENTE.rep[0] + clamp((nota - 1) / 4, 0, 1) * (EXIGENTE.rep[1] - EXIGENTE.rep[0]); }
/* os tipos que podem ser VIP no ponto (v10): os do ponto, se ele tem `tipos`; sem `tipos` (Garagem, Turno sem fim), os de sempre, sem o casal, que só existe no Terraço */
function vipTipos(ponto){ const w = ponto && ponto.tipos; return VIP.types.filter(k => w ? w[k] > 0 : k !== 'casal'); }   // dish: o prato especial soma R$ 12 à conta e leva 1,8× o tempo; perfect: pontos (v8.3.8)

const DAYS = [
  { n:1, groups:5,  types:['estudante','vovos'],                                   nu:null,         meta:35, expert:80,  time:150, speed:0.60, note:'Arraste cada grupo até uma mesa livre.' },
  { n:2, groups:8,  types:['estudante','vovos','familia'],                         nu:'familia',    meta:160, expert:320,  time:160, speed:0.60, note:'Chegou a família! Ela só cabe em mesa de quatro.' },
  { n:3, groups:13, types:['estudante','vovos','familia','executiva'],             nu:'executiva',  meta:200, expert:340,  time:170, speed:0.60, juice:0.3, note:'Chegou a executiva! E abriu o balcão de sucos.' },
  { n:4, groups:15, types:['estudante','vovos','familia','executiva','entregador'], nu:'entregador', meta:90, expert:160, time:180, speed:0.58, juice:0.3, note:'Chegou o entregador de moto!' },
  { n:5, groups:16, types:['estudante','vovos','familia','executiva','entregador'], nu:null,         meta:130, expert:205, time:190, speed:0.56, vip:0.15, juice:0.3, note:'O movimento cresce.' },
  { n:6, groups:16, types:['estudante','vovos','familia','executiva','entregador'], nu:null,         meta:185, expert:415, time:200, speed:0.54, vip:0.15, juice:0.3, note:'Sexta-feira: ninguém quer esperar.' },
  { n:7, groups:17, types:['estudante','vovos','familia','executiva','entregador'], nu:null,         meta:250, expert:455, time:220, speed:0.52, vip:0.15, juice:0.3, gripe:true, note:'Tonhão está gripado: a cozinha anda devagar.' }
];
/* campanha (v8.3): os dias 1 a 7 são a rampa de abertura; do dia 8 em diante, cada dia tem o perfil do dia 7 (sem a gripe
   do Tonhão) com o movimento do dia da semana (o dia 1 é domingo e o 6, sexta). f: fator dos grupos e das metas;
   tipo e tipoP: mais gente de um tipo, como no clima */
const SEMANA = [
  { nome:'Domingo',       f:1.05, tipo:'familia',    tipoP:0.2,  note:'Domingo: a família toda sai para almoçar.' },
  { nome:'Segunda-feira', f:0.85, note:'Segunda-feira: o movimento é mais fraco.' },
  { nome:'Terça-feira',   f:0.9,  note:'Terça-feira: dia calmo.' },
  { nome:'Quarta-feira',  f:1,    note:'Quarta-feira: movimento normal.' },
  { nome:'Quinta-feira',  f:1,    tipo:'executiva',  tipoP:0.2,  note:'Quinta-feira: almoço de negócios, mais executivas.' },
  { nome:'Sexta-feira',   f:1.1,  tipo:'entregador', tipoP:0.2,  note:'Sexta-feira: ninguém quer esperar.' },
  { nome:'Sábado',        f:1.15, tipo:'familia',    tipoP:0.2,  note:'Sábado: casa cheia!' }
];
function semanaOf(n){ return SEMANA[(Math.max(1, n) - 1) % 7]; }
function diaOf(n){
  if (n >= 1 && n <= DAYS.length) return DAYS[n-1];
  const d7 = DAYS[DAYS.length - 1], s = semanaOf(n), r10 = v => Math.round(v * s.f / 10) * 10;
  return Object.assign({}, d7, { n, groups:Math.round(d7.groups * s.f), meta:r10(d7.meta), expert:r10(d7.expert), gripe:false, semana:s.nome, tipo:s.tipo || null, tipoP:s.tipoP || 0, note:s.note });
}

/* 2ª estrela: metade do caminho entre a meta e a expert (arredondada a R$ 25). Antes ela exigia a expert
   com algum cliente perdido, e como cada perda custa caro, quem batia a expert quase sempre levava 3 */
function bomGoal(d){ return Math.round((d.meta + d.expert) / 50) * 25; }

/* ============================================================
   CONTAS (v7): a meta do dia é o lucro. Ingredientes saem de cada prato que fica
   pronto (e de cada suco entregue), as contas do dia crescem com o salão (e com o
   aluguel do ponto; a Garagem não paga) e,
   do dia 4 em diante (v9.0.2; antes, do dia 3), a divulgação decide quanta gente aparece
   ============================================================ */
const CONTAS = { base:20, mesa:3, lugar:1 };         // por dia: o aluguel do ponto + gás e geladeira (base) + a luz de cada mesa aberta e de cada lugar (v8.3.8)
const INGRED = { prato:0.35, suco:3 };               // prato: fração da conta (cobrada quando fica pronto); suco: R$ por copo entregue
const DIVULGA = [
  { id:'boca',     name:'Boca a boca',   cost:0,   groups:[0.6, 0.9], vip:1 },
  { id:'panfleto', name:'Panfletos',     cost:20,  groups:[1, 1],     vip:1 },
  { id:'redes',    name:'Redes sociais', cost:40,  groups:[1.2, 1.2], vip:1.5 }
];
/* movimento do salão (v7.4.1): cada lugar acima dos 10 do kit traz `porLugar` a mais de grupos no dia
   (salão cheio chama gente). Sem isso, mesa a mais só dava conta de luz e gás */
const MOVIMENTO = { kit:10, porLugar:0.06 };
function movimentoSalao(lugares){ return 1 + MOVIMENTO.porLugar * Math.max(0, lugares - MOVIMENTO.kit); }
/* ============================================================
   AVALIAÇÕES (v8.4): o Gúgou, o site de avaliações do jogo. Cada grupo que sai na carreira (pago ou bravo) dá de 1 a 5
   em 5 critérios, de peso igual:
   - espera: cada coração perdido lá fora tira `porCoracao`;
   - agil (agilidade): cada coração perdido na mesa esperando a Bia (pedido, prato, conta e o suco que faltou) tira
     `porCoracao`; a cadeira da cor do grupo, uma ação em corrente e o prato caprichado dão `bonus` (até bonus.max);
   - prato: a faixa de acerto do cozinheiro (pelo nível do Tonhão); o caprichado (CRIT) vale 5;
   - menu: pelos cursos básicos que o Tonhão já fez (v8.6.9: base + porCurso por curso);
   - amb (ambiente): a base mais TV, som, torneira, ventilador, o cafezinho servido e o couvert; lixeira cheia tira.
   Quem sai bravo dá 1 na agilidade e no prato que não chegou a comer. Só `porDia` grupos do dia (sorteados) avaliam, como num restaurante de verdade. A nota é a média das últimas `max` avaliações,
   e só aparece depois das `min` primeiras; ela mexe no movimento do dia (v8.6.4: pelo teto do ponto, abaixo).
   Quem fica para o fim do dia (a lanchonete fecha) não avalia; dia largado no meio não conta.
   v8.6.4, teto por ponto: os critérios acima medem o serviço (1 a 5), e o Gúgou mostra a nota na escala do ponto:
   serviço 5 vale `teto` (pelo nível do ponto: Garagem 3, área industrial 3,7, Avenida Brasil 4,3, Terraço Suíça 5).
   Cada cliente tem o seu humor (de −humor.var a +humor.var) e, às vezes (`humor.encanta`), sai encantado e dá de
   humor.extra a mais, até `humor.folga` acima do teto: num dia especial, a Garagem chega a 3,5 ou 3,8. Quem sai bravo não
   tem humor.
   O movimento vai pela fração do teto: neutro na metade (2 ★ na Garagem) e +mov no teto.
   v8.6.6, decoração no ambiente: a base caiu de 3 para 2 (a Garagem pelada é "meio sem graça"); cada planta à mostra
   (DECOR, grupo plantas) soma amb.planta, cada peça do cantinho da Rosa amb.rosa, e quem senta numa mesa com a toalha
   xadrez, amb.toalha. Sem enfeite, a TV, o som, a torneira, o ventilador e o cafezinho levam o ambiente só até 4,5
   v8.6.7, as regras da nota: (1) cada um avalia só o que viveu, e o critério que não viu fica null (quem desistiu na fila só dá a
   Espera; quem saiu bravo antes do pedido, Espera, Agilidade e Ambiente; depois do pedido, sem comer, mais o Cardápio; quem comeu,
   os 5; o entregador, Espera, Agilidade e Comida, e sem a marmita só Espera e Agilidade); cada critério tem a sua média, com a sua
   contagem, e a nota é a média das médias. (2) O humor e os encantados são fração da faixa do ponto (teto − 1), não um valor
   absoluto. (3) A cor certa, a corrente e o caprichado não somam mais na Agilidade: aumentam a chance de encantar (AVAL.bonus).
   (4) A nota mínima para sair de um ponto é AVAL.minimo do teto (avalMinimo), que só vale de verdade na etapa 3. v8.6.13: 90% (Garagem 2,7;
   era 95%, 2,9, que só o serviço perfeito com todos os cursos e a decoração alcançava; com 90%, quem faz os cursos chega lá por volta do dia 10) */
const AVAL = {
  max:30, min:8, porDia:4, porCoracao:0.75, mov:0.1,
  teto:[3, 3.7, 4.3, 5],
  humor:{ var:0.15, encanta:0.15, extra:[0.3, 0.6], folga:0.4 },   // frações da faixa do ponto (teto − 1)
  bonus:{ cor:0.1, corrente:0.1, crit:0.1 },   // v8.6.7: chance a mais de o cliente sair encantado
  minimo:0.9,
  prato:[[2.5, 4.5], [2.75, 4.6], [3, 4.7], [3.25, 4.85], [3.5, 5], [3.65, 5], [3.8, 5], [3.9, 5], [4, 5]],   // v12.10: 9 níveis do Tonhão (eram 5)
  menu:{ base:2, porCurso:0.6 },   // v8.6.9: pelos cursos básicos que o Tonhão fez (a Diversidade do cardápio)
  amb:{ base:2, tv:0.5, som:0.5, maquina:0.5, ventilador:0.5, cafe:0.5, couvert:1, lixo:-1, planta:0.3, rosa:0.25, toalha:0.5, tvs:0.5, tvsPlus:0.75, doce:0.25, doceAlta:0.4, selo:0.5, drink:0.25, louca:0.5 }
};
const AVAL_CRIT = [
  { id:'espera', nome:'Espera por mesa',
    bom:['Sentei rapidinho!', 'Nem precisei esperar.', 'Mesa na hora!'], ruim:['Esperei muito por uma mesa.', 'A espera lá fora não andava.', 'Fiquei um tempão na calçada.'] },
  { id:'agil', nome:'Agilidade',
    bom:['A comida veio rapidinho!', 'Atendimento nota 10!', 'A Bia é um foguete!'], ruim:['Demoraram para anotar o pedido.', 'Esqueceram da gente na mesa.', 'A conta demorou demais.'],
    // v9: comentários próprios dos tipos da área industrial e do almoço de negócios (50% das vezes, quando o grupo é do tipo)
    tipo:{ turma:{ bom:['Deu tempo de almoçar com calma!'], ruim:['Quase perdi a volta do intervalo.'] }, encomenda:{ bom:['Chegou tudo certinho pro setor!'], ruim:['Faltou marmita pra metade do pessoal.'] },
      negocios:{ bom:['Deu pra fechar o negócio com calma!'], ruim:['A reunião atrasou por causa do almoço.'] },   // v9.1
      casal:{ bom:['Data especial do jeitinho que a gente sonhou!'], ruim:['Era pra ser uma data especial...'] } } },   // v10
  { id:'prato', nome:'Qualidade da comida',
    bom:['O PF estava caprichado!', 'Comida de mãe!', 'Que tempero!'], ruim:['O prato veio sem graça.', 'Comida meio fria.', 'Faltou tempero.'] },
  { id:'menu', nome:'Diversidade do cardápio',
    bom:['Cardápio bem variado!', 'Muita opção boa.'], ruim:['Pouca opção no cardápio.', 'Queria mais pratos.'] },
  { id:'amb', nome:'Ambiente',
    bom:['Lugar gostoso, dá vontade de voltar.', 'Ambiente bem agradável!'], ruim:['Lugar meio sem graça.', 'Faltou um capricho no salão.'] }
];
/* a nota do cardápio (v8.6.9): a base mais um tanto por técnica de que ele sabe um prato no ponto (v12.10; antes, por curso básico feito) */
/* v9.2: os cursos de item dos ajudantes (confeitaria da Dani, espresso do Joca) também contam, `extra` deles */
/* v12.10: porCurso por técnica com ao menos um prato sabido no ponto (o prato que ele estranha conta); o 3º parâmetro é o ponto (sem ele, a Garagem) */
function avalMenu(cursos, extra, ponto){ return clamp(AVAL.menu.base + AVAL.menu.porCurso * (CURSOS.filter(c => Object.keys(CARDAPIO).some(k => CARDAPIO[k].curso === c.id && pratoSabido(k, cursos, ponto || PONTOS[0]))).length + (extra || 0)), 1, 5); }
function cursosItem(sv){
  return DANI_CURSOS.filter(c => c.item && sv.daniCursos && sv.daniCursos[c.id]).length + JOCA_CURSOS.filter(c => c.item && sv.jocaCursos && sv.jocaCursos[c.id]).length + ANSELMO_CURSOS.filter(c => c.item && sv.anselmoCursos && sv.anselmoCursos[c.id]).length;   // v10.3: a coquetelaria de autor
}
/* as avaliações guardadas: [espera, agil, prato, menu, amb], com uma casa decimal, as últimas AVAL.max; null (v8.6.7) é o critério que o cliente não viu */
function normAval(a){
  return (Array.isArray(a) ? a : []).filter(r => Array.isArray(r) && r.length === AVAL_CRIT.length).slice(-AVAL.max)
    .map(r => r.map(v => v == null ? null : clamp(Math.round((+v || 1) * 10) / 10, 1, 5)));
}
/* os últimos comentários (v8.4.2, aba Gúgou da lojinha): { d: o dia, n: a nota ×10, t: o texto, k: o tipo do grupo, v: VIP } */
const AVAL_COM = 30;
function normAvalCom(a){
  return (Array.isArray(a) ? a : []).filter(c => c && typeof c === 'object' && typeof c.t === 'string' && c.t).slice(-AVAL_COM)
    .map(c => { const o = { d:Math.max(1, Math.round(+c.d) || 1), n:clamp(Math.round(+c.n) || 10, 10, 50), t:c.t.slice(0, 60), k:CUSTOMER_TYPES[c.k] ? c.k : 'estudante' }; if (c.v) o.v = 1; if (c.boato) o.boato = 1; return o; });   // v10.9: boato = o comentário plantado (fica na lista, fora da conta da nota)
}
/* a nota de uma avaliação: a média dos critérios que o cliente viu */
function avalNota(r){ const v = r.filter(x => x != null); return v.reduce((a, x) => a + x, 0) / (v.length || 1); }
/* médias de uma lista de avaliações (null se vazia): n (avaliações), crit (a média de cada critério, null se ninguém o viu),
   cnt (quantas avaliações viram cada critério) e a nota, a média das médias dos critérios vistos */
function avalMedias(lista){
  if (!lista.length) return null;
  const cnt = AVAL_CRIT.map((c, i) => lista.reduce((a, r) => a + (r[i] == null ? 0 : 1), 0));
  const crit = AVAL_CRIT.map((c, i) => cnt[i] ? lista.reduce((a, r) => a + (r[i] == null ? 0 : r[i]), 0) / cnt[i] : null);
  return { n:lista.length, nota:avalNota(crit), crit, cnt };
}
/* a nota mínima para sair de um ponto (v8.6.7): AVAL.minimo do teto, arredondada para cima em uma casa */
function avalMinimo(ponto){ return Math.ceil(Math.round(avalTeto(ponto) * AVAL.minimo * 1000) / 100) / 10; }
/* a nota da lanchonete (as médias das últimas AVAL.max), ou null antes das AVAL.min primeiras */
function avalGeral(lista){ return lista.length >= AVAL.min ? avalMedias(lista) : null; }
/* o teto do ponto (v8.6.4): a nota que o serviço perfeito vale lá */
function avalTeto(ponto){ return AVAL.teto[clamp(((ponto || PONTOS[0]).nivel || 1) - 1, 0, AVAL.teto.length - 1)]; }
/* a nota do serviço (1 a 5) na escala do ponto: 1 continua 1 e 5 vira o teto */
function avalEscala(v, teto){ return 1 + (v - 1) * (teto - 1) / 4; }
/* quanto a nota vale no ponto: 0 com 1 ★ e 1 no teto (passa de 1 com os encantados) */
function avalFrac(n, teto){ return (n - 1) / (teto - 1); }
/* o movimento pela nota: de 1 − mov (1 ★) a 1 + mov (o teto do ponto), neutro na metade; sem nota, 1 */
function avalMovimento(lista, ponto){
  const m = avalGeral(lista);
  return m ? 1 + AVAL.mov * clamp(avalFrac(m.nota, avalTeto(ponto)) * 2 - 1, -1, 1) : 1;
}
function fmtNota(n){ return n == null ? '–' : (Math.round(n * 10) / 10).toFixed(1).replace('.', ','); }
/* o comentário de uma avaliação, pelas notas do serviço: quem saiu bravo reclama de ter ido embora; com nota 4 ou mais,
   elogia o melhor critério (v8.6.4: abaixo do Terraço, às vezes elogia e lembra que o lugar é simples, AVAL_SIMPLES);
   senão, reclama do pior (o ambiente com a lixeira cheia reclama do cheiro) */
const AVAL_SIMPLES = [
  ['Atendimento ótimo, mas o lugar é bem simples.', 'Comida boa! Pena que é numa garagem.', 'Gostei! Só falta um lugar mais arrumado.'],
  ['Atendimento ótimo, mas o lugar ainda é simples.', 'Comida boa, salão sem luxo.'],
  ['Muito bom! Só falta aquele toque de requinte.']
];
const AVAL_POUCO = ['Só tem PF e coxinha?', 'Queria um pastel, mas não tem...', 'Sempre a mesma coisa no cardápio.'];   // v9.0.1: o Tonhão ainda não fez curso básico
const AVAL_BRAVO = { fila:['Desisti de esperar!', 'Nem consegui sentar.'], mesa:['Fui embora sem comer!', 'Nunca mais volto!'], retirada:['Cadê a marmita?!', 'Saí sem o pedido!'] };   // retirada (v8.6): o entregador
/* elogios do ambiente que citam a decoração (v8.6.6), por enfeite (a toalha, só de quem sentou numa mesa com ela) */
const AVAL_DECOR = {
  espada:'Que plantinha linda na entrada!', lata:'Adorei os temperos na lata!', samambaia:'Que samambaia bonita!',
  foto:'Que foto bonita na parede!', giz:'Adorei o quadro de giz!', placa:'"Comida é afeto": é isso mesmo!',
  toalha:'A toalha xadrez dá um charme!',
  violeta:'Que cactos mais simpáticos na janela!', anturio:'Adorei o antúrio na entrada!', pendente:'A jiboia no toldo ficou linda!',
  tulipa:'Que tulipas lindas na entrada!', copo:'Adorei os copos-de-leite!', orquidea:'Que orquídea mais delicada!',
  ikebana:'Que ikebana mais elegante!', orqArranjo:'Que bonsai mais caprichado!', campo:'Adorei as flores do campo!',
  pisca:'Que luzinhas mais charmosas!', chita:'Adorei a cortina de chita!', luminaria:'As luminárias dão um charme!', quadros:'Que quadros bonitos!', lustre:'Que lustre maravilhoso!',   // v10.7
  espelho:'Que espelho mais elegante!', palmeira:'As palmeiras na entrada são um luxo!', vinhos:'Que estante de vinhos caprichada!', cortina:'Que cortinas de linho mais finas!', arandela:'As arandelas deixam a luz uma beleza!'   // v12.9
};
const AVAL_TERRACO = { 'Fiquei um tempão na calçada.':'Fiquei um tempão na entrada.', 'A espera lá fora não andava.':'A fila da entrada não andava.' };
function avalComentario(r, bravo, lixo, nivel, decor, fria, semVeg, tipo, pouco){   // v11.16.1: o elogio da toalha é o do enfeite do ponto (pelo nível)
  if (bravo) return pick(AVAL_BRAVO[bravo]);
  const bom = Math.round(avalNota(r) * 10) >= 40;   // pela nota com uma casa (3,96 vira 4,0)
  const tp = tipo && AVAL_CRIT[1].tipo[tipo];   // v9: a turma e a encomenda têm comentário próprio de agilidade (50%)
  if (tp && Math.random() < 0.5) return pick(tp[bom ? 'bom' : 'ruim']);
  if (bom && AVAL_SIMPLES[(nivel || 1) - 1] && Math.random() < 0.3) return pick(AVAL_SIMPLES[(nivel || 1) - 1]);
  // v8.6.6: com o ambiente bom (4 ou mais), às vezes elogia um enfeite que viu (decor: os ids, e 'toalha')
  if (bom && decor && decor.length && r[AVAL_CRIT.findIndex(c => c.id === 'amb')] >= 4 && Math.random() < 0.35){ const d = pick(decor); return d === 'toalha' ? enfeiteDe((PONTOS.find(p => p.nivel === nivel) || PONTOS[0]).id).elogio : AVAL_DECOR[d]; }
  let k = r.findIndex(v => v != null);
  r.forEach((v, i) => { if (v != null && (bom ? v > r[k] : v < r[k])) k = i; });
  if (!bom && semVeg){ const m = AVAL_CRIT.findIndex(c => c.id === 'menu'); if (r[m] != null && r[m] <= r[k]) return 'Não tinha nada vegetariano.'; }   // v8.6.11
  if (!bom && pouco && (nivel || 1) <= 2){ const m = AVAL_CRIT.findIndex(c => c.id === 'menu'); if (r[m] != null && r[m] <= r[k]) return pick(AVAL_POUCO); }   // v9.0.1
  if (!bom && lixo && AVAL_CRIT[k].id === 'amb') return 'Que cheiro de lixo!';
  if (!bom && fria && AVAL_CRIT[k].id === 'prato') return 'Comida meio fria.';   // v8.6.8: o prato esfriou no balcão
  const t = pick(AVAL_CRIT[k][bom ? 'bom' : 'ruim']);
  if ((nivel || 1) >= 4 && AVAL_TERRACO[t]) return AVAL_TERRACO[t];   // v12.14.3: no alto do prédio não há calçada
  return t === 'O PF estava caprichado!' && (nivel || 1) >= 3 ? 'O prato estava caprichado!' : t;   // v12.7: sem PF na Avenida e no Terraço
}
/* banco (v8.3): empréstimo pago em `parcelas` no fim de cada dia (um por vez, até o crédito do ponto).
   v8.3.2, amortização (tabela SAC): cada parcela é a amortização fixa (o valor ÷ `parcelas`) mais os juros do dia, `juros`
   sobre o saldo devedor (o que falta). Amortizar antes (adiantar parcelas ou quitar) abate o saldo e corta os juros que
   viriam; o prazo encurta. A folha, as contas e as parcelas saem mesmo sem dinheiro: o caixa pode fechar `neg` dias seguidos no
   negativo; no dia seguinte, se fechar no negativo de novo, o banco cobre o que falta, à força, com juros `forcado`.
   v8.3.1: a parcela que não cabe no dinheiro do fim do dia fica atrasada (atr); se no fim do dia seguinte não der para
   pagar a atrasada e a do dia, o banco toma a lanchonete e a carreira acaba */
const BANCO = { juros:0.03, parcelas:5, valores:[200, 500, 1000], neg:3, forcado:0.06, socorro:1 };   // v9.6.13: socorro = a 2ª chance do banco na História (0 desliga)
/* empréstimo no save: resto (o saldo devedor), amort (a amortização de cada parcela), j (juros ao dia), atr (parcela
   atrasada) e n (parcelas que faltam, calculado). Save da v8.3 ({ resto, n }, com os juros já somados): amort = resto ÷ n, sem juros */
function normEmprestimo(e){
  e = (e && typeof e === 'object') ? e : {};
  const resto = Math.max(0, Math.round(+e.resto) || 0);
  if (!resto) return { resto:0, n:0 };
  const amort = Math.max(1, Math.round(+e.amort) || Math.ceil(resto / clamp(Math.round(+e.n) || 1, 1, BANCO.parcelas)));
  const j = e.amort ? clamp(+e.j || 0, 0, 1) : 0, out = { resto, amort, j, n:Math.ceil(resto / amort) };
  if (e.atr) out.atr = true;
  if (+e.ini > 0) out.ini = Math.round(+e.ini);   // v8.7: sem parcela nem juros antes do dia ini
  if (e.ref) out.ref = true;                       // v8.7: é a reforma da garagem
  return out;
}
/* juros do dia sobre o saldo */
function jurosDe(e, dia){ return e.resto && !carencia(e, dia) ? Math.round(e.resto * e.j) : 0; }
/* v8.7: a reforma só cobra a partir do dia ini (dia: o dia que fecha; sem dia, vale sempre) */
function carencia(e, dia){ return !!(e.ini && dia != null && dia < e.ini); }
/* a parcela do fim do dia: a amortização (a última fecha a conta) mais os juros do dia */
function parcelaDe(e, dia){ return e.resto && !carencia(e, dia) ? Math.min(e.resto, e.amort) + jurosDe(e, dia) : 0; }
/* o que o banco cobra no fim do dia: com uma parcela atrasada, 2 amortizações e os juros (os de ontem já foram para o saldo) */
function devidoDe(e, dia){ return e.resto && !carencia(e, dia) ? Math.min(e.resto, e.amort * (e.atr ? 2 : 1)) + jurosDe(e, dia) : 0; }
/* as parcelas que faltam, pagando em dia (para mostrar na aba Banco) */
function tabelaDe(e){
  const out = []; let r = e.resto;
  while (r > 0 && out.length < 20){ const a = Math.min(r, e.amort); out.push(a + Math.round(r * e.j)); r -= a; }
  return out;
}
/* um empréstimo novo de v, pagando em dia: as parcelas e os juros somados */
function simulaEmprestimo(v, j){ const t = tabelaDe(normEmprestimo({ resto:v, amort:Math.ceil(v / BANCO.parcelas), j })); return { parcelas:t, juros:t.reduce((a, p) => a + p, 0) - v }; }
/* ============================================================
   MODO HISTÓRIA (v8.7): a campanha em capítulos. Cada capítulo tem um objetivo, que vale no fim de um dia (sem prazo: se não
   cumpriu, o capítulo segue), e conversas (balões sobre o salão) antes e depois. fala: { q:'bia'|'tonhao'|'dani', s:texto,
   nota?:rubrica em itálico }. save.cap (1 a 12; 13 = o Fim; 4, 6 e 9 esperam a mudança de ponto; v10.5.2: 11 capítulos, o 7 (Avenida) e o 10 (Terraço) são novos; v10.8: o 12, o molho da Rosa), save.capDia, save.capAzul, save.capVezes, save.capV (3), save.conversa ('antes'/'depois'/null).
   REFORMA: o empréstimo da reforma da garagem, que o save novo já traz (1ª parcela no fim do dia ini)
   ============================================================ */
const HIST = { on: !(typeof window !== 'undefined' && window.__semHist) };   // os testes antigos ligam window.__semHist: save novo sem a História
const REFORMA = { valor:1000, amort:100, juros:0.01, ini:2 };
const HISTORIA = [
  { cap:1, titulo:'A garagem da Rosa', ponto:'garagem', obj:{ azul:2 },
    antes:[
      { q:'tonhao', e:'alegre', s:'Panela no fogo, avental no lugar. Abre o portão, Bia!' },
      { q:'bia', e:'insegura', nota:'olhando a foto da mãe', s:'Será que eu dou conta, mãe?' },
      { q:'bia', e:'insegura', s:'E se não vier ninguém, tio?' },
      { q:'tonhao', e:'firme', s:'Vem. E a gente fecha o dia no azul, que o banco não espera.' }],
    depois:[
      { q:'bia', e:'alegre', s:'Dois dias no azul, tio! Eu nem acreditei.' },
      { q:'tonhao', s:'Pois acredite. Agora é aguentar a parcela todo dia.' }] },
  { cap:2, titulo:'A Dani chega', ponto:'garagem', obj:{ nota:2.4 },
    antes:[
      { q:'bia', e:'insegura', s:'Deixei a pia encher de novo. Não dou conta da mesa e da louça...' },
      { q:'tonhao', s:'Sozinha, ninguém dá. Pedi ajuda pra Dani, filha da vizinha.' },
      { q:'dani', e:'insegura', s:'Sou meio lenta ainda, mas aprendo rápido!' },
      { q:'bia', e:'alegre', s:'Então somos duas aprendendo.' }],
    depois:[
      { q:'dani', e:'alegre', s:'Ouvi um freguês dizer que aqui é tudo limpinho!' },
      { q:'bia', e:'alegre', s:'O Gúgou subiu, tio! Já tá em {nota}.', n0:2.4 },
      { q:'tonhao', s:'Devagar e sempre.' }] },
  { cap:3, titulo:'Casa cheia', ponto:'garagem', obj:{ quitar:true, nota:2.7, caixa:800 }, antesB:(sv) => !sv.emp.resto,
    fim:{ h:'Fim dos capítulos da Garagem', p:'Quando quiser, a mudança para a área industrial está na lojinha.' },   // v9.1: o cartão de fim do último capítulo de cada ponto
    antes:[
      { q:'bia', s:'O Gúgou tá cheio de comentário sobre a gente!' },
      { q:'dani', s:'Tem freguês perguntando se a gente vai abrir num lugar maior.' },
      { q:'bia', e:'insegura', s:'Lugar maior? A gente mal paga a reforma...', b:{ s:'Lugar maior? A gente acabou de pagar a reforma...' } },
      { q:'tonhao', s:'Primeiro quita a reforma. Depois junta pra mudança.', b:{ s:'E pagou. Agora junta pra mudança.' } }],
    depois:[
      { q:'bia', e:'firme', s:'Reforma quitada e o dinheiro da mudança guardado. Fui eu que juntei, tio!' },
      { q:'tonhao', nota:'cheirando o pote de cominho', s:'Cominho com açafrão... a Rosa ia rir de mim agora.' },
      { q:'bia', s:'Por quê, tio?' },
      { q:'tonhao', s:'Um dia eu te conto da Casa Aurora.' },
      { q:'bia', e:'firme', s:'Vou cobrar.' }] },
  // v9: os capítulos do primeiro ponto novo. O cap. 4 só começa na mudança (na lojinha); até lá save.cap fica em 4, "à espera" (v9.1: o `fim` do último capítulo de cada ponto é o cartão de fim)
  { cap:4, titulo:'Ponto novo', ponto:'industrial', obj:{ azul:3 },
    antes:[
      { q:'bia', e:'alegre', nota:'segurando a foto da mãe', s:'Olha só, mãe: aqui cabem vinte lugares!' },
      { q:'tonhao', s:'E aluguel todo dia. O pessoal da fábrica tem hora pra voltar.' },
      { q:'bia', e:'firme', s:'Então eu sirvo rápido e a gente fecha no azul. Já fiz isso na garagem.' }],
    depois:[
      { q:'tonhao', s:'Três dias no azul pagando aluguel. Tá provado, Bia.' },
      { q:'bia', e:'alegre', s:'Tá provado mesmo. E a moto não para de pedir marmita!' }] },
  { cap:5, titulo:'Hora do almoço', ponto:'industrial', obj:{ marmitas:6, nota:3.4, caixa:2000 },
    antes:[
      { q:'dani', s:'Os motoqueiros já sabem o meu nome!' },
      { q:'tonhao', s:'Marmita bem fechada e na hora. Quem sai da fábrica volta amanhã.' },
      { q:'bia', e:'firme', s:'E eu tô de olho na nota. Com ela boa, a gente vai pra Avenida Brasil.' }],
    depois:[
      { q:'bia', e:'alegre', s:'Juntei o dinheiro da mudança, tio! Agora é a Avenida Brasil.' },
      { q:'tonhao', e:'insegura', nota:'largando a colher', s:'Lá fica a Casa Aurora, do Bráulio. Vamos pra outro bairro, Bia.' },
      { q:'tonhao', s:'A estrela dele veio do molho da sua mãe. Eu não quero olhar pra aquela porta todo dia.' },
      { q:'bia', e:'firme', s:'Eu quero. Não, tio: a gente não vai se esconder dele.' },
      { q:'tonhao', e:'alegre', nota:'pegando a colher de volta', s:'...Falou igual à Rosa.' },
      { q:'dani', e:'alegre', s:'Então é lá que a gente vai abrir!' }],
    fim:{ h:'Fim dos capítulos da área industrial', p:'Quando quiser, a mudança para a Avenida Brasil está na lojinha.' } },
  // v9.1: os capítulos da Avenida Brasil. O cap. 6 só começa na mudança (na lojinha); até lá save.cap fica em 6, "à espera". O Bráulio é só citado
  { cap:6, titulo:'Do outro lado da rua', ponto:'avenida', obj:{ azul:3 },
    antes:[
      { q:'bia', e:'alegre', s:'Avenida Brasil, tio! Olha o movimento dessa calçada.' },
      { q:'tonhao', e:'insegura', nota:'olhando pela janela', s:'E ali, do outro lado da rua... a Casa Aurora.' },
      { q:'bia', e:'firme', nota:'virando a foto da mãe pra janela', s:'Daqui ela vê tudo. E ele vai ver a gente crescer.' },
      { q:'dani', s:'E aqui cabe até música ao vivo!' },
      { q:'tonhao', e:'insegura', nota:'olhando as caixas da mudança', s:'E as nossas coisinhas da garagem?' },
      { q:'bia', e:'firme', s:'Aqui é outro nível, tio. O que não combina, eu vendo. O novo tá no Luxo.' },
      { q:'dani', s:'Espelho, quadro de artista... Bi, eu vou ter medo de encostar em tudo!' },
      { q:'tonhao', s:'Casa nova, avental novo. Mas o tempero é o mesmo.' },
      { q:'dani', s:'E a espada da dona Cida?' },
      { q:'bia', e:'alegre', s:'Vai pra casa da mãe. Lá ela segue cuidando da gente.' },
      { q:'bia', s:'E a foto da mãe vem junto. Com moldura nova.' }],
    depois:[
      { q:'tonhao', s:'Três dias no azul com aluguel de gente grande.' },
      { q:'bia', s:'O pessoal do Bráulio passou duas vezes espiando pela janela.' },
      { q:'tonhao', e:'brava', s:'Atrevidos...' },
      { q:'bia', e:'alegre', s:'Deixa espiar, tio. Tem lugar na fila.' }] },
  // v10.5.2: um capítulo a mais na Avenida, para usar a Cami e os VIPs antes da nota de restaurante. Objetivo: contratar a Cami e 3 VIPs bem atendidos num dia, 3 vezes
  { cap:7, titulo:'Salão de gente grande', ponto:'avenida', obj:{ equipe:'cami', vip:3, vezes:3 }, antesB:(sv) => !!(sv.libera && sv.libera.cami !== 0 && sv.libera.cami != null) || !!(sv.equipe && sv.equipe.cami > 0),   // a Cami já apareceu
    antes:[
      { q:'bia', e:'firme', s:'Olha o tamanho desse salão. Preciso de mais gente, tio.', b:{ s:'Olha o tamanho desse salão. Com a Cami, dá pra cuidar de todo mundo.' } },
      { q:'tonhao', s:'Dizem que tem uma garçonete de rodízio procurando serviço por aqui.', b:{ s:'Garçonete de rodízio. Essa não cansa.' } },
      { q:'bia', e:'firme', s:'Então eu chamo. E VIP nenhum sai daqui de cara feia.', b:{ s:'E VIP nenhum sai daqui de cara feia.' } },
      { q:'dani', s:'Aqui vem gente importante mesmo!' }],
    depois:[
      { q:'bia', e:'alegre', s:'Três dias de VIP saindo feliz!' },
      { q:'dani', s:'A Cami é um foguete!' },
      { q:'tonhao', e:'alegre', s:'Salão redondo. E agora, Bia?' },
      { q:'bia', e:'firme', s:'Agora é cuidar da nota.' }] },
  { cap:8, titulo:'Nota de restaurante', ponto:'avenida', obj:{ nota:3.9, caixa:5000 },
    antes:[
      { q:'bia', s:'Aqui o Gúgou é mais exigente. Restaurante é outra régua.' },
      { q:'tonhao', s:'E como você quer a casa?' },
      { q:'bia', e:'firme', s:'Prato bonito, mesa limpa e ninguém esperando.' },
      { q:'dani', s:'E guardar dinheiro. Ouvi falar de um terraço lá no alto...' }],
    depois:[
      { q:'bia', e:'alegre', s:'Nota {nota}, e o dinheiro da mudança guardado!', n0:3.9 },
      { q:'tonhao', nota:'tirando o avental', s:'O Bráulio veio jantar aqui ontem. Pediu o executivo.' },
      { q:'bia', e:'firme', s:'Eu vi. Fui eu que servi.' },
      { q:'tonhao', s:'E ele?' },
      { q:'bia', e:'alegre', s:'Não disse nada. Mas raspou o prato.' },
      { q:'dani', s:'Próxima parada: o Terraço Suíça!' }],
    fim:{ h:'Fim dos capítulos da Avenida Brasil', p:'Quando quiser, a mudança para o Terraço Suíça está na lojinha.' } },
  // v10: os capítulos do Terraço Suíça. O cap. 9 só começa na mudança (na lojinha); até lá save.cap fica em 9, "à espera" (v10.5.2: eram 8 e 9)
  { cap:9, titulo:'Lá no alto', ponto:'terraco', obj:{ azul:3 }, depoisB:(sv) => !(sv.daniCursos && sv.daniCursos.confCaseira),
    antes:[
      { q:'bia', e:'alegre', s:'Último andar, tio! Dá pra ver a cidade inteira.' },
      { q:'tonhao', nota:'olhando o piano no canto', s:'E esse piano de cauda?' },
      { q:'bia', s:'Veio com o ponto. Um dia eu acho quem toque.' },
      { q:'tonhao', s:'Aqui ninguém vem com pressa. Vem pra comer do começo ao fim: bebida, entrada, prato e sobremesa.' },
      { q:'bia', e:'firme', nota:'olhando a foto da mãe', s:'Obrigada por me trazer até aqui, mãe. Daqui eu levo.' }],
    depois:[
      { q:'bia', s:'Três dias no azul pagando esse aluguel!' },
      { q:'tonhao', s:'Menos mesa, mais capricho. É outra cozinha.' },
      { q:'dani', e:'alegre', s:'Hoje uma mesa bateu palma pra minha sobremesa!', b:{ s:'Hoje uma mesa bateu palma pra gente!' } }] },
  // v10.5.2: um capítulo a mais no Terraço, para usar a Lia e os coquetéis antes da refeição perfeita. Objetivo: contratar a Lia e 8 coquetéis num dia, 3 vezes
  { cap:10, titulo:'A casa completa', ponto:'terraco', obj:{ equipe:'lia', drinks:8, vezes:3 },
    antes:[   // v12.5: a Cami traz a Lia e o Tonhão tem ciúme da cozinha (docs/ARCO.md §2.1)
      { q:'tonhao', e:'insegura', s:'Quatro tempos por mesa, Bia. Sozinho no fogão eu não venço.' },
      { q:'bia', e:'firme', s:'Então o senhor vai ter ajuda.' },
      { q:'cami', e:'alegre', s:'Eu sei quem! A Lia, que cozinhava no meu rodízio. Hoje ela faz curso de alta gastronomia.' },
      { q:'tonhao', e:'brava', s:'Ajudante na minha cozinha?...' },
      { q:'bia', e:'alegre', s:'Foi o senhor que me ensinou a pedir ajuda, tio.' },
      { q:'dani', s:'E o pessoal daqui gosta de um coquetel antes da entrada!' }],
    depois:[   // v12.5: a cena dos temperos (a Lia ganha lugar no Terraço sem gastar a vez da ARCO)
      { q:'lia', nota:'com os potes na mão', s:'Chef, arrumei os temperos em ordem alfabética.' },
      { q:'tonhao', e:'brava', s:'O cominho mora do lado do fogão há trinta anos! Volta tudo pro lugar.' },
      { q:'lia', e:'insegura', s:'Desculpa, chef. No rodízio ninguém sabia onde ficava nada.' },
      { q:'cami', e:'alegre', s:'Ela arrumou a cozinha inteira do rodízio numa noite, Tonhão. O dono quase chorou.' },
      { q:'tonhao', s:'Seu Tonhão, Cami. ...E aqui ninguém chora.' },
      { q:'tonhao', s:'Mas deixa o sal onde ela pôs.' },
      { q:'bia', e:'alegre', s:'A cozinha tá voando, tio!' }] },
  { cap:11, titulo:'Do começo ao fim', ponto:'terraco', obj:{ completas:6, nota:4.5 },
    antes:[
      { q:'tonhao', s:'Refeição completa é como música: não pode faltar nota.' },
      { q:'bia', e:'firme', s:'Bebida, entrada, prato e sobremesa, sem ninguém esperando. Deixa o salão comigo.' },
      { q:'dani', s:'Se faltar a sobremesa, eu choro.' }],
    depois:[
      { q:'bia', e:'alegre', s:'Nota {nota}, tio! No Terraço Suíça!', n0:4.5 },
      { q:'tonhao', nota:'guardando o pote de cominho', s:'Sabe quem ligou? O Bráulio. Disse que o Michelzão anda rondando a cidade.' },
      { q:'bia', s:'O guia das estrelas?' },
      { q:'tonhao', s:'Ele mesmo. Dizem que o crítico chega sem avisar.' },
      { q:'bia', e:'firme', s:'Que venha. A casa tá pronta todo dia.' }] },
  // v10.8: o molho da Rosa. Objetivo: aprender o molho (compra na lojinha) e servir 3 Pratos da Rosa num dia, 3 vezes
  { cap:12, titulo:'O molho da Rosa', ponto:'terraco', obj:{ compra:'rosa', rosa:3, vezes:3 },
    antes:[
      { q:'bia', e:'firme', s:'Tio, se o crítico vem, eu quero servir o molho da mãe.' },
      { q:'tonhao', e:'insegura', nota:'segurando o pote de cominho', s:'Aquele molho ficou na Casa Aurora, Bia. Dói mexer nisso.' },
      { q:'bia', e:'firme', s:'Dói mais deixar ele lá. Tá na hora de me contar.' },
      { q:'tonhao', s:'O molho da estrela era meu e da sua mãe. Cominho com açafrão... e o segredo dela.' },
      { q:'tonhao', s:'Uma pétala de rosa, posta na hora. O Bráulio nunca descobriu.' },
      { q:'bia', e:'alegre', s:'Então o molho volta pra casa. Me ensina.' }],
    depois:[
      { q:'bia', s:'Todo mundo pergunta que molho é esse, tio.' },
      { q:'tonhao', nota:'enxugando o olho no avental', s:'Igualzinho ao dela.' },
      { q:'cami', s:'Chefe, deixa a porta comigo. Eu organizo a fila e as mesas.' },
      { q:'bia', e:'firme', s:'Gerente de salão, Cami. Você merece.' }] },
  // v10.9: o crítico sem aviso. Objetivo: receber o crítico do Michelzão 2 vezes (guia.n de 2)
  { cap:13, titulo:'O crítico sem aviso', ponto:'terraco', obj:{ critico:2 },
    depoisB:(sv) => { const f = sv.guia && sv.guia.v && sv.guia.v[1], u = ultimoDia(sv); return !!(f && !f.it.reduce((a, x) => a + x, 0)) || !!(u && !(u.st > 0)); },
    antes:[
      { q:'tonhao', s:'O crítico do Michelzão não usa crachá. Senta, come e anota.' },
      { q:'bia', e:'firme', s:'Então a gente trata todo mundo como se fosse ele. Como sempre.' },
      { q:'cami', nota:'olhando o Gúgou', s:'Gente... tem comentário novo dizendo que o nosso molho é copiado.' },
      { q:'tonhao', e:'brava', s:'Isso tem bigode! Eu vou lá agora...' },
      { q:'bia', e:'firme', s:'Não vai, tio. Deixa o Bráulio falar. A gente cozinha.' }],
    depois:[
      { q:'bia', s:'Casa lotada por causa de um boato, e o crítico bem no meio.' },
      { q:'cami', s:'E a gente deu conta.', b:{ s:'E nem todo mundo saiu feliz.', e:'insegura' } },
      { q:'bia', e:'alegre', s:'Deu porque cada um segurou o seu canto. Obrigada, gente.', b:{ s:'Mas ninguém largou o seu canto. Obrigada, gente.', e:'firme' } },
      { q:'tonhao', nota:'lendo um cartão', s:'O Michelzão deixou um recado: a última visita é um jantar. A gente escolhe a noite.' },
      { q:'dani', e:'alegre', s:'A noite da estrela!' }] },
  // v10.10: a noite da estrela. Objetivo: ganhar a 1ª estrela do Michelzão (guia.est de 1); sem estrela, o capítulo segue e a noite pode ser marcada de novo
  { cap:14, titulo:'A noite da estrela', ponto:'terraco', obj:{ estrela:1 }, depoisB:(sv) => !!(sv.guia && sv.guia.bol && sv.guia.bol[5] === 0),   // o Bráulio saiu bravo
    antes:[
      { q:'tonhao', s:'O crítico vem de cara limpa. E o Bráulio reservou uma mesa.' },
      { q:'dani', s:'Ele vem provar o molho?!' },
      { q:'bia', e:'firme', s:'Vem procurar defeito. Não vai achar.' },
      { q:'tonhao', e:'alegre', s:'Panela no fogo, avental no lugar. É só você mandar, chefe.' },
      { q:'bia', e:'firme', nota:'olhando a foto da mãe', s:'Quando a casa estiver pronta, eu marco a noite.' }],
    depois:[
      { q:'braulio', e:'insegura', nota:'parado na porta, de saída', s:'Esse molho... é o da Rosa.', b:{ e:'insegura', nota:'voltando até a porta', s:'Eu saí sem me despedir. Mas esse cheiro... é o molho da Rosa.' } },
      { q:'bia', e:'firme', s:'É. E agora a cidade inteira sabe de quem é.' },
      { q:'braulio', s:'...Ela cozinhava melhor que eu.' },
      { q:'bia', e:'firme', s:'A porta fica aberta, chef. Pra jantar.' },
      { q:'tonhao', s:'Saiu calado. Pela primeira vez na vida.' },
      { q:'bia', e:'firme', s:'Agora o guia liga. Vai dormir, tio. Amanhã o telefone toca, e eu atendo.' }],
    fim:{ h:'Fim da história', p:'A casa segue aberta. Para mais estrelas, marque outra noite na lojinha.', p3:'A casa segue aberta, com a nota mais alta do guia na parede.' } }   // v11: o final; p3 quando a 1ª noite já dá 3 estrelas
];
/* v9.0.1: a conversa do cardápio, no fim do dia `dia` (ou do 1º dia completo depois dele, para saves antigos), só no Modo História.
   falas: o Tonhão ainda não fez curso; fez: já fez algum (básico de qualquer curso ou o avançado do PF). save.convCard: 'pend' | 1 (vista) */
/* v10.2.1, modo dev: o save do começo de cada capítulo (devCapitulo). n 1 a 13 e 14 (o Fim, depois do último; v10.9). Níveis da equipe: índices de STAFF (99 = o último);
   cursos do Tonhão { id:nível }; cursos da equipe e melhorias em listas de ids */
const DEV_CAPS = [
  { n:1,  dia:1,  ponto:'garagem',    pdia:1,  caixa:0,     nota:0,   eq:{ tonhao:0, dani:0, joca:0, cami:0, anselmo:0, lia:0 }, cursos:{}, dani:[], joca:[], cami:[], up:[] },
  { n:2,  dia:4,  ponto:'garagem',    pdia:1,  caixa:300,   nota:2.2, eq:{ tonhao:0, dani:1, joca:0, cami:0, anselmo:0, lia:0 }, cursos:{ pastel:{ garagem:1 } }, dani:[], joca:[], cami:[], up:['tenis'] },
  { n:3,  dia:8,  ponto:'garagem',    pdia:1,  caixa:500,   nota:2.5, eq:{ tonhao:2, dani:2, joca:0, cami:0, anselmo:0, lia:0 }, cursos:{ pastel:{ garagem:1 }, chapa:{ garagem:1 } }, dani:[], joca:[], cami:[], up:['tenis', 'ventilador'] },
  { n:4,  dia:13, ponto:'industrial', pdia:13, caixa:400,   nota:2.7, eq:{ tonhao:2, dani:2, joca:0, cami:0, anselmo:0, lia:0 }, cursos:{ pastel:{ garagem:1 }, chapa:{ garagem:1 }, fritos:{ garagem:1 } }, dani:[], joca:[], cami:[], up:['tenis', 'ventilador', 'bandeja', 'triturador'] },
  { n:5,  dia:17, ponto:'industrial', pdia:13, caixa:900,   nota:3.0, eq:{ tonhao:4, dani:3, joca:2, cami:0, anselmo:0, lia:0 }, cursos:{ pastel:{ garagem:1 }, chapa:{ garagem:1 }, fritos:{ garagem:1 }, assados:{ industrial:1 }, veg:{ industrial:1 } }, dani:['confCaseira'], joca:[], cami:[], up:['tenis', 'ventilador', 'bandeja', 'triturador', 'corrida'] },
  { n:6,  dia:30, ponto:'avenida',    pdia:30, caixa:600,   nota:3.2, eq:{ tonhao:4, dani:3, joca:2, cami:0, anselmo:0, lia:0 }, cursos:{ pastel:{ garagem:1 }, chapa:{ garagem:1 }, fritos:{ garagem:1 }, assados:{ industrial:1 }, veg:{ industrial:1 } }, dani:['confCaseira'], joca:[], cami:[], up:['tenis', 'ventilador', 'bandeja', 'triturador', 'corrida'] },
  { n:7,  dia:34, ponto:'avenida',    pdia:30, caixa:1500,  nota:3.5, eq:{ tonhao:6, dani:4, joca:3, cami:0, anselmo:2, lia:0 }, cursos:{ pastel:{ garagem:1 }, chapa:{ garagem:1 }, fritos:{ garagem:1 }, assados:{ industrial:1 }, veg:{ industrial:1 }, restaurante:{ avenida:1 } }, dani:['confCaseira', 'confGourmet'], joca:['espresso'], cami:[], up:['tenis', 'ventilador', 'bandeja', 'triturador', 'corrida'] },
  { n:8,  dia:38, ponto:'avenida',    pdia:30, caixa:2500,  nota:3.5, eq:{ tonhao:6, dani:4, joca:3, cami:1, anselmo:2, lia:0 }, cursos:{ pastel:{ garagem:1 }, chapa:{ garagem:1 }, fritos:{ garagem:1 }, assados:{ industrial:1 }, veg:{ industrial:1 }, restaurante:{ avenida:1 } }, dani:['confCaseira', 'confGourmet'], joca:['espresso'], cami:[], up:['tenis', 'ventilador', 'bandeja', 'triturador', 'corrida'] },
  { n:9,  dia:50, ponto:'terraco',    pdia:50, caixa:1500,  nota:3.9, eq:{ tonhao:6, dani:4, joca:3, cami:2, anselmo:2, lia:0 }, cursos:{ pastel:{ garagem:1 }, chapa:{ garagem:1 }, fritos:{ garagem:1 }, assados:{ industrial:1 }, veg:{ industrial:1 }, restaurante:{ avenida:1 } }, dani:['confCaseira', 'confGourmet'], joca:['espresso'], cami:['agil'], up:['tenis', 'ventilador', 'bandeja', 'triturador', 'corrida'] },
  { n:10, dia:54, ponto:'terraco',    pdia:50, caixa:4000,  nota:4.2, eq:{ tonhao:99, dani:99, joca:99, cami:2, anselmo:2, lia:0 }, cursos:{ pastel:{ garagem:1 }, chapa:{ garagem:1 }, fritos:{ garagem:1 }, assados:{ industrial:1 }, veg:{ industrial:1 }, restaurante:{ avenida:1 }, entradas:{ terraco:1 }, alta:{ terraco:1 } }, dani:['confCaseira', 'confGourmet', 'confAlta'], joca:['espresso'], cami:['agil'], up:['tenis', 'ventilador', 'bandeja', 'triturador', 'corrida'] },
  { n:11, dia:58, ponto:'terraco',    pdia:50, caixa:6000,  nota:4.2, eq:{ tonhao:99, dani:99, joca:99, cami:2, anselmo:2, lia:1 }, cursos:{ pastel:{ garagem:1 }, chapa:{ garagem:1 }, fritos:{ garagem:1 }, assados:{ industrial:1 }, veg:{ industrial:1 }, restaurante:{ avenida:1 }, entradas:{ terraco:1 }, alta:{ terraco:1 } }, dani:['confCaseira', 'confGourmet', 'confAlta'], joca:['espresso'], cami:['agil'], up:['tenis', 'ventilador', 'bandeja', 'triturador', 'corrida'] },
  { n:12, dia:64, ponto:'terraco',    pdia:50, caixa:10000, nota:4.6, eq:null, cursos:null, dani:null, joca:null, cami:null, up:null, semRosa:true },   // v10.8: o molho da Rosa: tudo no máximo (como o Fim) menos o molho e a gerência
  { n:13, dia:64, ponto:'terraco',    pdia:50, caixa:10000, nota:4.6, eq:null, cursos:null, dani:null, joca:null, cami:null, up:null },   // v10.9: o crítico sem aviso: como o 12, com o molho e a gerência comprados
  { n:14, dia:64, ponto:'terraco',    pdia:50, caixa:10000, nota:4.6, eq:null, cursos:null, dani:null, joca:null, cami:null, up:null },   // v10.10: a noite da estrela: como o 13, com duas fichas de 8 do crítico (devCapitulo)
  { n:15, dia:64, ponto:'terraco',    pdia:50, caixa:10000, nota:4.6, eq:null, cursos:null, dani:null, joca:null, cami:null, up:null, guiaEst:1, guiaVisto:1 }   // v11: com 1 estrela já vista. O Fim: o mesmo que "Tudo no máximo" (devEquipe('max') e devMelhorias(true)), com a Lia, o molho e a gerência
];
/* v12, os Desafios: dias avulsos, cada um num ponto e com uma regra, que valem medalha de bronze (1), prata (2) ou ouro (3) pelas estrelas do dia. Só a melhor fica (save.desafios).
   cap: a linha da DEV_CAPS que monta o save do dia; dia: o número do dia (diaOf); mod: sem (pessoas fora da equipe), up (melhorias a mais), groups (grupos ×), meta (as três metas ×, arredondadas para 5),
   semente (v12.3: o sorteio da agenda do dia e de cada grupo sai dela, e por isso os clientes são sempre os mesmos; ver TESTES), tipo/tipoP (no lugar do tipo do dia da semana); cond(stats): a regra que precisa valer no fim (ou nenhuma); aviso: a frase da introdução; falhou: a frase de quando a cond não vale */
const DESAFIOS = [
  { id:'soBia',    nome:'Só a Bia',       cap:5, dia:17, mod:{ sem:['dani', 'joca', 'cami', 'anselmo', 'lia'], groups:1, meta:1.2 }, semente:8102, cond:null,
    aviso:'Hoje a Bia segura o salão sozinha. O tio fica na cozinha.', falhou:'' },
  { id:'semBravo', nome:'Ninguém bravo',  cap:8, dia:38, mod:{ groups:0.5, meta:0.6 }, semente:8205, cond:s => s.lost === 0,
    aviso:'Hoje ninguém pode sair bravo da Avenida.', falhou:'Alguém saiu bravo.' },
  { id:'efood',    nome:'Hora do eFood',  cap:5, dia:17, mod:{ tipo:'entregador', tipoP:0.45, groups:0.55, meta:0.65 }, semente:8308, cond:s => s.lostBy.retirada === 0,
    aviso:'O eFood mandou entregador que não acaba mais!', falhou:'Um entregador saiu sem a marmita.' },
  /* v12.1: mod.evento (o evento de bairro do dia, forçado, sem sorteio; na junina, a barraca já montada), mod.tvs (as TVs ligadas: equipe.tvs) */
  { id:'junina',   nome:'Festa junina',   cap:8, dia:38, mod:{ evento:'junina', groups:0.55, meta:2.8 }, semente:8408, cond:null,
    aviso:'Festa junina lotada: o bairro inteiro veio!', falhou:'' },
  { id:'jogo',     nome:'Jogo do Brasil', cap:5, dia:17, mod:{ evento:'jogo', up:['tvs'], tvs:1, groups:0.55, meta:1.75 }, semente:8505, cond:null,
    aviso:'Jogo do Brasil e a casa cheia de torcedor!', falhou:'' },
  /* mod.critico (a 1ª visita do crítico, sem boato), mod.vip (a chance de VIP de cada grupo); as cond leem o stats.criticoH (corações com que o crítico saiu: 0 se foi embora bravo ou não saiu) e o stats.saiMin (o menor número de corações com que um grupo pagou) */
  { id:'critico',  nome:'Noite do crítico', cap:13, dia:64, mod:{ critico:true, groups:0.45, meta:1.07 }, semente:8603, cond:s => s.criticoH >= 5,
    aviso:'O crítico do Michelzão vem hoje. Ninguém sabe qual mesa é a dele.', falhou:'O crítico não saiu com todos os corações.' },
  { id:'vips',     nome:'VIPs exigentes', cap:13, dia:64, mod:{ vip:1, groups:0.4, meta:0.6 }, semente:8712, cond:s => s.lost === 0 && s.saiMin >= 4,
    aviso:'Hoje só vem gente exigente.', falhou:'Uma mesa saiu descontente.' }
];
const MEDALHAS = ['sem medalha', 'bronze', 'prata', 'ouro'];
/* v12.2, o Teste de habilidade (só no modo dev): quatro fases padrão, uma por ponto, no formato da DESAFIOS (o dia é montado como o de um Desafio: `mod.groups` e `mod.meta` 1, o save de mentira
   "Tudo no máximo"; na Garagem, sem `mod.sem`: só a Bia e o Tonhão). `semente`: o sorteio da agenda do dia (S) e de cada grupo (S × 1000 + i) sai dela, e por isso os clientes são sempre os mesmos.
   TESTE_LS: a chave do aparelho com as tentativas de cada fase ({ garagem:3, ... }); fica fora do save */
const TESTES = [
  { id:'garagem',    nome:'Garagem',          cap:3,  dia:7,  mod:{ groups:1, meta:1 }, semente:7001 },
  { id:'industrial', nome:'Área industrial',  cap:5,  dia:17, mod:{ groups:1, meta:1 }, semente:7002 },
  { id:'avenida',    nome:'Avenida Brasil',   cap:8,  dia:38, mod:{ groups:1, meta:1 }, semente:7003 },
  { id:'terraco',    nome:'Terraço Suíça',    cap:11, dia:58, mod:{ groups:1, meta:1 }, semente:7004 }
];
const TESTE_LS = 'lcc-teste';
/* v12.10.5: a lista dos relatórios do Teste e dos Desafios (a mais velha primeiro), guardada no aparelho, fora do save; recomeçar do zero não apaga */
const RELS_LS = 'lcc-relatorios';
const RELS_MAX = 200;
const TESTE_FORMATO = 3;   // o número do formato do relatório (1ª linha: LCC-TESTE 3; o 2 ganhou o tipo do aparelho, o 3 a linha Equipe)
/* v12.4, o máximo do ponto (Game.maxDoPonto): o Teste e os Desafios trazem o que a campanha dá até o ponto da linha `cap` da DEV_CAPS e até o capítulo, tudo no nível mais alto. A equipe padrão (o que cada um faz sem
   configurar), por ponto, no formato da equipe guardada do Teste (lcc-teste, chave eq-<id>): { dani:{ vem, tasks }, joca:{ vem, tasks }, cami:{ vem, tasks }, anselmo:{ vem }, lia:{ vem } } (só quem o ponto tem; o Tonhão sempre vem).
   Joca na Avenida em diante: o café (espresso) é a vaga fixa dele, sem tarefa guardada */
const TESTE_EQ_PADRAO = {
  garagem:    { dani:{ vem:1, tasks:['pratos', 'lavar', 'suco'] } },
  industrial: { dani:{ vem:1, tasks:['cafe', 'doce'] }, joca:{ vem:1, tasks:['lixo', 'lavar', 'pratos'] } },
  avenida:    { dani:{ vem:1, tasks:['doce'] }, joca:{ vem:1, tasks:[] }, cami:{ vem:1, tasks:['lixo', 'lavar', 'pratos', 'suco'] }, anselmo:{ vem:1 } },
  terraco:    { dani:{ vem:1, tasks:['doce'] }, joca:{ vem:1, tasks:[] }, cami:{ vem:1, tasks:['lixo', 'lavar', 'pratos', 'suco'] }, anselmo:{ vem:1 }, lia:{ vem:1 } }
};
const TESTE_PESSOAS = ['dani', 'joca', 'cami', 'anselmo', 'lia'];
const TESTE_NOMES = { dani:'Dani', joca:'Joca', cami:'Cami', anselmo:'Anselmo', lia:'Lia' };
function testeNivel(t){ return pontoOf(DEV_CAPS[clamp(Math.round(+t.cap) || 1, 1, DEV_CAPS.length) - 1].ponto).nivel; }   // o nível do ponto da fase (ou do Desafio)
function testeTem(q, nv){ return q === 'dani' || (q === 'joca' && nv >= 2) || ((q === 'cami' || q === 'anselmo') && nv >= 3) || (q === 'lia' && nv >= 4); }   // quem a campanha tem no ponto de nível nv
/* o nível mais alto de cada pessoa no ponto nv e no capítulo cap (0 = não vem ao ponto): o Tonhão, o teto do ponto (2, 4, 6 ou 8; v12.10.3), a Dani 4, o Joca 4, a Cami 3 (Avenida), 4 (Terraço) ou 5 (a gerência, do cap. 12), o Anselmo 2 ou 3, a Lia 3 (v12.5) */
function testeNivelMax(q, nv, cap){
  if (!testeTem(q, nv) && q !== 'tonhao') return 0;
  if (q === 'tonhao') return 2 * nv;   // v12.10.3: o teto do ponto jogado (2, 4, 6 ou 8)
  if (q === 'dani' || q === 'joca') return STAFF[q].levels.length - 1;
  if (q === 'cami') return nv >= 4 ? (cap >= 12 ? STAFF.cami.levels.length - 1 : 4) : 3;
  if (q === 'anselmo') return nv >= 4 ? 3 : 2;
  return STAFF.lia.levels.length - 1;   // v12.5: a Lia no nível 3, com os dois cursos
}
/* as tarefas que a lojinha mostraria para a pessoa no ponto nv com tudo comprado: a Dani, as de DANI_TASKS; o Joca e a Cami, só as básicas (a máquina vem da jarra ou do curso do Anselmo; o doce, do curso de confeitaria; o espresso, do Joca, tira o cafezinho da Dani) */
function testeTarefas(q, nv){
  const up = { maquina:true, confCaseira:nv >= 2, espresso:nv >= 3 };
  return (q === 'dani' ? DANI_TASKS.map(t => t.id) : BASICAS).filter(id => daniTaskOk(id, up, PONTOS[nv - 1]));
}
/* quantas tarefas a pessoa faz ao mesmo tempo no nível máximo do ponto (o café do Joca, com o espresso, ocupa 1 vaga fixa) */
function testeVagas(q, nv, cap){ return STAFF[q].levels[testeNivelMax(q, nv, cap)].tasks - (q === 'joca' && nv >= 3 ? 1 : 0); }
/* quem cuida das tarefas básicas com a equipe eq (o formato guardado): a Cami, senão o Joca, senão a Dani (a regra do donoBasico) */
function testeDono(eq){ return eq.cami && eq.cami.vem ? 'cami' : eq.joca && eq.joca.vem ? 'joca' : eq.dani && eq.dani.vem ? 'dani' : null; }
/* as tarefas da pessoa que ela de fato faz (as básicas, quando há outro dono, ficam guardadas e não valem: as da Dani e as do Joca) */
function testeEfetivas(q, eq){ const x = eq[q]; return !x || !x.vem || !x.tasks ? [] : q === 'cami' ? x.tasks : q === 'joca' ? (testeDono(eq) === 'joca' ? x.tasks : []) : testeDono(eq) === 'dani' ? x.tasks : x.tasks.filter(t => BASICAS.indexOf(t) < 0); }
function testeEqPadrao(t){ return JSON.parse(JSON.stringify(TESTE_EQ_PADRAO[pontoOf(DEV_CAPS[clamp(Math.round(+t.cap) || 1, 1, DEV_CAPS.length) - 1].ponto).id] || {})); }
/* a equipe guardada (ou qualquer lixo no lugar dela) no formato certo para a fase t: pessoa que o ponto não tem sai; sem escolha, a padrão; tarefa que não vale (ou repetida) sai; o que passa das vagas (só o que a pessoa de fato faz) sai */
function testeEqNorm(t, e){
  const nv = testeNivel(t), pad = testeEqPadrao(t), out = {};
  e = e && typeof e === 'object' && !Array.isArray(e) ? e : {};
  TESTE_PESSOAS.forEach(q => {
    if (!testeTem(q, nv)) return;
    const x = e[q] && typeof e[q] === 'object' ? e[q] : pad[q], o = { vem:x.vem === 0 || x.vem === false ? 0 : 1 };
    if (q === 'dani' || q === 'joca' || q === 'cami'){
      const ok = testeTarefas(q, nv), tk = Array.isArray(x.tasks) ? x.tasks : pad[q].tasks;
      o.tasks = tk.filter((id, i) => ok.indexOf(id) >= 0 && tk.indexOf(id) === i);
    }
    out[q] = o;
  });
  ['dani', 'joca', 'cami'].forEach(q => {   // o limite de vagas: só as tarefas que de fato vale contam, e as que sobram saem do fim da lista
    const x = out[q]; if (!x) return;
    let n = 0; const vagas = testeVagas(q, nv, t.cap), ef = testeEfetivas(q, out);
    x.tasks = x.tasks.filter(id => ef.indexOf(id) < 0 || ++n <= vagas);
  });
  return out;
}
const TESTE_AVISO = 'Jogue um dia como sempre. No fim, copie o relatório e mande.';
/* save.desafios: { id: 0 a 3 } só dos ids da DESAFIOS e com inteiros (a melhor medalha de cada um) */
function normDesafios(d){
  const o = {}; d = d && typeof d === 'object' ? d : {};
  DESAFIOS.forEach(x => { const v = d[x.id]; if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 3) o[x.id] = v; });
  return o;
}
const HIST_CARDAPIO = { dia:2,   // v9.6.2: no fim do dia 2 (antes, do dia 1), para a 1ª lojinha ficar sem empurrão
  falas:[ { q:'bia', e:'insegura', s:'Tio, um monte de gente perguntou se só tem PF e coxinha... Eu não soube o que dizer.' },
          { q:'tonhao', s:'É... a Rosa fazia um pastel que era uma beleza. Eu nunca aprendi.' },
          { q:'bia', s:'E se o senhor fizesse um curso? Tem uns baratinhos...' },
          { q:'tonhao', s:'Tá bom, tá bom. Vê aí no Cardápio da lojinha o que cabe no bolso.' } ],
  fez:[ { q:'bia', s:'O pessoal adorou o prato novo!' },
        { q:'tonhao', s:'Então vou fazer mais cursos. Tá tudo no Cardápio da lojinha.' } ] };
/* v9.0.2: a conversa da divulgação, no fim do dia anterior ao DIVULGA_DIA, só no Modo História (a lojinha abre na Divulgação).
   save.convDiv: 'pend' | 1 (vista). v9.0.3: enquanto pendente, a divulgação não abre (o movimento da inauguração segue) */
const HIST_DIVULGA = {
  falas:[ { q:'tonhao', s:'A festa da inauguração acabou, Bia. Daqui pra frente, quem vem é porque ouviu falar da gente.' },
          { q:'bia', e:'insegura', s:'No boca a boca? Então vai ter dia fraco...' },
          { q:'bia', e:'alegre', s:'E se a gente fizer panfleto? Eu entrego no ponto de ônibus antes de abrir!' },
          { q:'tonhao', nota:'coçando a cabeça', s:'Panfleto custa, mas traz o movimento de sempre. E tem as redes sociais, pra quem tem lugar pra tanta gente.' },
          { q:'bia', s:'Vou ver na Divulgação da lojinha o que compensa.' } ] };
/* v9.6.13: a 2ª chance do banco, só no Modo História e uma vez por carreira (BANCO.socorro): em vez de tomar a lanchonete, o banco segura a parcela atrasada.
   save.socorro: 0 | 1 (já usou); save.convSocorro: 0 | 'pend' | 1 */
const HIST_SOCORRO = {
  falas:[ { q:'tonhao', s:'O banco ligou, Bia. Deixa que eu falo com o gerente.' },
          { q:'bia', e:'insegura', s:'Não, tio. A dívida tá no meu nome. Eu ligo.' },
          { q:'bia', e:'insegura', nota:'desligando o telefone, com a mão tremendo', s:'Ele segurou a parcela desta vez.' },
          { q:'tonhao', e:'alegre', s:'Tremeu, mas ligou. E é só desta vez: na próxima, ele toma a lanchonete. Olha o caixa antes de comprar.' } ],
  firme:[ { q:'bia', e:'firme', nota:'desligando o telefone', s:'Falei com o gerente, tio. Ele segurou a parcela desta vez.' },
          { q:'tonhao', s:'E na próxima?' },
          { q:'bia', e:'firme', s:'Na próxima ele toma a lanchonete. Não vai ter próxima: eu olho o caixa antes de comprar.' } ] };
/* v11.2: a versão do socorro do banco pelo ponto do save: `firme` no nível 3 ou mais (Avenida e Terraço), `falas` nos outros (save sem ponto = Garagem) */
function socorroFalas(sv){ return pontoOf(sv && sv.salao && sv.salao.ponto).nivel >= 3 ? HIST_SOCORRO.firme : HIST_SOCORRO.falas; }
/* v10.1: o cliente exigente do Terraço, no fim do 1º dia em que um veio (só no Modo História). save.convExig: 0 | 'pend' | 1 */
const HIST_EXIGENTE = {
  falas:[ { q:'tonhao', s:'Bia, que plaquinha de duas estrelas era aquela na mesa?' },
          { q:'bia', e:'firme', s:'Cliente exigente, tio. Quer a bebida antes da entrada, o salão em ordem e o prato da casa.' },
          { q:'tonhao', s:'E se ele gostar?' },
          { q:'bia', s:'Paga como ninguém. Se sair bravo, a cidade inteira fica sabendo. Deixa comigo.' } ] };
/* v10.9: a conversa da 1ª visita do crítico, no fim do dia dela (antes do cartão da ficha). save.convCrit: 0 | 'pend' | 1 */
const HIST_CRITICO = { qualB:(sv) => { const f = sv.guia && sv.guia.v && sv.guia.v[0]; return !!(f && !f.it.reduce((a, x) => a + x, 0)); }, falas:[
  { q:'dani', s:'Bi! Aquele freguês sozinho... ele tinha um caderninho!', b:{ s:'Bi! Aquele freguês que saiu de cara fechada... ele tinha um caderninho!' } },
  { q:'bia', e:'firme', s:'Eu desconfiei. Servi como sirvo todo mundo.', b:{ e:'firme', s:'Logo ele! Da próxima vez, ele sai sorrindo.' } },
  { q:'tonhao', s:'Era ele. E deixou a ficha da visita. Olha aí.' } ] };
/* v10.10: a conversa de quando a noite da estrela termina sem nenhuma estrela (só a primeira vez). save.guia.convRec: 0 | 1 */
const HIST_RECOMENDA = { falas:[
  { q:'tonhao', e:'insegura', s:'O guia ligou. Somos "recomendados".' },
  { q:'bia', s:'Recomendado não é estrela.' },
  { q:'bia', e:'firme', s:'Mas ele volta. Eu arrumo a casa e marco outra noite.' } ] };
/* v11.11.1: a conversa da 1ª nota baixa do dia: as estrelas do fim da fase (`estrelas` ou menos) ou a nota do dia no Gúgou (`ate` ou menos, com `n` ou mais avaliações), só no Modo História. save.convNota: 0 | 'pend' | 1 */
const HIST_NOTA = { on:true, estrelas:2, ate:2, n:3, qualB:(sv) => { const u = ultimoDia(sv); return !!u && !u.perd && (u.av == null || u.av > HIST_NOTA.ate * 10); }, falas:[
  { q:'bia', e:'insegura', nota:'olhando a nota no Gúgou', s:'Eu me esforcei tanto hoje, tio... e não agradei todo mundo. Por quê?', b:{ nota:'olhando as estrelas do dia', s:'Eu me esforcei tanto hoje, tio... e não saiu como eu queria. Por quê?' } },
  { q:'tonhao', s:'É a vida, Bia. Prato que agrada a cidade inteira não existe.', b:{ s:'É a vida, Bia. Nem todo dia sai redondo.' } },
  { q:'tonhao', e:'firme', s:'O importante é melhorar um pouquinho a cada dia.' },
  { q:'bia', e:'firme', s:'Então amanhã eu faço melhor.' } ] };
/* v10.5.2: as conversas do meio do capítulo 3 (Garagem), só no Modo História: ficam pendentes no fim do 1º dia em que save.cap === 3 e a reforma zerou
   (convQuit: 0 | 'pend' | 1) ou a nota geral do Gúgou chegou à nota mínima da Garagem (convTeto). Se o capítulo se cumpre no mesmo dia, passam direto a 1 */
const HIST_QUITOU = {
  falas:[ { q:'bia', e:'alegre', s:'A reforma tá paga, tio! Não devo mais nada ao banco.' },
          { q:'tonhao', nota:'rasgando o carnê', s:'A garagem da Rosa é nossa de novo.' },
          { q:'dani', s:'E agora, o dinheiro vai pra onde?' },
          { q:'bia', s:'Pro cofrinho da mudança.' } ] };
const HIST_TETO = {
  falas:[ { q:'dani', s:'Bi, olha o Gúgou! Nota {nota}!', n0:2.7 },
          { q:'bia', s:'Será que sobe mais?' },
          { q:'tonhao', s:'Garagem tem teto, Bia. Pra nota subir de verdade, só num lugar maior.' },
          { q:'bia', e:'firme', s:'Então eu junto pra mudança.' } ] };
/* v9.6.10: o presente da vizinha, no fim do dia 1 (só no Modo História): ao terminar, a espada-de-são-jorge fica à mostra, de graça. save.convPlanta: 0 | 'pend' | 1 */
const HIST_PLANTA = { dia:1,
  falas:[ { q:'tonhao', nota:'com um vaso na mão', s:'A dona Cida, aqui do lado, mandou de presente pela inauguração.' },
          { q:'bia', e:'alegre', s:'Uma espada-de-são-jorge! Vai ficar na entrada.' },
          { q:'tonhao', s:'Dizem que espanta mau-olhado. E freguês mal-humorado, quem sabe.' } ] };
/* v10.5.3, a vontade da freguesia (só na carreira, nunca o entregador): antes dos cursos de Confeitaria caseira (doce, a partir do `dia` na área industrial, `nivel` 2)
   e de Barista: espresso (café, a partir do `dia` na Avenida, `nivel` 3; nos pontos acima, desde o 1º dia), o grupo sorteia a vontade com a chance de pedir com o curso vezes
   min(max, 1 + cresce × (dia de vontade − 1)); a mesa mostra o ícone apagado por `balao` s, a nota do Cardápio perde `menos` por vontade e, com chance `coment`, o comentário pede o que faltou.
   No Modo História, no fim do dia `conversa` de vontade (e a cada `repete` dias, a curta) a equipe conversa sobre isso. save.vontDoce, save.vontCafe: 0 | 'pend' | dia em que a conversa foi vista */
const VONTADE = { doce:{ nivel:2, dia:4 }, cafe:{ nivel:3, dia:3 }, cresce:0.25, max:2, menos:0.3, coment:0.4, balao:4, conversa:3, repete:3 };
const HIST_VONTADE_DOCE = {
  falas:[ { q:'bia', s:'Tio, hoje de novo: um monte de mesa pediu sobremesa.' },
          { q:'dani', s:'As famílias saem daqui e vão comer doce na padaria da esquina.' },
          { q:'tonhao', s:'Freguês que vai comer doce em outro lugar um dia não volta.' },
          { q:'dani', s:'Com o curso de confeitaria, eu resolvo isso!', s2:'Falta alguém aqui que faça o curso de confeitaria.' },
          { q:'bia', s:'Boa, Dani. Vou ver o curso no Cardápio da lojinha.', s2:'Boa ideia. Vou ver o curso no Cardápio da lojinha.' } ],
  curta:[ { q:'dani', s:'Pediram sobremesa de novo hoje, Bi...', s2:'Pediram sobremesa de novo hoje, Bia...' } ] };
const HIST_VONTADE_CAFE = {
  falas:[ { q:'bia', s:'Os executivos pedem um espresso depois do almoço, e a gente só tem o cafezinho.' },
          { q:'joca', s:'No café da esquina tem fila pra cappuccino!' },
          { q:'tonhao', s:'Avenida é assim: o povo quer café de máquina.' },
          { q:'joca', s:'Se eu fizer o curso de barista... acho que eu tiro um espresso bom.', s2:'Com alguém que faça o curso de barista, sai espresso daqui também.' },
          { q:'bia', e:'firme', s:'Fechado, Joca. O curso tá no Cardápio da lojinha.', s2:'Fechado. O curso tá no Cardápio da lojinha.' } ],
  curta:[ { q:'joca', s:'Mais gente pedindo espresso hoje...' } ] };
/* o dia de vontade no ponto (1 = o 1º) de `qual` ('doce' ou 'cafe') no dia `n` da carreira, ou 0 se ainda não há (ponto baixo, dia cedo ou curso feito) */
function vontadeDia(sv, ponto, qual, n){
  const V = VONTADE[qual], up = sv.up || {};
  if (qual === 'doce' ? up.confCaseira : up.espresso) return 0;
  if (!ponto || ponto.nivel < V.nivel) return 0;
  const dnp = diaNoPonto(sv, n);
  if (ponto.nivel === V.nivel) return dnp >= V.dia ? dnp - V.dia + 1 : 0;
  return Math.max(0, dnp);
}
/* as falas da conversa da vontade: quem não está contratado (a Dani no doce, o Joca no espresso) tem a fala dada ao Tonhão */
function vontadeFalas(qual, sv, curta){
  const H = qual === 'doce' ? HIST_VONTADE_DOCE : HIST_VONTADE_CAFE, quem = qual === 'doce' ? 'dani' : 'joca', eq = (sv && sv.equipe) || {};
  const fora = !(eq[quem] > 0);
  return (curta ? H.curta : H.falas).map(f => {
    const g = Object.assign({}, f); delete g.s2;
    if (fora) { if (f.q === quem) g.q = 'tonhao'; if (f.s2) g.s = f.s2; }
    return g;
  });
}
/* v9.6.2: a conversa dos entregadores, só no Modo História. v9.6.4: fica pendente no fim do dia anterior ao 1º com motoboy (dia 4) e toca antes de todas as outras conversas de cartão. save.convEnt: 'pend' | 1 (vista) */
const HIST_ENTREGA = { dia:4,
  falas:[ { q:'bia', s:'Tio, que história é essa de motoqueiro vindo buscar marmita?' },
          { q:'tonhao', nota:'mostrando o celular', s:'Pus a gente no eFood, o aplicativo de entrega. O pedido cai direto aqui na cozinha.' },
          { q:'bia', s:'E o moço vai esperar em pé no balcão? Se a gente demorar, ele vai embora bravo...' },
          { q:'tonhao', s:'Então marmita pronta, leva logo pro balcão. O eFood fica com um pedaço, mas é freguês que nem cabe no salão.' },
          { q:'bia', s:'E dá pra deixar umas prontas antes?' },
          { q:'tonhao', s:'Sem estufa, esfria. Por enquanto, só sai na hora.' } ] };
/* v9.2, doces da Confeitaria caseira (a geladeirinha de doces): cada doce vale R$ 7 na conta (ingrediente R$ 2); ao terminar de comer, o grupo
   pode pedir `randi(1, size)` doces (chance por tipo, VIP +vip; nunca o entregador); a marmita vem "+ doce" em `marmita` das vezes */
/* v9.3: com o curso Confeitaria gourmet (up.confGourmet) a vitrine refrigerada serve os gourmet, que saem do sorteio dos caseiros: R$ 16 cada
   (ingrediente R$ 4) e +AVAL.amb.doce no Ambiente de quem comeu. `todos` dá o índice do desenho (0 a 2 caseiros, 3 a 5 gourmet) */
const DOCES = { preco:9, ingred:3, vip:0.2, marmita:0.3, gourmetPreco:22, gourmetIngred:6,   // v12.7: R$ 9, 22 e 44 (caseiro, gourmet, alta confeitaria; o preço segue a confeitaria que o ponto tem) e o ingrediente na mesma proporção
  caseira:[ { id:'bolo', nome:'Bolo de pote' }, { id:'brigadeiro', nome:'Brigadeiro de colher' }, { id:'pudim', nome:'Pudim' } ],
  gourmet:[ { id:'shortcake', nome:'Shortcake de morango' }, { id:'torta', nome:'Torta de limão' }, { id:'brigGourmet', nome:'Brigadeiro gourmet' } ],
  alta:[ { id:'entremet', nome:'Entremet de chocolate' }, { id:'milfolhas', nome:'Mil-folhas' }, { id:'macaron', nome:'Macarons' } ], altaPreco:44, altaIngred:10,   // v10.2: a alta confeitaria do Terraço (índices 6 a 8 do desenho)
  pede:{ familia:0.5, vovos:0.6, estudante:0.3, executiva:0.2, negocios:0.4, turma:0.3, motorista:0.3, casal:0.6 } };
DOCES.todos = DOCES.caseira.concat(DOCES.gourmet, DOCES.alta);
function docesLista(up){ return up && up.confAlta ? DOCES.alta : up && up.confGourmet ? DOCES.gourmet : DOCES.caseira; }
function docePreco(up){ return up && up.confAlta ? DOCES.altaPreco : up && up.confGourmet ? DOCES.gourmetPreco : DOCES.preco; }
function doceIngred(up){ return up && up.confAlta ? DOCES.altaIngred : up && up.confGourmet ? DOCES.gourmetIngred : DOCES.ingred; }
/* o índice do desenho do doce que representa a vitrine (o ícone da fila, do balão e da bandeja) */
function doceIcone(up){ return up && up.confAlta ? 8 : up && up.confGourmet ? 5 : 1; }
function doceIdx(id){ return Math.max(0, DOCES.todos.findIndex(d => d.id === id)); }
/* v9.3, cafés da máquina de espresso (curso do Joca, só na Avenida): pedidos de fim de refeição, como os doces. prep: segundos para tirar; preco: R$ na conta */
const CAFES = { ingred:2, vip:0.1,
  lista:[ { id:'espresso', nome:'Espresso', preco:8, terraco:10, prep:0.8 }, { id:'cappuccino', nome:'Cappuccino', preco:12, terraco:15, prep:1.2 } ],   // v12.7: preco é o da área industrial e da Avenida; terraco, o do Terraço
  pede:{ executiva:0.5, negocios:0.6, vovos:0.4, familia:0.2, estudante:0.3, casal:0.5 } };
/* v10.3, cafés especiais (curso do Joca, só no Terraço, depois do espresso): no lugar do espresso e do cappuccino, três métodos a R$ 24 (ingrediente R$ 6; v12.7: era R$ 20 e R$ 5). etapas: as marcas no anel da bancada */
CAFES.metodos = [ { id:'coado', nome:'Coado no filtro', preco:24, prep:2.5, etapas:2 }, { id:'prensa', nome:'Prensa francesa', preco:24, prep:3.5, etapas:3 }, { id:'coldbrew', nome:'Cold brew', preco:24, prep:1, etapas:1 } ];
CAFES.ingredEsp = 6;
function cafesLista(up){ return up && up.cafesEsp ? CAFES.metodos : CAFES.lista; }
function cafeIngred(up){ return up && up.cafesEsp ? CAFES.ingredEsp : CAFES.ingred; }
function cafeDe(id){ return CAFES.lista.concat(CAFES.metodos).find(c => c.id === id) || CAFES.lista[0]; }
/* v12.7: o R$ do café no ponto (o Terraço cobra mais pelo espresso e pelo cappuccino) */
function cafePrecoDe(id, ponto){ const c = cafeDe(id); return ponto && ponto.id === 'terraco' && c.terraco != null ? c.terraco : c.preco; }
/* o índice do desenho do café (0 espresso, 1 cappuccino, 2 coado, 3 prensa, 4 cold brew) */
function cafeIdx(id){ return Math.max(0, CAFES.lista.concat(CAFES.metodos).findIndex(c => c.id === id)); }
/* v9.5, drinks do Anselmo (só na Avenida): pedidos ao sentar, junto com o prato; ele faz um por vez (prep / speed) e o copo pronto espera no balcão (`vagas`).
   pede: chance por tipo de grupo (VIP +vip); cada pessoa sorteada pede um drink entre os 3 (randi(1, size)). Nunca o entregador. preco: R$ na conta */
const DRINKS = { prep:4, preco:42, ingred:11, vip:0.2, vagas:2,
  /* v12.13.3: o Balcão de drinks maior guarda `vagasBalcao` copos; a Coquetelaria de festa (Avenida) prepara 20% mais rápido (prepFesta) e a clássica (Terraço), 35% (prepClassica; não somam). v10.3: a de autor troca os drinks pelos de `autor` */
  vagasBalcao:4, prepFesta:0.8, prepClassica:0.65, precoAutor:56, ingredAutor:14,
  autor:[ { id:'neblina', nome:'Neblina da Serra' }, { id:'jardim', nome:'Jardim do Terraço' }, { id:'ouro', nome:'Ouro da Casa' } ],
  pede:{ executiva:0.45, negocios:0.6, familia:0.25, vovos:0.25, estudante:0.35, casal:0.6 },
  itens:[ { id:'por', nome:'Pôr do Sol da Avenida' }, { id:'brisa', nome:'Brisa de Maracujá' }, { id:'esmeralda', nome:'Esmeralda' } ] };
function drinksTodos(){ return DRINKS.itens.concat(DRINKS.autor); }
function drinkIdx(id){ return Math.max(0, drinksTodos().findIndex(d => d.id === id)); }   // v10.3: 0 a 2 os da Avenida, 3 a 5 os de autor
function drinkDe(id){ return drinksTodos().find(d => d.id === id) || DRINKS.itens[0]; }
function drinksLista(up){ return up && up.coqAutor ? DRINKS.autor : DRINKS.itens; }
function drinkPreco(up){ return up && up.coqAutor ? DRINKS.precoAutor : DRINKS.preco; }
function drinkIngred(up){ return up && up.coqAutor ? DRINKS.ingredAutor : DRINKS.ingred; }
function drinkVagas(up){ return up && up.balcaoDrinks ? DRINKS.vagasBalcao : DRINKS.vagas; }
function drinkPrep(up){ return DRINKS.prep * (up && up.coqClassica ? DRINKS.prepClassica : up && up.coqFesta ? DRINKS.prepFesta : 1); }
/* o Anselmo trabalha hoje? (contratado, não cortado da folha e no ponto certo: Avenida; no modo dev, em qualquer um) */
function anselmoOn(eq, ponto){ return !!eq && eq.anselmo > 0 && !eq.anselmoFora && ((ponto || PONTOS[0]).nivel >= 3 || devLivre()); }
/* v10.2: a Lia trabalha hoje? (contratada, não cortada da folha e no Terraço; no modo dev, em qualquer ponto) */
function liaOn(eq, ponto){ return !!eq && eq.lia > 0 && !eq.liaFora && ((ponto || PONTOS[0]).nivel >= 4 || devLivre()); }
/* v12.12, as dancinhas escondidas: 5 toques seguidos (no máximo 1 s entre um e outro) num da equipe dão uma dancinha de 1,2 s (só no desenho); `area` é o retângulo do toque, relativo aos pés */
const EGG = { toques:5, folga:1, dura:1.2, quem:['bia','tonhao','dani','joca','cami','anselmo','lia'],
  gente:{ x:15, cima:64, baixo:2 },   // Bia, Dani, Joca, Cami e Anselmo: x ± 15, de y − 64 a y + 2
  tonhao:{ x0:914, x1:946, y0:120, y1:174 },   // só a cabeça e a touca (ele é desenhado em drawChef(ctx,g,930,172,t))
  lia:{ x:16, cima:68, baixo:30 },   // só a cabeça, vezes a escala dela
  /* v12.12.1 (docs/spec-v12.12.1.md): o fiscal, os músicos, a Bia grande do menu, a campainha do balcão e a festa */
  fiscal:{ x:15, cima:64, baixo:2 },   // g.fiscal.x ± 15, de y − 64 a y + 2
  musico:{ x:250, lx:16, y0:440, y1:528 },   // o do couvert (drawMusico)
  trio:{ lx:14, y0:328, y1:398 },   // cada um do trio, em TRIO[i].x (os três somam na mesma conta)
  pianista:{ dx:60, dy:98, lx:16, cima:64 },   // em TERRACO.piano.x0 + dx, y0 + dy (os pés)
  menu:{ lx:34, y0:375, y1:522 },   // a Bia grande do menu, em TW − 170
  campainha:{ x:754, y:214, r:12 },   // a campainha de balcão (fora de todas as estações)
  festa:2 };   // a festa do fim do dia: 2 s, duas dancinhas de 1 s
const LIA_HOME = { x:868, y:203, s:0.72 };   // v10.2: na janela dos pedidos, ao lado do Tonhão (s: a escala, menor que a da Bia, para caber abaixo das comandas)
/* v9.0.4: a lojinha abre aos poucos no Modo História. Cada cartão: dia mínimo, garantia (ate), as reclamações do Gúgou
   no dia do gatilho e a conversa do fim do dia. save.libera[id]: 0 fechado | 'pend' | 1 aberto (selo "novo") | 2 aberto e visto */
const liberaTres = (av, i, lim) => av.filter(a => a.s && a.s[i] != null && a.s[i] <= lim).length >= 3;   // v9.1.1: 3 notas do dia no critério i, até lim
/* v9.1.1: entrada com `nivel` só vale com ponto.nivel >= nivel e conta `dia`/`ate` pelo diaNoPonto (em qualquer capítulo); sem `nivel`, pelo dia da carreira
   e só com cap < 4. `gatilho(st, av, g)` (stats do dia, notas cruas do dia, o jogo) diz se a reclamação aconteceu; sem ele, só a garantia (`ate`) */
const LIBERA = [
  { id:'bia', dia:2, ate:3, gatilho:(st, av) => st.bravoMesa >= 1 || liberaTres(av, 1, 3), reclama:['A moça corre pra lá e pra cá e não dá conta!', 'Demorou um século pra anotarem o pedido.'],
    falas:[ { q:'bia', e:'insegura', s:'Tio, eu corro pra lá e pra cá e não dou conta.' },
            { q:'tonhao', nota:'olhando o pé dela', s:'Também, com esse chinelo! Compra um tênis decente, Bia.' },
            { q:'bia', s:'E uma bandeja, pra levar dois pratos de uma vez...' },
            { q:'tonhao', s:'Tá tudo na lojinha, em Equipe, no seu nome.' } ] },
  { id:'melhorias', dia:3, ate:5, gatilho:(st, av) => !!st.lixoCheio || liberaTres(av, 0, 3), reclama:['Esperei no sol sem nem um copo d\'água.', 'Que calor aqui dentro!'], lixo:'Que cheiro de lixo!',
    falas:[ { q:'bia', s:'Tio, quem espera lá fora não tem nem um copo d\'água.' },
            { q:'tonhao', s:'Dá pra pôr uma torneira lá fora. E um ventilador aqui, que a cozinha tá um forno.' },
            { q:'bia', s:'E um triturador, pra lixeira não encher tão rápido!' },
            { q:'tonhao', s:'Calma, uma coisa de cada vez. Vê nas Melhorias o que cabe no bolso.' } ] },
  { id:'manut', dia:3, ate:5, primeiro:true, gatilho:(st, av, g) => Math.min.apply(null, MANUT.equip.map(q => g.manut[q.id])) < MANUT.verde, reclama:['O café veio com gosto de queimado.', 'A comida demorou... o fogão tá fraco?'],
    falas:[ { q:'tonhao', nota:'batendo na lateral do fogão', s:'Esse fogão tá com a chama amarela. Coisa boa não é.' },
            { q:'bia', e:'insegura', s:'Vai quebrar?' },
            { q:'tonhao', s:'Se ninguém olhar, um dia quebra no meio do almoço. Melhor chamar o técnico antes.' },
            { q:'bia', s:'Vou ver na Manutenção quanto custa a revisão.' } ] },
  { id:'salao', dia:1, ate:3, gatilho:(st) => st.lostGrande >= 1 || st.lostBy.semMesa >= 1 || st.lotadoT >= 90, reclama:['Nem consegui sentar.', 'Só tem quatro mesinhas?'],   // v9.6.4: a 1ª família perdida abre o Salão
    falas:[ { q:'bia', s:'Tio, família grande só cabe numa mesa: a de quatro.' },
            { q:'tonhao', s:'Na garagem ainda cabem umas mesinhas. Cadeira de plástico é baratinha.' },
            { q:'bia', s:'Vou ver no Salão onde encaixar.' } ] },
  { id:'luxo', dia:3, ate:6, gatilho:(st, av, g) => g.save.decor.espada === 1 && av.some(a => a.s && a.s[4] != null && a.s[4] >= 2.5), reclama:['Que plantinha bonita!', 'Gostei da plantinha na entrada.'], qualB:(sv) => !(sv.avalCom || []).some(x => /plantinha/i.test(x.t)),   // v9.6.10: o elogio à planta da dona Cida
    falas:[ { q:'bia', s:'Tio, elogiaram a plantinha da dona Cida no Gúgou!', b:{ s:'Tio, a plantinha da dona Cida alegrou a entrada!' } },
            { q:'tonhao', s:'Viu? Um verdinho já muda a cara da garagem.' },
            { q:'bia', e:'alegre', s:'E se a gente pusesse mais? A foto da mãe na parede...' },
            { q:'tonhao', nota:'sorrindo', s:'Isso a Rosa ia gostar. Vê no Luxo.' } ] },
  // v9.2, área industrial: o 4º dia no ponto abre o curso de Confeitaria caseira (cartão Cardápio); o Joca vem no fim do dia do curso
  { id:'confeitaria', nivel:2, dia:4, ate:4, reclama:[],
    falas:[ { q:'dani', s:'Bi, as famílias daqui sempre perguntam se tem sobremesa.' },
            { q:'bia', s:'E eu sempre digo que não tem... Você faz doce, Dani?' },
            { q:'dani', e:'alegre', s:'Brigadeiro, desde pequena! Com um curso de confeitaria, dá pra vender na mesa e na marmita.' },
            { q:'tonhao', s:'Doce bom segura freguês. Vê no Cardápio da lojinha.' } ] },
  { id:'joca', nivel:2, dia:1, ate:999, gatilho:(st, av, g) => !!(g.save.daniCursos && g.save.daniCursos.confCaseira), reclama:['Tinha pouca gente pra cuidar de tanta mesa.', 'A moça de avental tava sozinha pra tudo.'],
    falas:[ { q:'dani', s:'Terminei o curso de confeitaria! Mas, se eu ficar nos doces, quem cuida da louça e do lixo?' },
            { q:'bia', s:'Boa pergunta. Conhece alguém de confiança?' },
            { q:'dani', s:'O Joquinha, do meu colégio. Tá procurando serviço e é trabalhador.' },
            { q:'joca', e:'insegura', s:'Lixo, louça, mesa suja... pode deixar comigo, dona Bia.' },
            { q:'bia', e:'firme', s:'Bem-vindo, Joca. Eu acerto tudo na lojinha, em Equipe.' } ] },
  // v9.3, Avenida: no fim do dia do curso de espresso do Joca, ele indica a Cami e passa o bastão do básico
  // v9.5, Avenida: o Anselmo, coqueteleiro do restaurante do Bráulio, chega depois de 3 notas baixas no Ambiente
  { id:'anselmo', nivel:3, dia:3, ate:6, gatilho:(st, av) => liberaTres(av, 4, 3.5), reclama:['Não tem nem um drinkzinho aqui?', 'No restaurante da frente tem drink.'],
    falas:[ { q:'tonhao', s:'Bia, lembra do Anselmo, o dos drinks do Bráulio? Encontrei ele na feira.' },
            { q:'anselmo', e:'insegura', s:'Com licença, senhora... Lá no Bráulio não dava mais: era grito o dia inteiro.' },
            { q:'bia', e:'firme', s:'Aqui ninguém grita. Só a chapa, de vez em quando.' },
            { q:'anselmo', s:'Se a senhora me der um balcão, eu faço o drink mais bonito da Avenida.' },
            { q:'bia', e:'firme', s:'O balcão é seu. Eu acerto na lojinha, em Equipe.' } ] },
  { id:'cami', nivel:3, dia:1, ate:999, gatilho:(st, av, g) => !!(g.save.jocaCursos && g.save.jocaCursos.espresso), reclama:['Tinha pouca gente pra cuidar de tanta mesa.', 'A louça acumulou enquanto o café saía.'],
    falas:[ { q:'joca', s:'Agora que eu tô na máquina de café, a louça vai acumular...' },
            { q:'bia', s:'E o salão daqui não perdoa. Tem alguém em mente?' },
            { q:'joca', s:'A Cami, do meu curso de barista. Era garçonete de rodízio: rápida que só!' },
            { q:'cami', e:'alegre', s:'Me mostra onde fica tudo, chefe, que eu dou conta!' },
            { q:'bia', e:'firme', s:'Gostei. Eu acerto na lojinha, em Equipe.' } ] },
  // v10.2, Terraço: a Lia, colega do Tonhão no curso de alta gastronomia, chega depois do básico de um dos cursos dele
  { id:'lia', nivel:4, dia:1, ate:999, gatilho:(st, av, g) => (cursoNivel(g.save.cursos, 'entradas') >= 1 || cursoNivel(g.save.cursos, 'alta') >= 1) && (!histLiga() || g.save.cap >= 10), reclama:['A comida demorou entre um prato e outro.', 'Cozinha lenta para um terraço.'],
    falas:[ { q:'cami', s:'Chefe, a Lia veio! Tá na porta da cozinha.' },   // v12.5: o teste da cebola (docs/ARCO.md §2.1)
            { q:'lia', e:'firme', s:'Lia. Onde eu guardo as facas?' },
            { q:'tonhao', e:'brava', nota:'na frente da porta', s:'Peraí... Você é a moça do curso. A da cebola.' },
            { q:'tonhao', e:'brava', s:'Na minha cozinha, não. Aqui cada panela tem dono.' },
            { q:'bia', e:'firme', s:'Tio, quem contrata sou eu. Faz um teste com ela.' },
            { q:'tonhao', nota:'pondo uma cebola na tábua', s:'Uma cebola. Do jeito que eu corto.' },
            { q:'lia', e:'firme', nota:'cortando sem dizer nada', s:'...' },
            { q:'tonhao', e:'insegura', s:'...Hum. Ficou igual.' },
            { q:'bia', e:'firme', s:'Bem-vinda, Lia. Eu acerto na lojinha, em Equipe.' },
            { q:'lia', s:'Obrigada, chefia.' } ] } ];
function liberaOf(id){ return LIBERA.find(l => l.id === id) || null; }
/* v11.3 (etapa 8c, docs/ARCO.md §6): as conversas do arco. Cada entrada: { id, nivel (o ponto), quando:(sv, g) => bool, falas }; `g` é o jogo no fim do dia (g.day.n, g.fimDia = { stars, lucro }, g.stats).
   save.arco[id]: 0 (não vista) | 'pend' (toca no próximo fim de dia) | 1 (vista). Só no Modo História: a 1ª da lista, do nível do ponto, com valor 0 e `quando` verdadeiro vira 'pend', uma por fim de dia */
const ARCO = [
  { id:'desanimo', nivel:1, quando:(sv, g) => (g.fimDia.lucro < 0 && g.day.n >= 3) || g.day.n >= 6, qualB:(sv) => { const u = ultimoDia(sv); return !!u && u.st >= 2; },
    falas:[ { q:'bia', e:'insegura', nota:'sentada no degrau, com a foto da mãe na mão', s:'Tio... e se eu não for como a mãe?', b:{ s:'Hoje foi bom, tio... Mas e se eu não for como a mãe?' } },
            { q:'bia', e:'insegura', s:'Peguei dívida, errei pedido, deixei gente esperando. Acho que não nasci pra isso.', b:{ s:'Peguei dívida, e todo mundo conta comigo. E se amanhã der tudo errado?' } },
            { q:'tonhao', s:'A Rosa queimou o arroz no primeiro dia da Casa Aurora. Chorou na despensa.' },
            { q:'tonhao', e:'firme', s:'No outro dia, voltou. Você não precisa ser ela, Bia. Só precisa voltar amanhã.' },
            { q:'bia', e:'firme', nota:'levantando', s:'...Amanhã eu abro o portão.' } ] },
  { id:'elogio', nivel:1, quando:(sv, g) => sv.arco.desanimo === 1 && g.fimDia.stars >= 2,
    falas:[ { q:'bia', e:'alegre', s:'Tio! Uma senhora disse que fazia tempo que ninguém atendia ela com tanto carinho.' },
            { q:'tonhao', s:'E quem atendeu?' },
            { q:'bia', e:'alegre', s:'...Eu.' },
            { q:'tonhao', s:'Então guarda isso. Em dia ruim, você vai precisar.' } ] },
  { id:'daniPrato', nivel:1, quando:(sv, g) => sv.equipe.dani > 0 && sv.arco.elogio === 1,
    falas:[ { q:'dani', e:'insegura', s:'Quebrei dois pratos hoje, Bi. Desculpa. Eu sou lenta e ainda estrago as coisas.' },
            { q:'bia', s:'Sabe quantos pedidos eu errei na primeira semana?' },
            { q:'dani', s:'Quantos?' },
            { q:'bia', e:'alegre', s:'Perdi a conta. O tio me disse que é só voltar amanhã. Volta amanhã, Dani.' } ] },
  { id:'cozinhaNova2', nivel:2, quando:(sv, g) => diaNoPonto(sv, g.day.n) >= 1,   // v12.10.2: o fim do 1º dia no ponto (docs/ARCO.md §14)
    falas:[ { q:'tonhao', nota:'abrindo uma caixa da mudança', s:'Ué... isso veio no meio das panelas.' },
            { q:'bia', e:'alegre', s:'O caderno da mãe!' },
            { q:'tonhao', e:'insegura', nota:'folheando', s:'Letra da Rosa. Pastel, salgado, tudo anotado... e eu achando que sabia.' },
            { q:'tonhao', s:'O povo da estrada quer lanche grande. X-tudo, carne-seca. Isso aqui é novo pra mim, Bia.' },
            { q:'bia', e:'firme', s:'Na garagem o senhor também começou do zero, tio. Tem curso no Cardápio da lojinha.' },
            { q:'tonhao', e:'alegre', s:'...Panela nova, tempero velho. Bora.' } ] },
  { id:'caderno', nivel:2, quando:(sv, g) => sv.cap >= 5 && g.fimDia.lucro > 0,
    falas:[ { q:'tonhao', s:'Bia, me passa o caderno do caixa pra eu conferir.' },
            { q:'bia', e:'firme', s:'Já fechei, tio. Bateu até o último real.' },
            { q:'tonhao', nota:'folheando o caderno', s:'...Bateu mesmo. Desde quando você faz isso sozinha?' },
            { q:'bia', e:'alegre', s:'Desde a semana passada. O senhor é que não reparou.' },
            { q:'tonhao', e:'alegre', s:'Então o caderno é seu.' } ] },
  { id:'daniDoce', nivel:2, quando:(sv, g) => !!sv.daniCursos.confCaseira && sv.equipe.joca > 0,
    falas:[ { q:'dani', e:'insegura', s:'Devolveram meu pudim, Bi. Disseram que tava mole. Acho melhor eu voltar pra louça.' },
            { q:'bia', e:'firme', s:'A louça agora é do Joca. E o doce é seu.' },
            { q:'dani', s:'E se devolverem de novo?' },
            { q:'bia', e:'alegre', s:'Aí você faz outro. Pudim mole a gente conserta. Desistir, não.' } ] },
  { id:'jocaCalado', nivel:2, quando:(sv, g) => sv.equipe.joca > 0 && sv.arco.daniDoce === 1,
    falas:[ { q:'dani', s:'O Joquinha não abre a boca, Bi. O freguês pergunta e ele aponta pra mim.' },
            { q:'joca', e:'insegura', s:'É que eu sou só o da louça...' },
            { q:'bia', e:'firme', s:'Aqui não tem "só", Joca. Sem prato limpo, ninguém almoça.' },
            { q:'joca', e:'alegre', s:'...Amanhã eu digo bom-dia.' } ] },
  { id:'motoqueiro', nivel:2, quando:(sv, g) => sv.cap >= 5 && sv.equipe.dani > 0 && g.stats.marmitas >= 1,
    falas:[ { q:'dani', e:'insegura', s:'Aquele motoqueiro gritou comigo de novo por causa da marmita...' },
            { q:'tonhao', e:'brava', s:'Deixa que eu vou lá fora falar com ele.' },
            { q:'bia', e:'firme', s:'Deixa, tio. O salão é comigo.' },
            { q:'bia', e:'firme', nota:'voltando da calçada', s:'Falei com ele: aqui se pede com educação, ou se pede em outro lugar.' },
            { q:'dani', e:'alegre', s:'E ele?' },
            { q:'bia', e:'alegre', s:'Pediu desculpa. E mais uma marmita.' } ] },
  // v11.4: a Avenida (nivel 3) e o Terraço (nivel 4); roteiro em docs/ARCO.md §7
  { id:'cozinhaNova3', nivel:3, quando:(sv, g) => diaNoPonto(sv, g.day.n) >= 1,   // v12.10.2: o fim do 1º dia no ponto (docs/ARCO.md §14)
    falas:[ { q:'tonhao', e:'insegura', nota:'olhando o fogão novo', s:'Coifa, forno de restaurante... Panqueca, Bia? Eu sou de PF.' },
            { q:'bia', e:'firme', s:'Então faz panqueca do jeito que faz PF: no capricho. Deixa comigo.' },
            { q:'tonhao', nota:'folheando o caderno', s:'A Rosa anotou uma de panqueca. Nunca vi ela fazer.' },
            { q:'bia', s:'A gente aprende junto. O curso tá no Cardápio da lojinha.' },
            { q:'tonhao', s:'Até lá, vai sair devagar.' },
            { q:'bia', e:'alegre', s:'Devagar e sempre. Foi o senhor que me ensinou.' } ] },
  { id:'braulio1', nivel:3, quando:(sv, g) => sv.cap >= 7 && diaNoPonto(sv, g.day.n) >= 6, qualB:(sv) => !(sv.equipe && sv.equipe.anselmo > 0),   // v11.6: o Bráulio na porta; falasB quando o Anselmo não está contratado
    falas:[ { q:'braulio', nota:'de braços cruzados, na porta', s:'Então é esta a lanchonete da garagem. Vim buscar o meu coqueteleiro.' },
            { q:'bia', e:'insegura', s:'Ele... ele não é seu, chef. Pergunta pra ele.' },
            { q:'anselmo', e:'firme', s:'Eu fico aqui. Aqui ninguém grita.' },
            { q:'braulio', e:'brava', s:'Vocês não duram um ano nesta avenida.' },
            { q:'bia', e:'firme', nota:'com a voz ainda tremendo', s:'Pode ser. Mas a mesa do senhor fica do outro lado da rua.' },
            { q:'tonhao', e:'alegre', s:'A Rosa ia aplaudir de pé.' } ],
    falasB:[ { q:'braulio', nota:'de braços cruzados, na porta', s:'Então é esta a lanchonete da garagem. Sobrinha do Tonhão, não é?' },
            { q:'bia', e:'insegura', s:'Filha da Rosa. E dona da casa.' },
            { q:'braulio', e:'brava', s:'Vocês não duram um ano nesta avenida.' },
            { q:'bia', e:'firme', nota:'com a voz ainda tremendo', s:'Pode ser. Mas a mesa do senhor fica do outro lado da rua.' },
            { q:'tonhao', e:'alegre', s:'A Rosa ia aplaudir de pé.' } ] },
  { id:'anselmoCopo', nivel:3, quando:(sv, g) => sv.equipe.anselmo > 0 && !sv.equipe.anselmoFora,
    falas:[ { q:'anselmo', e:'insegura', nota:'catando os cacos', s:'Desculpa, senhora, desculpa! Eu pago o copo, pode descontar...' },
            { q:'bia', s:'Anselmo. Olha pra mim. É um copo.' },
            { q:'anselmo', s:'No outro restaurante, um copo era meia hora de grito.' },
            { q:'bia', e:'firme', s:'Aqui é uma vassoura e um copo novo. Respira e volta pro balcão.' } ] },
  { id:'jocaEspresso', nivel:3, quando:(sv, g) => !!sv.jocaCursos.espresso,
    falas:[ { q:'joca', e:'insegura', s:'O homem de terno perguntou se "o menino da louça" sabia mexer na máquina.' },
            { q:'bia', e:'firme', s:'Eu ouvi. E disse a ele que o nosso barista se chama Joca.' },
            { q:'joca', s:'Você disse isso, dona Bia?' },
            { q:'bia', e:'alegre', s:'Disse. Agora tira um espresso que faça ele engolir a piada.' } ] },
  { id:'camiPressa', nivel:3, quando:(sv, g) => sv.equipe.cami > 0 && !sv.equipe.camiFora,
    falas:[ { q:'bia', s:'Cami, a mesa dos vovós reclamou que o prato chegou antes de eles tirarem o casaco.' },
            { q:'cami', s:'No rodízio era assim: girou, serviu, próxima!' },
            { q:'bia', e:'firme', s:'Aqui mesa não é número. Pergunta o nome, olha no olho. Rápida você já é.' },
            { q:'cami', e:'alegre', s:'Nome e olho no olho. Anotado, chefe!' } ] },
  // v12.6: a conquista da Cami em cena (docs/spec-v12.6.md)
  { id:'camiNome', nivel:3, quando:(sv, g) => sv.arco.camiPressa === 1 && !!sv.camiCursos.agil && sv.equipe.cami > 0 && !sv.equipe.camiFora,
    falas:[ { q:'cami', e:'alegre', s:'Chefe, a dona Lurdes da mesa dois faz aniversário hoje. E o seu Jorge voltou: o dele é sem cebola.' },
            { q:'bia', e:'alegre', s:'Você sabe o nome de todo mundo, Cami?' },
            { q:'cami', e:'firme', s:'De todo mundo. No rodízio eu contava mesa. Aqui eu conto gente.' },
            { q:'tonhao', s:'Essa moça aprendeu rápido.' },
            { q:'cami', e:'alegre', s:'Cami, Tonhão. Pode chamar de Cami.' } ] },
  { id:'daniEnsina', nivel:3, quando:(sv, g) => !!sv.daniCursos.confGourmet,
    falas:[ { q:'dani', e:'alegre', s:'Bi, me pediram pra ensinar o ponto do brigadeiro. Eu! Ensinando!' },
            { q:'bia', e:'alegre', s:'E ensinou?' },
            { q:'dani', e:'firme', s:'Ensinei. E descobri que eu explico bem.' },
            { q:'tonhao', s:'Quem diria. A menina lenta dando aula.' },
            { q:'dani', e:'alegre', s:'Lenta, não, tio Tonhão. Caprichosa.' } ] },
  { id:'cortina', nivel:3, quando:(sv, g) => sv.cap >= 8,
    falas:[ { q:'bia', s:'Tio, o senhor passou o dia olhando pra Casa Aurora.' },
            { q:'tonhao', e:'insegura', s:'Vinte anos naquela cozinha, Bia. E saí sem levar nem o meu nome.' },
            { q:'bia', e:'firme', s:'O senhor trouxe o que importava: a mão. O nome a gente faz aqui.' },
            { q:'tonhao', e:'alegre', nota:'fechando a cortina', s:'...Então vamos trabalhar, que nome não se faz sozinho.' } ] },
  { id:'cozinhaNova4', nivel:4, quando:(sv, g) => diaNoPonto(sv, g.day.n) >= 1,   // v12.10.2: o fim do 1º dia no ponto (docs/ARCO.md §14)
    falas:[ { q:'tonhao', e:'insegura', nota:'de avental limpo demais', s:'Molho de vinho, folhado, croquete de costela... Aqui eu sou aprendiz de novo, Bia.' },
            { q:'bia', e:'firme', s:'Aprendiz que me trouxe da garagem até aqui.' },
            { q:'bia', s:'Aqui dá pra estudar de manhã e de noite. Tá no Cardápio da lojinha.' },
            { q:'tonhao', nota:'abrindo o caderno no fim', s:'As últimas páginas a Rosa deixou em branco. Só o título: "Quando a gente tiver casa grande".' },
            { q:'bia', e:'alegre', s:'Então quem escreve é o senhor, tio.' },
            { q:'tonhao', e:'alegre', nota:'pegando a caneta, de costas', s:'...Cebola. É a cebola.' } ] },
  { id:'liaPerfeita', nivel:4, quando:(sv, g) => sv.equipe.lia > 0 && !sv.equipe.liaFora && sv.cap >= 11,   // v12.5: depois da cena dos temperos (cap. 10, depois)
    falas:[ { q:'tonhao', s:'Lia, a mesa quatro tá esperando a entrada faz tempo!' },
            { q:'lia', e:'insegura', s:'Refiz três vezes, chef. O corte não ficou igual.' },
            { q:'tonhao', e:'firme', s:'Prato perfeito e frio não serve pra ninguém. Capricho tem hora, e a hora é a do freguês.' },
            { q:'cami', nota:'pegando o prato', s:'Li, a mesa não quer perfeito, quer quente. Nem lá no rodízio, nem aqui.' },
            { q:'lia', e:'firme', s:'Entendido. Sai agora.' },
            { q:'bia', e:'alegre', s:'Tá ensinando bonito, tio.' } ] },
  { id:'liaRosa', nivel:4, quando:(sv, g) => sv.arco.liaPerfeita === 1 && sv.cap >= 11 && sv.equipe.lia > 0,   // v12.5: abre o curso Chefe de praça
    falas:[ { q:'tonhao', nota:'olhando a Lia na tábua', s:'Bia, sabe quem refazia prato três vezes? A sua mãe.' },
            { q:'bia', s:'A mãe?' },
            { q:'tonhao', e:'alegre', s:'Até aprender que prato tem hora. Aí ninguém segurava ela.' },
            { q:'tonhao', e:'firme', s:'Lia, a boca da esquerda é sua. As entradas são suas.' },
            { q:'lia', e:'insegura', s:'O senhor disse que cada panela tinha dono.' },
            { q:'tonhao', e:'firme', s:'E tem. Essa agora é sua. Essa cozinha nunca foi só minha.' },
            { q:'bia', e:'firme', s:'Então o curso dela tá na lojinha, em Equipe.' } ] },
  { id:'anselmoRi', nivel:4, quando:(sv, g) => !!sv.anselmoCursos.autor,
    falas:[ { q:'anselmo', e:'alegre', nota:'rindo alto atrás do balcão', s:'Opa... desculpa o barulho.' },
            { q:'bia', s:'Desculpa por quê?' },
            { q:'anselmo', s:'Fazia anos que eu não ria no serviço. Nem lembrava como era.' },
            { q:'bia', e:'alegre', s:'Então ri mais alto, que o salão gostou.' },
            { q:'anselmo', e:'alegre', s:'Pode deixar, Bia.' } ] },
  { id:'jocaNome', nivel:4, quando:(sv, g) => !!sv.jocaCursos.cafesEsp,
    falas:[ { q:'joca', e:'alegre', s:'Dona Bia, a mesa da janela pediu "o café do Joca". Pelo nome!' },
            { q:'bia', e:'alegre', s:'E o que o barista da casa respondeu?' },
            { q:'joca', e:'firme', s:'Que hoje tem coado, prensa e cold brew. E que eu recomendo o coado.' },
            { q:'bia', s:'Olha ele. Há pouco tempo, nem bom-dia.' },
            { q:'joca', e:'alegre', s:'Valeu, Bia.' } ] },
  { id:'liaPetala', nivel:4, quando:(sv, g) => sv.rosa === 1 && sv.cap >= 13 && sv.equipe.lia > 0 && sv.arco.liaPerfeita === 1,
    falas:[ { q:'tonhao', nota:'com a pétala na palma da mão', s:'Lia, hoje quem põe a pétala é você.' },
            { q:'lia', e:'insegura', s:'Eu, chef? Esse prato é da sua família.' },
            { q:'tonhao', e:'firme', s:'Por isso mesmo. Receita que fica numa mão só some. Eu já vi isso acontecer.' },
            { q:'lia', e:'firme', nota:'pondo a pétala', s:'...Na hora. Como a Rosa.' },
            { q:'bia', e:'firme', s:'E o próximo prato da casa é seu, Lia. O curso tá no Cardápio da lojinha.' } ] },
  { id:'liaChef', nivel:4, quando:(sv, g) => sv.liaPrato >= 1 && sv.arco.liaPetala === 1,   // v12.5: o 1º risoto vendido; a Lia vira "chef"
    falas:[ { q:'cami', e:'alegre', s:'Li, a mesa da janela quer conhecer quem fez o prato.' },
            { q:'lia', e:'insegura', s:'Eu? Fala que foi o chef.' },
            { q:'tonhao', e:'firme', s:'Chef é quem a mesa chama. Vai lá, chef.' },
            { q:'lia', s:'...Obrigada, Antônio.' },
            { q:'lia', e:'firme', s:'José Carlos, Daniela: segurem a cozinha pra mim.' },
            { q:'bia', e:'alegre', s:'Vai, Lia. O salão é da Cami, mas essa mesa é sua.' } ] },
  { id:'roda', nivel:4, quando:(sv, g) => sv.cap === 14 && !(sv.guia && sv.guia.est), qualB:(sv) => !!(sv.guia && sv.guia.ult > 0),
    falas:[ { q:'bia', e:'firme', s:'Antes da noite da estrela, eu quero dizer uma coisa a vocês.', b:{ s:'Antes da próxima noite da estrela, eu quero dizer uma coisa a vocês.' } },
            { q:'bia', s:'Eu comecei numa garagem, com medo de abrir o portão.' },
            { q:'bia', e:'alegre', s:'Hoje eu não tenho medo. Porque nunca mais abri sozinha.' },
            { q:'joca', e:'alegre', s:'Nem eu.' },
            { q:'cami', s:'Girou, serviu... estrela!' },
            { q:'anselmo', e:'alegre', s:'E sem ninguém gritar.' },
            { q:'lia', s:'Na hora.' },
            { q:'dani', e:'alegre', s:'Ai, Bi, eu vou chorar em cima do doce!' },
            { q:'tonhao', e:'alegre', s:'Chora depois. Primeiro a estrela.' } ] } ];
/* v9.1.1: o dia da carreira em que o save chegou ao ponto de agora (save.pontoDia); n = o dia que terminou (padrão: o anterior ao save.dia,
   porque o fim do dia já avançou o save.dia). O 1º dia no ponto é 1 */
function diaNoPonto(sv, n){ return (n == null ? sv.dia - 1 : n) - sv.pontoDia + 1; }
const BIA_IDS = ['tenis', 'corrida', 'bandeja', 'sudoku', 'luvas', 'bandejaG', 'amortece', 'pochete', 'gala'];   // v12.13: as melhorias novas da Bia (área industrial, Avenida, Terraço)
function upgradeCartao(id){ return BIA_IDS.indexOf(id) >= 0 ? 'bia' : 'melhorias'; }
const HIST_NOMES = { bia:'Bia', tonhao:'Tonhão', dani:'Dani', joca:'Joca', cami:'Cami', anselmo:'Anselmo', lia:'Lia', braulio:'Bráulio' };   // v11.6: o Bráulio
/* v11.16.1: verificar atualização (só no app e no site): ATU_TXT e a conta pura do estado ('erro', 'igual' ou 'nova') */
const ATU_TXT = { procurando:'Procurando versão nova...', nova:'Tem versão nova: {v}! Seu jogo salvo continua.', igual:'Você já está na versão mais nova ({v}).', erro:'Sem internet agora. Tente de novo mais tarde.', atualizando:'Atualizando...' };
function atuEstado(remota, atual){ if (typeof remota !== 'string' || !remota.trim()) return 'erro'; return remota.trim() === atual ? 'igual' : 'nova'; }
const CAIXA_MAX = 14;                                 // livro-caixa (v7.2): quantos dias da carreira ficam guardados
const VERSAO = 'v12.15.5';                                     // vai no resumo do Caixa
const DIVULGA_DIA = 4;                                // antes disso, o movimento é o da inauguração (sem custo); v9.0.2: dia 4, e o padrão é o boca a boca
function divulgaAberta(n, sv){ return devLivre() || n >= DIVULGA_DIA && !(sv && sv.convDiv === 'pend'); }   // no modo dev, desde o dia 1; v9.0.3: no Modo História, só depois da conversa
/* v9.6.4: a Efood (os entregadores) só abre depois da conversa dos entregadores, no Modo História; antes dela, nenhum tipo com `retira` vem na agenda */
function efoodAberto(sv){ return devLivre() || !(sv && sv.convEnt === 'pend'); }
function divulgaOf(id){ return DIVULGA.find(d => d.id === id) || DIVULGA[0]; }   // v9.0.2: sem escolha, boca a boca
/* o que se serve na espera, por nível do salão (v7.7, PONTOS.bebida). preco: R$ por copo na conta do grupo; ingred:
   custo de cada copo; prep: s até ficar pronto na estação; take: s da Bia (ou da Dani) para pegar ali.
   agua (nível 1, Garagem): água da torneira em copo americano, de graça; pedida no balão, a Bia enche na hora.
   suco (a máquina da v7.5, com tablet): guardado para a jarra de suco do nível 2 (etapa 3 do plano) */
const BEBIDA_ESPERA = {
  agua: { id:'agua', icon:'agua', preco:0, ingred:0, prep:0, take:1, fim:'Água na espera',
          pede:n => n > 1 ? n + ' águas, por favor!' : 'Uma água, por favor!', pega:n => n > 1 ? n + ' copos!' : 'Água!', entrega:n => n > 1 ? 'Águas entregues!' : 'Água entregue!' },
  suco: { id:'suco', icon:'juice', preco:8, ingred:2, prep:3, take:0.5, fim:'Sucos da espera',
          pede:n => n > 1 ? n + ' sucos, por favor!' : 'Um suco, por favor!', pega:n => n > 1 ? n + ' sucos!' : 'Suco!', entrega:n => n > 1 ? 'Sucos entregues!' : 'Suco entregue!' },
  // v9.1, Avenida Brasil: água saborizada, R$ 9 na conta (v12.7; era R$ 14); cada grupo sorteia um sabor (SABORES), que só muda a cor do copo e do balão
  saborizada: { id:'saborizada', icon:'saborizada', preco:9, ingred:2, prep:2, take:0.5, fim:'Águas saborizadas',
          pede:n => n > 1 ? n + ' águas saborizadas, por favor!' : 'Uma água saborizada, por favor!', pega:n => n > 1 ? n + ' copos!' : 'Água saborizada!', entrega:n => n > 1 ? 'Águas entregues!' : 'Água entregue!' }
};
  // v10.3, Terraço Suíça: o coquetel de boas-vindas do carrinho do foyer (curso de autor do Anselmo; só nos dias em que ele vem); o sabor sorteia o drink de autor
BEBIDA_ESPERA.coquetel = { id:'coquetel', icon:'drink', preco:24, ingred:7, prep:3, take:0.5, fim:'Coquetéis de boas-vindas',
  pede:n => n > 1 ? n + ' coquetéis, por favor!' : 'Um coquetel, por favor!', pega:n => n > 1 ? n + ' coquetéis!' : 'Coquetel!', entrega:n => n > 1 ? 'Coquetéis entregues!' : 'Coquetel entregue!' };
const SABORES = [ { nome:'limão', cor:'#D6E24A', bal:'#F3F7C2' }, { nome:'morango', cor:'#F0708A', bal:'#FBD2DB' }, { nome:'hortelã', cor:'#6FD3A0', bal:'#CBF0DD' } ];
function bebidaOf(ponto){ return BEBIDA_ESPERA[(ponto || PONTOS[0]).bebida] || BEBIDA_ESPERA.agua; }
/* contas do dia: o aluguel do ponto (v7.4; a Garagem é da família), mais cada mesa aberta e cada lugar dela */
function contasDia(tables, ponto){
  const open = tables.filter(t => t.open);
  return (ponto || PONTOS[0]).aluguel + CONTAS.base + CONTAS.mesa * open.length + CONTAS.lugar * open.reduce((a, t) => a + t.seats, 0);
}

/* Missão zero (v8.2): o dia de treino, com uma mesa só e os pop-ups do passo a passo (TREINO_PASSOS, em 17-treino.js) */
const TREINO = { n:0, groups:1, types:['vovos'], nu:null, meta:0, expert:0, time:0, speed:1, juice:0, note:'', treino:true };
const ENDLESS = { n:0, groups:0, types:['estudante','vovos','familia','executiva','entregador'], nu:null, meta:0, expert:0, time:0, speed:1, vip:0.12, juice:0.3, note:'', endless:true };

/* Bia (v7.3): velocidade de base em px/s e o ganho de cada nível dos tênis */
const BIA_SPEED = { base:300, tenis:1.1, corrida:1.2, amortece:1.3 };   // v12.13: o Tênis de amortecimento (Avenida em diante)
/* v12.13: as Luvas de borracha: cada pilha que a Bia lava leva LUVAS.lava do tempo (só a Bia); o Uniforme de gala: em mesa VIP dela, 1 coração ao anotar e mais gorjeta na conta (só na carreira, fora das mesas da Cami) */
const LUVAS = { lava:0.6 };
const GALA = { coracao:1, gorjeta:0.05 };
/* v11.8 (etapa 8h, docs/ARCO.md §11): as reações da Bia, gestos de `dur` s desenhados por cima do andar (sem efeito no jogo; desligados com movimento reduzido).
   `por`: o gesto de cada gatilho, o 1º na Garagem e na área industrial (nivel 1 e 2) e o 2º na Avenida e no Terraço (nivel 3 e 4) */
const BIA_REACAO = { dur:0.8, por:{ mesa:['sorriso', 'punho'], bravo:['cabeca', 'respira'], meta:['suspiro', 'cintura'] } };

/* fila de ações da Bia (v8.6.3): 5 quadrinhos de base (eram 6) e o Livrinho de Sudoku acrescenta 3 */
const FILA_ACOES = { base:5, sudoku:3 };
function filaMax(up){ return FILA_ACOES.base + (up && up.sudoku ? FILA_ACOES.sudoku : 0); }

const UPGRADES = [
  { id:'tenis',      name:'Tênis novos',          cost:150 },
  { id:'corrida',    name:'Tênis de corrida',     cost:350, req:'tenis' },
  { id:'maquina',    name:'Água da torneira',     cost:80, devolve:100,
    porNivel:{
      2:{ name:'Jarra de suco', cost:120 },   // v9: o ponto da área industrial troca o nome, o texto e o preço
      3:{ name:'Águas saborizadas', cost:200 } } },   // v9.1: a Avenida Brasil
  { id:'cafeteira',  name:'Cafeteira de 2 bocas', cost:200 },
  { id:'bandeja',    name:'Bandeja',              cost:220 },
  { id:'sudoku',     name:'Livrinho de Sudoku',   cost:200 },   // v8.6.3
  { id:'ventilador', name:'Ventilador de teto',   cost:250 },   // v8.3.10: o cheiro da lixeira cheia voltou a incomodar
  { id:'triturador', name:'Triturador de lixo',   cost:180 },
  { id:'pratos',     name:'Jogo de pratos',       cost:300, multi:true },   // v8.3.6: acumula
  { id:'louca',      name:'Louça fina',           cost:600, nivel:4 },   // v10.1: o campo `nivel` das melhorias: só aparece no ponto desse nível em diante (o Terraço Suíça)
  // v12.13 (etapa 21a): as melhorias novas da Bia. `de` é a escada de degraus: os de baixo, do mais alto para o mais baixo (upPreco, upSai)
  { id:'luvas',      name:'Luvas de borracha',    cost:180,  nivel:2 },
  { id:'bandejaG',   name:'Bandeja grande',       cost:600,  de:['bandeja'], nivel:3 },
  { id:'amortece',   name:'Tênis de amortecimento', cost:900, de:['corrida', 'tenis'], nivel:3 },
  { id:'pochete',    name:'Pochete',              cost:450,  nivel:3 },
  { id:'gala',       name:'Uniforme de gala',     cost:1500, nivel:4 },
  // v12.13.1 (etapa 21b): as melhorias novas da lanchonete (o Compactador e o Ar-condicionado são os degraus acima do Triturador e do Ventilador)
  { id:'cardMesa',   name:'Cardápio na mesa',     cost:200,  nivel:2 },
  { id:'compactador', name:'Compactador',         cost:450,  de:['triturador'], nivel:2 },
  { id:'campainha',  name:'Campainha no passe',   cost:250,  nivel:3 },
  { id:'arcond',     name:'Ar-condicionado',      cost:900,  de:['ventilador'], nivel:3 },
  // v12.13.2 (etapa 21c): as melhorias novas da lanchonete no Terraço (a Climatização é o degrau acima do Ar e do Ventilador)
  { id:'lavaLoucas', name:'Lava-louças',          cost:1200, nivel:4 },
  { id:'luzJantar',  name:'Iluminação de jantar', cost:1000, nivel:4 },
  { id:'clima',      name:'Climatização central', cost:2000, de:['arcond', 'ventilador'], nivel:4 },
  // v12.13.3 (etapa 22): o balcão do Anselmo guarda mais copos prontos (só com o Anselmo contratado: `anselmo`)
  { id:'balcaoDrinks', name:'Balcão de drinks maior', cost:400, nivel:3, porNivel:{ 4:{ cost:550 } }, anselmo:true }
];
/* v12.13: a escada de degraus. O preço de quem tem um degrau de baixo é o cost menos 3/4 do cost do mais alto que já tem (de cima para baixo em `de`), para baixo de 5 em 5; sem nenhum, o cost */
function upPreco(u, up){
  const baixo = (u.de || []).map(id => UPGRADES.find(x => x.id === id)).find(d => d && up && up[d.id]);
  return baixo ? Math.floor((u.cost - baixo.cost * 0.75) / 5) * 5 : u.cost;
}
/* o item sai da lojinha no ponto em que um degrau acima dele já é vendido (o `nivel` do de cima chegou) */
function upSai(u, nivel){ return UPGRADES.some(v => v.de && v.de.indexOf(u.id) >= 0 && (!v.nivel || nivel >= v.nivel)); }

/* a melhoria como o ponto a vende (a Água da torneira vira a Jarra de suco na área industrial e as Águas saborizadas na Avenida) */
function upgradeDe(u, ponto){ const o = u.porNivel && u.porNivel[(ponto || PONTOS[0]).nivel]; return o ? Object.assign({}, u, o) : u; }
/* v9: o fogão industrial gasta metade do desgaste e o conserto de emergência custa mais */
function manutFator(id, up){ return id === 'fogao' && up && up.fogaoInd ? INDUSTRIAL.fogao.fator : 1; }
function manutEmerg(q, up){ return q.id === 'fogao' && up && up.fogaoInd ? INDUSTRIAL.fogao.emerg : q.emerg; }
/* ============================================================
   MANUTENÇÃO (v8): fogão, geladeira e cafeteira vão de 100% a 0%. Cada dia jogado
   na carreira gasta `base` pontos e mais `uso` por prato que fica pronto (fogão e
   geladeira) ou por cafezinho servido (cafeteira): dia cheio gasta mais. Do dia
   `dia` em diante, só há risco quando o desgaste chega ao vermelho (abaixo de `vermelho`:
   `chanceVermelho` de quebrar no dia) e, no limite (`limite` ou menos), quebra com certeza;
   no verde e no amarelo é só desgaste acumulando (v8.3.11). Revisão na lojinha: volta a 100% e custa `preco` × o que gastou.
   Quebrado, um toque na plaquinha do conserto chama o técnico na hora, por `emerg`
   (volta a 100%). No Turno sem fim, nada se gasta nem quebra
   ============================================================ */
const MANUT = {
  on: true,               // desligado, nada se gasta nem quebra e não há chuva nem feriado (os testes desligam)
  dia: 4,
  quando: [0.12, 0.55],   // em que parte do dia a quebra acontece
  verde: 0.7,             // abaixo disso a barra fica amarela: a hora de revisar
  vermelho: 0.4,          // abaixo disso a barra fica vermelha: 50% de chance de quebrar no dia
  chanceVermelho: 0.5,
  taxa: 10,               // a visita do técnico na revisão: revisar com o equipamento quase novo não compensa
  urgente: 1.5,           // no vermelho a revisão custa 50% a mais (peças e correria)
  limite: 0.15,           // neste ponto ou abaixo, quebra com certeza
  equip: [
    { id:'fogao',     name:'Fogão',     base:5, uso:0.5, preco:120, emerg:40,  efeito:'o Tonhão cozinha 40% mais devagar', lento:0.6,  badge:{ x:884, y:178 } },
    { id:'geladeira', name:'Geladeira', base:7, uso:0.4, preco:100, emerg:30,  efeito:'os ingredientes custam 50% a mais', ingred:1.5, badge:{ x:709, y:127 } },
    { id:'cafeteira', name:'Cafeteira', base:5, uso:1,   preco:60,  emerg:15,  efeito:'sem cafezinho',                       badge:{ x:840, y:346 } }
  ],
  badge: 18                // raio da plaquinha do conserto (toque)
};
function manutOf(id){ return MANUT.equip.find(e => e.id === id); }
/* chance de quebrar no dia, pelo estado (0 a 1): zero no verde e no amarelo, 50% no vermelho, 100% no limite */
function manutChance(e){ return e <= MANUT.limite ? 1 : e < MANUT.vermelho ? MANUT.chanceVermelho : 0; }
/* preço da revisão (v8.3.12): a taxa da visita mais o que gastou, ×`urgente` no vermelho, em múltiplos de R$ 5 (0 se está a 100%).
   O ponto de melhor custo-benefício é o amarelo: antes disso a taxa pesa, depois disso o preço sobe e a quebra ronda */
function manutPreco(id, e){ const q = manutOf(id); return e >= 0.995 ? 0 : Math.ceil((MANUT.taxa + q.preco * (1 - e)) * (e < MANUT.vermelho ? MANUT.urgente : 1) / 5) * 5; }
function normManut(m){
  m = (m && typeof m === 'object') ? m : {};
  const out = {};
  MANUT.equip.forEach(q => { const v = +m[q.id]; out[q.id] = isFinite(v) ? clamp(v, 0, 1) : 1; });
  const s = m.sorteio;
  if (s && typeof s === 'object' && +s.d >= 1) out.sorteio = { d:Math.round(+s.d), clima:CLIMA[s.clima] ? s.clima : '', ev:s.ev === 'junina' || s.ev === 'jogo' ? s.ev : '',
    quebra:(Array.isArray(s.quebra) ? s.quebra : []).filter(x => x && manutOf(x.id)).map(x => ({ id:x.id, f:clamp(+x.f || 0.3, 0, 1) })) };
  if (out.sorteio && s.fiscal && isFinite(+s.fiscal.f)) out.sorteio.fiscal = { f:clamp(+s.fiscal.f, FISCAL.quando[0], FISCAL.quando[1]) };   // v9.4
  return out;
}
/* imprevistos sem culpa (v8), do dia `dia` em diante na carreira: raros e avisados na introdução.
   chuva: menos gente e mais entregadores; feriado: mais gente e mais famílias */
const CLIMA = {
  chuva:   { nome:'Dia de chuva', chance:0.12, groups:0.8,  tipo:'entregador', tipoP:0.35, aviso:'Dia de chuva: vem menos gente, e mais entregadores (com pressa!).' },
  feriado: { nome:'Feriado',      chance:0.10, groups:1.25, tipo:'familia',    tipoP:0.25, aviso:'Feriado: a cidade saiu de casa! Mais gente e mais famílias.' }
};
const CLIMA_DIA = 3;
/* eventos de bairro (v10.6, carreira com MANUT.on): do dia `dia` em diante, uma festa junina ou um jogo do Brasil por semana de `semana` dias, num dia sorteado dela
   (avisado na véspera). peso: a chance de cada evento por ponto. groups: o movimento do dia por ponto. junina: tipo/tipoP viram família como o feriado; a barraca
   (preco por ponto, na lojinha do dia da festa) põe `pratos` nos pedidos (pede: quem estava sem 2º item; troca: quem pediria salgado).
   jogo: fases [de, até, fatia dos grupos] do turno (antes, durante e depois); tv: com a TV ligada, grupos × `groups` e +`effect` na paciência; gol: o momento (fração
   do turno) em que todo grupo sentado ganha 1 coração, e o letreiro dura golT s */
const EVENTOS = {
  dia:8, semana:7,
  peso:{ garagem:{ junina:0.6, jogo:0.4 }, industrial:{ junina:0.35, jogo:0.65 }, avenida:{ junina:0.5, jogo:0.5 }, terraco:{ junina:0.5, jogo:0.5 } },
  junina:{ nome:'Festa junina', groups:{ garagem:1.3, industrial:1.15, avenida:1.15, terraco:1.1 }, tipo:'familia', tipoP:0.3,
    aviso:'Festa junina no bairro! Mais famílias, e todo mundo com vontade de comida de festa.', amanha:'Amanhã tem festa junina no bairro!',
    barraca:{ preco:{ garagem:40, industrial:40, avenida:80, terraco:150 }, pede:0.5, troca:0.3 },   // v12.7: o preço da barraca e o cardápio dela por ponto (o Arraiá da Avenida e o do Terraço)
    pratos:{ garagem:['pamonha', 'milho', 'canjica'], industrial:['pamonha', 'milho', 'canjica'], avenida:['curau', 'milhoCoalho', 'bolo'], terraco:['cremeMilho', 'pamonhaMel', 'canjicaCoco'] },
    nomeBarraca:{ garagem:'Barraca junina', industrial:'Barraca junina', avenida:'Arraiá da Avenida', terraco:'Arraiá do Terraço' } },
  jogo:{ nome:'Jogo do Brasil', groups:{ garagem:1.15, industrial:1.3, avenida:1.1, terraco:1.05 },
    fases:[[0, 0.35, 0.45], [0.35, 0.65, 0.08], [0.65, 1, 0.47]], tv:{ groups:1.15, effect:0.1 }, gol:[0.45, 0.55], golT:2.5,
    aviso:'Dia de jogo do Brasil! Antes do jogo, casa cheia; durante, rua vazia; depois, festa.', amanha:'Amanhã tem jogo do Brasil!' }
};
/* fiscal da vigilância sanitária (v9.4): só na Avenida (nivel >= 3), do `dia`-ésimo dia no ponto em diante, com `chance` por dia (sorteada com o clima, em
   manut.sorteio.fiscal, para não mudar ao rejogar). Entra num momento entre `quando` do turno, fica `visita` s olhando e confere 3 coisas: mesa suja por mais de
   `mesaSuja` s seguidos, lixeira cheia e pia com `pia` pilhas ou mais. 0 falhas: selo por `selo` dias (+`seloPts` pontos; AVAL.amb.selo no Ambiente); 1: advertência; 2 ou 3: multa */
const FISCAL = { nivel:3, dia:2, chance:0.15, quando:[0.3, 0.7], visita:20, mesaSuja:8, pia:4, multa:150, selo:7, seloPts:30,
  aviso:'Dizem que a vigilância sanitária está por perto.', coment:'Vi o selo da vigilância: lugar limpinho!' };


/* ============================================================
   MANUAL (v9.6.7): o bestiário do jogo. Cada ficha se revela com a história (save.manual) e a nova leva a bolinha (save.manualNovo).
   Sem número nenhum no texto, na linha ou nos traços: só palavras e bolinhas.
   sempre: aberta desde o começo da carreira; tipo: a chave de CUSTOMER_TYPES (ou 'vip' e 'veg') para os traços; quem: a chave de STAFF
   ============================================================ */
const MANUAL_ABAS = [['basico', 'Básico'], ['clientes', 'Clientes'], ['equipe', 'Equipe'], ['lojinha', 'Lojinha'], ['cursos', 'Cursos'], ['luxo', 'Luxo'], ['lugares', 'Lugares'], ['imprevistos', 'Imprevistos'], ['desafios', 'Desafios'], ['caderno', 'Caderno']];
/* v12.10.2 (etapa 18c): o Caderno da Rosa, 25 páginas (chave `técnica.ponto`; f: a frase da Rosa, r: a receita sem números; no Terraço, a receita é na letra do Tonhão). A página abre com o básico do degrau
   (o PF da área industrial, com o avançado); a aba aparece da área industrial em diante. Texto sem algarismo. Spec: docs/spec-v12.10.2.md */
const CADERNO = {
  'pastel.garagem': { f:'Massa boa estala. Se não estalou, o Tonhão comeu a de teste.', r:'Massa de farinha, óleo e um gole de cachaça. Recheio frio, borda apertada com o garfo, óleo bem quente.' },
  'chapa.garagem': { f:'Quem tem pressa espera o chiado.', r:'Pão francês aberto, manteiga dos dois lados, presunto e queijo, prensa até o queijo escorrer.' },
  'fritos.garagem': { f:'Coxinha boa se segura pelo bico e não desmancha.', r:'Massa cozida no caldo do frango, recheio desfiado com cheiro-verde, ovo e farinha de rosca.' },
  'pastel.industrial': { f:'Caminhoneiro come com uma mão. Fecha bem.', r:'Pastel grande, recheio farto de frango com catupiry ou carne-seca com queijo, borda dobrada duas vezes.' },
  'chapa.industrial': { f:'Hambúrguer se aperta uma vez só. Quem aperta de novo tira o suco.', r:'Bola de carne moída na chapa, sal por cima, queijo no fim, pão tostado na gordura dela.' },
  'fritos.industrial': { f:'Carne-seca vai de molho na véspera. Quem esquece come sal.', r:'Carne-seca dessalgada e desfiada, mandioca amassada por fora; salsicha enrolada em massa de pão.' },
  'assados.industrial': { f:'Massa podre é da minha mãe. Não conta pro Tonhão da manteiga gelada.', r:'Manteiga gelada esfarelada na farinha, gema por cima, forno forte até dourar.' },
  'veg.industrial': { f:'Prato sem carne tem que ter cor. Se ficou bege, faltou coisa.', r:'Legume refogado no alho, ovo da casa; palmito e abóbora no lugar da carne nos salgados.' },
  'pf.industrial': { f:'Bife a cavalo: o ovo vai mole. Ovo duro é castigo.', r:'Bife batido, frango grelhado, peixe frito na farinha de milho, ovo frito por cima de quem pedir.' },
  'pastel.avenida': { f:'Panqueca é pastel que deitou pra descansar.', r:'Massa mole de leite e ovo, frigideira fina e untada, enrola o recheio, molho por cima e forno para gratinar.' },
  'chapa.avenida': { f:'Beirute é sanduíche que viajou.', r:'Pão sírio na chapa, rosbife, queijo, tomate e orégano; coalho na chapa até fazer casquinha.' },
  'fritos.avenida': { f:'Peixe frito não se mexe. A casquinha se forma sozinha.', r:'Isca no limão e no alho, farinha de trigo e de rosca, óleo quente e pouco de cada vez.' },
  'assados.avenida': { f:'A torta de domingo da Casa Aurora. A fila dobrava a esquina.', r:'Massa podre por baixo e por cima, frango cremoso ou palmito, gema por cima, forno devagar.' },
  'veg.avenida': { f:'Escondidinho de abóbora: o Tonhão nunca percebeu que não tinha carne.', r:'Purê de mandioca por cima, abóbora com cebola e cheiro-verde por baixo, queijo para gratinar.' },
  'pf.avenida': { f:'Strogonoff é fogo baixo e paciência. Creme de leite só no fim.', r:'Carne em tiras selada aos poucos, cebola, mostarda e tomate, creme de leite no fim, batata palha na hora.' },
  'restaurante.avenida': { f:'Filé batido fino e empanado com calma. O resto, um dia eu te conto.', r:'Filé batido, empanado duas vezes, molho de tomate de panela e queijo gratinado na hora.' },
  'pastel.terraco': { f:'Ravioli igual ao da cantina do centro.', r:'massa fresca de ovo aberta fina, recheio de queijo ou de camarão, fecha com dois dedos e frita rápido.' },
  'chapa.terraco': { f:'Pão de padaria de bairro chique. Um dia eu aprendo o fermento.', r:'pão de fermentação natural tostado, presunto cru, coalho dourado com melaço de cana.' },
  'fritos.terraco': { f:'Costela que desmancha no garfo. Um dia eu tenho tempo pra isso.', r:'costela cozida devagar até desfiar, massa de batata, empanada e frita de pouquinho.' },
  'assados.terraco': { f:'Massa folhada, que eu nunca tive paciência de dobrar.', r:'massa dobrada várias vezes com manteiga gelada, brie ou camarão por dentro, forno forte.' },
  'veg.terraco': { f:'Nhoque de abóbora com sálvia. Vi numa revista.', r:'abóbora assada e amassada com farinha, nhoque cortado no garfo, manteiga com sálvia; polenta mole com legume grelhado.' },
  'pf.terraco': { f:'Molho de cogumelo, pra quem come de guardanapo no colo.', r:'escalope selado em fogo alto, cogumelo na manteiga, um pouco de vinho branco e creme para encorpar.' },
  'restaurante.terraco': { f:'Filé ao molho de vinho. Esse eu quero aprender antes do Bráulio.', r:'filé alto selado, vinho tinto reduzido devagar com cebola, manteiga gelada no fim para brilhar.' },
  'entradas.terraco': { f:'Entrada é o bom-dia da mesa.', r:'bruschetta de tomate e manjericão, bolinho de bacalhau cremoso, quiche de alho-poró na massa fina.' },
  'alta.terraco': { f:'Prato bonito também alimenta. Primeiro o olho.', r:'risoto mexido sem parar, peixe do dia na manteiga de ervas, medalhão ao molho madeira, tudo empratado na hora.' } };
const CADERNO_TERRACO = 'Na letra do Tonhão:';
function cadernoNome(k){ const [t, d] = k.split('.'), g = cursoOf(t).degraus[d]; return g.preco > 0 ? g.nome : g.av.nome; }
function cadernoTexto(k){ const e = CADERNO[k]; return { titulo:cadernoNome(k), frase:e.f, receita:(k.split('.')[1] === 'terraco' ? CADERNO_TERRACO + ' ' : '') + e.r }; }
/* as chaves das páginas abertas, na ordem da carreira (ponto e, dentro dele, o curso) */
function cadernoPaginas(cursos){
  const o = []; PONTOS.forEach(p => CURSOS.forEach(c => { const g = c.degraus[p.id], k = c.id + '.' + p.id; if (g && CADERNO[k] && cursoNivel(cursos, c.id, p.id) >= (g.preco > 0 ? 1 : 2)) o.push(k); })); return o;
}
const MANUAL = [
  { id:'b-sentar',   aba:'basico', nome:'Sentar a freguesia', sempre:true, linha:'Arraste o grupo da calçada até uma mesa livre. Grupo de três ou quatro só cabe em mesa de quatro.' },
  { id:'b-mesa',     aba:'basico', nome:'O ciclo da mesa', sempre:true, linha:'Anote o pedido, leve à cozinha, entregue o prato, cobre e recolha a louça.' },
  { id:'b-coracoes', aba:'basico', nome:'Corações', sempre:true, linha:'São a paciência do grupo. Atender devolve um coração; mais corações, mais gorjeta.' },
  { id:'b-cores',    aba:'basico', nome:'Cores e corrente', sempre:true, linha:'Camisa da mesma cor da cadeira dá pontos a mais. Repetir a mesma ação forma uma corrente.' },
  { id:'b-meta',     aba:'basico', nome:'A meta do dia', sempre:true, linha:'A meta é o lucro: o que a freguesia paga, menos ingredientes, contas e folha. Três estrelas: a meta mais alta, sem perder ninguém.' },
  { id:'b-lojinha',  aba:'basico', nome:'A lojinha', sempre:true, linha:'Abre aos poucos: quando a freguesia reclama, a Bia descobre o que comprar.' },
  { id:'b-historia', aba:'basico', nome:'Capítulos e banco', sempre:true, linha:'A história anda por capítulos, sem prazo. A reforma da garagem se paga ao banco, em parcelas.' },
  { id:'b-louca',    aba:'basico', nome:'Louça e lixo', linha:'Sem prato limpo, o Tonhão espera. Lixeira cheia espanta a freguesia.' },
  { id:'b-suco',     aba:'basico', nome:'Suco e cafezinho', linha:'Quem pede suco só pede a conta depois dele. O cafezinho acalma a mesa.' },
  { id:'b-marmita',  aba:'basico', nome:'Marmitas', linha:'O pedido do entregador vai sozinho à cozinha. Leve a marmita pronta ao balcão de retirada.' },
  { id:'b-gurugol',  aba:'basico', nome:'Gúgou', linha:'Cada grupo que sai dá a sua nota. Nota alta traz mais gente; nota baixa afasta.' },
  { id:'b-tempos',   aba:'basico', nome:'Refeição completa', linha:'No Terraço, cada mesa pede bebida, entrada, prato e sobremesa. Cada tempo conta no Gúgou.' },   // v10

  { id:'c-estudante',  aba:'clientes', tipo:'estudante',  nome:'Estudante', linha:'Mochila nas costas e dinheiro contado.' },
  { id:'c-vovos',      aba:'clientes', tipo:'vovos',      nome:'Vovô e vovó', linha:'Sem pressa nenhuma: escolhem com calma e comem devagar.' },
  { id:'c-familia',    aba:'clientes', tipo:'familia',    nome:'Família', linha:'Precisa de mesa de quatro e de paciência com as crianças.' },
  { id:'c-executiva',  aba:'clientes', tipo:'executiva',  nome:'Executiva', linha:'Sempre com pressa, mas deixa boa gorjeta.' },
  { id:'c-entregador', aba:'clientes', tipo:'entregador', nome:'Entregador', linha:'Não senta: espera a marmita no balcão de retirada.' },
  { id:'c-vip',        aba:'clientes', tipo:'vip',        nome:'Cliente VIP', linha:'Óculos escuros e plaquinha dourada. Pode ser qualquer cliente, menos o entregador.' },
  { id:'c-veg',        aba:'clientes', tipo:'veg',        nome:'Vegetariano', linha:'Pode ser qualquer cliente. Só pede prato sem carne.' },
  { id:'c-turma',      aba:'clientes', tipo:'turma',      nome:'Turma da fábrica', linha:'Chega em bando quando o apito toca.' },
  { id:'c-motorista',  aba:'clientes', tipo:'motorista',  nome:'Motorista de caminhão', linha:'Come com calma e fecha com um cafezinho.' },
  { id:'c-encomenda',  aba:'clientes', tipo:'encomenda',  nome:'Encomenda do setor', linha:'Busca várias marmitas de uma vez, no balcão de retirada.' },
  { id:'c-negocios',   aba:'clientes', tipo:'negocios',   nome:'Almoço de negócios', linha:'Colegas de trabalho: mesa de quatro e conversa longa.' },
  { id:'c-casal',      aba:'clientes', tipo:'casal',      nome:'Casal', linha:'Data especial: sem pressa, e a conta é generosa.' },
  { id:'c-exigente',   aba:'clientes', tipo:'exigente',   nome:'VIP exigente', linha:'Duas estrelas na plaquinha. Quer tudo no lugar e paga muito bem.' },   // v10.1

  { id:'e-bia',     aba:'equipe', quem:'bia',     sempre:true, nome:'Bia', linha:'A garçonete. Anota, leva, entrega, cobra e recolhe.' },
  { id:'e-tonhao',  aba:'equipe', quem:'tonhao',  sempre:true, nome:'Tonhão', linha:'O chef: faz os pratos da casa.', mais:[[sv => CURSOS.some(c => Object.keys(c.degraus).some(d => c.degraus[d].preco > 0 && ((sv.cursos || {})[c.id] || {})[d] > 0)), 'Com os cursos, aprende pratos novos, cozinha mais rápido e capricha mais.']] },
  { id:'e-estranho', aba:'equipe', quem:'tonhao', nome:'Cozinha nova', linha:'No ponto novo, o Tonhão já arrisca um prato de cada coisa que sabe, mas devagar e sem tanto capricho. O curso de lá resolve.' },   // v12.10.1
  { id:'e-emprata', aba:'equipe', quem:'tonhao', nome:'Empratamento', linha:'Prato caprichado na mesa de VIP: o VIP fica mais contente, deixa mais gorjeta e conta mais na nota.' },
  { id:'e-dani',    aba:'equipe', quem:'dani',    nome:'Dani', linha:'Cuida da louça, do lixo e das mesas sujas.', mais:[[sv => !!(sv.daniCursos || {}).confCaseira, 'Faz os doces da casa.'], [sv => !!(sv.daniCursos || {}).confGourmet, 'Faz também os doces gourmet.'], [sv => !!(sv.daniCursos || {}).confAlta, 'Chegou à alta confeitaria.']] },
  { id:'e-joca',    aba:'equipe', quem:'joca',    nome:'Joca', linha:'Dá conta do básico da casa.', mais:[[sv => !!(sv.jocaCursos || {}).espresso, 'Tira café espresso na máquina.'], [sv => !!(sv.jocaCursos || {}).cafesEsp, 'Prepara também os cafés especiais.']] },
  { id:'e-cami',    aba:'equipe', quem:'cami',    nome:'Cami', linha:'Garçonete de rodízio: cuida da casa.', mais:[[sv => !!(sv.camiCursos || {}).agil, 'Ficou mais rápida.'], [sv => !!(sv.camiCursos || {}).mesa, 'Leva os pratos das mesas dela.'], [sv => !!(sv.camiCursos || {}).salao, 'Leva também os drinks delas.'], [sv => !!(sv.camiCursos || {}).gerente, 'Recebe quem chega e leva até a mesa.']] },
  { id:'e-anselmo', aba:'equipe', quem:'anselmo', nome:'Anselmo', linha:'Coqueteleiro: cuida só do balcão de drinks.', mais:[[sv => !!(sv.anselmoCursos || {}).festa || !!(sv.anselmoCursos || {}).classica, 'Aprendeu a preparar mais rápido.'], [sv => !!(sv.anselmoCursos || {}).autor, 'Cria coquetéis de autor.']] },
  { id:'e-lia',     aba:'equipe', quem:'lia',     nome:'Lia', linha:'Cozinheira: ajuda no pré-preparo.', mais:[[sv => !!(sv.liaCursos || {}).praca, 'Cuida das entradas, na praça dela.'], [sv => !!(sv.liaCursos || {}).autor, 'Criou o próprio prato: o risoto de feijão-manteiguinha.']] },   // v10.2; v12.5

  { id:'l-tenis',      aba:'lojinha', nome:'Tênis novos', linha:'A Bia anda mais rápido.' },
  { id:'l-corrida',    aba:'lojinha', nome:'Tênis de corrida', linha:'A Bia anda bem mais rápido.' },
  { id:'l-maquina',    aba:'lojinha', nome:'Água da torneira', linha:'Quem espera lá fora pede e espera com mais calma. Suco, água saborizada e, no Terraço, o coquetel de boas-vindas entram na conta.' },
  { id:'l-cafeteira',  aba:'lojinha', nome:'Cafeteira de duas bocas', linha:'O cafezinho acalma mais.' },
  { id:'l-bandeja',    aba:'lojinha', nome:'Bandeja', linha:'A Bia leva mais coisas de uma vez.' },
  { id:'l-sudoku',     aba:'lojinha', nome:'Livrinho de Sudoku', linha:'A Bia guarda mais tarefas na fila de ações.' },
  { id:'l-ventilador', aba:'lojinha', nome:'Ventilador de teto', linha:'A freguesia come mais rápido.' },
  { id:'l-triturador', aba:'lojinha', nome:'Triturador de lixo', linha:'A lixeira enche mais devagar.' },
  { id:'l-pratos',     aba:'lojinha', nome:'Jogo de pratos', linha:'Mais pratos limpos na cozinha. Dá para comprar vários.' },
  { id:'l-louca',      aba:'lojinha', nome:'Louça fina', linha:'O prato da casa sai mais rápido, e a mesa fica mais bonita.' },   // v10.1
  { id:'l-luvas',      aba:'lojinha', nome:'Luvas de borracha', linha:'A Bia lava a louça mais rápido.' },   // v12.13
  { id:'l-balcaoDrinks', aba:'lojinha', nome:'Balcão de drinks maior', linha:'Cabem mais copos prontos no balcão do Anselmo.' },   // v12.13.3
  { id:'l-bandejaG',   aba:'lojinha', nome:'Bandeja grande', linha:'A Bia leva ainda mais coisas de uma vez.' },
  { id:'l-amortece',   aba:'lojinha', nome:'Tênis de amortecimento', linha:'A Bia anda ainda mais rápido.' },
  { id:'l-pochete',    aba:'lojinha', nome:'Pochete', linha:'As comandas vão na pochete, e as mãos da Bia ficam livres.' },
  { id:'l-gala',       aba:'lojinha', nome:'Uniforme de gala', linha:'A mesa VIP atendida pela Bia sai mais feliz e deixa mais gorjeta.' },
  { id:'l-cardMesa',   aba:'lojinha', nome:'Cardápio na mesa', linha:'Quem senta escolhe o pedido mais rápido.' },   // v12.13.1
  { id:'l-compactador', aba:'lojinha', nome:'Compactador', linha:'Some com o lixo mais rápido, e a lixeira demora mais a encher.' },
  { id:'l-campainha',  aba:'lojinha', nome:'Campainha no passe', linha:'O prato pronto fica quente por mais tempo no passe.' },
  { id:'l-arcond',     aba:'lojinha', nome:'Ar-condicionado', linha:'A freguesia come mais rápido e espera na mesa com mais calma.' },
  { id:'l-lavaLoucas', aba:'lojinha', nome:'Lava-louças', linha:'A louça deixada na pia se lava sozinha, aos poucos.' },   // v12.13.2
  { id:'l-luzJantar',  aba:'lojinha', nome:'Iluminação de jantar', linha:'Luz baixa e quente: a freguesia espera na mesa com mais calma, e o salão fica mais bonito.' },
  { id:'l-clima',      aba:'lojinha', nome:'Climatização central', linha:'A freguesia come ainda mais rápido e espera na mesa com mais calma.' },
  { id:'l-tvsom',      aba:'lojinha', nome:'TV e som', linha:'Distraem quem está nas mesas: a paciência dura mais. Gastam luz.' },
  { id:'l-tvs',        aba:'lojinha', nome:'TVs com sertanejo', linha:'A paciência nas mesas dura mais; sem anúncios, mais ainda.' },
  { id:'l-assento',    aba:'lojinha', nome:'Assento da espera', linha:'Quem espera sentado perde a paciência mais devagar.' },
  { id:'l-couvert',    aba:'lojinha', nome:'Couvert artístico', linha:'Música ao vivo: a freguesia espera na mesa com mais calma. Dá para cobrar de cada pessoa.' },
  { id:'l-musica',     aba:'lojinha', nome:'Música ao vivo', linha:'Trio ou pianista: a paciência nas mesas dura mais, o ambiente melhora e a mesa pede mais uma rodada.' },
  { id:'l-fogao',      aba:'lojinha', nome:'Fogão industrial', linha:'Uma boca a mais: o Tonhão faz mais pratos ao mesmo tempo. E se gasta mais devagar.' },
  { id:'l-cardapio',   aba:'lojinha', nome:'Cardápio', linha:'Cursos do Tonhão e da equipe. Cada ponto tem os seus: o básico ensina pratos, e o avançado, liberado depois do básico, deixa os pratos daquele curso mais caros e caprichados. Quem já fez o curso de um ponto paga menos pelo do seguinte. No ponto novo, o Tonhão já arrisca um prato de cada coisa que sabe.' },
  { id:'l-salao',      aba:'lojinha', nome:'Salão', linha:'Compre, venda e arrume as mesas.' },
  { id:'l-luxo',       aba:'lojinha', nome:'Luxo', linha:'Enfeites, móveis, música e um endereço melhor deixam a casa mais chique, e cada ponto tem os enfeites que combinam com ele. Mais luxo traz mais VIPs e melhora o ambiente no Gúgou.' },   // v10.7: a antiga ficha da Decoração
  { id:'l-manut',      aba:'lojinha', nome:'Manutenção', linha:'Revisão do fogão, da geladeira e da cafeteira, antes que quebrem.' },
  { id:'l-divulga',    aba:'lojinha', nome:'Divulgação', linha:'Boca a boca: de graça, menos gente. Panfletos: o movimento normal. Redes sociais: mais gente e mais VIPs.' },
  { id:'l-banco',      aba:'lojinha', nome:'Banco', linha:'Empréstimo para crescer. As parcelas saem do caixa no fim do dia; parcela atrasada é perigo.' },
  { id:'l-mudanca',    aba:'lojinha', nome:'Mudança', linha:'Um ponto maior, com freguesia nova e aluguel.' },
  { id:'l-caixa',      aba:'lojinha', nome:'Caixa', linha:'O que entrou e o que saiu, dia a dia.' },
  { id:'l-barraca',    aba:'lojinha', nome:'Barraca junina', linha:'Só no dia da festa: comida de festa no cardápio. Na Avenida e no Terraço, o arraiá é mais chique.' },
  { id:'l-rosa',       aba:'lojinha', nome:'O molho da Rosa', linha:'O prato da casa ganha o molho da Rosa. Pegue pétalas no vaso antes de buscar o prato: só a Bia sabe pôr.' },   // v10.8
  { id:'l-gerente',    aba:'lojinha', nome:'Gerência de salão', linha:'A Cami recebe quem chega e leva até a melhor mesa. Dá para desligar no cartão dela.' },   // v10.8

  { id:'p-garagem',    aba:'lugares', sempre:true, nome:'Garagem da mãe da Bia', linha:'Onde tudo começou. Sem aluguel, freguesia do bairro.' },
  { id:'p-industrial', aba:'lugares', nome:'Área industrial', linha:'Perto das fábricas: turma no apito, motoristas e encomendas de marmita.' },
  { id:'p-avenida',    aba:'lugares', nome:'Avenida Brasil', linha:'Restaurante de verdade: almoço de negócios, mais VIPs e a vigilância sanitária por perto.' },
  { id:'p-terraco',    aba:'lugares', nome:'Terraço Suíça', linha:'O topo da cidade: poucas mesas e refeição completa, do drink à sobremesa.' },

  { id:'i-quebra',  aba:'imprevistos', nome:'Quebra', linha:'Equipamento gasto pode quebrar no meio do dia. A plaquinha da chave chama o técnico na hora, mais caro.' },
  { id:'i-chuva',   aba:'imprevistos', nome:'Dia de chuva', linha:'Vem menos gente e mais entregadores.' },
  { id:'i-feriado', aba:'imprevistos', nome:'Feriado', linha:'A cidade sai de casa: mais gente e mais famílias.' },
  { id:'i-junina',  aba:'imprevistos', nome:'Festa junina', linha:'O bairro faz festa: vêm mais famílias, e quem monta a barraca vende comida de festa.' },
  { id:'i-jogo',    aba:'imprevistos', nome:'Jogo do Brasil', linha:'Antes do jogo a casa lota, durante ninguém vem, e depois vem todo mundo. Com a TV ligada, a freguesia espera com mais calma.' },
  { id:'i-gripe',   aba:'imprevistos', nome:'Tonhão gripado', linha:'A cozinha anda mais devagar no dia.' },
  { id:'i-apito',   aba:'imprevistos', nome:'Apito da fábrica', linha:'A turma chega toda junta no meio do dia.' },
  { id:'i-fiscal',  aba:'imprevistos', nome:'Vigilância sanitária', linha:'Mesa suja e pia cheia dão multa; tudo limpo dá selo.' },
  { id:'i-critico', aba:'imprevistos', nome:'Crítico do Michelzão', linha:'Chega sem avisar, sozinho, e anota tudo num caderninho. Repara na espera, no atendimento, no prato, no salão e na refeição do começo ao fim.' },
  { id:'i-boato',   aba:'imprevistos', nome:'Boato', linha:'Alguém espalha que hoje tem coisa de graça, e a casa lota.' },
  { id:'l-noite',   aba:'lojinha', nome:'Noite da estrela', linha:'Você escolhe o dia. Casa cheia, o crítico à mesa e o Bráulio de olho. No fim, o guia dá o veredito.' },   // v10.10
  { id:'c-braulio', aba:'clientes', tipo:'braulio', nome:'Bráulio', linha:'O chef da Casa Aurora. Vem sozinho, tem pouca paciência e pede o prato da casa para achar defeito.' },
  { id:'b-michelzao', aba:'basico', nome:'Estrelas do Michelzão', linha:'O guia pesa as visitas do crítico, o Gúgou, o luxo e a noite. As estrelas ganhas não se perdem. A placa fica na parede.' },
  { id:'d-soBia',    aba:'desafios', nome:'Só a Bia', linha:'Um dia na área industrial sem ajudante: só a Bia no salão e o Tonhão no fogão.' },   // v12: os Desafios
  { id:'d-semBravo', aba:'desafios', nome:'Ninguém bravo', linha:'Um dia na Avenida em que nenhum grupo pode ir embora bravo, nem da fila.' },
  { id:'d-efood',    aba:'desafios', nome:'Hora do eFood', linha:'Um dia na área industrial com entregador chegando o tempo todo. Nenhum pode ir embora de mãos vazias.' },
  { id:'d-junina',   aba:'desafios', nome:'Festa junina', linha:'A festa junina na Avenida, com mais gente que nunca e a meta lá em cima.' },   // v12.1
  { id:'d-jogo',     aba:'desafios', nome:'Jogo do Brasil', linha:'O dia do jogo na área industrial: antes e depois, casa cheia; durante, rua vazia. A meta é alta.' },
  { id:'d-critico',  aba:'desafios', nome:'Noite do crítico', linha:'Um dia no Terraço com o crítico à mesa. Ele tem de sair com todos os corações.' },
  { id:'d-vips',     aba:'desafios', nome:'VIPs exigentes', linha:'Um dia no Terraço só de clientes exigentes. Toda mesa tem de sair feliz.' }
];
const MANUAL_PONTO_NOME = { garagem:'Garagem', industrial:'Área industrial', avenida:'Avenida Brasil', terraco:'Terraço Suíça' };
const MANUAL_CATS = { pf:'prato principal', frito:'fritos', assado:'assados', chapa:'lanches na chapa', pastel:'pastel' };
function manualFicha(id){ return MANUAL.find(f => f.id === id) || null; }
/* v12.15.1: a ficha da Equipe cresce com os cursos feitos (`mais`: [fez(save), frase]); no modo dev livre, o texto inteiro */
/* v12.15.2: a personagem chegou ao máximo (a estrela da ficha): o último nível e, para a Dani e o Joca, também os cursos com item (v12.15.4: os sem item somem da lojinha no nível máximo); a Bia, o melhor de cada item dela */
const BIA_MAX = ['amortece', 'bandejaG', 'sudoku', 'pochete', 'luvas', 'gala'];
function fichaNoMax(quem, sv){
  if (quem === 'bia') return !!sv && BIA_MAX.every(id => (sv.up || {})[id]);
  if (!STAFF[quem] || !sv || !sv.equipe || (sv.equipe[quem] || 0) < STAFF[quem].levels.length - 1) return false;
  const c = { dani:[DANI_CURSOS, sv.daniCursos], joca:[JOCA_CURSOS, sv.jocaCursos] }[quem];
  return !c || c[0].filter(x => x.item).every(x => (c[1] || {})[x.id]);
}
function manualLinha(f, sv){ return [f.linha].concat((f.mais || []).filter(m => devLivre() || (sv && m[0](sv))).map(m => m[1])).join(' '); }

/* v12.14 (etapa 23b): uma ficha para cada item da lojinha. `item`: abre sem a marca de "novo"; `grupo`: a ficha do cartão de que ela é opção (o "?" dele destaca as duas); `ponto`: o nível do ponto em que
   a opção existe; `ico`: o desenho do cartão; `curso` e `eq`: os desenhos com a cabecinha; `bolas()`: [[rótulo, cheias, total]], calculadas das constantes; `onde()`: os pontos (ids). Spec: docs/spec-v12.14.md */
function manualPos(v, fam){ const vals = fam.filter(x => x).filter((x, i, a) => a.indexOf(x) === i).sort((a, b) => a - b); return [v ? vals.indexOf(v) + 1 : 0, vals.length]; }
function manualBola(rot, v, fam){ return [rot].concat(manualPos(v, fam)); }
function manualInserir(depois, lista){ let i = MANUAL.findIndex(f => f.id === depois); if (i < 0) i = MANUAL.length - 1; MANUAL.splice(i + 1, 0, ...lista); }
function manualItem(id, aba, nome, linha, o){ return Object.assign({ id, aba, nome, linha, item:true }, o || {}); }
function manualOpcao(grupo, id, nome, linha, ico, bolas, o){ return manualItem(id, 'lojinha', nome, linha, Object.assign({ grupo, ico, bolas }, o || {})); }
(function manualGerar(){
  const M = () => TERRACO.musica, mus = i => () => [
    manualBola('Calma', M()[i].effect, [M()[1].effect, M()[2].effect]),
    manualBola('Mais uma rodada', M()[i].rodada.chance, [M()[1].rodada.chance, M()[2].rodada.chance]),
    manualBola('Luxo', LUXO.musica[i], LUXO.musica)];
  manualInserir('l-musica', [manualOpcao('l-musica', 'l-musica-trio', 'Trio de cordas', 'Violinos e violoncelo ao vivo no salão.', 'musica', mus(1)),
    manualOpcao('l-musica', 'l-musica-piano', 'Pianista', 'Toca no piano da casa.', 'musica', mus(2))]);
  const couv = taxa => () => [manualBola('Calma', couvertEffect({ taxa }), [couvertEffect({ taxa:false }), couvertEffect({ taxa:true })]), manualBola('Dinheiro', taxa ? STAFF.couvert.fee : 0, [0, STAFF.couvert.fee])];
  manualInserir('l-couvert', [manualOpcao('l-couvert', 'l-couvert-livre', 'Sem cobrar', 'A música é por conta da casa.', 'couvert', couv(false)),
    manualOpcao('l-couvert', 'l-couvert-pago', 'Cobrando', 'Cada pessoa paga pela música na conta.', 'couvert', couv(true))]);
  const tvs = i => () => [manualBola('Calma', INDUSTRIAL.tvs.modos[i].effect, [INDUSTRIAL.tvs.modos[1].effect, INDUSTRIAL.tvs.modos[2].effect]), manualBola('Luxo', LUXO.tvs[i], LUXO.tvs)];
  manualInserir('l-tvs', [manualOpcao('l-tvs', 'l-tvs-com', 'Com anúncios', 'Sertanejo com propaganda no meio.', 'tvs', tvs(1)),
    manualOpcao('l-tvs', 'l-tvs-sem', 'Sem anúncios', 'Sertanejo direto, sem propaganda.', 'tvs', tvs(2))]);
  const ASS = ['cadeira', 'banco', 'sofa', 'poltrona'], ass = a => () => [manualBola('Calma na espera', assentoSlow(a), ASS.map(assentoSlow)), manualBola('Luxo', LUXO.assento[a], ASS.map(k => LUXO.assento[k]))];
  manualInserir('l-assento', [['cadeira', 'Cadeirinhas de plástico', 'Para ninguém esperar de pé.', 'assento', 2], ['banco', 'Banquinhos de madeira', 'Mais firmes e mais bonitos.', 'assento', 2],
    ['sofa', 'Sofás com almofadas', 'Espera macia na Avenida.', 'sofas', 3], ['poltrona', 'Poltronas do foyer', 'Veludo para quem espera no Terraço.', 'poltronas', 4]]
    .map(a => manualOpcao('l-assento', 'l-assento-' + a[0], a[1], a[2], a[3], ass(a[0]), { ponto:a[4] })));
  const mediaG = d => (d.groups[0] + d.groups[1]) / 2;
  manualInserir('l-divulga', DIVULGA.map(d => manualOpcao('l-divulga', 'l-div-' + d.id, d.name,
    { boca:'De graça: a freguesia conta para os vizinhos.', panfleto:'Papel na mão de quem passa na rua.', redes:'Foto do prato rodando a cidade.' }[d.id], 'div-' + d.id,
    () => [manualBola('Movimento', mediaG(d), DIVULGA.map(mediaG)), manualBola('VIPs', d.vip, DIVULGA.map(x => x.vip)), manualBola('Luxo', LUXO.divulga[d.id], DIVULGA.map(x => LUXO.divulga[x.id]))])));
  manualInserir('l-manut', [['fogao', 'Fogão', 'Quebrado, o Tonhão cozinha mais devagar.'], ['geladeira', 'Geladeira', 'Quebrada, os ingredientes saem mais caros.'], ['cafeteira', 'Cafeteira', 'Quebrada, fica todo mundo sem cafezinho.']]
    .map(a => manualOpcao('l-manut', 'l-man-' + a[0], a[1], a[2], 'm-' + a[0], null)));
  manualInserir('l-banco', [manualItem('l-negativo', 'lojinha', 'Caixa no negativo', 'Muitos dias seguidos devendo, e o banco empresta à força.', { ico:'negativo' }),
    manualItem('l-folha', 'lojinha', 'Folha sem dinheiro', 'Ligado: se faltar dinheiro, a folha do dia encolhe para caber no caixa.', { ico:'contas' })]);
  manualInserir(MANUAL[MANUAL.findIndex(f => f.id === 'l-manut') + 3].id, [manualItem('l-contas', 'lojinha', 'Contas do dia', 'Luz e gás: quanto mais mesas e lugares, maior a conta.', { ico:'contas' })]);
  /* os degraus das melhorias: as fichas que já existem ganham bolinhas */
  const fix = (id, ...l) => { const f = manualFicha(id); f.bolas = () => l.map(x => typeof x === 'function' ? x() : x); };
  const calma = v => () => manualBola('Calma', v, [AR.pac, LUZ.pac, CLIMA_CENTRAL.pac]);
  fix('l-tenis', ['Rapidez', 1, 3]); fix('l-corrida', ['Rapidez', 2, 3]); fix('l-amortece', ['Rapidez', 3, 3]);
  fix('l-bandeja', ['Carrega', 1, 2]); fix('l-bandejaG', ['Carrega', 2, 2]);
  fix('l-ventilador', ['Refeição rápida', 1, 3]); fix('l-arcond', ['Refeição rápida', 2, 3], calma(AR.pac)); fix('l-luzJantar', calma(LUZ.pac)); fix('l-clima', ['Refeição rápida', 3, 3], calma(CLIMA_CENTRAL.pac));
  fix('l-triturador', ['Lixeira', 1, 2]); fix('l-compactador', ['Lixeira', 2, 2]);
  /* os cursos do Tonhão, um por degrau à venda */
  const minus = s => s.split(' ').map(w => w.length > 1 && w === w.toUpperCase() ? w : w.toLowerCase()).join(' ');
  const lista = ks => { const n = ks.map(k => minus(CARDAPIO[k].nome)); return n.length > 1 ? n.slice(0, -1).join(', ') + ' e ' + n[n.length - 1] : n[0]; };
  const cursos = [];
  CURSOS.forEach(c => PONTOS.forEach(p => { const g = c.degraus[p.id]; if (!g) return;
    [1, 2].forEach(n => { if (n === 1 ? !(g.preco > 0) : !g.av) return;
      const ps = pratosCurso(c.id, p.id, n), ensina = ps.length ? 'Ensina: ' + lista(ps) + '.' : '';
      cursos.push(manualItem('k-' + c.id + '-' + p.id + '-' + n, 'cursos', n === 1 ? g.nome : g.av.nome,
        n === 1 ? ensina : (ensina ? ensina + ' ' : '') + 'Os pratos deste curso ficam mais caros e mais caprichados.',
        { curso:{ id:c.id, ponto:p.id, av:n === 2 }, bolas:() => [['Preço do prato', n, 2], ['Capricho', n, 2]].concat(c.id === 'veg' ? [['Movimento', n, 2]] : []), onde:() => [p.id] }));
    });
  }));
  /* os cursos da equipe */
  const eq = (quem, arr, q, linha, o) => manualItem('k-' + quem + '-' + q.id, 'cursos', q.nome, linha, Object.assign({ eq:{ quem, id:q.id, item:!!q.item } }, o || {}));
  const XP = { dani:'Dá experiência: a Dani chega mais cedo ao próximo nível.', joca:'Dá experiência: o Joca chega mais cedo ao próximo nível.' };
  const LINHAS = {
    'dani-confCaseira':['A Dani passa a fazer doces caseiros para a sobremesa.', ['Doces', 1, 3]], 'dani-confGourmet':['Doces gourmet na vitrine, mais caros.', ['Doces', 2, 3]], 'dani-confAlta':['Os doces finos do Terraço.', ['Doces', 3, 3]],
    'joca-espresso':['O Joca assume o café e serve espresso.', ['Cafés', 1, 2]], 'joca-cafesEsp':['Coado, prensa francesa e café gelado no cardápio.', ['Cafés', 2, 2]],
    'cami-agil':['A Cami anda mais rápido e cuida de mais tarefas.', 2], 'cami-mesa':['A Cami também leva os pratos das mesas que você marcar no Salão.', 3], 'cami-salao':['A Cami também leva os drinks das mesas dela.', 4],
    'anselmo-festa':['O Anselmo prepara os drinks mais rápido.', ['Rapidez', 1, 2]], 'anselmo-classica':['O Anselmo prepara os drinks bem mais rápido.', ['Rapidez', 2, 2]], 'anselmo-autor':['Drinks criados por ele e o coquetel de boas-vindas na espera.', null],
    'lia-praca':['A Lia cuida das entradas, e a cozinha anda mais rápido.', ['Cozinha', 2, 2]], 'lia-autor':['A Lia cria um prato só dela, com feijão-manteiguinha.', null]
  };
  const camiBolas = lv => () => [['Rapidez', 'speed'], ['Tarefas', 'tasks']].map(([rot, k]) => manualBola(rot, STAFF.cami.levels[lv][k], STAFF.cami.levels.map(l => l && l[k])));
  [['dani', DANI_CURSOS], ['joca', JOCA_CURSOS], ['cami', CAMI_CURSOS], ['anselmo', ANSELMO_CURSOS], ['lia', LIA_CURSOS]].forEach(([quem, arr]) => arr.forEach(q => {
    if (q.id === 'gerente') return;   // a Gerência de salão usa a ficha que já existe (l-gerente)
    const l = LINHAS[quem + '-' + q.id], o = {};
    if (l && typeof l[1] === 'number') o.bolas = camiBolas(l[1]); else if (l && l[1]) o.bolas = () => [l[1]];
    cursos.push(eq(quem, arr, q, l ? l[0] : XP[quem], o));
  }));
  MANUAL.push(...cursos);
  /* os enfeites e os móveis */
  const DL = { espada:'Protege a entrada, diz a dona Cida.', lata:'Cheirinho de tempero na porta.', samambaia:'Verde pendurado na parede.', violeta:'Cactos que quase não pedem água.', anturio:'Vermelho vivo na entrada.',
    pendente:'Folhas caindo do vaso no alto.', tulipa:'Tulipas coloridas na entrada.', copo:'Flores brancas e elegantes.', orquidea:'Flor delicada para receber bem.', ikebana:'Arranjo japonês, simples e fino.',
    orqArranjo:'Uma árvore inteira num vasinho.', campo:'Um pedaço do campo no alto da cidade.', foto:'A mãe da Bia, de olho em tudo.', giz:'O prato do dia escrito à mão.', placa:'"Comida é afeto", na parede.',
    pisca:'Luzinhas o ano inteiro.', chita:'Pano florido na janela.', luminaria:'Luz de galpão em cima de cada mesa.', quadros:'Arte de verdade na parede.', lustre:'Cristal brilhando no meio do salão.',
    espelho:'Deixa o salão parecendo maior.', palmeira:'Uma de cada lado da porta.', vinhos:'Garrafas à vista, casa de respeito.', cortina:'Pano leve na janela.', arandela:'Luz suave saindo da parede.' };
  const ML = { madeira:'Mesas de madeira no lugar das antigas.', acolch:'Almofada no assento e no encosto.', linho:'Toalha fina em todas as mesas.', marmore:'Tampo de mármore e cadeira de veludo.' };
  MANUAL.push(...DECOR.map(d => manualItem('x-' + d.id, 'luxo', d.name, DL[d.id], { ico:'d-' + d.id, bolas:() => [['Luxo', d.lux, 3]], onde:() => PONTOS.filter(p => decorCombina(d, p)).map(p => p.id) })));
  MANUAL.push(...MOVEIS.map((m, i) => manualItem('x-m-' + m.id, 'luxo', m.name, ML[m.id], { ico:'m-' + m.id, bolas:() => [['Luxo', i + 1, MOVEIS.length]] })));
})();
/* v12.14: os traços de uma ficha de item: as bolinhas e, quando há, o "Onde" (só os pontos já revelados) */
function manualTracosItem(f, aberta){
  const out = (f.bolas ? f.bolas() : []).map(b => b[0] + ' ' + manualBolas(b[1], b[2]));
  if (f.onde){ const on = f.onde().filter(id => !aberta || aberta('p-' + id)); if (on.length) out.push('Onde: ' + on.map(id => MANUAL_PONTO_NOME[id]).join(', ')); }
  return out;
}
/* os traços de uma ficha de cliente (chips), calculados de CUSTOMER_TYPES e GOSTOS para seguirem o balanceamento sozinhos.
   Os de equipe (bia, tonhao, dani, joca, cami, anselmo) usam opt.save (bolinhas do nível atual). opt.aberta(id): se a ficha `p-` já abriu (padrão: todas) */
function manualBolas(cur, total){ cur = clamp(cur, 0, total); return '●'.repeat(cur) + '○'.repeat(total - cur); }
function manualTracos(tipo, opt){
  opt = opt || {};
  const aberta = opt.aberta || (() => true), out = [];
  if (tipo === 'vip') return ['paciência menor', 'fura a fila', 'pede o prato especial', 'gorjeta boa', 'prato frio tira coração'];
  if (tipo === 'veg') return ['só prato sem carne', 'sem opção, reclama no Gúgou'];
  if (tipo === 'exigente') return ['pede o prato da casa', 'bebida antes da entrada', 'repara em mesa suja', 'sempre avalia no Gúgou', 'gorjeta ótima'];   // v10.1
  if (tipo === 'braulio') return ['pouca paciência', 'pede o prato da casa', 'sempre avalia no Gúgou'];   // v10.10
  if (['bia', 'tonhao', 'dani', 'joca', 'cami', 'anselmo', 'lia'].indexOf(tipo) >= 0) return manualTracosEquipe(tipo, opt.save);
  const T = CUSTOMER_TYPES[tipo]; if (!T) return out;
  const media = a => (a[0] + a[1]) / 2;
  out.push('Paciência: ' + (T.pat <= 0.55 ? 'muito curta' : T.pat <= 0.75 ? 'curta' : T.pat <= 1.2 ? 'média' : T.pat <= 1.6 ? 'longa' : 'muito longa'));
  const rd = media(T.read); out.push('Escolha: ' + (rd <= 3.5 ? 'rápida' : rd <= 4.5 ? 'normal' : 'demorada'));
  if (!T.retira){ const ea = media(T.eat); out.push('Refeição: ' + (ea <= 5 ? 'rápida' : ea <= 7 ? 'normal' : 'demorada')); }
  const s = T.size; out.push('Grupo: ' + (s[0] === 1 && s[1] === 1 ? 'sozinho' : s[0] === 1 ? 'sozinho ou em dupla' : s[0] === 2 && s[1] === 2 ? 'em dupla' : 'de três ou quatro'));
  if (T.tip >= 0.15) out.push('Gorjeta: ótima'); else if (T.tip >= 0.1) out.push('Gorjeta: boa');
  if (T.retira) out.push('leva marmita');
  if (T.pedeCafe) out.push('pede cafezinho no fim');
  if (T.mais >= 0.3) out.push('costuma pedir mais um');
  let g = GOSTOS[tipo] || GOSTOS.estudante;
  if (Array.isArray(g[0])) g = g[0].map((_, i) => g.reduce((a, l) => a + l[i], 0));
  const cats = GOSTOS_CAT.map((c, i) => ({ c, w:g[i], i })).filter(x => x.w > 0).sort((a, b) => b.w - a.w || a.i - b.i).slice(0, 2);
  if (cats.length) out.push('Prefere: ' + cats.map(x => MANUAL_CATS[x.c]).join(' e '));
  const onde = [];
  if (aberta('p-garagem') && DAYS.some(d => d.types.indexOf(tipo) >= 0)) onde.push(MANUAL_PONTO_NOME.garagem);
  PONTOS.forEach(p => { if (p.tipos && aberta('p-' + p.id) && (p.tipos[tipo] > 0 || (tipo === 'encomenda' && p.encomenda > 0))) onde.push(MANUAL_PONTO_NOME[p.id]); });
  if (onde.length) out.push('Onde: ' + onde.join(', '));
  return out;
}
/* equipe: o nível e as qualidades em bolinhas (v12.14: também a Lia) (a posição do valor atual entre os valores diferentes dessa qualidade nos níveis dele) */
function manualTracosEquipe(quem, sv){
  const out = [];
  if (quem === 'bia'){
    out.push('duas mãos');
    if (sv && sv.up && sv.up.bandeja) out.push(sv.up.bandejaG ? 'com a bandeja grande, leva ainda mais' : 'com a bandeja, leva mais');
    return out;
  }
  const lv = STAFF[quem].levels;
  const primeiro = lv.findIndex(l => l), cur = sv && sv.equipe ? (sv.equipe[quem] || 0) : 0, atual = cur > 0 || quem === 'tonhao' ? lv[cur] : null;
  const total = lv.length - primeiro;
  out.push('Nível ' + manualBolas(atual ? cur - primeiro + 1 : 0, total));
  [['Rapidez', 'cook', -1], ['Capricho', 'crit', 1], ['Pia', 'wash', -1], ['Rapidez', 'speed', 1], ['Tarefas', 'tasks', 1]].forEach(([rot, k, dir]) => {
    if (!lv.some(l => l && l[k] !== undefined)) return;
    const vals = lv.filter(l => l && l[k]).map(l => l[k]).filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => dir * (a - b));
    if (vals.length < 2 || !atual || !atual[k]) return;
    out.push(rot + ' ' + manualBolas(vals.indexOf(atual[k]) + 1, vals.length));
  });
  return out;
}
/* o save antigo (sem `manual`) ou novo: o que a carreira já viu (sem "novo"). sv: o save já normalizado */
function manualSemente(sv){
  const s = new Set(MANUAL.filter(f => f.sempre).map(f => f.id)), dia = sv.dia, nv = pontoOf(sv.salao && sv.salao.ponto).nivel;
  for (let n = 1; n < dia && n <= DAYS.length; n++) DAYS[n - 1].types.forEach(t => s.add('c-' + t));
  PONTOS.forEach(p => {
    if (p.nivel < 2 || p.nivel > nv) return;
    if (p.nivel === nv && dia - sv.pontoDia < 1) return;   // chegou agora, sem ter jogado um dia nele
    s.add('p-' + p.id);
    Object.keys(p.tipos || {}).forEach(t => { if (p.tipos[t] > 0) s.add('c-' + t); });
    if (p.encomenda > 0 && dia - sv.pontoDia >= 2) s.add('c-encomenda');
    if (p.apito) s.add('i-apito');
    if (p.nivel >= FISCAL.nivel && dia - sv.pontoDia >= FISCAL.dia) s.add('i-fiscal');
  });
  if (sv.vipVisto) s.add('c-vip');
  if (sv.exigVisto) s.add('c-exigente');   // v10.1
  if (dia > 3){ s.add('c-veg'); s.add('b-louca'); s.add('b-suco'); }
  if (dia >= HIST_ENTREGA.dia && efoodAberto(sv)) s.add('b-marmita');
  if (dia > MANUT.dia) s.add('i-quebra');
  if (dia > 7) s.add('i-gripe');
  if (sv.avalCom && sv.avalCom.length) s.add('b-gurugol');
  if (sv.guia && sv.guia.ult){ s.add('c-braulio'); s.add('b-michelzao'); }   // v10.10: já houve a noite da estrela
  ['dani', 'joca', 'cami', 'anselmo', 'lia'].forEach(q => { if (sv.equipe && sv.equipe[q] > 0) s.add('e-' + q); });
  return MANUAL.filter(f => s.has(f.id)).map(f => f.id);
}
