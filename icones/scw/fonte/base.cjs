// construção: 48x48 · c = cor (corpo) · e = escuro (peça forte) · sc/se = traço
const f=n=>+n.toFixed(2);
const P=(k,d,x='')=>`<path class="${k}" d="${d}"${x}/>`;
const R=(k,x,y,w,h,r=3,ex='')=>`<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"${ex}/>`;
const O=(k,x,y,r,ry)=>ry?`<ellipse class="${k}" cx="${x}" cy="${y}" rx="${r}" ry="${ry}"/>`:`<circle class="${k}" cx="${x}" cy="${y}" r="${r}"/>`;
const G=(k,...a)=>`<g class="${k}">${a.join('')}</g>`;
const T=(t,...a)=>`<g transform="${t}">${a.join('')}</g>`;
// caixa de lados levemente inflados
const B=(k,x,y,w,h,r=5,m=.8)=>{const X=x+w,Y=y+h,cx=x+w/2,cy=y+h/2,q=r*.4,a=Math.min(m,(w-2*r)*.035),b=Math.min(m,(h-2*r)*.035),sa=a+(r-q)*4*a/(w-2*r||1),sb=b+(r-q)*4*b/(h-2*r||1);const n=(...v)=>v.map(f).join(' ');return P(k,`M${n(x+r,y+a)}Q${n(cx,y-a,X-r,y+a)}C${n(X-q,y+sa,X-sb,y+q,X-b,y+r)}Q${n(X+b,cy,X-b,Y-r)}C${n(X-sb,Y-q,X-q,Y-sa,X-r,Y-a)}Q${n(cx,Y+a,x+r,Y-a)}C${n(x+q,Y-sa,x+sb,Y-q,x+b,Y-r)}Q${n(x-b,cy,x+b,y+r)}C${n(x+sb,y+q,x+q,y+sa,x+r,y+a)}Z`)};
// polígono com canto redondo
const V=(k,pts,r=3)=>{const n=pts.length;let d='';pts.forEach((p,i)=>{const a=pts[(i+n-1)%n],b=pts[(i+1)%n],R=p[2]??r;const u=(q)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]),t=Math.min(R,L/2);return [p[0]+(q[0]-p[0])/L*t,p[1]+(q[1]-p[1])/L*t]};const s=u(a),e=u(b);d+=`${i?'L':'M'}${f(s[0])} ${f(s[1])}Q${f(p[0])} ${f(p[1])} ${f(e[0])} ${f(e[1])}`});return P(k,d+'Z')};
const H=(k,x,y,w)=>{const s=(a,b)=>`${f(x+a*w)} ${f(y+b*w)}`;return P(k,`M${s(0,.46)}C${s(-.1,.46)} ${s(-.5,.16)} ${s(-.5,-.14)}C${s(-.5,-.34)} ${s(-.38,-.44)} ${s(-.24,-.44)}C${s(-.12,-.44)} ${s(-.04,-.37)} ${s(0,-.28)}C${s(.04,-.37)} ${s(.12,-.44)} ${s(.24,-.44)}C${s(.38,-.44)} ${s(.5,-.34)} ${s(.5,-.14)}C${s(.5,.16)} ${s(.1,.46)} ${s(0,.46)}Z`)};
const pol=(x,y,fn,n)=>'M'+Array.from({length:n},(_,i)=>{const t=2*Math.PI*i/n-Math.PI/2,r=fn(t,i);return f(x+r*Math.cos(t))+' '+f(y+r*Math.sin(t))}).join('L')+'Z';
const ST=(k,x,y,r,g=.5)=>P(k+' cant',pol(x,y,(t,i)=>i%2?r*g:r,10));
const SL=(k,x,y,r,n=10,a=1.4)=>P(k,pol(x,y,t=>r-a+a*Math.cos(n*(t+Math.PI/2)),n*12));
const BR=(k,x,y,r)=>P(k,`M${x} ${f(y-r)}C${f(x+r*.13)} ${f(y-r*.35)} ${f(x+r*.35)} ${f(y-r*.13)} ${f(x+r)} ${y}C${f(x+r*.35)} ${f(y+r*.13)} ${f(x+r*.13)} ${f(y+r*.35)} ${x} ${f(y+r)}C${f(x-r*.13)} ${f(y+r*.35)} ${f(x-r*.35)} ${f(y+r*.13)} ${f(x-r)} ${y}C${f(x-r*.35)} ${f(y-r*.13)} ${f(x-r*.13)} ${f(y-r*.35)} ${x} ${f(y-r)}Z`);
// onda do selo: da direita para a esquerda, barriga para baixo (up=1: da esquerda para a direita, para cima)
const W=(x0,x1,n,ry)=>{const w=(x1-x0)/n;return `a${f(Math.abs(w/2))} ${ry} 0 0 1 ${f(w)} 0`.repeat(n)};
const S=(k,d,x='')=>P(k,d,x), D=(k,d)=>P(k+' tr',d,' pathLength="1"');
const S4=(k,x,y)=>P(k,`M${x} ${y}h.01`);
// gesto: 'pct[,pct] r() x() y() xy() s() sx() sy() k() o() d()' separados por |
const tok=s=>{let t='',o='';for(const [,k,v] of s.matchAll(/([a-z]+)\(([^)]*)\)/g)){const a=v.split(',');if(k==='o')o+=`opacity:${v};`;else if(k==='d')o+=`stroke-dashoffset:${v};`;else t+={r:`rotate(${v}deg)`,x:`translateX(${v}px)`,y:`translateY(${v}px)`,xy:`translate(${a[0]}px,${a[1]}px)`,s:`scale(${v})`,sx:`scaleX(${v})`,sy:`scaleY(${v})`,k:`skewX(${v}deg)`}[k]+' '}return (t?`transform:${t.trim()};`:/0/.test('')?'':'transform:none;')+o};
function css(n,I){let c=`.i-${n}{--t:${I.t||900}ms}\n`;for(const [sel,[org,q]] of Object.entries(I.a||{})){const id=`${n}-${sel}`;const fr=q.split('|').map(s=>{const m=s.trim().match(/^([\d.,]+)\s*(.*)$/);return m[1].split(',').map(p=>p+'%').join(',')+`{${tok(m[2])}}`}).join('');
 c+=`.vai .i-${n} .${sel}{animation-name:${id};${org==='f'?'transform-box:fill-box;transform-origin:center':'transform-origin:'+org.split(' ').map(v=>v+'px').join(' ')}}@keyframes ${id}{${fr}${/(^|\||,)100/.test(q)?'':'100%{transform:none;opacity:1;stroke-dashoffset:0}'}}\n`}return c}
module.exports={P,R,O,G,T,B,V,H,ST,SL,BR,W,S,D,S4,css,f,pol};
