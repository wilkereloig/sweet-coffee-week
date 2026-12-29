// Os brincos da Eline: um conjunto só, para o jogo e para as cenas do site. "Troca o brinco, cria outros estilos de brinco" (Wilker, 29/12).
// Cada um é desenhado pendurado no furo da orelha (0, 0), descendo; brinco(P, estilo, cores) troca os dois pares de uma vez.
// P é o que atrizEline devolve em .P: usa P.argolaD (a orelha da frente) e P.argolaE (a de trás, meio escondida pelo rosto).
const OURO = ['#F9B516', '#C97A08', '#FFE596'], pinoB = (g, a = 9) => { corpo(g, oval(0, 0, a, a + 1), OURO[0], OURO[1], [3, -3], { k: .5 }); forma(g, oval(-a * .3, -a * .35, a * .28), OURO[2]); };
const contaB = (g, y, a, cor) => { corpo(g, oval(0, y, a, a * 1.04), cor, TOM[cor], [a * .3, -a * .3], { k: .75 }); pincel(g, [[-a * .55, y - a * .1], [-a * .42, y - a * .48], [-a * .05, y - a * .62]], a * .2, '#FFFFFF', { ini: .5, fim: .3, at: { opacity: .75 } }); };
const arcoB = (y, a, b, de, ate, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const t = de + (ate - de) * i / n; return [a * Math.cos(t), y + b * Math.sin(t)]; });
const BRINCOS = {
  // duas pérolas: uma na orelha, outra pendurada num elo de ouro
  perola(g, [cor = 'creme'] = []) { risco(g, 'M0 14V38', OURO[1], 7); risco(g, 'M0 14V38', OURO[0], 4); contaB(g, 0, 15, cor); corpo(g, 'M-13 40C-10 30 10 30 13 40L10 48H-10Z', OURO[0], OURO[1], [3, -3], { k: .5 }); contaB(g, 70, 28, cor); },
  // gota de ouro com esmalte
  gota(g, [cor = 'magenta'] = []) {
    corpo(g, 'M0 14C11 44 41 64 41 99C41 124 22 140 0 140C-22 140 -41 124 -41 99C-41 64 -11 44 0 14Z', OURO[0], OURO[1], [7, -7], { k: .7 }); const d = 'M0 49C7 66 27 79 27 100C27 116 14 126 0 126C-14 126 -27 116 -27 100C-27 79 -7 66 0 49Z';
    corpo(g, d, cor, TOM[cor], [7, -7], { k: .8 }); pincel(g, [[-15, 104], [-15, 90], [-6, 77]], 6, '#FFFFFF', { ini: .4, fim: .3, at: { opacity: .6 } }); pincel(g, arcoB(99, 35, 35, 2.5, 3.6), 5, OURO[2], { pico: .5 }); pinoB(g, 10);
  },
  // disco de palha trançada, como o artesanato da feira, com a borda pintada
  palha(g, [cor = 'magenta'] = []) {
    const y = 66, a = 45, b = 53; risco(g, 'M0 4V20', OURO[1], 6); corpo(g, oval(0, y, a, b), cor, TOM[cor], [8, -8], { k: .7 }); const d = oval(0, y, a - 9, b - 10); corpo(g, d, '#F0B65A', '#B9741F', [7, -7], { k: .75 });
    const c = recorte(g, d); for (let i = 0; i < 20; i++) { const t = i / 20 * Math.PI * 2; pincel(c, [[9 * Math.cos(t), y + 10 * Math.sin(t)], [23 * Math.cos(t + .16), y + 27 * Math.sin(t + .16)], [37 * Math.cos(t + .1), y + 44 * Math.sin(t + .1)]], 2.6, '#A8631A', { pico: .5 }); }
    [[18, 21], [27, 32]].forEach(([p, q]) => pincel(c, arcoB(y, p, q, 0, 6.28, 26), 2.4, '#C98A35', { ini: 1, fim: 1 })); corpo(g, oval(0, y, 9, 10), OURO[0], OURO[1], [3, -3], { k: .5 }); pinoB(g, 8);
  },
  // três contas de resina, da menor para a maior
  contas(g, [a = 'magenta', b = 'creme', c = 'amarelo'] = []) { risco(g, 'M0 0V96', OURO[1], 5); contaB(g, 2, 13, a); contaB(g, 41, 20, b); contaB(g, 96, 30, c); [[21, 5], [64, 6]].forEach(([y, r]) => corpo(g, oval(0, y, r + 3, r), OURO[0], OURO[1], [2, -2], { k: .4 })); },
  // argola grossa e lisa de resina
  argola(g, [cor = 'ciano'] = []) { const d = oval(0, 68, 36, 56); risco(g, d, TOM[cor], 29); risco(g, d, cor, 25); pincel(g, arcoB(68, 42, 62, -.9, 1.5, 20), 11, TOM[cor], { pico: .5, at: { opacity: .55 } }); pincel(g, arcoB(68, 38, 58, 2.5, 4.3, 16), 7, '#FFFFFF', { pico: .5, at: { opacity: .6 } }); pinoB(g, 9); },
  // leque de ouro com contas na ponta: o da festa
  leque(g, [cor = 'ciano'] = []) {
    corpo(g, 'M0 18C8 22 12 28 16 36L54 98C40 122 -40 122 -54 98L-16 36C-12 28 -8 22 0 18Z', OURO[0], OURO[1], [8, -7], { k: .75 }); [-38, -23, -8, 8, 23, 38].forEach(x => pincel(g, [[x * .22, 40], [x * .62, 72], [x, 106 - Math.abs(x) * .16]], 3.4, OURO[1], { pico: .7 }));
    pincel(g, [[-14, 44], [-32, 74], [-45, 95]], 5, OURO[2], { pico: .5 }); corpo(g, 'M-17 34C-10 50 10 50 17 34C10 24 -10 24 -17 34Z', cor, TOM[cor], [4, -4], { k: .6 }); [[-46, 109], [-24, 121], [0, 125], [24, 121], [46, 109]].forEach(([x, y]) => { const q = G1(g, { transform: `translate(${x} ${y})` }); contaB(q, 0, 10.5, cor); }); pinoB(g, 10);
  },
};
function brinco(P, estilo, cores) {
  [[P.argolaD, 708, 612, 1], [P.argolaE, 292, 632, .92]].forEach(([n, x, y, k]) => { if (!n) return; n.replaceChildren(); BRINCOS[estilo](G1(n, { transform: `translate(${x} ${y}) scale(${k})` }), cores); });
}
