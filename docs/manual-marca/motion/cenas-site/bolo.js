// O jogo de Curiosidades: a cada acerto, a Tina põe uma camada no bolo; no fim, reage à altura.
// &n=0..10 (já começa com n camadas) · &fim=1 (já na nota) · &faixa=1 (celular). Enquadramento: bolo-quadro.js.
(() => {
/* ------------------------------------------------------------------ Tina, a confeiteira: quarenta e tantos, coque, mecha branca, faixa no cabelo */
const coqueFaixa = ([b, s, l], faixa) => ({ g, tras, p }) => {
  p.cabelo = tras; const co = el(tras, 'g'), dc = suave([[-26, -262], [-70, -254], [-122, -270], [-156, -310], [-150, -360], [-106, -392], [-48, -388], [-10, -354], [-2, -306]]); corpo(co, dc, b, s, [15, -12], { k: .85 }); p.luz.push(luzAlta(co, dc));
  riscos(recorte(co, dc), [[[-146, -286], [-138, -346], [-88, -374], [-38, -356], [-22, -312]], [[-126, -276], [-116, -326], [-78, -346], [-46, -330], [-42, -296]], [[-100, -270], [-92, -304], [-70, -314], [-60, -294]]], 6.5, l, { ini: .4, fim: .3, at: { opacity: .75 } });
  corpo(tras, 'M-40 -262C-150 -254 -204 -150 -196 -60C-190 10 -160 50 -128 62L-60 0L60 -100Z', b, s, [12, -8], { k: .7 });
  const t = el(g, 'g'), d = 'M110 -90C92 -132 58 -148 16 -140C-38 -128 -80 -88 -94 -34C-102 -4 -112 18 -120 32C-160 22 -198 -20 -200 -80C-202 -196 -122 -276 -18 -276C74 -276 128 -206 130 -106C132 -66 128 -32 122 -6C122 -40 118 -66 110 -90Z'; corpo(t, d, b, s, [18, -13], { k: .85 }); p.luz.push(luzAlta(t, d)); const q = recorte(t, d);
  riscos(q, [[[104, -96], [92, -132], [60, -158]], [[118, -76], [118, -130], [92, -172]], [[-14, -132], [-70, -128], [-128, -92], [-172, -34]], [[-50, -112], [-104, -88], [-150, -20]], [[-78, -72], [-112, -52], [-140, 10]], [[-150, -196], [-96, -248], [-20, -264], [52, -250]], [[-120, -204], [-60, -244], [10, -252]]], 6.5, l, { ini: .4, fim: .3, at: { opacity: .8 } });
  const F = 'M133 -154C100 -196 44 -214 -18 -206C-84 -196 -146 -150 -187 -76C-196 -92 -202 -110 -202 -128C-164 -198 -96 -244 -16 -250C54 -252 106 -228 129 -194C133 -182 134 -168 133 -154Z', fx = el(g, 'g'); projeta(q, d, F, [-2, 11], s, { borra: 9, k: .8 });
  // a mecha branca nasce na testa e passa por baixo da faixa
  [[[[26, -138], [-6, -160], [-48, -176], [-100, -178]], 17, '#EADBC6'], [[[8, -138], [-28, -154], [-74, -160], [-128, -148]], 11, '#EADBC6'], [[[18, -139], [-16, -158], [-62, -170], [-112, -166]], 3.6, '#B99A7C']].forEach(([L, w, c]) => pincel(q, L, w, c, { pico: .45, ini: .2, fim: .5 }));
  corpo(fx, F, faixa, TOM[faixa], [15, -11], { k: .85 }); const w = recorte(fx, F); riscos(w, [[[-192, -104], [-128, -184], [-34, -222], [128, -178]], [[-196, -124], [-116, -212], [-10, -238]]], 6, TOM[faixa], { pico: .4 }); pincel(w, [[-184, -90], [-120, -166], [-34, -210], [60, -212], [130, -168]], 4.5, LUZ[faixa], { at: { opacity: .8 } });
  // fios soltos na têmpora
  pincel(g, [[-92, -44], [-80, 4], [-92, 52], [-80, 92]], 12, b, { pico: .4 }); pincel(g, [[-88, -34], [-79, 6], [-88, 44]], 4, l); pincel(g, [[122, -64], [132, -20], [124, 26], [131, 60]], 10, b, { pico: .4 }); g.append(p.orelha);
  p.brinco = el(g, 'g'); corpo(p.brinco, oval(-122, 78, 17), 'laranja', TOM.laranja, [5, -5], { k: .4 }); forma(p.brinco, oval(-117, 72, 5), '#FFC08A');
};
const aventalDe = (cam, av, det) => (g, P, h) => {
  colo(recorte(g, 'M-232 200H160V400L-26 440L-232 400Z'), P, h); const d = 'M-192 304C-232 318 -262 336 -282 366C-298 398 -278 470 -262 560L-252 1000H196L206 620C216 520 226 440 208 396C188 358 160 326 108 304C82 352 30 392 -26 424C-92 394 -160 356 -192 304Z', cx = [-330, 300, 232, 760]; projeta(recorte(g, 'M-232 200H160V400L-26 440L-232 400Z'), TRONCO(h), d, [0, -8], P.f, { borra: 12, k: .6 }); corpo(g, d, cam, TOM[cam], [22, -14], { k: .85, caixa: cx });
  const q = el(g, 'g'), a = 'M-198 470C-110 494 26 494 106 464C126 560 136 700 136 1000H-248C-248 760 -232 560 -198 470Z', zz = recorte(q, d); ['M-196 482L-172 306L-136 320L-160 490Z', 'M70 478L58 330L92 310L108 470Z'].forEach(z => { projeta(zz, d, z, [-7, 5], TOM[cam], { borra: 8, k: .7 }); corpo(zz, z, av, TOM[av], [8, 0], { k: 0 }); }); projeta(zz, d, a, [-8, 2], TOM[cam], { borra: 10, k: .7 }); corpo(q, a, av, TOM[av], [22, -12], { k: .85, caixa: [-252, 456, 140, 760] }); pincel(q, 'M-198 474C-110 498 26 498 106 468', 11, det, { ini: .8, fim: .8 }); vinco(q, [[[-172, 520], [-186, 600], [-190, 690]], [[-120, 530], [-124, 610], [-132, 690]]], TOM[av], 10); corpo(q, coracao(-30, 566, 25), det, TOM[det], [5, -5], { k: .5 });
  corpo(g, 'M-180 274C-214 300 -236 328 -242 362L-166 386L-26 424C-80 386 -136 334 -180 274Z', cam, TOM[cam], [8, -9], { k: .7 }); corpo(g, 'M98 274C136 298 158 324 164 354L88 382L-26 424C22 386 64 334 98 274Z', cam, TOM[cam], [8, -9], { k: .7 });
  g.dataset.meu = g.children.length;
};
Object.assign(BOCA, { tina: [BOCA.larga[0], (g, P, c) => sorriso(el(g, 'g', { transform: 'scale(.82 .76)' }), P, c)] });
ROUPA.aventalTina = aventalDe('roxo', 'creme', 'magenta');
ELENCO.tina = { roupa: 'aventalTina', porte: 1.03, tez: 'mel', macio: 1, pesc: 0, corado: 1.6, batom: ['#A5262C', '#DB4B45'], cabelo: coqueFaixa(FIO.preto, 'ciano'), osso: OSSO.cheio, manga: { cor: 'roxo', barra: 'creme' },
  molde: { y: [-238, -56, 3, 70, 113, 194], x: [1.02, 1.04, 1.08, 1.14, 1.13, 1.06] }, olho: { w: 59, h: 29, incl: 1, dobra: 8, traco: 8, cil: 1, arco: [.86, 1, .8], ri: 'arco', cor: '#5A2A12', fundo: .72 }, a2: [-2, 0], nariz: ['largo', .78], boca: ['tina', .84, .84, -4], sobr: { a: [[30, -37], [5, -47], [-23, -46], [-44, -34]], b: [[-18, -38], [2, -47], [18, -45], [29, -34]], w: 13, cor: '#3A1307' },
  marcas: (g, P, { A, B, N, Q }) => { riscos(g, [[[N[0] - 38, N[1] - 4], [Q[0] - 68, Q[1] - 16], [Q[0] - 70, Q[1] + 10]]], 4.4, P.s); riscos(g, [[[A[0] - 36, A[1] + 4], [A[0] - 48, A[1] + 1], [A[0] - 58, A[1] + 2]], [[A[0] - 35, A[1] + 11], [A[0] - 47, A[1] + 14], [A[0] - 56, A[1] + 19]]], 4, P.s); } };

/* ------------------------------------------------------------------ mãos e braços (espaço da pessoa; ela olha para a direita e a cena espelha) */
const TI = ELENCO.tina, PT = PELES[TI.tez], UNHA = 'laranja', dedo = fazDedo(PT, COR[UNHA], 8), D = (g, L, w, o) => dedo(G1(g), L, w, o);
const nos = (g, L, o = .75) => L.forEach(([a, b, c = 0]) => pincel(G1(g, { transform: `translate(${a} ${b}) rotate(${c})` }), [[-8, 4], [0, -2], [8, 4]], 3.4, PT.s, { at: { opacity: o } }));
const punho = g => recorte(g, `M0 -200H400V200H0Z${oval(0, 0, 25)}`);
// mão pousada no tampo: punho em (0, 0), antebraço chega pela esquerda, dedos para a direita
function pousada(pai) {
  const g = G1(pai); D(g, [[38, -20], [66, -42], [92, -50], [118, -46]], [36, 33, 28, 21], { junta: .6 });
  const d = suave([[-60, -25], [-10, -26], [46, -38], [78, -30], [96, -4], [92, 24], [66, 38], [30, 35], [-10, 26], [-60, 25]]); corpo(punho(g), d, PT.b, PT.s, [9, -10], { k: .8, luz: .5 });
  D(g, [[78, -14], [112, -12], [140, 0], [158, 20]], [33, 32, 29, 22]); D(g, [[72, 4], [106, 10], [132, 24], [148, 44]], [34, 33, 30, 23]); D(g, [[58, 20], [88, 30], [110, 44], [122, 60]], [33, 32, 29, 22]); D(g, [[38, 28], [62, 42], [78, 54], [88, 68]], [29, 28, 25, 19]);
  [[70, -13, 17], [64, 4, 17], [50, 19, 16], [32, 26, 14]].forEach(([a, b, r]) => forma(g, oval(a, b, r + 4, r), PT.b)); nos(g, [[80, -16, 18], [76, 3, 26], [60, 19, 34], [40, 29, 42]]);   return g;
}
// mão aberta, dedos juntos: a do aplauso. Punho em (0, 0), dedos para a direita
function aberta(pai) {
  const g = G1(pai); [[[[74, -24], [116, -34], [158, -36], [196, -30]], [29, 27, 24, 17]], [[[78, -10], [126, -16], [176, -17], [218, -11]], [30, 28, 25, 18]], [[[76, 6], [124, 5], [172, 6], [210, 11]], [30, 28, 25, 18]]].forEach(([L, w]) => D(g, L, w));
  const d = suave([[-60, -25], [-10, -26], [44, -39], [80, -35], [94, -8], [92, 18], [66, 34], [30, 34], [-10, 26], [-60, 25]]); corpo(punho(g), d, PT.b, PT.s, [9, -10], { k: .8, luz: .5 });
  D(g, [[64, 21], [104, 25], [142, 29], [172, 34]], [28, 26, 23, 16]); [[76, -20, 14], [80, -5, 14], [78, 9, 14], [62, 20, 14]].forEach(([a, b, r]) => forma(g, oval(a, b, r + 3, r), PT.b)); nos(g, [[82, -21, 84], [86, -6, 88], [84, 9, 92], [70, 22, 98]], .7);
  return g;
}
// mão que solta: abre em leque. u = 0,45 no meio do gesto (dedos ainda dobrados), 1 com a mão toda aberta. Punho em (0, 0), dedos para a direita
function soltando(pai, u) {
  const g = G1(pai), leque = (x, y, ang, L, w, dobra) => { const a = ang * entre(.35, 1, u) / 57.2958, k = L * entre(.62, 1, u), c = dobra * (1 - u) / 57.2958, P = [[x, y]]; [.36, .7, 1].forEach((q, i) => { const b = a + c * (i + 1) * .5, d = k * [.36, .34, .3][i]; P.push([P[i][0] + d * Math.cos(b), P[i][1] + d * Math.sin(b)]); }); D(g, P, w); };
  leque(12, -20, -62, 104, [36, 33, 28, 21], 40);
  leque(76, -24, -25, 128, [29, 27, 24, 17], 60); leque(80, -9, -8, 146, [30, 28, 25, 18], 60); leque(78, 7, 8, 138, [30, 28, 25, 18], 58);
  const d = suave([[-60, -25], [-10, -26], [22, -38], [56, -42], [82, -36], [95, -8], [92, 18], [66, 34], [30, 34], [-10, 26], [-60, 25]]); corpo(punho(g), d, PT.b, PT.s, [9, -10], { k: .8, luz: .5 });
  leque(66, 21, 25, 112, [28, 26, 23, 16], 54); [[77, -21, 14], [81, -5, 14], [78, 9, 14], [64, 21, 14]].forEach(([a, b, r]) => forma(g, oval(a, b, r + 3, r), PT.b)); nos(g, [[82, -23, 70], [87, -7, 84], [84, 9, 96], [71, 23, 112]], .7); return g;
}
// mão que segura, sem antebraço: devolve onde fica o punho, para o braço encostar
function segurando(pai, objeto, { rot = 0, vira = 1, k = .94, ...o } = {}) {
  const g = G1(pai, { transform: `rotate(${rot}) scale(${vira} 1)` }), m = segura(g, TI, 0, 0, objeto, { unha: UNHA, k, ate: 999, w: .92, ...o }); m.firstChild.remove(); const a = rot * Math.PI / 180, x = -104 * k * vira, y = 78 * k; return { g, W: [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)] };
}
// braço de duas peças: ombro preso; o cotovelo sai da conta e, quando o antebraço ficaria íngreme demais, o cotovelo sobe na direção de quem olha
function braco(costas, frenteG, { L1, L2, lado = 1, w, ate = .2, dobra }) {
  const b = bracoA(costas, [0, 0], [L1, 0], [L1 + L2, 0], { tez: TI.tez, manga: 'roxo', ate, w, luz: [12, -11] }); frenteG.append(b.ant);
  return { ...b, poe(O, M, E, ke = 0) {
    const dx = M[0] - O[0], dy = M[1] - O[1], R = Math.hypot(dx, dy), dd = Math.min(L1 + L2 - 2, Math.max(Math.abs(L1 - L2) + 2, R)), a = Math.atan2(dy, dx), c = Math.acos(lim((L1 * L1 + dd * dd - L2 * L2) / (2 * L1 * dd), -1, 1)); let C = [O[0] + L1 * Math.cos(a + lado * c), O[1] + L1 * Math.sin(a + lado * c)];
    // direção do punho para o cotovelo, sem salto: perto do ombro o cotovelo fica embaixo da mão; longe, atrás dela
    if (dobra) { let i = Math.atan2(C[1] - M[1], C[0] - M[0]) * 57.2958; i = ((i + 90) % 360 + 360) % 360 - 90; const m = entre(84, 150, suaviza(rampa(M[0], -210, 150))); if (i < m) C = [M[0] + L2 * Math.cos(m / 57.2958), M[1] + L2 * Math.sin(m / 57.2958)]; if (C[0] < -300 && C[1] < 700) C[0] = -300 + .22 * (C[0] + 300); }
    if (E && ke) C = [entre(C[0], E[0], ke), entre(C[1], E[1], ke)];
    const p = (e, A, Z, L) => { const x = Z[0] - A[0], y = Z[1] - A[1]; tr(e, `translate(${f(A[0])} ${f(A[1])}) rotate(${(Math.atan2(y, x) * 57.2958).toFixed(2)}) scale(${(Math.hypot(x, y) / L).toFixed(4)} 1)`); }; p(b.sup, O, C, L1); p(b.ant, C, M, L2); return Math.atan2(M[1] - C[1], M[0] - C[0]) * 57.2958;
  } };
}
// a espátula: cabo de madeira na mão, lâmina reta por baixo da camada. A mão fica em (0, 0)
const LAM = [100, 60];
function espatula(pai) {
  const g = G1(pai); corpo(g, 'M80 40C92 58 104 64 128 64H372C388 64 388 76 372 76H122C98 76 82 66 68 50Z', '#F3DDBB', '#C9A680', [4, -5], { k: .7 }); pincel(g, [[126, 67], [240, 67], [366, 67]], 3, '#FFFFFF', { at: { opacity: .8 } });
  const m = segurando(g, q => { corpo(q, 'M-13 74C-16 90 16 90 13 74L10 -92C8 -108 -8 -108 -10 -92Z', 'marrom', TOM.marrom, [5, -3], { k: .8 }); corpo(q, redondo(-9, -118, 18, 26, 5), '#F3DDBB', '#C9A680', [4, -3], { k: .6 }); }, { rot: 122, vira: -1 }); return { g, W: m.W };
}

/* ------------------------------------------------------------------ o bolo */
const RX = 165, RY = 24, CORES = ['choco', 'magenta', 'ciano', 'laranja', 'roxo'], frentE = (x, r = RX, b = RY) => b * Math.sqrt(Math.max(0, 1 - (x / r) ** 2)), arco2 = (y, h, a = RX, b = RY) => `M${-a} ${f(y)}A${a} ${b} 0 0 0 ${a} ${f(y)}V${f(y + h)}A${a} ${b} 0 0 1 ${-a} ${f(y + h)}Z`;
// uma camada: massa na cor, creme por cima escorrendo de leve. O pé fica em (0, 0)
function camada(g, i, h) {
  const c = CORES[i % 5], r = sorte(31 + i * 7), d = arco2(-h, h); corpo(g, d, c, TOM[c], [-26, 0], { k: .95, ate: 2.5 }); const q = recorte(g, d);
  for (let n = 0; n < 16; n++) { const x = -150 + r() * 300, y = -h + frentE(x) + 16 + r() * (h - 20); forma(q, oval(x, y, 2.6 + r() * 2.8, 1.8 + r() * 1.4), TOM[c], { opacity: .8 }); }
  // escorrido em U: gotas largas e redondas, com trechos lisos entre elas
  const P = [[-RX, -h - 1], [-RX * .99, -h + 7]], n = 6, borda = [0]; for (let j = 0; j < n; j++) borda.push(borda[j] + .75 + r() * .6); for (let j = 0; j < n; j++) { const L = v => -RX * .97 + v / borda[n] * RX * 1.94, x0 = L(borda[j]), x1 = L(borda[j + 1]), x = (x0 + x1) / 2 + (r() - .5) * 8, w = Math.min(34, (x1 - x0) * .56), z = Math.min(h * .6, (j % 2 ? 9 : 19) + r() * 11), y = -h + 7 + frentE(x); P.push([x - w * .85, y - 1], [x - w * .52, y + 3], [x - w * .44, y + z * .6], [x - w * .3, y + z * .92], [x, y + z], [x + w * .3, y + z * .92], [x + w * .44, y + z * .6], [x + w * .52, y + 3], [x + w * .85, y - 1]); } P.push([RX * .99, -h + 7], [RX, -h - 1], [RX * .7, -h - RY * .72], [0, -h - RY], [-RX * .7, -h - RY * .72]);
  const cr = suave(P, true, .85); projeta(q, d, cr, [2, 7], TOM[c], { borra: 5, k: .7 }); corpo(g, cr, 'creme', TOM.creme, [-10, -8], { k: .7 }); forma(g, oval(0, -h - 1, RX * .93, RY * .84), '#FFF9EF');
}
// o acabamento vai em cima da última camada: gotas de creme em volta; no meio, a cereja (ou o lugar da coroa)
function acabamento(g, coroado) {
  const L = Array.from({ length: 12 }, (_, j) => { const a = j / 12 * 6.2832 + .26; return [Math.cos(a) * RX * .8, Math.sin(a) * RY * .7, 23 + 4 * Math.sin(a)]; }).sort((a, b) => a[1] - b[1]); L.filter(p => p[1] <= 0).forEach(p => pingo(g, ...p)); const meio = G1(g); L.filter(p => p[1] > 0).forEach(p => pingo(g, ...p));
  if (!coroado) { pingo(meio, 0, 4, 60); const c = G1(meio, { transform: 'translate(2 -70) scale(1.12)' }); pincel(c, [[2, -14], [10, -40], [30, -56]], 6, 'choco', { ini: .7, fim: .9 }); corpo(c, suave([[-22, -4], [-16, -20], [0, -16], [16, -20], [23, -3], [14, 18], [0, 23], [-15, 17]]), 'magenta', TOM.magenta, [-7, -6], { k: .9 }); forma(c, 'M-13 -8C-12 -14 -7 -15 -4 -13C-8 -10 -10 -6 -11 -1Z', '#FFD3E2'); }
  return meio;
}
// zero acerto não é prato vazio: é um bolinho com a vela acesa
function bolinho(g) {
  const p = 'M-62 -92L-46 0C-20 9 20 9 46 0L62 -92Z'; corpo(g, p, 'ciano', TOM.ciano, [-13, -4], { k: .9 }); const q = recorte(g, p); [-42, -21, 0, 21, 42].forEach(x => pincel(q, [[x * 1.36, -96], [x, 8]], 5, TOM.ciano, { ini: .8, fim: .8 }));
  [['M-76 -92C-84 -122 -52 -132 0 -132C52 -132 84 -122 76 -92C50 -78 -50 -78 -76 -92Z'], ['M-58 -122C-64 -150 -36 -158 2 -158C40 -158 62 -148 56 -122C36 -110 -38 -110 -58 -122Z'], ['M-36 -150C-40 -176 -14 -186 6 -196C14 -184 40 -174 34 -150C20 -141 -22 -141 -36 -150Z']].forEach(([d]) => corpo(g, d, 'creme', TOM.creme, [-11, -9], { k: .85 }));
  const r = sorte(8); for (let i = 0; i < 15; i++) { const a = -1 + r() * 2, y = -96 - r() * 70, x = a * (70 - (-92 - y) * .55); forma(g, `M${f(x - 5)} ${f(y)}L${f(x + 5)} ${f(y + 3)}`, 'none', { stroke: COR[['magenta', 'ciano', 'laranja', 'roxo'][i % 4]], 'stroke-width': 5, 'stroke-linecap': 'round' }); }
  corpo(g, redondo(-8, -272, 17, 86, 4), 'magenta', TOM.magenta, [-5, 0], { k: .8 }); const v = recorte(g, redondo(-8, -272, 17, 86, 4)); [-262, -238, -214].forEach(y => pincel(v, [[-12, y + 14], [12, y]], 8, 'creme', { ini: 1, fim: 1 })); pincel(g, [[0, -270], [1, -284]], 4, 'choco', { ini: 1, fim: 1 });
  const ch = G1(g, { transform: 'translate(1 -278)' }), fg = G1(ch); forma(fg, 'M0 4C-17 0 -20 -20 -10 -36C-5 -45 0 -52 1 -64C12 -50 20 -36 18 -18C17 -5 10 3 0 4Z', 'laranja'); forma(fg, 'M0 1C-9 -2 -10 -13 -4 -23C0 -29 2 -33 2 -39C9 -29 11 -20 9 -10C8 -3 5 1 0 1Z', '#FFF3DC'); return { ch, fg };
}

/* ------------------------------------------------------------------ a cena */
const POS = POS_BOLO, ALTA = 48; // altura de cada camada: dez cabem abaixo do rosto dela
// caminho no tempo: passa por todos os pontos sem quina; o 4º valor 1 = para ali
const trilho = K => t => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], d = b[0] - a[0], u = lim((t - a[0]) / d, 0, 1), v = (p, c, n, j) => !p || !n || c[3] ? 0 : (n[j] - p[j]) / (n[0] - p[0]), u2 = u * u, u3 = u2 * u; return [1, 2].map(j => (2 * u3 - 3 * u2 + 1) * a[j] + (u3 - 2 * u2 + u) * d * v(K[i - 1], a, b, j) + (3 * u2 - 2 * u3) * b[j] + (u3 - u2) * d * v(a, b, K[i + 2], j)); };
function balcao(pai) {
  const { atras: A, tampo: F } = POS, lado = G1(pai), cheio = G1(pai), pano = G1(pai), X = -812;
  const frenteB = (g, x0, y1, canto) => { const d = canto ? `M${X + 26} ${F}H3000V${y1}H${X + 26}Z` : ret(-3000, F, 6000, y1 - F); forma(g, d, TOM.magenta); const q = recorte(g, d); for (let x = -3000; x < 3000; x += 34) if (x > x0) { pincel(q, [[x, F - 10], [x, y1 + 10]], 7, '#A80349', { ini: 1, fim: 1 }); } grao(q, d, '#7E0236', (x, y) => .85 * rampa(y, F + 62, F), { r: 1, caixa: [Math.max(-1300, x0), F, 1100, F + 70] }); };
  frenteB(lado, X + 40, 2400, 1); const t = `M${X + 70} ${A}H3000V${F}H${X + 70}C${X - 24} ${F} ${X - 24} ${A} ${X + 70} ${A}Z`; forma(lado, `M${X + 70} ${A + 14}H3000V${F + 16}H${X + 70}C${X - 24} ${F + 16} ${X - 24} ${A + 14} ${X + 70} ${A + 14}Z`, '#D9055C'); forma(lado, t, 'magenta'); grao(lado, t, LUZ.magenta, (x, y) => .5 * rampa(y, A + 60, A), { r: 1, caixa: [X - 30, A, 1100, A + 62] });
  [[cheio, 1500], [pano, F + 128]].forEach(([g, y1]) => { if (g === pano) { forma(g, ret(-3000, F, 6000, 1400), 'amarelo'); forma(g, barrado(F + 94, 13, 40) + `V${F}H-3040Z`, TOM.magenta); grao(g, ret(-1300, F, 2400, 70), '#7E0236', (x, y) => .85 * rampa(y, F + 62, F), { r: 1, caixa: [-1300, F, 1100, F + 70] }); el(g, 'path', { d: barrado(F + 62, 13, 40), fill: 'none', stroke: COR.creme, 'stroke-width': 6 }); } else frenteB(g, -3000, y1); forma(g, ret(-3000, A, 6000, F + 14 - A), '#D9055C'); forma(g, ret(-3000, A, 6000, F - A), 'magenta'); grao(g, ret(-1300, A, 2400, 62), LUZ.magenta, (x, y) => .5 * rampa(y, A + 60, A), { r: 1, caixa: [-1300, A, 1100, A + 62] }); });
  return m => { mostra(lado, m === 'lado'); mostra(cheio, m === 'pe'); mostra(pano, m === 'cima'); };
}
function cadeira(pai) {
  const g = G1(pai), L = (d, o = [-10, -8]) => corpo(g, d, 'laranja', TOM.laranja, o, { k: .85, caixa: [-270, 250, 290, 700] });
  L('M-236 470C-120 446 140 446 256 470V524C140 500 -120 500 -236 524Z'); L('M-240 322C-120 286 140 286 260 322V398C140 364 -120 364 -240 398Z', [-10, -9]);
  [[-252, 1], [230, 1]].forEach(([x]) => { L(`M${x} 1000V318C${x - 4} 286 ${x + 46} 286 ${x + 42} 318V1000Z`, [-9, -4]); corpo(g, oval(x + 21, 284, 23, 21), 'laranja', TOM.laranja, [-7, -6], { k: .8 }); }); return g;
}
/* O jogo de Curiosidades: ela espera com a mão no balcão; acertou, traz uma camada; errou, faz que não; no fim, reage à altura.
   A página manda por valor({ certas, erradas, fim }). O tempo da tela é t >= 1000; abaixo disso é o ensaio, que mostra tudo o que pode
   aparecer, para o palco preparar as peças. `n` e `fim` na consulta = já começa assim (imagem parada, estudo). */
CENAS.bolo = (svg, qs) => {
  const faixa = qs.get('faixa') === '1', VI = { x: 0, y: 0, W: 1000, H: 1000 }, B = {}, fundo = G1(svg), cam = G1(svg); let troca = () => {};
  function tamanho(w, h) { const q = 1000 / Math.sqrt(w * h), P = quadroBolo(w, h, faixa), { s, cx: x, cy: y } = P; VI.W = w * q; VI.H = h * q; Object.assign(B, { P, d: (w - x) / s, px: 1 / s }); tr(cam, `translate(${f(x * q)} ${f(y * q)}) scale(${(s * q).toFixed(4)})`); troca(P.modo); }
  tamanho(svg.clientWidth || 1440, svg.clientHeight || 810); fino(B.px);
  forma(fundo, ret(-200, -200, 4000, 4000), 'amarelo');
  const disco = G1(cam, { transform: 'translate(-150 120)' }); { const d = selo(0, 0, 468, 40); corpo(disco, d, 'creme', TOM.creme, [-22, -18], { k: .55 }); }
  const cad = cadeira(cam);
  // ela
  const longe = G1(cam, { transform: 'scale(-1 1)' }), tina = pessoa(cam, 'tina', { x: 0, y: 0, k: 1, vira: 1 }); { const v = tina.G.roupa.firstChild, n = +v.dataset.meu; while (v.children.length > n) v.lastChild.remove(); } /* a roupa padrão traz um braço parado; aqui os dois são articulados */ tina.G.tronco.dataset.ate = POS.atras + 30; troca = balcao(cam); troca(B.P.modo);
  const pe = G1(cam, { transform: `translate(${-POS.cx} 0)` }), kB = .69; naEscala(kB, () => boleira(G1(pe, { transform: `translate(0 ${POS.base + 122 * kB}) scale(${kB})` })));
  const corte1 = `M-2000 -2000H2000V${POS.atras}H-2000Z`, espelho = () => janela(G1(cam, { transform: 'scale(-1 1)' }), corte1), jan = espelho(), jl = espelho();
  const perto = braco(jan.g, jan.g, { L1: 290, L2: 284, w: [130, 106, 82, 60], ate: .2, dobra: 1 }), afast = braco(longe, jl.g, { L1: 250, L2: 172, lado: -1, w: [118, 100, 80, 58], ate: .34 });
  const mE = G1(jan.g), esp = espatula(mE), mP = G1(jan.g); pousada(mP); const gA = G1(jan.g), mC = G1(jan.g), mF = G1(null), gB = G1(jl.g); aberta(gA); aberta(gB); mF.append(segurando(mC, () => {}, { gesto: 'pinca' }).g.children[2]); const mS = [.45, 1].map(u => { const g = G1(jan.g); soltando(g, u); return g; });
  // as dez camadas, os dois acabamentos (com a cereja; com lugar para a coroa) e o bolinho de quem não acertou nenhuma
  const bolo = janela(G1(cam), corte1).g, CA = Array.from({ length: 10 }, (_, i) => { const g = G1(bolo), r = sorte(70 + i); camada(g, i, ALTA); return { g, dx: i ? (r() - .5) * 11 : 0, giro: i ? (r() - .5) * .9 : 0 }; });
  const topos = [false, true].map(coroado => { const g = G1(bolo); acabamento(g, coroado); return g; }), gz = G1(bolo), zero = bolinho(G1(gz, { transform: 'scale(1.12)' }));
  const est = estalo(cam, -POS.cx, POS.base - 540, 150, 14, ['magenta', 'laranja', 'ciano']), coro = G1(janela(G1(cam), corte1).g); coroa(coro); espelho().g.append(mF);
  const cafe = G1(cam); mostra(cafe, faixa); const fumo = vapor(cafe, 385, 664, 92); xicara(cafe, 392, 706, .62, 'ciano', { pires: 1 });
  const sobr = [...tina.p.sobr.children], OMB = [-250, 410], OML = [156, 400];

  /* a vez de agora: `de` camadas já no bolo, uma a caminho se `traz`, e a reação do fim (`nivel` 0 a 3; -1 = ainda no jogo) */
  const H = (x, y) => [x - (LAM[0] + RX + 12), y - LAM[1] - 4], SAI = .14, POUSA = SAI + .74; let nivel, de, traz, some, R0, total, mao, cT, cAlvo, palmas, KC;
  function arma(quantas, vem, n = -1) {
    [de, traz, nivel] = [quantas, vem, n]; const alvo = POS.base - ALTA * de, fundoE = 760 + ALTA, a = SAI, b = POUSA; some = traz ? b + .56 : 0; R0 = some + (nivel === 3 ? 0 : .1); total = ALTA * (de + (traz ? 1 : 0));
    const K = [[0, ...H(200, 900), 1]]; if (traz) K.push([a, ...H(222, fundoE), 1], [a + (b - a) * .44, ...H(222, entre(fundoE, alvo - 64, .84))], [a + (b - a) * .6, ...H(300, alvo - 78)], [b - .13, ...H(POS.cx - 6, alvo - 30)], [b, ...H(POS.cx, alvo), 1], [b + .07, ...H(POS.cx, alvo), 1], [b + .25, ...H(POS.cx - 330, alvo - 6)]); K.push([some + .01, ...H(200, 900), 1], [some + 9, ...H(200, 900), 1]); mao = trilho(K);
    // coroa: sai da mão, dá uma volta no ar e assenta
    cT = { solta: some + .74, cai: some + 1.42 }; cAlvo = [-POS.cx, POS.base - total - 6]; palmas = cT.cai + .34;
    KC = trilho([[some, -60, 860, 1], [some + .42, 120, 420, 1], [some + .58, 104, 462, 1], [some + .76, 190, 300], [some + .92, 214, 268, 1], [some + 1.3, 60, 560], [some + 1.42, 20, 700, 1]]);
  }
  /* t = o tempo da vez; T = a respiração; `nao` = há quanto tempo ela soube do erro; `cai` = há quanto tempo o acabamento desce */
  function pose(t, T, { nao = -1, cai = -1 } = {}) {
    const k0 = nivel === 0 ? suaviza(rampa(t, R0 + .5, R0 + 1.05)) : 0, senta = 58 * k0 + (nivel === 0 && t > R0 + .95 ? 9 * Math.exp(-6 * (t - R0 - .95)) * Math.sin(16 * (t - R0 - .95)) : 0), resp = Math.sin(T * 1.7) * 2.2, noAr = nivel === 3;
    const h0 = mao(t), hc = noAr ? KC(t) : null, usaE = traz && t < some, alca = usaE ? suaviza(rampa(h0[0], 80, 300)) : 0, baixa = usaE ? suaviza(rampa(h0[1], 560, 800)) * suaviza(rampa(t, 0, .1)) : hc ? suaviza(rampa(hc[1] * (t < palmas - .3 ? 1 : 0), 560, 800)) : traz ? 1 - suaviza(rampa(t, some, some + .4)) : 0;
    const fica = suaviza(rampa(t, some, some + .4)), bom = traz ? suaviza(rampa(t, POUSA, POUSA + .16)) * (1 - suaviza(rampa(t, some + .7, some + 1))) : 0, dy = senta + baixa * 15 - alca * 7 + resp * .6, rot = 2.4 * alca + (noAr ? -3 * Math.sin(Math.PI * rampa(t, some + .4, cT.solta)) + 2.2 * Math.sin(Math.PI * rampa(t, cT.solta - .05, cT.solta + .4)) : 0) + (nivel === 0 ? -1.2 * k0 : nivel === 2 ? -1.6 * suaviza(rampa(t, R0 + .4, R0 + .9)) : 0);
    const pt = ([x, y]) => { const a = rot * Math.PI / 180, X = x + 60, Y = y - 700; return [-60 + X * Math.cos(a) - Y * Math.sin(a), 700 + X * Math.sin(a) + Y * Math.cos(a) + dy]; }, O = pt(OMB);
    // rosto
    const olhaAlto = nivel === 2 ? suaviza(rampa(t, R0 + .1, R0 + .9)) : 0, sorri = noAr && t > palmas - .1, aberto = (nivel === 1 && t > R0 + 1.6) || (bom > .5 && traz); let cab = 1.5 * alca + 3 * baixa + Math.sin(T * 1.1) * .5 - (usaE ? 7 * suaviza(rampa(h0[1], 380, 260)) * (1 - suaviza(rampa(h0[0], 60, 250))) : 0), ir = [5 * Math.max(alca, .5), usaE ? lim((h0[1] - 300) / 60, -4, 5) : 0], so = -4 * alca, olho = 'aberto';
    if (nivel === -1) { const olha = Math.sin(T * .55) > .3 && !traz ? 1 : 0; ir = [entre(ir[0], -4, Math.max(bom, olha)), ir[1] * (1 - bom)]; cab -= 2.6 * bom; so -= 3 * bom; }
    if (nao >= 0 && nao < 1.15) { const e = Math.sin(Math.PI * nao / 1.15); cab += 8 * e * Math.sin(nao * 11); so += 5 * e; ir = [entre(ir[0], -4, e), 2 * e]; if (nao > .22 && nao < .72) olho = 'fechado'; }
    if (nivel === 0) { const c = suaviza(rampa(t, R0 + 1.25, R0 + 1.6)); cab += 3 * k0 * (1 - c) - 4.5 * c; ir = [entre(5, -5, c), entre(4, 1, c) * fica]; so = entre(so, -4, c); }
    if (nivel === 1) { const u = t - R0 - .35, a = u > 0 && u < 1.25 ? Math.sin(u / 1.25 * Math.PI * 4 - Math.PI / 2) * .5 + .5 : 0; cab += 8 * a * (u < .63 ? 1 : .7); if (a > .45) olho = 'fechado'; const c = suaviza(rampa(t, R0 + 1.55, R0 + 1.8)); ir = [entre(5, -5, c), entre(2, 1, c) * fica]; cab -= 3 * c; so = entre(so, -4, c); }
    if (nivel === 2) { cab += entre(0, -5, olhaAlto) + 4 * fica * (1 - olhaAlto); ir = [6, entre(4, lim((POS.base - total - 60) / 90, -1, 3), olhaAlto) * fica]; so = entre(so, -5, suaviza(rampa(t, R0 + .55, R0 + .8))); }
    if (noAr) { const u = rampa(t, some + .3, cT.solta + .3), v = rampa(t, cT.cai - .25, cT.cai + .1); cab += -8 * suaviza(u) * (1 - .8 * suaviza(v)); ir = [6, -5 * u + 4 * v]; so = -10 * suaviza(u) * (1 - .6 * v); }
    tina.vivo(T % 5.3, { cab, dy, rot, ir, so, olho, abre: 1, ri: sorri ? 1 : 0, solto: Math.sin(T * 2.2) * .5 }, 1.9, 4.4); mostra(tina.p.boca, !sorri && !aberto); mostra(tina.p.riso, sorri || aberto); sobr[0] && tr(sobr[0], `translate(0 ${f(nivel === 2 ? -17 * suaviza(rampa(t, R0 + .6, R0 + .85)) : 0)}) rotate(${f(nivel === 2 ? 4 * suaviza(rampa(t, R0 + .6, R0 + .85)) : 0)})`);
    // mão de trabalho
    const pousa = !noAr && !usaE; mostra(mE, usaE); mostra(mP, pousa);
    if (usaE) { tr(mE, `translate(${f(h0[0])} ${f(h0[1])})`); perto.poe(O, [h0[0] + esp.W[0], h0[1] + esp.W[1]]); jan.abre(corte1); }
    if (pousa) { const chega = nivel < 0 ? t : 9e9, land = suaviza(rampa(chega, some + .12, some + .62)), alvo = [44, nivel ? 672 : 676], u = rampa(chega, some, some + .62), w = [entre(-70, alvo[0], suaviza(rampa(u, 0, .7))), u < .62 ? entre(900, 560, suaviza(u / .62)) : entre(560, alvo[1], ((u - .62) / .38) ** 2)], tapa = nivel === 1 ? Math.max(0, Math.sin(rampa(t, R0 + .85, R0 + 1.6) * Math.PI * 4)) : 0; w[1] -= tapa * 7; const ang = perto.poe(O, w, [-268, nivel ? 684 : 686], land * rampa(u, .6, 1)); tr(mP, `translate(${f(w[0])} ${f(w[1])}) rotate(${f(entre(Math.max(-60, ang), -5, suaviza(rampa(u, .5, 1))) - tapa * 6)})`); jan.abre(`M-2000 -2000H2000V${f(entre(POS.atras, 1100, suaviza(rampa(u, .56, .8))))}H-2000Z`); }
    // coroa e palmas
    const bate = noAr ? suaviza(rampa(t, palmas - .38, palmas)) : 0, comC = noAr && t < some + 1.42, fecha = comC && t < cT.solta - .03, meio = t < cT.solta + .06; let af = [200, 880];
    mostra(mC, fecha); mostra(mF, fecha); mS.forEach((g, i) => mostra(g, comC && !fecha && meio === !i)); mostra(gA, noAr && !comC); mostra(gB, noAr && !comC); mostra(coro, noAr);
    if (noAr) {
      jan.abre(corte1); if (comC) { [mC, mF].forEach(e => tr(e, `translate(${f(hc[0])} ${f(hc[1])}) rotate(-14)`)); const a = -14 * Math.PI / 180, W = [-97.8, 73.3], P = [hc[0] + W[0] * Math.cos(a) - W[1] * Math.sin(a), hc[1] + W[0] * Math.sin(a) + W[1] * Math.cos(a)]; perto.poe(O, P); mS.forEach(e => tr(e, `translate(${f(P[0])} ${f(P[1])}) rotate(${f(entre(-46, -24, suaviza(rampa(t, cT.solta, cT.solta + .22))) + 26 * suaviza(rampa(t, cT.solta + .3, some + 1.4)))})`)); }
      const u = rampa(t, cT.solta, cT.cai), sai = KC(cT.solta), x0 = -(sai[0] + 97), y0 = sai[1] + 6; let x, y, g, sx = 1, sy = 1; if (t < cT.solta) { x = -(hc[0] + 97); y = hc[1] + 6; g = 12; } else if (u < 1) { x = entre(x0, cAlvo[0], u); y = entre(y0, cAlvo[1], u) - 4 * 215 * u * (1 - u); g = 12 - 372 * suaviza(u); } else { const v = t - cT.cai, q = pend(t, cT.cai, .2, 15, 5.5); x = cAlvo[0]; y = cAlvo[1]; g = pend(t, cT.cai, 7, 13, 4.6); sy = 1 - q; sx = 1 + q * .6; } tr(coro, `translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${(1.62 * sx).toFixed(3)} ${(1.62 * sy).toFixed(3)})`);
      if (!comC) { // palmas: quatro, cada vez mais leves
        const v = t - palmas, ab = v < 0 ? 1 : v < 1.36 ? (1 - Math.cos(v / .34 * 6.2832)) / 2 * (1 - v / 1.7) : 0, dist = v < 0 ? entre(1, 0, suaviza(rampa(v, -.18, 0))) : ab, sobe = entre(250, 0, bate), cx = 74, wA = [cx - 122 - 46 * dist, 586 + sobe + 8 * dist], wB = [cx + 120 + 44 * dist, 582 + sobe + 8 * dist]; perto.poe(O, wA, [-262, 700 + sobe], bate); af = wB; tr(gA, `translate(${f(wA[0])} ${f(wA[1])}) rotate(${f(-50 - 7 * dist)}) scale(.96)`); tr(gB, `translate(${f(wB[0])} ${f(wB[1])}) rotate(${f(-130 + 7 * dist)}) scale(.96 -.96)`);
      }
    }
    est(noAr ? rampa(t, cT.cai, cT.cai + .55) : 0); afast.poe(pt(OML), af, [330, 672 + (1 - bate) * 200], bate);
    // camadas: presa à espátula até pousar; o bolo amassa e volta a cada pouso
    fumo(T, 1); const chao = cai < 0 ? 1 : rampa(cai, 0, .42) ** 2, am = (traz ? pend(t, POUSA, .03, 15, 6.5) : 0) + (cai > .42 ? pend(cai, .42, .026, 15, 6.5) : 0), q = 1 - am;
    CA.forEach((c, i) => { const leva = traz && i === de; mostra(c.g, i < de || (leva && t > SAI - .02));
      if (leva && t < POUSA) { const [mx, my] = h0, vel = (mao(t + .02)[0] - mao(t - .02)[0]) / .04; tr(c.g, `translate(${f(-(mx + LAM[0] + RX + 12) + c.dx * .4)} ${f(my + LAM[1] + 4)}) rotate(${f(lim(vel / 900, -1, 1) * 1.2)})`); return; }
      const m = traz ? pend(t, POUSA, 1.35, 11, 5) * (i + 1) / 6 : 0; tr(c.g, `translate(${f(-POS.cx + c.dx + m * 5)} ${f(POS.base - i * ALTA * q)}) rotate(${f(c.giro + m * .5)}) scale(${(1 + am * .35).toFixed(4)} ${q.toFixed(4)})`); });
    // no fim: a cereja cai no bolo; sem camada, desce um bolinho com vela
    topos.forEach((g, i) => { mostra(g, nivel >= 0 && total > 0 && (nivel === 3) === Boolean(i)); tr(g, `translate(${f(-POS.cx + (CA[Math.max(0, de - 1)].dx))} ${f(POS.base - total * q - 2 - 620 * (1 - chao))})`); });
    mostra(gz, nivel === 0 && !total); { const v = cai - .42, a = v > 0 ? pend(cai, .42, .12, 15, 6) : 0; tr(gz, `translate(${-POS.cx} ${f(POS.base - 620 * (1 - chao))}) scale(${(1 + a * .5).toFixed(3)} ${(1 - a).toFixed(3)})`); const ac = rampa(cai, .9, 1.15), qz = Math.sin(T * 9) * .05 + Math.sin(T * 14.3) * .035; tr(zero.fg, `scale(${(ac * (1 - qz)).toFixed(3)} ${(ac * (1 + qz * 1.4)).toFixed(3)}) rotate(${f(Math.sin(T * 5.2) * 4)})`); mostra(zero.fg, ac > 0); }
    { const u = nivel === 0 ? rampa(t, R0 - .15, R0 + .45) : 0, x = entre(900, 66, 1 - (1 - u) ** 3) + (nivel === 0 ? pend(t, R0 + .4, 10, 12, 6) : 0); tr(cad, `translate(${f(x)} ${f(senta * .12)})`); mostra(cad, u > 0); }
  }

  /* a fila: cada resposta é uma vez; quem responde depressa vê a Tina correr */
  const DESCE = .24, FIM = [3.4, 2.6, 2.6, 4], nivelDe = n => n <= 3 ? 0 : n <= 6 ? 1 : n <= 9 ? 2 : 3; let k = 0, ditas = { certas: 0, erradas: 0, fim: false }, fila = [], vez = null, ini = 0, zerou = false, clk = 0, emenda = false;
  const quieta = () => { arma(k, false); vez = null; }, dura = v => v.tipo === 'sobe' ? DESCE + some + .62 : v.tipo === 'nao' ? 1.15 : FIM[nivelDe(k)];
  function anda(c) {
    for (;;) {
      const e = c - ini;
      if (vez && vez.tipo === 'sobe' && vez.armou && fila[0]?.tipo === 'sobe' && e >= vez.antes + some) { k++; vez = null; emenda = true; } else if (vez && vez.tipo === 'sobe' && vez.armou && e >= vez.antes + some + .62) { k++; quieta(); } else if (vez && vez.tipo === 'nao' && e >= 1.15) vez = null;
      if (vez || !fila.length) break; vez = { ...fila.shift(), antes: emenda ? 0 : DESCE }; emenda = false; ini = c;
    }
  }
  function vivo(c, T) {
    clk = c; anda(c); const e = c - ini; if (!vez) { pose(some + 9, T); return; }
    if (vez.tipo === 'nao') { pose(some + 9, T, { nao: e }); return; }
    const troca = vez.tipo === 'sobe' || nivelDe(k) === 3;
    if (troca && e < vez.antes) { pose(some + .62 * (1 - e / vez.antes), T); return; }
    if (!vez.armou) { vez.armou = 1; if (vez.tipo === 'sobe') arma(k, true); else arma(k, false, nivelDe(k)); }
    if (vez.tipo === 'sobe') pose(e - vez.antes, T); else pose(nivel === 3 ? e - vez.antes : e, T, { cai: e });
  }
  // o ensaio: tudo o que pode aparecer, em pedaços curtos [duração, o que fazer]
  const ENSAIO = [[2, (u, T) => { arma(0, true); pose(u, T); }], [2, (u, T) => { arma(9, true); pose(u, T); }], [3.6, (u, T) => { arma(10, false, 3); pose(u, T, { cai: u }); }], [1.6, (u, T) => { arma(3, false, 0); pose(u + .1, T, { cai: u }); }], [1.4, (u, T) => { arma(0, false, 0); pose(9, T, { cai: u }); }], [1, (u, T) => { arma(5, false, 1); pose(u * 2.4, T, { cai: u }); }], [.8, (u, T) => { arma(8, false, 2); pose(u * 2, T, { cai: u }); }], [.8, (u, T) => { arma(0, false); pose(9, T, { nao: u * 1.4 }); }]], DUR = ENSAIO.reduce((a, [d]) => a + d, 0) + .013;
  const ensaia = t => { let a = t; for (const [d, faz] of ENSAIO) { if (a < d) { faz(a, t); return; } a -= d; } ENSAIO[0][1](0, 0); };
  arma(0, false);
  const S = {
    V: VI, B, tamanho, DUR, descanso: 14 - 1e9, inicio: () => 1000, pronta() { this.DUR = 1e9; S.aberto = true; arma(k, false, S.ja ?? -1); if (S.ja !== undefined) { vez = { tipo: 'fim', antes: 0, armou: 1 }; ini = -99; } },
    segue: (t, d) => { if (zerou) { zerou = false; return 1000; } return Math.max(1000, t) + d * (fila.length ? 2.1 : 1); },
    falta: () => Boolean(zerou || fila.length || (vez && clk - ini < dura(vez))),
    render(t, T) { if (!S.aberto || (t === T && t < DUR)) { const guarda = [k, vez, ini]; ensaia(t); [k, vez, ini] = guarda; if (S.aberto) rearma(); return; } vivo(t >= 1000 ? t - 1000 : (clk += 60), T); },
    /* `ja` = a cena acabou de nascer e a pessoa já tinha respondido: entra pronta */
    valor(v, T, ja) {
      const n = { certas: v?.certas || 0, erradas: v?.erradas || 0, fim: Boolean(v?.fim) };
      if (ja) { ditas = n; k = Math.min(10, n.certas); if (n.fim) S.ja = nivelDe(k); return; }
      if (n.certas < ditas.certas || n.erradas < ditas.erradas || (ditas.fim && !n.fim)) { k = Math.min(10, n.certas); fila = []; ini = 0; zerou = true; quieta(); } else { for (let i = ditas.certas; i < n.certas; i++) fila.push({ tipo: 'sobe' }); for (let i = ditas.erradas; i < n.erradas; i++) fila.push({ tipo: 'nao' }); if (n.fim && !ditas.fim) fila.push({ tipo: 'fim' }); }
      ditas = n;
    },
  };
  /* refez as peças no meio do jogo (a tela mudou de medida): volta à vez em que estava */
  const rearma = () => { if (!vez || vez.tipo === 'nao') arma(k, false); else if (vez.armou) arma(k, vez.tipo === 'sobe', vez.tipo === 'fim' ? nivelDe(k) : -1); else arma(k, false); };
  const n = qs.get('n'); if (n) S.valor({ certas: +n, erradas: 0, fim: qs.get('fim') === '1' }, 0, true);
  return S;
};
})();
