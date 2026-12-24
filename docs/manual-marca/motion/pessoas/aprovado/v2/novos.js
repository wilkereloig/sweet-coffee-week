// Três personagens novos, na construção escolhida pelo Wilker (24/12): rosto cheio em três quartos, silhueta forte, traço simples e simpático.
// Usa elenco.js e retratos.js; acrescenta cabelo, roupa, ficha e retrato.
const caracol = (g, L, cor, w = 9, sem = 5) => { const q = sorte(sem); L.forEach(([x, y, k = 1]) => pincel(g, [[-21, 10], [-16, -13], [9, -17], [21, 0], [8, 11]], w, cor, { pico: .4, at: { transform: `translate(${x} ${y}) rotate(${f(q() * 110 - 55)}) scale(${k})`, opacity: .8 } })); };
// cachos soltos e volumosos, com argola
const cachosSoltos = c => ({ g, tras, p }) => {
  const [b, s, l] = c, dt = gomos('M-20 -286C110 -286 196 -200 204 -40C214 60 196 196 120 236C60 266 -80 266 -150 250C-250 220 -296 110 -292 -20C-296 -170 -190 -296 -20 -286Z', 58, { raio: .55, varia: .3, semente: 6, fecha: true });
  corpo(tras, dt, b, s, [18, -14], { k: .8 }); cachos(tras, dt, [b, s, l], 58, 6);
  const d = gomos('M116 -88C98 -128 62 -146 20 -142C-34 -134 -72 -98 -86 -50C-98 -10 -96 30 -112 66C-120 106 -118 146 -136 184C-222 190 -286 110 -282 0C-290 -160 -180 -296 -14 -298C116 -296 196 -210 190 -100C194 -50 186 -10 164 24C142 4 134 -50 116 -88Z', 56, { raio: .55, varia: .32, semente: 11, fecha: true });
  p.cabelo = el(g, 'g'); corpo(p.cabelo, d, b, s, [18, -16], { k: .85 }); p.luz.push(luzAlta(p.cabelo, d));
  cachos(p.cabelo, d, c, 58, 11);
  brincoArgola(g, p, -112, 74, 27);
};
// curto, penteado de lado, com têmpora grisalha
const penteado = c => ({ g, tras, p }) => {
  const [b, s, l] = c; corpo(tras, 'M-60 -224C-160 -220 -206 -140 -196 -56C-190 6 -160 46 -124 64L-60 20L40 -160Z', b, s, [12, -8], { k: .7 }); g.append(p.orelha);
  const d = 'M114 -92C100 -118 78 -128 50 -130C10 -128 -40 -118 -70 -92C-90 -66 -94 -20 -104 22C-136 16 -176 -20 -188 -78C-198 -150 -162 -212 -100 -238C-86 -244 -72 -247 -60 -248C-22 -280 52 -288 96 -262C128 -262 160 -232 156 -194C162 -156 142 -116 114 -92Z'; p.cabelo = el(g, 'g'); corpo(p.cabelo, d, b, s, [17, -15], { k: .85 }); p.luz.push(luzAlta(p.cabelo, d)); const q = recorte(p.cabelo, d);
  pincel(q, [[-60, -248], [10, -232], [84, -236], [128, -206]], 9, s, { pico: .4 }); pincel(q, [[-104, -210], [-20, -196], [70, -200], [150, -166]], 10, s, { pico: .45 }); pincel(q, [[-140, -150], [-60, -160], [40, -164], [136, -122]], 9, s, { pico: .45 });
  [[[-30, -262], [30, -262], [92, -244], [132, -208], 5], [[-80, -232], [0, -216], [84, -218], [146, -184], 8], [[-120, -190], [-30, -182], [70, -184], [142, -146], 5], [[-150, -128], [-70, -148], [30, -148], [118, -112], 7], [[-104, -112], [-50, -132], [20, -138], [84, -124], 4], [[-176, -90], [-162, -150], [-130, -196], [-90, -224], 6]].forEach(L => pincel(q, L.slice(0, 4), L[4], l, { pico: .5, at: { opacity: .75 } }));
  grao(q, 'M-200 -90H-80V40H-200Z', '#EFE3D2', (x, y) => .42 * rampa(Math.hypot((x + 122) * .9, (y + 22) * .62), 54, 10), { r: [.9, 2] });
};
const bigode = ([b, s, l]) => (g, r, P, p, F) => {
  grao(recorte(r, F), F, b, (x, y) => .34 * rampa(y + Math.abs(x - 10) * .3, 118, 186), { r: [.8, 1.5] }); r.append(p.boca, p.riso);
  const [x, y] = p.W(59, 104), z = el(r, 'g', { 'data-livre': 1, transform: `translate(${f(x)} ${f(y)})` }), d = 'M2 -12C-14 -20 -40 -12 -54 4C-60 12 -70 14 -78 10C-72 28 -48 32 -28 22C-14 16 -4 12 2 10C10 12 20 17 32 21C48 28 64 24 70 8C62 12 56 10 50 3C38 -12 16 -20 2 -12Z'; corpo(z, d, b, s, [6, -6], { k: .6 }); riscos(z, [[[-4, -6], [-28, 0], [-52, 16]], [[-4, 2], [-20, 10], [-38, 18]], [[8, -5], [30, 0], [48, 14]]], 4, l, { at: { opacity: .7 } });
};
// boné com um coração na frente
const bone = cor => ({ g, tras, p, r, P, F }) => {
  corpo(tras, 'M-60 -200C-150 -190 -196 -130 -190 -50C-184 8 -154 48 -120 70L-60 40Z', P.s, P.f, [10, -6], { k: .6 }); const n = recorte(g, 'M-90 -110C-84 -70 -82 -40 -92 -20L-106 -24L-110 48C-146 56 -186 14 -192 -50V-110Z'); grao(n, 'M-220 -120H-60V70H-220Z', PRETO, (x, y) => 1.3 * rampa(y, 52, -70), { r: [1.2, 3] }); g.append(p.orelha);
  const T = TOM[cor], d = 'M126 -88C70 -112 -30 -108 -96 -76C-128 -62 -160 -52 -194 -46C-210 -120 -176 -210 -90 -244C-20 -268 70 -254 110 -196C130 -164 134 -124 126 -88Z', a = 'M-2 -104C50 -118 104 -112 130 -96C190 -98 246 -80 264 -48C254 -36 236 -34 218 -40C160 -58 110 -62 66 -72C34 -80 4 -88 -2 -104Z';
  projeta(g, F, a, [-4, 20], P.s, { borra: 14 * ESC, k: .9 }); corpo(g, d, cor, T, [18, -13], { k: .85 }); const q = recorte(g, d); riscos(q, [[[-14, -254], [-70, -200], [-104, -80]], [[-6, -256], [50, -210], [70, -110]]], 6, T, { pico: .4 }); corpo(g, oval(-12, -256, 17, 9), cor, T, [4, -4], { k: 0 }); corpo(g, a, cor, T, [8, -9], { k: .8 }); pincel(g, [[8, -104], [60, -108], [124, -92]], 5, T);
  const h = el(g, 'g', { transform: 'translate(34 -166) rotate(-4) scale(1.05)' }); corpo(h, 'M0 26C-34 4 -34 -26 -14 -28C-6 -28 -2 -22 0 -16C4 -22 8 -28 16 -27C34 -24 30 6 0 26Z', 'magenta', TOM.magenta, [4, -5], { k: .4 });
};
const poas = (cor, passo = 58, r = 9) => (c, L, W) => { for (let j = 0, y = -W; y < W; y += passo * .72, j++) for (let x = -W + (j % 2) * passo / 2; x < L + W; x += passo) forma(c, oval(x, y, r), cor); };
Object.assign(ROUPA, {
  blusaCiano(g, P, h) { colo(g, P, h); const d = 'M-214 322C-254 336 -288 352 -314 384C-346 424 -354 490 -358 570L-352 1000H226C240 760 242 600 228 488C218 414 190 356 130 326C84 432 -150 440 -214 322Z', b = 'M-216 320C-150 436 84 430 130 324L146 334C98 456 -164 464 -236 330Z'; projeta(g, TRONCO(h), d, [0, -8], P.f, { borra: 12, k: .6 }); corpo(g, d, 'ciano', TOM.ciano, [22, -14], { k: .85, caixa: [-360, 320, 230, 760] }); vinco(g, [[[-262, 410], [-232, 480], [-240, 570]], [[176, 410], [150, 480], [160, 570]], [[-70, 500], [-50, 570], [-64, 650]]], TOM.ciano, 11); corpo(g, b, 'amarelo', TOM.amarelo, [6, -7], { k: .5 }); },
  camisaRoxa(g, P, h) {
    colo(g, P, h); const d = 'M-192 304C-248 324 -314 334 -356 386C-392 430 -400 500 -404 580L-412 1000H290C296 760 292 600 276 494C264 410 226 344 116 302C90 370 30 420 -22 470C-90 430 -160 370 -192 304Z'; projeta(g, TRONCO(h), d, [0, -8], P.f, { borra: 12, k: .6 }); corpo(g, d, 'roxo', TOM.roxo, [22, -14], { k: .85, caixa: [-414, 296, 292, 760] }); const c = recorte(g, d); poas('amarelo', 74, 8)(el(c, 'g', { transform: 'translate(-60 620)' }), 420, 380); vinco(c, [[[-290, 400], [-262, 470], [-270, 560]], [[210, 400], [190, 470], [200, 560]]], TOM.roxo, 12); pincel(c, [[-22, 470], [-20, 600], [-24, 760]], 6, TOM.roxo, { ini: 1, fim: 1 });
    corpo(g, 'M-186 282C-216 304 -236 330 -242 364L-160 392L-22 470C-84 412 -150 350 -186 282Z', 'roxo', TOM.roxo, [8, -9], { k: .7 }); corpo(g, 'M108 280C140 300 160 326 164 358L92 390L-22 470C30 410 84 350 108 280Z', 'roxo', TOM.roxo, [8, -9], { k: .7 }); [540, 640].forEach(y => { forma(g, oval(0, y, 9), 'creme'); forma(g, oval(2, y - 2, 3.4), TOM.roxo); });
  },
  listrada(g, P, h) { const d = TRONCO(h); corpo(g, d, 'creme', TOM.creme, [20, -14], { k: .8, caixa: [-414, 296, 292, 760] }); const c = recorte(g, d); for (let i = 0; i < 9; i++) pincel(c, [[-430, 392 + i * 58], [-220, 414 + i * 58], [-20, 420 + i * 58], [160, 404 + i * 58], [310, 384 + i * 58]], 24, 'ciano', { ini: 1, fim: 1 }); pincel(g, 'M-184 298C-112 366 60 362 108 296', 20, TOM.ciano, { ini: .8, fim: .8 }); pincel(g, 'M-184 294C-112 360 60 356 108 292', 15, 'ciano', { ini: .8, fim: .8 }); },
});
const OSSO = { cheio: [[92, -158], [112, -100], [118, -54], [115, -14], [124, 26], [125, 74], [109, 126], [88, 172], [60, 202], [24, 209], [-30, 192], [-78, 150], [-106, 92], [-114, 20], [-124, -60], [-104, -160], [-30, -214], [50, -206]], largo: [[92, -158], [112, -100], [118, -54], [113, -16], [124, 26], [127, 74], [116, 126], [98, 172], [66, 202], [22, 210], [-36, 200], [-84, 160], [-108, 96], [-114, 20], [-124, -60], [-104, -160], [-30, -214], [50, -206]] };
Object.assign(ELENCO, {
  // moça de vinte e poucos: cachos soltos, bochecha alta, riso aberto
  solta: { roupa: 'blusaCiano', tez: 'canela', macio: 1, pesc: -4, corado: 1.5, batom: ['#A5262C', '#DB4B45'], cabelo: cachosSoltos(FIO.castanho), osso: OSSO.cheio,
    molde: { y: [-232, -56, 4, 66, 110, 182], x: [1.02, 1.04, 1.07, 1.13, 1.1, .98] }, olho: { w: 62, h: 30, incl: 4, dobra: 7, traco: 9, cil: 1, gato: 8, arco: [.78, 1, .88], ri: 'arco', cor: '#5A2A12', fundo: .72 }, a2: [-2, 0], nariz: ['botao', 1.2], boca: ['farta', .74, .72, -5], sobr: { a: [[30, -36], [4, -47], [-24, -47], [-44, -34]], b: [[-18, -37], [2, -47], [18, -45], [29, -35]], w: 12, cor: '#3A1307' } },
  // homem de quarenta e tantos: bigode, óculos redondos, têmpora grisalha
  bigodudo: { roupa: 'camisaRoxa', porte: 1.06, tez: 'mel', homem: 1, macio: 1, pesc: 4, corado: 1.3, barba: bigode(FIO.preto), cabelo: penteado(FIO.preto), oculos: armacao('magenta', { rx: 46, ry: 43, w: 8 }), osso: OSSO.largo,
    molde: { y: [-228, -56, 0, 68, 116, 198], x: [1.03, 1.04, 1.07, 1.14, 1.16, 1.14] }, olho: { w: 52, h: 26, incl: 0, dobra: 6, traco: 7.5, arco: [.84, 1, .82], ri: 'arco', cor: '#5A2A12', fundo: .72 }, a2: [-3, 0], nariz: ['gota', 1.12], boca: ['miuda', .98, .98, -2], ab: [0, 9], sobr: { a: [[28, -48], [4, -58], [-22, -58], [-42, -46]], b: [[-17, -49], [2, -58], [16, -56], [27, -47]], w: 16 } },
  // rapaz de boné: queixo largo, olho vivo, sorriso fechado de orelha a orelha
  bone: { roupa: 'listrada', porte: .98, tez: 'cacau', homem: 1, macio: 1, pesc: -2, corado: 1.1, barba: null, cabelo: bone('amarelo'), osso: OSSO.largo,
    molde: { y: [-228, -54, 2, 66, 110, 188], x: [1.02, 1.02, 1.05, 1.1, 1.1, 1.06] }, olho: { w: 58, h: 30, incl: 2, dobra: 6, traco: 8, arco: [.8, 1, .86], ri: 'arco', cor: '#4A1C0B', fundo: .72 }, a2: [-2, 0], nariz: ['largo', .86], boca: ['miuda', 1.1, 1.06, -4], sobr: { a: [[29, -33], [5, -42], [-21, -42], [-42, -31]], b: [[-18, -34], [2, -42], [16, -41], [27, -32]], w: 14 } },
});
Object.assign(ELENCO.cacheado, { boca: ['larga', .86, .7, -8] });
Object.assign(RETRATOS, {
  solta: { x: 430, y: 424, k: .98, fundo: 'creme', sol: 'magenta', boca: 'riso', rot: -3, gesto(g, e) { bracoA(g, [-282, 420], [-240, 690], [2, 556], { tez: e.tez, manga: 'ciano', ate: .3, barra: 'amarelo' }); cupcake(el(g, 'g'), 96, 530, .82); maoA(g, 96, 480, { v: -1, m: 50, rot: 2, tez: e.tez, unha: 'amarelo', punho: [92, 92] }); } },
  bigodudo: { vira: 1, y: 404, fundo: 'laranja', sol: 'creme', olhos: 'riso', boca: 'riso', rot: 2, gesto(g, e) { bracoA(g, [-306, 424], [-262, 704], [0, 566], { tez: e.tez, manga: 'roxo', ate: .3, estampa: poas('amarelo', 64, 8) }); caneca(g, 92, 566, .8, 'ciano'); maoA(g, 92, 482, { v: -1, m: 62, rot: 4, tez: e.tez, punho: [104, 94], alcance: [.3, .46, .38, .1] }); } },
  bone: { x: 420, y: 404, fundo: 'magenta', sol: 'ciano', boca: 'riso', rot: -2, gesto(g, e) { bracoA(g, [-306, 424], [-262, 704], [-4, 500], { tez: e.tez, manga: 'creme', ate: .16, barra: 'ciano', estampa: listrado('ciano', 58, 24) }); const c = el(g, 'g', { transform: 'translate(96 400) rotate(18)' }); coxinha(c, 0, 74, .82, true); maoA(g, 94, 410, { v: -1, m: 46, rot: 12, tez: e.tez, punho: [92, 94] }); } },
});
