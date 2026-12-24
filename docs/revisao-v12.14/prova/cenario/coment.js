// procura código engolido por // : tokeniza strings/regex/templates/blocos, pega o comentário de linha que tem algo antes (ou não) e procura padrões de código
const fs=require('fs'),path=require('path'),D='/home/user/Lanchonete-corre-corre/src/';
const out=[];let nCom=0;
for(const f of fs.readdirSync(D).filter(f=>/\.(js|html|css)$/.test(f))){
  const s=fs.readFileSync(D+f,'utf8');let i=0,line=1,st=null;const isJs=f.endsWith('.js');
  if(!isJs) continue;
  let lastSig='';
  while(i<s.length){
    const c=s[i],d=s[i+1];
    if(c==='\n'){line++;i++;continue;}
    if(c==='/'&&d==='*'){const e=s.indexOf('*/',i+2);const t=s.slice(i,e+2);
      const L0=line; line+=t.split('\n').length-1; i=e+2; 
      out.push({f,l:L0,k:'bloco',t}); continue;}
    if(c==='/'&&d==='/'){let e=s.indexOf('\n',i);if(e<0)e=s.length;const t=s.slice(i,e);nCom++;const ls=s.lastIndexOf('\n',i)+1;out.push({f,l:line,k:'linha',t,antes:s.slice(ls,i).trim()});i=e;continue;}
    if(c==="'"||c==='"'||c==='`'){let j=i+1;while(j<s.length&&s[j]!==c){if(s[j]==='\\')j++;else if(s[j]==='\n')line++;j++;}i=j+1;lastSig='x';continue;}
    if(c==='/'){ // regex?
      if(/[=(,:;!&|?{}\[\n]/.test(lastSig)||lastSig===''||/return$/.test(s.slice(Math.max(0,i-8),i).trim())){let j=i+1,cl=false;while(j<s.length&&(s[j]!=='/'||cl)){if(s[j]==='\\')j++;else if(s[j]==='[')cl=true;else if(s[j]===']')cl=false;if(s[j]==='\n')break;j++;}i=j+1;lastSig='x';continue;}
    }
    if(!/\s/.test(c))lastSig=c;i++;
  }
}
const cod=[/;\s*$/,/\b(const|let|var|return|if|for)\b\s*[\(\w].*[;{]/,/\bctx\.\w+/,/[A-Za-z_\.\]]+\s*(\|\||&&)?=\s*[^=].*;/,/\w+\([^)]*\)\s*;/,/=>\s*\{/,/\}\s*$/,/^\/\/\s*[\w\.]+\s*\(.*\)\s*;?\s*$/];
const r=out.filter(o=>o.k==='linha').map(o=>({...o,n:cod.map((x,i)=>x.test(o.t.slice(2))?i:-1).filter(x=>x>=0)})).filter(o=>o.n.length);
console.log('comentarios de linha:',nCom,'blocos:',out.filter(o=>o.k==='bloco').length,'suspeitos:',r.length);
r.forEach(o=>console.log(o.f+':'+o.l,'['+o.n+']',o.t.slice(0,260)));
console.log('--- blocos com cara de codigo');
out.filter(o=>o.k==='bloco').filter(o=>/;\s*\n|\bctx\.\w+\(|\b(const|let)\s+\w+\s*=/.test(o.t)).forEach(o=>console.log(o.f+':'+o.l,o.t.slice(0,300).replace(/\n/g,' | ')));
