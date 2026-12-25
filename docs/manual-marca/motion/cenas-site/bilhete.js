// Confirmação dos três formulários: o bilhete chega pelo balcão, o rapaz da cozinha pega, lê, prende na régua e confirma com a cabeça.
// &cor=01AFCC, FDBB1A ou FEF0DD (sem #) pinta o fundo; balcão, bilhete e régua acompanham.
(() => {
  const { quadro, bracoNu, poseSegura, posePousada, vive, trilha, vestir, mix } = DUPLA;
  const CORES = { '01AFCC': { fundo: 'ciano', balcao: 'laranja', papel: 'creme', avental: 'amarelo', outros: ['amarelo', 'creme'] }, FDBB1A: { fundo: 'amarelo', balcao: 'ciano', papel: 'creme', avental: 'laranja', outros: ['creme', 'creme'] }, FEF0DD: { fundo: 'creme', balcao: 'ciano', papel: 'amarelo', avental: 'amarelo', disco: 'laranja', outros: ['amarelo', 'laranja'] } };
  const TAMPO = 520, FRENTE = 748, REGUA = -140, LP = 156, HP = 214, PEGA = [50, 74]; // PEGA = onde os dedos seguram o papel
  // papel de comanda: borda de baixo picotada, linhas escritas à mão (sem texto legível)
  const contorno = () => { let d = `M${-LP / 2} ${-HP / 2}H${LP / 2}V${HP / 2 - 8}`; const n = 9; for (let i = n - 1; i >= 0; i--) d += `L${f(-LP / 2 + LP * (i + .5) / n)} ${HP / 2 + 6}L${f(-LP / 2 + LP * i / n)} ${HP / 2 - 8}`; return d + 'Z'; };
  function comanda(pai, cor, semente = 1) {
    const g = G1(pai), d = contorno(), tinta = 'choco', r = sorte(semente); corpo(g, d, cor, TOM[cor], [-9, -9], { k: .6 }); const face = G1(g), y0 = -HP / 2;
    pincel(face, [[-52, y0 + 44], [-20, y0 + 41], [18, y0 + 45]], 11, tinta, { ini: .7, fim: .5 }); [0, 1, 2, 3].forEach(i => { const y = y0 + 80 + i * 27, w = 60 + r() * 42; pincel(face, [[-54, y], [-54 + w * .35, y - 3], [-54 + w * .7, y + 2], [-54 + w, y - 1]], 6, tinta, { ini: .5, fim: .3, at: { opacity: .8 } }); }); return { g, face };
  }
  // camiseta creme de gola redonda e avental de alça, com botão nas duas pontas do peito
  const TRONCO_J = 'M-150 294C-206 322 -262 332 -300 368C-330 404 -328 458 -302 490C-270 522 -248 556 -242 614L-238 1400H176L170 624C172 570 184 530 206 502C234 472 246 438 232 402C216 358 160 330 84 300C44 330 -104 334 -150 294Z';
  const roupa = av => (g, P) => {
    const d = TRONCO_J, A = TOM[av]; corpo(g, d, 'creme', TOM.creme, [22, -14], { k: .85, caixa: [-332, 296, 242, 760] }); vinco(g, [[[-226, 400], [-200, 460], [-206, 540]], [[172, 396], [146, 452], [152, 530]]], TOM.creme, 11);
    const q = 'M-176 424C-106 442 10 442 76 422C88 488 122 540 136 624V1400H-250V624C-230 540 -190 486 -176 424Z'; const cs = recorte(g, d); ['M-176 440L-192 280L-152 280L-140 446Z', 'M34 444L50 280L90 280L72 432Z'].forEach(a => { projeta(cs, d, a, [-7, 5], TOM.creme, { borra: 9, k: .7 }); corpo(cs, a, av, A, [7, 0], { k: 0 }); }); projeta(g, d, q, [-8, -4], TOM.creme, { borra: 11, k: .6 }); corpo(g, q, av, A, [20, -12], { k: .85, caixa: [-252, 412, 142, 760] }); risco(g, 'M-164 440C-100 456 10 456 68 437', CLARO[av], 5, { 'stroke-dasharray': '12 11' }); [[-155, 446], [54, 443]].forEach(([x, y]) => { corpo(g, oval(x, y, 12), 'choco', TOM.choco, [3, -3], { k: 0 }); forma(g, oval(x + 4, y - 4, 3), 'creme'); });
    const go = 'M-150 288C-142 282 -132 281 -124 286C-82 330 18 328 54 283C62 278 72 279 80 286C40 358 -102 362 -164 300C-158 297 -153 293 -150 288Z'; projeta(g, d, go, [-4, 12], TOM.creme, { borra: 10, k: .9 }); corpo(g, go, 'creme', TOM.creme, [6, -7], { k: .75 }); pincel(g, [[-162, 303], [-104, 344], [-42, 353], [28, 338], [78, 290]], 4.5, TOM.creme, { ini: .5, fim: .5 });
  };
  CENAS.bilhete = (svg, qs) => {
    const C = CORES[(qs.get('cor') || '01AFCC').toUpperCase()] || CORES['01AFCC'], X = 4000;
    // painel quadrado, faixa baixa ou tela larga: a pessoa enche a altura e a régua vai até a borda direita
    const Q = quadro(svg, (w, h) => { const a = w / h, alto = a < .8 ? 1240 : 1130, s = Math.min(h / alto, w / (a < .8 ? 1010 : 975)); return { s, cx: w * .5 - s * (a < .8 ? 100 : a > 1.2 ? 130 : 150), cy: h - s * (h / s - 362 - Math.max(0, (h / s - alto) * .42)) }; }), { B, cam } = Q;
    forma(cam, ret(-X, -X, 2 * X, 2 * X), C.fundo);
    // no fundo creme a camiseta sumiria: um disco de cor atrás dele segura o contorno
    // o divisor (grupo vazio que só muda durante a medição) deixa o fundo liso fora da peça guardada do disco: 24 MB viram 7
    const div = G1(cam); if (C.disco) corpo(G1(cam, { transform: 'translate(30 108)' }), selo(0, 0, 440, 40), C.disco, TOM[C.disco], [-20, -16], { k: .5 });
    // régua de comandas: presa no alto, com as que já chegaram
    const RX = 306, regua = G1(cam), hastes = G1(regua); [RX + 46, RX + 640].forEach(x => forma(hastes, ret(x - 5, -X, 10, X + REGUA), 'choco')); forma(regua, redondo(RX, REGUA - 24, 3000, 30, 12), 'choco');
    const ja = [[598, 2], [780, 5], [1010, 9], [1250, 4]].filter(([x]) => x + LP / 2 < B.d).map(([x, s], i) => { const g = G1(regua), c = comanda(G1(g, { transform: `translate(0 ${HP / 2 - 10})` }), C.outros[i % 2], s); return { g, x, i }; });
    const jonas = pessoa(cam, 'jonas', { x: 0, y: 0, k: 1 }), e = jonas.e; vestir(jonas, roupa(C.avental)); jonas.G.tronco.dataset.ate = TAMPO + 40; // o resto do corpo fica atrás do balcão
    // balcão
    const bal = G1(cam); V(bal, ret(-X, TAMPO, 2 * X, FRENTE - TAMPO), C.balcao, [0, 14], .55, { ate: 2, caixa: [-1500, TAMPO, 1700, FRENTE] }); forma(bal, ret(-X, FRENTE, 2 * X, X), TOM[C.balcao]); forma(bal, ret(-X, FRENTE, 2 * X, 26), LUZ[C.balcao]); for (let x = -1500; x < 1700; x += 118) forma(bal, ret(x, FRENTE + 26, 5, 900), C.balcao, { opacity: .35 });
    // o café dele, que esfria devagar: é o que segue vivo depois da ação
    const cafe = G1(cam), fumaca = vapor(cafe, 588, 530, 130, C.fundo === 'creme' ? '#E3BF92' : '#FFF6EA'); xicara(G1(cafe), 588, 610, .8, 'magenta', { pires: 1 });
    const camadaE = G1(cam), camadaD = G1(cam), labio = G1(cam);
    // braço da esquerda da tela: apoiado do começo ao fim
    const perto = bracoNu(e, { S: [-252, 420], rs: 74, L1: 210, L2: 210, poses: [posePousada(e)], aceso: [116, 2], onde: { tudo: camadaE } });
    // braço da direita: pega, lê e prende
    const poses = [poseSegura(e, { gesto: 'pinca' }), posePousada(e)], longe = bracoNu(e, { S: [172, 420], rs: 72, L1: 250, L2: 262, lado: -1, v: -1, poses, aceso: [48, 168], onde: { tudo: camadaD } });
    const bilG = G1(camadaD); longe.atras.after(bilG); const papel = comanda(bilG, C.papel, 1), naMesa = G1(cam); comanda(naMesa, C.papel, 1); labio.before(naMesa);
    // o lábio da régua fecha por cima do papel
    V(labio, redondo(RX - 12, REGUA - 12, 3000, 30, 14), 'choco', [0, 8], .5, { caixa: [RX - 12, REGUA - 12, 1900, REGUA + 18] }); pincel(labio, [[RX + 8, REGUA - 3], [RX + 200, REGUA - 4], [RX + 420, REGUA - 3]], 4, LUZ.choco, { at: { opacity: .7 } });

    // ---- o tempo ----
    const T_CHEGA = .15, T_PEGA = 1.72, T_LE = 2.5, T_SOBE = 4.05, T_PRENDE = 4.82, T_SOLTA = 5.0, T_POUSA = 5.72, DUR = 7.6, PRESO = [416, REGUA + HP / 2 - 8];
    const mesa = [168, 712], DEITA = .44;
    // volta em arco: [punho x, y, giro, cotovelo x, y] vira posição da mão
    const volta = t => { const [wx, wy, g, cx, cy] = trilha(t, [[T_SOLTA, [PRESO[0] + 66, PRESO[1] + 200, 80, 440, 450]], [T_SOLTA + .18, [PRESO[0] + 84, PRESO[1] + 236, 78, 446, 474]], [T_SOLTA + .44, [360, 430, 44, 428, 556]], [T_POUSA - .06, [148, 566, -2, 366, 580]], [T_POUSA + .04, [136, 583, -5, 356, 584]]]), a = g / 57.2958; return [wx - 150 * Math.cos(a), wy - 150 * Math.sin(a), g, cx, cy]; };
    function render(t, T = t) {
      if (!('pronta' in svg.dataset)) div.setAttribute('data-t', t);
      const resp = Math.sin(T * 1.7), sim = pulso(t, 5.95, 6.12, 6.16, 6.4) + .8 * pulso(t, 6.44, 6.6, 6.64, 6.94), dy = 2.4 * resp + 7 * sim - 9 * pulso(t, T_SOBE + .1, T_PRENDE - .1, T_SOLTA, T_POUSA) + 5 * pulso(t, T_SOBE - .15, T_SOBE + .05, T_SOBE + .1, T_SOBE + .3), OD = [172, 420 + dy - 26 * pulso(t, T_SOBE + .1, T_PRENDE - .1, T_SOLTA, T_POUSA)], OE = [-252, 420 + dy];
      const lendo = pulso(t, T_LE - .3, T_LE, T_SOBE - .1, T_SOBE + .15), prende = pulso(t, T_SOBE + .1, T_SOBE + .4, T_SOLTA, T_SOLTA + .35), segue = pulso(t, .2, .45, T_LE - .3, T_LE), olha = rampa(t, T_SOLTA + .3, T_SOLTA + .62), linha = ((t - T_LE) * 1.7) % 1;
      // cabeça e olhar: acompanha o papel, lê linha por linha, mira a régua e volta para quem enviou
      const chega = lim((t - T_CHEGA) / 1.1), irX = -3 * (1 - segue - lendo - prende) * (1 - olha) + segue * mix(9, 4, chega) + lendo * mix(1, 7, linha) + prende * 9 - 7 * olha, irY = 7 * segue + lendo * (6 + 2 * rampa(t, T_LE, T_SOBE)) - 7 * prende;
      vive(jonas, T, { cab: 7 * segue * (1 - .3 * chega) + 11 * lendo - 7 * prende + 1.2 * Math.sin(T * 1.1) * (1 - lendo) + 12 * sim - 1.5 * olha, dy, rot: 1.2 * lendo + 2.6 * prende, ri: t > 3.55 && t < T_SOBE || t > T_SOLTA + .1, ir: [irX, irY], abre: 1 - .24 * lendo - .16 * segue, so: -7 * pulso(t, T_LE + .35, T_LE + .55, T_LE + .8, T_LE + 1.1) - 6 * pulso(t, .3, .5, .9, 1.2) - 4 * olha, solto: 2 * sim }, [1.55, 5.2, 9.6]);
      perto.poe(2, 590 + .5 * dy, 4, 0, OE, [-338, 586 + .6 * dy]);
      // mão da direita: [x, y, giro, cotovelo x, cotovelo y] pela pega
      const M = [mesa[0], mesa[1]], P1 = [PRESO[0] + PEGA[0], PRESO[1] + PEGA[1]];
      const K = trilha(t, [[1.0, [70, 600, -46, 392, 540]], [T_PEGA - .34, [M[0] + 30, M[1] - 84, -78, 420, 484]], [T_PEGA, [M[0], M[1], -82, 430, 500]], [T_PEGA + .16, [M[0], M[1] + 3, -80, 430, 506]], [(T_PEGA + T_LE) / 2 + .04, [206, 520, -16, 440, 590]], [T_LE, [262, 352, 2, 400, 612]], [T_SOBE, [262, 354, 2, 400, 612]], [T_SOBE + .16, [256, 372, 0, 396, 618]], [T_PRENDE, [P1[0], P1[1] - 6, 44, 440, 446]], [T_SOLTA, [P1[0], P1[1], 44, 440, 450]]]);
      const solto = t < 1.12 || t > T_SOLTA;
      if (solto) { // a mão aberta solta o papel e desce até pousar sobre a outra
        const D = t < 2 ? trilha(t, [[.92, [-14, 596, -5, 356, 584]], [1.12, [44, 556, -16, 384, 562]]]) : volta(t), y = D[1] + (t > T_POUSA || t < .92 ? .5 * dy : 0) + pend(t, T_POUSA, 4, 14, 7); longe.poe(D[0], y, D[2], 1, OD, [D[3], D[4]]); }
      else { longe.poe(K[0], K[1] + (t > T_LE - .2 && t < T_SOBE ? 1.6 * Math.sin(T * 2.2) : 0), K[2], 0, OD, [K[3], K[4]]); }
      // o papel: escorrega, deita, sobe virado para ele, prende
      const u = lim((t - T_CHEGA) / 1.15), vem = 1 - Math.pow(1 - u, 3.2), bate = pend(t, T_PRENDE + .02, 1, 13, 3.2); mostra(bilG, t >= T_PEGA); mostra(naMesa, t > T_CHEGA - .05 && t < T_PEGA);
      if (t < T_PEGA) { const x = mix(Math.max(B.d + 160, 700), M[0], vem), gi = mix(26, -7, vem) + pend(t, 1.0, 2, 12, 6); tr(naMesa, `translate(${f(x)} ${M[1]}) scale(1 ${DEITA}) skewX(-16) rotate(${f(gi)}) translate(${-PEGA[0]} ${-PEGA[1]})`); }
      else if (t < T_SOLTA) { const k = rampa(t, T_PEGA + .1, T_PEGA + .5), vira = rampa(t, T_PEGA + .25, T_LE - .1) * (1 - rampa(t, T_SOBE + .15, T_PRENDE - .15)), sx = Math.cos(vira * 3.1416) * mix(1, .92, vira), gi = mix(mix(-7, 6, k), 0, rampa(t, T_SOBE, T_PRENDE - .1)) - 5 * pulso(t, T_SOBE + .1, T_SOBE + .4, T_PRENDE - .3, T_PRENDE); const y = K[1] + (t > T_LE - .2 && t < T_SOBE ? 1.6 * Math.sin(T * 2.2) : 0);
        tr(bilG, `translate(${f(K[0])} ${f(y)}) rotate(${f(gi)}) scale(1 ${mix(DEITA, 1, k).toFixed(3)}) skewX(${f(-16 * (1 - k))}) scale(${(Math.abs(sx) < .05 ? .05 : sx).toFixed(3)} 1) translate(${f(-PEGA[0] * Math.sign(sx || 1))} ${-PEGA[1]})`); papel.face.setAttribute('opacity', sx < 0 ? .22 : 1); }
      else { tr(bilG, `translate(${PRESO[0]} ${REGUA - 4}) rotate(${f(5 * bate + .9 * Math.sin(T * 1.3))}) translate(0 ${HP / 2 - 4})`); papel.face.setAttribute('opacity', 1); }
      mostra(cafe, B.d > 690); fumaca(T, 1);
      ja.forEach(({ g, x, i }) => tr(g, `translate(${x} ${REGUA}) rotate(${f((i ? 1.4 : 3) * pend(t, T_PRENDE + .08 + i * .07, 1, 11, 2.6) + .8 * Math.sin(T * 1.2 + i * 1.7) + (i % 2 ? 1 : -1.4))})`));
      tr(regua, `translate(0 ${f(4 * pend(t, T_PRENDE, 1, 20, 7))})`); tr(labio, `translate(0 ${f(4 * pend(t, T_PRENDE, 1, 20, 7))})`);
    }
    return { V: Q.V, B, tamanho: Q.tamanho, render, DUR };
  };
})();
