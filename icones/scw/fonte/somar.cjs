/* Soma (ou refaz) no conjunto os ícones de um arquivo desta pasta: grava o desenho em
   ../icones.json e o gesto em ../gestos.css. Depois: npm run icones:scw.
     node icones/scw/fonte/somar.cjs guia */
const fs=require('fs'),{join}=require('path');const {css}=require('./base.cjs');
const I=require('./'+process.argv[2]+'.cjs'),J=join(__dirname,'../icones.json'),C=join(__dirname,'../gestos.css');
const D=JSON.parse(fs.readFileSync(J,'utf8'));let g=fs.readFileSync(C,'utf8').replace(/\r/g,'').trimEnd();
if(!g.endsWith('\n}'))throw 'gestos.css: o bloco de movimento tem que ser o último';
g=g.slice(0,-2).split('\n');let novos=0;
for(const [n,x] of Object.entries(I)){
  if(!D[n])novos++;
  D[n]={cor:x.cor,nome:x.nome,familia:x.familia||D[n]?.familia,svg:x.svg.trim()};
  const dele=new RegExp(`^(\\.vai )?\\.i-${n}[ {]`);
  g=g.filter(l=>!dele.test(l)).concat(css(n,x).trimEnd().split('\n'));
}
fs.writeFileSync(J,JSON.stringify(D,null,1));fs.writeFileSync(C,g.join('\n')+'\n}\n');
console.log(`${novos} novos, ${Object.keys(I).length-novos} refeitos, ${Object.keys(D).length} no conjunto`);
