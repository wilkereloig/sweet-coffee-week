/* Retoques em cima da Eline aprovada (Wilker, 29/12: "só aprimora a anterior"). Olhos, sobrancelhas, nariz, lábios, contorno e cores são os
   aprovados e os arquivos de ../aprovado/ não mudam; aqui só se amacia a sombra do rosto e do pescoço, se espalha o rubor, se somam fios finos
   ao coque, se encurta o pescoço e a boca parada passa a ser o "Sorriso 2" (a risada segue a aprovada, com acabamento). `k` = a escala da figura na cena. */
const SOBE_ELINE = 92; // quanto o corpo sobe, nas unidades da roupa (0 a 1000)
let nMaciaEline = 0;
function retocaEline(P, k, SOBE = SOBE_ELINE) {
  const some = n => { n.style.display = 'none'; }, cor = n => (n.getAttribute('fill') || '').toUpperCase(), filhos = n => [...n.children];
  naEscala(k * .78125 * .59, () => {
    // o lado do rosto: os dois planos continuam no lugar, mas sem borda: cada um se desfaz em degradê, com grão na passagem
    const c = P.nariz.parentNode, L = filhos(c), R = P.rosto.querySelector('path').getAttribute('d'), planos = [PE.s, '#B06C39'].map(t => L.find(n => n.tagName === 'path' && cor(n) === t.toUpperCase()));
    if (planos.some(n => !n)) throw new Error('retoque: não achei a sombra do rosto');
    planos.forEach((n, i) => {
      const d = n.getAttribute('d'), q = medida(c, R), id = 'maciaEline' + nMaciaEline++, a = n.previousElementSibling, g = el(null, 'g'), defs = el(null, 'defs'); if (a) some(a);
      el(el(defs, 'filter', { id, x: '-60%', y: '-30%', width: '220%', height: '160%' }), 'feGaussianBlur', { stdDeviation: i ? 14 : 17 }); n.before(defs); n.setAttribute('filter', `url(#${id})`);
      const B = mapa(d, q, i ? 60 : 72); grao(g, R, i ? '#B06C39' : PE.s, (x, y) => .52 * rampa(B(x, y), .06, .6), { caixa: q, r: [1, 2.2] }); n.after(g);
    });
    // o rubor: mais largo e mais leve, subindo para a orelha (liso: em grão, no tamanho do site, parecia sarda)
    const rub = L.filter(n => n.outerHTML.toUpperCase().includes(PE.r))[0];
    if (rub) { some(rub); const id = 'maciaEline' + nMaciaEline++, defs = el(null, 'defs'); el(el(defs, 'filter', { id, x: '-60%', y: '-80%', width: '220%', height: '260%' }), 'feGaussianBlur', { stdDeviation: 20 }); rub.after(defs); el(c, 'ellipse', { cx: 540, cy: 578, rx: 68, ry: 34, fill: PE.r, opacity: .42, filter: `url(#${id})`, transform: 'rotate(-23 540 578)' }); defs.after(c.lastElementChild); }
    // cabelo: fios finos entre as mechas do coque aprovado (o cabelo solto tem os dele)
    const ch = [...P.cabelo.querySelectorAll('g')].find(n => n.querySelectorAll(':scope > path').length > 8);
    if (ch) {
      const mechas = el(null, 'g'), G = [[[452, 104], [570, 80], [704, 118], [796, 224]], [[452, 116], [570, 92], [700, 134], [790, 240]], [[426, 146], [560, 122], [700, 176], [808, 316]], [[406, 178], [540, 152], [690, 218], [808, 376]], [[392, 208], [530, 182], [680, 258], [800, 412]], [[440, 230], [560, 214], [680, 298], [780, 414]]];
      for (let i = 1; i < G.length - 1; i++) for (const t of [.35, .68]) pincel(mechas, G[i].map(([x, y], n) => [x + (G[i + 1][n][0] - x) * t, y + (G[i + 1][n][1] - y) * t]), 3.4, '#7A431E', { pico: .5 });
      ch.insertBefore(mechas, filhos(ch).find(n => n.tagName === 'path' && cor(n) === CAB.l.toUpperCase()) || null);
    }
  });
  naEscala(k * .78125, () => {
    // pescoço redesenhado sobre o aprovado: mais curto, um pouco mais fino, com o músculo que desce da orelha à clavícula
    const p = P.pescoco, n = SOBE; filhos(p).forEach(some);
    const dP = uneE([[438, 640], [592, 620]], [[592, 620], [590, 770], [606, 846], [690, 912]], [[690, 912], [640, 1060], [480, 1110], [390, 1040], [340, 912]], [[340, 912], [414, 868], [438, 800], [438, 640]]); corpo(p, dP, PE.b, PE.s, [-14, -4], { k: .75 }); const cp = recorte(p, dP), q = medida(cp, dP), g = el(cp, 'g');
    const lado = uneE([[600, 640], [576, 760], [578, 846], [640, 930]], [[640, 930], [720, 930], [640, 640], [600, 640]]), L = mapa(lado, q, 34); grao(g, dP, PE.s, (x, y) => .95 * rampa(L(x, y), .1, .6), { caixa: q, r: [1, 2.2] });
    const musc = uneE([[566, 740], [540, 830], [490, 910], [468, 938]], [[468, 938], [506, 912], [566, 836], [590, 740]], [[590, 740], [566, 740]]), m = mapa(musc, q, 16); grao(g, dP, PE.s, (x, y) => .6 * rampa(m(x, y), .12, .7) * rampa(y, 948, 880), { caixa: q, r: [1, 2.1] });
    const som = uneE([[420, 640], [640, 580]], [[640, 580], [628, 655 + n], [586, 698 + n], [528, 726 + n], [470, 741 + n], [420, 745 + n]], [[420, 745 + n], [420, 640]]), B = mapa(som, q, 40);
    grao(g, dP, PE.s, (x, y) => 1.05 * rampa(B(x, y), .02, .5), { caixa: q, r: [1, 2.3] }); grao(g, dP, '#A35E30', (x, y) => 1.05 * rampa(B(x, y), .3, .62), { caixa: q, r: [1, 2.2] }); forma(g, som, '#A35E30');
    pincel(cp, [[392, 928], [430, 926], [468, 936]], 5, PE.s); pincel(cp, [[640, 922], [590, 926], [530, 938]], 5, PE.s); mancha(cp, 456, 880, 22, 44, PE.l, .5);
  });
  // o corpo sobe sob a cabeça (olhos e boca ficam onde estavam: garfo, canudo e xícara continuam chegando)
  // a boca: o "Sorriso 2" dentro do grupo da boca aprovada, que segue andando e sumindo (mordida) como antes
  [...P.boca.children].forEach(some); naEscala(k * .78125 * .59, () => bocaSVG(P.boca, { sorri: .55, leve: 1, soBoca: true }));
  const emGrupo = (no, y) => { const g = el(null, 'g', { transform: `translate(0 ${f(y)})` }); no.before(g); g.append(no); };
  const braco = P.xicara.isConnected && !P.blusa.dataset.outra; // roupa trocada não tem as sombras do braço
  if (braco) { // a Eline aprovada em movimento: a sombra da xícara na blusa anda com o braço, que não sobe
    const c = P.blusa.children, esc = P.blusa.transform.baseVal.consolidate()?.matrix.a || 1;
    [c[c.length - 4].firstElementChild, c[c.length - 1].firstElementChild].forEach(n => emGrupo(n, SOBE / esc));
  }
  // embaixo fica uma cópia da blusa no lugar antigo, atrás do pescoço, e a barra da que subiu é cortada: sem fresta nem emenda sobre o balcão
  const sob = P.blusa.cloneNode(true), b = P.blusa.firstElementChild.getBBox(), M = P.blusa.transform.baseVal.consolidate()?.matrix, pe = (b.y + b.height) * (M?.d || 1) + (M?.f || 0);
  if (braco) [sob.children[sob.children.length - 4], sob.children[sob.children.length - 1]].forEach(n => n.remove()); // as sombras do braço ficam só na de cima
  [P.pescoco, P.blusa].forEach(n => emGrupo(n, -SOBE));
  P.pescoco.parentNode.before(sob);
  const alto = P.blusa.parentNode, corte = recorte(alto.parentNode, ret(-4000, -4000, 8000, 4000 + pe - SOBE - 60));
  alto.before(corte.parentNode.querySelector(':scope > defs:last-of-type'), corte); corte.append(alto);
}

// o sorriso aberto é o aprovado da atriz; aqui só o acabamento: dentes com a sombra do lábio e o desenho de cada um, língua e brilho no lábio
function acabaRiso(pai) {
  const boca = recorte(pai, 'M316 664C352 668 420 668 470 655C458 702 426 727 388 728C350 728 324 704 316 664Z');
  const dentes = recorte(boca, 'M300 640H490V676C440 696 350 698 312 688Z');
  forma(dentes, 'M300 640H490V666C440 675 356 678 300 668Z', '#8E3340', { opacity: .16 });
  [[352, 690, 3, .5], [370, 692, 2, .65], [389, 693, 0, .7], [408, 692, -2, .65], [427, 689, -3, .5]].forEach(([x, y, d, o]) => risco(dentes, `M${x} ${y + 2}Q${x + d * .4} ${y - 6} ${x + d} ${y - 13}`, '#D9BBA4', 1.5, { opacity: o }));
  forma(dentes, 'M312 660C316 678 328 688 340 692L312 694Z', '#7A3A30', { opacity: .22 }); forma(dentes, 'M474 652C470 668 458 682 444 690L480 690Z', '#7A3A30', { opacity: .22 });
  // os cantos da boca fecham num fio, com a covinha do riso
  risco(pai, 'M291 648Q296 652 303 657', '#8E3340', 3, { opacity: .7 }); risco(pai, 'M495 634Q490 638 484 644', '#8E3340', 3, { opacity: .7 });
  risco(boca, 'M388 728Q390 716 389 706', '#A33D4C', 2.6, { opacity: .55 });
  forma(pai, 'M350 734C374 741 406 740 434 727C424 739 405 745 387 745C372 745 359 741 350 734Z', '#F0A8A4', { opacity: .85 });
}
