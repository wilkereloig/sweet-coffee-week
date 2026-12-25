// Comum às cenas `bilhete` e `bandeja`: duas pessoas novas (Jonas, da cozinha, e Anselmo, o garçom), braço articulado e mãos.
// Usa as peças do elenco v2, do filme da Home e da hero (cena.html já carrega). 1 unidade da cena = 1 unidade da pessoa.
const DUPLA = (() => {
  let folha; // o SVG da cena, onde as poses são montadas antes de ir para o braço
  const RG = 57.2958, oficina = () => G1(folha), mix = (a, b, k) => a + (b - a) * k;
  // a janela: (cx, cy) = onde fica o olho da pessoa, em px; s = px por unidade; v = -1 espelha a cena
  function quadro(svg, postura, v = 1) {
    folha = svg;
    const F = { x: 0, y: 0, W: 1000, H: 1000 }, B = {}, cam = G1(svg);
    function tamanho(w, h) { const P = postura(w, h), q = 1000 / Math.sqrt(w * h), { s, cx, cy } = P; F.W = w * q; F.H = h * q; const e = -cx / s, d = (w - cx) / s; Object.assign(B, { P, s, e: v > 0 ? e : -d, d: v > 0 ? d : -e, t: -cy / s, b: (h - cy) / s, px: 1 / s }); tr(cam, `translate(${f(cx * q)} ${f(cy * q)}) scale(${(v * s * q).toFixed(4)} ${(s * q).toFixed(4)})`); }
    tamanho(svg.clientWidth || 620, svg.clientHeight || 620); fino(B.px); return { V: F, B, cam, tamanho };
  }
  /* ---------- braço que dobra: ombro preso, cotovelo calculado, a mão leva o objeto ---------- */
  function dobra(S, W, L1, L2, lado) { const dx = W[0] - S[0], dy = W[1] - S[1], D = Math.hypot(dx, dy) || 1, d = Math.max(Math.abs(L1 - L2) + 8, Math.min(D, (L1 + L2) * .996)), a = Math.atan2(dy, dx), c = Math.acos(lim((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)) * lado; return [S[0] + L1 * Math.cos(a + c), S[1] + L1 * Math.sin(a + c)]; }
  // sombra só nas laterais do tubo: as pontas somem no ombro e no cotovelo, sem cara de peça colada
  const lateralDe = (g, d, longo, cor, tom, o) => corpo(recorte(g, d), longo, cor, tom, o, { k: .85 });
  // cada pose da mão: pulso [x, y] e eixo = para onde o antebraço sai do pulso, em graus, no desenho da mão
  const NORMAL = { pulso: [-104, 78], eixo: 122 };
  function poseSegura(e, o) { const t = oficina(); segura(t, e, 0, 0, () => {}, { ate: 999, ...o }); const [atras, , frente] = [...t.children]; frente.firstElementChild.remove(); [atras, frente].forEach(n => n.remove()); t.remove(); return { atras, frente, ...NORMAL }; }
  const palma = (g, a, b, pts, P, luz) => { const d = suave(pts, false), c = recorte(g, d + `A30 30 0 0 1 ${pts[0].join(' ')}Z`), longa = d + `H-420V${a}Z`; corpo(c, longa, P.b, P.s, [10, -11], { k: .85, luz, caixa: [-260, -80, 20, 80] }); };
  // mão aberta, palma para cima, que indica o caminho
  function poseAberta(e, { unha } = {}) {
    const P = PELES[e.tez], t = oficina(), atras = G1(t), g = G1(t), dedo = fazDedo(P, unha ? COR[unha] : media2(P.l, '#FFF0E0', .35), 8), D = (p, w) => dedo(G1(g), p, w, { unha: 0, junta: .46, ponta: 0 });
    palma(g, -30, 30, [[-150, -30], [-130, -34], [-108, -44], [-72, -62], [-28, -64], [0, -44], [8, 0], [-4, 42], [-40, 60], [-86, 54], [-130, 36], [-150, 30]], P, .6);
    D([[-22, 38], [18, 46], [54, 53], [88, 58]], [31, 29, 25, 19]); D([[-14, 14], [36, 18], [86, 25], [128, 36]], [35, 33, 29, 22]); D([[-14, -14], [44, -18], [100, -14], [144, -3]], [36, 34, 30, 23]); D([[-22, -42], [32, -52], [82, -53], [124, -44]], [35, 33, 29, 22]);
    [[-20, -40, 16], [-14, -13, 17], [-15, 14, 16], [-24, 37, 14]].forEach(([x, y, r]) => forma(g, oval(x, y, 19, r), P.b));
    D([[-112, -28], [-86, -66], [-54, -92], [-14, -108]], [50, 43, 34, 25]); forma(g, oval(-104, -22, 34, 24), P.b);
    grao(g, oval(-74, -8, 46, 34), P.l, (x, y) => .7 * rampa(Math.hypot((x + 74) / 46, (y + 8) / 34), 1, .1)); riscos(g, [[[-60, -52], [-46, -14], [-66, 34]], [[-6, -26], [-34, -14], [-52, -22]], [[2, 22], [-24, 26], [-48, 18]]], 4.4, P.s, { pico: .5, at: { opacity: .8 } }); riscos(g, [[[4, -58], [8, -46], [4, -34]], [[12, -28], [16, -15], [12, -3]], [[10, 2], [14, 14], [9, 26]]], 3.4, P.f, { at: { opacity: .5 } });
    [atras, g].forEach(n => n.remove()); t.remove(); return { atras, frente: g, pulso: [-150, 0], eixo: 180 };
  }
  // mão pousada no tampo, vista de cima: dedos soltos, polegar do lado do corpo
  function posePousada(e, { unha } = {}) {
    const P = PELES[e.tez], t = oficina(), atras = G1(t), g = G1(t), dedo = fazDedo(P, unha ? COR[unha] : media2(P.l, '#FFF0E0', .35), 8), D = (p, w, o) => dedo(G1(g), p, w, { junta: .5, ...o });
    D([[-112, -22], [-74, -50], [-34, -66], [8, -68]], [44, 40, 34, 26], { junta: .6 });
    palma(g, -30, 30, [[-150, -30], [-130, -32], [-104, -38], [-60, -46], [-22, -44], [-6, -30], [0, 0], [-10, 34], [-40, 48], [-84, 46], [-130, 34], [-150, 30]], P, .5);
    D([[-28, 34], [12, 42], [46, 50], [76, 60]], [30, 30, 26, 20]); D([[-20, 14], [30, 18], [76, 27], [112, 40]], [34, 34, 30, 23]); D([[-18, -10], [38, -12], [88, -6], [126, 8]], [35, 35, 31, 24]); D([[-24, -33], [26, -40], [72, -38], [108, -27]], [34, 34, 30, 23]);
    [[-24, -32, 16], [-18, -9, 17], [-20, 14, 16], [-28, 33, 14]].forEach(([x, y, r]) => forma(g, oval(x, y, 21, r), P.b)); [[-14, -22], [-10, 2], [-14, 25]].forEach(([a, b]) => pincel(g, [[a - 8, b - 1], [a + 4, b], [a + 18, b + 2]], 3.8, P.f, { pico: .8, ini: .05, fim: .4, at: { opacity: .8 } })); [[-46, -26], [-42, -4], [-44, 18]].forEach(([a, b]) => pincel(g, [[a + 6, b - 8], [a, b], [a + 5, b + 8]], 3.6, P.s, { at: { opacity: .8 } }));
    [atras, g].forEach(n => n.remove()); t.remove(); return { atras, frente: g, pulso: [-150, 0], eixo: 180 };
  }
  // manga curta: a manga cobre `curta` do braço e o resto é pele, do cotovelo ao pulso
  function bracoNu(e, { S, L1, L2, lado = 1, v = 1, w = 1, rs = 66, curta = .6, poses, aceso = [90, 0], onde }) {
    const { cor } = e.manga, P = PELES[e.tez], T = TOM[cor], R = {}, o1 = gira([15, -12], aceso[0] / RG), o2 = gira([12, -10], aceso[1] / RG), rc = 46 * w, re = 50 * w, u = L1 * curta; for (const n of ['sup', 'atras', 'obj', 'ant', 'mao']) R[n] = G1(onde[n] || onde.tudo);
    { const d = `M${u - 40} ${-re - 2}C${u + 10} ${-re - 4} ${L1 - 40} ${-rc - 2} ${L1} ${-rc}A${rc} ${rc} 0 0 1 ${L1} ${rc}C${L1 - 40} ${rc + 2} ${u + 10} ${re + 5} ${u - 40} ${re + 3}Z`, longa = `M-60 ${-re - 2}H${u}C${u + 20} ${-re - 4} ${L1 - 40} ${-rc - 2} ${L1} ${-rc}H${L1 + 220}V${rc}H${L1}C${L1 - 40} ${rc + 2} ${u + 20} ${re + 5} ${u} ${re + 3}H-60Z`;
      lateralDe(R.sup, d, longa, P.b, P.s, o1.map(q => q * .8)); const h = rs + 1, h1 = rs - 1, dm = `M0 ${-rs}C${u * .4} ${-rs - 5} ${u * .7} ${-h - 3} ${u + 6} ${-h}C${u + 17} ${-h * .4} ${u + 17} ${h1 * .4} ${u + 2} ${h1}C${u * .7} ${h1 + 4} ${u * .4} ${rs + 4} 0 ${rs}A${rs} ${rs} 0 0 1 0 ${-rs}Z`;
      projeta(R.sup, d, dm, [13, 2], P.f, { borra: 12, k: .85 }); lateralDe(R.sup, dm, `M-260 ${-rs}H0C${u * .4} ${-rs - 5} ${u * .7} ${-h - 3} ${u + 6} ${-h}H${u + 240}V${h1}H${u + 2}C${u * .7} ${h1 + 4} ${u * .4} ${rs + 4} 0 ${rs}H-260Z`, cor, T, o1); const c = recorte(R.sup, dm); pincel(c, [[u - 13, -h - 4], [u - 3, -h * .4], [u - 3, h1 * .4], [u - 16, h1 + 4]], 4.5, T, { ini: .8, fim: .8 }); riscos(c, [[[u - 24, h1], [u - 40, h1 * .36], [u - 34, -2]], [[u * .42, -h], [u * .54, -h * .36], [u * .46, 4]]], 8, T, { pico: .35 }); }
    { // antebraço: cotovelo redondo, músculo no primeiro terço e o afinar até o pulso
      const d = `M0 ${-rc}C${L2 * .16} ${-rc - 9 * w} ${L2 * .34} ${-rc - 7 * w} ${L2 * .56} ${-40 * w}C${L2 * .74} ${-34 * w} ${L2 - 34} -31 ${L2} -30A30 30 0 0 1 ${L2} 30C${L2 - 34} 32 ${L2 * .74} ${36 * w} ${L2 * .56} ${42 * w}C${L2 * .34} ${rc + 5 * w} ${L2 * .16} ${rc + 5 * w} 0 ${rc}A${rc} ${rc} 0 0 1 0 ${-rc}Z`, longa = `M-260 ${-rc}H0C${L2 * .16} ${-rc - 9 * w} ${L2 * .34} ${-rc - 7 * w} ${L2 * .56} ${-40 * w}C${L2 * .74} ${-34 * w} ${L2 - 34} -31 ${L2} -30H${L2 + 200}V30H${L2}C${L2 - 34} 32 ${L2 * .74} ${36 * w} ${L2 * .56} ${42 * w}C${L2 * .34} ${rc + 5 * w} ${L2 * .16} ${rc + 5 * w} 0 ${rc}H-260Z`; lateralDe(R.ant, d, longa, P.b, P.s, o2); R.dobra = G1(R.ant); riscos(recorte(R.dobra, d), [[[-rc * .5, -rc * .62], [-rc * .06, -rc * .34], [rc * .1, rc * .06]], [[rc * .1, -rc * .9], [rc * .42, -rc * .5], [rc * .48, -rc * .16]]], 5, P.f, { pico: .4, at: { opacity: .55 } }); }
    const M = poses.map(p => { const a = G1(R.atras), m = G1(R.mao), i = v < 0 ? 'scale(-1 1)' : 'scale(1 1)', x = G1(a, { transform: i }), y = G1(m, { transform: i }); if (p.atras) x.append(p.atras); y.append(p.frente); return { a, m, p }; });
    return { ...R, poe(x, y, g, n = 0, O = S, Cot) { const { p } = M[n], W = punho(p, v, x, y, g), C = Cot || dobra(O, W, L1, L2, lado), e1 = Math.hypot(C[0] - O[0], C[1] - O[1]) / L1, e2 = Math.hypot(W[0] - C[0], W[1] - C[1]) / L2, a1 = Math.atan2(C[1] - O[1], C[0] - O[0]) * RG, a2 = Math.atan2(W[1] - C[1], W[0] - C[0]) * RG, T = `translate(${f(x)} ${f(y)}) rotate(${f(g)})`;
      tr(R.sup, `translate(${f(O[0])} ${f(O[1])}) rotate(${f(a1)}) scale(${e1.toFixed(3)} 1)`); tr(R.ant, `translate(${f(C[0])} ${f(C[1])}) rotate(${f(a2)}) scale(${e2.toFixed(3)} 1)`); M.forEach((q, i) => { mostra(q.a, i === n); mostra(q.m, i === n); tr(q.a, T); tr(q.m, T); }); tr(R.obj, T); return { W, C, a1, a2, e1, e2 }; } };
  }
  // S = ombro · lado = para onde o cotovelo dobra · v = -1 usa a mão espelhada · ate = pele à mostra antes do punho da manga
  function braco(e, { S, L1 = 262, L2 = 300, lado = 1, v = 1, w = 1, rs = 62, rc = 58, ate = 84, poses, aceso = [90, 0], onde }) {
    const { cor, barra } = e.manga, P = PELES[e.tez], T = TOM[cor], luz = [15, -12], R = {}; for (const n of ['sup', 'atras', 'obj', 'ant', 'mao']) R[n] = G1(onde[n] || onde.tudo);
    const o1 = gira(luz, aceso[0] / RG), o2 = gira(luz, aceso[1] / RG), u = L2 - ate, h0 = 52 * w;
    { const rc_ = rc - 4; const d = `M0 ${-rs}C${L1 * .3} ${-rs - 3} ${L1 * .7} ${-rc_ - 3} ${L1} ${-rc_}A${rc_} ${rc_} 0 0 1 ${L1} ${rc_}C${L1 * .7} ${rc_ + 3} ${L1 * .3} ${rs + 3} 0 ${rs}A${rs} ${rs} 0 0 1 0 ${-rs}Z`, g = lateralDe(R.sup, d, `M-260 ${-rs}H0C${L1 * .3} ${-rs - 3} ${L1 * .7} ${-rc_ - 3} ${L1} ${-rc_}H${L1 + 260}V${rc_}H${L1}C${L1 * .7} ${rc_ + 3} ${L1 * .3} ${rs + 3} 0 ${rs}H-260Z`, cor, T, o1); riscos(recorte(R.sup, d), [[[L1 * .86, rc * .9], [L1 * .95, rc * .3], [L1 * .9, -rc * .2]], [[L1 * .7, rc], [L1 * .79, rc * .46], [L1 * .77, rc * .1]]], 9, T, { pico: .35 }); }
    { const a = G1(R.ant); forma(R.ant, oval(0, 0, rc), cor); const am = G1(R.ant), ac = G1(R.ant), pele = suave([[u - 30, -42 * w], [u, -39 * w], [L2 - 40, -31], [L2, -30], [L2 + 21, -21], [L2 + 30, 0], [L2 + 21, 21], [L2, 30], [L2 - 40, 32], [u, 40 * w], [u - 30, 42 * w]]), dM = `M${u} ${-h0}C${u - 60} ${-h0 - 6} 60 ${-rc - 2} 0 ${-rc}A${rc} ${rc} 0 0 0 0 ${rc}C60 ${rc + 2} ${u - 60} ${h0 + 6} ${u} ${h0}Z`, longa = `M${u} ${-h0}C${u - 60} ${-h0 - 6} 60 ${-rc - 2} 0 ${-rc}H-260V${rc}H0C60 ${rc + 2} ${u - 60} ${h0 + 6} ${u} ${h0}Z`;
      corpo(a, pele, P.b, P.s, o2.map(q => q * .85), { k: .8, luz: .45 }); projeta(a, pele, `M${u + 14} ${-h0}H${u - 90}V${h0}H${u + 14}Z`, [10, 0], P.f, { borra: 12, k: .8 }); lateralDe(am, dM, longa, cor, T, o2); riscos(recorte(am, dM), [[[-rc * .1, -rc * .72], [rc * .34, -rc * .16], [rc * .3, rc * .4]], [[u - 60, h0], [u - 46, h0 * .3], [u - 58, -h0 * .1]]], 8, T, { pico: .35 });
      R.partes = [a, am, ac]; const c = barra || cor, h = h0 + 5; corpo(ac, `M${u + 14} ${-h}C${u + 4} ${-h - 4} ${u - 12} ${-h - 3} ${u - 20} ${-h + 1}C${u - 28} ${-h * .4} ${u - 28} ${h * .4} ${u - 20} ${h - 1}C${u - 12} ${h + 3} ${u + 4} ${h + 4} ${u + 14} ${h}C${u + 23} ${h * .4} ${u + 23} ${-h * .4} ${u + 14} ${-h}Z`, c, TOM[c], o2.map(q => q * .6), { k: .6 }); }
    const M = poses.map(p => { const a = G1(R.atras), m = G1(R.mao), k = p.k || 1, i = v < 0 ? 'scale(-1 1)' : 'scale(1 1)'; const x = G1(a, { transform: i }), y = G1(m, { transform: i }); if (p.atras) x.append(p.atras); y.append(p.frente); return { a, m, p, k }; });
    // leva a mão até (x, y) com giro g; devolve cotovelo e quanto o pulso está dobrado
    return { ...R, poe(x, y, g, n = 0, O = S, Cot) {
      const { p } = M[n], c = Math.cos(g / RG), s = Math.sin(g / RG), a = v * p.pulso[0], b = p.pulso[1], W = [x + a * c - b * s, y + a * s + b * c], C = Cot || dobra(O, W, L1, L2, lado), e1 = Math.hypot(C[0] - O[0], C[1] - O[1]) / L1, e2 = Math.hypot(W[0] - C[0], W[1] - C[1]) / L2, a1 = Math.atan2(C[1] - O[1], C[0] - O[0]) * RG, a2 = Math.atan2(W[1] - C[1], W[0] - C[0]) * RG, T = `translate(${f(x)} ${f(y)}) rotate(${f(g)})`;
      tr(R.sup, `translate(${f(O[0])} ${f(O[1])}) rotate(${f(a1)}) scale(${e1.toFixed(3)} 1)`); tr(R.ant, `translate(${f(C[0])} ${f(C[1])}) rotate(${f(a2)})`); { const D = e2 * L2, fim = `translate(${f(D - L2)} 0)`; tr(R.partes[0], fim); tr(R.partes[1], `scale(${Math.max(.12, (D - ate) / u).toFixed(3)} 1)`); tr(R.partes[2], fim); } M.forEach((q, i) => { mostra(q.a, i === n); mostra(q.m, i === n); tr(q.a, T); tr(q.m, T); }); tr(R.obj, T);
      const ex = (v > 0 ? p.eixo : 180 - p.eixo) + g; return { W, C, a1, a2, e1, e2, punho: ((a2 + 180 - ex) % 360 + 540) % 360 - 180 };
    }, some(on) { for (const n of ['sup', 'atras', 'obj', 'ant', 'mao']) mostra(R[n], on); } };
  }
  // tronco sem braços: os ombros são redondos e recebem as mangas
  const BUSTO = { h: 'M-176 300C-232 322 -296 332 -338 376C-368 412 -366 470 -338 504C-300 540 -276 572 -268 630L-262 1400H196L190 640C192 580 206 544 232 512C262 478 272 440 258 402C240 352 180 326 100 300C60 352 -116 356 -176 300Z' };
  function vestir(p, fn) { p.G.roupa.replaceChildren(); naEscala(1, () => fn(p.G.roupa, PELES[p.e.tez])); }
  /* ---------- bocas ---------- */
  const fechado = (g, P, [a, b]) => { forma(g, 'M-54 -13C-34 -9 -16 -13 -5 -12C0 -11 4 -9 8 -9C14 -12 32 -9 49 -14C28 6 -30 7 -54 -13Z', a); forma(g, 'M-43 -5C-20 8 24 8 38 -6C30 14 17 20 1 20C-18 20 -34 12 -43 -5Z', b); pincel(g, [[-64, -26], [-46, -7], [-10, 3], [16, 4], [42, -7], [57, -24]], 5.4, ESCURO, { ini: .4, fim: .4 }); brilho(g, b, [[-9, 12], [3, 14], [16, 10]], 5); pincel(g, [[-71, -36], [-75, -25], [-68, -14]], 4.6, P.f); };
  const quieta = (g, P, [a, b]) => { forma(g, 'M-46 -4C-30 -11 -14 -14 -5 -13C0 -12 4 -10 8 -10C14 -13 30 -10 42 -4C26 3 -26 4 -46 -4Z', a); forma(g, 'M-38 -1C-18 6 22 6 35 -2C28 14 14 19 0 19C-16 19 -30 12 -38 -1Z', b); pincel(g, [[-52, -8], [-36, -1], [-8, 1], [14, 1], [34, -2], [48, -9]], 5, ESCURO, { ini: .5, fim: .5 }); brilho(g, b, [[-8, 10], [3, 12], [15, 9]], 5); };
  // sem graça: um canto sobe, o outro fica
  const torto = (g, P, [a, b]) => { forma(g, 'M-44 0C-30 -7 -14 -11 -5 -10C0 -10 4 -8 8 -9C16 -13 32 -13 46 -22C30 1 -24 6 -44 0Z', a); forma(g, 'M-34 3C-14 8 24 5 38 -8C32 9 16 17 1 18C-14 18 -28 13 -34 3Z', b); pincel(g, [[-50, 2], [-34, 2], [-8, 3], [16, 1], [36, -8], [48, -20]], 5.2, ESCURO, { ini: .5, fim: .4 }); };
  // lábio cheio, calmo; e o riso curto, com os dentes de cima
  const cheia = (g, P, [a, b]) => { forma(g, 'M-47 -6C-33 -13 -17 -21 -6 -21C-1 -21 3 -18 7 -18C12 -18 17 -21 24 -20C34 -16 41 -11 46 -8C28 2 -26 4 -47 -6Z', a); forma(g, 'M-41 -2C-22 5 24 4 39 -4C35 17 19 27 1 27C-18 27 -34 16 -41 -2Z', b); pincel(g, [[-57, -15], [-41, -3], [-10, 1], [12, 2], [32, -3], [52, -17]], 5.6, ESCURO, { ini: .4, fim: .4 }); brilho(g, b, [[-10, 13], [5, 15], [20, 11]], 6.5); };
  const risoCurto = (g, P, [a, b]) => { forma(g, 'M-62 -24C-44 -22 -21 -31 -6 -30C1 -30 5 -27 10 -28C24 -31 42 -26 57 -30C55 8 33 35 -2 35C-37 35 -60 8 -62 -24Z', b); forma(g, 'M-62 -24C-44 -22 -21 -31 -6 -30C1 -30 5 -27 10 -28C24 -31 42 -26 57 -30L48 -11H-52Z', a); const d = 'M-53 -18C-32 -10 26 -11 49 -22C46 6 28 22 -2 22C-31 22 -50 6 -53 -18Z'; forma(g, d, ESCURO); forma(recorte(g, d), 'M-60 -28H56V1C32 13 -36 13 -60 0Z', DENTE); brilho(g, b, [[-12, 28], [3, 30], [18, 27]], 5); pincel(g, [[-70, -36], [-73, -23], [-65, -10]], 4.8, P.f); pincel(g, [[64, -40], [68, -29], [62, -18]], 4, P.f); };
  Object.assign(BOCA, { jonas: [cheia, risoCurto], anselmo: [quieta, torto] });
  // onde fica o punho (e o contrário) para uma pega em (x, y) com giro g
  const punho = (p, v, x, y, g) => { const c = Math.cos(g / RG), s = Math.sin(g / RG), a = v * p.pulso[0], b = p.pulso[1]; return [x + a * c - b * s, y + a * s + b * c]; };
  // olhos abertos que piscam sozinhos em intervalos desiguais, mesmo sorrindo
  const pestana = (T, ...L) => { const u = T % 11.3; return Math.max(0, ...L.map(a => 1 - Math.abs(u - a) / .1)); };
  function vive(p, T, o, L = [2.1, 6.4, 9.2]) { const b = pestana(T, ...L); p.por({ ...o, olho: b > .72 ? 'fechado' : 'aberto', abre: b > .72 ? 1 : (o.abre ?? 1) * (1 - .8 * b) }); }
  // caminho por pontos-chave [t, valores…], cada trecho com partida e chegada suaves
  const trilha = (t, L) => { if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const [a, A] = L[i - 1], [b, Z, jeito] = L[i], k = (jeito || suaviza)(lim((t - a) / (b - a))); return A.map((v, j) => mix(v, Z[j], k)); } return L.at(-1)[1]; };
  return { quadro, braco, bracoNu, poseSegura, poseAberta, posePousada, punho, vive, trilha, dobra, BUSTO, vestir, mix, RG };
})();
/* ---------- cabelos ---------- */
(() => {
  // crespo bem curto no alto, com a testa riscada na máquina, e a lateral em degradê até a orelha
  const crespoBaixo = ([b, s, l]) => ({ g, tras, p, r, P, F }) => {
    corpo(tras, 'M-100 -200C-164 -188 -196 -122 -188 -54C-182 8 -150 48 -120 72L-60 40V-180Z', P.s, P.f, [10, -6], { k: .6 }); const la = 'M-50 -190C-70 -110 -78 -66 -92 -36L-101 -26L-105 34C-112 40 -118 36 -120 22C-122 -6 -134 -20 -148 -16C-162 -12 -164 10 -159 44C-184 14 -196 -40 -190 -96C-184 -170 -130 -206 -50 -190Z', cl = recorte(g, la); grao(cl, 'M-220 -230H-30V80H-220Z', b, (x, y) => 1.35 * rampa(y - (x + 120) * .12, 34, -104), { r: [1.3, 3] }); g.append(p.orelha);
    const c = p.cabelo = G1(g), d0 = 'M116 -106C111 -120 92 -127 66 -129C28 -132 -26 -131 -60 -122C-72 -108 -76 -90 -84 -72C-112 -66 -150 -74 -184 -98C-198 -156 -170 -226 -104 -254C-40 -280 48 -280 98 -250C134 -226 140 -160 116 -106Z', d = gomos(d0, 21, { raio: .56, varia: .3, semente: 14, fecha: true });
    projeta(g, F, d, [0, 9], P.f, { borra: 9, k: .5 }); g.append(c); corpo(c, d, b, s, [18, -15], { k: .85 }); p.luz.push(luzAlta(c, d)); const q = recorte(c, d), z = sorte(23), pt = new Path2D(d);
    for (let y = -272, n = 0; y < -76; y += 14, n++) for (let x = -194 + (n % 2) * 9; x < 134; x += 18) { const X = x + (z() - .5) * 11, Y = y + (z() - .5) * 9, k = .7 + z() * .5, gi = z() * 200 - 100, claro = rampa(X * .6 - (Y + 180) * .9, -90, 130), G = { transform: `translate(${f(X)} ${f(Y)}) rotate(${f(gi)}) scale(${k.toFixed(2)})` }; if (!ctx.isPointInPath(pt, X, Y)) continue; pincel(q, [[-8, 5], [-7, -5], [2, -8], [8, -2], [4, 4]], 4.6, z() < .25 + .6 * claro ? l : s, { ini: .3, fim: .3, at: { ...G, opacity: f(.45 + .45 * claro) } }); }
    p.brinco = G1(g); risco(p.brinco, oval(-119, 62, 9, 10), TOM.amarelo, 7.5); risco(p.brinco, oval(-118, 61, 9, 10), 'amarelo', 5.5);
  };
  // liso, penteado para trás, com entrada na testa e têmpora grisalha
  const paraTras = ([b, s, l]) => ({ g, tras, p }) => {
    corpo(tras, 'M-60 -224C-160 -220 -206 -140 -196 -56C-190 6 -166 44 -130 60L-60 20L40 -160Z', b, s, [12, -8], { k: .7 }); g.append(p.orelha); const c = p.cabelo = G1(g);
    const d = 'M114 -108C108 -132 88 -152 62 -166C44 -172 30 -160 8 -156C-20 -152 -44 -160 -64 -146C-84 -124 -86 -88 -92 -52C-96 -18 -98 14 -102 44C-114 42 -120 20 -124 0C-128 -14 -140 -20 -150 -14C-164 -6 -164 12 -160 34C-184 2 -198 -44 -194 -96C-190 -176 -134 -238 -62 -254C8 -268 84 -254 116 -206C134 -176 128 -138 114 -108Z'; corpo(c, d, b, s, [17, -14], { k: .85 }); p.luz.push(luzAlta(c, d)); const q = recorte(c, d);
    riscos(q, [[[106, -140], [60, -206], [-30, -230], [-120, -196]], [[70, -168], [10, -206], [-80, -200], [-160, -130]], [[24, -160], [-40, -186], [-120, -150], [-176, -60]], [[-30, -156], [-90, -150], [-144, -96], [-176, -20]], [[114, -170], [70, -230], [-10, -250]]], 7.5, l, { pico: .5, at: { opacity: .8 } }); pincel(q, [[90, -176], [10, -232], [-90, -222]], 20, l, { pico: .5, at: { opacity: .3 } });
    grao(q, 'M-200 -110H-80V50H-200Z', '#EFE3D2', (x, y) => .7 * rampa(Math.hypot((x + 128) * .8, (y + 30) * .6), 56, 10), { r: [.9, 2] }); riscos(q, [[[-96, -60], [-124, -50], [-160, -20]], [[-98, -30], [-116, -26], [-128, -24]], [[-94, -88], [-134, -80], [-178, -40]]], 6, '#DCCBB8', { pico: .4, at: { opacity: .85 } });
  };
  // ponte reta, com a face de perto na sombra, e base larga e redonda
  NARIZ.firme = (g, P) => { grao(g, 'M-6 -96C-8 -70 -14 -52 -24 -38C-46 -34 -48 -10 -36 0H-6C-12 -16 -10 -34 -4 -52C0 -68 0 -82 -6 -96Z', P.s, (x, y) => .95 * rampa(-x + (y + 40) * .1, 0, 20) * rampa(y, -96, -50), { r: [.7, 1.6] }); pincel(g, [[-8, -92], [-11, -66], [-19, -42]], 4.4, P.s, { ini: .1, fim: .3 }); pincel(g, [[5, -86], [9, -62], [12, -44]], 6, P.l, { ini: .1, fim: .2, at: { opacity: .55 } }); grao(g, oval(8, -17, 28, 23), P.s, (x, y) => .85 * rampa(y + (8 - x) * .4, -12, 10), { r: [.7, 1.7] }); pincel(g, [[4, -27], [14, -30], [22, -21]], 7.5, P.l, { ini: .3, fim: .3, at: { opacity: .85 } }); pincel(g, [[-25, -31], [-42, -19], [-36, -1]], 6, P.f, { pico: .5, ini: .1, fim: .3 }); pincel(g, [[36, -28], [46, -16], [39, 0]], 5, P.f, { pico: .5, ini: .1, fim: .3 }); pincel(g, [[-9, 5], [7, 12], [22, 5]], 5.6, P.f); nari(g, [[[-25, 1], [-15, -6], [-5, 2]], [[19, 2], [28, -4], [35, 1]]], 7.2); };
  // bigode fino, aparado
  const fino2 = cor => (g, r, P, p) => { grao(recorte(r, 'M-120 60H140V230H-120Z'), 'M-90 100C-60 200 20 214 60 206C110 190 126 120 124 90C90 96 60 92 20 100C-20 108 -50 110 -90 100Z', cor, () => .1, { r: [.7, 1.3] }); r.append(p.boca, p.riso); const [x, y] = p.W(59, 103), z = G1(r, { 'data-livre': 1, transform: `translate(${f(x)} ${f(y)})` }); pincel(z, [[-1, -7], [-20, -8], [-42, 2], [-56, 13]], 13, cor, { pico: .35, ini: .5, fim: .08 }); pincel(z, [[5, -7], [22, -8], [38, 0], [47, 9]], 12, cor, { pico: .35, ini: .5, fim: .08 }); };
  Object.assign(ELENCO, {
    // Jonas: vinte e sete, rosto comprido de maçã marcada, nariz de base larga, sobrancelha reta, brinco pequeno
    jonas: { roupa: 'camisaSusp', porte: 1, tez: 'espresso', homem: 1, macio: 1, pesc: -8, corado: 1, orelha: 1, cabelo: crespoBaixo(FIO.preto), manga: { cor: 'creme', barra: 'creme' },
      osso: [[92, -158], [111, -106], [117, -56], [112, -16], [125, 24], [126, 66], [113, 120], [104, 168], [80, 203], [34, 214], [-24, 204], [-76, 172], [-106, 108], [-114, 20], [-124, -60], [-104, -160], [-30, -214], [50, -206]],
      molde: { y: [-238, -56, 1, 78, 126, 208], x: [1, 1, 1.02, 1.05, 1.03, .98] }, olho: { w: 59, h: 28, incl: 3, dobra: 8, traco: 8, arco: [.82, 1, .9], ri: 'arco', cor: '#3A1307', fundo: .72 }, a2: [-2, 0], nariz: ['firme', 1], boca: ['jonas', .9, .84, -4], sobr: { a: [[31, -34], [8, -43], [-20, -46], [-47, -37]], b: [[-20, -35], [2, -44], [17, -45], [31, -37]], w: 17 } },
    // Anselmo: cinquenta e tantos, rosto comprido, nariz de cavalheiro, bigode fino
    anselmo: { roupa: 'camisaSusp', porte: 1, tez: 'leite', homem: 1, macio: 1, orelha: 1.1, pesc: 4, corado: 1.2, batom: ['#A85A46', '#CF8068'], barba: fino2('#2B0E07'), cabelo: paraTras(FIO.preto), osso: OSSO.largo, manga: { cor: 'magenta', barra: 'creme' },
      molde: { y: [-238, -58, -2, 84, 130, 216], x: [1, 1, 1.02, 1.05, 1.05, 1.02] }, olho: { w: 54, h: 27, incl: 0, dobra: 7, pesado: 1, traco: 7.5, bolsa: 1, arco: [.9, 1, .8], ri: 'arco', cor: '#4A2410', fundo: .72 }, a2: [-3, 0], nariz: ['comprido', 1], boca: ['anselmo', .84, .84, 0], sobr: { a: [[32, -34], [6, -48], [-22, -48], [-46, -33]], b: [[-20, -35], [2, -48], [18, -46], [30, -33]], w: 15 },
      marcas: (g, P, { A, B, N, Q }) => { riscos(g, [[[N[0] - 42, N[1] - 4], [Q[0] - 70, Q[1] - 20], [Q[0] - 74, Q[1] + 12]], [[A[0] - 36, A[1] + 6], [A[0] - 50, A[1] + 1], [A[0] - 62, A[1] + 1]], [[A[0] - 35, A[1] + 14], [A[0] - 50, A[1] + 17], [A[0] - 60, A[1] + 23]]], 4.6, P.f, { at: { opacity: .7 } }); } },
  });
})();
