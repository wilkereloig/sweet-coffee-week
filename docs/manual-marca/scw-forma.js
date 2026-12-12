// ponytail: um elemento só; pontas = f(tamanho), onda viva por fase. Sem biblioteca.
class ScwForma extends HTMLElement {
  static get observedAttributes(){return ['foto']}
  // troca de foto com fusão: a nova entra por cima já carregada e a antiga sai
  attributeChangedCallback(n,o,v){
    if(!this.svg||!v||o===v) return;
    const velha=[...this.svg.querySelectorAll('image')].pop(); if(!velha) return;
    const pre=new Image();
    pre.onload=()=>{
      const nova=velha.cloneNode(); nova.setAttribute('href',v); nova.style.opacity='0'; nova.style.transition='opacity .9s ease';
      velha.after(nova); nova.getBoundingClientRect(); nova.style.opacity='1';
      setTimeout(()=>velha.remove(),1000);
    };
    pre.src=v;
  }
  connectedCallback(){
    const ns='http://www.w3.org/2000/svg', id='f'+Math.random().toString(36).slice(2,8);
    this.svg=document.createElementNS(ns,'svg');
    this.svg.setAttribute('viewBox','0 0 100 100');
    this.svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:visible';
    this.path=document.createElementNS(ns,'path');
    const foto=this.getAttribute('foto');
    if(foto){
      this.svg.innerHTML=`<defs><clipPath id="${id}"></clipPath></defs><image href="${foto}" x="-6" y="-6" width="112" height="112" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`;
      this.svg.querySelector('clipPath').append(this.path);
    } else {
      // style, não atributo: aceita var(--scw-…) do tokens.css
      this.path.style.fill=this.getAttribute('cor')||'var(--scw-choco, #3D1308)';
      this.svg.append(this.path);
    }
    this.style.position='relative';
    this.prepend(this.svg);
    [...this.children].filter(c=>c!==this.svg).forEach(c=>{c.style.position='relative'});
    this.t=0;
    const ro=new ResizeObserver(()=>this.medir()); ro.observe(this);
    // recorte="seletor": a foto cobre só o pedaço da forma que aparece dentro desse elemento
    const rec=this.getAttribute('recorte'); this.recorte=rec&&this.closest(rec);
    if(this.recorte) ro.observe(this.recorte);
    this.medir();
    if(!this.hasAttribute('parada')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const loop=ms=>{this.t=ms/1000;this.desenhar();this.raf=requestAnimationFrame(loop)};
      this.raf=requestAnimationFrame(loop);
    }
  }
  disconnectedCallback(){cancelAnimationFrame(this.raf)}
  medir(){
    this.enquadrar();
    const px=Math.min(this.clientWidth,this.clientHeight)||100;
    // medido no selo original: 40 ondas, senoide pura, amplitude = 7,1% da largura de cada onda.
    // aqui muda só quantas ondas cabem; a proporção de cada onda é a do selo.
    this.n=Math.max(6,Math.min(40,Math.round(px/18)));
    this.amp=0.071*2*Math.PI*50/this.n;
    this.desenhar();
  }
  enquadrar(){
    const img=this.svg&&this.svg.querySelector('image'); if(!img) return;
    let x0=-6,y0=-6,x1=106,y1=106;
    if(this.recorte){
      const r=this.getBoundingClientRect(), c=this.recorte.getBoundingClientRect();
      if(r.width&&r.height){
        const u=100/r.width, v=100/r.height, m=3; // m: folga para a onda
        x0=Math.max(-6,(c.left-r.left)*u-m); x1=Math.min(106,(c.right-r.left)*u+m);
        y0=Math.max(-6,(c.top-r.top)*v-m);  y1=Math.min(106,(c.bottom-r.top)*v+m);
      }
    }
    this.svg.querySelectorAll('image').forEach(i=>{
      i.setAttribute('x',x0); i.setAttribute('y',y0); i.setAttribute('width',x1-x0); i.setAttribute('height',y1-y0);
    });
  }
  // giro (radianos): gira a onda sem girar a foto de dentro (herói que gira com a rolagem)
  desenhar(){
    // RESPIRA = pico de respira() abaixo; R desconta onda e respiro para a forma nunca passar da própria caixa (corte reto)
    const RESPIRA=1.02, n=this.n, a=this.amp, R=49.5/RESPIRA-a, pts=n*18, t=this.t;
    let d='';
    for(let i=0;i<=pts;i++){
      const th=i/pts*Math.PI*2;
      const ph=th-(this.giro||0), base=(1+Math.cos(n*ph+t*0.35))/2, lobo=base;
      const respira=1+0.012*Math.sin(2*ph+t*0.8)+0.008*Math.sin(3*ph-t*0.6);
      const r=(R+a*(lobo*2-1))*respira;
      d+=(i?'L':'M')+(50+r*Math.cos(th)).toFixed(2)+' '+(50+r*Math.sin(th)).toFixed(2);
    }
    this.path.setAttribute('d',d+'Z');
  }
}
customElements.define('scw-forma',ScwForma);

