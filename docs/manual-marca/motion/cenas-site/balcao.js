// Tenho uma casa · "Do interesse ao combo no balcão". Quatro lugares ao longo de um dia, um balcão só ligando todos (Wilker, 25/12):
//   manhã, na cafeteria: o interesse chega no celular da Eline · tarde, na confeitaria com o Morro ao fundo: ela conversa com o dono da casa
//   fim de tarde, na cozinha: ele cria e testa o combo · noite: a casa abre e a cidade entra (no lugar da Eline, outra cliente: Wilker, 26/12).
// Os lugares e as comidas estão em lugares.js. A Eline é o desenho e o movimento aprovados (../pessoas/aprovado/), sem alteração: só troca o que tem na mão.
(() => {
const VIDRO = '#8FE0EC'; // céu da tarde
/* ------------------------------------------------ gente ---- */
// blusa de gola redonda e avental com bolso; a manga vem na ficha
const comAvental = (blusa, av, linha) => (g, P, h) => {
  colo(g, P, h); const d = h ? 'M-196 298C-250 322 -312 334 -356 386C-392 430 -400 500 -404 580L-412 1000H290C296 760 292 600 276 494C265 414 230 350 120 298C92 396 -146 402 -196 298Z' : 'M-204 318C-250 334 -288 350 -314 384C-346 424 -354 490 -358 570L-352 1000H226C240 760 242 600 228 488C218 414 190 356 120 322C82 398 -136 404 -204 318Z', T = TOM[blusa], A = TOM[av]; projeta(g, TRONCO(h), d, [0, -8], P.f, { borra: 12, k: .6 }); corpo(g, d, blusa, T, [22, -14], { k: .85, caixa: CXA(h) }); vinco(g, [[[-262, 402], [-228, 470], [-236, 560]], [[-306, 424], [-282, 484], [-292, 560]], [[178, 396], [154, 456], [160, 526]]].map((l, i) => l.map(([x, y]) => [x + (h ? [-28, -34, 34][i] : 0), y])), T, 12); pincel(g, h ? [[-194, 304], [-128, 378], [50, 375], [118, 304]] : [[-202, 322], [-120, 388], [44, 384], [118, 326]], 8, T, { ini: .5, fim: .5 });
  ['M-196 494L-184 330L-150 354L-160 500Z', 'M72 492L62 366L94 338L108 482Z'].forEach(a => { projeta(g, d, a, [-6, 8], T, { borra: 9, k: .6 }); corpo(g, a, av, A, [7, 0], { k: 0 }); }); const q = 'M-204 484C-112 506 30 506 112 476C132 568 140 700 140 1000H-250C-250 760 -236 568 -204 484Z'; projeta(g, d, q, [0, -8], T, { borra: 11, k: .5 }); corpo(g, q, av, A, [22, -12], { k: .85, caixa: [-252, 470, 142, 760] }); risco(g, 'M-194 502C-108 522 30 522 106 494', linha, 5, { 'stroke-dasharray': '12 11' }); vinco(g, [[[-178, 540], [-192, 620], [-196, 700]], [[84, 540], [92, 610], [88, 690]]], A, 10);
};
BOCA.dono = [BOCA.vivida[0], menor(sorriso, .84, .8)]; BOCA.calma = [BOCA.larga[0], menor(sorriso, .84, .78)];
// blusa de decote redondo e colar de contas: a roupa aprovada da senhora, na cor que a cena pede
const comColar = (blusa, contas) => (g, P, h) => {
  colo(g, P, h); const T = TOM[blusa], n = 13, d = 'M-214 322C-254 336 -288 352 -314 384C-346 424 -354 490 -358 570L-352 1000H226C240 760 242 600 228 488C218 414 190 356 130 326C90 420 -160 430 -214 322Z'; projeta(g, TRONCO(h), d, [0, -8], P.f, { borra: 12, k: .6 }); corpo(g, d, blusa, T, [22, -14], { k: .85, caixa: [-360, 320, 230, 760] }); vinco(g, [[[-250, 400], [-222, 470], [-230, 570]], [[170, 400], [146, 470], [156, 560]], [[-70, 470], [-50, 540], [-64, 630]]], T, 12);
  for (let i = 0; i < n; i++) { const u = i / (n - 1), c = contas[i % contas.length]; corpo(g, oval(-176 + 282 * u, 314 + 120 * Math.sin(3.1416 * u), 13 + 9 * Math.sin(3.1416 * u)), c, TOM[c], [4, -4], { k: .5 }); }
};
Object.assign(ROUPA, { balcaoDono: comAvental('magenta', 'creme', TOM.creme), balcaoCli: malha('amarelo', 'laranja'), balcaoSenhora: comColar('laranja', ['ciano', 'amarelo']) });
Object.assign(ELENCO, {
  // o dono da casa: trinta e tantos, barba curta, óculos amarelos, avental
  dono: { roupa: 'balcaoDono', porte: 1.05, tez: 'espresso', homem: 1, macio: 1, pesc: 4, corado: 1, barba: barbaCurta(FIO.preto), cabelo: topoCacheado(FIO.preto), oculos: armacao('amarelo', { rx: 47, ry: 42, w: 8 }), osso: OSSO.largo, manga: { cor: 'magenta', barra: 'magenta' },
    molde: { y: [-232, -56, 1, 76, 122, 204], x: [1.01, 1.01, 1.03, 1.09, 1.1, 1.06] }, olho: { w: 54, h: 27, incl: 1, dobra: 6, traco: 7.5, arco: [.86, 1, .84], ri: 'arco', cor: '#3A1307', fundo: .72 }, a2: [-3, 0], nariz: ['largo', .92], boca: ['dono', .86, .78, -5], sobr: { a: [[29, -46], [4, -56], [-22, -56], [-42, -45]], b: [[-17, -47], [2, -56], [16, -54], [27, -45]], w: 16 } },
  // quem entra primeiro: vinte e tantos, cachos cobre, sardas
  cliA: { roupa: 'balcaoCli', porte: .95, tez: 'leite', macio: 1, pesc: -6, corado: 1.5, sardas: '#CF8258', batom: ['#B3203A', '#E8566A'], cabelo: cachosSoltos(FIO.cobre), osso: OSSO.cheio, manga: { cor: 'amarelo', barra: 'laranja' },
    molde: { y: [-240, -57, 4, 67, 110, 186], x: [1.01, 1.02, 1.05, 1.1, 1.05, .93] }, olho: { w: 62, h: 31, incl: 3, dobra: 7, traco: 8.5, cil: 1, gato: 6, arco: [.8, 1, .88], ri: 'arco', cor: '#2F6B4A', luz: '#79B36B', fundo: .72 }, a2: [-2, 0], nariz: ['botao', 1.1], boca: ['calma', .82, .8, -6], sobr: { a: [[30, -37], [4, -47], [-24, -46], [-44, -34]], b: [[-18, -38], [2, -47], [18, -45], [29, -35]], w: 11, cor: '#842A06' } },
  // quem chega logo atrás: a senhora aprovada, de blusa laranja e óculos ciano (o fundo é roxo)
  cliB: { ...ELENCO.prateada, roupa: 'balcaoSenhora', oculos: armacao('ciano', { rx: 52, ry: 48 }), manga: { cor: 'laranja' } },
});
/* bocas da cena, além da fechada e do sorriso */
const BOCAS = {
  fala(g, P, [a, b]) { forma(g, 'M-34 -14C-20 -20 -12 -26 -4 -25C0 -24 4 -22 8 -23C16 -26 24 -20 34 -14C34 14 18 28 0 28C-20 28 -34 14 -34 -14Z', b); forma(g, 'M-34 -14C-20 -20 -12 -26 -4 -25C0 -24 4 -22 8 -23C16 -26 24 -20 34 -14L26 0H-26Z', a); const d = 'M-26 -10C-12 -13 14 -13 26 -10C25 8 13 18 0 18C-14 18 -25 8 -26 -10Z'; forma(g, d, ESCURO); const c = recorte(g, d); forma(c, 'M-28 -16H28V-4C14 1 -14 1 -28 -4Z', DENTE); pincel(c, [[-20, 18], [0, 9], [20, 18]], 12, '#C24B40', { ini: .6, fim: .6 }); },
  careta(g, P, [a, b]) { forma(g, 'M-38 2C-26 -10 -14 -12 -4 -8C6 -14 18 -14 38 -4C24 2 -20 6 -38 2Z', a); forma(g, 'M-32 4C-14 4 14 2 32 0C24 14 8 18 -4 16C-18 16 -28 12 -32 4Z', b); pincel(g, [[-48, 12], [-34, 2], [-18, 5], [-2, -1], [14, 4], [30, -3], [46, 4]], 6.5, ESCURO, { ini: .5, fim: .4 }); riscos(g, [[[-56, -14], [-60, 2], [-52, 18]], [[54, -18], [58, -4], [52, 10]]], 5, P.f); pincel(g, [[-14, 30], [0, 34], [14, 29]], 5, P.f); },
  bico(g, P, [a, b]) { forma(g, 'M-22 0C-16 -12 -8 -16 0 -14C8 -16 16 -12 22 -1C14 4 -14 4 -22 0Z', a); forma(g, 'M-19 1C-8 5 10 5 19 0C16 12 8 17 0 17C-9 17 -16 11 -19 1Z', b); pincel(g, [[-27, -2], [-12, 2], [10, 2], [27, -3]], 5.4, ESCURO, { ini: .5, fim: .5 }); },
};
const OLHOS = ['aberto', 'riso', 'fechado', 'baixo'];
// uma pessoa em peças que mexem; copia() devolve outra igual, já desenhada
function gente(pai, nome, k, { vira = 0, bocas = [] } = {}) {
  const e = ELENCO[nome], fora = G1(pai), base = G1(fora), tronco = G1(base), cab = G1(tronco), roupa = G1(tronco), R = { fora, base, tronco }; let h; naEscala(k, () => { h = cara(cab, { ...e, k, olhos: OLHOS }); veste(roupa, e); }); const p = h.p;
  tronco.dataset.ate = 650; // dali para baixo o balcão cobre
  [R.tras, R.pes] = h.children; R.frente = G1(h); [...h.children].slice(2, -1).forEach(n => R.frente.append(n)); R.extra = G1(R.frente); OLHOS.forEach(n => R['o_' + n] = p.olhos[n]); Object.assign(R, { iris: p.iris, iris2: p.iris2, sobr: p.sobr, brinco: p.brinco, caudas: p.caudas, b_calma: p.boca, b_riso: p.riso }); [R.sA, R.sB] = p.sobr.children;
  bocas.forEach(n => { const q = R['b_' + n] = G1(null, { transform: p.boca.getAttribute('transform') }); p.boca.after(q); naEscala(k, () => BOCAS[n](q, PELES[e.tez], e.batom || PELES[e.tez].lab)); }); return monta(R, e, k, vira, bocas);
}
function monta(R, e, k, vira, bocas) {
  const lista = ['calma', 'riso', ...bocas], [A, B] = [[-8, -44], [84, -44]];
  return { R, e, k, fora: R.fora, extra: R.extra, lugar: (x, y) => tr(R.base, `translate(${f(x)} ${f(y)}) scale(${vira ? -k : k} ${k})`),
    copia(pai) { const L = [R.fora, ...R.fora.querySelectorAll('*')], c = R.fora.cloneNode(true), M = [c, ...c.querySelectorAll('*')], Q = {}; for (const n in R) if (R[n]) Q[n] = M[L.indexOf(R[n])]; pai.append(c); return monta(Q, e, k, vira, bocas); },
    // cab, rot = giro da cabeça e do corpo · dy = sobe e desce · ir = olhar · so = sobrancelha · fr = franze
    por({ cab = 0, dy = 0, rot = 0, olho = 'aberto', abre = 1, boca = 'calma', ir = [0, 0], so = 0, fr = 0, solto = 0 }) {
      tr(R.tronco, `translate(0 ${f(dy)}) rotate(${rot.toFixed(2)} -60 700)`); [R.tras, R.frente].forEach(n => tr(n, `rotate(${cab.toFixed(2)} -44 214)`)); tr(R.pes, `rotate(${(cab * .35).toFixed(2)} -44 300)`);
      OLHOS.forEach(n => { const o = R['o_' + n]; mostra(o, n === olho); tr(o, `translate(0 ${f(4 * (1 - abre))}) scale(1 ${abre.toFixed(3)})`); }); [R.iris, R.iris2].forEach((n, i) => tr(n, `translate(${f(ir[0] * (i ? .7 : 1))} ${f(ir[1])})`)); lista.forEach(n => mostra(R['b_' + n], n === boca)); tr(R.sobr, `translate(0 ${f(so)})`); tr(R.sA, `rotate(${f(fr)} ${A})`); tr(R.sB, `rotate(${f(-fr)} ${B})`);
      if (R.brinco) tr(R.brinco, `rotate(${f(-cab * .7 + solto * 3)} -120 60)`); if (R.caudas) tr(R.caudas, `rotate(${f(solto)} -10 -240)`);
    },
    vivo(T, o = {}, ...L) { const fixo = o.olho || o.boca === 'riso' && o.sorri !== 0, b = fixo ? 0 : pisca(T, ...L), olho = o.olho || (b > .75 ? 'fechado' : 'aberto'); this.por({ ...o, olho, abre: olho === 'aberto' ? 1 - .85 * b : 1 }); } };
}
/* ------------------------------------------------ braço deitado no tampo ---- */
// a mão fica em (0, 0); o antebraço vai para trás no ângulo `ang` e termina no cotovelo dobrado, dentro da manga
MAO.plana = [[[[-94, 48], [-58, 50], [-24, 60], [8, 70]], W0], [[[-98, 20], [-54, 16], [-8, 24], [34, 36]], W1], [[[-98, -12], [-50, -20], [-2, -13], [44, 2]], W2], [[[-92, -40], [-50, -52], [-8, -49], [34, -36]], W3]];
function repousa(g, e, { ang = 186, L = 270, ate = 130, w = 1, unha, gesto = 'plana', objeto } = {}) {
  const P = PELES[e.tez], lx = 8, dedo = fazDedo(P, corUnha(P, unha), lx), { cor, barra, estampa } = e.manga, a = ang / 57.2958, o = gira([lx * 1.4, -10], a), lz = gira([16, -12], a), tm = TOM[cor];
  dedo(G1(g), gesto === 'plana' ? [[-106, -12], [-92, -50], [-62, -80], [-22, -92]] : [[-104, -10], [-90, -46], [-60, -72], [-20, -84]], [42, 38, 34, 32, 22], { unha: gesto === 'plana' ? 1 : 0, junta: 0, ponta: 0 }); if (objeto) objeto(G1(g)); const m = G1(g), an = G1(m, { transform: `translate(-112 18) rotate(${ang})` });
  corpo(an, suave([[-30, -34 * w], [30, -30 * w], [90, -34 * w], [170, -42 * w], [L, -46 * w], [L, 46 * w], [170, 44 * w], [90, 35 * w], [30, 31 * w], [-30, 34 * w]]), P.b, P.s, o, { k: .8, luz: .45 });
  const h0 = 47 * w + 4, h1 = 62 * w + 4, dM = `M${ate} ${-h0}C${ate + 50} ${-h0 - 8} ${L - 60} ${-h1} ${L} ${-h1}C${L + 46} ${-h1} ${L + 76} ${-h1 * .5} ${L + 76} 0C${L + 76} ${h1 * .56} ${L + 44} ${h1} ${L - 6} ${h1}C${L - 60} ${h1} ${ate + 50} ${h0 + 8} ${ate} ${h0}Z`; projeta(an, ret(-30, -60, L, 120), dM, [-16, 0], P.f, { borra: 12, k: 0 }); corpo(an, dM, cor, tm, lz, { k: .85 }); if (estampa) estampa(G1(recorte(an, dM), { transform: `translate(${ate} 0)` }), L, 100);
  riscos(an, [[[ate + 34, h0 + 4], [ate + 56, 16], [ate + 48, -8]], [[L - 8, -h1 + 4], [L - 24, -18], [L - 8, 6]], [[L + 26, -h1 + 14], [L + 6, -10], [L + 20, 14]]], 8, tm, { pico: .35 });
  { const u = ate, h = h0 + 5, c = barra || cor; corpo(an, `M${u - 14} ${-h}C${u - 4} ${-h - 4} ${u + 12} ${-h - 3} ${u + 20} ${-h + 1}C${u + 28} ${-h * .4} ${u + 28} ${h * .4} ${u + 20} ${h - 1}C${u + 12} ${h + 3} ${u - 4} ${h + 4} ${u - 14} ${h}C${u - 5} ${h * .4} ${u - 5} ${-h * .4} ${u - 14} ${-h}Z`, c, TOM[c], lz.map(v => v * .6), { k: .6 }); }
const vx = 150 * Math.cos(a), vy = 150 * Math.sin(a), dP = suave([[-138, 48], [-144, 22], [-134, -10], [-118, -36], [-96, -54], [-70, -62], [-46, -54], [-34, -20], [-34, 26], [-46, 54], [-76, 64], [-114, 60]]), dL = suave([[-138 + vx, 50 + vy], [-138 + vx, -14 + vy], [-140, -10], [-118, -36], [-96, -54], [-70, -62], [-46, -54], [-34, -20], [-34, 26], [-46, 54], [-76, 64], [-114, 58]]); // a sombra corre pela beira de baixo e segue pelo braço
  forma(m, dP, P.b); corpo(recorte(m, dP), dL, P.b, P.s, [lx * 1.4, -8], { k: .85, luz: .4 }); MAO.base.map((d, i) => (MAO[gesto] || {})[i] || d).forEach(([p, ww]) => dedo(G1(m), p, ww)); return m;
}

/* ------------------------------------------------ a Eline ---- */
// na mão, o celular ou a xícara aprovada. lugar(x, y): o olho em (x, y), como nas outras pessoas
function aEline(pai) {
  const K = .92, fora = G1(pai), base = G1(fora); let E; naEscala(K, () => { E = elineViva(base); }); naEscala(K * .78125, () => { E.P.blusa.replaceChildren(); E.P.blusa.dataset.outra = 1; ROUPA_ELINE.camisa(E.P.blusa); brinco(E.P, 'palha', ['magenta']); }); retocaEline(E.P, K); [...base.children].slice(0, 2).forEach(n => n.remove()); base.firstElementChild.dataset.ate = 1500;
  const xi = E.P.xicara, braco = xi.parentNode, vap = braco.previousElementSibling, caf = G1(null), tel = G1(null); caf.append(...xi.children); xi.append(tel, caf); fone(G1(tel, { transform: 'translate(452 1046) rotate(-7) scale(-1.16 1.16)' })); const va = vapor(caf, 482, 984, 170);
  return { fora, lugar: (x, y) => tr(base, `translate(${f(x - 520 * .78125 * K)} ${f(y - 455 * .78125 * K)}) scale(${K})`), vivo(c, T, celular) { E.pinta(c); vap.replaceChildren(); mostra(tel, !!celular); mostra(caf, !celular); if (!celular) va(T, 1); } };
}
/* ------------------------------------------------ objetos ---- */
const ABERTO = 'M29 -30H52Q52 -31 48 -41Q45 -50 41 -58Q38 -52 34 -43Q30 -34 29 -30ZM7 -11 29 -59H22V-70H48L74 -11H80V0H53V-11H61Q60 -13 59 -16Q58 -19 57 -20H24Q24 -19 23 -17Q22 -16 22 -14Q21 -13 20 -11H28V0H1V-11ZM126 0H88V-11H96V-59H88V-70H126Q137 -70 143 -65Q150 -60 150 -50Q150 -41 141 -36Q146 -35 149 -30Q152 -25 152 -20Q152 -16 151 -12Q149 -8 147 -6Q144 -4 141 -2Q138 -1 134 0Q130 0 126 0ZM108 -59V-42H126Q132 -42 135 -44Q138 -47 138 -50Q138 -59 126 -59ZM108 -31V-11H126Q128 -11 130 -12Q132 -12 135 -13Q137 -14 138 -16Q139 -18 139 -21Q140 -25 135 -28Q131 -31 126 -31ZM184 -12H212L212 -22H223V0H164V-11H172V-59H164V-70H222V-48H211L210 -59H184V-41H210V-30H184ZM279 -10 266 -26H255V-11H264V0H235V-11H242V-59H234V-70H274Q284 -70 291 -65Q298 -60 298 -49Q298 -39 294 -34Q289 -29 280 -27L292 -11H301V0H279ZM255 -37H274Q280 -37 283 -40Q286 -43 286 -48Q286 -54 282 -56Q279 -59 274 -59H255ZM354 0H325V-11H333V-59H321L320 -49H309V-70H370V-49H359L358 -59H346V-11H354ZM415 -71Q423 -71 430 -68Q437 -65 441 -60Q446 -55 448 -48Q450 -42 450 -35Q450 -28 448 -21Q445 -15 441 -10Q437 -4 430 -1Q423 2 414 2Q405 2 398 -1Q391 -4 387 -10Q383 -15 380 -21Q378 -28 378 -34Q378 -51 389 -61Q399 -71 415 -71ZM437 -35Q438 -45 432 -52Q426 -60 415 -60Q403 -60 397 -53Q391 -46 390 -35Q390 -24 396 -17Q402 -10 414 -10Q422 -10 428 -14Q433 -18 435 -23Q437 -28 437 -35Z';
const FECHADO = 'M49 -42V-30H26V-11H35V0H5V-11H13V-59H5V-70H60V-48H49L49 -59H26V-42ZM90 -12H118L119 -22H129V0H70V-11H78V-59H70V-70H128V-48H117L117 -59H90V-41H116V-30H90ZM194 -18 203 -9Q192 1 177 1Q167 1 160 -2Q153 -4 149 -10Q144 -15 142 -21Q140 -27 140 -34Q140 -42 142 -48Q144 -54 148 -60Q153 -65 160 -68Q168 -71 177 -71Q190 -71 199 -65Q199 -58 199 -48H188L188 -58Q183 -60 177 -60Q164 -60 158 -52Q152 -46 152 -35Q152 -30 154 -26Q155 -22 158 -18Q160 -14 165 -12Q170 -10 177 -10Q181 -10 186 -12Q191 -14 194 -18ZM278 -11H286V0H258V-11H266V-31H232V-11H239V0H212V-11H220V-59H212V-70H240V-59H232V-42H266V-59H258V-70H286V-59H278ZM322 -30H345Q345 -31 341 -41Q337 -50 334 -58Q331 -52 327 -43Q323 -34 322 -30ZM300 -11 322 -59H315V-70H341L366 -11H373V0H345V-11H354Q353 -13 351 -16Q350 -19 350 -20H317Q316 -19 316 -17Q315 -16 314 -14Q314 -13 313 -11H321V0H294V-11ZM413 0H380V-11H388V-59H380V-70H413Q430 -70 439 -61Q448 -51 448 -36Q448 -28 446 -22Q444 -16 440 -11Q436 -6 429 -3Q422 0 413 0ZM401 -11H413Q419 -11 424 -13Q428 -16 431 -19Q433 -23 435 -27Q436 -31 436 -36Q436 -46 430 -52Q424 -59 413 -59H401ZM495 -71Q504 -71 510 -68Q517 -65 522 -60Q526 -55 528 -48Q530 -42 530 -35Q530 -28 528 -21Q526 -15 521 -10Q517 -4 510 -1Q503 2 494 2Q486 2 478 -1Q472 -4 467 -10Q463 -15 461 -21Q458 -28 458 -34Q458 -51 469 -61Q479 -71 495 -71ZM518 -35Q518 -45 512 -52Q506 -60 495 -60Q484 -60 477 -53Q471 -46 471 -35Q471 -24 477 -17Q483 -10 495 -10Q502 -10 508 -14Q513 -18 516 -23Q518 -28 518 -35Z';
// a plaquinha da porta: duas faces, a mesma madeira; centro no (0, 0)
function face(pai, cor, letra, txt, larg) { const g = G1(pai), d = redondo(-176, -68, 352, 136, 26); V(g, d, cor, [-16, -10], .8); risco(g, redondo(-160, -53, 320, 106, 16), letra, 4.5); const k = 268 / larg; forma(G1(g, { transform: `translate(-134 ${f(35 * k)}) scale(${k.toFixed(3)})` }), txt, letra, { 'fill-rule': 'nonzero' }); return g; }
const pires = (q, x, y, cor, r = 118) => { V(q, oval(x, y, r, r * .165), cor, [-8, -7], .5); forma(q, oval(x, y - 3, r * .62, r * .085), TOM[cor]); };
function colher(g) { V(g, 'M-8 104C-11 40 -8 -60 -6 -112H6C8 -60 11 40 8 104C5 110 -5 110 -8 104Z', 'roxo', [-4, 0], .6); V(g, oval(0, -142, 25, 37), 'roxo', [-6, -6], .6); const c = G1(g); pingo(c, 0, -146, 23); return c; }
function tigela(pai) { const g = G1(pai); V(g, 'M-104 -92C-100 -24 -58 0 -40 4H40C58 0 100 -24 104 -92Z', 'amarelo', [-24, -8], .9); pincel(g, [[-80, -66], [-72, -34], [-50, -14]], 10, '#FFE08A', { pico: .4 }); V(g, oval(0, -92, 104, 24), 'amarelo', [0, -6], 0); V(g, oval(0, -92, 90, 18), 'creme', [-8, -3], .6); pingo(g, -8, -100, 40); pingo(g, 34, -96, 26); return g; }
// põe o antebraço no tampo: ele vem de trás do balcão no próprio eixo (u = 0 a 1); o que está na mão já espera no lugar
function apoio(pai, v, ...a) { const j = janela(G1(pai), 'M0 0H1V1Z'), n = G1(j.g); let o; const op = a[1]; if (op.objeto) { const f0 = op.objeto; op.objeto = g => { o = g; f0(g); }; } repousa(n, ...a); return (x, y, u, c = 1) => { mostra(j.g, u > 0 || c > 0); const d = 470 * (1 - u), k = 23 / 57.2958, dx = -d * Math.cos(k), dy = -d * Math.sin(k); j.abre(`M-3000 ${f(-14 - 200 * rampa(u, .72, .98))}H3000V2000H-3000Z`); tr(n, `translate(${f(x + v * dx)} ${f(y + dy)}) scale(${v} 1)`); if (o) tr(o, `translate(${f(62 - dx)} ${f(60 - dy)}) scale(${esc(c)}) translate(-62 -60)`); }; }
// rastro curto de quem voa: fita que afina para trás
function fita(pai, cor, dura) { const e = forma(pai, 'M0 0', cor); return (u, onde, on, w) => { const de = Math.max(0, u - dura); mostra(e, on && u - de > .02); if (!on || u - de <= .02) return; const A = [], R = [], n = 12; for (let i = 0; i <= n; i++) { const q = de + (u - de) * i / n, [x, y] = onde(q), [x1, y1] = onde(q + .01), [x0, y0] = onde(q - .01), h = Math.hypot(x1 - x0, y1 - y0) || 1, m = w / 2 * Math.pow(i / n, .8), nx = (y1 - y0) / h * m, ny = -(x1 - x0) / h * m; A.push([x + nx, y + ny]); R.unshift([x - nx, y - ny]); } e.setAttribute('d', suave([...A, ...R])); }; }

/* ------------------------------------------------ a cena ----
   LEGENDAS (HTML por cima):
   · computador (a janela tem a proporção maior que 1,18): os quatro momentos convivem no mesmo balcão. A frente do balcão, creme e lisa, é o lugar
     do texto: de B.legenda.y0 a B.legenda.y1 (fração da altura). Cada passo fica centrado em B.passos[i].x (fração da largura) e ocupa de
     B.passos[i].x0 a B.passos[i].x1; os sulcos do balcão caem exatamente nessas divisas. Letra chocolate.
   · B.passos[i].t = segundo em que o momento acende. Antes disso a legenda já está escrita, só mais clara; depois acende e fica.
   · celular (janela em pé): a câmera anda pelo balcão e mostra um momento por vez, a pessoa grande; B.passo (0 a 3) diz qual está na tela e o
     texto daquele passo fica na frente do balcão (B.legenda). Os momentos acendem em 0,2, 1,7, 4,3 e 7,9 s e a cena
     termina em 10,7 s (no computador: 0,2, 1,7, 3,4 e 6,2, fim em 9): use sempre B.passos[i].t, nunca o número escrito à mão. Para ler descendo o dedo, sem nada escondido, a página pode empilhar quatro cenas
     com &passo=1, 2, 3 e 4 (altura boa: 390 x 440): câmera parada, só aquele momento, de 2,4 a 3,3 s, com o texto do passo embaixo.
   · a cena avisa a página quando o passo muda e quando a janela muda de tamanho: B.avisa({ passo, passos, legenda, livre, modo }),
     que no site é a propriedade `onAviso` de <CenaDesenhada nome="balcao" />.
   · faixa de cima livre para o título: até B.livre (fração da altura). Creme sobre o ciano da página. */
const CORTE = 590; // do olho até a borda de trás do balcão, na medida da pessoa
const LARG = [730, 1170, 880, 1390], EM_PE = [800, 1180, 900, 1490]; // no 4º cabem os três inteiros: o dono, a moça e a senhora
CENAS.balcao = (svg, qs) => {
  const so = lim(+(qs && qs.get('passo')) || 0, 0, 4), andando = !so && (svg.clientWidth || 1440) / (svg.clientHeight || 810) <= 1.18;
  // quando cada momento acende. No celular com a câmera andando, ela espera a conversa e o combo ficarem prontos antes de sair
  const TI = andando ? [.2, 1.7, 4.3, 7.9] : [.2, 1.7, 3.4, 6.2], FIM = andando ? 10.7 : 9, tem = i => !so || so === i + 1, ini = so > 1 ? TI[so - 1] + .4 : 0, DUR = +((so ? [2.8, 4.9, 7.1, FIM][so - 1] : FIM) - ini).toFixed(2);
  const F = { x: 0, y: 0, W: 1000, H: 1000 }, B = { f: {}, mira: 0, passo: 0, passos: TI.map((t, i) => ({ n: i + 1, t: +Math.max(0, t - ini).toFixed(2) })) }, cam = G1(svg), L = { X: [], S: [], w: [] };
  function tamanho(w, h) {
    const q = 1000 / Math.sqrt(w * h), lado = !so && w / h > 1.18, topo = lado ? .245 : .1, Y = (lado ? .69 : .7) * h; F.W = w * q; F.H = h * q; Object.assign(L, { q, w0: w, h0: h, lado, Y, topo: topo * h, tampo: (lado ? .085 : .075) * h });
    // a margem é a mesma da página: as janelas alinham com o título, e a guia de telas passa na parede, sem cobrir ninguém
    const mg = lado ? Math.max(24, Math.min(w * .05, 96), (w - 2200) / 2) : 0; L.mg = mg;
    if (lado) { const soma = LARG.reduce((a, b) => a + b), s = Math.min((w - 2 * mg) / soma, .42 * h / (CORTE + 276)), folga = (w - 2 * mg - soma * s) / 4; let x = mg; L.topo = Math.max(L.topo, Y - 1120 * s); LARG.forEach((l, i) => { const u = l * s + folga; L.w[i] = u; L.X[i] = x + u / 2; L.S[i] = s; x += u; }); }
    else EM_PE.forEach((l, i) => { L.w[i] = w; L.X[i] = w * (i + .5); L.S[i] = Math.min(w / l, .545 * h / (CORTE + 276)); });
    B.modo = lado ? 'lado' : 'passo'; B.passos.forEach((p, i) => { p.x = lado ? L.X[i] / w : .5; p.x0 = lado ? (L.X[i] - L.w[i] / 2) / w : 0; p.x1 = lado ? (L.X[i] + L.w[i] / 2) / w : 1; }); B.legenda = { y0: (Y + L.tampo + .022 * h) / h, y1: 1 }; B.livre = L.topo / h - .01; B.px = 1 / Math.max(...L.S);
    tr(cam, `scale(${q.toFixed(5)})`);
  }
  tamanho(svg.clientWidth || 1440, svg.clientHeight || 810); fino(B.px);
  /* memória: o palco junta irmãos parados numa figura só, do tamanho da soma deles. `separa` põe um divisor (um grupo vazio que muda durante a medição),
     para que céu, mar e parede sigam como formas lisas, sem virar figura do tamanho da tela */
  const DIV = [], separa = pai => DIV.push(G1(pai)), montando = () => !('pronta' in svg.dataset);
  /* parede e mundo */
  forma(cam, ret(-9000, -9000, 18000, 18000), 'ciano'); const mundo = G1(cam), JAN = [0, 1, 2, 3].map(() => G1(mundo)), GEN = [0, 1, 2, 3].map(() => G1(mundo)), voo = G1(mundo), bal = G1(cam), balM = G1(bal), OBJ = [0, 1, 2, 3].map(() => G1(cam));
  /* janelas: antes de acender, todas no mesmo tom de madrugada; acesa, cada uma na sua hora */
  const HZ = -430, ondinhas = (g, cor, n = 3, y0 = 34) => Array.from({ length: n }, (_, i) => { const q = G1(g); for (let x = -900 + i * 80; x < 900; x += 230) pincel(q, [[x, HZ + y0 + i * 40], [x + 26, HZ + y0 - 8 + i * 40], [x + 60, HZ + y0 + i * 40], [x + 92, HZ + y0 - 6 + i * 40]], 6, cor, { pico: .5, at: { opacity: .8 } }); return q; });
  const morro = (g, x, k, dia) => { const m = G1(g, { transform: `translate(${x} ${HZ + 262 * k}) scale(${k})` }), dm = 'M-470 -262C-400 -300 -350 -390 -300 -480C-250 -570 -222 -654 -156 -660C-90 -664 -50 -596 0 -530C70 -450 160 -420 300 -400C420 -384 520 -340 640 -262Z', df = 'M-204 -612C-190 -638 -150 -642 -132 -620C-138 -570 -120 -510 -96 -440C-70 -370 -50 -310 -30 -262H-396C-340 -320 -286 -410 -256 -490C-236 -550 -218 -580 -204 -612Z'; if (!dia) { forma(m, dm, 'mata'); return m; } naEscala(k, () => { V(m, dm, 'mata', [-24, -20], .95, { ate: 2.8 }); V(m, df, 'creme', [-20, -6], .95); }); return m; };
  const HORA = [
    cafeteria,
    g => { forma(g, ret(-3000, -3000, 6000, 6000), VIDRO); const s = G1(g), sg = G1(s); V(sg, selo(0, 0, 84, 20), 'amarelo', [-10, -9], .8); const nu = G1(g); nuvem(nu, -430, -930, .72, 'creme'); nuvem(nu, 470, -900, .9, 'creme'); morro(g, 28, .82, 1); separa(g); forma(g, ret(-3000, HZ, 6000, 3000), 'mata'); const tol = G1(g); toldoListra(tol); return { s, sg, x: 0, y0: -700, y1: -935, on: ondinhas(g, LUZ.mata), nu, tol }; },
    cozinhaCasa,
    g => { forma(g, ret(-3000, -3000, 6000, 6000), 'roxo'); separa(g); [[-560, -880], [-300, -950], [120, -830], [300, -960], [560, -900], [-60, -960], [-420, -1130], [250, -1190], [540, -1090], [-600, -1260], [40, -1330]].forEach(([x, y], i) => i === 5 && separa(g) || forma(g, estrela(x, y, i % 2 ? 9 : 13), 'creme')); separa(g); V(g, selo(286, -905, 58, 22), 'creme', [-9, -9], .7); separa(g); const cid = G1(g), m = G1(cid); morro(m, -30, .78, 1); separa(cid); const ca = G1(cid); [[-150, 74, 96, 'laranja', 0], [-72, 70, 132, 'creme', 2], [6, 74, 104, 'magenta', 1], [84, 72, 150, 'ciano', 2], [160, 70, 100, 'amarelo', 0]].forEach(([x, w, h, c, i]) => casinha(ca, x, HZ + 26, w, h, c, i, 0)); ca.querySelectorAll(`path[fill="${COR.noite}"]`).forEach(p => p.setAttribute('fill', '#FFD766')); separa(g); forma(g, ret(-3000, HZ + 22, 6000, 3000), 'noite'); const co = G1(g), cq = coqueiro(co, 640, 70, 900, -1, .92), meio = G1(cq.g); cq.cp.before(meio); DIV.push(meio); return { x: -20, y1: -700, on: ondinhas(g, 'roxo', 3, 60), cid, co }; },
  ];
  const J = JAN.map((g, i) => { const aro = forma(g, 'M0 0', 'creme'), v = janela(g, 'M0 0H1V1Z'); mostra(g, tem(i)); forma(v.g, ret(-3000, -3000, 6000, 6000), '#0791AD'); separa(v.g); const esc = G1(v.g); if (i % 2) { morro(esc, [0, 28, 0, -30][i], .8, 0); separa(v.g); forma(v.g, ret(-3000, HZ, 6000, 3000), '#067D97'); } else { forma(esc, ret(-900, -560, 1800, 20), 'mata'); for (let k = 0; k < 9; k++) forma(esc, redondo(-590 + k * 135, -690 + k % 3 * 22, 88, 140 - k % 3 * 22, 14), 'mata'); } separa(v.g); const luz = janela(v.g, 'M0 0H1V1Z'), H = tem(i) ? HORA[i](luz.g) : null; return { g, aro, v, luz, H }; });
  // o cordão de luzes da noite
  const fioN = el(J[3].v.g, 'path', { d: 'M0 0', fill: 'none', stroke: COR.creme, 'stroke-width': 4 }), LAMP = Array.from({ length: 11 }, (_, i) => { const q = G1(J[3].v.g), halo = forma(q, oval(0, 32, 34, 36), 'amarelo', { opacity: .25 }), ap = G1(q), ac = G1(q); forma(q, ret(-8, -4, 16, 16), 'creme'); forma(ap, oval(0, 33, 19, 23), '#0791AD'); V(ac, oval(0, 33, 19, 23), 'amarelo', [-5, -5], .5); return { q, halo, ap, ac, a: (i * 2.399) % 6.283 }; });
  /* balcão */
  const frente = [0, 1, 2, 3].map(() => { const g = G1(balM); return { apagada: forma(g, 'M0 0', 'bege'), acesa: forma(g, 'M0 0', 'creme', { opacity: 0 }) }; }), sulco = [0, 1, 2, 3].map(() => forma(balM, 'M0 0', '#E9CFA4'));
  const tampo = forma(bal, 'M0 0', 'creme'), quina = forma(bal, 'M0 0', '#FFFAF1'), beira = forma(bal, 'M0 0', '#F0CFA0'), luzT = forma(bal, 'M0 0', '#FFFFFF');
  /* gente */
  const E = ELENCO, NINGUEM = { lugar() {}, vivo() {} };
  // o dono está nas janelas 2, 3 e 4; a Eline, na 1 e na 2. No celular só uma janela aparece por vez (duas, enquanto a câmera anda):
  // dois donos se revezam, em vez de três guardados na memória
  const DO = [], EL = [], novo = (L, quais, faz) => quais.forEach(i => { if (tem(i)) L[i] = faz(i, L.find(Boolean)); });
  novo(DO, [1, 2, 3], (i, d) => d ? d.copia(GEN[i]) : gente(GEN[i], 'dono', 1, { bocas: ['fala', 'careta', 'bico'] })); novo(EL, [0, 1], i => aEline(GEN[i]));
  const poupa = () => !L.lado && !so, vem = (d, i) => { if (!d) return NINGUEM; if (d.fora.parentNode !== GEN[i]) GEN[i][d.e ? 'prepend' : 'append'](d.fora); return d; };
  const oDono = (i, foco) => vem(poupa() && i === 3 ? foco > 2 && DO[1] : poupa() && i === 1 ? foco <= 2 && DO[1] : DO[i], i), aE = i => vem(EL[i], i);
  const braco = (pai, e, o, obj = () => {}, ate) => { const n = G1(pai); n.dataset.ate = ate; segura(n, e, 0, 0, obj, o); return n; }, poe2 = (n, x, y, r = 0, v = 1, k = 1) => tr(n, `translate(${f(x)} ${f(y)}) scale(${(v * k).toFixed(3)} ${k.toFixed(3)}) rotate(${f(r)})`);
  const P = {};
  if (tem(0)) { const a = G1(OBJ[0]), b = P.x1 = G1(OBJ[0]); P.cro = a; pratoRaso(a, 122); croissant(a, 6, -10, .84, -3); coado(b); P.v1 = vapor(P.x1, 0, -222, 120); }
  if (tem(1)) {
    P.alvo = G1(DO[1].R.roupa || DO[1].R.tronco); V(P.alvo, coracao(0, 0, 21), 'magenta', [-4, -4], 0);
    P.doces = G1(OBJ[1]); pratoRaso(P.doces, 124, 'creme', 'laranja'); [[-70, -8, 'magenta', 0], [6, -4, 'amarelo', 0], [80, -8, 'ciano', 0], [-34, -58, 'roxo', -4], [44, -58, 'magenta', 5], [4, -110, 'laranja', -3]].forEach(([x, y, c, a]) => macaron(P.doces, x, y, c, .86, a));
    P.mA = apoio(OBJ[1], 1, E.dono, { gesto: 'base', ang: 203, L: 250, objeto: q => { pires(q, 62, 58, 'ciano', 108); cappuccino(q, 62, 60, .94, 'laranja', { pires: false }); } }); P.vG = G1(OBJ[1]); P.vA = vapor(P.vG, 0, 0, 120);
  }
  if (tem(2)) {
    P.pitada = braco(GEN[2], E.dono, { gesto: 'pinca', k: .92, ate: 120 }, undefined, 450); P.col = braco(GEN[2], E.dono, { gesto: 'pinca', k: .92, ate: 120 }, q => { P.creme = colher(G1(q, { transform: 'translate(4 -6) rotate(46)' })); }, 440); P.graos = Array.from({ length: 9 }, () => forma(GEN[2], oval(0, 0, 7), 'choco')); P.tig = G1(OBJ[2]); tigela(P.tig);
    P.ban = G1(OBJ[2]); V(P.ban, oval(0, 0, 276, 46), 'ciano', [-14, -9], .7); forma(P.ban, oval(0, -4, 244, 34), TOM.ciano); const it = (x, y) => { const g = G1(P.ban, { transform: `translate(${x} ${y})` }); return G1(g); };
    P.beb = it(166, 2); poe(P.beb, 0, 0, .94, q => cafeGelo(q)); P.cox = it(-172, 2); poe(P.cox, 0, 0, 1, q => empada(q, 0, 0, 1)); P.cup = it(-6, 14); poe(P.cup, 0, 0, 1.12, q => { P.bolo = boloMini(q); });
  }
  if (tem(3)) {
    P.cli = gente(GEN[3], 'cliA', 1, { vira: 1 }); P.gelo = braco(GEN[3], E.cliA, { alto: 1, k: .94, rot: 3, unha: 'magenta', ate: 170, w: .94 }, q => poe(q, 6, 96, .92, z => cafeGelo(z), 3), 640);
    P.bri = G1(OBJ[3]); pratoRaso(P.bri, 150, 'creme', 'magenta'); [[-84, -8, 'choco', 'laranja'], [-10, -4, 'creme', 'ciano'], [66, -8, 'choco', 'magenta'], [-46, -58, 'creme', 'magenta'], [28, -58, 'choco', 'amarelo']].forEach(([x, y, c, k], i) => brigadeiro(P.bri, x, y, c, k, i + 2));
    P.pao = G1(OBJ[3]); pratoRaso(P.pao, 146); [[-76, -10, 38], [2, -6, 41], [78, -10, 38], [-36, -56, 36], [40, -56, 37]].forEach(([x, y, r]) => paoDeQueijo(P.pao, x, y, r));
    const PLA = G1(GEN[3]); P.cordas = el(PLA, 'path', { d: 'M0 0', fill: 'none', stroke: COR.creme, 'stroke-width': 7 }); P.placa = G1(PLA); P.fe = face(P.placa, 'choco', 'creme', FECHADO, 534); P.ab = face(P.placa, 'creme', 'magenta', ABERTO, 454); P.vira = braco(PLA, E.dono, { gesto: 'pinca', k: .94, ate: 120 }, undefined, 400);
    P.sra = gente(GEN[3], 'cliB', .98, { vira: 1, bocas: ['bico'] }); P.cafe = braco(GEN[3], E.cliB, { gesto: 'mindinho', k: .94, unha: 'magenta', ate: 56, w: .95 }, q => { P.vC = vapor(q, 16, -78, 120); caneca(q, 16, 80, .78, 'ciano'); }, 640); // na frente da moça
  }
  // o interesse: um coração que sai do celular da Eline e chega no peito do dono da casa
  const cora = G1(voo), rabo = fita(cora, '#FFC0D8', .4), cq = G1(cora); V(cq, coracao(0, 0, 30), 'magenta', [-5, -5], .7); pincel(cq, [[-20, -10], [-16, -20], [-6, -23]], 6, '#FFC0D8');
  // avisa a página qual passo está aceso (só com a cena pronta e só quando muda)
  let ultimo = '', pedido = 0; const avisa = () => { if (!B.avisa || pedido) return; pedido = requestAnimationFrame(() => { pedido = 0; const chave = B.passo + B.modo + L.w0 + 'x' + L.h0; if (chave === ultimo || montando()) return; ultimo = chave; B.avisa({ passo: B.passo, passos: B.passos, legenda: B.legenda, livre: B.livre, modo: B.modo }); }); };
  function render(tt, TT = tt) {
    const t = tt + ini, T = TT + ini, { q, lado, X, S, Y, w0: w, h0: h } = L, m = B.mira || 0, ar = i => 2.2 * Math.sin(T * 1.9 + i * 2);
    // câmera do celular: anda de um momento ao outro
    const foco = so ? so - 1 : [1, 2, 3].reduce((a, i) => a + suaviza((t - TI[i] + .35) / .7), 0), pan = lado ? 0 : foco * w; tr(cam, `scale(${q.toFixed(5)})`); tr(mundo, `translate(${f(-pan)} 0)`); tr(balM, `translate(${f(-pan)} 0)`);
    if (montando()) DIV.forEach(g => g.setAttribute('data-t', tt)); if (!so) mostra(DO[3].fora, lado); const agora = so ? so - 1 : TI.filter(a => t >= a).length - 1; B.passo = Math.max(0, agora); avisa();
    for (let i = 0; i < 4; i++) {
      const s = S[i], k = `translate(${f(X[i])} ${f(Y)}) scale(${s.toFixed(5)})`, k2 = `translate(${f(X[i] - pan)} ${f(Y)}) scale(${s.toFixed(5)})`; { const v = lado || so || Math.abs(foco - i) < .9995; mostra(JAN[i], tem(i) && v); mostra(GEN[i], v); mostra(OBJ[i], v); } tr(JAN[i], k); tr(GEN[i], k); tr(OBJ[i], k2);
      // a janela no tamanho do vão
      const jw = (L.w[i] / 2 - (lado ? .0085 * w : .05 * w)) / s, jt = -(Y - L.topo) / s, r = 58 / s * Math.min(1, w / 900 + .35), a = (lado ? 7 : 6) / s, arc = (W, T0, R) => `M${f(-W)} 60V${f(T0 + R)}C${f(-W)} ${f(T0 + R * .4)} ${f(-W + R * .4)} ${f(T0)} ${f(-W + R)} ${f(T0)}H${f(W - R)}C${f(W - R * .4)} ${f(T0)} ${f(W)} ${f(T0 + R * .4)} ${f(W)} ${f(T0 + R)}V60Z`, j = J[i]; j.jw = jw; j.jt = jt;
      j.aro.setAttribute('d', arc(jw + a, jt - a, r + a)); j.v.abre(arc(jw, jt, r)); const H = j.H, ac = tem(i) ? suaviza((t - TI[i] + (lado || so ? 0 : .5)) / .75) : 0; mostra(j.luz.g, ac > 0);
      if (H) { const px = lim(H.x, -jw + 60, jw - 60), sy = ass(t - TI[i], 5, .8); j.luz.abre(ac >= 1 ? 'M-9999 -9999H9999V9999H-9999Z' : ondas(px, H.y1, 30 + ac * 1900, 40, T * .1, 1.4)); if (H.s) { tr(H.s, `translate(${f(px)} ${f(entre(H.y0, Math.max(H.y1, jt + 130), sy) - 6 * m)})`); tr(H.sg, `rotate(${f(T * 4)})`); } H.on.forEach((o, n) => tr(o, `translate(${f(12 * Math.sin(T * .9 + n * 2.1))} ${f(2 * Math.sin(T * 1.6 + n))})`)); if (H.nu) tr(H.nu, `translate(${f(14 * Math.sin(T * .22 + i))} ${f(Math.max(0, jt + 1035))})`); if (H.cid) { const z = lado ? 1 : lim(-jt / 960, 1, 1.5); tr(H.cid, `translate(${lado ? 0 : 60} ${f((HZ + 26) * (1 - z))}) scale(${z.toFixed(3)})`); } if (H.tol) tr(H.tol, `translate(0 ${f(jt)})`); if (H.lu) H.lu.forEach(({ q, x }, n) => tr(q, `translate(${x} ${f(Math.max(-960, jt + 170))}) rotate(${f(1.4 * Math.sin(T * 1.1 + n * 1.7) + 5 * pend(t, TI[i] + .2, 1, 5, 1.6))} 0 -900)`)); if (H.va) { tr(H.va, `translate(0 ${f(Math.max(-1010, jt + 80))})`); H.ut.forEach((q, n) => tr(q, `rotate(${f(1.6 * Math.sin(T * 1.3 + n * 1.9) + 6 * pend(t, TI[i] + .15 + n * .05, 1, 7, 1.8))})`)); } if (H.co) tr(H.co, `rotate(${f(.6 * Math.sin(T * 1.1))} 640 70)`); }
      const x0 = X[i] - L.w[i] / 2, x1 = X[i] + L.w[i] / 2, fr = ret(x0 - 1 - (lado && i === 0 ? L.mg + 20 : 0), Y + L.tampo, x1 - x0 + 2 + (lado && (i === 0 || i === 3) ? L.mg + 20 : 0), h); frente[i].apagada.setAttribute('d', fr); frente[i].acesa.setAttribute('d', fr); frente[i].acesa.setAttribute("opacity", ((so ? 1 : .62) * (tem(i) ? suaviza((t - TI[i]) / .6) : 0)).toFixed(3));
      sulco[i].setAttribute('d', ret(x0 - 1.5, Y + L.tampo, 3, h)); mostra(sulco[i], i > 0 && lado);
    }
    const yb = Y + L.tampo, W2 = w + 40; tampo.setAttribute('d', ret(-20, Y, W2, L.tampo)); luzT.setAttribute('d', ret(-20, Y, W2, 2.5)); quina.setAttribute('d', ret(-20, yb - 1, W2, .013 * h)); beira.setAttribute('d', ret(-20, yb + .012 * h, W2, 5));
    const sobe = (i, at = 0, w0 = 8.2) => 960 * (1 - ass(t - TI[i] - at, w0, .74)), pc = T % 7.3, fica = tt >= DUR - .05;
    // o ciclo aprovado da Eline tem 7 s: 0 olha para nós · 1,2 a 1,6 baixa os olhos para a mão · 1,7 a 3 prova de olhos fechados · 3,3 a 4,9 sorri e pisca. `parada` fica só respirando
    const parada = 5.5 + 1.4 * (.5 - .5 * Math.cos(T * .8));
    /* 1 · o interesse chega no celular da Eline */
    if (EL[0]) {
      const e = aE(0), c = t < 3.2 ? reta(t, [[0, .5], [.35, 1.2], [1.05, 1.62], [1.3, 3.32], [2, 4], [2.6, 4.8], [3.2, 5.5]]) : entre(5.5, parada, lim((t - 3.2) / .6)); if (foco < 2 || lado) { e.lugar(lado ? 26 : 10, -CORTE); e.vivo(c, T, true); }
      const yT = L.tampo / S[0]; tr(P.cro, `translate(${lado ? -228 : -262} ${f(yT * .62)})`); tr(P.x1, `translate(${lado ? 244 : 282} ${f(yT * .56)})`); P.v1(T, 1);
    }
    /* 2 · conversa no balcão */
    if (DO[1]) {
      const DN = oDono(1, foco), e = aE(1);
      const a = sobe(1), b = sobe(1, .14), c = T % 11, idD = fica && c > 6 && c < 7.6, fD = t > 2.5 && t < 3.05 && Math.sin((t - 2.5) * 17) > -.25, ri = t > 3.1 && t < 4.8, fala = fD || (idD && Math.sin(T * 12) > -.1), sim = pend(t, 2.42, 1, 13, 2.8);
      DN.lugar(-262, -CORTE + a); DN.vivo(pc + 1.1, { cab: 3 + 4 * sim + 1.4 * Math.sin(T * 1.2 + 1) - (ri ? 4 - 2 * Math.sin(T * 7) : 0) + (fala ? 2 : 0), dy: ar(1), rot: 1.6, boca: fala ? 'fala' : t > 3.1 ? 'riso' : 'calma', olho: ri ? 'riso' : undefined, sorri: 0, ir: [6, 2], so: -6 * pulso(t, 2.35, 2.45, 2.8, 3) }, 2.4, 5.6);
      const u = t - TI[1], ce = u < 4.4 ? reta(u, [[0, .2], [.7, .8], [.95, 3.36], [2, 3.9], [3, 4.8], [4.4, 5.6]]) : (5.6 + (u - 4.4) * .8) % 7; e.lugar(262, -CORTE + 6 + b); e.vivo(ce, T);
      const ch = t - 2.4; mostra(P.alvo, ch > 0); tr(P.alvo, `translate(-20 444) scale(${esc(1 + .55 * pend(t, 2.4, 1, 13, 5))})`);
      const yT = L.tampo / S[1], yA = yT * .36; P.mA(-196, yA, ass(t - TI[1] - .44, 8, .86), ass(t - TI[1] - .1, 11, .66)); P.vA(T, suaviza((t - TI[1] - .7) / .6)); tr(P.vG, `translate(-134 ${f(yA - 62)})`); tr(P.doces, `translate(116 ${f(yT * .74)}) scale(${esc(ass(t - TI[1] - .25, 9, .7))})`);
    }
    /* 3 · prova, faz careta, acerta: o combo fica na bandeja */
    if (DO[2]) {
      const DN = oDono(2, foco);
      const z = TI[2], a = sobe(2), p1 = pulso(t, z + .38, z + .62, z + .92, z + 1.08), ct = pulso(t, z + .98, z + 1.04, z + 1.5, z + 1.6), pit = ass(t - z - 1.3, 10, .8) - ass(t - z - 1.72, 17, .95), p2 = pulso(t, z + 2.04, z + 2.22, z + 2.4, z + 2.56), bom = t > z + 2.42, pv = Math.max(p1, p2), feliz = t > z + 2.42 && t < z + 3.5, c = T % 9, idl = fica && c > 4 && c < 5.4, x = -150;
      DN.lugar(x, -CORTE + a); DN.vivo(pc + 1.5, { cab: 3 * pv - 5 * ct + 5 * ct * Math.sin((t - z) * 26) * .5 + 4 * lim(pit) - (feliz ? 4 : 0) + 1.3 * Math.sin(T * 1.05), dy: ar(3), rot: -1.2 * ct + 1 * lim(pit), olho: ct > .5 || p2 > .7 ? 'fechado' : pv > .5 || pit > .5 ? 'baixo' : feliz || idl ? 'riso' : undefined, boca: ct > .4 ? 'careta' : pv > .4 ? 'bico' : bom ? 'riso' : 'calma', sorri: 0, ir: [3 + 4 * (t > z + 3.4 ? 1 : 0), 2 + 3 * (t > z + 3.4 ? 1 : 0)], so: 6 * ct - 7 * pulso(t, z + 2.3, z + 2.4, z + 3, z + 3.3), fr: 15 * ct }, 2.9, 6.4);
      poe2(P.col, entre(x + 316 + 26 * lim(pit), x + 186, pv) + 10 * ct, -CORTE + entre(392 + 52 * lim(pit), 224, pv) + a + ar(3) * .6 + 26 * ct, entre(-24, 0, pv) + 6 * ct * Math.sin((t - z) * 20) * .4 + 2 * Math.sin(T * 1.3) * (1 - pv), -1); mostra(P.creme, t < z + 2.3); tr(P.creme, t > z + .78 ? 'translate(0 -48) scale(.68)' : ''); mostra(P.pitada, pit > .01 && t < z + 2.2); poe2(P.pitada, x + 234 + 5 * Math.sin(t * 38) * lim(pit * 3 - 2), -CORTE + 222 + 600 * (1 - pit), 6);
      const yT = L.tampo / S[2], cT = ass(t - z - .12, 8.5, .72); mostra(P.tig, t > z + .12); tr(P.tig, `translate(${x - 128} ${f(yT * .5)}) scale(${esc(cT)})`); P.graos.forEach((g, i) => { const u = (t - z - 1.5 - i * .035) / .22; mostra(g, u > 0 && u < 1); tr(g, `translate(${f(x + 268 + 18 * Math.sin(i * 2.4) + 8 * u)} ${f(-CORTE + 292 + 44 * u * u)})`); });
      const u0 = ass(t - z - .2, 8.5, .72), bate = pend(t, z + 2.98, 1, 14, 6) + pend(t, z + 3.12, .8, 14, 6), solo = lado ? 160 : 176; mostra(P.ban, t > z + .2); tr(P.ban, `translate(${solo} ${f(yT * .66 + 5 * bate)}) rotate(${f(.8 * bate)}) scale(${esc(u0)})`);
      const cai = (n, at) => { const u = lim((t - at) / .26), am = .13 * pend(t, at + .26, 1, 15, 6); mostra(n, t > at); const k = Math.min(1, .35 + u * 1.7); tr(n, `translate(0 ${f(-230 * (1 - u * u))}) scale(${(k * (1 + am)).toFixed(3)} ${(k * (1 - am)).toFixed(3)})`); }; cai(P.cox, z + 2.72); cai(P.beb, z + 2.86); { const am = .05 * pend(t, z + 3, 1, 14, 5); tr(P.cup, `scale(${(1 + am).toFixed(3)} ${(1 - am).toFixed(3)})`); } P.bolo.niveis.forEach((n, i) => n.abre(lim((t - z - 2.44 - i * .15) / .16))); { const u = ass(t - z - 2.94, 12, .6); mostra(P.bolo.topo, u > .01); tr(P.bolo.topo, `translate(0 ${f(-70 * (1 - u))}) scale(1)`); }
    }
    /* 4 · vira a plaquinha e a cidade entra */
    if (DO[3]) {
      const DN = oDono(3, foco);
      const z = TI[3], a = sobe(3), pega = suaviza((t - z - .42) / .3), puxa = pulso(t, z + .72, z + .86, z + .98, z + 1.1), gi = suaviza((t - z - .92) / .62), ri = t > z + 1.35 && t < z + 2.5, c = T % 12, idl = fica && c > 5 && c < 6.6, xd = lado ? -456 : -470, xc = lado ? 46 : 40, xv = lado ? 452 : 462, g0 = J[3], tT = g0.jt;
      DN.lugar(xd, -CORTE + a); DN.vivo(pc + 2.2, { cab: 1.4 * Math.sin(T * 1.1 + 3) + 3 * puxa - (ri || idl ? 4 - 2 * Math.sin(T * 6.8) : 0), dy: ar(4), rot: 1.4 * pega, boca: t > z + 1.3 ? 'riso' : 'calma', olho: ri || idl ? 'riso' : undefined, sorri: 0, ir: [7, t < z + 1.3 ? 5 : 1], so: -6 * pulso(t, z + .9, z + 1.1, z + 1.5, z + 1.8), solto: 2 * pend(t, z + .3, 1, 8, 3) }, .9, 4.4);
      // a placa pende do alto da janela; a mão gira, ela roda no fio e assenta
      const px = lado ? -232 : -240, py = -262, ang = 1.4 * Math.sin(T * 1.3) * (1 - pega * .6) + 5 * puxa - 6 * pend(t, z + 1.45, 1, 7, 2), fi = Math.PI * gi, cw = Math.cos(fi), sx = Math.max(.03, Math.abs(cw)), R = ang / 57.2958, hx = px, hy = tT, dist = py - hy, cx = hx - Math.sin(R) * dist, cy = hy + Math.cos(R) * dist; mostra(P.fe, cw >= 0); mostra(P.ab, cw < 0); tr(P.placa, `translate(${f(cx)} ${f(cy)}) rotate(${f(ang)}) scale(${sx.toFixed(3)} 1)`);
      const ax = 128 * Math.max(.05, Math.abs(cw)), co = Math.cos(R), se = Math.sin(R), pt = (u, v) => `${f(cx + u * co - v * se)} ${f(cy + u * se + v * co)}`; P.cordas.setAttribute('d', `M${pt(-ax, -62)}L${f(hx)} ${f(hy - 20)}L${pt(ax, -62)}`);
      const mx = cx - 196 * entre(1, .3, Math.sin(Math.PI * gi)) + 14, my = cy + 34; mostra(P.vira, t > z + .2); poe2(P.vira, entre(xd + 150, mx, pega), entre(-60, my, pega) + 520 * (1 - ass(t - z - .2, 8, .8)), entre(24, 6, pega) + 10 * puxa - 6 * Math.sin(Math.PI * gi));
      const anda = (at) => { const u = lim((t - z - at) / .95); return { u: 1 - Math.pow(1 - u, 2.2), b: Math.abs(Math.sin(u * 9.4)) * 26 * (1 - u) }; }, A = anda(1.2), V2 = anda(1.42), longe = (w / 2 + 400 * S[3]) / S[3] + 200; mostra(P.cli.fora, A.u > 0); mostra(P.gelo, A.u > 0);
      P.cli.lugar(entre(longe, xc, A.u), -CORTE + 8 - A.b); P.cli.vivo(pc + 3.35, { cab: 2 + 1.4 * Math.sin(T * 1.15 + 1) + 3 * (1 - A.u), dy: ar(5), rot: 2.4 * (1 - A.u), boca: t > z + 1.75 ? 'riso' : 'calma', olho: t > z + 2.1 && t < z + 2.75 || (fica && c > 8 && c < 9.4) ? 'riso' : undefined, sorri: 0, ir: [6, 2], so: -5 * pulso(t, z + 1.6, z + 1.8, z + 2.2, z + 2.5), solto: 3 * Math.sin(T * 9) * (1 - A.u) }, 1.8, 5.2);
      poe2(P.gelo, entre(longe, xc, A.u) - 72, -CORTE + 8 - A.b + 492 + ar(5) * .6, 1.2 * Math.sin(T * 1.2), -1);
      // a senhora chega sorrindo; de tempos em tempos prova o café e volta a rir (de boca fechada o rosto dela parece triste)
      const xs = entre(longe + 200, xv, V2.u), ys = -CORTE + 14 - V2.b, cs = T % 12, gole = fica ? pulso(cs, .9, 1.7, 2.7, 3.5) : 0; mostra(P.sra.fora, V2.u > 0); mostra(P.cafe, V2.u > 0);
      P.sra.lugar(xs, ys); P.sra.vivo(pc + 4.6, { cab: 2.5 * gole + 1.3 * Math.sin(T * 1.05 + 2) - 2.5 * (1 - gole) + 3 * (1 - V2.u), dy: ar(6), rot: 2.2 * (1 - V2.u), boca: gole > .55 ? 'bico' : 'riso', olho: gole > .6 ? 'fechado' : t < z + 1.9 ? undefined : 'riso', sorri: 0, ir: [6, 2], so: -4 * pulso(t, z + 1.9, z + 2.1, z + 2.5, z + 2.8) }, 2.6, 6.1);
      poe2(P.cafe, xs - entre(74, 66, gole), ys + entre(486, 206, gole) + ar(6) * .6, 1.1 * Math.sin(T * 1.15 + 1) * (1 - gole) - 4 * gole, -1); P.vC(T, lim(1 - gole * 6));
      const yT = L.tampo / S[3]; tr(P.pao, `translate(${xd + 26} ${f(yT * .66)})`); tr(P.bri, `translate(${lado ? 326 : 340} ${f(yT * .74)})`); [P.pao, P.bri].forEach((n, i) => { const q = ass(t - z - .3 - i * .16, 9, .7); mostra(n, q > .01); });
      const n = LAMP.length, arco = v => [-g0.jw - 20 + v * (2 * g0.jw + 40), tT + 34 + 300 * v * (1 - v) * (1 + .04 * Math.sin(T * .9))]; { let d = ''; for (let i = 0; i <= 20; i++) { const [x, y] = arco(i / 20); d += `${i ? 'L' : 'M'}${f(x)} ${f(y)}`; } fioN.setAttribute('d', d); } LAMP.forEach((o, i) => { const v = (i + .5) / n, [x, y] = arco(v), liga = z + 1.3 + .05 * i, on = t > liga; tr(o.q, `translate(${f(x)} ${f(y)}) rotate(${f(5 * Math.sin(T * 1.3 + o.a))}) scale(${f((lado ? 1.15 : 1.5) * (1 + .3 * pulso(t, liga, liga + .08, liga + .1, liga + .3)))})`); mostra(o.ap, !on); mostra(o.ac, on); mostra(o.halo, on); o.halo.setAttribute('opacity', (on ? .16 + .14 * (.5 + .5 * Math.sin(T * 1.6 + o.a)) : 0).toFixed(3)); });
    }
    /* o coração que vai do celular ao crachá */
    { const u = (t - 1.2) / 1.22, on = !so || so === 1 ? u > 0 && u < 1 : false, s0 = S[0], s1 = S[1], ROTA = [[X[0] - 40 * s0, Y - 300 * s0], [X[0] + 190 * s0, Y - 760 * s0], [X[1] - 420 * s1, Y - 950 * s1], [X[1] - 80 * s1, Y - 930 * s1], [X[1] + 20 * s1, Y - 620 * s1], [X[1] - 110 * s1, Y - 260 * s1], [X[1] - 282 * s1, Y - 146 * s1]], onde = v => curva(ROTA, suaviza(v) * .5 + v * .5); mostra(cora, on); if (on) { const [x, y] = onde(u), s = S[0] * 1.25; tr(cq, `translate(${f(x)} ${f(y)}) rotate(${f(12 * Math.sin(u * 9))}) scale(${esc(s * Math.min(1, u * 7) * (1 - .25 * lim(u * 5 - 4)))})`); rabo(u, onde, true, S[0] * 34); } }
  }
  return { V: F, B, tamanho, render, DUR, nitidez: () => !so && innerWidth < 700 ? 1.75 : 2 };
};
})();
