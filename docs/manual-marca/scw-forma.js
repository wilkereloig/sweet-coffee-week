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
      this.path.style.fillRule='evenodd';
      this.svg.append(this.path);
    }
    this.style.position='relative';
    this.prepend(this.svg);
    [...this.children].filter(c=>c!==this.svg).forEach(c=>{c.style.position='relative'});
    this.t=0; this.fase=0; this.k=0; this.e=0;
    const ro=new ResizeObserver(()=>this.medir()); ro.observe(this);
    // Foto dentro da forma cobre só o pedaço da forma que aparece (Wilker, 12/12: vale em todo lugar).
    // recorte="seletor" escolhe o elemento que corta; sem ele, vale o 1º ancestral que corta (overflow ≠ visible).
    const rec=this.getAttribute('recorte');
    this.recorte=rec?this.closest(rec):foto&&(()=>{for(let p=this.parentElement;p&&p!==document.body;p=p.parentElement){if(getComputedStyle(p).overflow!=='visible')return p}})();
    if(this.recorte) ro.observe(this.recorte);
    this.medir();
    if(this.hasAttribute('parada')||matchMedia('(prefers-reduced-motion: reduce)').matches){ this.e=1; this.desenhar(); return; }
    // reage: o item que se clica em volta (link, botão, passo) ou o próprio elemento.
    // No mouse, e no celular quando o item chega ao meio da tela (.is-vivo/.vivo), as ondas aceleram e afundam.
    const alvo=this.closest('a, button, label, .ic-anima, .mv-q')||this;
    // forma com foto (herói) não reage ao mouse: ela gira com a rolagem
    this.ativo=alvo===this&&!this.hasAttribute('reage')?()=>false:()=>alvo.matches(':hover, :focus-visible, .is-vivo, .vivo, .on');
    let antes=0;
    const loop=ms=>{
      const dt=Math.min(0.05,antes?(ms-antes)/1000:0); antes=ms; this.t=ms/1000;
      // energia sobe e desce suave (nunca salta): ~400 ms para chegar
      this.k+=((this.ativo()?1:0)-this.k)*Math.min(1,dt*7);
      // pouso na entrada: 880 ms, freando no fim
      if(this.e<1) this.e=Math.min(1,this.e+dt/0.88);
      this.fase+=dt*(0.35+1.1*this.k);
      // respiração: a forma cresce e encolhe inteira, sempre redonda; no mouse respira mais rápido
      this.resp=(this.resp||0)+dt*(0.9+1.8*this.k);
      this.desenhar(); this.raf=requestAnimationFrame(loop);
    };
    // só anima o que está na tela
    this.io=new IntersectionObserver(([en])=>{
      cancelAnimationFrame(this.raf); antes=0;
      if(en.isIntersecting) this.raf=requestAnimationFrame(loop);
    });
    this.io.observe(this);
  }
  disconnectedCallback(){cancelAnimationFrame(this.raf); this.io&&this.io.disconnect()}
  medir(){
    this.enquadrar();
    const px=Math.min(this.clientWidth,this.clientHeight)||100;
    // medido no selo original: 40 ondas, senoide pura, amplitude = 7,1% da largura de cada onda.
    // aqui muda só quantas ondas cabem; a proporção de cada onda é a do selo.
    // mínimo 9: com menos ondas a forma pequena vira engrenagem
    // ondas="40": número fixo (o selo da logo tem sempre as 40 do vetor)
    this.n=+this.getAttribute('ondas')||Math.max(9,Math.min(40,Math.round(px/14)));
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
    // Sempre um círculo de ondas iguais (nada de deformar a forma, o "mole" foi reprovado: Wilker 12/12).
    // O laço é a respiração: b vai de 0 a 1; maior = ondas mais fundas, menor = ondas mais rasas.
    // FUNDO = quanto a onda afunda a mais no mouse. R reserva o pico para a forma nunca passar da caixa.
    const FUNDO=0.35, n=this.n, k=this.k||0, f=this.fase||0;
    const b=this.resp===undefined?1:(1-Math.cos(this.resp))/2;
    const tam=0.965+0.035*b, a=this.amp*(0.55+0.45*b)*(1+FUNDO*k)*tam, R=(49.5-this.amp*(1+FUNDO))*tam, pts=n*18;
    const e=this.e??1, esc=0.86+0.14*(1-Math.pow(1-e,3));
    // janela: pinta em volta e deixa a forma vazada, para um vídeo aparecer dentro (cor = a do fundo da seção)
    let d=this.hasAttribute('janela')?'M-2-2H102V102H-2Z':'';
    for(let i=0;i<=pts;i++){
      const th=i/pts*Math.PI*2, lobo=(1+Math.cos(n*(th-(this.giro||0))+f))/2;
      const r=(R+a*(lobo*2-1))*esc;
      d+=(i?'L':' M')+(50+r*Math.cos(th)).toFixed(2)+' '+(50+r*Math.sin(th)).toFixed(2);
    }
    this.path.setAttribute('d',d+'Z');
  }
}
customElements.define('scw-forma',ScwForma);

