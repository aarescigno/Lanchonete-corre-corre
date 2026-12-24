// servidor de teste: modo 'ok' | 'trava' (aceita e nunca responde) | '500' ; raiz trocavel
const http=require('http'),fs=require('fs'),path=require('path');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.png':'image/png','.webmanifest':'application/manifest+json'};
module.exports=function(raiz){
  const st={modo:'ok',raiz,log:[]};
  const s=http.createServer((q,r)=>{
    const u=new URL(q.url,'http://x'); st.log.push(q.url);
    if(st.modo==='trava') return;
    if(st.modo==='500'){ r.writeHead(503,{'content-type':'text/html'}); return r.end('<h1>503 fora do ar</h1>'); }
    if(st.modo==='portal'){ r.writeHead(200,{'content-type':'text/html'}); return r.end('<h1>Wi-Fi da praca: faca login</h1>'); }
    let p=path.join(st.raiz,decodeURIComponent(u.pathname)); if(p.endsWith('/')) p+='index.html';
    fs.readFile(p,(e,b)=>{ if(e){ r.writeHead(404,{'content-type':'text/html'}); return r.end('<h1>404</h1>'); }
      r.writeHead(200,{'content-type':T[path.extname(p)]||'application/octet-stream','cache-control':st.idade||'max-age=600'}); r.end(b); });
  });
  return new Promise(ok=>s.listen(0,'127.0.0.1',()=>{ st.porta=s.address().port; st.fecha=()=>{ s.closeAllConnections&&s.closeAllConnections(); s.close(); }; ok(st); }));
};
