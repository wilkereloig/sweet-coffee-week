// Sweet Awards (Wilker, 25/12: "A página do Sweet Awards também ainda não gosto"): a entrega do prêmio.
// A cortina, a bambolina e o tablado são imagens tiradas daqui (scripts/animacoes/quadros-premio.mjs), que a página abre e fecha;
// a Eline apresenta, atrás do púlpito, e reage a cada resultado. (0, 0) = o alto do púlpito, no meio dele.
const PREMIO = (() => {
  // metade direita da cortina: a beira que abre é a da esquerda. A página espreme na largura: as pregas juntam, como pano
  function cortina(g, W, H) {
    const n = 8, p = W / n, pe = H - 46, onda = (y, a) => { let d = ''; for (let i = 0; i < n; i++) d += `C${f(i * p + p * .3)} ${f(y + a)} ${f(i * p + p * .7)} ${f(y + a)} ${f((i + 1) * p)} ${f(y)}`; return d; };
    const pano = `M0 0V${f(pe)}${onda(pe, 34)}V0Z`; forma(g, pano, 'magenta'); const c = recorte(g, pano);
    for (let i = 0; i <= n; i++) { const x = i * p; grao(c, ret(x - p * .52, 0, p * .56, H), TOM.magenta, (a) => .95 * rampa(a, x - p * .5, x), { r: [1, 2.6], caixa: [x - p * .52, 0, x + p * .04, H] }); pincel(c, [[x, -20], [x + (i % 2 ? 5 : -4), H * .4], [x, H + 20]], p * .13, '#8E0540', { ini: 1, fim: 1 }); grao(c, ret(x + p * .08, 0, p * .3, H), LUZ.magenta, (a, b) => .5 * rampa(a, x + p * .38, x + p * .12) * rampa(b, H, H * .3), { r: [1, 2.2], caixa: [x + p * .08, 0, x + p * .38, H] }); }
    const barra = `M0 ${f(pe - 62)}${onda(pe - 62, 34)}V${f(pe - 26)}` + (() => { let d = ''; for (let i = n; i > 0; i--) d += `C${f(i * p - p * .3)} ${f(pe + 8)} ${f(i * p - p * .7)} ${f(pe + 8)} ${f((i - 1) * p)} ${f(pe - 26)}`; return d; })() + 'Z';
    forma(c, barra, 'amarelo'); const b = recorte(c, barra); for (let i = 0; i <= n; i++) { const x = i * p; grao(b, ret(x - p * .5, 0, p * .5, H), TOM.amarelo, (a) => .9 * rampa(a, x - p * .46, x), { r: [1, 2.4], caixa: [x - p * .5, pe - 80, x, pe + 20] }); }
  }
  // um gomo da bambolina: repete na largura
  function bambolina(g, W, H) {
    const y = H * .56, d = `M-2 -2H${W + 2}V${f(y)}C${f(W * .86)} ${f(H * 1.02)} ${f(W * .14)} ${f(H * 1.02)} -2 ${f(y)}Z`, t = `M-2 ${f(y - 15)}C${f(W * .14)} ${f(H * 1.02 - 15)} ${f(W * .86)} ${f(H * 1.02 - 15)} ${W + 2} ${f(y - 15)}V${f(y)}C${f(W * .86)} ${f(H * 1.02)} ${f(W * .14)} ${f(H * 1.02)} -2 ${f(y)}Z`;
    forma(g, d, TOM.magenta); const c = recorte(g, d); grao(c, d, '#7E0236', (a, b) => .8 * rampa(Math.abs(a - W / 2), W * .2, W * .5), { r: [1, 2.4] }); grao(c, d, 'magenta', (a, b) => .8 * rampa(Math.abs(a - W / 2), W * .3, 0) * rampa(b, 0, H * .7), { r: [1, 2.4] });
    [.16, .4].forEach((q, i) => pincel(c, [[W * .03, H * (q - .12)], [W * .26, H * (q + .15)], [W * .5, H * (q + .21)], [W * .74, H * (q + .15)], [W * .97, H * (q - .12)]], 6 - i, '#7E0236', { pico: .5 }));
    forma(c, t, 'amarelo'); grao(recorte(c, t), t, TOM.amarelo, (a) => .85 * rampa(Math.abs(a - W / 2), W * .22, W * .5), { r: [1, 2.2] });
  }
  // o púlpito: mais largo que os ombros, para o corpo acabar atrás dele
  function pulpito(pai) {
    const g = G1(pai), d = 'M-234 20H234L228 900H-228Z'; V(g, d, 'ciano', [24, -10], .85, { caixa: [-230, 0, 230, 420] }); const c = recorte(g, d);
    [-128, 128].forEach(x => pincel(c, [[x, 30], [x * .97, 900]], 7, TOM.ciano, { ini: 1, fim: 1 })); projeta(c, d, redondo(-250, -30, 500, 58, 16), [0, 18], '#045E77', { borra: 18, k: .8 });
    V(g, redondo(-250, -30, 500, 58, 16), 'creme', [12, -14], .7);
    const m = G1(g, { transform: 'translate(0 172)' }); V(m, selo(0, 0, 92, 18), 'amarelo', [12, -10], .8);
    let e = ''; for (let i = 0; i < 10; i++) { const a = (i * 36 - 90) / 57.2958, r = i % 2 ? 25 : 56; e += `${i ? 'L' : 'M'}${f(r * Math.cos(a))} ${f(r * Math.sin(a) + 3)}`; } e += 'Z';
    risco(m, e, 'magenta', 12); forma(m, e, 'magenta'); return g;
  }
  // microfone de mão; (0, 0) = onde a mão pega, a cabeça para cima
  function microfone(g) {
    V(g, 'M-21 -70H21L13 128C12 140 -12 140 -13 128Z', 'choco', [8, -6], .8, { ate: 2.4 }); V(g, redondo(-28, -92, 56, 30, 9), 'amarelo', [7, -6], .8, { ate: 2.4 });
    const d = 'M-42 -132C-44 -172 -24 -194 0 -194C24 -194 44 -172 42 -132C40 -108 26 -90 0 -90C-26 -90 -40 -108 -42 -132Z'; V(g, d, '#C9CDD2', [10, -10], .9, { ate: 2.4 }); const c = recorte(g, d);
    for (let i = -3; i < 5; i++) { pincel(c, [[-60 + i * 20, -200], [i * 20 + 40, -84]], 3.4, '#7F8790', { ini: 1, fim: 1 }); pincel(c, [[60 - i * 20, -200], [-40 - i * 20, -84]], 3.4, '#7F8790', { ini: 1, fim: 1 }); }
  }
  // sombra e luz que caem sobre um degrau do pódio, seja qual for a cor dele
  function degrau(g, W, H) { const d = ret(0, 0, W, H); grao(g, d, 'choco', (x, y) => .5 * Math.max(rampa(x, W * .2, 0), .9 * rampa(y, H * .62, H)) + .55 * rampa(y, H * .16, 0), { r: [1, 2.2] }); }
  return { cortina, bambolina, degrau, pulpito, microfone };
})();
/* A página avisa cada resultado novo com valor(n): ela olha a cortina abrir e vibra. Depois, só respira e, de vez em quando, olha para quem lê. */
CENAS.premio = (svg) => {
  const K = .64, YE = -440, postura = (w, h) => { const s = Math.min(w / 520, h / 900); return { s, cx: w / 2, cy: h - 262 * s }; }, { V: VI, B, cam, tamanho } = DUPLA.quadro(svg, postura);
  const eline = atrizEline(cam, { k: K, roupa: ['blazer', 'creme', 'roxo', 'roxo', 'amarelo'], cabelo: 'coque' }), EL = { tez: 'eline', manga: { cor: 'creme', barra: 'roxo' } }, br = G1(cam);
  segura(br, EL, 0, 0, q => PREMIO.microfone(G1(q, { transform: 'scale(-1 1) rotate(13) translate(4 34)' })), { unha: 'magenta', ate: 128, k: .98, w: .92, alto: 1 });
  PREMIO.pulpito(cam);
  let vez = 0, ini = -99, ouve = false;
  return {
    V: VI, B, tamanho, DUR: 3.2, descanso: 40,
    valor(v, T, ja) { if (ja || v === vez) { vez = v; return; } vez = v; ouve = true; },
    render(t, T = t) {
      if (ouve) { ini = T; ouve = false; }
      const r = T - ini, u = r < 6 ? r : 99, ar = Math.sin(T * 1.7), c = T % 11, avisa = pulso(u, 0, .16, .42, .6), abre = pulso(u, .42, .62, 2.3, 2.9), ri = pulso(u, .66, .8, 1.9, 2.2), nos = u > 90 ? pulso(c, 5.2, 5.6, 7.6, 8.1) : 0, fala = u > 3 ? 0 : 0;
      eline.lugar(0, YE - 7 * ri - 5 * pend(u, .62, 1, 12, 4));
      eline.vivo(T % 5.7, { cab: -4.5 * abre + 3 * nos + 1.2 * Math.sin(T * .9) + 2 * avisa, dy: 1.6 * ar + 4 * avisa, rot: -.6 * abre, qual: ri > .5 ? 'riso' : '', sorri: .5 + .4 * abre + .2 * nos, ir: [-11 * abre - 4 * (1 - nos) * (1 - abre) + 3 * nos, 3 * avisa], so: 7 * avisa + 5 * ri, solto: 1.4 * Math.sin(T * 1.3) + 5 * pend(u, .62, 1, 9, 2) }, 1.9, 4.4);
      tr(br, `translate(${f(-128 - 16 * ri + 1.4 * Math.sin(T * 1.2))} ${f(-118 + 1.2 * ar + 34 * ri)}) scale(-1 1) rotate(${f(1.2 * Math.sin(T * 1.05) - 7 * ri)})`);
    },
  };
};
