// Desenha os ícones a partir de icones/source/*.svg (fonte da verdade).
// <i class="ic" data-ic="cafe" data-cor="#3D1308" data-cor2="#F10767"></i>
// Sem data-cor2: uma cor, detalhes recortados. Com data-cor2: detalhes e acessórios na 2ª cor.
(function(){
  const ns='http://www.w3.org/2000/svg';
  // elementos (por ordem no arquivo, contando a silhueta como 0) que vão para a 2ª cor
  const SEGUNDA={cafe:[4,5],bolo:[4,5],coxinha:[2],pin:[2],ticket:[2],trofeu:[2,3],casa:[2],
    medalha:[0,1],coracao:[2],colher:[0,1],laco:[2,3],
    mapa:[2,3],relogio:[2],calendario:[5],busca:[3],compartilhar:[2,3],'link-externo':[2],foto:[2],
    usuario:[2,3],sair:[2,3],engrenagem:[2],lapis:[2],lixeira:[3,4],mais:[2],upload:[2,3],download:[2,3],
    alerta:[2,3],sucesso:[2],info:[2,3],apoiador:[3,4],
    'bebida-gelada':[3],pote:[3],combo:[4,5,8],'manga-confeitar':[2,3],pata:[2,3,4,5,6,7,8,9],acessivel:[3],folha:[3],guia:[2],'guia-docura':[1,2],presente:[4,5,6],'arvore-natal':[3],panetone:[2,3],vitrine:[0,1],'pin-coracao':[2],'docinho-forminha':[2,3],coador:[0,1],'bolo-andares':[0],'bolo-de-rolo':[2],'pao-frances':[2,3],'taca-sorvete':[0,1],'barra-chocolate':[2,3,4],'bandeja-salgados':[2,3],tapioqueira:[2],balao:[2,3,4],'nascer-do-sol':[3,4,5],bule:[0,1],'caixa-bolo':[2,3],aliancas:[0,1],'copo-viagem':[0],binoculos:[0,1,2,3,4],'mapa-rota':[2],carimbo:[5],play:[2],avaliacao:[4],curadoria:[2,3],atendimento:[3,4],tema:[2,3],edicao:[0,1],moedas:[0,1],compra:[2,3],apoio:[3,4],operacao:[2,3],cupcake:[4,5],'pao-de-queijo':[2],pessoas:[0,1,2,3],descobrir:[2],alcance:[0,1],trajeto:[2,3],imprensa:[2,4,5,6],feito:[2],erro:[2,3],cadeado:[3],documento:[2,3,4],depoimento:[2,3],instagram:[2,3],historico:[2],pausa:[2,3],impacto:[3],coco:[3],novo:[2,3],festa:[3,4,5],duvidas:[2,3,4],marcas:[0,1],
    'sem-gluten':[9],envelope:[2,3],loja:[0,1],megafone:[2],'sem-lactose':[4],delivery:[3,4],carro:[2],wifi:[0,1],
    brigadeiro:[2,3],donut:[2,3,4,5],'fatia-de-torta':[3,4],sorvete:[0,1],picole:[3],cookie:[2,3,4],pudim:[3],macaron:[4],
    empada:[2],pastel:[2],sanduiche:[2],tapioca:[2,3],
    'cafe-gelado':[2,3],cha:[4,5],suco:[0,1],espresso:[4]};
  // peça separada que mantém a 2ª cor também no contorno (ex.: a coxinha da frente no combo)
  const CONTORNO2={};

  // gesto de cada ícone no mouse (uma vez, sem loop): o movimento é o do objeto. [gesto, peças que se mexem (índices); sem peças = o ícone inteiro]
  const GESTO={abrir:['desce'],acessivel:['inclina'],alcance:['amplia'],alerta:['tremor'],ampliar:['amplia'],apoiador:['acena'],apoio:['aperta'],atendimento:['acena'],avaliacao:['brilha'],
    'bebida-gelada':['serve'],bolo:['chama',[4,5]],brigadeiro:['salto'],busca:['olha'],cadeado:['tremor'],'cafe-gelado':['pula',[2,3,5]],cafe:['vapor',[4,5]],calendario:['folheia'],carregando:['gira'],carro:['avanca'],casa:['salto'],
    cha:['folha',[4,5]],coco:['rola'],colher:['mexe'],combo:['trio',[[0,1,2,3,4,5],[6,7,8],[9,10]]],'manga-confeitar':['aperta'],compartilhar:['diagonal'],compra:['salto'],cookie:['acende',[2,3,4]],coracao:['bate'],coxinha:['gelatina'],cupcake:['cereja',[4,5]],curadoria:['brilha'],
    delivery:['avanca'],depoimento:['fala'],descobrir:['olha'],documento:['folheia'],donut:['rola'],download:['desce',[2,3]],duvidas:['inclina'],edicao:['folheia'],empada:['aperta'],engrenagem:['gira60'],envelope:['aba',[2,3]],erro:['tremor'],
    espresso:['vapor',[4]],estrela:['brilha'],'fatia-de-torta':['pula',[3,4]],fechar:['gira90'],feito:['carimba'],festa:['estoura'],folha:['balanca'],foto:['clique'],guia:['brilha'],'guia-docura':['bussola',[[1,2,3,4,5]]],presente:['pula'],'arvore-natal':['balanca'],panetone:['salto'],vitrine:['balanca',[[0,1]]],'pin-coracao':['pula'],'docinho-forminha':['pula'],coador:['balanca'],'bolo-andares':['salto'],'bolo-de-rolo':['gira'],'pao-frances':['balanca'],'taca-sorvete':['pula'],'barra-chocolate':['inclina'],'bandeja-salgados':['pula'],tapioqueira:['balanca'],balao:['balanca'],'nascer-do-sol':['sobe'],bule:['inclina'],'caixa-bolo':['pula'],aliancas:['brilha'],'copo-viagem':['pula'],binoculos:['olha'],'mapa-rota':['avanca'],carimbo:['carimba'],historico:['volta'],impacto:['amplia'],imprensa:['folheia'],
    info:['pulso'],instagram:['clique'],laco:['balanca'],lapis:['escreve'],'link-externo':['diagonal'],lixeira:['tampa',[2]],loja:['toldo',[0,1]],macaron:['aperta'],mais:['gira90'],mapa:['desdobra'],marcas:['brilha'],medalha:['pendulo',[2,3]],
    megafone:['fala'],menu:['desdobra'],moedas:['moeda'],novo:['brilha'],operacao:['balanca'],'pao-de-queijo':['salto'],pastel:['aperta'],pata:['passos'],pausa:['pulso'],pessoas:['acena'],picole:['inclina'],pin:['cai'],play:['avanca'],
    pote:['inclina'],pudim:['gelatina'],recolher:['sobe'],relogio:['ponteiro',[2]],sair:['avanca'],sanduiche:['aperta'],'sem-gluten':['tremor'],'sem-lactose':['tremor'],'seta-cima':['sobe'],'seta-direita':['avanca'],'seta-esquerda':['recua'],
    seta:['avanca'],sorvete:['gelatina',[0,1]],sucesso:['carimba'],suco:['pula',[0,1]],tapioca:['aperta'],tema:['inclina'],ticket:['balanca'],trajeto:['avanca'],trofeu:['ergue'],upload:['sobe',[2,3]],usuario:['acena'],voltar:['recua'],wifi:['pulso']};
  // [duração ms, origem, quadros, opções] · opções: livre (quadros sem o repouso automático), attrs (atributos nas peças), escalona (ms entre peças), curva
  const MOV={
    salto:[520,'50% 90%','35%{transform:translateY(-14%) scale(.96,1.04)}65%{transform:translateY(0) scale(1.05,.95)}'],
    pula:[480,'50% 100%','40%{transform:translateY(-22%)}70%{transform:translateY(0) scale(1.08,.92)}'],
    balanca:[640,'50% 4%','30%{transform:rotate(-12deg)}60%{transform:rotate(7deg)}85%{transform:rotate(-2deg)}'],
    inclina:[560,'50% 90%','40%{transform:rotate(-10deg)}75%{transform:rotate(3deg)}'],
    serve:[620,'80% 90%','45%{transform:rotate(16deg)}80%{transform:rotate(-3deg)}'],
    // batida dupla do coração (tum-tum), pequena
    bate:[700,'50% 55%','16%{transform:scale(1.1)}34%{transform:scale(1)}52%{transform:scale(1.06)}74%{transform:scale(1)}',{curva:'cubic-bezier(.4,0,.2,1)'}],
    // a medalha balança presa na fita: só o disco, girando pelo alto
    pendulo:[760,'50% 0%','24%{transform:rotate(-9deg)}54%{transform:rotate(5deg)}80%{transform:rotate(-2deg)}',{curva:'cubic-bezier(.4,0,.2,1)'}],
    // o toldo da loja desce e volta, como pano ao vento
    toldo:[620,'50% 0%','35%{transform:scaleY(1.14)}68%{transform:scaleY(.97)}'],
    // as três formas do combo assentam uma após a outra (doce, salgado, bebida)
    trio:[480,'50% 100%','40%{transform:translateY(-2px)}75%{transform:translateY(.3px)}',{escalona:70}],
    avanca:[420,'50% 50%','50%{transform:translateX(16%)}'],
    recua:[420,'50% 50%','50%{transform:translateX(-16%)}'],
    sobe:[420,'50% 50%','50%{transform:translateY(-16%)}'],
    desce:[420,'50% 50%','50%{transform:translateY(16%)}'],
    diagonal:[420,'50% 50%','50%{transform:translate(12%,-12%)}'],
    tremor:[420,'50% 50%','20%{transform:translateX(-8%)}40%{transform:translateX(7%)}60%{transform:translateX(-5%)}80%{transform:translateX(3%)}'],
    gelatina:[620,'50% 100%','30%{transform:scale(1.12,.88)}50%{transform:scale(.92,1.08)}70%{transform:scale(1.04,.96)}'],
    aperta:[460,'50% 100%','45%{transform:scale(1.1,.86)}'],
    rola:[640,'50% 50%','50%{transform:translateX(12%) rotate(40deg)}'],
    gira90:[360,'50% 50%','100%{transform:rotate(90deg)}'],
    gira60:[600,'50% 50%','100%{transform:rotate(60deg)}'],
    gira:[700,'50% 50%','100%{transform:rotate(360deg)}'],
    brilha:[560,'50% 50%','45%{transform:scale(1.18) rotate(14deg)}'],
    estoura:[520,'50% 90%','40%{transform:scale(1.2) rotate(-8deg)}70%{transform:scale(.96) rotate(3deg)}'],
    cai:[560,'50% 100%','0%{transform:translateY(-40%);opacity:0}55%{transform:translateY(0);opacity:1}75%{transform:translateY(-8%)}'],
    desdobra:[460,'50% 50%','40%{transform:scaleX(.7)}'],
    folheia:[560,'0% 50%','45%{transform:perspective(60px) rotateY(-28deg)}'],
    volta:[600,'50% 50%','50%{transform:rotate(-50deg)}'],
    pulso:[460,'50% 50%','45%{transform:scale(1.12)}'],
    amplia:[480,'50% 50%','45%{transform:scale(1.2)}'],
    olha:[700,'50% 50%','25%{transform:translate(-10%,-6%)}55%{transform:translate(10%,-4%)}80%{transform:translate(0,4%)}'],
    escreve:[620,'0% 100%','20%{transform:translate(4%,-4%) rotate(-6deg)}40%{transform:translate(10%,0)}60%{transform:translate(14%,-4%) rotate(-6deg)}80%{transform:translate(18%,0)}'],
    acena:[640,'50% 100%','25%{transform:rotate(-8deg)}50%{transform:rotate(7deg)}75%{transform:rotate(-4deg)}'],
    passos:[640,'50% 50%','25%{transform:translate(6%,-6%) rotate(-6deg)}50%{transform:translate(12%,0)}75%{transform:translate(18%,-6%) rotate(6deg)}'],
    mexe:[620,'50% 95%','30%{transform:rotate(-16deg)}65%{transform:rotate(12deg)}'],
    fala:[480,'20% 80%','25%{transform:scale(1.1)}50%{transform:scale(1)}75%{transform:scale(1.08)}'],
    carimba:[420,'50% 50%','0%{transform:scale(.6);opacity:.4}60%{transform:scale(1.12);opacity:1}'],
    clique:[360,'50% 50%','40%{transform:scale(.86)}'],
    moeda:[620,'50% 50%','50%{transform:perspective(60px) rotateY(180deg) translateY(-10%)}'],
    ergue:[560,'50% 100%','45%{transform:translateY(-12%) rotate(-6deg) scale(1.06)}'],
    // a cereja cai no topo da cobertura e assenta, com um repique curto
    cereja:[620,'50% 100%','0%{transform:translateY(-5px);opacity:0}50%{transform:none;opacity:1}68%{transform:translateY(-.8px)}84%,100%{transform:none;opacity:1}',{livre:1,curva:'cubic-bezier(.3,0,.2,1)'}],
    // vapor sobe: cada fio se desenha de baixo para cima e assenta; o segundo vem 90 ms depois
    vapor:[760,'50% 100%','0%{opacity:0;stroke-dashoffset:1;transform:translateY(1.5px)}20%{opacity:1}100%{opacity:1;stroke-dashoffset:0;transform:none}',{livre:1,attrs:{pathLength:1,'stroke-dasharray':'1 1'},escalona:90,curva:'cubic-bezier(.4,0,.2,1)'}],
    chama:[600,'50% 100%','25%{transform:scale(1.6,2)}50%{transform:scale(.8,1.2)}75%{transform:scale(1.3,1.6)}'],
    folha:[640,'0% 100%','30%{transform:rotate(-20deg)}65%{transform:rotate(12deg)}'],
    acende:[520,'50% 50%','0%{transform:scale(.3);opacity:0}70%{transform:scale(1.3);opacity:1}'],
    aba:[560,'50% 0%','45%{transform:scaleY(-.5)}'],
    tampa:[560,'90% 100%','45%{transform:translateY(-14%) rotate(-14deg)}'],
    ponteiro:[700,'12px 12px','100%{transform:rotate(360deg)}'],
    // agulha da bússola (Guia da Doçura): procura o norte balançando e assenta, como bússola de verdade
    bussola:[1200,'12px 12px','16%{transform:rotate(-42deg)}34%{transform:rotate(30deg)}52%{transform:rotate(-16deg)}68%{transform:rotate(8deg)}84%{transform:rotate(-3deg)}',{curva:'cubic-bezier(.3,.1,.3,1)'}]};
  const CURVA='cubic-bezier(.2,.8,.2,1)';
  (function(){if(document.getElementById('scw-gestos'))return;
    const at=':is(.ic-anima,.bt):is(:hover,:focus-visible,.is-toca)', vivo='.ic-anima.is-vivo';
    let css='';
    for(const [g,[ms,orig,q,op={}]] of Object.entries(MOV)){
      css+=`@keyframes scw-${g}{${op.livre?'':'0%,100%{transform:none}'}${q}}`;
      const anim=`animation:scw-${g} ${ms}ms ${op.curva||CURVA} both;transform-origin:${orig}`;
      const alvo=s=>`${s} svg[data-gesto="${g}"]:not([data-pecas]),${s} svg[data-gesto="${g}"][data-pecas] .gp`;
      const esc=s=>op.escalona?`${s} svg[data-gesto="${g}"][data-pecas] .gp{animation-delay:calc(var(--gi,0) * ${op.escalona}ms)}`:'';
      css+=`@media (prefers-reduced-motion:no-preference){${alvo(at)}{${anim}}${esc(at)}@media (hover:none){${alvo(vivo)}{${anim}}${esc(vivo)}}}`;
    }
    css+='svg[data-pecas] .gp{transform-box:fill-box}svg:is([data-gesto="ponteiro"],[data-gesto="bussola"]) .gp{transform-box:view-box}';
    const st=document.createElement('style');st.id='scw-gestos';st.textContent=css;document.head.append(st)})();
  const cache={};
  const fonte=n=>(window.SCW_ICONES_SRC&&window.SCW_ICONES_SRC[n]!=null?Promise.resolve(window.SCW_ICONES_SRC[n]):null)||cache[n]||(cache[n]=fetch(`/docs/manual-marca/icones/source/${n}.svg`).then(r=>r.text()));
  let seq=0;
  async function desenhar(el){
    const n=el.dataset.ic, c1=el.dataset.cor||'currentColor', c2=el.dataset.cor2;
    const src=new DOMParser().parseFromString(await fonte(n),'image/svg+xml');
    const els=[...src.documentElement.children];
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.style.overflow='visible';// o gesto pode sair da caixa (a cereja cai de cima) sem cortar
    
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
    const ges=GESTO[n];
    if(ges){svg.dataset.gesto=ges[0];if(ges[1]){svg.dataset.pecas='';ges[1].forEach((grp,gi)=>[].concat(grp).forEach(i=>g.querySelectorAll('.e'+i).forEach(k=>{k.classList.add('gp');k.style.setProperty('--gi',gi)})))}
      const at=(MOV[ges[0]]||[])[3]?.attrs;if(at)g.querySelectorAll('.gp').forEach(k=>{for(const[a,v]of Object.entries(at))k.setAttribute(a,v)})}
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
