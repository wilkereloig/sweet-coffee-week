// Mascote SCW (aprovado pelo Wilker, 11/12): forma fluida + rosto. Fonte única dos rostos.
// <scw-mascote rosto="guloso"> · atributo "segue": as pupilas seguem o mouse. Requer scw-forma.js antes.
// Olho (regra do Wilker): dois ovais colados, pupila grande sempre encostada na borda, os dois olham juntos.
const ROSTOS={
"satisfeito": {
"nome": "Satisfeito",
"cor": "#FDBB1A",
"estilo": "",
"clara": false,
"svg": "<path class=\"l\" d=\"M33 46q6 6 12 0M55 46q6 6 12 0M38 59q12 11 24 0\"/>"
},
"com-fome": {
"nome": "Com fome",
"cor": "#FF4810",
"estilo": "",
"clara": false,
"svg": "<g class=\"olhos\" data-ang=\"-90\" style=\"animation-delay:-1s\"></g> <ellipse class=\"c\" cx=\"50\" cy=\"66\" rx=\"6\" ry=\"5.5\"/>"
},
"curioso": {
"nome": "Curioso",
"cor": "#4D257E",
"estilo": "",
"clara": true,
"svg": "<g class=\"olhos\" data-ang=\"0\" style=\"animation-delay:-2.2s\"></g>"
},
"apaixonado": {
"nome": "Apaixonado",
"cor": "#F10767",
"estilo": "",
"clara": false,
"svg": "<ellipse class=\"r\" cx=\"27\" cy=\"57\" rx=\"6\" ry=\"4\"/><ellipse class=\"r\" cx=\"73\" cy=\"57\" rx=\"6\" ry=\"4\"/> <path class=\"l\" d=\"M33 47q6 6 12 0M55 47q6 6 12 0M44 59q6 6 12 0\"/>"
},
"antes-do-cafe": {
"nome": "Antes do café",
"cor": "#01AFCC",
"estilo": "",
"clara": false,
"svg": "<path class=\"b\" d=\"M32 46a9 10 0 0 0 18 0ZM50 46a9 10 0 0 0 18 0Z\"/> <circle fill=\"#3D1308\" cx=\"41\" cy=\"50.4\" r=\"5.6\"/><circle fill=\"#3D1308\" cx=\"59\" cy=\"50.4\" r=\"5.6\"/> <path class=\"l\" d=\"M31 46h38M45 64h10\"/>"
},
"depois-do-cafe": {
"nome": "Depois do café",
"cor": "#3D1308",
"estilo": "",
"clara": true,
"svg": "<g class=\"olhos\" data-ang=\"-45\" style=\"animation-delay:-3.4s\"></g> <path class=\"c\" d=\"M39 60h22q0 11-11 11t-11-11Z\"/>"
},
"surpreso": {
"nome": "Surpreso",
"cor": "#01AFCC",
"estilo": "",
"clara": false,
"svg": "<g class=\"olhos\" data-ang=\"180\" style=\"animation-delay:-.4s\"></g> <path class=\"l\" d=\"M33 31q7-5 14 0M53 31q7-5 14 0\"/><ellipse class=\"l\" cx=\"50\" cy=\"66\" rx=\"4.5\" ry=\"5.5\"/>"
},
"guloso": {
"nome": "Guloso",
"cor": "#FF4810",
"estilo": "",
"clara": false,
"svg": "<ellipse fill=\"#F10767\" cx=\"55\" cy=\"67\" rx=\"5\" ry=\"6\"/> <path class=\"l\" d=\"M33 48q6-7 12 0M55 48q6-7 12 0M38 59q12 10 24 0\"/>"
},
"doce-demais": {
"nome": "Doce demais",
"cor": "#4D257E",
"estilo": "",
"clara": true,
"svg": "<g class=\"olhos\" data-ang=\"0\" data-um=\"1\" style=\"animation-delay:-1.6s\"></g> <ellipse class=\"b\" cx=\"59\" cy=\"46\" rx=\"9\" ry=\"10\"/> <path fill=\"none\" stroke=\"#3D1308\" stroke-width=\"2.6\" stroke-linecap=\"round\" d=\"M59 46a1.6 1.6 0 1 1 3.2 0a4 4 0 1 1-8 0a5.6 5.6 0 1 1 11.2 0\"/> <path class=\"l\" d=\"M38 65q4-4 8 0t8 0t8 0\"/>"
},
"desconfiado": {
"nome": "Desconfiado",
"cor": "#6A2C15",
"estilo": "",
"clara": true,
"svg": "<g class=\"olhos\" data-ang=\"10\" style=\"animation:none\"></g> <path fill=\"#6A2C15\" d=\"M30 28h20v16l-20-3ZM50 28h20v13l-20 3Z\"/> <path class=\"l\" d=\"M31 41l19 3M50 44l19-3M45 64h10\"/>"
},
"timido": {
"nome": "Tímido",
"cor": "#F10767",
"estilo": "",
"clara": false,
"svg": "<ellipse class=\"r\" cx=\"27\" cy=\"59\" rx=\"6\" ry=\"4\"/><ellipse class=\"r\" cx=\"73\" cy=\"59\" rx=\"6\" ry=\"4\"/> <g class=\"olhos\" data-ang=\"115\" style=\"animation-delay:-4s\"></g> <path class=\"l\" d=\"M46 64q4 3 8 0\"/>"
},
"orgulhoso": {
"nome": "Orgulhoso",
"cor": "#FDBB1A",
"estilo": "",
"clara": false,
"svg": "<path class=\"l\" d=\"M33 45q6-7 12 0M55 45q6-7 12 0M36 57q14 14 28 0\"/>"
},
"atento": {
"nome": "Atento",
"cor": "#FDBB1A",
"estilo": "",
"clara": false,
"svg": "<g class=\"olhos\" data-ang=\"0\"></g><path class=\"l\" d=\"M42 62q8 7 16 0\"/>"
}
};
const OL=[41,59],CY=46,RX=9,RY=10,PR=5.6;
const olhar=(g,ang)=>g.querySelectorAll('.pupila').forEach((c,i)=>{const a=ang*Math.PI/180;
  c.setAttribute('cx',OL[i]+Math.cos(a)*(RX-PR));c.setAttribute('cy',CY+Math.sin(a)*(RY-PR))});
document.head.insertAdjacentHTML('beforeend',`<style>
scw-mascote{display:block;aspect-ratio:1}scw-mascote scw-forma{display:grid;width:100%;height:100%}
.rosto{width:100%;height:100%}
.rosto .l{fill:none;stroke:var(--li,#3D1308);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.rosto .c{fill:var(--li,#3D1308)}.rosto .b{fill:#FEF0DD}.rosto .r{fill:#FEF0DD;opacity:.45}.clara{--li:#FEF0DD}
.rosto .olhos{transform-box:view-box;transform-origin:50px 46px}
@media (prefers-reduced-motion:no-preference){.rosto .olhos{animation:scw-pisca 5s infinite}
@keyframes scw-pisca{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}}</style>`);
customElements.define('scw-mascote',class extends HTMLElement{
  connectedCallback(){
    const r=ROSTOS[this.getAttribute('rosto')]||ROSTOS.atento;
    this.innerHTML=`<scw-forma cor="${r.cor}"${r.estilo?` estilo="${r.estilo}"`:''}${r.clara?' class="clara"':''}><svg class="rosto" viewBox="0 0 100 100" aria-hidden="true">${r.svg}</svg></scw-forma>`;
    this.querySelectorAll('g.olhos').forEach(g=>{
      (g.dataset.um?[OL[0]]:OL).forEach(x=>g.insertAdjacentHTML('beforeend',`<ellipse class="b" cx="${x}" cy="${CY}" rx="${RX}" ry="${RY}"/><circle class="pupila" fill="#3D1308" r="${PR}"/>`));
      olhar(g,+g.dataset.ang);
    });
    const g=this.querySelector('g.olhos');
    if(this.hasAttribute('segue')&&g&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
      addEventListener('pointermove',e=>{const b=this.getBoundingClientRect();
        olhar(g,Math.atan2(e.clientY-(b.top+b.height*.46),e.clientX-(b.left+b.width/2))*180/Math.PI)});
  }
});
