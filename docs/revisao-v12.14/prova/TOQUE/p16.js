// editor: dedo 1 arrasta a mesa, dedo 2 encosta e solta
const {jogo}=require('./base.js'); const H=jogo('garagem'); const {g,L,els}=H; const doc=H.doc;
console.log('tem buildShop?',typeof L.buildShop, Object.keys(L).filter(k=>/ed|shop/i.test(k)).slice(0,20).join(' '));
