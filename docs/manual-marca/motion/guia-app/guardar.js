// "Balcão de embrulho": a lista Quero ir. A parede tem os rolos de fita; no balcão, a caixa aberta recebe um doce por casa guardada.
// Cabem seis. Na sétima casa a tampa desce, a caixa cheia fica embaixo e outra abre por cima (até duas empilhadas). Tirou a casa, o doce sai.
// O coração da tampa é o mesmo do botão de guardar: bate a cada mudança.
const GUARDA_DOCES = [g => { V(g, oval(0, -26, 50, 46), 'marrom', [-12, -11], .95); const r = sorte(3), c = recorte(g, oval(0, -26, 50, 46)); for (let i = 0; i < 46; i++) { const x = -48 + r() * 96, y = -72 + r() * 90, a = r() * 3.1; risco(c, `M${f(x)} ${f(y)}l${f(9 * Math.cos(a))} ${f(9 * Math.sin(a))}`, i % 3 ? TOM.marrom : LUZ.marrom, 4.4); } }, g => { V(g, oval(0, -26, 49, 45), 'creme', [-12, -11], .9); const r = sorte(8), c = recorte(g, oval(0, -26, 49, 45)); for (let i = 0; i < 40; i++) forma(c, oval(-46 + r() * 92, -70 + r() * 86, 2.6), i % 2 ? '#FFFFFF' : TOM.creme); risco(g, 'M2 -66L6 -84', 'choco', 6); forma(g, oval(6, -86, 7), 'choco'); }, g => { V(g, oval(0, -26, 49, 45), 'magenta', [-12, -11], .9); const r = sorte(5), c = recorte(g, oval(0, -26, 49, 45)); for (let i = 0; i < 44; i++) forma(c, oval(-46 + r() * 92, -70 + r() * 86, 2.4), i % 3 ? '#FFC0D8' : TOM.magenta); }, g => { V(g, 'M0 -92C34 -76 54 -40 48 -8C42 18 -42 18 -48 -8C-54 -40 -34 -76 0 -92Z', 'pao', [-12, -10], .95); V(g, 'M0 -104C14 -96 16 -78 0 -68C-16 -78 -14 -96 0 -104Z', 'marrom', [-4, -3], .6); }, g => { V(g, oval(0, -26, 50, 46), 'marrom', [-12, -11], .95); V(g, 'M-34 -58C-14 -74 20 -74 36 -56C30 -40 14 -46 6 -36C-4 -44 -20 -38 -34 -58Z', 'creme', [-4, -5], .5); V(g, oval(4, -76, 14), 'morango', [-4, -4], .8); }, g => { V(g, redondo(-44, -70, 88, 84, 16), 'laranja', [-10, -9], .9); const r = sorte(6), c = recorte(g, redondo(-44, -70, 88, 84, 16)); for (let i = 0; i < 40; i++) forma(c, oval(-42 + r() * 84, -68 + r() * 80, 2.4), i % 3 ? '#FFD0B0' : TOM.laranja); }];
const conta6 = n => { const c = n > 0 ? Math.ceil(n / 6) - 1 : 0; return { cheias: Math.min(2, c), na: Math.max(0, n) - c * 6 }; };
function guardarGuia(svg, opcoes) {
  const M = quadroGuia(svg, 'guardar', opcoes), { cam } = M, ALTO = 42, DUR0 = 4.4, amplo = !!opcoes?.amplo;
  forma(cam, ret(-4000, -4000, 8000, 8000), 'roxo');
  // a parede: meia parede de ripas e a barra
  forma(cam, ret(-4000, -152, 8000, 200), '#43206F'); let d = ''; for (let x = -1300; x <= 1300; x += 38) d += `M${x} -146V0`; risco(cam, d, '#391A61', 2.6); forma(cam, redondo(-3000, -160, 6000, 13, 4), '#5F3696'); forma(cam, ret(-3000, -149, 6000, 4), '#371661');
  // os rolos de fita: cada um com a ponta solta
  const va = G1(cam), FITAS = [[-92, 54, 'magenta', 84, -1], [-14, 38, 'ciano', 116, 1], [66, 62, 'laranja', 62, -1]];
  V(va, redondo(-146, -6, 272, 12, 6), 'amarelo', [0, -4], .3); [-140, 120].forEach(x => V(va, oval(x, 0, 14), 'amarelo', [-4, -4], .5));
  const RO = FITAS.map(([x, w, cor, h, s]) => {
    const pt = G1(va), b = w / 2, z = G1(pt); V(z, `M${-b} 0C${-b - 2} ${f(h * .34)} ${-b + 7 * s} ${f(h * .62)} ${-b + 3 * s} ${h}L${3 * s} ${h - 15}L${b + 3 * s} ${h}C${b + 7 * s} ${f(h * .62)} ${b - 2} ${f(h * .34)} ${b} 0Z`, cor, [-w * .1, 0], .35, { luz: 0 }); if (w > 50) forma(z, `M${-b + 9} 6C${-b + 7} ${f(h * .34)} ${-b + 9 + 7 * s} ${f(h * .6)} ${-b + 9 + 3 * s} ${h - 6}L${-b + 14 + 3 * s} ${h - 9}C${-b + 14 + 7 * s} ${f(h * .6)} ${-b + 12} ${f(h * .34)} ${-b + 14} 6Z`, LUZ[cor], { opacity: .75 });
    const r = G1(va, { transform: `translate(${x} 0)` }); V(r, redondo(-b, -30, w, 60, 7), cor, [-3, -13], .9); [-12, 2, 15].forEach(y => risco(r, `M${-b + 5} ${y}H${b - 5}`, TOM[cor], 2, { opacity: .55 })); [-1, 1].forEach(e => V(r, redondo(e * (b + 3.5) - 3.5, -37, 7, 74, 3.5), 'creme', [-2, -6], .3)); return { z: pt, x, s };
  });
  forma(cam, ret(-4000, 26, 8000, 3000), 'choco'); forma(cam, ret(-4000, -14, 8000, 42), 'creme'); forma(cam, ret(-4000, 20, 8000, 8), TOM.creme);
  // a pilha de caixas cheias e a caixa aberta (base em y = 160)
  const cx = G1(cam), so = G1(cx); forma(so, oval(6, 161, 352, 15), TOM.creme);
  const PI = [['ciano', 'creme'], ['laranja', 'amarelo']].map(([c, l], i) => { const g = G1(G1(cx, { transform: `translate(0 ${-ALTO * i})` })), q = 'M-326 118H326L320 154C319 158 316 160 312 160H-312C-316 160 -319 158 -320 154Z'; V(g, q, c, [-14, -7], .8); V(g, redondo(-333, 113, 666, 15, 5), c, [-10, -3], .4); forma(g, 'M-34 113H34L32 160H-32Z', l); return g; });
  const ab = G1(cx), tampa = G1(ab); V(tampa, 'M-264 -128L-286 -218C-288 -228 -282 -234 -272 -234H272C282 -234 288 -228 286 -218L264 -128Z', 'amarelo', [-14, -9], .85); V(tampa, 'M-250 -132L-269 -209C-270 -216 -267 -219 -261 -219H261C267 -219 270 -216 269 -209L250 -132Z', 'creme', [-10, -8], .7);
  const co = G1(G1(tampa, { transform: 'translate(0 -176)' })); V(co, coracao(0, 0, 25), 'magenta', [-5, -5], .8); pincel(co, [[-17, -7], [-15, -17], [-7, -19]], 5, '#FFC0D8');
  V(ab, 'M-266 -132H266L330 112H-330Z', 'marrom', [0, 22], .75); forma(ab, 'M-266 -132H266L268 -124H-268Z', '#371306');
  const LUG = [[-172, -50], [0, -56], [172, -50], [-194, 64], [0, 58], [194, 64]], CORF = ['magenta', 'ciano', 'roxo', 'laranja', 'magenta', 'ciano'];
  const S = LUG.map(([x, y], i) => {
    const k = i < 3 ? .92 : 1.06, g = G1(ab, { transform: `translate(${x} ${y}) scale(${k})` }), so = G1(g), fz = G1(g), c = CORF[i]; forma(so, oval(5, 27, 66, 13), '#43190A'); forma(fz, oval(0, 0, 66, 30), TOM[c]); const o = G1(g), dd = G1(o); GUARDA_DOCES[i](dd); const ff = G1(g), pts = [];
    for (let j = 0; j <= 16; j++) { const v = j / 16, a = Math.PI * v; pts.push([-70 * Math.cos(a), 4 + 26 * Math.sin(a) - (j % 2 ? 9 : 0)]); } const df = linha(pts) + 'C52 52 44 56 36 56H-36C-44 56 -52 52 -70 4Z'; V(ff, df, c, [-10, -6], .8); const rf = recorte(ff, df); for (let j = 1; j < 16; j += 2) pincel(rf, [[pts[j][0], pts[j][1]], [pts[j][0] * .82, 34], [pts[j][0] * .62, 60]], 5, TOM[c], { at: { opacity: .7 } });
    return { fz, ff, o, t0: 1e9, t1: -9 };
  });
  const fr = 'M-336 104H336L326 150C324 158 320 160 314 160H-314C-320 160 -324 158 -326 150Z'; V(ab, fr, 'amarelo', [-14, -8], .8); forma(ab, 'M-36 104H36L34 160H-34Z', 'magenta');
  // a tampa fechada, com a fita e o laço, só enquanto a caixa troca
  const tp = G1(G1(ab, { transform: 'translate(0 -132)' })); V(tp, 'M-266 0H266L336 244H-336Z', 'amarelo', [-16, -12], .8); forma(tp, 'M-30 0H30L37 244H-37Z', 'magenta');
  const la = G1(G1(ab, { transform: 'translate(0 118)' })); [-1, 1].forEach(e => { V(la, `M${2 * e} -2C${20 * e} -30 ${66 * e} -34 ${70 * e} -12C${72 * e} 8 ${36 * e} 14 ${2 * e} 4Z`, 'magenta', [-5, -6], .8); forma(la, `M${18 * e} -4C${32 * e} -16 ${52 * e} -18 ${55 * e} -9C${54 * e} 0 ${36 * e} 4 ${18 * e} -4Z`, TOM.magenta); V(la, `M${4 * e} 2C${16 * e} 10 ${26 * e} 24 ${34 * e} 42L${20 * e} 38L${12 * e} 46C${10 * e} 28 ${4 * e} 14 ${1 * e} 6Z`, 'magenta', [-3, -4], .6); }); V(la, redondo(-13, -13, 26, 25, 9), 'magenta', [-5, -5], .7);
  // onde tudo fica em cada tela: a caixa deixa o alto para o título e uma margem para o botão de pausa; em tela larga e baixa (tablet) ela vai para a direita.
  // Os rolos ficam só no espaço que o título deixa à direita (as contas em px são as do CSS); sem espaço, saem
  function tamanho(w, h) {
    M.tamanho(w, h); const q = enquadraGuia('guardar', w, h, opcoes), W = w / q.s, H = h / q.s, m = (amplo ? 70 : 60) / q.s, larga = !amplo && w >= 600, k = Math.max(.36, Math.min(.8, .66 * H / 474, larga ? (W - 460 / q.s) / 676 : (W - 2 * m) / 676)), bx = larga ? q.e + W - 338 * k - m : q.e + W / 2;
    tr(cx, `translate(${f(bx)} 4) scale(${k.toFixed(4)}) translate(0 -160)`); const vaga = amplo ? .32 * w : w - (larga ? 420 : 256), r = Math.min(larga ? .8 : 1.05, vaga / q.s / 290); mostra(va, r > .5); tr(va, `translate(${f(q.e + W - (amplo ? 26 : 14) / q.s - 134 * r)} ${f(q.t + (amplo ? 88 : 54) * r)}) scale(${r.toFixed(4)})`);
  }
  { const { clientWidth: w, clientHeight: h } = svg; tamanho(w || 600, h || 600); }
  let viva = false, N = opcoes?.n ?? 0, E = conta6(N), de = E, tc = -9, tb = -9;
  function render(t, T = t) {
    const c = T - tc, fecha = viva ? (c < 0 || c > .9 ? 0 : pulso(c, 0, .3, .42, .74)) : pulso(t, .2, .9, 1.1, 1.8), subida = viva ? entre(de.cheias, E.cheias, suaviza((c - .32) / .3)) : 2 * suaviza(t / 2), trocou = c >= .36;
    PI.forEach((g, i) => mostra(g, viva ? i < (trocou ? E : de).cheias : t > .3 * i)); const ch = viva ? pend(T, tc + .62, 1, 15, 6) : pend(t, .5, 1, 15, 6);
    tr(ab, `translate(0 ${f(-ALTO * subida)}) scale(${esc(1 + .018 * ch)} ${esc(1 - .03 * ch)})`); const cima = 1 - lim(fecha * 2), baixo = lim(fecha * 2 - 1); mostra(tampa, cima > .02); mostra(tp, baixo > .02); mostra(la, baixo > .6);
    tr(tampa, `translate(0 -128) scale(1 ${esc(cima * (1 + .012 * Math.sin(T * 1.3)))}) translate(0 128)`); tr(tp, `scale(1 ${esc(baixo)})`); tr(la, `scale(${esc(nasce(baixo, .6, 1))})`);
    const b = pend(viva ? T : t, viva ? tb : .6, 1, 12, 4.5), w = Math.max(0, Math.sin(T * 2.1)) ** 8; tr(co, `scale(${esc(1 + .3 * b + .05 * w)})`);
    const nd = viva ? (c < .36 ? de : E).na : 6, vez = Math.floor(T / 2.4) % Math.max(1, nd), vv = T % 2.4;
    S.forEach((q, i) => {
      const fora = T - q.t1, dentro = viva ? (c < .36 ? 9 : T - q.t0) : t - 1 - i * .35, sai = viva && i >= nd && fora < .42, on = i < nd && dentro > 0; mostra(q.o, on || sai); const u = sai ? 1 - lim(fora / .42) : lim(dentro / .5), z = on ? pend(dentro, .5, 1, 15, 5) + (viva && i === vez && dentro > 2.4 ? .32 * pend(vv, .1, 1, 13, 5) : 0) : sai ? -.6 * pend(fora, 0, 1, 15, 7) : 0;
      [q.fz, q.ff].forEach(n => tr(n, `scale(${(1 + .05 * z).toFixed(3)} ${(1 - .07 * z).toFixed(3)})`)); tr(q.o, `translate(${f((1 - u) * 150)} ${f(-380 * (1 - u) - 120 * Math.sin(u * 3.1416) * (1 - u * .4))}) rotate(${f((1 - u) * 110)}) scale(${esc(1 + .07 * z)} ${esc(1 - .1 * z)})`);
    });
    RO.forEach(({ z, x, s }, i) => { const a = viva ? tb : .4, p = pend(T, a + i * .07, 1, 9, 2.6); tr(z, `translate(${x} ${f(24 + 9 * Math.abs(p))}) rotate(${f(1.9 * Math.sin(T * 1.15 + i * 1.7) + 7 * s * p)})`); });
  }
  return { V: M.V, tamanho, DUR: DUR0, render,
    pronta() { viva = true; E = de = conta6(N); S.forEach((q, i) => { q.t0 = i < E.na ? .35 + i * .15 : 1e9; }); },
    valor(n, T) { if (n === N) return; const a = E; de = a; N = n; E = conta6(n); tb = T; if (E.cheias !== a.cheias || (n > 18 && E.na < a.na)) { tc = T; S.forEach((q, i) => { q.t0 = E.na === 6 ? -9 : i < E.na ? T + .72 + i * .12 : 1e9; q.t1 = -9; }); return; } tc = -9; for (let i = a.na; i < E.na; i++) S[i].t0 = T + (i - a.na) * .12; for (let i = E.na; i < a.na; i++) S[i].t1 = T; } };
}
