// Elenco v2 (24/12): ombro, punho, mão e gesto refeitos. Rosto, roupa e cor são os mesmos dos nove aprovados.
// um dedo (25/12, mão nova): afina até a ponta, engrossa só na junta, a sombra nasce fina na raiz e a linha que o separa do vizinho é uma só
const fazDedo = (P, un, lx) => (q, pts, w, { unha = 1, junta = .46, ponta = 1 } = {}) => {
  const t = tubo(pts, w), N = 14, E = Array.from({ length: N + 1 }, (_, i) => t.em(i / N)), [, , ax, ay] = t.em(.5), v = lx * .075 * ay + .8 * ax < 0 ? -1 : 1; // v = o lado da sombra: embaixo e à esquerda
  const beira = (de, ate, r) => { const L = []; for (let i = 0; i <= 8; i++) { const [x, y, dx, dy, m] = t.em(de + (ate - de) * i / 8); L.push([x - dy * m * r * v, y + dx * m * r * v]); } return L; };
  pincel(q, beira(.1, .97, 1), 7, P.f, { pico: .6, ini: 0, fim: .55 }); forma(q, t.d, P.b); const c = recorte(q, t.d);
  pincel(c, beira(.12, 1.0, .98), w[1] * .3, P.s, { pico: .62, ini: 0, fim: .8 });
  grao(c, t.d, P.s, (x, y) => { let k = 0, d = 1e9; for (let i = 0; i <= N; i++) { const h = (E[i][0] - x) ** 2 + (E[i][1] - y) ** 2; if (h < d) { d = h; k = i; } } const [a, b, dx, dy, m] = E[k], lado = ((y - b) * dx - (x - a) * dy) * v / m; return Math.max(.85 * rampa(lado, -.15, .85) * rampa(k / N, .1, .4), ponta ? .3 * rampa(k / N, .84, 1) : 0); }, { r: [.8, 1.8] });
  if (junta) { const [x, y, dx, dy, m] = t.em(junta); pincel(c, [[x + dy * m * .5 * v - dx * 1.5, y - dx * m * .5 * v - dy * 1.5], [x + dy * m * .1 * v + dx * 2.5, y - dx * m * .1 * v + dy * 2.5], [x - dy * m * .3 * v, y + dx * m * .3 * v]], 3, P.f, { at: { opacity: .4 } }); }
  if (unha) { const [x, y, dx, dy, m] = t.em(.965), W = m * .56, z = el(q, 'g', { transform: `translate(${f(x + dy * m * .16 * v)} ${f(y - dx * m * .16 * v)}) rotate(${f(Math.atan2(dy, dx) * 57.2958)})` }); forma(z, `M-9 ${f(-W * .86)}C-2 ${f(-W)} 6 ${f(-W * .9)} 8.5 0C6 ${f(W * .9)} -2 ${f(W)} -9 ${f(W * .86)}C-12.5 ${f(W * .4)} -12.5 ${f(-W * .4)} -9 ${f(-W * .86)}Z`, un); pincel(z, [[-6, -W * .4], [0, -W * .46], [4.5, -W * .2]], 2.2, '#FFFFFF', { at: { opacity: .6 } }); }
  return t;
};
const corUnha = (P, unha) => unha ? COR[unha] : media2(P.b, P.l, .75); // sem esmalte, a unha é só um tom acima da pele
// do mínimo ao indicador: cada dedo sai da linha dos nós, dobra na junta e cai em volta do objeto; o médio é o mais comprido. Cada gesto troca só os dedos que mudam
const W0 = [28, 27, 27, 23, 17], W1 = [33, 31, 32, 27, 20], W2 = [34, 32, 33, 29, 21], W3 = [33, 31, 32, 28, 21];
const MAO = {
  base: [[[[-94, 46], [-60, 39], [-26, 44], [0, 58]], W0], [[[-98, 18], [-56, 8], [-12, 13], [24, 30]], W1], [[[-98, -12], [-52, -25], [-6, -20], [32, -1]], W2], [[[-92, -40], [-54, -55], [-14, -52], [18, -36]], W3]],
  mindinho: { 0: [[[-94, 46], [-62, 52], [-30, 62], [6, 60]], [28, 27, 25, 21, 16]] },
  indicador: { 3: [[[-94, -40], [-66, -66], [-32, -86], [6, -98]], [33, 32, 31, 26, 20]] },
  pinca: { 0: [[[-94, 46], [-66, 42], [-38, 52], [-24, 74]], W0], 1: [[[-98, 18], [-58, 8], [-18, 18], [2, 44]], W1], 2: [[[-98, -12], [-54, -26], [-6, -18], [20, 12]], W2], 3: [[[-92, -40], [-54, -59], [-10, -52], [20, -26]], W3] },
  apoio: { 0: [[[-94, 46], [-60, 47], [-26, 58], [6, 72]], W0], 1: [[[-98, 18], [-56, 10], [-10, 17], [28, 32]], W1] },
};
// o gesto inteiro: polegar atrás do objeto, objeto, antebraço com a manga, mão e dedos na frente
// (x, y) = meio do objeto na altura da mão · gira = ângulo do antebraço · ate = distância do punho até a manga
function segura(g, e, x, y, objeto, { k = 1, rot = 0, gira: gi = 0, unha, ate = 90, w = 1, gesto = 'base', alto = 0 } = {}) {
  const P = PELES[e.tez], T = { transform: `translate(${x} ${y}) rotate(${rot}) scale(${k})` }, lx = 8, dedo = fazDedo(P, corUnha(P, unha), lx), { cor, barra, estampa } = e.manga;
  const atras = el(g, 'g', T); naEscala(k, () => dedo(atras, alto ? [[-104, -14], [-90, -58], [-62, -88], [-24, -104]] : [[-104, -10], [-90, -46], [-60, -72], [-20, -84]], [42, 38, 34, 32, 22], { unha: 0, junta: 0, ponta: 0 }));
  objeto(el(g, 'g')); const m = el(g, 'g', T);
  naEscala(k, () => {
    // antebraço no eixo do punho para o cotovelo: engrossa aos poucos; a mão nasce dele numa curva só
    const an = el(m, 'g', { transform: `translate(-104 78) rotate(${122 + gi})` });
    const dA = suave([[-30, -33 * w], [30, -29 * w], [80, -32 * w], [160, -42 * w], [300, -52 * w], [420, -54 * w], [420, 54 * w], [300, 52 * w], [160, 44 * w], [80, 34 * w], [30, 30 * w], [-30, 33 * w]]);
    corpo(an, dA, P.b, P.s, gira([lx * 1.4, -10], (122 + gi) / 57.2958), { k: .8, luz: .45 });
    if (ate < 300) { const L = gira([16, -12], (122 + gi) / 57.2958), tm = TOM[cor], h0 = 50 * w + 4, dM = `M${ate} ${-h0}C${ate + 80} ${-h0 - 8} ${ate + 180} ${-h0 - 16} ${ate + 420} ${-h0 - 24}V${h0 + 24}C${ate + 180} ${h0 + 16} ${ate + 80} ${h0 + 8} ${ate} ${h0}Z`; projeta(an, dA, dM, [-16, 0], P.f, { borra: 12, k: .8 }); corpo(an, dM, cor, tm, L, { k: .8 }); if (estampa) estampa(el(recorte(an, dM), 'g', { transform: `translate(${ate} 0)` }), 420, 100);
      riscos(an, [[[ate + 40, h0 + 4], [ate + 64, 18], [ate + 56, -6]], [[ate + 88, -h0 - 6], [ate + 74, -20], [ate + 88, 2]]], 8, tm, { pico: .35 }); const c = barra || cor, u = ate, h = h0 + 5; corpo(an, `M${u - 14} ${-h}C${u - 4} ${-h - 4} ${u + 12} ${-h - 3} ${u + 20} ${-h + 1}C${u + 28} ${-h * .4} ${u + 28} ${h * .4} ${u + 20} ${h - 1}C${u + 12} ${h + 3} ${u - 4} ${h + 4} ${u - 14} ${h}C${u - 5} ${h * .4} ${u - 5} ${-h * .4} ${u - 14} ${-h}Z`, c, TOM[c], L.map(v => v * .6), { k: .6 }); }
    // costas da mão: o antebraço sobe reto até a linha dos nós, sem bola no punho
    const dP = suave([[-133, 66], [-134, 32], [-128, -4], [-116, -34], [-96, -54], [-70, -62], [-46, -54], [-34, -20], [-34, 24], [-44, 54], [-60, 72], [-74, 92], [-98, 104], [-122, 94]]);
    // a sombra é a de uma peça que continua no antebraço: assim ela corre só pela beira, sem arco no punho
    const vx = 150 * Math.cos((122 + gi) / 57.2958), vy = 150 * Math.sin((122 + gi) / 57.2958), dL = suave([[-133 + vx, 66 + vy], [-134 + vx * .5, 62 + vy * .5], [-134, 40], [-128, -4], [-116, -34], [-96, -54], [-70, -62], [-46, -54], [-34, -20], [-34, 24], [-44, 54], [-60, 72], [-74 + vx * .5, 92 + vy * .5], [-74 + vx, 92 + vy]]);
    forma(m, dP, P.b); corpo(recorte(m, dP), dL, P.b, P.s, [lx * 1.4, -7], { k: .85, luz: .4 });
    MAO.base.map((d, i) => (MAO[gesto] || {})[i] || d).forEach(([p, ww]) => dedo(el(m, 'g'), p, ww));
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
