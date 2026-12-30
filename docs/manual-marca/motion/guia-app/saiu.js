// "A agulha perdida": casa que saiu do Guia ou endereço que não existe. A rosquinha mordida no prato, visto de cima, e a agulha procurando o rumo. Sem gente.
function saiuGuia(svg, opcoes) {
  const M = quadroGuia(svg, 'saiu', opcoes), { cam } = M, CI = '#01AFCC'; forma(cam, ret(-4000, -4000, 8000, 8000), 'bege'); forma(cam, oval(7, 13, 196), TOM.bege); V(cam, oval(0, 0, 196), 'ciano', [-15, -14], .8, { ate: 2.4 }); forma(cam, oval(0, 0, 152), TOM.ciano); forma(cam, oval(2.5, 3.5, 150), CI);
  const q = G1(cam, { transform: 'translate(-8 -6) scale(1.27)' }); forma(q, oval(7, 11, 100) + oval(7, 11, 26), TOM.ciano, { 'fill-rule': 'evenodd' }); const D = rosquinha(q);
  // a mordida: tira a massa, mostra o miolo e cobre com a cor do prato
  const mo = G1(D.anel), B = [[96, 14, 25], [80, 50, 26], [50, 80, 25], [104, 62, 34], [74, 92, 34], [104, 100, 40]], miolo = B.slice(0, 3).map(([x, y, r]) => oval(x, y, r + 7)).join(''), cm = recorte(mo, rqMassa()); forma(cm, miolo, '#FFDB8E'); grao(cm, miolo, '#E9A13C', () => .35, { r: [1, 2.4] }); forma(recorte(mo, oval(6, 5, 113)), B.map(([x, y, r]) => oval(x, y, r)).join(''), CI);
  const mi = G1(cam), r = sorte(12); for (let i = 0; i < 15; i++) { const a = .2 + r() * 1.15, R0 = 88 + r() * 56, w = 2.4 + r() * 5; V(mi, oval(R0 * Math.cos(a), R0 * Math.sin(a), w, w * .8), i % 4 === 0 ? 'magenta' : '#F6A623', [-1.4, -1.4], 0); } [[118, 48, 30, 'creme'], [70, 118, -50, 'amarelo'], [132, 86, 80, 'ciano']].forEach(([x, y, a, c]) => V(G1(mi, { transform: `translate(${x} ${y}) rotate(${a})` }), redondo(-5, -12, 10, 24, 5), c === 'ciano' ? '#5AD6E6' : c, [-1.6, -1.6], 0));
  const P = [0, 1, 2].map(i => { const z = G1(cam); V(z, oval(0, 0, 4 + i), i === 1 ? 'magenta' : '#F6A623', [-1.4, -1.4], 0); return z; });
  function render(t, T = t) {
    // procura: gira solta, hesita de um lado para o outro e recomeça
    const c = T % 8, g0 = c < 2.6 ? 32 + 720 * suaviza(c / 2.6) : 32 + 96 * Math.exp(-(c - 2.6) * .8) * Math.sin((c - 2.6) * 3.1) * (1 - suaviza((c - 7.2) / .8)); D.vira(g0); tr(q, `translate(-8 -6) rotate(${f(-3 * pulso(t, .1, .3, .5, 1.1))}) scale(1.27)`);
    P.forEach((z, i) => { const u = lim((t - .5 - i * .22) / .5); tr(z, `translate(${f(entre(62, [104, 84, 128][i], u))} ${f(entre(40, [96, 132, 58][i], u) - 40 * 4 * u * (1 - u))}) scale(${esc(u)})`); });
  }
  return { V: M.V, tamanho: M.tamanho, render, DUR: 8 };
}
function fatiaS(g) { const d = 'M-118 -2L-124 -84L74 -106L78 -4Z'; V(g, d, 'marrom', [10, -7], .9); const c = recorte(g, d); [-34, -66].forEach(y => forma(c, `M-130 ${y + 5}L84 ${y - 3}V${y + 9}L-130 ${y + 15}Z`, 'creme')); const s = sorte(9); for (let i = 0; i < 30; i++) forma(c, oval(-130 + s() * 210, -96 + s() * 92, 2 + s() * 2.2), i % 2 ? TOM.marrom : LUZ.marrom); V(g, 'M-126 -80C-132 -100 -112 -106 -90 -106L76 -124C88 -124 88 -106 78 -100L58 -98C54 -84 46 -84 42 -96L10 -92C6 -72 -4 -72 -8 -90L-60 -86C-66 -70 -76 -70 -80 -84Z', 'magenta', [-6, -8], .85); V(g, oval(44, -136, 17), 'morango', [-5, -5], .8); }
