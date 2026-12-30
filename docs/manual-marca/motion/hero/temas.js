// Versão A, na rolagem · a sala de cinema, o combo do tema e a cidade que vem à mesa.
// O bolo é sempre o mesmo; o tema troca a lateral, a calda e o que vai em cima. Medidas do bolo em servida.js (BX, BR, BT, BB).
// pedaço da lateral entre dois ângulos (0 = ponta esquerda, 1 = ponta direita), seguindo a curva do bolo
const gomo = (u0, u1, y, h) => { const X = u => -BX * Math.cos(Math.PI * u), L = [0, .5, 1].map(k => u0 + (u1 - u0) * k), a = L.map(u => `${f(X(u))} ${f(beira(X(u), y))}`), b = L.map(u => `${f(X(u))} ${f(beira(X(u), y + h))}`).reverse(); return `M${a.join('L')}L${b.join('L')}Z`; };
// calda no bolo inteiro: cobre o topo e escorre em volta
function cobertura(g, cor, s) { const r = sorte(s), fundo = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; fundo.push([(BX - 6) * Math.cos(a), BT - (BR - 4) * Math.sin(a)]); } const n = 12, P = Array.from({ length: n }, (_, i) => { const u = (i + .5) / n; return [-(BX - 14) * Math.cos(Math.PI * u), 22 + r() * 46, 20 + 16 * Math.sin(Math.PI * u)]; }); V(g, calda(fundo, P), cor, [-12, -9], .85); P.forEach(([x, h, w], i) => i % 3 === 0 && pincel(g, [[x - w * .16, beira(x) + 6], [x - w * .18, beira(x) + h * .5], [x - w * .1, beira(x) + h * .86]], 5, LUZ[cor], { pico: .4 })); }
// a tampa de porcelana magenta; a borda encosta no prato da boleira
function tampaBolo(g) {
  V(g, oval(0, -494, 27, 24), 'creme', [-6, -6], .7); V(g, redondo(-17, -478, 34, 22, 8), 'creme', [-5, 0], .5);
  const d = 'M-284 -118C-286 -330 -178 -464 0 -464C178 -464 286 -330 284 -118A284 40 0 0 1 -284 -118Z'; V(g, d, 'magenta', [-30, -18], .95, { ate: 2.6 }); const c = recorte(g, d);
  pincel(c, [[-214, -176], [-208, -296], [-138, -392], [-52, -432]], 30, LUZ.magenta, { pico: .5, at: { opacity: .8 } }); pincel(c, [[-176, -168], [-172, -236]], 13, LUZ.magenta, { at: { opacity: .7 } });
  let b = ''; for (let i = 0; i <= 60; i++) { const a = Math.PI * i / 60, x = -284 * Math.cos(a), y = -152 + 40 * Math.sin(a) + 5.5 * Math.cos(i * 2 * Math.PI / 5); b += `${i ? 'L' : 'M'}${f(x)} ${f(y)}`; } el(c, 'path', { d: b, fill: 'none', stroke: COR.creme, 'stroke-width': 8 });
}
/* ---- a sala de cinema: o pano em pregas, com a barra de ondas e franja, e a bambolina do alto (esta em px da tela) */
const PANO = 14; // a barra do pano, escondida atrás da mesa até ele subir
function cortina(g) {
  const p = 118, n = 40, x0 = -n * p / 2; let barra = ''; for (let i = n; i > 0; i--) { const x = x0 + i * p; barra += `C${f(x - p * .12)} ${PANO + 26} ${f(x - p * .88)} ${PANO + 26} ${f(x - p)} ${PANO}`; }
  forma(g, `M${x0} -3000H${-x0}V${PANO}${barra}Z`, 'laranja');
  // as pregas são traços de cor cheia, sem recorte nem transparência: o pano ocupa a tela toda
  const prega = (dx, ate, cor, w) => el(g, 'path', { d: Array.from({ length: n - 1 }, (_, i) => `M${x0 + (i + 1) * p + dx} -1500q9 700 0 ${1500 + ate}`).join(''), fill: 'none', stroke: cor, 'stroke-width': w });
  prega(0, PANO, '#F1420C', 28); prega(43, PANO + 14, '#FF5922', 17);
  el(g, 'path', { d: `M${-x0} ${PANO}${barra}`, fill: 'none', stroke: COR.amarelo, 'stroke-width': 11 });
}
function bambolina(g) {
  const p = 150, n = 26, x0 = -n * p / 2 - 40, h = 40; let barra = ''; for (let i = n; i > 0; i--) { const x = x0 + i * p; barra += `C${f(x - p * .16)} ${h + 40} ${f(x - p * .84)} ${h + 40} ${f(x - p)} ${h}`; }
  forma(g, `M${x0} -400H${-x0 - 80}V${h}${barra}Z`, TOM.laranja); el(g, 'path', { d: `M${-x0 - 80} ${h}${barra}`, fill: 'none', stroke: COR.amarelo, 'stroke-width': 7 });
  return Array.from({ length: n + 1 }, (_, i) => { const q = G1(g); forma(q, 'M-2 -4H2V12H-2Z', 'amarelo'); V(q, oval(0, 19, 9), 'amarelo', [-2, -2], .7); return { g: q, em: [x0 + i * p, h] }; });
}
/* ---- Movies: rolo de filme na lateral, claquete e pipoca */
const PIPOCA = 'M-19 15C-33 17 -40 3 -30 -6C-37 -21 -21 -31 -11 -24C-7 -38 14 -37 15 -23C29 -28 39 -14 31 -3C42 6 32 22 19 17C15 27 -2 28 -6 19C-10 23 -17 21 -19 15Z';
function pipoca(g, x, y, k = 1, gira = 0) { const q = G1(g, { transform: `translate(${f(x)} ${f(y)}) rotate(${gira}) scale(${k})` }); naEscala(k, () => { V(q, PIPOCA, 'creme', [-8, -8], .9); const c = recorte(q, PIPOCA); V(c, 'M2 30C-2 16 8 8 20 10C32 12 36 24 26 34Z', DOURADO, [-3, -3], .6); riscos(c, [[[-11, -24], [-4, -14], [-9, -4]], [[15, -23], [7, -12], [12, -2], [24, -1]], [[-30, -6], [-18, -2], [-14, 8]]], 4.6, '#E3AE77', { pico: .4, ini: .3, fim: .1 }); }); return q; }
function temaCinema(g, luz) {
  massaBolo(g); const a = .03; forma(g, gomo(0, 1, -214, 66), 'choco'); for (let i = 0; i < 9; i++) { const u = i / 9, c = ['ciano', 'amarelo', 'laranja'][i % 3]; V(g, gomo(u + a * .55, u + 1 / 9 - a * .55, -200, 38), i % 2 ? 'creme' : c, [-5, -4], .5); } for (let i = 0; i < 27; i++) [-210, -157].forEach(y => forma(g, gomo((i + .28) / 27, (i + .72) / 27, y, 5), 'creme'));
  cobertura(g, 'amarelo', 9); forma(g, oval(20, BT + 3, 190, 18), TOM.amarelo, { opacity: .75 }); const cl = G1(g), k = 1.22; let barra; naEscala(k, () => { const q = G1(cl, { transform: `translate(-26 ${BT - 100}) rotate(-7) scale(${k})` }); TEMA.claquete(q); barra = q.lastElementChild; });
  const P = [[-196, 0, .82, 10], [-150, 14, .95, 70], [186, -4, .95, 40], [140, -10, 1.1, 130], [168, -40, .95, 200], [112, 10, 1.05, 20], [58, 20, .92, 80], [-100, 22, .86, 160], [206, 12, .8, 260]].map(([x, y, e, r]) => { const q = G1(g); pipoca(q, 0, 0, e, r); return { q, x, y: BT + y }; }); return { cl, barra, P };
}
// fatia do bolo de cinema, com pipoca em cima
function fatiaCinema(g) { fatia(g, 'amarelo'); pipoca(g, 34, -112, .74, 30); pipoca(g, 72, -106, .66, 150); }
// três coxinhas inteiras, em pé, cada uma na forminha de papel, num pratinho; base no (0, 0). devolve a da frente por último, para a mordida
function caixaCoxinha(g) {
  forma(g, oval(6, -4, 150, 15), TOM.creme, { opacity: .55 }); V(g, 'M-146 -30C-138 -8 -92 2 -46 2H46C92 2 138 -8 146 -30Z', 'ciano', [-16, -6], .8); V(g, oval(0, -30, 148, 22), 'creme', [-12, -6], .5); forma(g, oval(4, -28, 118, 14), TOM.creme, { opacity: .7 });
  // forminha: saia pregueada, da boca (y) à base
  const forminha = (q, w, cor) => { const n = 9, h = 23, X = (i, e) => entre(-w, w, i / n) * e; let d = `M${f(X(0, 1))} ${-h}`; for (let i = 0; i < n; i++) d += `Q${f((X(i, 1) + X(i + 1, 1)) / 2)} ${-h - 8} ${f(X(i + 1, 1))} ${-h}`; d += `L${f(X(n, .74))} -3C${f(w * .3)} 7 ${f(-w * .3)} 7 ${f(X(0, .74))} -3Z`; V(q, d, cor, [-9, -3], .75); const c = recorte(q, d); for (let i = 1; i < n; i++) pincel(c, [[X(i, 1), -h + 2], [X(i, .86), -h / 2], [X(i, .74), 0]], 4, TOM[cor], { pico: .3, at: { opacity: .8 } }); };
  return [[-80, -44, .6, -5, 'laranja'], [80, -44, .6, 5, 'laranja'], [0, -28, .64, 0, 'magenta']].map(([x, y, k, r, c], i) => { if (i === 2) forma(g, oval(8, -20, 58, 10), '#D9B48C', { opacity: .5 }); const q = G1(g, { transform: `translate(${x} ${y}) rotate(${r})` }); coxinha(q, 0, 0, k); forminha(G1(g, { transform: `translate(${x} ${y + 8}) rotate(${r})` }), 58 * k / .6, c); return q; });
}
// café gelado de cinema: copo alto, creme, pipoca e canudo; base no (0, 0). nivel(1 a 0) = quanto ainda tem
function cafeGelado(g) {
  const ca = G1(g, { transform: 'translate(22 -150) rotate(13)' }), dc = redondo(-9, -118, 18, 200, 8); V(ca, dc, 'creme', [-4, 0], .4); const cc = recorte(ca, dc); for (let i = 0; i < 9; i++) forma(cc, `M-14 ${-116 + i * 26}L14 ${-130 + i * 26}V${-117 + i * 26}L-14 ${-103 + i * 26}Z`, 'ciano');
  const d = 'M-62 -178H62L48 -8C30 5 -30 5 -48 -8Z'; V(g, d, '#FFD9A6', [-10, 0], .4); const dl = 'M-54 -172H54L42 -14C26 -4 -26 -4 -42 -14Z', c = recorte(g, dl), liq = G1(c); forma(liq, 'M-70 -172H70V20H-70Z', '#C97B45'); V(liq, 'M-70 -122C-44 -134 -30 -108 -4 -118C22 -128 40 -104 70 -120V20H-70Z', 'marrom', [-10, -5], .8); V(liq, 'M-70 -62C-40 -74 -22 -50 6 -60C30 -68 46 -48 70 -58V20H-70Z', 'choco', [-8, -4], .6); [[-22, -146, 16], [22, -136, -12], [-6, -104, 30]].forEach(([x, y, r]) => { const q = G1(liq, { transform: `translate(${x} ${y}) rotate(${r})` }); forma(q, redondo(-14, -14, 28, 28, 7), '#FFF1DC', { opacity: .55 }); });
  const topo = G1(g); [[-34, -178, 26], [34, -178, 26], [0, -184, 30], [-16, -204, 24], [16, -206, 22]].forEach(([x, y, r]) => pingo(topo, x, y, r)); pipoca(topo, -8, -238, .66, 20); pincel(g, [[-46, -156], [-41, -90], [-34, -28]], 8, '#FFFFFF', { pico: .35, at: { opacity: .75 } });
  return { nivel: k => { const v = 1 - k; tr(liq, `translate(0 ${f(124 * v)})`); tr(topo, `translate(0 ${f(58 * Math.min(1, v * 1.6))}) scale(${esc(1 - rampa(v, .15, .5))})`); mostra(topo, v < .5); } };
}
/* ---- a cidade de noite, atrás da mesa: mar, morro, casas de telhado confeitado e coqueiros. Pé das casas em y = 0 */
function cidade(g, pc) {
  const mar = G1(g); V(mar, 'M-3000 -46H3000V120H-3000Z', 'mata', [0, 10], .7, { ate: 3 }); const ondasM = [0, 1].map(i => { const q = G1(mar); for (let x = -1500 + i * 90; x < 1500; x += 210) pincel(q, [[x, -30 + i * 20], [x + 34, -37 + i * 20], [x + 76, -30 + i * 20], [x + 116, -36 + i * 20]], 5, LUZ.mata, { pico: .5 }); return q; });
  // a ponte só cabe no computador, entre a frase e quem prova; a luz dela treme na água
  let pon, brilho = []; if (pc) { pon = G1(g); mar.before(pon); const deck = ponte(G1(pon)); brilho = [0, 1].map(i => { const q = G1(pon); for (let x = -1880 + i * 54; x < 260; x += 108) forma(q, oval(x, deck(x) - 9, 4.6), 'amarelo'); return q; }); const re = [0, 1].map(i => { const q = G1(mar); let d = ''; for (let x = -1460 + i * 54; x < 260; x += 108) d += `M${x - 9} ${-26 + i * 9}h18M${x - 5} ${-12 + i * 7}h10`; risco(q, d, 'amarelo', 3.6); return q; }); brilho.push(...re); }
  const barco = G1(g), k = 1.5, mo = G1(g), mq = G1(mo, { transform: `translate(${pc ? -330 : -350} ${236 * k + 40}) scale(${k})` }); naEscala(k, () => { morro(mq); V(mq, DUNA, 'creme', [-15, -6], .95); riscos(recorte(mq, DUNA), [[[110, -420], [92, -372], [54, -314], [6, -256]], [[128, -418], [118, -366], [92, -312], [70, -254]]], 7, TOM.creme, { at: { opacity: .7 } }); });
  const L = pc ? [[196, 100, 150, 'creme', 2], [296, 108, 226, 'laranja', 1], [402, 106, 150, 'magenta', 0], [512, 112, 236, 'creme', 2]] : [[-484, 116, 140, 'laranja', 2], [-364, 116, 196, 'creme', 1], [-246, 108, 130, 'magenta', 2], [226, 104, 150, 'creme', 2], [336, 112, 236, 'laranja', 1], [452, 108, 170, 'magenta', 0], [564, 112, 250, 'creme', 2]];
  const casas = L.map(([x, w, h, c, i]) => { const q = G1(g); casaDoce(G1(q), w, h, c, i, true); return { q, x }; }), cocos = (pc ? [[580, 300, 1, .8]] : [[-430, 260, -1, .8], [520, 330, -1, .85]]).map(([x, h, l, e]) => { const q = G1(g); let o; naEscala(e, () => { o = coqueiro(q, 0, 20, h, l, e); }); return { q, x, cp: o.cp, h }; });
  return { pon, brilho, mar, ondasM, barco, mo, casas, cocos };
}
