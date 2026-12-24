const P={garagem:{},industrial:{assento:'banco',equipe:{tvs:1}},avenida:{assento:'sofa',equipe:{couvert:1}},terraco:{assento:'poltrona',equipe:{musica:1}}};
const out={};
for(const p in P){ for(const [k,x] of Object.entries({normal:{},chuva:{clima:'chuva'},feriado:{clima:'feriado'},junina:{evento:'junina'},jogo:{evento:'jogo'}})) out[p+'_'+k]=Object.assign({ponto:p},P[p],x); }
out.terraco_noite={ponto:'terraco',assento:'poltrona',equipe:{musica:2},noite:true};
out.terraco_piano={ponto:'terraco',assento:'poltrona',equipe:{musica:2}};
module.exports=out;
