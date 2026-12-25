// Histórico: montou a prancha de aprovação de 22/12. Ícone novo entra por somar.cjs.
const fs=require('fs');const RR='F:/F2 Experience Dropbox/Criação ELOI Design/eloi-workspace/clientes/sweet-coffee-week',M=RR+'/docs/manual-marca';
const {chromium,webkit}=require(RR+'/node_modules/playwright');const {css}=require('./base.cjs');
global.window={};eval(fs.readFileSync('dez.js','utf8'));
const NOVO={gelada:'bebida-gelada',carta:'envelope',mapa:'mapa-rota'};
const A=require('./a.cjs'),B=require('./b.cjs'),C=require('./c.cjs');
const I={...A,...B,...C};let dc=fs.readFileSync('dez.css','utf8').replace(/\r/g,'');
for(const [k,v] of Object.entries(window.DEZ)){const n=NOVO[k]||k;if(I[n])throw 'repetido '+n;I[n]={...v};dc=dc.replace(new RegExp(`\\.i-${k}(?![\\w-])`,'g'),'.i-'+n)}
const nomes=fs.readdirSync(M+'/icones/source').filter(f=>f.endsWith('.svg')).map(f=>f.slice(0,-4));
console.log('faltam',nomes.filter(n=>!I[n]),'sobram',Object.keys(I).filter(n=>!nomes.includes(n)),Object.keys(I).length);
const beb=['cafe','espresso','cafe-gelado','copo-viagem','coador','cha','bule','suco','bebida-gelada','coco'];
const sal=['coxinha','empada','pastel','pao-de-queijo','pao-frances','sanduiche','tapioca','tapioqueira','bandeja-salgados'];
const outros=['combo','colher','curadoria','manga-confeitar','sem-gluten','sem-lactose','folha'];
const doc=['cupcake',...Object.keys(A).filter(n=>![...beb,...sal,...outros].includes(n))];
const usa=new Set([...beb,...sal,...outros,...doc]);const resto=['loja','mapa-rota','trofeu','megafone','envelope','presente',...Object.keys(B)].filter(n=>!usa.has(n));
const F=[['Doces',doc],['Bebidas',beb],['Salgados',sal],['Cozinha e escolhas',outros],['Festival e lugares',resto],['Botões e avisos',Object.keys(C)]];
const tot=F.flatMap(f=>f[1]);if(tot.length!==129||new Set(tot).size!==129)throw 'conta '+tot.length;
const extra=`.ico .cant{stroke-width:2.4;stroke-linejoin:round}.ico .c.cant{stroke:var(--c)}.ico .e.cant{stroke:var(--e)}.ico .gordo .cant{stroke-width:5}.ico .tr{stroke-dasharray:1 1}.ico .oc{opacity:0}.ico .mini{stroke-width:2.4}.ico .grosso{stroke-width:5}\n`;
const novos=Object.entries({...A,...B,...C}).map(([n,x])=>css(n,x)).join('');
const gestos=dc+'\n'+extra+'@media (prefers-reduced-motion:no-preference){\n'+novos+'}\n';
const dados=Object.fromEntries(tot.map(n=>[n,{cor:I[n].cor,nome:I[n].nome,familia:F.find(f=>f[1].includes(n))[0],svg:I[n].svg.trim()}]));
let u=0;const svg=n=>`<svg class="ico i-${n}" viewBox="0 0 48 48" aria-hidden="true">${dados[n].svg.replace(/ID/g,'k'+(++u))}</svg>`;
const font=`@font-face{font-family:'Nexa Slab';font-weight:900;src:url(data:font/woff2;base64,${fs.readFileSync(RR+'/public/fonts/nexa-slab/NexaSlabBlack.woff2').toString('base64')}) format('woff2')}`;
const amostra=['casa','edicao','trofeu','calendario','pessoas','envelope','busca','cupcake'];
const html=`<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Conjunto de ícones</title>
<meta name="claude:search" content="Conjunto completo de ícones do Sweet & Coffee Week: 129 ícones em duas cores, cada um com animação própria ao passar o mouse ou tocar, por família, com proposta de estado de repouso.">
<style>${font}
:root{color-scheme:light;--creme:#FEF0DD;--bege:#F8E4C1;--choco:#3D1308;--ciano:#01AFCC;--laranja:#FF4810;--magenta:#F10767;--amarelo:#FDBB1A;--e:var(--choco)}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--creme);color:var(--choco);font:16px/1.4 system-ui,sans-serif;overflow-x:clip}
main{max-width:1320px;margin:auto;padding:clamp(28px,4vw,56px) clamp(16px,4vw,56px) 72px}
h1,h2,b{font-family:'Nexa Slab',system-ui,sans-serif;font-weight:900;letter-spacing:-.01em}
h1{margin:0;font-size:clamp(34px,4.4vw,56px);line-height:1.05}h2{margin:clamp(48px,5vw,76px) 0 20px;font-size:clamp(25px,2.6vw,34px);line-height:1.1}
p{margin:0 0 20px;max-width:62ch}
.g{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:12px}
.g button{display:grid;justify-items:center;gap:14px;padding:26px 6px 16px;border:0;border-radius:20px;background:var(--bege);color:inherit;font:14px/1.2 system-ui,sans-serif;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
.g .q{width:min(72px,62%);pointer-events:none}.g span{pointer-events:none;text-wrap:balance}
:focus-visible{outline:3px solid var(--magenta);outline-offset:3px}
.rep{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.rep>div{--f:var(--bege);display:flex;flex-wrap:wrap;justify-content:space-between;gap:20px 8px;padding:30px 28px;border-radius:24px;background:var(--f)}.rep .esc{--f:var(--choco);--e:var(--creme)}
.rep button{width:44px;height:44px;padding:4px;border:0;background:none;cursor:pointer;--c:color-mix(in srgb,var(--e) 42%,var(--f))}.rep .c,.rep .sc{transition:fill .28s ease,stroke .28s ease}.rep button.vai,.rep button:hover,.rep button:focus-visible{--c:var(--k)}
@media(max-width:1000px){.g{grid-template-columns:repeat(5,minmax(0,1fr))}.rep{grid-template-columns:1fr}}
@media(max-width:700px){.g{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.g button{border-radius:16px;padding:22px 4px 14px}.rep>div{padding:22px 16px;justify-content:space-around}.rep button{flex:0 0 22%;width:auto;height:52px;display:grid;justify-items:center}.rep svg{width:44px}}
${gestos}</style></head><body><main><h1>129 ícones, 129 gestos</h1>
${F.map(([t,l])=>`<h2>${t}</h2><div class="g">${l.map(n=>`<button data-n="${n}" style="--c:var(--${dados[n].cor})"><div class="q">${svg(n)}</div><span>${dados[n].nome}</span></button>`).join('')}</div>`).join('\n')}
<h2>Parado e no mouse</h2><p>No menu e nos botões, o ícone descansa em dois tons e ganha a cor quando a pessoa passa o mouse ou toca.</p>
<div class="rep">${['','esc'].map(k=>`<div class="${k}">${amostra.map(n=>`<button aria-label="${dados[n].nome}" style="--k:var(--${dados[n].cor})">${svg(n)}</button>`).join('')}</div>`).join('')}</div>
</main><script>{const it=[...document.querySelectorAll('button')],fim=new WeakMap(),mouse=matchMedia('(hover:hover)').matches;
const tocar=b=>{clearTimeout(fim.get(b));b.classList.remove('vai');void b.offsetWidth;b.classList.add('vai');fim.set(b,setTimeout(()=>b.classList.remove('vai'),1700))};
it.forEach(b=>{b.addEventListener('click',()=>tocar(b));if(mouse)b.addEventListener('mouseenter',()=>b.classList.contains('vai')||tocar(b))});
if(!mouse){const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&tocar(e.target)),{rootMargin:'-44% 0px -44% 0px'});it.forEach(b=>io.observe(b))}}</script></body></html>`;
const out=M+'/_revisao/icones-novos',fo=out+'/fonte/conjunto';fs.mkdirSync(fo,{recursive:true});
fs.writeFileSync(out+'/conjunto.html',html);fs.writeFileSync(fo+'/icones.json',JSON.stringify(dados,null,1));fs.writeFileSync(fo+'/gestos.css',gestos);
for(const f of ['a.cjs','b.cjs','c.cjs','base.cjs','dez.js','dez.css','prancha.cjs','ver.cjs'])fs.copyFileSync(f,fo+'/'+f);
(async()=>{for(const [nav,w,h,f] of [[chromium,1440,900,'pc'],[webkit,390,844,'cel']]){const b=await nav.launch();const p=await b.newPage({viewport:{width:w,height:h},hasTouch:w<700});p.on('pageerror',e=>console.log('ERRO',e.message));await p.goto('file:///'+encodeURI(out+'/conjunto.html'));await p.waitForTimeout(400);
console.log(f,await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,document.fonts.check("900 20px 'Nexa Slab'")]));
await p.screenshot({path:'../'+f+'-conj.png',fullPage:true});
// toda animação: existe, e termina exatamente no desenho parado
console.log('sem gesto ou fim diferente:',await p.evaluate(async()=>{const r=[];for(const b of document.querySelectorAll('.g button')){const E=[...b.querySelectorAll('svg *')];const foto=()=>E.map(e=>{const s=getComputedStyle(e);return (s.transform==='none'?'matrix(1, 0, 0, 1, 0, 0)':s.transform)+s.opacity+parseFloat(s.strokeDashoffset)});
b.classList.remove('vai');const a=foto();b.classList.add('vai');const an=b.getAnimations({subtree:true}).filter(x=>x.animationName);if(!an.length)r.push(b.dataset.n+': sem');an.forEach(x=>{x.pause();x.currentTime=x.effect.getComputedTiming().endTime});const z=foto();b.classList.remove('vai');const d=a.findIndex((v,i)=>v!==z[i]);if(d>=0)r.push(b.dataset.n+': '+a[d]+' > '+z[d])}return r}));
await b.close()}console.log(html.length/1024|0,'KB')})();
