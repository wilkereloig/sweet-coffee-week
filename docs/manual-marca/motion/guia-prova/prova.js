// "A prova": a cena da abertura do Guia da Doçura. Dora prova o bolo, pensa e escreve; Téo espera a resposta e tenta espiar.
// O veredito não aparece: quem olha a página fica do lado de cá da capa, como o confeiteiro. (0, 0) = meio da borda de trás do balcão.
const BUSSOLA = 'M-1.6 -22.4C-1 -23.8 1 -23.8 1.6 -22.4L7.6 -1.4C7.9 -.4 7.9 .4 7.6 1.4L1.6 22.4C1 23.8 -1 23.8 -1.6 22.4L-7.6 1.4C-7.9 .4 -7.9 -.4 -7.6 -1.4Z';
function garfo(g) { // ponta para cima; o cabo passa pela mão, no (0, 0)
  corpo(g, 'M-7 120C-9 60 -6 0 -5 -70H5C6 0 9 60 7 120C4 128 -4 128 -7 120Z', 'creme', TOM.creme, [-4, 0], { k: .4 }); corpo(g, 'M-5 -66C-8 -88 -24 -92 -24 -116V-172C-24 -178 -16 -178 -16 -172V-126H-11V-174C-11 -180 -3 -180 -3 -174V-126H3V-174C3 -180 11 -180 11 -174V-126H16V-172C16 -178 24 -178 24 -172V-116C24 -92 8 -88 5 -66Z', 'creme', TOM.creme, [-5, -3], { k: .4 });
}
// fatia de bolo de chocolate com recheio e cobertura; base no (0, 0)
function fatia(g, mordida) {
  const d = mordida ? 'M-62 -4L-70 -92L74 -106L78 -4Z' : 'M-118 -2L-124 -84L74 -106L78 -4Z', x = -130; V(g, d, 'marrom', [10, -7], .9); const c = recorte(g, d);
  [[-34], [-66]].forEach(([y]) => { forma(c, `M${x} ${y + 5}L84 ${y - 3}V${y + 9}L${x} ${y + 15}Z`, 'creme'); }); const s = sorte(9); for (let i = 0; i < 30; i++) forma(c, oval(x + s() * 210, -96 + s() * 92, 2 + s() * 2.2), i % 2 ? TOM.marrom : LUZ.marrom);
  V(g, mordida ? 'M-72 -88C-76 -108 -60 -114 -40 -112L76 -124C88 -124 88 -106 78 -100L58 -98C54 -84 46 -84 42 -96L10 -92C6 -72 -4 -72 -8 -90L-36 -88C-42 -78 -50 -78 -54 -88Z' : 'M-126 -80C-132 -100 -112 -106 -90 -106L76 -124C88 -124 88 -106 78 -100L58 -98C54 -84 46 -84 42 -96L10 -92C6 -72 -4 -72 -8 -90L-60 -86C-66 -70 -76 -70 -80 -84Z', 'magenta', [-6, -8], .85);
  V(g, oval(44, -136, 17), 'morango', [-5, -5], .8); forma(g, 'M40 -150C42 -160 50 -164 58 -162C56 -154 50 -148 44 -148Z', 'mata');
}
const entre = (a, b, k) => a + (b - a) * k, esc = v => Math.max(.001, v).toFixed(3);
// a frente do balcão termina na onda do selo
const PASSO = 76, barrado = (y, a = 11, n = 60) => { let d = `M${-n * PASSO} ${y}`; for (let i = -n; i < n; i++) { const x = i * PASSO, q = PASSO / 4; d += `C${f(x + q * .73)} ${y} ${f(x + q * 1.27)} ${y + a} ${f(x + 2 * q)} ${y + a}S${f(x + q * 3.27)} ${y} ${x + PASSO} ${y}`; } return d; };
// `acao()` = altura do texto e dos botões no celular (postura.js)
function provaGuia(svg, { acao } = {}) {
  const VI = { x: 0, y: 0, W: 1000, H: 1000 }, B = {}, cam = G1(svg), K = .62;
  function tamanho(w, h) { const P = posturaProva(w, h, acao?.()), q = 1000 / Math.sqrt(w * h), { s, cx: x, chao: y } = P; VI.W = w * q; VI.H = h * q; Object.assign(B, { P, pc: P.pc, s, e: -x / s, d: (w - x) / s, t: -y / s, b: (h - y) / s, barra: (P.barra - y) / s, px: 1 / s }); tr(cam, `translate(${f(x * q)} ${f(y * q)}) scale(${(s * q).toFixed(4)})`); }
  tamanho(svg.clientWidth || 1440, svg.clientHeight || 810); fino(B.px);
  /* parede lisa, com a forma do selo atrás dos dois */
  forma(cam, ret(-4000, -4000, 8000, 8000), 'bege'); const halo = G1(cam), haloG = G1(halo); V(haloG, selo(0, 0, 352, 40), 'amarelo', [-26, -20], .8, { ate: 2.4 });
  /* gente */
  const teo = pessoa(cam, 'teo', { x: 214, y: -452, k: K, vira: 1 }), dora = pessoa(cam, 'dora', { x: -196, y: -440, k: K });
  const mb = (q, k = 1) => { const [x, y] = q.e.boca ? q.p.W(57, 124) : [57, 124]; return G1(q.extra, { transform: `translate(${f(x)} ${f(y)})` }); }, mD = mb(dora), mT = mb(teo), mord = bocaO(G1(mD), ELENCO.dora.batom, .92), mast = G1(mD); bocaFecha(mast, ELENCO.dora.batom, dora.p.P, .96); const susto = bocaO(G1(mT), ELENCO.teo.batom, .56), prende = G1(mT); bocaFecha(prende, ELENCO.teo.batom, teo.p.P, .8);
  /* braço da Dora com o garfo; depois, o caderno */
  const brG = G1(cam); let naBoca; segura(brG, ELENCO.dora, 0, 0, q => { const h = G1(q, { transform: 'translate(8 -8) rotate(-29)' }); garfo(h); naBoca = G1(h, { transform: 'translate(0 -160) rotate(29)' }); V(naBoca, 'M-34 24L-38 -20L34 -26L36 22Z', 'marrom', [6, -5], .8); forma(recorte(naBoca, 'M-34 24L-38 -20L34 -26L36 22Z'), 'M-40 -2L40 -8V4L-40 9Z', 'creme'); V(naBoca, 'M-40 -16C-42 -34 -28 -36 -14 -35L32 -40C42 -38 40 -26 34 -22L14 -20C10 -10 2 -10 -2 -19Z', 'magenta', [-4, -5], .8); }, { gesto: 'pinca', k: .96, unha: 'amarelo', ate: 150, w: .92 });
  const brC = G1(cam); let lapis, agulha; segura(brC, ELENCO.dora, 0, 0, q => {
    const L = lapis = G1(q), h = G1(L, { transform: 'translate(172 -214) rotate(24)' }); V(h, 'M-9 120V-70H9V120Z', 'laranja', [-5, 0], .5); V(h, 'M-10 -70V-88H10V-70Z', 'creme', [-4, 0], .2); V(h, 'M-10 -86C-10 -104 10 -104 10 -86Z', 'magenta', [-4, -3], .3);
    const c = G1(q, { transform: 'translate(86 -78) rotate(4)' }); V(c, redondo(-112, -158, 236, 318, 16), 'creme', [6, 6], .3); V(c, redondo(-122, -164, 236, 320, 18), 'choco', [-12, -10], .7, { ate: 2.4 }); V(c, ret(-122, -120, 26, 232), 'magenta', [-4, 0], .3); [-96, -48, 0, 48, 96].forEach(y => risco(c, `M-134 ${y}H-108`, 'creme', 8));
    const z = G1(c, { transform: 'translate(8 -8) scale(3.5)' }); forma(z, oval(0, 0, 17.4), 'magenta'); grao(z, oval(0, 0, 17.4), TOM.magenta, (x, y) => .7 * rampa(x + y, 4, 24), { r: [.18, .5] }); agulha = G1(z); const a = G1(agulha, { transform: 'rotate(28)' }); forma(a, BUSSOLA, 'creme');  forma(a, oval(0, 0, 3.6), 'magenta');
  }, { unha: 'amarelo', ate: 118, k: .98, w: .92 });
  /* braço do Téo com o saco de confeitar: aperta sem perceber */
  const brT = G1(cam); let bag; segura(brT, ELENCO.teo, 0, 0, q => { bag = G1(q, { transform: 'translate(4 30) rotate(-6)' }); saco(G1(bag, { transform: 'scale(.92)' })); }, { alto: 1, rot: -4, ate: 128 });
  /* balcão: tampo creme, frente marrom, borda na onda do selo */
  const balc = G1(cam); V(balc, ret(-3400, 0, 6800, 2400), 'marrom', [0, 24], .7, { ate: 2.4 }); V(balc, ret(-3400, -6, 6800, 36), 'creme', [0, 9], .3); const barra = G1(cam); el(barra, 'path', { d: barrado(-26), fill: 'none', stroke: COR.amarelo, 'stroke-width': 5 }); forma(barra, barrado(0) + 'V2600H' + (-60 * PASSO) + 'Z', 'creme');
  const so = (x, y, w) => forma(cam, oval(x, y, w, 9), TOM.creme, { opacity: .9 });
  const prato = G1(cam, { transform: 'translate(-70 20) scale(.8)' }); forma(prato, oval(6, 6, 170, 18), TOM.creme); V(prato, oval(0, -4, 166, 20), 'ciano', [-8, -5], .5); forma(prato, oval(2, -8, 128, 12), TOM.ciano); fatia(G1(prato, { transform: 'translate(10 -8)' }), 1);
  const monte = G1(cam, { transform: 'translate(150 18)' }), rol = [[0, 0, 40], [0, -26, 33], [0, -49, 26], [0, -68, 18]].map(([x, y, r]) => { const g = G1(monte, { transform: `translate(${x} ${y})` }), q = G1(g); pingo(q, 0, 0, r); return q; });
  const TB = 1.5, TS = 1.62, TF = 3.55, TC = 4.05, TE = 5, TP = 6.35, TX = 7.15, CICLO = 14;
  function render(t, T = t) {
    // depois da história, a espera: ela escreve, ele tenta de novo de tempos em tempos
    const fim = t >= 8.4, c = fim ? T % CICLO : 0, esp = fim ? pulso(c, 5, 5.7, 7.6, 7.9) : 0, foge = fim ? pulso(c, 7.55, 7.75, 9.6, 10.2) : 0, ar = i => 2.2 * Math.sin(T * 1.8 + i * 2);
    tr(halo, B.pc ? 'translate(6 -418)' : 'translate(6 -368) scale(.8)'); tr(haloG, `rotate(${f(T * 2.2)})`);
    tr(barra, `translate(0 ${f(B.barra)})`);
    // Dora: leva à boca, mastiga de olhos fechados, pensa, escreve
    const leva = suaviza((t - .55) / .85), tira = suaviza((t - TS - .1) / .55), vai = suaviza((t - TF) / .45), sobeC = ass(t - TC, 6.4, .72), masc = pulso(t, 1.75, 1.95, 3.5, 3.75), mj = Math.sin((t - 1.75) * 9.4), pensa = pulso(t, 3.35, 3.65, 4.3, 4.6), escreve = rampa(t, TE - .1, TE + .3), olhaT = pulso(t, TX + .05, TX + .2, TX + .85, TX + 1.1) + pulso(c, 7.7, 7.9, 8.8, 9.2), puxa = pulso(t, TX - .05, TX + .2, TX + .8, TX + 1.2) + foge;
    dora.lugar(-196 + 4 * leva * (1 - tira), -440); const mordendo = t > TB - .32 && t < TS + .12, fecha = t > 1.72 && t < 3.42;
    dora.vivo(T % 6.7, { cab: 3 * leva * (1 - tira) - 3 * pensa + 5 * escreve * (1 - olhaT) - 2 * olhaT + masc * 1.6 * mj + .9 * Math.sin(T * 1.1), dy: ar(0) + 5 * escreve - 4 * pensa, rot: 1.2 * leva * (1 - tira) + .8 * escreve, olho: fecha ? 'fechado' : 'aberto', abre: 1 - .34 * escreve * (1 - olhaT), ir: [6 * leva * (1 - tira) + 6 * (1 - leva) - 6 * pensa + 7 * escreve - 2 * olhaT, 9 * (1 - rampa(t, 1, 1.6)) - 9 * pensa + 10 * escreve * (1 - olhaT) - 3 * olhaT], so: -5 * leva * (1 - tira) + 2 * masc - 10 * pensa - 8 * olhaT + 6 * escreve * (1 - olhaT), solto: 1.1 * Math.sin(T * 1.2) + masc * mj }, 5.6, 2.1);
    mostra(dora.p.boca, !mordendo && !masc); mostra(mord.parentNode, mordendo); tr(mord.parentNode, `scale(${esc(.5 + .5 * pulso(t, TB - .32, TB - .08, TS, TS + .12))})`); mostra(mast, !!masc && !mordendo); tr(mast, `translate(${f(3.4 * mj)} ${f(2 * Math.abs(mj))}) scale(${(1 - .07 * mj).toFixed(3)} ${(1 + .06 * mj).toFixed(3)})`);
    const poeB = (n, x, y, v, a) => tr(n, `translate(${f(x)} ${f(y)}) scale(${v * K} ${K}) rotate(${f(a)})`);
    mostra(brG, t < TF + .5); poeB(brG, entre(entre(-66, -103, leva), -52, tira), entre(entre(-150, -246, leva), -128, tira) + 420 * vai + ar(0) * .5 + 2 * Math.sin(T * 3) * (1 - leva), 1, entre(entre(14, 0, leva), 16, tira)); mostra(naBoca, t < TS);
    const esq = escreve * (.5 + .5 * Math.sin(T * 1.7)) * (olhaT > .3 ? 0 : 1); mostra(brC, t > TC); poeB(brC, -92 - 26 * puxa + 2 * Math.sin(T * 1.3), -190 + 430 * (1 - sobeC) + ar(0) * .5, 1, 4 * (1 - sobeC) + 1.2 * Math.sin(T * 1.1) - 5 * puxa); tr(lapis, `translate(${f(7 * Math.sin(T * 11) * esq + 12 * Math.sin(T * 1.3) * escreve)} ${f(9 * Math.sin(T * 14.5) * esq + 34 * (1 - escreve))})`); tr(agulha, `rotate(${f(pend(t, TC + .15, 60, 7, 1.7) + 7 * Math.sin(T * 1.05) + 16 * puxa)})`);
    // Téo: segue o garfo, prende o ar, aperta o saco, tenta espiar e disfarça
    const ten = pulso(t, .7, 1.3, 3.6, 4.2), esp1 = pulso(t, TP - .6, TP, TX, TX + .16) + esp, foge1 = pulso(t, TX + .04, TX + .2, 8.4, 9.2) * (fim ? 0 : 1) + foge, ap = rampa(t, 1.9, 3.5), solta1 = rampa(t, 3.5, 3.9);
    teo.lugar(214 - 34 * esp1 + 12 * foge1, -452 - 8 * ten + 6 * solta1 * (1 - esp1)); teo.vivo((T + 2.2) % 5.3, { cab: 3 * ten + 9 * esp1 - 9 * foge1 + 1.2 * Math.sin(T * 1.3 + 1), dy: ar(1) - 5 * ten - 14 * esp1, rot: 1.4 * ten + 4 * esp1 - 1.6 * foge1, ir: [7 * (1 - foge1) - 9 * foge1, 5 * ten * leva + 7 * esp1 - 10 * foge1 + 3 * (1 - ten)], so: -7 * ten - 9 * esp1 - 11 * foge1, solto: 1.2 * Math.sin(T * 1.4) + 3 * pend(t, TX, 1, 9, 3) }, 4.4, 1.2);
    const pr = ten > .5 && t < 3.7, sus = foge1 > .3; mostra(teo.p.boca, !pr && !sus); mostra(prende, pr); mostra(susto.parentNode, sus);
    const alt = 44 * ap; poeB(brT, 146 + 10 * foge1 - 14 * esp1, -166 - alt + ar(1) * .5 + 6 * solta1 + 1.6 * Math.sin(T * 17) * pulso(t, 1.9, 2.2, 3.3, 3.5), -1, 3 * Math.sin(T * 1.2) * (1 - ten)); tr(bag, `translate(4 30) rotate(-6) scale(${(1 - .1 * pulso(t, 1.9, 2.2, 3.3, 3.6)).toFixed(3)} 1)`);
    rol.forEach((q, i) => { const a = lim((t - 1.95 - i * .42) / .42), m = a >= 1 ? 1 : a; mostra(q, a > .01); tr(q, `scale(${esc(m * (1 + .05 * pend(t, 2.37 + i * .42, 1, 14, 5)))} ${esc(m)})`); });
  }
  return { V: VI, B, tamanho, render, DUR: 8.4 };
}
