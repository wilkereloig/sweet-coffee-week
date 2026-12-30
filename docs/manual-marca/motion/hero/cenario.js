// O que dá lugar e profundidade aos três momentos da abertura da Home (Wilker, 30/12: "melhorem os cenários da Hero também").
//   dia     a luz do sol em ondas no céu, o mar no horizonte, gaivotas; o sol é uma tortinha, com aro de creme
//   cinema  a cortina se abre e fica amarrada; atrás dela, a sala escura com a luz do projetor
//   noite   a Ponte Newton Navarro acesa, com a luz dela e a da lua na água
// As ondas de luz são a mesma ideia nas três: sol, projetor e lua.
const luzOndas = (pai, L) => L.map(([r, cor, n]) => { const q = G1(pai); forma(q, selo(0, 0, r, n), cor); return q; });
const LUZ_DIA = [[470, '#FDC22F', 40], [345, '#FECB48', 34], [228, '#FFD667', 30]], LUZ_SALA = [[372, '#371766', 34], [292, '#4A2380', 30]], LUZ_NOITE = [[330, '#53298A', 34], [214, '#5D3198', 28], [150, '#6B3DAA', 26]];
/* ---- o disco: tortinha de dia, tela do projetor no cinema, lua à noite; as três moram no mesmo aro de creme (raio 132) */
function tortinha(g) { const d = selo(0, 0, 104, 30); forma(g, d, TOM.amarelo, { transform: 'translate(-3 -4)' }); V(g, d, 'amarelo', [-16, -14], .7, { luz: 1 }); const c = recorte(g, d); pincel(c, [[-78, 6], [-72, -40], [-34, -72], [4, -80]], 15, LUZ.amarelo, { pico: .45 }); forma(c, oval(28, -76, 9, 7), LUZ.amarelo); }
function telaFilme(g) { [104, 80].forEach(r => el(g, 'path', { d: oval(0, 0, r), fill: 'none', stroke: TOM.creme, 'stroke-width': 4 })); risco(g, 'M-124 0H124M0 -124V124', TOM.creme, 3); }
const fatiaLuz = u => { const a = 2 * Math.PI * lim(u, 0, .9999) - Math.PI / 2, x = 118 * Math.cos(a), y = 118 * Math.sin(a); return `M0 0V-118A118 118 0 ${u > .5 ? 1 : 0} 1 ${f(x)} ${f(y)}Z`; };
function crateras(g) { [[-46, -34, 27], [38, 8, 34], [-26, 52, 19], [46, -62, 15], [-84, 16, 12], [8, -84, 9], [78, 58, 10]].forEach(([x, y, r]) => { forma(g, oval(x, y, r, r * .92), '#F7D9B4'); const c = recorte(g, oval(x, y, r, r * .92)); forma(c, oval(x + r * .22, y + r * .24, r, r * .92), '#FBE6CB'); }); }
/* ---- dia */
function nuvemCreme(g) { const d = 'M-150 34C-188 34 -190 -14 -150 -18C-156 -62 -100 -82 -72 -54C-56 -106 20 -110 38 -62C68 -86 118 -66 113 -24C152 -26 164 34 122 34C82 44 -106 44 -150 34Z'; V(g, d, 'creme', [-9, -15], .85); const c = recorte(g, d); riscos(c, [[[-76, -58], [-56, -46], [-52, -20]], [[34, -66], [50, -50], [48, -24]], [[-26, 2], [-8, 14], [14, 8]]], 8, TOM.creme, { at: { opacity: .8 } }); }
function gaivota(g) { return [-1, 1].map(v => { const q = G1(g); pincel(q, [[0, 0], [v * 12, -12], [v * 30, -9]], 6, 'choco', { ini: .7, pico: .3, fim: .1 }); return q; }); }
function marDia(g) { forma(g, 'M-3000 -44H3000V140H-3000Z', 'ciano'); forma(g, 'M-3000 -44H3000V-33H-3000Z', 'mata'); return [0, 1].map(i => { const q = G1(g); let d = ''; for (let x = -1500 + i * 96; x < 1500; x += 214) { const y = -20 + i * 13; d += `M${x} ${y}q16 -8 32 0t32 0t32 0`; } risco(q, d, i ? LUZ.ciano : 'creme', 4.5); return q; }); }
// a toalhinha de renda embaixo da boleira, em perspectiva
function renda(g) {
  const RX = 268, RY = 43, P = (r, a) => [RX * r * Math.cos(a), 6 + RY * r * Math.sin(a)], n = 34, T = 2 * Math.PI, volta = (r, s = 0) => { let d = ''; for (let i = 0; i <= n; i++) { const a = T * (i + s) / n, p = P(r, a); d += i ? `Q${P(r + .11, a - T / n / 2).map(f).join(' ')} ${p.map(f).join(' ')}` : `M${p.map(f).join(' ')}`; } return d + 'Z'; };
  forma(g, oval(10, 15, RX + 4, RY + 3), TOM.magenta, { opacity: .75 }); const d = volta(.95); V(g, d, 'creme', [-10, -4], .5);
  let h1 = '', h2 = '', h3 = ''; for (let i = 0; i < n; i++) { const a = T * (i + .5) / n, p = P(.945, a), q = P(.8, a), m = P(.69, a + T / n / 2), s = .55 + .45 * Math.abs(Math.sin(a)), l = .45 + .55 * Math.abs(Math.sin(a)); h1 += oval(p[0], p[1], 8.5 * l + 2, 3.1); h2 += `M${f(q[0])} ${f(q[1] - 3.9)}L${f(q[0] + 9 * s)} ${f(q[1])}L${f(q[0])} ${f(q[1] + 3.9)}L${f(q[0] - 9 * s)} ${f(q[1])}Z`; h3 += oval(m[0], m[1], 4.2 * s + 1, 1.9); }
  forma(g, h1 + h2 + h3, 'magenta'); [.87, .73].forEach(r => el(g, 'path', { d: oval(0, 6, RX * r, RY * r), fill: 'none', stroke: TOM.creme, 'stroke-width': 1.8 })); forma(g, oval(20, 9, 150, 22), TOM.creme, { opacity: .95 });
}
/* ---- casas de Natal que também são doce. Pé em (0, 0). topo: 0 = casquinha de waffle · 1 = suspiro com cereja · 2 = platibanda com calda */
function casaDoce(g, w, h, cor, topo, noite) {
  const a = w / 2, corpoD = `M${-a} 40V${-h}H${a}V40Z`, moldura = cor === 'creme' ? 'laranja' : 'creme', vidro = noite ? 'amarelo' : 'noite', toldo = cor === 'magenta' ? 'ciano' : 'magenta'; V(g, corpoD, cor, [-13, 0], .75);
  const nc = w > 104 ? 2 : 1, nl = Math.max(1, Math.floor((h - 70) / 74)), jan = (x, y, s) => { forma(g, arco(x - 17 * s, y - 5 * s, 34 * s, 50 * s), moldura); forma(g, arco(x - 11 * s, y, 22 * s, 40 * s), vidro); if (noite) forma(g, arco(x - 11 * s, y, 11 * s, 40 * s), LUZ.amarelo); else pincel(g, [[x - 6 * s, y + 32 * s], [x - 5 * s, y + 18 * s], [x, y + 8 * s]], 4 * s, '#7A54B0'); V(g, redondo(x - 21 * s, y + 42 * s, 42 * s, 8 * s, 4 * s), moldura, [-2, -3], .4); };
  for (let i = 0; i < nl; i++) for (let j = 0; j < nc; j++) jan(-a + w * (j + .5) / nc, -h + 34 + i * 72, nc === 1 ? 1.15 : 1);
  // porta com toldo listrado
  const pw = 19; forma(g, arco(-pw - 5, -61, 2 * pw + 10, 70), moldura); forma(g, arco(-pw, -55, 2 * pw, 64), noite ? LUZ.amarelo : 'choco'); const td = `M-34 -64H34L42 -40Q35 -30 28 -40Q21 -30 14 -40Q7 -30 0 -40Q-7 -30 -14 -40Q-21 -30 -28 -40Q-35 -30 -42 -40Z`; V(g, td, toldo, [-3, -3], .3); const tc = recorte(g, td); [-2, 0, 2].forEach(i => forma(tc, `M${i * 13.6 - 5} -66H${i * 13.6 + 5}L${i * 14 + 7} -26H${i * 14 - 7}Z`, 'creme'));
  if (topo === 0) { const t = G1(g, { transform: `translate(0 ${-h})` }); telhado(t, a + 9, w * .74); }
  else if (topo === 1) { const s = a / 100; V(g, redondo(-a - 7, -h - 9, w + 14, 16, 8), 'creme', [-4, -4], .4); const t = G1(g, { transform: `translate(0 ${-h - 8}) scale(${f(s * 100) / 100})` }); naEscala(s, () => { V(t, oval(0, -152, 17), 'laranja', [-5, -5], .7); V(t, 'M-104 0C-122 -34 -92 -50 -76 -54C-84 -84 -52 -94 -42 -98C-40 -122 -14 -124 2 -146C10 -124 40 -118 40 -96C66 -90 84 -76 74 -54C100 -48 118 -26 104 0Z', 'creme', [-16, -14], .9); riscos(t, [[[-78, -52], [-20, -36], [66, -50]], [[-44, -96], [-6, -82], [36, -94]]], 9, TOM.creme, { pico: .6 }); }); }
  else { V(g, `M${-a - 7} ${-h + 4}V${-h - 14}H${-a * .5}C${-a * .46} ${-h - 34} ${-a * .3} ${-h - 32} ${-a * .24} ${-h - 40}C${-a * .1} ${-h - 56} ${a * .1} ${-h - 56} ${a * .24} ${-h - 40}C${a * .3} ${-h - 32} ${a * .46} ${-h - 34} ${a * .5} ${-h - 14}H${a + 7}V${-h + 4}Z`, 'creme', [-8, -6], .7); forma(g, oval(0, -h - 26, 8), moldura === 'creme' ? cor : moldura); escorre(g, [[-a - 7, -h + 2], [a + 7, -h + 2]], { n: Math.round(w / 24), q: 20, s: Math.round(w + h), sobe: 4 }); }
}
/* ---- cinema: a boca de cena. y = 0 na barra do pano; as duas metades são o mesmo desenho, espelhado */
const VAO_PANO = 'C-404 -400 -262 -640 0 -770';
function bocaDeCena(g) {
  const sala = 'M0 40H-352C-350 -40 -376 -96 -404 -152' + VAO_PANO + 'C262 -640 404 -400 404 -152C376 -96 350 -40 352 40Z'; forma(g, sala, 'noite'); const s = recorte(g, sala), hal = G1(s, { transform: 'translate(0 -330)' }); luzOndas(hal, LUZ_SALA); forma(s, 'M470 -900L170 -520L-190 -150L150 -120L560 -640Z', '#FFF1DC', { opacity: .1 }); forma(s, 'M470 -900L196 -500L-60 -200L90 -130L540 -700Z', '#FFF1DC', { opacity: .1 });
  [-1, 1].forEach(v => {
    const q = G1(g, { transform: `scale(${v} 1)` }), pano = 'M-404 -152' + VAO_PANO + 'V-1500H-540V-152Z', cauda = 'M-404 -152C-376 -96 -350 -40 -352 22C-366 34 -378 34 -390 24C-404 36 -420 36 -432 24C-446 36 -462 36 -474 24C-488 36 -504 34 -516 22C-512 -40 -510 -100 -470 -152Z', o = v < 0 ? [14, -5] : [-14, -5];
    V(q, cauda, 'laranja', o, .9, { ate: 2.4 }); const cc = recorte(q, cauda); [[-392, -414], [-432, -432], [-474, -452]].forEach(([b, t]) => pincel(cc, [[t, -160], [(t + b) / 2 + 4, -70], [b, 40]], 13, TOM.laranja, { pico: .7 }));
// as dobras saem espalhadas do alto e se juntam no cordão; o pano por baixo é o da sala, que já está pintado
    const cp = recorte(q, pano), arco = 'M-404 -152' + VAO_PANO; el(cp, 'path', { d: arco, fill: 'none', stroke: TOM.laranja, 'stroke-width': 46 }); grao(cp, 'M-404 -152' + VAO_PANO + 'V-812C-300 -676 -452 -420 -456 -152Z', TOM.laranja, () => .5, { r: [1, 2.8] });
    [0, 1, 2, 3].forEach(i => pincel(cp, [[-34 - i * 92, -1240], [-46 - i * 96, -900], [-150 - i * 74, -690], [-352 - i * 38, -420], [-424 - i * 17, -150]], 20 - i * 2, TOM.laranja, { pico: .74 })); [0, 1, 2].forEach(i => pincel(cp, [[-80 - i * 92, -1200], [-94 - i * 96, -890], [-190 - i * 74, -690], [-372 - i * 38, -420], [-433 - i * 17, -150]], 11, LUZ.laranja, { pico: .7 }));
    risco(q, 'M-404 -152' + VAO_PANO, 'amarelo', 9); risco(q, 'M-404 -152C-376 -96 -350 -40 -352 22', 'amarelo', 9);
    // o cordão que amarra, com a borla
    V(q, 'M-398 -168C-420 -150 -500 -150 -548 -170L-546 -144C-500 -126 -420 -126 -394 -144Z', 'amarelo', o.map(z => z * .4), .8); risco(q, 'M-404 -146C-398 -130 -400 -118 -404 -108', 'amarelo', 7); V(q, oval(-405, -102, 14, 13), 'amarelo', [-4, -4], .7); V(q, 'M-418 -94H-392L-386 -44C-396 -38 -414 -38 -424 -44Z', 'amarelo', [-5, -3], .8); [-412, -405, -398].forEach(x => risco(q, `M${x} -88V-46`, TOM.amarelo, 2.6));
  });
}
/* ---- noite: a Ponte Newton Navarro, só em tons do céu, com as luzes acesas. y = 0 na linha da mesa; o mastro fica em x = 0 */
function ponte(g) {
  const tom = '#7348AE', claro = '#8E63C9', deck = x => -46 - 54 * Math.exp(-x * x / 52900) /* baixa perto da margem: a frase fica logo acima */, H = -352;
  let cabos = ''; for (let i = 1; i <= 11; i++) { const y = H + 26 + i * 11, x = 26 + i * 21; cabos += `M0 ${y}L${-x} ${f(deck(-x))}M0 ${y}L${x} ${f(deck(x))}`; } risco(g, cabos, claro, 2.2);
  const P = []; for (let x = -1900; x <= 420; x += 40) P.push([x, deck(x)]); let pil = ''; for (let x = -1880; x < -250; x += 108) pil += `M${x - 5} ${f(deck(x))}H${x + 5}V20H${x - 5}Z`; forma(g, pil, tom); forma(g, linha(P) + linha(P.map(([x, y]) => [x, y + 13]).reverse()).replace('M', 'L') + 'Z', tom); risco(g, linha(P), claro, 3.4);
  V(g, `M-7 ${H}H7L10 -96L26 30H10L0 -70L-10 30H-26L-10 -96Z`, claro, [-4, 0], .5); forma(g, redondo(-15, -112, 30, 9, 4), claro); return deck;
}
/* ---- confete da tampa: sobe de trás do bolo, abre em leque e desce rodopiando até sumir. Uma função do tempo só: nunca para no meio (30/12).
   Quem abre para os lados passa na frente; o resto fica atrás, para não cobrir o bolo do tema. */
function confete(atras, frente, n, s) {
  const r = sorte(s), CORES = ['creme', 'ciano', 'magenta', 'amarelo', 'creme', 'ciano'];
  const L = Array.from({ length: n }, (_, i) => { const lado = (i + .5) / n * 2 - 1, longe = Math.abs(lado) > .62, g = G1(longe && i % 2 ? frente : atras), cor = CORES[i % 6], m = i % 5; if (m === 0) risco(g, 'M-20 0q7 -12 14 0t14 0t14 0', cor, 6); else if (m === 1) forma(g, coracao(0, 0, 13), cor); else if (m === 2) forma(g, oval(0, 0, 9), cor); else forma(g, redondo(-11, -5.5, 22, 11, 2.5), cor); return { g, x: lado * 150, vx: lado * 1250 + (r() - .5) * 260, vy: -(1000 + (1 - Math.abs(lado)) * 620 + r() * 420), cai: 190 + r() * 120, gira: (r() - .5) * 420, q: r() * 360, w: 5 + r() * 6, f: r() * 6.28, b: 12 + r() * 16, fim: 1.9 + r() * .7, atraso: r() * .1, plano: m === 1 }; });
  return u => L.forEach(o => { const t = u - o.atraso, on = t > 0 && t < o.fim; mostra(o.g, on); if (!on) return; const k = 3.6, e = (1 - Math.exp(-k * t)) / k, solto = Math.min(1, t * 1.4), x = o.x + o.vx * e + o.b * solto * Math.sin(t * 2.6 + o.f), y = -262 + o.vy * e + o.cai * (t - e) * 1.55, t1 = Math.min(1, t * 9) * (1 - rampa(t, o.fim - .45, o.fim)); tr(o.g, `translate(${f(x)} ${f(y)}) rotate(${f(o.q + o.gira * t)}) scale(${esc(t1)} ${esc(t1 * (o.plano ? 1 : .22 + .78 * Math.abs(Math.cos(t * o.w + o.f))))})`); });
}
