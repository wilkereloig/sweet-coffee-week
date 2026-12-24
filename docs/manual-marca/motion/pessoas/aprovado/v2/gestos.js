// Elenco v2 (24/12): ombro, punho, mão e gesto refeitos. Rosto, roupa e cor são os mesmos dos nove aprovados.
// um dedo: tubo com volume, dobra na junta e unha por cima do granulado
const fazDedo = (P, un, lx) => (q, pts, w, { unha = 1, junta = .5, ponta = 1 } = {}) => {
  const t = tubo(pts, w); forma(q, t.d, P.f, { transform: 'translate(0 4)' }); corpo(q, t.d, P.b, P.s, [lx * .6, -6.5], { k: .6, luz: .5 }); const fx = pts[pts.length - 1][0];
  if (ponta) grao(q, t.d, P.s, x => .6 * rampa(x, fx - 30, fx + 8), { r: [.8, 1.8] });
  if (junta) { const [x, y, dx, dy, m] = t.em(junta); [-4, 4].forEach(j => pincel(q, [[x + dy * m * .8 + dx * j, y - dx * m * .8 + dy * j], [x + dy * m * .35 + dx * j * 1.5, y - dx * m * .35 + dy * j * 1.5], [x + dx * j, y + dy * j]], 3.4, P.f, { at: { opacity: .55 } })); }
  if (unha) { const [x, y, dx, dy, m] = t.em(.955), W = m * .6, z = el(q, 'g', { transform: `translate(${f(x)} ${f(y - 1)}) rotate(${f(Math.atan2(dy, dx) * 57.2958)})` }); forma(z, `M-12 ${f(-W)}C-3 ${f(-W - 1)} 8 ${f(-W)} 10 0C8 ${f(W)} -3 ${f(W + 1)} -12 ${f(W)}C-15 ${f(W * .4)} -15 ${f(-W * .4)} -12 ${f(-W)}Z`, un); pincel(z, [[-8, -W * .4], [0, -W * .5], [5, -W * .2]], 2.6, '#FFFFFF', { at: { opacity: .75 } }); }
  return t;
};
// do mínimo ao indicador; cada gesto troca só os dedos que mudam
const MAO = {
  base: [[[[-92, 50], [-58, 48], [-22, 52], [4, 60]], [30, 31, 28, 22]], [[[-98, 20], [-54, 16], [-10, 20], [24, 30]], [34, 36, 33, 25]], [[[-98, -12], [-52, -18], [-6, -13], [31, -1]], [35, 37, 34, 26]], [[[-94, -42], [-54, -49], [-14, -45], [18, -34]], [34, 36, 33, 25]]],
  mindinho: { 0: [[[-92, 50], [-60, 62], [-28, 74], [6, 74]], [30, 29, 25, 20]] },
  indicador: { 3: [[[-96, -40], [-66, -64], [-32, -84], [4, -98]], [34, 35, 31, 24]] },
  pinca: { 0: [[[-92, 50], [-64, 52], [-38, 62], [-22, 78]], [30, 31, 28, 23]], 1: [[[-98, 20], [-56, 16], [-18, 24], [4, 44]], [34, 36, 33, 26]], 2: [[[-98, -12], [-52, -20], [-6, -12], [20, 12]], [35, 37, 34, 26]], 3: [[[-94, -42], [-54, -54], [-10, -48], [20, -26]], [34, 36, 33, 25]] },
  apoio: { 0: [[[-92, 50], [-58, 56], [-24, 68], [8, 76]], [30, 31, 28, 22]], 1: [[[-98, 20], [-54, 18], [-8, 24], [28, 30]], [34, 36, 33, 25]] },
};
// o gesto inteiro: polegar atrás do objeto, objeto, antebraço com a manga, mão e dedos na frente
// (x, y) = meio do objeto na altura da mão · gira = ângulo do antebraço · ate = distância do punho até a manga
function segura(g, e, x, y, objeto, { k = 1, rot = 0, gira: gi = 0, unha, ate = 90, w = 1, gesto = 'base', alto = 0 } = {}) {
  const P = PELES[e.tez], T = { transform: `translate(${x} ${y}) rotate(${rot}) scale(${k})` }, lx = 8, dedo = fazDedo(P, unha ? COR[unha] : media2(P.l, '#FFF0E0', .35), lx), { cor, barra, estampa } = e.manga;
  const atras = el(g, 'g', T); naEscala(k, () => dedo(atras, alto ? [[-108, -20], [-88, -66], [-56, -92], [-18, -102]] : [[-112, -14], [-92, -48], [-58, -68], [-16, -74]], [44, 41, 35, 27], { unha: 0, junta: .5, ponta: 0 }));
  objeto(el(g, 'g')); const m = el(g, 'g', T);
  naEscala(k, () => {
    // antebraço no eixo do punho para o cotovelo: engrossa aos poucos; a mão nasce dele numa curva só
    const an = el(m, 'g', { transform: `translate(-104 78) rotate(${122 + gi})` });
    const dA = suave([[-30, -33 * w], [30, -29 * w], [80, -32 * w], [160, -42 * w], [300, -52 * w], [420, -54 * w], [420, 54 * w], [300, 52 * w], [160, 44 * w], [80, 34 * w], [30, 30 * w], [-30, 33 * w]]);
    corpo(an, dA, P.b, P.s, gira([lx * 1.4, -10], (122 + gi) / 57.2958), { k: .8, luz: .45 });
    if (ate < 300) { const L = gira([16, -12], (122 + gi) / 57.2958), tm = TOM[cor], h0 = 50 * w + 4, dM = `M${ate} ${-h0}C${ate + 80} ${-h0 - 8} ${ate + 180} ${-h0 - 16} ${ate + 420} ${-h0 - 24}V${h0 + 24}C${ate + 180} ${h0 + 16} ${ate + 80} ${h0 + 8} ${ate} ${h0}Z`; projeta(an, dA, dM, [-16, 0], P.f, { borra: 12, k: .8 }); corpo(an, dM, cor, tm, L, { k: .8 }); if (estampa) estampa(el(recorte(an, dM), 'g', { transform: `translate(${ate} 0)` }), 420, 100);
      riscos(an, [[[ate + 40, h0 + 4], [ate + 64, 18], [ate + 56, -6]], [[ate + 88, -h0 - 6], [ate + 74, -20], [ate + 88, 2]]], 8, tm, { pico: .35 }); const c = barra || cor, u = ate, h = h0 + 5; corpo(an, `M${u - 14} ${-h}C${u - 4} ${-h - 4} ${u + 12} ${-h - 3} ${u + 20} ${-h + 1}C${u + 28} ${-h * .4} ${u + 28} ${h * .4} ${u + 20} ${h - 1}C${u + 12} ${h + 3} ${u - 4} ${h + 4} ${u - 14} ${h}C${u - 5} ${h * .4} ${u - 5} ${-h * .4} ${u - 14} ${-h}Z`, c, TOM[c], L.map(v => v * .6), { k: .6 }); }
    // costas da mão
    const dP = suave([[-148, 74], [-150, 34], [-144, -8], [-130, -40], [-106, -58], [-74, -64], [-44, -58], [-30, -20], [-30, 30], [-42, 62], [-66, 84], [-82, 106], [-106, 112], [-134, 100]]);
    corpo(m, dP, P.b, P.s, [lx * 1.4, -10], { k: .85, luz: .5 }); forma(el(m, 'g', { transform: `rotate(${122 + gi} -104 84)` }), oval(-92, 84, 30, 27 * w), P.b); pincel(m, [[-84, 96], [-100, 102], [-118, 98]], 4.6, P.s, { at: { opacity: .9 } });
    // do mínimo ao indicador, em leque leve em volta do objeto
    MAO.base.map((d, i) => (MAO[gesto] || {})[i] || d).forEach(([p, ww]) => dedo(el(m, 'g'), p, ww));
    [[-98, 48, 12], [-103, 20, 15], [-104, -11, 16], [-100, -39, 14]].forEach(([a, b, r]) => forma(m, oval(a, b, 23, r), P.b)); [[-84, 34], [-88, 5], [-86, -26]].forEach(([a, b]) => pincel(m, [[a - 6, b - 3], [a + 6, b], [a + 20, b]], 3.8, P.f, { pico: .8, ini: .05, fim: .4, at: { opacity: .8 } }));
    [[-122, -28], [-127, 2], [-126, 30]].forEach(([a, b]) => pincel(m, [[a + 6, b - 9], [a, b], [a + 5, b + 8]], 3.6, P.s, { at: { opacity: .8 } }));
  }); return m;
}
const faixas = (cor, passo, y0, w) => (c, x) => { for (let i = 0; i < 9; i++) pincel(c, [[x - 420, y0 + 26 + i * passo], [x - 300, y0 + i * passo], [x - 170, y0 + 12 + i * passo]], w, cor, { ini: 1, fim: 1 }); };
const VESTE = {
  confeiteiro: { cor: 'creme', sombra: ['magenta', 482] }, trancas: { cor: 'magenta' }, cacheado: { cor: 'ciano' }, chanel: { cor: 'amarelo' }, prateada: { cor: 'roxo' }, solta: { cor: 'ciano', barra: 'amarelo' },
  ruiva: { cor: 'creme', sombra: ['roxo', 545], barra: 'laranja', estampa: listrado('laranja'), costura: 1, listra: faixas('laranja', 46, 372, 15) },
  bigodudo: { cor: 'roxo', limpo: 1, estampa: poas('amarelo', 64, 8), listra: (c, x) => { for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) forma(c, oval(x - 414 + i * 58 + (j % 2) * 29, 372 + j * 46, 8), 'amarelo'); }, costura: 1 },
  bone: { cor: 'creme', barra: 'ciano', estampa: listrado('ciano', 58, 24), costura: 1, listra: faixas('ciano', 58, 384, 24) },
};
for (const n in VESTE) ELENCO[n].manga = VESTE[n];
const GESTOS = {
  confeiteiro: (g, e) => segura(g, e, 60, 444, q => saco(el(q, 'g', { transform: 'translate(62 474) rotate(-10)' })), { alto: 1, rot: -4, ate: 330, w: 1.12 }),
  trancas: (g, e) => segura(g, e, 84, 382, q => coxinha(el(q, 'g', { transform: 'translate(96 366) rotate(14)' }), 0, 74, .82, true), { gesto: 'pinca', k: .94, rot: 2, unha: 'amarelo', ate: 158, w: .92 }),
  cacheado: (g, e) => segura(g, e, 84, 470, q => copo(el(q, 'g', { transform: 'translate(92 560) rotate(5)' }), 'laranja'), { alto: 1, rot: 3, ate: 300 }),
  chanel: (g, e) => segura(g, e, 96, 474, q => fone(el(q, 'g', { transform: 'translate(104 452) rotate(8)' })), { gesto: 'indicador', k: .94, rot: 4, unha: 'laranja', ate: 46, w: .92 }),
  ruiva: (g, e) => segura(g, e, 92, 484, q => cupcake(q, 96, 520, .82), { alto: 1, k: .94, unha: 'magenta', ate: 300, w: .9 }),
  prateada: (g, e) => segura(g, e, 76, 480, q => caneca(q, 92, 560, .78, 'ciano'), { gesto: 'mindinho', k: .96, unha: 'laranja', ate: 56, w: .95 }),
  solta: (g, e) => segura(g, e, 92, 492, q => cupcake(q, 96, 530, .82), { gesto: 'apoio', alto: 1, k: .94, unha: 'amarelo', ate: 300, w: .9 }),
  bigodudo: (g, e) => segura(g, e, 76, 484, q => caneca(q, 92, 566, .8, 'ciano'), { ate: 70 }),
  bone: (g, e) => segura(g, e, 88, 414, q => coxinha(el(q, 'g', { transform: 'translate(96 396) rotate(12)' }), 0, 74, .82, true), { gesto: 'pinca', rot: 2, ate: 110 }),
};
for (const n in GESTOS) RETRATOS[n].gesto = GESTOS[n];
