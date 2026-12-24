troca('43-telas.js','window.__game = game;','window.__game = game; window.__ev = s => eval(s);')
troca('16-jogo.js',"for (let n=0;n<3 && this.fx.some(f => f.k === 'text' && !f.box && f.life > 0.7 && Math.abs(f.x - x) < 60 && Math.abs(Math.max(f.y,170) - y) < 22);n++) y += 24;",
"y = Math.max(y, 191);   // sobe ~21 px e para em 170, onde a tela o segura\n    for (let n=0;n<7 && this.fx.some(f => f.k === 'text' && !f.box && f.life > 0.35 && Math.abs(f.x - x) < 90 && Math.abs(f.y - y) < 20);n++) y += 20;")
