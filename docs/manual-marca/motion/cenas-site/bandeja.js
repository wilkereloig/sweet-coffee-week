// Página não encontrada: o garçom chega cerimonioso, ergue a tampa e só há farelo. Olha a bandeja, olha você, limpa o canto da boca e mostra o caminho.
// Computador: ele à direita, texto nos 48% da esquerda. Celular: ele em cima, os 45% de baixo ficam livres.
(() => {
  const { quadro, braco, poseSegura, poseAberta, punho, vive, trilha, BUSTO, vestir, mix } = DUPLA;
  const OURO = 'amarelo', TX = 0, TY = 520, R = 222, RY = 38, HT = 184; // centro e medidas da bandeja e da tampa
  const casaca = (g, P) => {
    const d = BUSTO.h; corpo(g, d, 'creme', TOM.creme, [20, -14], { k: .7, caixa: [-370, 296, 262, 1180] }); riscos(g, [[[-52, 430], [-46, 600], [-52, 1000]]], 6, TOM.creme, { ini: .7, fim: .7 }); [[-40, 486], [-42, 566], [-44, 646], [-46, 726], [-47, 806]].forEach(([x, y]) => forma(g, oval(x, y, 8), 'choco'));
    // casaca magenta de lapela escura, aberta sobre a camisa
    const e = 'M-190 302C-250 324 -304 336 -342 380C-368 412 -366 470 -338 504C-300 540 -276 572 -268 630L-262 1400H-92C-84 1000 -78 760 -104 640C-140 560 -180 430 -190 302Z', a = 'M112 302C190 330 246 354 260 402C272 440 262 478 232 512C206 544 192 580 190 640L196 1400H-22C-16 1000 -4 760 26 640C70 540 108 420 112 302Z';
    [e, a].forEach((q, i) => { projeta(g, d, q, [i ? -12 : 14, 6], TOM.creme, { borra: 13, k: .7 }); corpo(g, q, 'magenta', TOM.magenta, [20, -13], { k: .85, caixa: i ? [-24, 300, 264, 1180] : [-368, 300, -76, 1180] }); }); vinco(g, [[[-262, 520], [-240, 580], [-244, 650]], [[190, 520], [166, 574], [162, 640]]], TOM.magenta, 11);
    corpo(g, 'M-182 306C-196 330 -192 358 -180 398L-146 410L-160 438C-148 530 -124 610 -104 650C-104 560 -132 430 -140 318Z', 'choco', TOM.choco, [8, -9], { k: .8 }); corpo(g, 'M102 306C122 330 128 358 124 398L90 410L104 438C88 530 52 610 26 650C24 560 54 430 64 318Z', 'choco', TOM.choco, [8, -9], { k: .8 });
    corpo(g, 'M-186 290C-196 312 -188 340 -166 368C-136 360 -96 358 -50 374C-104 350 -156 322 -186 290Z', 'creme', TOM.creme, [6, -8], { k: .7 }); corpo(g, 'M106 290C122 312 118 338 100 364C68 358 14 360 -50 374C10 352 72 322 106 290Z', 'creme', TOM.creme, [6, -8], { k: .7 });
    const n = G1(g, { transform: 'translate(-44 376) scale(.92)' }); corpo(n, 'M-6 -4C-40 -44 -92 -50 -104 -36C-110 -10 -108 24 -100 42C-80 52 -36 34 -6 8Z', 'choco', TOM.choco, [6, -8], { k: .7 }); corpo(n, 'M6 -4C36 -44 84 -50 96 -36C102 -10 100 24 92 42C72 52 34 34 6 8Z', 'choco', TOM.choco, [6, -8], { k: .7 }); corpo(n, redondo(-19, -20, 38, 42, 12), 'choco', TOM.choco, [5, -6], { k: .6 }); riscos(n, [[[-22, -6], [-52, -14], [-78, -14]], [[-22, 8], [-50, 14], [-74, 18]], [[22, -6], [48, -14], [72, -14]], [[22, 8], [46, 14], [68, 18]]], 4, LUZ.choco, { at: { opacity: .8 } });
  };
  function bandeja(pai) {
    const g = G1(pai); corpo(g, `M${-R} 0C${-R} ${RY * .8} ${-R * .5} ${RY * 1.5} 0 ${RY * 1.5}C${R * .5} ${RY * 1.5} ${R} ${RY * .8} ${R} 0C${R} ${RY * .5} ${-R} ${RY * .5} ${-R} 0Z`, OURO, TOM[OURO], [0, -10], { k: .8 });
    corpo(g, oval(0, 0, R, RY), OURO, TOM[OURO], [0, -7], { k: .5 }); forma(g, oval(0, 3, R - 24, RY - 10), TOM[OURO]); forma(g, oval(0, 6, R - 26, RY - 11), '#FFD056'); pincel(g, [[-R + 34, 12], [-R * .4, 32], [R * .1, 35]], 5, '#FFF0BC', { at: { opacity: .9 } }); return g;
  }
  // forminha vazia e migalhas: não sobrou nem o bolinho
  function farelo(pai) {
    const g = G1(pai), r = sorte(12); forma(g, oval(-30, 8, 62, 12), TOM[OURO], { opacity: .5 }); const dF = 'M-92 -34C-60 -26 -4 -24 34 -36L10 8C-8 14 -52 14 -70 9Z'; corpo(g, dF, 'ciano', TOM.ciano, [8, -5], { k: .8 }); riscos(recorte(g, dF), [[[-74, -34], [-56, 14]], [[-52, -30], [-42, 16]], [[-30, -28], [-28, 16]], [[-8, -30], [-14, 16]], [[14, -32], [0, 14]]].map(([a, b]) => [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b]), 5, TOM.ciano); corpo(g, 'M-92 -34C-80 -46 -58 -40 -46 -46C-30 -52 -14 -42 2 -47C16 -50 30 -44 34 -36C4 -22 -60 -24 -92 -34Z', 'ciano', TOM.ciano, [0, 6], { k: .5 }); riscos(g, [[[-76, -35], [-40, -40], [16, -38]]], 5, 'marrom', { at: { opacity: .8 } });
    for (let i = 0; i < 44; i++) { const a = r() * 6.283, d = Math.sqrt(r()), x = 14 + d * 160 * Math.cos(a), y = 6 + d * 19 * Math.sin(a), s = 4 + r() * 8; if (x > -100 && x < 44 && y < 11) continue; forma(g, suave([[x - s, y + s * .3], [x - s * .4, y - s * .7], [x + s * .5, y - s * .6], [x + s, y + s * .2], [x + s * .2, y + s * .6]]), ['marrom', 'choco', 'marrom', 'madeira'][i % 4]); } return g;
  }
  function tampa(pai) {
    const g = G1(pai), d = `M${-R + 34} 0C${-R + 30} ${-HT * .72} -106 ${-HT} 0 ${-HT}C106 ${-HT} ${R - 30} ${-HT * .72} ${R - 34} 0C${R - 60} ${RY * .72} ${-R + 60} ${RY * .72} ${-R + 34} 0Z`; corpo(g, oval(0, -HT - 19, 22, 20), OURO, TOM[OURO], [5, -6], { k: .7 }); corpo(g, redondo(-13, -HT - 6, 26, 16, 6), OURO, TOM[OURO], [4, 0], { k: .5 });
    corpo(g, d, OURO, TOM[OURO], [26, -16], { k: .95 }); const c = recorte(g, d); pincel(c, [[112, -20], [122, -80], [80, -138], [30, -162]], 24, '#FFF0BC', { pico: .5, at: { opacity: .85 } }); pincel(c, [[142, -10], [148, -52], [132, -92]], 9, '#FFF0BC', { at: { opacity: .8 } }); pincel(c, [[-142, -10], [-142, -74], [-102, -128]], 12, TOM[OURO], { at: { opacity: .8 } }); pincel(g, [[-R + 40, 0], [-90, 15], [90, 15], [R - 40, 0]], 9, TOM[OURO], { ini: .6, fim: .6 }); return g;
  }
  CENAS.bandeja = (svg, qs) => {
    const X = 4000, CHAO = 640, Q = quadro(svg, (w, h) => {
      const deitada = w / h > 1; // deitada: ele nos 52% da direita · em pé: ele nos 55% de cima, atrás de um balcão escuro
      if (deitada) { const s = Math.min(h / 1150, w * .5 / 1040); return { s, deitada, cx: Math.max(w - 396 * s, 0) - Math.max(0, w * .49 - 1040 * s) * .5, cy: Math.min(h - 800 * s, h * .45) }; }
      const s = Math.min(w / 1080, h * .55 / 960); return { s, deitada, cx: w * .5 + 112 * s, cy: h * .55 - CHAO * s };
    }, -1), { B, cam } = Q;
    // fundo chocolate e o foco de luz: facho do alto e o círculo atrás dele
    forma(cam, ret(-X, -X, 2 * X, 2 * X), 'choco'); const foco = G1(cam); forma(foco, 'M-110 -2400H110L470 0H-470Z', 'creme', { opacity: .09 }); corpo(foco, oval(0, 0, 480), 'creme', TOM.creme, [-9, -7], { k: .5, ate: 3 });
    const grupo = G1(cam), H = pessoa(grupo, 'anselmo', { x: 0, y: 0, k: 1 }), e = H.e; vestir(H, casaca);
    // farelo no canto da boca: é o que entrega o garçom
    const migalha = G1(H.extra), CANTO = H.p.W(98, 124); [[-4, 2, 6], [7, 7, 5], [-13, 11, 4], [9, -5, 3.6], [1, 14, 3.6]].forEach(([a, b, s], i) => { const x = CANTO[0] + a, y = CANTO[1] + b; forma(migalha, suave([[x - s, y], [x, y - s], [x + s, y + s * .2], [x, y + s]]), i % 2 ? 'choco' : 'marrom'); });
    const camadaE = G1(grupo), camadaA = G1(grupo), camadaD = G1(grupo), camB = G1(grupo), camadaM = G1(grupo);
    const leva = braco(e, { S: [-268, 424], rs: 84, L1: 226, L2: 230, w: 1.06, ate: 66, poses: [poseAberta(e)], aceso: [104, -20], onde: { tudo: camadaE } });
    const bj = G1(camB); bandeja(bj); const resto = farelo(bj); const tp = G1(camB); tampa(tp);
    const poses = [poseSegura(e, { gesto: 'pinca' }), poseSegura(e, { gesto: 'indicador' })], S2 = [194, 430];
    const age = braco(e, { S: S2, rs: 64, L1: 256, L2: 280, v: -1, w: 1.06, ate: 76, poses, aceso: [40, 118], onde: { tudo: camadaD, mao: camadaM } });
    const mostraA = braco(e, { S: S2, rs: 64, L1: 236, L2: 240, v: 1, w: 1.06, ate: 70, poses: [poseAberta(e)], aceso: [66, -50], onde: { tudo: camadaA } });
    // balcão escuro que apoia a cena no celular e deixa o texto livre embaixo
    const chao = G1(cam); forma(chao, ret(-X, CHAO, 2 * X, X), 'choco'); forma(chao, ret(-X, CHAO, 2 * X, 8), 'marrom');

    // ---- o tempo ----
    const T_PARA = 1.55, T_ERGUE = 2.2, T_ABRIU = 2.85, T_VE = 3.25, T_OLHA = 4.15, T_BAIXA = 4.35, T_BOCA = 5.55, T_LIMPOU = 6.1, T_MOSTRA = 6.85, DUR = 8.6, TOPO = -HT - 14;
    function render(t, T = t) {
      const pc = B.P.deitada; mostra(chao, !pc); tr(foco, 'translate(46 176)');
      // chega em dois passos, para, endireita as costas
      const anda = 1 - Math.pow(1 - lim(t / T_PARA), 2.1), x = (B.e + 90) * (1 - anda), passo = (1 - rampa(t, T_PARA - .35, T_PARA)) * Math.abs(Math.sin(t * 5.2)), bal = pend(t, T_PARA - .2, 1, 8, 3);
      tr(grupo, `translate(${f(x)} ${f(-13 * passo)})`);
      const resp = Math.sin(T * 1.6), abre = rampa(t, T_ERGUE, T_ABRIU), ve = pulso(t, T_VE - .22, T_VE + .12, T_OLHA - .1, T_OLHA + .22), limpa = pulso(t, T_BOCA - .35, T_BOCA - .05, T_LIMPOU, T_LIMPOU + .3), indica = rampa(t, T_LIMPOU + .15, T_MOSTRA), rumo = pulso(t, T_LIMPOU + .2, T_LIMPOU + .5, T_MOSTRA + .15, T_MOSTRA + .5), pose = pulso(t, T_PARA - .1, T_PARA + .2, T_ERGUE + .3, T_VE);
      const dy = 2.2 * resp - 9 * pose + 5 * ve + 6 * indica + 6 * pulso(t, T_ERGUE - .14, T_ERGUE, T_ERGUE + .06, T_ERGUE + .24), desl = 2 * bal, rot = .5 * bal + 1.4 * indica - .8 * pose;
      vive(H, T, { cab: -4 * pose + 11 * ve + 2 * bal + 1 * Math.sin(T * 1.05) + 5 * indica * (1 - .35 * rampa(t, T_MOSTRA + .2, T_MOSTRA + .7)) - 3 * limpa, dy, rot, ri: t > T_LIMPOU + .35, ir: [-6 * (1 - ve) * (1 - rumo) + 5 * ve + 9 * rumo - 1 * (t < T_PARA ? 1 - anda : 0) + 13 * pulso(t, T_BOCA - .1, T_BOCA + .05, T_LIMPOU - .2, T_LIMPOU), 8 * ve - 2 * pulso(t, T_BOCA - .1, T_BOCA + .05, T_LIMPOU - .2, T_LIMPOU) + 2 * rumo], abre: 1 - .26 * ve - .14 * pose - .1 * limpa, so: -8 * pose * abre - 12 * pulso(t, T_VE + .15, T_VE + .3, T_OLHA + .7, T_OLHA + 1.2) - 5 * indica, solto: 2 * bal }, [2.05, 4.05, 9.9]);
      mostra(migalha, t < T_BOCA + .3); mostra(resto, t > T_ERGUE);
      const O1 = [-268 + desl, 424 + dy], O2 = [S2[0] + desl, S2[1] + dy], by = TY + .6 * dy - 5 * pulso(t, T_ERGUE, T_ERGUE + .15, T_ERGUE + .3, T_ABRIU) + 4 * pend(t, T_ABRIU, 1, 10, 4), inc = 1.2 * bal + 2.2 * passo * Math.sin(t * 5.2) * .5 + 1.4 * pend(t, T_ABRIU, 1, 9, 3);
      leva.poe(TX - 18 + desl, by + 82, -4 + inc, 0, O1, [-338, 640 + .4 * dy]); tr(bj, `translate(${TX + desl} ${f(by)}) rotate(${f(inc)})`);
      // mão que age: [x, y, giro da mão, cotovelo x, y, giro da tampa]; (x, y) = pega
      const K0 = [TX + desl, by + TOPO, -28, 352, 560, inc];
      if (t < T_BAIXA + .72) { const [hx, hy, g, cx, cy, gt] = trilha(t, [[T_ERGUE - .16, K0], [T_ERGUE, [K0[0], K0[1] + 5, -28, 354, 566, inc]], [T_ERGUE + .3, [90, 226, -14, 392, 500, 6]], [T_ABRIU, [358, 258, 10, 456, 496, 56]], [T_ABRIU + .2, [350, 275, 8, 456, 505, 52]], [T_BAIXA, [350, 273 + 2 * resp, 8, 456, 505, 52]], [T_BAIXA + .14, [350, 258, 9, 456, 497, 54]], [T_BAIXA + .27, [430, 392, -34, 364, 446, 40]], [T_BAIXA + .42, [440, 556, -76, 408, 318, 22]], [T_BAIXA + .72, [440, 910, -76, 430, 560, 6]]]); age.poe(hx, hy, g, 0, O2, [cx, cy]); tr(tp, `translate(${f(hx)} ${f(hy)}) rotate(${f(gt)}) translate(0 ${-TOPO})`); mostra(tp, true); }
      else { mostra(tp, false); const esf = pulso(t, T_BOCA, T_BOCA + .12, T_BOCA + .16, T_BOCA + .3) + pulso(t, T_BOCA + .3, T_BOCA + .4, T_BOCA + .44, T_LIMPOU), g0 = -16, tip = punho({ pulso: [4, -98] }, -1, 0, 0, g0), bx = CANTO[0] - tip[0] + 3 + 9 * esf, byy = CANTO[1] - tip[1] + dy + 8 * esf; const [hx, hy, g, cx, cy] = trilha(t, [[T_BAIXA + .72, [440, 910, -76, 430, 560]], [T_BAIXA + .84, [360, 660, -66, 420, 500]], [T_BOCA - .22, [bx + 60, byy + 90, g0 - 6, 414, 540]], [T_BOCA, [bx, byy, g0, 404, 520]], [T_LIMPOU, [bx, byy, g0, 404, 520]], [T_LIMPOU + .3, [250, 330, 20, 372, 600]]]); age.poe(hx, hy, g, 1, O2, [cx, cy]); }
      // mão aberta que mostra o texto: para o lado no computador, para baixo no celular
      const vai = t > T_LIMPOU + .26; age.some(!vai); mostraA.some(vai);
      if (vai) { const z = pend(t, T_MOSTRA - .04, 1, 9, 3.4), fim = pc ? [378, 512, -9, 246, 612] : [338, 478, 18, 238, 570], [wx, wy, g, cx, cy] = trilha(t, [[T_LIMPOU + .26, [300, 380, -64, 340, 600]], [T_MOSTRA, fim]]), a = (g + 5 * z + .8 * resp) / 57.2958; mostraA.poe(wx + 150 * Math.cos(a), wy + 150 * Math.sin(a) + dy + 3 * z, g + 5 * z + .8 * resp, 0, O2, [cx, cy + .6 * dy]); }
    }
    return { V: Q.V, B, tamanho: Q.tamanho, render, DUR };
  };
})();
