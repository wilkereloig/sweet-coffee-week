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
      ['ciano','choco','creme','ciano (Participar) · chocolate + creme'], ['bege','choco','magenta','bege · chocolate + magenta']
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

  // mosaico: cascata, foco no centro, ícone contorno→cheio, número que conta, foto viva, colunas em ritmo
  const mos = document.getElementById('mos');
  if (mos) {
    const I = '/images/', T = [
      ['ft g2 a2', 'lovers-publico/08', 'lovers-publico/06', 'center 55%'], ['ct', 'amarelo', '', '<span class="n" data-n="17">17</span>edições desde 2016', 'edicao', 'choco', 'magenta'],
      ['ft a2', 'combos/jolie-cafe-patisserie/main'], ['ct', 'choco', 'creme', 'a cada tema, as casas de Natal criam e a cidade sai para <em>provar</em>', 'loja', 'creme', 'amarelo'],
      ['ct', 'ciano', '', 'doce, salgado e bebida: um combo em cada casa', 'combo', 'choco', 'creme'], ['ft g2', 'lovers-publico/07', '', 'center 60%'],
      ['ft', 'combos/caffe-basilicos/photo-04', 'combos/caffe-basilicos/photo-06'], ['ft', 'combos/bolomania/photo-08', 'combos/bolomania/photo-02'],
      ['ct', 'magenta', 'creme', 'os Sweet Lovers avaliam cada combo', 'avaliacao', 'creme', 'amarelo'], ['ft g2', 'lovers-publico/04', '', 'center 45%']];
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
      const vel = [0, -.07, .05, -.03];
      const rola = () => {
        let b = null, d = 1e9; const W = mos.clientWidth, cols = W < 700 ? 2 : 4;
        kids.forEach(k => {
          const r = k.getBoundingClientRect(), x = Math.hypot(r.top + r.height / 2 - innerHeight / 2, (r.left + r.width / 2 - innerWidth / 2) * .5);
          if (x < d) { d = x; b = k; }
          k.style.translate = `0 ${(r.top + r.height / 2 - innerHeight / 2) * vel[Math.min(cols - 1, Math.floor(k.offsetLeft / (W / cols)))]}px`;
        });
        kids.forEach(k => k.classList.toggle('vivo', k === b && d < innerHeight * .35));
      };
      addEventListener('scroll', rola, { passive: true }); addEventListener('resize', rola);
      const vivas = kids.filter(k => k.querySelectorAll('img').length > 1); let tk = 0;
      setInterval(() => vivas[tk++ % vivas.length].classList.toggle('troca'), 2600);
    }
  }
  document.querySelectorAll('.palco-bt a[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
})();
