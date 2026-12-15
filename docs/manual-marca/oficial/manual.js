// Manual de identidade visual: só o comportamento das amostras. Valores vêm do tokens.css.
(() => {
  const raiz = getComputedStyle(document.documentElement);
  const tok = n => raiz.getPropertyValue(n).trim();

  // HEX e RGB de cada cor lidos do token, nunca escritos no HTML
  document.querySelectorAll('[data-hex]').forEach(c => {
    const h = tok(c.dataset.hex).toUpperCase();
    c.textContent = `${h} · RGB ${[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(' ')}`;
  });

  // forma fluida: o controle muda o tamanho e a legenda mostra quantas ondas cabem
  const ondas = () => requestAnimationFrame(() => requestAnimationFrame(() =>
    document.querySelectorAll('[data-ondas]').forEach(o => { const f = o.closest('figure, .palco').querySelector('scw-forma'); if (f && f.n) o.textContent = `${f.n} ondas`; })));
  const tam = document.querySelector('#tam-forma');
  if (tam) {
    const out = document.querySelector('#tam-px'), palco = document.querySelector('.palco');
    const aplica = () => { palco.style.setProperty('--t', tam.value + 'px'); out.textContent = tam.value + ' px'; ondas(); };
    tam.addEventListener('input', aplica); aplica();
  }
  customElements.whenDefined('scw-forma').then(ondas);

  // contraste de cada par (WCAG)
  const lum = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const razao = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
  document.querySelectorAll('.parcor').forEach(p => {
    const bg = tok(p.dataset.bg);
    p.querySelectorAll('[data-fg]').forEach(s => {
      const r = razao(tok(s.dataset.fg), bg);
      s.insertAdjacentHTML('beforeend', `<small>${r.toFixed(1).replace('.', ',')} ${r >= 4.5 ? '· serve para texto' : r >= 3 ? '· só em texto grande (24 px ou mais)' : '· não usar'}</small>`);
      if (r < 3) s.classList.add('reprova');
    });
  });

  // lettering sai do vetor original; a tinta vira currentColor
  fetch('/docs/manual-marca/logos/scw-lettering.svg').then(r => r.text()).then(t => {
    const svg = t.replace(/<\?xml[^>]*>/, '').replace(/fill="#3D1308"/gi, 'fill="currentColor"');
    document.querySelectorAll('.lettering').forEach(el => {
      el.innerHTML = svg; el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Sweet & Coffee');
      const s = el.querySelector('svg'); s.removeAttribute('width'); s.removeAttribute('height');
    });
  });

  // uso errado "invertido": o mesmo vetor com as duas tintas trocadas
  fetch('/docs/manual-marca/logos/scw-selo.svg').then(r => r.text()).then(t => {
    const inv = t.replace(/<\?xml[^>]*>/, '').replace(/#3D1308/gi, '§').replace(/#FEF0DD/gi, '#3D1308').replace(/§/g, '#FEF0DD');
    document.querySelectorAll('.selo-inv').forEach(el => { el.innerHTML = inv; const s = el.querySelector('svg'); s.removeAttribute('width'); s.removeAttribute('height'); });
  });

  // ícones: o gesto acontece no mouse e, no celular, ao chegar ao meio da tela (icones.js liga o is-vivo)
  document.querySelectorAll('.icones figure, .conjunto figure').forEach(f => f.classList.add('ic-anima'));

  // par contorno + cheio: o contorno em repouso, o cheio no mouse
  const C = n => `var(--scw-${n})`;
  const par = (ic, c1, c2) => `<span class="par"><i class="ic cont" data-ic="${ic}" data-contorno data-cor="${c1}"></i><i class="ic cheio" data-ic="${ic}" data-cor="${c1}" data-cor2="${c2}"></i></span>`;
  // no botão o ícone segue a cor da letra (vira creme quando o fundo vira chocolate); 2ª cor por variável
  document.querySelectorAll('[data-ic-bt]').forEach(b => { b.innerHTML = `${par(b.dataset.icBt, 'currentColor', 'var(--bt-ic2)')}<span class="tx">${b.innerHTML}</span>`; });
  const chips = document.getElementById('chips');
  if (chips) {
    chips.innerHTML = [['laco','edição','amarelo','choco','magenta'],['medalha','prêmio','roxo','creme','amarelo'],['ticket','voucher','laranja','creme','choco'],['coracao','Sweet Lovers','magenta','creme','amarelo'],['loja','participar','ciano','choco','creme'],['cafe','café','choco','creme','amarelo']]
      .map(([ic, n, f, c1, c2]) => `<figure class="ic-anima"><scw-forma class="chip t72" cor="${C(f)}">${par(ic, C(c1), C(c2))}</scw-forma>${n}</figure>`).join('');
    document.getElementById('tamanhos').innerHTML = [56, 72, 96, 160].map(t => `<figure class="ic-anima"><scw-forma class="chip t${t}" cor="${C('amarelo')}">${par('cupcake', C('choco'), C('magenta'))}</scw-forma>${t} px</figure>`).join('');
    document.getElementById('cores').innerHTML = [
      ['creme','choco','magenta','creme · chocolate + magenta (padrão)'], ['creme','choco','laranja','creme · chocolate + laranja'],
      ['choco','creme','amarelo','chocolate · creme + amarelo'], ['choco','amarelo','magenta','chocolate · amarelo + magenta'],
      ['amarelo','choco','magenta','amarelo · chocolate + magenta'], ['magenta','creme','amarelo','magenta · creme + amarelo'],
      ['roxo','creme','amarelo','roxo (Sweet Awards) · creme + amarelo'], ['laranja','creme','choco','laranja (Edições) · creme + chocolate'],
      ['ciano','choco','creme','ciano (Quero participar) · chocolate + creme'], ['bege','choco','magenta','bege · chocolate + magenta']
    ].map(([f, c1, c2, n]) => `<div class="cor ic-anima" style="background:${C(f)};color:${C(c1)}"><div class="linha">${['cafe','cupcake','combo','medalha'].map(ic => par(ic, C(c1), C(c2))).join('')}</div><small>${n}</small></div>`).join('');
  }

  // link: linha reta que vira onda e corre no mouse; ao sair, volta a ser reta
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.bt-linha').forEach(b => {
    const svg = b.querySelector('.onda'), path = svg.querySelector('path');
    let fase = 0, alvo = 0, amp = 0, raf = 0;
    const desenha = () => {
      const w = b.clientWidth, p = [];
      svg.setAttribute('viewBox', `0 0 ${w} 10`);
      for (let x = 1.5; x <= w - 1.5; x++) p.push(`${x.toFixed(1)} ${(5 + 2.2 * amp * Math.sin((x / 12) * Math.PI * 2 + fase)).toFixed(2)}`);
      path.setAttribute('d', 'M' + p.join(' L'));
    };
    const anda = () => {
      amp += (alvo - amp) * 0.14; if (Math.abs(alvo - amp) < .01) amp = alvo;
      fase -= 0.12; desenha();
      raf = (alvo || amp > 0) ? requestAnimationFrame(anda) : 0;
    };
    const liga = v => { alvo = v; if (!raf && !reduz) raf = requestAnimationFrame(anda); };
    b.addEventListener('mouseenter', () => liga(1)); b.addEventListener('mouseleave', () => liga(0));
    b.addEventListener('focus', () => liga(1)); b.addEventListener('blur', () => liga(0));
    new ResizeObserver(desenha).observe(b);
  });

  // foto: a forma do herói gira com a rolagem (a foto fica parada)
  const giro = document.getElementById('f-giro'), heroi = document.getElementById('f-heroi');
  if (giro && !reduz) { const g = () => { giro.giro = -heroi.getBoundingClientRect().top / innerHeight * 0.6; }; addEventListener('scroll', g, { passive: true }); g(); }

  // mosaico: cascata, foco no centro, ícone contorno→cheio, número que conta, foto viva; a grade fica parada
  const mos = document.getElementById('mos');
  if (mos) {
    const I = '/images/', T = [
      ['ft g2 a2', 'lovers-publico/08', 'lovers-publico/06', 'center 55%'], ['ct', 'amarelo', '', '<span class="n" data-n="17">17</span>edições desde 2016', 'edicao', 'choco', 'magenta'],
      ['ft a2', 'combos/jolie-cafe-patisserie/main'], ['ct', 'choco', 'creme', 'A cidade sai para <em>provar</em>', 'loja', 'creme', 'amarelo'],
      ['ct', 'ciano', '', 'Doce, salgado e bebida: um combo em cada casa', 'combo', 'choco', 'creme'], ['ft g2', 'lovers-publico/07', '', 'center 60%'],
      ['ft', 'combos/caffe-basilicos/photo-04', 'combos/caffe-basilicos/photo-06'], ['ft', 'combos/bolomania/photo-08', 'combos/bolomania/photo-02'],
      ['ct', 'magenta', 'creme', 'Os Sweet Lovers avaliam cada combo', 'avaliacao', 'creme', 'amarelo'], ['ft g2', 'lovers-publico/04', '', 'center 45%']];
    const img = (f, pos) => `<img src="${I}${f}-960.webp" alt="" loading="lazy" style="object-position:${pos || 'center'}">`;
    mos.innerHTML = T.map(t => t[0].startsWith('ft')
      ? `<div class="${t[0]}">${img(t[1], t[3])}${t[2] ? img(t[2], t[3]) : ''}</div>`
      : `<div class="ct" style="background:${C(t[1])};${t[2] ? 'color:' + C(t[2]) : ''}">${par(t[4], C(t[5]), C(t[6]))}${t[3]}</div>`).join('');
    const kids = [...mos.children];
    if (!reduz) {
      mos.classList.add('cascata');
      const conta = el => { const n = +el.dataset.n, t0 = performance.now(); const f = t => { const p = Math.min(1, (t - t0) / 900); el.textContent = Math.max(1, Math.round(n * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { kids.forEach((k, i) => setTimeout(() => { k.classList.add('in'); const n = k.querySelector('.n'); if (n) conta(n); }, i * 70)); io.disconnect(); } }, { threshold: .2 });
      io.observe(mos);
      const rola = () => {
        let b = null, d = 1e9;
        kids.forEach(k => {
          const r = k.getBoundingClientRect(), x = Math.hypot(r.top + r.height / 2 - innerHeight / 2, (r.left + r.width / 2 - innerWidth / 2) * .5);
          if (x < d) { d = x; b = k; }
        });
        kids.forEach(k => k.classList.toggle('vivo', k === b && d < innerHeight * .35));
      };
      addEventListener('scroll', rola, { passive: true }); addEventListener('resize', rola);
      const vivas = kids.filter(k => k.querySelectorAll('img').length > 1); let tk = 0;
      setInterval(() => vivas[tk++ % vivas.length].classList.toggle('troca'), 2600);
    }
  }
  document.querySelectorAll('.palco-bt a[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));

  // ---------- manual único (seções 01, 13–16) ----------
  // ícone avulso: par contorno → cheio; a 2ª cor é amarelo no escuro e magenta no claro
  document.querySelectorAll('[data-ic-fixo]').forEach(el => {
    const esc = el.closest('.escuro, .bk-pd, .bk-rd');
    el.innerHTML = par(el.dataset.icFixo, 'currentColor', el.dataset.c2 ? C(el.dataset.c2) : esc ? C('amarelo') : C('magenta'));
    const pai = el.closest('a, label, .mv-q, .bk-pdc, .bk-ps > div, .es-atr > div, .bk-ch') || el.parentElement;
    pai.classList.add('ic-anima');
  });
  document.querySelectorAll('.bk-tela a[href="#"], .carta-ex a[href="#"], .mv-pag a[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));

  // número que conta até o valor, uma vez (vírgula decimal preservada)
  const contaAte = el => {
    const alvo = parseFloat(el.dataset.n.replace(',', '.')), dec = (el.dataset.n.split(/[.,]/)[1] || '').length, t0 = performance.now();
    const f = t => { const p = Math.min(1, (t - t0) / 900), v = alvo * (1 - (1 - p) ** 3); el.textContent = v.toFixed(dec).replace('.', ','); if (p < 1) requestAnimationFrame(f); else el.textContent = el.dataset.n; };
    requestAnimationFrame(f);
  };

  // ritmo: tocar numa linha leva a bolinha de um lado ao outro com a duração e a curva dela
  document.querySelectorAll('.mv-r').forEach(r => r.addEventListener('click', () => r.classList.toggle('vai')));

  // repertório: no mouse ou ao tocar; no celular, também ao chegar ao meio da tela
  const qs = [...document.querySelectorAll('.mv-q')];
  const liga = (q, v) => { if (v === q.classList.contains('on')) return; q.classList.toggle('on', v); const n = q.querySelector('.nm'); if (v && n && !reduz) contaAte(n); };
  qs.forEach(q => {
    q.addEventListener('mouseenter', () => liga(q, true)); q.addEventListener('mouseleave', () => liga(q, false));
    q.addEventListener('click', () => liga(q, !q.classList.contains('on')));
  });
  if (matchMedia('(hover: none)').matches && qs.length) {
    const io2 = new IntersectionObserver(es => es.forEach(e => liga(e.target, e.isIntersecting)), { rootMargin: '-40% 0px -40% 0px' });
    qs.forEach(q => io2.observe(q));
  }

  // faixa de números: conta quando aparece
  document.querySelectorAll('[data-conta]').forEach(fx => {
    if (reduz) return;
    const io3 = new IntersectionObserver(es => { if (es[0].isIntersecting) { fx.querySelectorAll('[data-n]').forEach(contaAte); io3.disconnect(); } }, { threshold: .5 });
    io3.observe(fx);
  });

  // transição de página: o conteúdo sai em 180 ms, o traço desliza e troca de cor, a página nova entra
  const mp = document.getElementById('mv-pag');
  if (mp) {
    const itens = [...mp.querySelectorAll('.mv-menu span')], tr = mp.querySelector('.mv-traco'), corpo = mp.querySelector('.mv-corpo');
    const cores = [C('pag-festival'), C('pag-edicoes'), C('pag-awards')]; let at = 1;
    const poe = () => { const s = itens[at]; tr.style.left = s.offsetLeft + 'px'; tr.style.width = s.offsetWidth + 'px'; tr.style.background = cores[at]; corpo.style.setProperty('--p', cores[at]); };
    poe(); addEventListener('resize', poe);
    mp.querySelector('.bt').addEventListener('click', e => {
      e.preventDefault(); corpo.classList.add('sai');
      setTimeout(() => { itens[at].classList.remove('on'); at = (at + 1) % itens.length; itens[at].classList.add('on'); poe(); corpo.classList.remove('sai'); }, reduz ? 0 : 360);
    });
  }

  // páginas: blocagem de cada página (códigos do §15)
  const mapa = document.getElementById('pg-mapa');
  if (mapa) {
    const P = [
      ['Festival (Home)', '/', 'pag-home', 'creme', [['B2', 'abertura: festa da cidade', 'h'], ['B9', 'obrigado, Sweet Lovers, e o pódio da última edição', 'cor'], ['B5', 'como funciona', 'alto'], ['B17', 'tema a tema: as 17 edições'], ['B6', 'o que 17 edições deixaram na cidade', 'esc'], ['B11', 'quem viveu conta'], ['B18', 'três portas: casa, empresa, Sweet Lover', 'cor'], ['B14', 'as casas da edição e quem faz o festival']]],
      ['O festival em Natal', '/impacto', 'pag-festival', 'creme', [['B3', 'abertura e índice da página', 'h'], ['B6', 'nas casas: combos, movimento, retorno, um por linha', 'esc'], ['B5', 'na cidade: QR, mapas, visitantes', 'alto'], ['B7', 'na cultura: três temas que marcaram'], ['B6', 'quem prova: a nota em faixa de números', 'cor'], ['B4', 'nas redes: os números dentro do texto'], ['B8', 'na imprensa: matérias, veículo e ano'], ['—', 'de onde vêm os números'], ['B15', 'quero participar', 'cor']]],
      ['Edições', '/edicoes', 'pag-edicoes', 'choco', [['B3', 'abertura com a linha do tempo', 'h'], ['B7', '17 capítulos, um por edição', 'alto'], ['B15', 'o próximo capítulo começa com uma casa', 'cor']]],
      ['Edição', '/edicoes/2026-1', 'pag-edicoes', 'choco', [['B3', 'ficha: período, marcas, categorias', 'h'], ['B4', 'a história da edição'], ['B5', 'os combos da edição', 'alto'], ['B14', 'as casas e os créditos da edição, sem posição'], ['B9', 'Sweet Awards da edição', 'cor'], ['—', 'edição anterior e próxima'], ['B15', 'dar a minha opinião']]],
      ['Curiosidades', '/curiosidades', 'pag-curiosidades', 'choco', [['B3', 'abertura com busca', 'h'], ['B8', 'as marcas que mais voltaram'], ['B8', 'as mais premiadas'], ['B4', 'alguém esteve em todas?'], ['B5', 'dez anos em fatos', 'alto'], ['—', 'todas as marcas, de A a Z'], ['B15', 'conhecer as edições', 'cor']]],
      ['Marca', '/marcas/nome', 'pag-curiosidades', 'choco', [['B3', 'logo e "esteve em N edições"', 'h'], ['—', 'as edições em que esteve'], ['B5', 'os combos', 'alto'], ['B9', 'no Sweet Awards'], ['—', 'onde acompanhar'], ['B15', 'esta é a sua casa? Painel SCW', 'cor']]],
      ['Sweet Awards', '/sweet-awards', 'pag-awards', 'creme', [['B2', 'o prêmio que o público entrega', 'h'], ['B9', 'todos os pódios: abas de categoria e seletor de edição', 'cor'], ['B6', 'a última edição, avaliada por quem provou'], ['B10', 'quem prova dá a nota: os 7 critérios'], ['B4', 'Super Sweet Lover'], ['B8', 'quem mais subiu ao pódio'], ['B15', 'ver as premiadas', 'esc']]],
      ['Quero participar', '/quero-participar', 'pag-participar', 'choco', [['B2', 'faça parte do festival', 'h'], ['B18', 'duas portas: tenho uma casa · quero patrocinar ou apoiar'], ['B6', 'casas: uma edição põe a cidade para olhar', 'cor'], ['B5', 'casas: gente que sai de casa para provar', 'alto'], ['B11', 'casas: depoimentos em vídeo'], ['B10', 'casas: do interesse ao combo no balcão'], ['B14', 'marcas: quem esteve com o festival na última edição'], ['B4', 'marcas: formatos que já aconteceram'], ['B12', 'antes de registrar'], ['B13', 'formulário: sou uma casa · sou uma marca', 'cor']]],
      ['Contato', '/contato', 'pag-contato', 'creme', [['B3', 'abertura com busca', 'h'], ['B18', 'quem é você? quatro portas'], ['B12', 'vou provar'], ['B12', 'tenho uma casa'], ['B12', 'sou uma marca ou da imprensa'], ['B12', 'tive um problema'], ['B13', 'escreva para a organização', 'cor']]],
      ['Página não encontrada', '/404', 'pag-home', 'creme', [['B3', 'esta página saiu do cardápio, com o mascote desconfiado', 'h'], ['—', 'botão: ir para o festival']]]
    ];
    mapa.innerHTML = P.map(([n, rota, cor, txt, bs]) => `<div class="pg" style="--p:${C(cor)};--c:${C(txt)}"><div class="pg-cab"><b>${n}</b><small>${rota}</small></div><ol>${bs.map(([c, l, k]) => `<li class="${k || ''}"><code>${c}</code>${l}</li>`).join('')}</ol></div>`).join('');
  }
})();


/* Quebra de linha (§05): palavra curta desce com a seguinte; nome do festival, número + unidade e data não se separam. */
(() => {
  const NB = '\u00a0';
  const curtas = /(^|[\s(])(e|o|a|os|as|de|da|do|das|dos|em|no|na|nos|nas|um|uma|ao|à|com|por|que|se|é)\s+/gi;
  const regras = [
    [/Sweet & Coffee Week/g, 'Sweet' + NB + '&' + NB + 'Coffee' + NB + 'Week'],
    [/(\d[\d.,]*)\s+(?=[a-zà-ú%])/gi, '$1' + NB],
    [/(R\$|\+)\s+(?=\d)/g, '$1' + NB],
    [/(\d)\s+(a|de)\s+(\d)/g, '$1' + NB + '$2' + NB + '$3'],
  ];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('code, pre, script, style, svg, textarea') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  for (let n; (n = w.nextNode());) {
    let t = n.nodeValue; if (!t.trim()) continue;
    if (parseFloat(getComputedStyle(n.parentElement).fontSize) > 32) continue; // título grande: só o balance, senão a palavra amarrada estoura a coluna
    const o = t;
    t = t.replace(curtas, (m, a, p) => a + p + NB).replace(curtas, (m, a, p) => a + p + NB);
    for (const [re, to] of regras) t = t.replace(re, to);
    if (t !== o) n.nodeValue = t;
  }
})();

// abertura de página: o botão surge na foto. Computador: mouse entra no bloco; sai, fica 2 s e some.
// Celular (sem mouse): surge quando o bloco chega ao meio da tela; sai do meio, fica 2 s e some.
(() => {
  const FICA = 2000;
  document.querySelectorAll('.bk-ab').forEach(b => {
    let t;
    const mostra = () => { clearTimeout(t); b.classList.add('mostra'); };
    const some = () => { clearTimeout(t); t = setTimeout(() => b.classList.remove('mostra'), FICA); };
    if (matchMedia('(hover: hover)').matches) {
      b.addEventListener('pointerenter', mostra);
      b.addEventListener('pointerleave', some);
    } else {
      new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? mostra() : some()), { rootMargin: '-35% 0px -35% 0px' }).observe(b);
    }
  });
})();

// Blocos que vieram da Home (14/12): pódio com abas (B9), depoimento com logos (B11), casas em faixa (B14), lista com palco (B17).
// Dados reais da edição Cartoon e do acervo, os mesmos do site. Tudo o que passa sozinho tem pausa, para no mouse, no foco e fora da tela.
(() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ic = el => window.scwDesenharIcone && window.scwDesenharIcone(el);
  const A = '/images/awards-2026-2/', LG = A + 'logos/';
  const visivel = (el, fn) => new IntersectionObserver(es => fn(es[0].isIntersecting), { threshold: .3 }).observe(el);
  // botão de pausa: liga/desliga, troca o ícone e o nome lido
  const pausa = (bt, aoMudar) => {
    let parado = false;
    const poe = () => { bt.innerHTML = `<i class="ic" data-ic="${parado ? 'play' : 'pausa'}" data-contorno></i>`; ic(bt.firstChild); bt.setAttribute('aria-label', `${parado ? 'Passar' : 'Pausar'} ${bt.dataset.pausa}`); bt.setAttribute('aria-pressed', parado); };
    bt.addEventListener('click', () => { parado = !parado; poe(); aoMudar(parado); });
    poe();
    return { parar: () => { if (!parado) { parado = true; poe(); aoMudar(true); } } };
  };

  // B9 · pódio
  const POD = [ // aba, ícone, nome, [lugar, casa, foto, logo]
    ['Combo', 'combo', 'Melhor Combo', [[1, 'Marlon Vinicius', 'marlon-vinicius-combo', 'marlon-vinicius'], [2, 'Mr. Cupcake Confeitaria', 'mr-cupcake-combo', 'mr-cupcake'], [3, 'Just Food&Coffee', 'just-food-coffee-combo', 'just-food-coffee']]],
    ['Doce', 'cupcake', 'Melhor Doce', [[1, 'Mr. Cupcake Confeitaria', 'mr-cupcake-doce', 'mr-cupcake'], [2, 'Delicato Bolos', 'delicato-bolos-doce', 'delicato-bolos'], [2, 'Marlon Vinicius', 'marlon-vinicius-doce', 'marlon-vinicius'], [3, 'Casa Alice Doceria', 'casa-alice-doceria-doce', 'casa-alice-doceria']]],
    ['Salgado', 'sanduiche', 'Melhor Salgado', [[1, 'Bolomania', 'bolomania-salgado', 'bolomania'], [2, 'Mr. Cupcake Confeitaria', 'mr-cupcake-salgado', 'mr-cupcake'], [2, 'Sabor de Pão', 'sabor-de-pao-salgado', 'sabor-de-pao'], [3, 'O Maestro Café', 'o-maestro-cafe-salgado', 'o-maestro-cafe']]],
    ['Bebida', 'bebida-gelada', 'Melhor Bebida', [[1, 'Marlon Vinicius', 'marlon-vinicius-bebida', 'marlon-vinicius'], [2, 'O Maestro Café', 'o-maestro-cafe-bebida', 'o-maestro-cafe'], [3, 'Caroli Douces', 'caroli-douces-bebida', 'caroli-douces'], [3, 'Sweet Duo Confeitaria', 'sweet-duo-confeitaria-bebida', 'sweet-duo-confeitaria']]],
    ['Criatividade', 'estrela', 'Melhor Criatividade', [[1, 'Marlon Vinicius', 'marlon-vinicius-combo', 'marlon-vinicius'], [2, 'Just Food&Coffee', 'just-food-coffee-combo', 'just-food-coffee'], [3, 'Delicato Bolos', 'delicato-bolos-combo', 'delicato-bolos'], [3, 'Sweet Duo Confeitaria', 'sweet-duo-confeitaria-combo', 'sweet-duo-confeitaria']]],
    ['Apresentação', 'foto', 'Melhor Apresentação', [[1, 'Just Food&Coffee', 'just-food-coffee-combo', 'just-food-coffee'], [1, 'Marlon Vinicius', 'marlon-vinicius-combo', 'marlon-vinicius'], [2, 'Delicato Bolos', 'delicato-bolos-combo', 'delicato-bolos'], [3, "Mariana's Confeitaria", 'marianas-confeitaria-combo', 'marianas-confeitaria']]],
    ['Encantamento', 'loja', 'Encantamento em Loja', [[1, 'Marlon Vinicius', 'marlon-vinicius-combo', 'marlon-vinicius'], [2, 'Just Food&Coffee', 'just-food-coffee-combo', 'just-food-coffee'], [3, 'O Maestro Café', 'o-maestro-cafe-combo', 'o-maestro-cafe']]],
    ['Atendimento', 'atendimento', 'Melhor Atendimento', [[1, 'Sabor de Pão', 'sabor-de-pao-combo', 'sabor-de-pao'], [2, 'Jolie Café Pâtisserie', 'jolie-cafe-patisserie-combo', 'jolie-cafe-patisserie'], [3, 'Delicato Bolos', 'delicato-bolos-combo', 'delicato-bolos']]],
  ];
  document.querySelectorAll('[data-pod]').forEach(g => {
    const abas = g.querySelector('.pod-abas'), nome = g.querySelector('h4'), palco = g.querySelector('.pod-palco');
    let i = -1, auto = !quieto;
    const bs = POD.map(([curto, icone], k) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab');
      b.innerHTML = `<i class="ic" data-ic="${icone}" data-contorno></i><span>${curto}</span>`;
      b.onclick = () => { ps.parar(); vai(k); }; abas.append(b); return b;
    });
    const vai = (k, primeira) => {
      if (k === i) return; i = k; const [, , n, itens] = POD[k];
      bs.forEach((b, j) => {
        const on = j === k, d = b.firstChild; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
        if (on) { delete d.dataset.contorno; d.dataset.cor2 = '#F10767'; } else { d.dataset.contorno = ''; delete d.dataset.cor2; }
        ic(d); b.querySelector('u')?.remove(); if (on && auto) b.append(document.createElement('u'));
      });
      nome.textContent = n;
      palco.className = `pod-palco n${itens.length}`;
      palco.style.setProperty('--col', itens.map(x => x[0] === 1 ? '1.45fr' : '1fr').join(' '));
      palco.innerHTML = itens.map(([pos, casa, foto, logo], j) => `<li class="${pos === 1 ? 'p1' : ''}" style="--i:${j}"><div class="pod-foto"><img src="${A}${foto}-960.webp" alt="" loading="lazy"><img class="pod-logo" src="${LG}${logo}.webp" alt="" loading="lazy"></div><p><span class="bk-pos">${pos}</span>${casa}</p></li>`).join('');
      if (!primeira && window.innerWidth <= 760) bs[k].scrollIntoView({ inline: 'center', block: 'nearest', behavior: quieto ? 'auto' : 'smooth' });
    };
    const ps = pausa(g.querySelector('.pausa'), parado => { auto = !parado; g.classList.toggle('parado', parado); const b = bs[i]; b.querySelector('u')?.remove(); if (auto) b.append(document.createElement('u')); });
    abas.addEventListener('animationend', e => { if (e.target.tagName === 'U' && auto) vai((i + 1) % POD.length); });
    abas.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); ps.parar(); const k = (i + d + POD.length) % POD.length; vai(k); bs[k].focus(); });
    visivel(g, v => g.classList.toggle('fora', !v));
    g.classList.add('fora');
    vai(0, true);
  });

  // B11 · depoimento
  const FALAS = [ // fala real e transcrita, pessoa, casa, logo, fundo, tinta
    ['O Sweet & Coffee Week hoje é como um carnaval das docerias de Natal. É uma oportunidade de negócio, de fazer novos amigos e conquistar novos clientes.', 'Fernando Gurgel', 'Paneer Pâtisserie', 'paneer-patisserie', 'ciano', 'choco'],
    ['O festival abriu uma janela incrível para a gente. Ficamos mais conhecidos na cidade, ganhamos fôlego e o movimento permaneceu depois da participação.', 'César e Tiago', 'Mr. Cupcake Confeitaria', 'mr-cupcake', 'amarelo', 'choco'],
    ['Para a Jolie, foi um divisor de águas. Foi quando a nossa coxinha realmente passou a ser conhecida em Natal, e isso mudou até a nossa história de faturamento.', 'Carol Barreto', 'Jolie Café Pâtisserie', 'jolie-cafe-patisserie', 'roxo', 'creme'],
    ['É uma coisa avassaladora. Uma demanda que a gente não imaginava, essa avalanche de Sweet Lovers. O festival é uma grande vitrine para mostrar quem somos.', 'João Dantas', 'O Maestro Café', 'o-maestro-cafe', 'magenta', 'choco'],
    ['Foi além das expectativas. Foram onze dias extremamente exaustivos e satisfatórios, trazendo um público diferenciado para a casa.', 'Edvan Barreto', 'Casa 1190 - Restaurant e Coffee', 'casa-1190', 'laranja', 'choco'],
  ];
  document.querySelectorAll('[data-cv]').forEach(g => {
    const p = g.querySelector('.cv-balao p'), logos = g.querySelector('.cv-logos'), quem = g.querySelector('.cv-nome');
    const bs = FALAS.map((f, k) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', f[2]); b.style.setProperty('--anel', `var(--scw-${f[4]})`);
      b.innerHTML = `<img src="${LG}${f[3]}.webp" alt="" loading="lazy">`; b.onclick = () => vai(k); logos.append(b); return b;
    });
    let i = 0;
    const vai = (k, primeira) => {
      i = k; const f = FALAS[k];
      bs.forEach((b, j) => { b.setAttribute('aria-selected', j === k); b.tabIndex = j === k ? 0 : -1; });
      g.style.setProperty('--b', `var(--scw-${f[4]})`); g.style.setProperty('--bt', `var(--scw-${f[5]})`); g.style.setProperty('--rabo', k);
      p.textContent = f[0]; quem.innerHTML = `<b>${f[1]}</b>${f[2]}`;
      if (!primeira) { p.classList.remove('entra'); p.offsetWidth; p.classList.add('entra'); }
    };
    logos.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const k = (i + d + FALAS.length) % FALAS.length; vai(k); bs[k].focus(); });
    vai(0, true);
  });

  // B14 · as casas da edição em duas filas que deslizam
  const CASAS = [['adocee-doceria', 'Adocee Doceria'], ['boldfood-confeitaria-inclusiva', 'Boldfood Confeitaria Inclusiva'], ['bolomania', 'Bolomania'], ['caffe-basilicos', "Caffè Basilico's"], ['canutos', "Canuto's"], ['carcara', 'Carcará'], ['caroli-douces', 'Caroli Douces'], ['casa-1190', 'Casa 1190 Restaurante e Coffee'], ['casa-alice-doceria', 'Casa Alice Doceria'], ['cookitos', 'Cookitos'], ['delicato-bolos', 'Delicato Bolos'], ['diva-do-cafe', 'Diva do Café'], ['jolie-cafe-patisserie', 'Jolie Café Pâtisserie'], ['just-food-coffee', 'Just Food&Coffee'], ['maison-julie-douceur', 'Maison Julie Douceur'], ['mangai', 'Mangai'], ['marianas-confeitaria', "Mariana's Confeitaria"], ['marlon-vinicius', 'Marlon Vinicius'], ['mr-cupcake', 'Mr. Cupcake Confeitaria'], ['o-maestro-cafe', 'O Maestro Café'], ['padoca-do-bosque', 'Padoca do Bosque'], ['paneer-patisserie', 'Paneer Pâtisserie'], ['parma-doces', 'Parma Doces'], ['sabor-de-pao', 'Sabor de Pão'], ['sweet-duo-confeitaria', 'Sweet Duo Confeitaria'], ['vivianne-castro-doces', 'Vivianne Castro Doces'], ['wow-cookies', 'Wow Cookies']];
  document.querySelectorAll('[data-fx]').forEach(g => {
    const meio = Math.ceil(CASAS.length / 2);
    const fila = (cs, copia) => `<ul${copia ? ' aria-hidden="true"' : ''}>${cs.map(([s, n]) => `<li><a href="#" title="${n}"${copia ? ' tabindex="-1"' : ` aria-label="${n} no Instagram"`}><img src="${LG}${s}.webp" alt="" loading="lazy"></a></li>`).join('')}</ul>`;
    g.querySelector('.fx-filas').innerHTML = [CASAS.slice(0, meio), CASAS.slice(meio)].map(cs => `<div class="fx">${fila(cs)}${fila(cs, true)}</div>`).join('');
    g.querySelectorAll('.fx a').forEach(a => a.addEventListener('click', e => e.preventDefault()));
    pausa(g.querySelector('.pausa'), parado => g.classList.toggle('parado', parado));
  });

  // B17 · lista com palco
  const TEMAS = [ // ano, tema, foto do acervo, fundo, tinta
    ['2026', 'Cartoon', A + 'bolomania-salgado-960.webp', 'laranja', 'choco'],
    ['2026', 'Lovers', '/images/edicoes/2026.1/02-960.webp', 'roxo', 'creme'],
    ['2025', 'Celebration', '/images/edicoes/2025/01-960.webp', 'amarelo', 'choco'],
    ['2024', 'Books', '/images/edicoes/2024/01-960.webp', 'ciano', 'choco'],
    ['2023', 'Trip', '/images/edicoes/2023/01-960.webp', 'magenta', 'choco'],
    ['2022', 'Movies', '/images/edicoes/2022/01-960.webp', 'choco', 'creme'],
  ];
  document.querySelectorAll('[data-lp]').forEach(g => {
    const lista = g.querySelector('.lp-lista'), palco = g.querySelector('.lp-palco'), leg = g.querySelector('.lp-leg');
    lista.innerHTML = TEMAS.map(([ano, tema, foto, c, cl]) => `<li><a href="#" style="--c:var(--scw-${c});--cl:var(--scw-${cl})"><img class="lp-fc" src="${foto}" alt="" loading="lazy"><span class="lp-ano">${ano}</span><span class="lp-tema">${tema}</span></a></li>`).join('');
    const as = [...lista.querySelectorAll('a')];
    const fotos = TEMAS.map(t => { const im = new Image(); im.alt = ''; im.loading = 'lazy'; im.src = t[2]; palco.prepend(im); return im; });
    let i = -1, parado = quieto, cima = false, naTela = false;
    const vai = k => {
      i = k; const t = TEMAS[k];
      as.forEach((a, j) => a.classList.toggle('da-vez', j === k)); fotos.forEach((f, j) => f.classList.toggle('on', j === k));
      leg.style.setProperty('--c', `var(--scw-${t[3]})`); leg.style.setProperty('--cl', `var(--scw-${t[4]})`);
      leg.firstElementChild.textContent = t[0]; leg.lastElementChild.textContent = t[1];
    };
    as.forEach((a, k) => { a.addEventListener('click', e => e.preventDefault()); a.addEventListener('pointerenter', () => vai(k)); a.addEventListener('focus', () => vai(k)); });
    g.addEventListener('pointerenter', () => cima = true); g.addEventListener('pointerleave', () => cima = false);
    g.addEventListener('focusin', () => cima = true); g.addEventListener('focusout', () => cima = false);
    pausa(g.querySelector('.pausa'), p => parado = p);
    visivel(g, v => naTela = v);
    setInterval(() => { if (!parado && !cima && naTela) vai((i + 1) % TEMAS.length); }, 3500);
    vai(0);
  });
})();
