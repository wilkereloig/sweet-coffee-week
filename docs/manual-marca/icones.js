// Desenha os ícones a partir de icones/source/*.svg (fonte da verdade).
// <i class="ic" data-ic="cafe" data-cor="#3D1308" data-cor2="#F10767"></i>
// Sem data-cor2: uma cor, detalhes recortados. Com data-cor2: detalhes e acessórios na 2ª cor.
(function(){
  const ns='http://www.w3.org/2000/svg';
  // elementos (por ordem no arquivo, contando a silhueta como 0) que vão para a 2ª cor
  const SEGUNDA={cafe:[3,4],bolo:[2,3,4],coxinha:[2,3,4],pin:[2],ticket:[2],trofeu:[4,5],casa:[2],
    medalha:[0,1],coracao:[2,3],colher:[2],laco:[2,3],
    mapa:[2,3],relogio:[2],calendario:[5],busca:[3],compartilhar:[1,4],'link-externo':[2],foto:[2],
    usuario:[2,3],sair:[2,3],engrenagem:[2],lapis:[2],lixeira:[3,4],mais:[2],upload:[2,3],download:[2,3],
    alerta:[2,3],sucesso:[2],info:[2,3],apoiador:[3,4],
    'bebida-gelada':[3],pote:[4],combo:[5,6],pata:[2,3,4,5,6,7,8,9],acessivel:[3],folha:[3],guia:[2],play:[2],avaliacao:[2,3],curadoria:[2],atendimento:[3,4],tema:[2,3],edicao:[0,1],moedas:[0,1],compra:[2,3],apoio:[3,4],operacao:[2,3],cupcake:[0,1],'pao-de-queijo':[2],pessoas:[0,1,2,3],descobrir:[2],alcance:[0,1],trajeto:[2,3],imprensa:[2,4,5,6],feito:[2],erro:[2,3],cadeado:[3],documento:[2,3,4],depoimento:[2,3],instagram:[2,3],historico:[2],pausa:[2,3],impacto:[3],coco:[0,1],novo:[2,3],festa:[2,3,4,5,6],duvidas:[2,3,4],marcas:[0,1],
    'sem-gluten':[11],envelope:[2,3],loja:[0,1],megafone:[2],'sem-lactose':[4],delivery:[3,4,5],carro:[5,6],wifi:[0,1],
    brigadeiro:[],donut:[2,3,4,5],'fatia-de-torta':[3,4],sorvete:[0,1],picole:[3],cookie:[2,3,4,5],pudim:[3],macaron:[0,1,2],
    empada:[5,6],pastel:[2,3,4,5,6],sanduiche:[2],tapioca:[2,3],
    'cafe-gelado':[2,3],cha:[3,4],suco:[3,4],espresso:[3],
    'combo-b':[0,1],'combo-c':[2],'combo-d':[0,1]};
  // peça separada que mantém a 2ª cor também no contorno (ex.: a coxinha da frente no combo)
  const CONTORNO2={combo:[6]};
  const cache={};
  const fonte=n=>(window.SCW_ICONES_SRC&&window.SCW_ICONES_SRC[n]!=null?Promise.resolve(window.SCW_ICONES_SRC[n]):null)||cache[n]||(cache[n]=fetch(`/docs/manual-marca/icones/source/${n}.svg`).then(r=>r.text()));
  let seq=0;
  async function desenhar(el){
    const n=el.dataset.ic, c1=el.dataset.cor||'currentColor', c2=el.dataset.cor2;
    const src=new DOMParser().parseFromString(await fonte(n),'image/svg+xml');
    const els=[...src.documentElement.children];
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
    svg.classList.add('i-'+n);
    const id='m'+(++seq), g=document.createElementNS(ns,'g');
    // máscara no espaço do ícone: com o padrão (caixa do elemento ±10%) a linha reta e o ponto somem e o traço é cortado na borda
    const area=m=>{m.setAttribute('maskUnits','userSpaceOnUse');m.setAttribute('x','-2');m.setAttribute('y','-2');m.setAttribute('width','28');m.setAttribute('height','28');return m};
    const mask=area(document.createElementNS(ns,'mask'));mask.id=id;
    mask.innerHTML='<rect x="-2" y="-2" width="28" height="28" fill="#fff"/>';
    const contorno=el.dataset.contorno!=null;
    els.forEach((e,i)=>{
      const k=document.importNode(e,true), papel=e.getAttribute('data-role');
      // contorno: só o traço (sem preenchimento, sem 2ª cor) — lê bem em tamanho pequeno
      if(contorno){
        if(papel==='silhouette'||papel==='area') return;
        k.removeAttribute('data-role');k.classList.add('e'+i);
        k.setAttribute('stroke-width','2');k.setAttribute('stroke-linecap','round');k.setAttribute('stroke-linejoin','round');
        k.style.fill='none';k.style.stroke=(c2&&(CONTORNO2[n]||[]).includes(i))?c2:c1;
        // traço de peça de trás some onde uma silhueta da frente o cobre (sem linha cruzando de um contorno ao outro)
        const frente=els.slice(i+1).filter(o=>o.getAttribute('data-role')==='silhouette');
        if(frente.length){const mk=area(document.createElementNS(ns,'mask'));mk.id=id+'c'+i;
          mk.innerHTML='<rect x="-2" y="-2" width="28" height="28" fill="#fff"/>';
          frente.forEach(o=>{const m=document.importNode(o,true);m.removeAttribute('data-role');m.setAttribute('fill','#000');m.setAttribute('stroke','none');mk.append(m)});
          let d=svg.querySelector('defs');if(!d){d=document.createElementNS(ns,'defs');svg.append(d)}
          d.append(mk);k.setAttribute('mask',`url(#${mk.id})`)}
        g.append(k);return;
      }
      k.removeAttribute('data-role');k.classList.add('e'+i);
      k.setAttribute('stroke-width','2');k.setAttribute('stroke-linecap','round');k.setAttribute('stroke-linejoin','round');
      const dois=c2&&(SEGUNDA[n]||[]).includes(i);
      // cor em style (não atributo): aceita var(--scw-…) do tokens.css
      if(papel==='silhouette'){const c=dois?c2:c1;k.style.fill=c;k.style.stroke=c}
      // área: região do contorno que o cheio pinta na 2ª cor (aba do envelope, folha de trás do jornal); não existe no contorno
      if(papel==='area'){const c=c2||c1;k.style.fill=c;k.style.stroke=c;if(c2)k.classList.add('c2');g.append(k);return}
      // 2ª cor por variável: quem usa o ícone pode trocar o detalhe (ex.: botão no mouse) com --ic2
      if(dois){k.classList.add('c2');
        // traço aberto (visto, seta, linha) nunca recebe preenchimento: o fecho imaginário vira triângulo
        if(papel!=='silhouette'&&k.tagName==='path'&&!/z\s*$/i.test((k.getAttribute('d')||'').trim()))k.style.fill='none'}
      else if(papel==='detail'&&!dois){k.setAttribute('fill','none');k.setAttribute('stroke','#000');mask.append(k);return}
      else {const sil=els.some(o=>o.getAttribute('data-role')==='silhouette'&&o.getAttribute('d')===e.getAttribute('d'));
        k.style.fill=sil?(dois?c2:c1):'none';k.style.stroke=dois?c2:c1}
      g.append(k);
    });
    if(mask.children.length>1){const d=document.createElementNS(ns,'defs');d.append(mask);svg.append(d);g.setAttribute('mask',`url(#${id})`)}
    svg.append(g);el.replaceChildren(svg);
    el.style.setProperty('--ic2-base',c2||c1);
    svg.querySelectorAll('.c2').forEach(k=>{k.style.stroke='var(--ic2, var(--ic2-base))';if(k.style.fill!=='none')k.style.fill='var(--ic2, var(--ic2-base))'});
  }
  const go=()=>{
    document.querySelectorAll('.ic[data-ic]').forEach(desenhar);
    // efeito de mouse também ao rolar: o ícone no meio da tela ganha a animação
    const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-vivo',e.isIntersecting)),{rootMargin:'-40% 0px -40% 0px'});
    document.querySelectorAll('.ic-anima').forEach(e=>io.observe(e));
  };
  window.scwDesenharIcone=desenhar;
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
