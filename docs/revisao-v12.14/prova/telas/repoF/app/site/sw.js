/* Service worker do Lanchonete Corre-Corre (gerado por app/build.py). */
const CACHE = 'lcc-6da1a77dde';
const PRECACHE = ["./", "index.html", "manifest.webmanifest", "icones/icone-192.png", "icones/maskable-192.png", "icones/icone-512.png", "icones/maskable-512.png", "icones/apple-touch-icon.png"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE.map(u => new Request(u, { cache:'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('lcc-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.endsWith('/versao.json')) return;   // v11.16.1: a versão publicada nunca vem do cache (o botão Verificar atualização do jogo)
  const fonte = url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !fonte) return;
  // página: rede primeiro (pega a versão nova), cache se estiver sem internet
  if (req.mode === 'navigate') {
    // rede primeiro, mas só guarda (e só mostra) resposta boa; sem resposta em 4 s, abre a guardada e a rede termina por trás
    const antiga = url.pathname.includes('/versoes/');
    const guardada = () => caches.match(req).then(r => r || (antiga ? null : caches.match('index.html')));
    const rede = fetch(req).then(r => {
      if (r.ok){ const copia = r.clone(); return caches.open(CACHE).then(c => c.put(req, copia)).then(() => r, () => r); }
      return guardada().then(g => g || r);
    });
    e.waitUntil(rede.catch(() => {}));
    const espera = new Promise(ok => setTimeout(ok, 4000)).then(guardada).then(g => g || rede);
    e.respondWith(Promise.race([rede.catch(() => guardada().then(g => g || Response.error())), espera]));
    return;
  }
  // demais arquivos e fontes: cache primeiro, guardando o que vier da rede
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const copia = r.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
    return r;
  })));
});
