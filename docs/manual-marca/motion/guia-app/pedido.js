// "A cereja": pedido enviado. Téo apronta a fatia para o dia da prova: olha de lado, pousa a cereja, confere e respira.
function pedidoGuia(svg, opcoes) {
  const M = quadroGuia(svg, 'pedido', opcoes), { B, cam } = M, K = .6; forma(cam, ret(-4000, -4000, 8000, 8000), 'ciano'); const halo = G1(cam), hg = G1(halo); V(hg, selo(0, 0, 268, 40), 'amarelo', [-22, -18], .8, { ate: 2.4 });
  const teo = pessoa(cam, 'teo', { x: 78, y: -306, k: K, vira: 1 }), br = G1(cam), cer = q => { V(q, oval(0, 0, 26), 'morango', [-7, -7], .85); forma(q, 'M-4 -22C-2 -40 10 -50 24 -48C20 -34 10 -24 2 -22Z', 'mata'); }; let naMao; segura(br, ELENCO.teo, 0, 0, q => { naMao = G1(q, { transform: 'translate(26 34)' }); cer(naMao); }, { gesto: 'pinca', rot: 2, ate: 120 });
  const balc = G1(cam); V(balc, ret(-3400, 0, 6800, 2400), 'marrom', [0, 24], .7, { ate: 2.4 }); V(balc, ret(-3400, -6, 6800, 32), 'creme', [0, 9], .3);
  const prato = G1(cam, { transform: 'translate(-150 22) scale(1.16)' }); forma(prato, oval(6, 6, 160, 17), TOM.creme); V(prato, oval(0, -4, 156, 19), 'magenta', [-8, -5], .5); forma(prato, oval(2, -8, 120, 11), TOM.magenta); const fa = G1(prato, { transform: 'translate(16 -8)' }), fq = G1(fa); fatiaSem(fq); const topo = G1(fq, { transform: 'translate(40 -138)' }); cer(G1(topo, { transform: 'scale(.72)' }));
  const TP = 2.3;
  function render(t, T = t) {
    const idle = t >= 5.2, c = idle ? T % 9 : 0, desce = suaviza((t - 1.3) / 1), sobe = suaviza((t - TP - .15) / .6), some = suaviza((t - 3.1) / .5), bate = pend(t, TP, 1, 15, 5), conf = pulso(t, 2.7, 3, 3.9, 4.3), feliz = t > 4.15 && t < 5.4 || (idle && c > 4 && c < 5.6), ar = 2.2 * Math.sin(T * 1.8);
    tr(halo, 'translate(20 -262)'); tr(hg, `rotate(${f(T * 2.2)})`);
    teo.lugar(78 - 16 * desce * (1 - sobe) - 26 * conf, -306 + 10 * desce * (1 - sobe) + 20 * conf); teo.vivo(T % 6.1, { cab: 7 * desce * (1 - sobe) + 9 * conf - (feliz ? 3 - 2 * Math.sin(T * 7) : 0) + 1.2 * Math.sin(T * 1.2), dy: ar - 8 * pulso(t, 4.1, 4.3, 5, 5.4), ri: feliz ? 1 : 0, ir: [7 * (1 - pulso(c, 1, 1.4, 3, 3.4)), 11 * rampa(t, .3, .9) * (1 - rampa(t, 4, 4.3)) + 4 * (idle ? 1 : 0)], so: -5 * desce * (1 - sobe) - 9 * conf, solto: 1.2 * Math.sin(T * 1.4) + 4 * pend(t, 4.2, 1, 9, 3) }, 3.3, .7);
    // a mão desce com a cereja, solta e sai
    const x = entre(entre(-104, -84, desce), -112, sobe), y = entre(entre(-262, -186, desce), -214, sobe) + 330 * some; tr(br, `translate(${f(x)} ${f(y + ar * .5)}) scale(${-K} ${K}) rotate(${f(2 * Math.sin(T * 1.5) * (1 - desce))})`); mostra(br, some < .99); mostra(naMao, t < TP); mostra(topo, t >= TP); tr(fq, `scale(${(1 + .035 * bate).toFixed(4)} ${(1 - .06 * bate).toFixed(4)})`);
  }
  return { V: M.V, tamanho: M.tamanho, render, DUR: 5.6 };
}
function fatiaSem(g) { const d = 'M-118 -2L-124 -84L74 -106L78 -4Z'; V(g, d, 'marrom', [10, -7], .9); const c = recorte(g, d); [-34, -66].forEach(y => forma(c, `M-130 ${y + 5}L84 ${y - 3}V${y + 9}L-130 ${y + 15}Z`, 'creme')); const s = sorte(9); for (let i = 0; i < 30; i++) forma(c, oval(-130 + s() * 210, -96 + s() * 92, 2 + s() * 2.2), i % 2 ? TOM.marrom : LUZ.marrom); V(g, 'M-126 -80C-132 -100 -112 -106 -90 -106L76 -124C88 -124 88 -106 78 -100L58 -98C54 -84 46 -84 42 -96L10 -92C6 -72 -4 -72 -8 -90L-60 -86C-66 -70 -76 -70 -80 -84Z', 'magenta', [-6, -8], .85); }
