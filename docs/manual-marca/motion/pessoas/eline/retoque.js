/* Retoques em cima da Eline aprovada (Wilker, 29/12: "só aprimora a anterior"). Olhos, sobrancelhas, nariz, lábios, contorno e cores são os
   aprovados e os arquivos de ../aprovado/ não mudam; aqui só se amacia a sombra do rosto e do pescoço, se espalha o rubor, se somam fios finos
   ao coque, se encurta o pescoço e se troca a gargalhada por um sorriso aberto contido. `k` = a escala da figura na cena. */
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
  const emGrupo = (no, y) => { const g = el(null, 'g', { transform: `translate(0 ${f(y)})` }); no.before(g); g.append(no); };
  if (P.xicara.isConnected) { // a Eline aprovada em movimento: a sombra da xícara na blusa anda com o braço, que não sobe
    const c = P.blusa.children, esc = P.blusa.transform.baseVal.consolidate()?.matrix.a || 1;
    [c[c.length - 4].firstElementChild, c[c.length - 1].firstElementChild].forEach(n => emGrupo(n, SOBE / esc));
  }
  // embaixo fica uma cópia da blusa no lugar antigo, atrás do pescoço, e a barra da que subiu é cortada: sem fresta nem emenda sobre o balcão
  const sob = P.blusa.cloneNode(true), b = P.blusa.firstElementChild.getBBox(), M = P.blusa.transform.baseVal.consolidate()?.matrix, pe = (b.y + b.height) * (M?.d || 1) + (M?.f || 0);
  if (P.xicara.isConnected) [sob.children[sob.children.length - 4], sob.children[sob.children.length - 1]].forEach(n => n.remove()); // as sombras do braço ficam só na de cima
  [P.pescoco, P.blusa].forEach(n => emGrupo(n, -SOBE));
  P.pescoco.parentNode.before(sob);
  const alto = P.blusa.parentNode, corte = recorte(alto.parentNode, ret(-4000, -4000, 8000, 4000 + pe - SOBE - 60));
  alto.before(corte.parentNode.querySelector(':scope > defs:last-of-type'), corte); corte.append(alto);
}
// o sorriso aberto dela (o do jogo): nas unidades da foto, dentes numa fileira só que acompanha a curva do lábio
function risoEline(pai) {
  const L = '#CB5B63', E = '#A33D4C', FIO = '#4A1420';
  const cima = [[296, 655], [309, 648], [325, 645], [343, 649], [363, 644], [404, 643], [450, 643], [491, 646]], meio = [[296, 655], [310, 661], [330, 665.5], [355, 667], [392, 665], [430, 659], [464, 652], [491, 646]];
  const dentro = [[296, 655], [305, 675], [323, 692], [352, 702], [394, 699], [434, 683], [467, 664], [491, 646]], baixo = [[296, 655], [301, 681], [316, 708], [346, 726], [392, 725], [437, 706], [471, 677], [491, 646]];
  const volta = L2 => [...L2].reverse(), seno = u => Math.sin(Math.PI * Math.max(0, Math.min(1, u)));
  const trecho = P2 => P2.slice(0, -1).map((b, i) => { const a = P2[i - 1] || b, c = P2[i + 1], d = P2[i + 2] || c; return `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (d[0] - b[0]) / 6)} ${f(c[1] - (d[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }).join('');
  const fecha = (A, B) => `M${A[0]}${trecho(A)}L${B[0]}${trecho(B)}Z`;
  const risco2 = (g, P2, w, c, perfil = seno, op = 1) => { const A = [], B = [], n = P2.length - 1; P2.forEach((p, i) => { const a = P2[Math.max(0, i - 1)], b = P2[Math.min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], h = Math.hypot(dx, dy) || 1, t = w * perfil(i / n) / 2 + .2; A.push([p[0] - dy / h * t, p[1] + dx / h * t]); B.unshift([p[0] + dy / h * t, p[1] - dx / h * t]); }); forma(g, fecha(A, B), c, { opacity: op }); };
  const em = (P2, t) => { const n = P2.length - 1, i = Math.min(n - 1, Math.floor(t * n)), u = t * n - i, a = P2[i - 1] || P2[i], b = P2[i], c = P2[i + 1], d = P2[i + 2] || c; return [0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u)); };
  const labios = fecha(cima, volta(baixo)); forma(pai, labios, L); const lb = recorte(pai, labios);
  forma(lb, fecha(baixo.map(([x, y]) => [x, y + 12]), volta(baixo.map(([x, y], i) => [x, y - 9.4 * seno((i + .4) / 7.8)]))), E, { opacity: .65 }); forma(lb, fecha(cima.map(([x, y]) => [x, y - 14]), volta(meio)), E);
  const vao = fecha(meio, volta(dentro)); forma(pai, vao, FIO); const bc = recorte(pai, vao);
  const T = [.07, .16, .26, .381, .5, .585, .658, .722, .782, .834, .872], pe = t => { const c = em(meio, t), d = em(dentro, t); return [(c[0] + d[0]) / 2, c[1] + Math.min(27, (d[1] - c[1]) * .86)]; };
  let dd = T.map((t, i) => { const [x, y] = em(meio, t); return `${i ? 'L' : 'M'}${f(x)} ${f(y - 5)}`; }).join('');
  for (let i = T.length - 1; i > 0; i--) { const A = pe(T[i]), B = pe(T[i - 1]), M = pe((T[i] + T[i - 1]) / 2); dd += `L${f(A[0])} ${f(A[1] - 1.7)}Q${f(2 * M[0] - (A[0] + B[0]) / 2)} ${f(2 * M[1] - (A[1] + B[1]) / 2 + 1.6)} ${f(B[0])} ${f(B[1] - 1.7)}`; }
  forma(bc, dd + 'Z', '#FFF6EA'); const dentes = recorte(bc, dd + 'Z');
  for (let i = 1; i < T.length - 1; i++) { const A = pe(T[i]), c = em(meio, T[i]); risco(dentes, `M${f(A[0])} ${f(A[1])}L${f(A[0] + (c[0] - A[0]) * .46)} ${f(A[1] + (c[1] - A[1]) * .46)}`, '#D3B49C', 1.4); }
  forma(dentes, fecha(meio.map(([x, y]) => [x, y - 5]), volta(meio.map(([x, y], i) => [x, y + (i && i < 7 ? 4 : 0)]))), FIO, { opacity: .15 });
  [[300, 668, 26, .2], [308, 668, 30, .14], [488, 656, 30, .24], [482, 660, 40, .16]].forEach(([cx, cy, r, o]) => el(dentes, 'circle', { cx, cy, r, fill: '#7A3A30', opacity: o })); // os cantos da boca, lisos
  risco2(pai, [[297, 655], ...meio.slice(1, -1), [494, 645]], 2.8, FIO, q => .4 + .6 * seno(q)); risco2(pai, dentro.slice(1, -1), 2.4, '#8E3340', seno, .6);
  risco2(pai, [.36, .45, .54, .63].map(t => { const c = em(dentro, t), d = em(baixo, t); return [c[0] + (d[0] - c[0]) * .4, c[1] + (d[1] - c[1]) * .43]; }), 6.5, '#F0A8A4', seno, .75);
}
