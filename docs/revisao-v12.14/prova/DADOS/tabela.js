const {g,L,win}=require('./h.js')({}); const X=win.__x, E=X.ev;
const P=L.PONTOS;
for(const p of P){
  console.log('\n== '+p.id+' (nivel '+p.nivel+')');
  const ups=L.UPGRADES.filter(u=>(u.id!=='maquina'||(p.bebida&&p.bebida!=='coquetel'))&&(!u.nivel||p.nivel>=u.nivel)&&!L.upSai(u,p.nivel));
  console.log('UP '+ups.map(u=>{const d=L.upgradeDe(u,p);return d.name+' '+d.cost+(u.de?' ('+u.de.map(x=>'c/'+x+' '+L.upPreco(u,{[x]:true})).join(', ')+')':'')+(u.req?' req '+u.req:'')+(u.multi?' multi':'');}).join(' | '));
  console.log('CURSOS '+L.CURSOS.filter(c=>c.degraus[p.id]).map(c=>{const d=c.degraus[p.id];return c.id+': '+(d.nome||'-')+' '+d.preco+(d.av?' / '+d.av.nome+' '+d.av.preco:'')+' ['+L.pratosCurso(c.id,p.id,1)+(L.pratosCurso(c.id,p.id,2).length?' ; av '+L.pratosCurso(c.id,p.id,2):'')+']';}).join('\n       '));
  [['Dani',L.DANI_CURSOS],['Joca',L.JOCA_CURSOS],['Cami',L.CAMI_CURSOS],['Lia',L.LIA_CURSOS]].forEach(([n,l])=>console.log(n+' '+l.filter(c=>E('cursoDaniVis')(c,p)).map(c=>c.nome+' '+c.preco).join(' | ')));
  console.log('Anselmo '+L.ANSELMO_CURSOS.filter(c=>E('anselmoCursoVis')(c,p)).map(c=>c.nome+' '+c.preco).join(' | '));
  console.log('MOVEIS '+L.MOVEIS.filter(m=>m.nivel<=p.nivel).map(m=>m.name+' '+m.cost+' lux'+m.lux).join(' | '));
  console.log('DECOR '+L.DECOR.filter(d=>L.decorCombina(d,p)).map(d=>d.id+' '+L.decorPreco(d,p)+' lux'+d.lux).join(' | '));
  const dec=L.DECOR.filter(d=>L.decorCombina(d,p)); console.log('  soma lux '+dec.reduce((a,d)=>a+d.lux,0)+' (teto '+L.LUXO.max[1]+'), soma R$ '+dec.reduce((a,d)=>a+L.decorPreco(d,p),0));
}
