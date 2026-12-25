// Quero participar (Wilker, 25/12: "não gosto dessa página, planeja e construa melhor"): um balcão só, duas metades.
// De um lado a casa fecha o combo; a bandeja desliza pelo balcão até quem prova, com a marca no copo, na sacola e no display.
// O balcão, o fundo e o texto são da página. c = altura livre, em px, entre o texto e o balcão (cabe o que está em cima dele). a e b = "x,y,larg,alt" em px do lugar de cada pessoa; y = a borda de trás do balcão.
// (0, 0) = meio da pessoa da casa, na borda do balcão. No computador as metades ficam lado a lado; no celular, uma embaixo da outra.
(() => {
  const { quadro } = DUPLA, X = 4000, K = .62, YE = -446, ALTO = 690, LARG = 436;
  // "Sua marca", na letra do site, com 100 de largura e o meio no (0, 0)
  const SUA_MARCA = 'M-12 -19.1V-14.3H-16.8L-16.9 -16.6Q-18 -16.9 -19.4 -16.9Q-20.5 -16.9 -21.3 -16.5Q-22.2 -16.1 -22.2 -15.2Q-22.2 -14.3 -21.4 -13.9Q-20.5 -13.5 -18.8 -13.3Q-17.2 -13.1 -15.9 -12.8Q-14.6 -12.4 -13.4 -11.8Q-12.1 -11.1 -11.4 -9.8Q-10.7 -8.6 -10.7 -6.9Q-10.7 -3.8 -13.3 -2.1Q-15.8 -0.5 -19.5 -0.5Q-24.5 -0.4 -27.8 -3.2V-8.2H-23L-22.9 -5.9Q-21.2 -5.3 -19.5 -5.3Q-18 -5.3 -17.2 -5.7Q-16.3 -6.2 -16.3 -7.1Q-16.3 -8.4 -19.7 -8.8Q-21 -8.9 -22.1 -9.1Q-23.1 -9.3 -24.3 -9.8Q-25.4 -10.2 -26.1 -10.9Q-26.9 -11.6 -27.4 -12.7Q-27.8 -13.8 -27.8 -15.2Q-27.8 -16.8 -27.1 -18Q-26.3 -19.3 -25.1 -20Q-23.8 -20.7 -22.4 -21.1Q-20.9 -21.5 -19.4 -21.5Q-15 -21.5 -12 -19.1ZM-7.8 -11.2H-9.6V-15.1H-2.5V-7.3Q-2.5 -6.1 -1.9 -5.5Q-1.4 -5 -0.5 -5Q0.5 -5 1.2 -5.6Q1.9 -6.3 1.9 -7.6V-11.2H-0V-15.1H7.1V-4.9H9V-1H2.4L2.2 -2.5Q0.6 -0.6 -2.2 -0.7Q-4.7 -0.7 -6.2 -2.2Q-7.8 -3.8 -7.8 -7.3ZM21.2 -13.6 21.5 -15.1H28.1V-11.2H26.2V-4.9H28.1V-1H21.6L21.3 -2.6Q20.5 -1.6 19.2 -1.1Q18 -0.7 16.7 -0.8Q13.7 -0.9 12 -2.9Q10.3 -4.9 10.3 -8.1Q10.3 -11.2 12.2 -13.3Q14.1 -15.4 17.1 -15.4Q20.1 -15.4 21.2 -13.6ZM18.3 -11.2Q17 -11.2 16.2 -10.3Q15.5 -9.4 15.5 -8.1Q15.5 -6.7 16.3 -5.8Q17.1 -5 18.3 -5Q19.6 -5 20.4 -5.9Q21.2 -6.8 21.2 -8.1Q21.2 -9.5 20.4 -10.3Q19.7 -11.2 18.3 -11.2ZM-32.8 17.1H-31.5V21H-39.4V17.1H-38.1V13Q-38.1 11.8 -38.5 11.3Q-39 10.8 -39.7 10.8Q-40.6 10.8 -41.2 11.4Q-41.8 12.1 -41.8 13.1V17.1H-40.5V21H-49.2V17.1H-47.2V10.5H-49.1V6.5H-42.6L-42.2 8.1Q-40.7 6.2 -38 6.3Q-35.4 6.3 -34.4 8.3Q-32.7 6.2 -29.4 6.2Q-26.9 6.2 -25.3 7.9Q-23.7 9.5 -23.7 13V17.1H-21.7V21H-30.3V17.1H-29.1V13Q-29.1 11.9 -29.6 11.4Q-30.1 10.8 -30.8 10.8Q-31.6 10.8 -32.2 11.4Q-32.8 12 -32.8 13ZM-9.3 8 -9 6.5H-2.2V10.5H-4.2V17H-2.2V21H-9L-9.2 19.4Q-10.1 20.4 -11.4 20.9Q-12.6 21.3 -14 21.2Q-17.1 21.1 -18.8 19Q-20.6 17 -20.6 13.7Q-20.6 10.5 -18.6 8.3Q-16.7 6.2 -13.5 6.2Q-10.5 6.2 -9.3 8ZM-12.3 10.5Q-13.7 10.5 -14.4 11.4Q-15.2 12.3 -15.2 13.7Q-15.2 15.2 -14.4 16Q-13.6 16.9 -12.3 16.9Q-11 16.9 -10.2 16Q-9.3 15 -9.3 13.7Q-9.3 12.3 -10.1 11.4Q-10.9 10.5 -12.3 10.5ZM1.6 10.4H-0.4V6.5H6.3L6.7 8.1Q8.1 6.2 10.5 6.2Q12.9 6.2 14.3 7.7L12.2 11.8Q11.2 11.1 9.7 11.1Q7 11.1 7 14V17H9V21H-0.4V17H1.6ZM26.9 15.6 29.7 18.7Q28.5 19.9 26.8 20.6Q25.1 21.3 23.4 21.3Q19.7 21.3 17.2 19.3Q14.8 17.3 14.8 13.7Q14.8 10.1 17.2 8.1Q19.6 6.1 23.3 6.1Q26.9 6.1 29.2 8L29 12.4H24.7V10.6Q24 10.4 23.7 10.4Q22.1 10.4 21.2 11.3Q20.3 12.2 20.3 13.7Q20.3 15 21.2 15.9Q22.1 16.8 23.6 16.8Q25.5 16.8 26.9 15.6ZM42 8 42.3 6.5H49.1V10.5H47.2V17H49.1V21H42.4L42.1 19.4Q41.3 20.4 40 20.9Q38.7 21.3 37.4 21.2Q34.2 21.1 32.5 19Q30.7 17 30.7 13.7Q30.7 10.5 32.7 8.3Q34.6 6.2 37.8 6.2Q40.8 6.2 42 8ZM39 10.5Q37.7 10.5 36.9 11.4Q36.1 12.3 36.1 13.7Q36.1 15.2 36.9 16Q37.7 16.9 39 16.9Q40.3 16.9 41.1 16Q42 15 42 13.7Q42 12.3 41.2 11.4Q40.4 10.5 39 10.5Z';
  const letreiro = (pai, x, y, k, cor, r = 0) => forma(G1(pai, { transform: `translate(${x} ${y}) rotate(${r}) scale(${k})` }), SUA_MARCA, cor);
  function copoMarca(pai) {
    const g = G1(pai); V(g, 'M-66 -236L-46 0C-20 8 20 8 46 0L66 -236Z', 'creme', [16, -4], .8);
    V(g, 'M-65 -222L-58 -138C-20 -130 20 -130 58 -138L65 -222C22 -214 -22 -214 -65 -222Z', 'magenta', [14, -4], .8); letreiro(g, 0, -176, .92, 'creme');
    V(g, 'M-73 -250C-40 -244 40 -244 73 -250L69 -229C30 -221 -30 -221 -69 -229Z', 'choco', [10, -3], 0); V(g, 'M-62 -272C-30 -280 30 -280 62 -272L66 -248C30 -242 -30 -242 -66 -248Z', 'choco', [10, -3], 0); return g;
  }
  function sacola(pai) {
    const g = G1(pai); risco(g, 'M-46 -214C-46 -306 46 -306 46 -214', 'choco', 9); V(g, 'M-74 -206L-52 -250L-26 -222L4 -262L30 -224L56 -248L76 -206Z', 'creme', [-6, -6], .6);
    V(g, 'M-104 -214H104L96 0C40 6 -40 6 -96 0Z', 'magenta', [-18, -8], .85); pincel(g, [[62, -210], [68, -110], [62, -2]], 6, TOM.magenta, { pico: .5, at: { opacity: .7 } }); letreiro(g, -10, -104, 1.36, 'creme'); return g;
  }
  function display(pai) {
    const g = G1(pai); V(g, 'M-62 -4C-30 -16 30 -16 62 -4L70 12C30 20 -30 20 -70 12Z', 'choco', [-6, -3], .3); V(g, redondo(-66, -196, 132, 194, 16), 'magenta', [-12, -10], .8); const d = redondo(-54, -184, 108, 170, 9); forma(g, d, 'creme');
    V(g, coracao(0, -138, 27), 'laranja', [-6, -6], .8); letreiro(g, 0, -72, .9, 'magenta'); return g;
  }
  function boleira(pai) {
    const g = G1(pai); V(g, 'M-15 -74C-13 -42 -22 -16 -56 -4C-32 8 32 8 56 -4C22 -16 13 -42 15 -74Z', 'magenta', [-5, 0], .7); V(g, redondo(-136, -92, 272, 22, 11), 'magenta', [-10, -5], .6); const b = boloMini(G1(g, { transform: 'translate(0 -96) scale(1.24)' })); b.niveis.forEach(n => n.abre(1)); return g;
  }
  // a bandeja do combo: doce, salgado e o lugar da bebida, à direita
  function bandeja(pai) {
    const g = G1(pai); V(g, redondo(-206, -16, 412, 24, 12), 'laranja', [-10, -4], .6); const p1 = G1(g, { transform: 'translate(-112 -16)' }); pratoRaso(p1, 78); cupcake(p1, 0, -8, .86);
    const p2 = G1(g, { transform: 'translate(26 -12)' }); pratoRaso(p2, 64, 'creme', 'ciano'); coxinha(p2, 0, -8, .72); return g;
  }
  ROUPA.aventalDita = avental('laranja'); ELENCO.dita = { ...ELENCO.dita, roupa: 'aventalDita' };
  const poe = (n, x, y, v, a = 0) => tr(n, `translate(${f(x)} ${f(y)}) scale(${v * K} ${K}) rotate(${f(a)})`), surge = (n, k) => { mostra(n, k > .01); tr(n, `scale(${Math.max(.001, k).toFixed(3)})`); };

  CENAS.encontro = (svg, qs) => {
    const ler = k => (qs.get(k) || '').split(',').map(Number), A = ler('a'), L = ler('b');
    const Q = quadro(svg, (w, h) => {
      const a = A.length === 4 ? A : [w * .37, h * .87, w * .24, h * .76], b = L.length === 4 ? L : [w * .87, h * .87, w * .24, h * .76], larg = Math.min(a[2], b[2]), alt = Math.min(a[3], b[3]), livre = +qs.get('c') || 1e3;
      const s = Math.min(larg / LARG, alt / 556), lado = Math.abs(a[1] - b[1]) < 40; return { s, cx: a[0], cy: a[1], desce: Math.max(0, ALTO - alt / s), dx: (b[0] - a[0]) / s, dy: (b[1] - a[1]) / s, w: w / s, ax: a[0] / s, bx: b[0] / s, lado, BX: lado ? -92 : 14 /* onde a bandeja para */, cabe: Math.min(1, (livre / s + 16) / 330) };
    }), { B, cam } = Q, P = () => B.P;
    const casa = G1(cam), prova = G1(cam), acima = g => recorte(g, ret(-X, -X, 2 * X, X)), pA = acima(casa), pB = acima(prova);
    const dita = pessoa(pA, 'dita', { x: 0, y: YE, k: K }), davi = pessoa(pB, 'davi', { x: 0, y: YE, k: K, vira: 1 });
    // o que já está no balcão
    const bolo = G1(casa); boleira(bolo);
    const sacG = G1(prova), sac = G1(sacG); sacola(sac); const disG = G1(prova), dis = G1(disG); display(dis);
    // o copo da marca, na mão de quem prova
    const mao = G1(pB); segura(mao, { ...ELENCO.davi, manga: { cor: 'roxo', barra: 'creme' } }, 0, 0, q => copoMarca(G1(q, { transform: 'translate(6 74) scale(-1 1) rotate(-4)' })), { alto: 1, rot: 2, ate: 120 });
    // a bandeja anda pelo balcão; a bebida entra nela pela mão de quem cozinha
    const bj = G1(cam), dentro = G1(bj); bandeja(dentro); const copoB = G1(dentro, { transform: 'translate(134 -14)' }), naMesa = G1(copoB); G1(naMesa); cafeGelo(naMesa.firstChild); tr(naMesa.firstChild, 'scale(.88)');
    const topo = G1(cam), solto = G1(cam); segura(solto, ELENCO.dita, 0, 0, q => cafeGelo(G1(q, { transform: 'translate(70 118) scale(-1.42 1.42)' })), { alto: 1, rot: -2, ate: 118 });
    const br = [...solto.children].map((n, i) => { const g = G1(i === 1 ? topo : acima(topo)); g.append(n); return g; }); solto.remove();
    const ESg = G1(pA), ES = estalo(ESg, 0, -190, 104, 10, ['creme', 'magenta']); pA.prepend(ESg);
    const TP = 1.2, TS = 1.75, TC = 3.05, TL = TS + .3, DUR = 6.4;
    function render(t, T = t) {
      const p = P(), BX = p.BX, ar = Math.sin(T * 1.7), ar2 = Math.sin(T * 1.6 + 1.4), c = t >= DUR ? (T - DUR) % 11 : 0;
      tr(prova, `translate(${f(p.dx)} ${f(p.dy)})`); [bolo, sacG, disG].forEach((g, i) => { mostra(g, p.lado && p.cabe > .5); tr(g, `translate(${[-452, -514, -332][i]} ${[34, 30, 22][i]}) scale(${((i === 1 ? .92 : 1) * p.cabe).toFixed(3)})`); }); tr(ESg, `translate(${BX + 136} 0)`);
      // o caminho: reto até o outro lado; no celular sai pela direita e entra na metade de baixo pela esquerda
      const k = suaviza((t - TS) / (TC - TS)), sai = p.w - p.ax + 230 - BX, entra = -p.bx - 230, total = p.lado ? p.dx : sai + BX - entra, d = k * total, embaixo = !p.lado && d > sai;
      const xb = embaixo ? p.dx + entra + d - sai : BX + d, yb = 40 + (embaixo ? p.dy : 0), vel = 6 * k * (1 - k); tr(bj, `translate(${f(xb + (embaixo ? 84 : 0))} ${f(yb + 3 * pend(t, TP, 1, 18, 8))}) scale(${embaixo ? .7 : 1})`); // no celular ela chega menor e à direita: o copo da marca fica à vista
      tr(copoB, `translate(134 -14) rotate(${f(-2.4 * vel * (t < TC ? 1 : 0) + 5 * pend(t, TC, 1, 13, 4.5))})`);
      // quem cozinha: põe a bebida, empurra a bandeja e solta
      const leva = suaviza((t - .15) / (TP - .15)), larga = suaviza((t - TL) / .5), volta = pulso(c, 5, 5.3, 6.8, 7.2), ve = leva * (1 - rampa(t, TS + .2, TS + .6)), segue = rampa(t, TS + .2, TS + .6) * (1 - rampa(t, 5.2, 5.7)), riA = t > TC + .1 && t < 5.1 || volta > .5;
      dita.lugar(0, YE + p.desce); dita.vivo((T + 1.1) % 5.8, { cab: 6 * ve - 2 * segue + 1.2 * Math.sin(T * 1.15), dy: 2.2 * ar + 5 * ve - 5 * pulso(t, TC + .1, TC + .25, TC + .4, TC + .7), rot: 1.2 * pulso(t, TS, TS + .2, TL + .1, TL + .5), ri: riA, ir: [2 * ve + 11 * segue, 9 * ve + 3 * segue], so: -6 * segue, solto: 1.5 * ar }, 4.4);
      const xh = BX + entre(262, 162, leva) + Math.min(d, 130) * (t > TS ? 1 : 0) + 40 * larga, yh = entre(-240, -28, leva) + 430 * larga * larga - 40 * larga * (1 - larga); br.forEach((g, i) => { mostra(g, i === 1 ? t < TP : t < TL + .6); poe(g, xh, yh, -1, entre(-6, 0, leva) + 9 * larga); }); mostra(naMesa, t >= TP); ES(t - TP);
      // quem prova: acompanha a bandeja, ri quando ela chega e levanta o copo
      const olha = rampa(t, TS, TS + .3) * (1 - rampa(t, 4.9, 5.3)), perto = rampa(t, TC - .5, TC), brinda = ass(t - TC - .05, 9, .62) - ass(t - 4.9, 6, .9), bebe = pulso(c, 1.4, 1.8, 2.6, 3), riB = t > TC && t < 5.3 || c > 7.6 && c < 9.4;
      davi.lugar(0, YE + p.desce + 6); davi.vivo((T + 2.4) % 6.4, { cab: 5 * perto * olha - 4 * (riB ? 1 : 0) - 3 * bebe + 1.1 * Math.sin(T * .95 + 1), dy: 2 * ar2 - 7 * brinda, ri: riB, ir: [6 * olha + 2, 8 * perto * olha + 5 * bebe], so: -6 * olha }, 2.1, 5);
      const yc = -176 + p.desce * .55; poe(mao, -70 - 4 * brinda, yc - 40 * brinda - 16 * bebe + 1.3 * ar2, -1, 4 * brinda + 1.2 * Math.sin(T * 1.2));
      surge(dis, ass(t - TC - .25, 11, .5)); surge(sac, ass(t - TC - .4, 11, .52)); tr(dentro, `translate(0 ${f(-1.4 * pend(t, TC, 1, 20, 8))})`);
    }
    return { V: Q.V, B, tamanho: Q.tamanho, render, DUR };
  };
})();
