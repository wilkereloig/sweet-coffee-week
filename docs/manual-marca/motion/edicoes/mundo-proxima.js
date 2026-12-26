// O fim de Edições: a mesa posta para um tema que ainda não existe (Wilker, 25/12/2026: "a gente realmente quer saber a opinião das pessoas").
// Três campânulas fechadas e uma lousa em branco; a página escreve na lousa o tema que a pessoa sugere (LOUSA_PROXIMA, em quadro.js).
// Enviou: valor(true), as campânulas sobem e o combo aparece: um doce, um salgado e uma bebida.
function edCampanula(g, r, h) {
  const d = `M${-r} 0C${-r - 4} ${f(-h * 1.3)} ${r + 4} ${f(-h * 1.3)} ${r} 0Z`; V(g, oval(0, -h * .985 - 15, 15), 'amarelo', [-5, -5], .8); V(g, redondo(-9, -h * .985 - 8, 18, 14, 4), 'amarelo', [-3, -2], .6);
  V(g, d, 'ceu', [-r * .2, -h * .1], .9); const c = recorte(g, d); risco(c, `M${f(-r * .7)} ${f(-h * .2)}C${f(-r * .7)} ${f(-h * .6)} ${f(-r * .46)} ${f(-h * .8)} ${f(-r * .2)} ${f(-h * .86)}`, '#FFFFFF', 11, { opacity: .75 }); risco(c, `M${f(r * .62)} ${f(-h * .12)}V${f(-h * .3)}`, '#FFFFFF', 7, { opacity: .5 });
  V(g, redondo(-r - 10, -9, 2 * r + 20, 18, 9), 'ciano', [-10, -4], .7);
}
MUNDOS.proxima = (g, p, lado) => {
  // a lousa: moldura de madeira presa na parede e o canaletão com o giz (sem corda: o menu passa logo acima)
  const [lx, ly, lw, lh] = LOUSA_PROXIMA;
  V(g, redondo(lx - 20, ly - 20, lw + 40, lh + 40, 20), 'cacau', [-10, -10], .8); forma(g, redondo(lx, ly, lw, lh, 9), '#2A0D06'); const q = recorte(g, redondo(lx, ly, lw, lh, 9)); [[-.1, .2, .5], [.3, .9, .7], [.55, .1, .5]].forEach(([a, b, k]) => risco(q, `M${f(lx + lw * a)} ${f(ly + lh * b)}C${f(lx + lw * (a + .2))} ${f(ly + lh * (b - .12))} ${f(lx + lw * (a + .4))} ${f(ly + lh * (b + .1))} ${f(lx + lw * (a + k))} ${f(ly + lh * (b - .05))}`, '#FEF0DD', 34, { opacity: .035 }));
  V(g, redondo(lx + 46, ly + lh + 14, lw - 92, 16, 6), 'caramelo', [-6, -3], .6); [[lx + 120, 30, 'gelo'], [lx + 166, 22, 'amarelo'], [lx + lw - 150, 26, 'rosa']].forEach(([x, w, c]) => V(g, redondo(x, ly + lh + 5, w, 10, 5), c, [-3, -3], .6));
  edMesa(g, 'creme');
  // [x, y, prato, altura, raio, o que está embaixo, tamanho]
  const D = [[-172, 14, 118, 150, 98, z => { coxinha(z, -40, -4, .62); coxinha(z, 38, -2, .56); coxinha(z, 0, 6, .5); }, .96], [74, 38, 168, 196, 146, z => edBoloCalda(z), .92], [308, 10, 108, 236, 86, z => edTacaSuco(z), .82]];
  const C = D.map(([x, y, larg, h, r, dentro, k], i) => { const o = ed(p, x, y, 1, z => { edPrato(z, larg, 'gelo', ['amarelo', 'magenta', 'laranja'][i]); const b = G1(z, { transform: `translate(0 -8) scale(${k})` }); naEscala(k, () => dentro(b)); return { b, k }; }, { larg: larg * .9 }), s = G1(p, { transform: `translate(${x} ${y - 6})` }), q = G1(s); edCampanula(q, r, h); return { o, q, ...o.r }; });
  let abriu = 0, desde = 0;
  // fechado, o combo é menor que a campânula (nada escapa por baixo dela); ao abrir, cresce até o tamanho de verdade
  const anda = (t, T) => C.forEach(({ o, q, b, k }, i) => {
    const a = .5 + i * .62, espia = Math.sin(Math.PI * lim((t - a) / .62)), passa = (T + i * 1.7) % 6.2, treme = t < 3 ? 0 : pend(passa, .1, 2.2, 13, 5), u = abriu ? rampa(T, desde + i * .16, desde + .75 + i * .16) : 0;
    tr(q, `translate(${f((i - 1) * 34 * u)} ${f(-24 * espia - 1500 * u * u * (.4 + .6 * u))}) rotate(${f((i === 1 ? -7 : 9) * espia + treme * (1 - u) + (i - 1) * 9 * u)})`); tr(b, `translate(0 -8) scale(${f(k * (.7 + .3 * rampa(u, .1, .8)))})`); if (abriu) edPula(o, T, desde + .5 + i * .16, 22);
  });
  anda.valor = (v, T) => { abriu = v ? 1 : 0; desde = T; };
  return anda;
};
