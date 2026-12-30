// "Carimbou": a rosquinha do Guia cai na tela do celular, no balcão da casa, ao lado do QR. Digital: nada de cartela de papel. Sem gente.
const qrFalso = (p, L, cor) => { const r = sorte(27), n = 13, u = L / n; let d = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const canto = (i < 5 && j < 5) || (i < 5 && j > n - 6) || (i > n - 6 && j < 5); if (!canto && r() > .5) d += ret(-L / 2 + j * u, -L / 2 + i * u, u * 1.02, u * 1.02); } [[0, 0], [n - 4, 0], [0, n - 4]].forEach(([x, y]) => { const X = -L / 2 + x * u, Y = -L / 2 + y * u; d += ret(X, Y, u * 4, u) + ret(X, Y + u * 3, u * 4, u) + ret(X, Y, u, u * 4) + ret(X + u * 3, Y, u, u * 4) + ret(X + u * 1.5, Y + u * 1.5, u, u); }); forma(p, d, cor); };
function carimboGuia(svg, opcoes) {
  const M = quadroGuia(svg, 'carimbo', opcoes), { cam } = M, TC = 1.15; forma(cam, ret(-4000, -4000, 8000, 8000), 'laranja');
  const halo = G1(cam, { transform: 'translate(8 -196)' }), hg = G1(halo); V(hg, selo(0, 0, 268, 40), 'creme', [-22, -18], .8, { ate: 2.4 });
  const balc = G1(cam); V(balc, ret(-3400, 62, 6800, 2400), 'roxo', [0, 24], .7, { ate: 2.4 }); V(balc, ret(-3400, 56, 6800, 30), 'creme', [0, 9], .3);
  // o display do QR, de pé no balcão
  const di = G1(cam, { transform: 'translate(222 70)' }); forma(di, oval(8, 0, 78, 9), TOM.creme); V(di, 'M-62 0L-54 -196C-53 -204 -48 -208 -40 -208H44C52 -208 57 -204 58 -196L66 0Z', 'ciano', [-10, -8], .8); forma(di, redondo(-41, -156, 88, 88, 8), '#FFFDF8'); qrFalso(G1(di, { transform: 'translate(3 -112)' }), 72, 'choco'); rosquinha(G1(di, { transform: 'translate(3 -181) scale(.17)' }), { sombra: false }); [[-30, 66], [-20, 46]].forEach(([x, w], i) => forma(di, redondo(3 - w / 2, -52 + i * 16, w, 8, 4), i ? '#8FDDEB' : 'creme'));
  // a xícara
  const xi = G1(cam, { transform: 'translate(-222 92)' }); xicara(xi, 0, 0, .86, 'magenta'); const vx = vapor(cam, -222, -20, 92, '#FFF6EA');
  // o celular, apoiado
  const cel = G1(cam, { transform: 'translate(8 78)' }), cz = G1(cel); forma(cel, oval(14, -4, 150, 12), TOM.creme); cel.append(cz); const cx = redondo(-138, -470, 276, 470, 44), tl = redondo(-124, -456, 248, 442, 32); V(cz, cx, 'choco', [-10, -6], .5); forma(cz, tl, '#FFF6EA'); const d = recorte(cz, tl);
  forma(d, ret(-140, -470, 280, 78), 'magenta'); forma(d, redondo(-40, -450, 80, 16, 8), 'choco'); forma(d, redondo(-100, -422, 128, 14, 7), 'creme'); forma(d, redondo(-84, -98, 168, 14, 7), TOM.creme); [0, 1, 2, 3].forEach(i => forma(d, oval(-78 + i * 52, -52, 19), '#F6DFC2'));
  const mini = (x) => { const q = G1(d, { transform: `translate(${x} -52)` }), z = G1(q); rosquinha(G1(z, { transform: 'scale(.2)' }), { sombra: false }); return z; }; mini(-78); mini(-26); const novo = mini(26);
  const vaga = G1(d); forma(vaga, oval(0, -246, 102), '#F9E6CC'); const tr0 = el(vaga, 'circle', { cx: 0, cy: -246, r: 101, fill: 'none', stroke: '#E3BC80', 'stroke-width': 5, 'stroke-dasharray': '16 13', 'stroke-linecap': 'round' });
  const luz = G1(d); forma(luz, selo(0, -246, 150, 26), 'amarelo'); const ss = G1(cam), sd = forma(ss, oval(0, 0, 100), TOM.creme, { opacity: .7 }), rq = G1(cam), rz = G1(rq), D = rosquinha(rz), pp = granula(cam);
  const X = -.6, Y = 78 - 246; // o lugar dela na tela, já com o celular inclinado
  function render(t, T = t) {
    const u = lim((t - TC + .5) / .5), cai = u * u, bate = pend(t, TC, 1, 15, 5), chega = ass(t - .1, 7, .72), idle = t > 4.6;
    tr(hg, `rotate(${f(T * 2.2)})`); tr(cz, `translate(0 ${f(520 * (1 - chega) + 7 * bate)}) rotate(${f(-2 + 3.4 * bate)} 0 0)`);
    const k = 1.06, y = Y + 7 * bate; mostra(rq, t > TC - .5); tr(rq, `translate(${f(X - 126 * (1 - cai))} ${f(y - 420 * (1 - cai))})`); tr(rz, `rotate(${f(-2 - 80 * (1 - cai) + 3.4 * bate)}) scale(${esc(k * entre(1.5, 1, cai) * (1 + .1 * bate))} ${esc(k * entre(1.5, 1, cai) * (1 - .1 * bate))})`);
    D.vira(RQ.giro + (t < TC ? 0 : 420 * Math.exp(-(t - TC) * 1.5) * Math.cos((t - TC) * 5.2)) + (idle ? 7 * Math.sin(T * 1.1) : 0));
    mostra(ss, t > TC - .2); tr(ss, `translate(${X + 14} ${f(y + 12)})`); sd.setAttribute('r', 0); const l = pulso(t, TC, TC + .1, TC + .4, TC + 1.1); luz.setAttribute('opacity', l.toFixed(3));
    const n = nasce(t, TC + .55, TC + 1.05); mostra(novo, t > TC + .55); tr(novo, `scale(${esc(n)})`); pp(t - TC, X, Y, 330, 1.9); vx(T, .8); tr0.setAttribute('stroke-dashoffset', f(T * 12)); tr(di, `translate(222 70) rotate(${f(1.6 * bate)})`);
  }
  return { V: M.V, tamanho: M.tamanho, render, DUR: 5.4 };
}
// o que espirra quando ela bate: granulado de rosquinha
const granula = pai => poeira(pai, 22, 4, (g, i) => { V(g, redondo(-5, -13, 10, 26, 5), ['amarelo', 'ciano', 'magenta', '#FFF6EA'][i % 4], [-2, -2], 0); });
