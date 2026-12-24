// Quatro pessoas novas para este filme, na técnica do elenco v2. Usa elenco.js, retratos.js, novos.js e gestos.js.
BOCA.aberta = [BOCA.larga[0], BOCA.farta[1]]; // sorriso calmo e riso de dentes inteiros
/* ---------- cabelos ---------- */
// turbante com laçada no alto e argolas
const turbante = (cor, l2) => ({ g, tras, p, r, F }) => {
  const T = TOM[cor], L = LUZ[cor]; corpo(tras, 'M-40 -238C-150 -240 -206 -150 -192 -52C-184 -4 -156 30 -120 44L-60 0L40 -160Z', cor, T, [12, -8], { k: .7 }); grao(recorte(r, F), F, PRETO, (x, y) => .95 * rampa(-x + y * .1, 78, 100) * rampa(y, 40, -30)); g.append(p.orelha);
  const no = p.caudas = el(g, 'g'); // laçada: três voltas altas
  [['M-66 -226C-150 -250 -176 -330 -128 -356C-84 -374 -44 -310 -30 -238Z', [[-122, -334], [-104, -290], [-58, -240]]], ['M10 -232C10 -318 66 -372 112 -344C152 -312 108 -246 44 -218Z', [[104, -322], [74, -282], [36, -238]]], ['M-50 -230C-74 -320 -40 -392 0 -394C44 -392 58 -316 32 -230Z', [[2, -370], [-4, -310], [-8, -244]]]].forEach(([d, q]) => { corpo(no, d, cor, T, [14, -11], { k: .85 }); pincel(no, q, 11, T, { pico: .3 }); });
  const d = 'M120 -92C70 -124 -4 -120 -66 -86C-100 -66 -130 -30 -164 6C-190 -8 -204 -44 -200 -92C-192 -188 -104 -250 -8 -248C70 -246 116 -194 120 -92Z'; corpo(g, d, cor, T, [17, -11], { k: .85 }); const q = recorte(g, d);
  pincel(q, [[-176, 2], [-112, -72], [-6, -112], [126, -98]], 26, l2, { ini: 1, fim: 1 }); riscos(q, [[[-190, -60], [-120, -140], [0, -178], [116, -160]], [[-186, -110], [-110, -186], [0, -212], [96, -200]], [[-150, -180], [-80, -226], [0, -236]]], 8, T, { pico: .4 }); riscos(q, [[[-170, -84], [-100, -152], [-10, -186]], [[-150, -140], [-80, -198], [0, -220]]], 6, L, { pico: .5, at: { opacity: .7 } });
  corpo(g, 'M-56 -250C-30 -268 20 -268 44 -246C34 -222 -36 -220 -56 -250Z', cor, T, [6, -6], { k: .7 }); brincoArgola(g, p, -122, 60, 29);
};
// calvo no alto, cabelo crespo branco só dos lados
const calvo = ([b, s, l]) => ({ g, tras, p, r, P }) => {
  corpo(tras, 'M-20 -214C-120 -220 -186 -150 -184 -60C-182 0 -160 40 -124 62L-60 20L40 -160Z', P.b, P.s, [12, -10], { k: .8 }); const dt = gomos('M-150 -96C-196 -70 -206 -10 -186 34C-172 68 -140 76 -114 66C-100 20 -104 -40 -112 -76Z', 36, { raio: .56, semente: 7, fecha: true }); const c = p.cabelo = el(g, 'g'); corpo(c, dt, b, s, [12, -10], { k: .8 }); cachos(c, dt, [b, s, l], 32, 4); g.append(p.orelha);
  pincel(g, [[-128, -150], [-84, -192], [-20, -206]], 13, P.l, { pico: .5, at: { opacity: .55 } });
};
// liso e comprido, repartido de lado, com um lado atrás da orelha
const liso = c => ({ g, tras, p }) => {
  const [b, s, l] = c, dt = 'M-20 -250C-152 -254 -212 -166 -208 -50C-208 90 -236 240 -262 380C-226 420 -150 420 -92 392C-70 300 -66 160 -60 60H64C76 130 84 260 96 420H196C176 260 150 40 138 -80C126 -190 70 -248 -20 -250Z'; p.cabelo = tras; corpo(tras, dt, b, s, [18, -8], { k: .8 }); const qt = recorte(tras, dt);
  riscos(qt, [[[-190, 20], [-206, 160], [-236, 360]], [[-164, 40], [-172, 200], [-196, 390]], [[-134, 60], [-136, 220], [-150, 396]], [[-108, 80], [-104, 230], [-112, 380]], [[110, 60], [124, 190], [150, 330]], [[90, 80], [100, 210], [118, 350]]], 7, l, { at: { opacity: .55 } });
  const t = el(g, 'g'), d = 'M112 -84C96 -136 66 -166 30 -176C4 -140 -40 -98 -84 -66C-100 -40 -106 -10 -110 24C-126 60 -128 150 -140 250C-150 330 -160 380 -176 410C-220 420 -256 400 -266 384C-232 240 -210 90 -206 -56C-200 -176 -118 -256 -12 -254C82 -252 134 -184 136 -92C138 -60 134 -34 130 -10C128 -40 122 -62 112 -84Z'; corpo(t, d, b, s, [17, -12], { k: .8 }); p.luz.push(luzAlta(t, d)); const q = recorte(t, d);
  riscos(q, [[[28, -182], [-50, -170], [-120, -90], [-168, 60]], [[26, -190], [-60, -200], [-150, -120], [-190, 40]], [[30, -200], [-40, -230], [-140, -190], [-196, -70]], [[24, -176], [-30, -134], [-86, -78], [-124, 10]], [[-150, 60], [-168, 200], [-206, 390]], [[-128, 90], [-142, 230], [-178, 400]], [[-184, 80], [-206, 240], [-242, 380]], [[40, -188], [84, -176], [112, -130], [124, -60]]], 6.5, l, { ini: .4, fim: .3, at: { opacity: .75 } }); pincel(q, [[-176, -104], [-120, -170], [-40, -200], [20, -204]], 20, l, { pico: .5, at: { opacity: .3 } });
  p.orelha.style.display = 'none'; [[-112, 74]].forEach(([x, y]) => { p.brinco = el(g, 'g'); corpo(p.brinco, oval(x, y, 11), 'amarelo', TOM.amarelo, [3, -3], { k: 0 }); corpo(p.brinco, 'M' + (x - 13) + ' ' + (y + 14) + 'H' + (x + 13) + 'L' + x + ' ' + (y + 52) + 'Z', 'ciano', TOM.ciano, [4, -4], { k: 0 }); });
};
// curto, com topete penteado para o lado e a costeleta que encontra a barba
const curto = ([b, s, l]) => ({ g, tras, p, r, P }) => {
  corpo(tras, 'M-10 -226C-130 -240 -190 -160 -186 -66C-184 -4 -168 44 -140 74L-70 40L40 -160Z', b, s, [12, -10], { k: .8 }); g.append(p.orelha);
  const d = 'M118 -112C104 -142 72 -158 34 -156C-8 -154 -52 -134 -78 -104C-88 -72 -88 -40 -92 -8C-94 18 -98 40 -102 58C-112 56 -118 40 -120 16C-122 -4 -132 -18 -148 -14C-162 -10 -164 10 -160 40C-184 6 -196 -48 -190 -106C-184 -186 -130 -244 -60 -258C-6 -284 74 -286 122 -256C150 -236 154 -196 140 -166C134 -146 128 -128 118 -112Z', c = p.cabelo = el(g, 'g'); corpo(c, d, b, s, [16, -12], { k: .85 }); p.luz.push(luzAlta(c, d)); const q = recorte(c, d);
  riscos(q, [[[-84, -112], [-30, -176], [50, -206], [136, -204]], [[-100, -140], [-50, -206], [30, -238], [120, -238]], [[-130, -130], [-90, -204], [-20, -244]], [[-160, -90], [-140, -160], [-96, -214]], [[-60, -122], [0, -162], [70, -176], [130, -168]]], 7, l, { pico: .5, at: { opacity: .75 } }); riscos(q, [[[-176, -40], [-172, -90], [-150, -150]], [[-150, -30], [-150, -80], [-128, -136]], [[-116, -14], [-118, -60], [-104, -110]]], 7, s, { pico: .4 });
};
/* ---------- roupas ---------- */
const CXA = h => h ? [-415, 296, 295, 760] : [-360, 300, 232, 760], CLARO = { roxo: '#A884D6', ciano: '#8FE3EE', magenta: '#FF7FB2', laranja: '#FFB08A', amarelo: '#FFE59A', creme: '#FFFFFF' };
const malha = (cor, gola = cor, faixa) => (g, P, h) => {
  const d = TRONCO(h); corpo(g, d, cor, TOM[cor], [22, -14], { k: .85, caixa: CXA(h) }); const c = recorte(g, d); if (faixa) { pincel(c, [[-430, 494], [-200, 520], [0, 526], [160, 512], [310, 490]], 58, faixa, { ini: 1, fim: 1 }); grao(c, 'M-430 460H310V570H-430Z', TOM[faixa], (x, y) => .7 * rampa(-x, 60, 330), { r: [1, 2.6] }); }
  vinco(g, [[[-250, 396], [-216, 466], [-224, 560]], [[176, 396], [150, 466], [160, 560]], [[-60, 440], [-40, 480], [-48, 500]]], TOM[cor], 12); projeta(g, d, 'M-190 292C-120 392 66 388 118 290L110 270H-180Z', [-3, 20], TOM[cor], { borra: 13, k: .8 });
  const go = 'M-172 288C-108 350 54 346 96 286C108 288 118 294 126 302C64 388 -120 392 -198 306C-190 298 -182 292 -172 288Z'; corpo(g, go, gola, TOM[gola], [8, -8], { k: .7 }); pincel(g, [[-178, 304], [-90, 362], [40, 360], [112, 298]], 4.5, TOM[gola], { ini: .6, fim: .6 });
};
const camisa = (cor, susp) => (g, P, h) => {
  colo(g, P, h); const d = h ? 'M-192 304C-248 324 -314 334 -356 386C-392 430 -400 500 -404 580L-412 1000H290C296 760 292 600 276 494C264 410 226 344 116 302C94 350 40 390 -22 420C-92 392 -160 356 -192 304Z' : TRONCO(0); projeta(g, TRONCO(h), d, [0, -8], P.f, { borra: 12, k: .6 }); corpo(g, d, cor, TOM[cor], [22, -14], { k: .85, caixa: CXA(h) }); const c = recorte(g, d); vinco(c, [[[-290, 400], [-262, 470], [-270, 560]], [[214, 400], [192, 470], [202, 560]]], TOM[cor], 12);
  pincel(c, [[-22, 420], [-20, 580], [-24, 760]], 6, TOM[cor], { ini: 1, fim: 1 }); [480, 570, 660].forEach(y => { forma(g, oval(2, y, 9), 'choco'); forma(g, oval(5, y - 3, 3), '#8A3F20'); });
  if (susp) ['M-196 330L-150 316L-168 1000H-222Z', 'M96 316L136 334L164 1000H112Z'].forEach(a => { const q = recorte(g, d); projeta(q, d, a, [-6, 8], TOM[cor], { borra: 9, k: .7 }); corpo(q, a, susp, TOM[susp], [9, 0], { k: .5, caixa: [-224, 310, 170, 760] }); });
  corpo(g, 'M-186 282C-216 304 -236 330 -242 362L-164 384L-22 420C-84 392 -150 344 -186 282Z', cor, TOM[cor], [8, -9], { k: .7 }); corpo(g, 'M108 280C140 300 160 326 164 356L88 380L-22 420C30 392 84 344 108 280Z', cor, TOM[cor], [8, -9], { k: .7 });
};
const avental = cor => (g, P, h) => {
  const d = TRONCO(h); corpo(g, d, 'creme', TOM.creme, [22, -14], { k: .85, caixa: CXA(h) }); vinco(g, [[[-250, 400], [-214, 470], [-222, 560]], [[-300, 420], [-276, 480], [-286, 560]], [[172, 390], [150, 450], [156, 520]]], TOM.creme, 13);
  const q = el(g, 'g'), av = 'M-200 476C-110 498 26 498 108 468C128 560 136 700 136 1000H-246C-246 760 -232 560 -200 476Z'; ['M-192 486L-166 312L-134 324L-158 494Z', 'M72 482L58 324L88 308L104 474Z'].forEach(a => corpo(q, a, cor, TOM[cor], [7, 0], { k: 0 })); corpo(q, av, cor, TOM[cor], [22, -12], { k: .85, caixa: [-250, 460, 140, 760] }); risco(q, 'M-190 494C-106 514 26 514 102 486', CLARO[cor], 5, { 'stroke-dasharray': '12 11' }); vinco(q, [[[-172, 530], [-186, 610], [-190, 690]], [[-116, 540], [-120, 620], [-128, 690]]], TOM[cor], 10);
  const go = 'M-150 284C-150 270 -132 268 -122 278C-86 322 14 320 42 274C50 262 66 268 66 280C74 292 88 300 102 306C50 380 -116 382 -182 308C-168 302 -156 294 -150 284Z'; projeta(g, d, go, [-4, 22], TOM.creme, { borra: 14 }); corpo(g, go, 'creme', TOM.creme, [9, -10], { k: .7 }); pincel(g, 'M-180 309C-116 382 52 380 100 307', 7, cor, { ini: .5, fim: .5 });
};
Object.assign(ROUPA, { avental: avental('ciano'), malhaLaranja: malha('laranja', 'laranja', 'creme'), camisaSusp: camisa('creme', 'roxo'), malhaRoxa: malha('roxo', 'amarelo') });
/* ---------- fichas ---------- */
Object.assign(ELENCO, {
  // confeiteira de trinta e tantos: maçã alta, olho amendoado, riso largo
  dita: { roupa: 'avental', porte: 1.04, tez: 'cacau', macio: 1, pesc: 0, corado: 1.4, batom: ['#8E1440', '#D43A6A'], cabelo: turbante('magenta', 'amarelo'), osso: OSSO.cheio, manga: { cor: 'creme', barra: 'ciano', sombra: ['ciano', 482] },
    molde: { y: [-236, -56, 4, 68, 112, 190], x: [1.03, 1.05, 1.09, 1.16, 1.14, 1.04] }, olho: { w: 62, h: 30, incl: 5, dobra: 7, traco: 9, cil: 1, gato: 9, arco: [.76, 1, .9], ri: 'arco', cor: '#4A1C0B', fundo: .72 }, a2: [-2, 0], nariz: ['largo', .84], boca: ['aberta', .9, .72, -6], sobr: { a: [[30, -36], [4, -48], [-24, -48], [-44, -35]], b: [[-18, -37], [2, -48], [18, -46], [29, -36]], w: 13 } },
  // moça de cabelo comprido: rosto longo, olho grande e quieto
  nara: { roupa: 'malhaLaranja', porte: .96, tez: 'canela', macio: 1, pesc: -6, corado: 1.4, batom: ['#A5262C', '#DB4B45'], cabelo: liso(FIO.preto), osso: OSSO.cheio, manga: { cor: 'laranja' },
    molde: { y: [-244, -58, 6, 72, 116, 198], x: [1, 1, 1.02, 1.05, .98, .86] }, olho: { w: 62, h: 32, incl: 3, dobra: 8, traco: 8.5, cil: 1, gato: 6, arco: [.8, 1, .86], ri: 'arco', cor: '#4A1C0B', fundo: .72 }, a2: [-2, 0], nariz: ['gota', .92], boca: ['aberta', .74, .62, -6], sobr: { a: [[30, -37], [4, -45], [-24, -44], [-44, -33]], b: [[-18, -38], [2, -45], [18, -43], [29, -34]], w: 12 } },
  // avô: calvo, bigode branco, óculos, nariz comprido
  otto: { roupa: 'camisaSusp', porte: 1.02, tez: 'mel', homem: 1, macio: 1, encova: 1, orelha: 1.14, pesc: 0, corado: 1.5, barba: bigode(['#F7EBDB', '#D5B896', '#FFFFFF']), cabelo: calvo(FIO.prata), oculos: armacao('ciano', { rx: 50, ry: 44, w: 9 }), osso: OSSO.largo, manga: { cor: 'creme' },
    molde: { y: [-226, -54, 0, 84, 128, 206], x: [1.04, 1.02, 1.04, 1.1, 1.12, 1.1] }, olho: { w: 52, h: 27, incl: -4, dobra: 6, traco: 7.5, bolsa: 1, arco: [1, .95, .66], ri: 'arco', cor: '#2F6B4A', fundo: .72 }, a2: [-2, 0], nariz: ['comprido', 1.04], boca: ['miuda', .98, .98, -2], ab: [0, 10], sobr: { a: [[30, -52], [4, -62], [-24, -58], [-44, -42]], b: [[-17, -53], [3, -62], [18, -58], [29, -46]], w: 17, cor: '#F2E4D2' },
    marcas: ELENCO.prateada.marcas },
  // rapaz de cabelo curto e barba cheia: queixo largo, sobrancelha grossa, boca na cor da pele
  davi: { roupa: 'malhaRoxa', porte: 1.16, tez: 'leite', homem: 1, pesc: 14, corado: .5, batom: ['#8E4A34', '#B8705A'], barba: barbaCurta(FIO.castanho), cabelo: curto(FIO.castanho), osso: OSSO.largo, manga: { cor: 'roxo', barra: 'amarelo' },
    molde: { y: [-226, -54, 2, 84, 132, 210], x: [1.03, 1.02, 1.04, 1.16, 1.22, 1.24] }, olho: { w: 48, h: 23, incl: -1, dobra: 5, traco: 6.5, arco: [.9, .98, .8], ri: 'arco', cor: '#2B6E86', luz: '#6FB9CC', fio: '#3A1307', fundo: .72 }, a2: [-3, 0], nariz: ['largo', .98], boca: ['vivida', .8, .84, -4], sobr: { a: [[31, -30], [5, -38], [-21, -39], [-44, -30]], b: [[-19, -31], [2, -38], [17, -38], [28, -31]], w: 20, cor: '#4A1D0C' } },
});
