// Manual oficial: só o comportamento das amostras. Valores vêm do tokens.css.
(() => {
  const raiz = getComputedStyle(document.documentElement);
  const tok = n => raiz.getPropertyValue(n).trim();

  // botão principal sem ícone: o selo com seta entra no mouse (com ícone, o ícone faz o gesto)
  document.querySelectorAll('.bt[data-selo]').forEach(b => {
    if (b.querySelector('.ic')) return;
    const t = document.createElement('span'); t.className = 'bt-tx'; t.append(...b.childNodes); b.append(t);
    b.insertAdjacentHTML('beforeend', '<span class="bt-selo" aria-hidden="true"><scw-forma cor="var(--scw-choco)"><i class="ic" data-ic="seta" data-cor="var(--scw-amarelo)"></i></scw-forma></span>');
  });

  // HEX de cada cor lido do token, nunca escrito no HTML
  document.querySelectorAll('[data-hex]').forEach(c => { c.textContent = tok(c.dataset.hex).toUpperCase(); });

  // contraste de cada par (WCAG)
  const lum = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const razao = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
  document.querySelectorAll('.parcor').forEach(p => {
    const bg = tok(p.dataset.bg);
    p.querySelectorAll('[data-fg]').forEach(s => {
      const r = razao(tok(s.dataset.fg), bg);
      s.insertAdjacentHTML('beforeend', ` <small>${r.toFixed(1).replace('.', ',')} ${r >= 4.5 ? '· texto' : r >= 3 ? '· só ≥ 24 px' : '· não usar'}</small>`);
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

  // movimento: toque também toca a amostra (no celular não há mouse)
  document.querySelectorAll('.dur').forEach(d => d.addEventListener('click', () => d.classList.toggle('tocou')));

  // entrada ao rolar (proposta)
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('dentro')), { rootMargin: '0px 0px -15% 0px' });
  document.querySelectorAll('.entra').forEach(e => io.observe(e));
})();
