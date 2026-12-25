// "Carimbou": Bia lê o QR na loja e o carimbo cai dentro da tela do celular. Digital: nada de cartela de papel.
const BUSS = 'M-1.6 -22.4C-1 -23.8 1 -23.8 1.6 -22.4L7.6 -1.4C7.9 -.4 7.9 .4 7.6 1.4L1.6 22.4C1 23.8 -1 23.8 -1.6 22.4L-7.6 1.4C-7.9 .4 -7.9 -.4 -7.6 -1.4Z';
function carimboGuia(svg, opcoes) {
  const M = quadroGuia(svg, 'carimbo', opcoes), { cam } = M, K = .58; forma(cam, ret(-4000, -4000, 8000, 8000), 'laranja'); const halo = G1(cam), hg = G1(halo); V(hg, selo(0, 0, 262, 40), 'creme', [-22, -18], .8, { ate: 2.4 });
  const pp = estouro5(cam); // sai de trás do celular: nada cobre o rosto
  const bia = pessoa(cam, 'bia', { x: -92, y: -270, k: K }), br = G1(cam); let dentro, selT, agulha, luz, vazio; segura(br, ELENCO.bia, 0, 0, q => {
    const c = G1(q, { transform: 'translate(92 -96) rotate(5)' }), cx = redondo(-132, -236, 264, 472, 40), tl = redondo(-117, -221, 234, 442, 28); V(c, cx, 'choco', [-10, -8], .4); forma(c, tl, 'creme'); dentro = recorte(c, tl); forma(dentro, ret(-130, -230, 260, 74), 'magenta'); forma(dentro, redondo(-86, -204, 118, 16, 8), 'creme'); [0, 1, 2, 3].forEach(i => forma(dentro, selo(-78 + i * 52, 164, 20, 14), i < 2 ? 'magenta' : TOM.creme)); vazio = G1(dentro); el(vazio, 'path', { d: selo(0, 12, 88, 26), fill: 'none', stroke: TOM.creme, 'stroke-width': 7 });
    luz = G1(dentro); forma(luz, selo(0, 12, 170, 26), 'amarelo', { opacity: .55 }); selT = G1(dentro); const z = G1(selT); V(z, selo(0, 0, 90, 26), 'magenta', [-10, -9], .8); agulha = G1(z, { transform: 'scale(2.5)' }); forma(G1(agulha, { transform: 'rotate(28)' }), BUSS, 'creme'); forma(agulha, oval(0, 0, 3.6), 'magenta');
  }, { unha: 'magenta', ate: 120, k: .96, w: .92 });
  const balc = G1(cam); V(balc, ret(-3400, 62, 6800, 2400), 'roxo', [0, 24], .7, { ate: 2.4 }); V(balc, ret(-3400, 56, 6800, 30), 'creme', [0, 9], .3); const xi = G1(cam, { transform: 'translate(-214 92)' }); xicara(xi, 0, 0, .8, 'ciano'); const vx = vapor(cam, -214, -14, 90, '#FFF6EA') ; const TC = 1.5;
  function render(t, T = t) {
    const idle = t >= 5, c = idle ? T % 10 : 0, u = lim((t - TC) / .16), bate = pend(t, TC + .16, 1, 16, 5.5), ri = (t > TC + .22 && t < 4.4) || (idle && c > 5 && c < 6.8), ar = 2.2 * Math.sin(T * 1.8), chega = ass(t - .2, 6, .74);
    tr(halo, 'translate(10 -216)'); tr(hg, `rotate(${f(T * 2.2)})`); bia.vivo(T % 5.9, { cab: 3 * chega + (ri ? -4 + 2 * Math.sin(T * 7) : 1.4 * Math.sin(T * 1.1)) + 3 * bate, dy: ar - 9 * pulso(t, TC + .15, TC + .35, 2.6, 3.4), ri: ri ? 1 : 0, ir: [6, 6 * rampa(t, .3, .7)], so: -6 * pulso(t, .9, 1.3, TC + .2, TC + .6) - (ri ? 5 : 0), solto: 1.2 * Math.sin(T * 1.3) + 5 * pend(t, TC + .2, 1, 9, 3) }, 1, 4.9);
    tr(br, `translate(${f(38)} ${f(-116 + 260 * (1 - chega) + ar * .5 + 12 * bate)}) scale(${K}) rotate(${f(1.3 * Math.sin(T * 1.2) + 3 * bate)})`);
    mostra(selT, u > 0); mostra(vazio, u < 1); tr(selT, `translate(0 ${f(entre(-60, 12, u))}) rotate(${f(entre(-26, -8, u))}) scale(${esc(entre(2.5, 1, u * u) * (1 - .06 * bate))})`); tr(agulha, `scale(2.5) rotate(${f(pend(t, TC + .16, 70, 7, 1.6) + 6 * Math.sin(T * 1.05))})`); const l = pulso(t, TC + .14, TC + .24, TC + .5, TC + 1.2); luz.setAttribute('opacity', l.toFixed(3)); tr(luz, `translate(0 0) scale(${esc(.7 + .5 * l)})`); vx(T, 1); pp(t - TC - .2, 110, -190, 270, 1.5, .9);
  }
  return { V: M.V, tamanho: M.tamanho, render, DUR: 5.4 };
}
const estouro5 = pai => poeira(pai, 18, 4, (g, i) => i % 3 ? forma(g, coracao(0, 0, 12), ['magenta', 'amarelo', 'ciano'][i % 3]) : risco(g, 'M-9 0H9', 'roxo', 9));
