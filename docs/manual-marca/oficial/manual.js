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

  // botão com ícone: o ícone cheio entra à esquerda do texto
  document.querySelectorAll('[data-ic-bt]').forEach(b => {
    b.innerHTML = `<span class="bi"><i class="ic" data-ic="${b.dataset.icBt}" data-cor2="var(--scw-magenta)"></i></span><span class="tx">${b.innerHTML}</span>`;
  });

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
  document.querySelectorAll('.palco-bt a[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
})();
