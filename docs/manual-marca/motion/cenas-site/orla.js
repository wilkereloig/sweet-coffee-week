// Rodapé do site (Wilker, 25/12: "trazer alguns elementos da cidade ilustrativos, tipo aquele do Forte dos Reis Magos").
// O chocolate do rodapé é o bolo e Natal está servida em cima dele: a calda é o mar, e cada marco da cidade é um doce.
// Na ordem de quem olha do mar: Morro do Careca (creme), Arena das Dunas (forminha com bicho-de-pé), Farol de Mãe Luíza (bolo de andares e suspiro),
// Forte dos Reis Magos (torta em estrela, passarela de waffle) e a Ponte Newton Navarro (canudinhos e fios de açúcar), que sai pela direita.
// y = 0 é a linha da água; x = 0, o meio da tela. W = quantas unidades cabem na largura: no celular a Arena sai e o resto se aproxima.
(() => {
  TOM[DOURADO] = TOM.dourado;
  const CIMA = 336, BAIXO = 134, ALTO = CIMA + BAIXO, DUR = 3.6;
  const GOTA = 'M-35 -34C-41 -52 -24 -58 -16 -67C-7 -77 -6 -88 4 -95C6 -84 12 -76 19 -67C27 -57 41 -51 35 -34C30 -22 -30 -22 -35 -34Z';
  const CHANTILLY = ['M-118 -92C-126 -122 -96 -138 -52 -140C10 -146 78 -146 106 -128C130 -112 126 -80 100 -70C46 -52 -58 -50 -98 -68C-109 -73 -116 -82 -118 -92Z', 'M-86 -138C-94 -164 -68 -178 -34 -180C12 -186 62 -184 80 -168C98 -152 92 -128 72 -118C34 -102 -38 -102 -68 -118C-77 -122 -84 -130 -86 -138Z', 'M-55 -176C-60 -198 -40 -208 -24 -220C-6 -234 0 -252 22 -262C20 -246 30 -232 42 -216C56 -198 60 -178 46 -164C24 -148 -22 -148 -42 -160C-49 -164 -54 -170 -55 -176Z'];
  const vao = (x, y, w, h) => `M${x - w} ${y}V${y - h + w}C${x - w} ${y - h - w * .3} ${x + w} ${y - h - w * .3} ${x + w} ${y - h + w}V${y}Z`;
  /* ---------- Morro do Careca: mata dos dois lados e a faixa de areia, que é creme derramado ---------- */
  function careca(g) {
    const d = 'M-420 26V-150C-330 -196 -270 -168 -200 -204C-120 -246 -70 -286 10 -288C84 -290 122 -246 178 -196C250 -134 330 -108 400 -62C450 -34 490 -10 520 26Z'; V(g, d, 'mata', [-22, -16], .9, { ate: 2.6 });
    const c = recorte(g, d), r = sorte(12); for (let i = 0; i < 74; i++) { const x = -400 + r() * 880, y = -276 + r() * 300; pincel(c, [[x - 15, y + 4], [x - 6, y - 7], [x + 6, y - 7], [x + 15, y + 4]], 4.6, r() < .55 ? TOM.mata : LUZ.mata, { at: { opacity: .8 } }); }
    const a = suave([[-14, -289], [-40, -236], [-48, -178], [-34, -120], [-6, -66], [10, -14], [4, 24], [290, 24], [256, 0], [196, -36], [132, -84], [84, -144], [58, -206], [44, -262], [40, -284], [14, -296]], true, .9);
    V(g, a, 'creme', [-17, -6], .9); const q = recorte(g, a); riscos(q, [[[18, -270], [10, -190], [36, -110], [80, -40]], [[34, -240], [52, -170], [104, -96], [170, -40]]], 6, TOM.creme, { at: { opacity: .6 } }); pincel(q, [[-10, -262], [-26, -196], [-14, -132], [14, -74]], 9, '#FFFFFF', { pico: .5 });
  }
  /* ---------- Arena das Dunas: as pétalas da cobertura são a forminha ---------- */
  function arena(g) {
    const N = 22, H = 104, bx = 112, by = 22, rx = 166, ry = 40, TT = Math.PI * 2, anel = (k, a) => [(bx + (rx - bx) * k) * Math.cos(a), 4 - H * k - by + (by + (ry - by) * k) * Math.sin(a)], q = z => z.map(f).join(' ');
    const petala = i => { const a = i / N * TT, b = (i + 1) / N * TT, m = (a + b) / 2, A = anel(0, a), B = anel(0, b), C = anel(.96, b), D = anel(.96, a), T = anel(1.05 + .16 * Math.min(1, Math.abs(Math.sin(m)) * 1.7) + (i % 2) * .05, m); return `M${q(A)}L${q(D)}C${f(D[0] + (T[0] - D[0]) * .1)} ${f(D[1] + (T[1] - D[1]) * .9)} ${f(T[0] - (C[0] - D[0]) * .22)} ${f(T[1] - (C[1] - D[1]) * .22)} ${q(T)}C${f(T[0] + (C[0] - D[0]) * .22)} ${f(T[1] + (C[1] - D[1]) * .22)} ${f(C[0] + (T[0] - C[0]) * .1)} ${f(C[1] + (T[1] - C[1]) * .9)} ${q(C)}L${q(B)}Z`; };
    const parte = frente => Array.from({ length: N }, (_, i) => i).filter(i => (Math.sin((i + .5) / N * TT) >= .1) === frente).map(i => [i, petala(i)]);
    const gomos2 = (L, escuro) => { L.forEach(([i, d]) => forma(g, d, i % 2 ? 'creme' : 'bege', { stroke: COR[i % 2 ? 'creme' : 'bege'], 'stroke-width': 1.5 })); grao(g, L.map(z => z[1]).join(''), TOM.creme, escuro, { r: [1, 2.6] }); };
    gomos2(parte(false), (x, y) => .8 * rampa(x, 60, -150) + .3); forma(g, oval(0, -H * .72, 126, 30), 'laranja');
    const bola = oval(4, -H * .8 - 34, 104, 78); V(g, bola, 'magenta', [-20, -18], .95); const c = recorte(g, bola), r = sorte(8); for (let i = 0; i < 46; i++) { const a = r() * TT, m = Math.sqrt(r()), k = G1(c, { transform: `translate(${f(4 + 100 * m * Math.cos(a))} ${f(-H * .8 - 38 + 74 * m * Math.sin(a))}) rotate(${f(r() * 180)})` }); forma(k, redondo(-5, -2, 10, 4, 2), ['creme', LUZ.magenta, '#FFFFFF'][i % 3]); }
    const L = parte(true); gomos2(L, (x, y) => .95 * rampa(x, 10, 160) + .7 * rampa(y, -34, 4)); L.forEach(([i]) => { const a = i / N * TT, A = anel(.04, a), B = anel(.88, a); pincel(g, [A, anel(.45, a), B], 3.4, TOM.creme, { pico: .4 }); });
    forma(g, vao(0, 5, 15, 34), 'choco'); [-52, 52].forEach(x => forma(g, vao(x, 1, 9, 22), 'choco'));
  }
  /* ---------- Farol de Mãe Luíza ---------- */
  function farol(g) {
    const d = 'M-29 -212L-44 -2C-44 14 44 14 44 -2L29 -212Z'; V(g, d, 'creme', [-13, 0], .95, { ate: 2.6 });
    [[-160, 33], [-104, 37], [-48, 41]].forEach(([y, m]) => V(g, `M${-m} ${y}C${-m} ${y + 11} ${m} ${y + 11} ${m} ${y}L${m + 1} ${y + 9}C${f(m * .8)} ${y + 22} ${f(m * .55)} ${y + 20} ${f(m * .5)} ${y + 18}C${f(m * .42)} ${y + 33} ${f(m * .12)} ${y + 33} ${f(m * .1)} ${y + 19}C${f(-m * .2)} ${y + 23} ${f(-m * .3)} ${y + 18} ${f(-m * .4)} ${y + 17}C${f(-m * .5)} ${y + 28} ${f(-m * .8)} ${y + 25} ${-m - 1} ${y + 9}Z`, 'magenta', [-6, -4], .8));
    forma(g, vao(0, 9, 13, 34), 'choco'); [[-122, -8], [-66, -10], [-176, 6]].forEach(([y, x]) => forma(g, vao(x, y, 5.5, 17), 'choco'));
    const vidro = forma(g, 'M-21 -262L-22 -218H22L21 -262Z', 'marrom'), aceso = forma(g, 'M-21 -262L-22 -218H22L21 -262Z', 'amarelo'); [-21, -7, 7, 21].forEach(x => risco(g, `M${x} -262V-218`, 'choco', 4));
    const dv = suave(ondula('M-41 -214C-41 -203 41 -203 41 -214C41 -225 -41 -225 -41 -214', 15, 2.2)); forma(g, dv, 'laranja', { transform: 'translate(0 6)' }); V(g, dv, 'amarelo', [-9, -3], .8); forma(g, 'M-22 -224C-22 -214 22 -214 22 -224V-217C22 -207 -22 -207 -22 -217Z', LUZ.amarelo);
    const topo = G1(g, { transform: 'translate(0 -233) scale(.86)' }); naEscala(.86, () => { V(topo, GOTA, 'creme', [-10, -8], .9); pincel(topo, [[-20, -42], [-14, -54], [-4, -64]], 5, '#FFFFFF', { pico: .5 }); }); return { vidro, aceso, topo };
  }
  /* ---------- Forte dos Reis Magos: a torta em estrela ---------- */
  const estrelaForte = (k = 1, dy = 0) => Array.from({ length: 10 }, (_, i) => { const a = (-94 + 36 * i) * Math.PI / 180, q = i % 2 ? .6 : 1, rx = 192, ry = 92, tx = -Math.sin(a) * rx, ty = Math.cos(a) * ry, h = Math.hypot(tx, ty), l = i % 2 ? 21 : 17; return { x: rx * q * k * Math.cos(a), y: -52 + ry * q * k * Math.sin(a) + dy, hx: tx / h * l * k, hy: ty / h * l * k * .7 }; });
  const arco3 = (a, b) => `C${f(a.x + a.hx)} ${f(a.y + a.hy)} ${f(b.x - b.hx)} ${f(b.y - b.hy)} ${f(b.x)} ${f(b.y)}`, volta = p => `M${f(p[0].x)} ${f(p[0].y)}${p.map((a, i) => arco3(a, p[(i + 1) % p.length])).join('')}Z`;
  function forte(g) {
    const M = 46, p = estrelaForte(), b = estrelaForte(1.05, M);
    // passarela de waffle até a praia
    const pas = 'M-316 -8L-92 26L-104 44L-326 6Z'; V(g, 'M-326 6L-104 44V55L-326 15Z', TOM[DOURADO], [0, -3], .4); V(g, pas, DOURADO, [-4, -5], .5); const cp = recorte(g, pas); for (let i = -9; i < 26; i++) { risco(cp, `M${-330 + i * 17} 60l64 -84`, TOM.amarelo, 2.6); } risco(cp, 'M-322 -1L-98 35', TOM.amarelo, 2.6);
    // espuma, muro, borda e recheio
    const base = volta(b); V(g, suave(ondula(volta(estrelaForte(1.17, M + 1)), 25, 3.2)), 'creme', [-6, -5], .5); forma(g, base, 'laranja');
    p.forEach((a, i) => { const c = p[(i + 1) % 10], a2 = b[i], c2 = b[(i + 1) % 10]; if (c.x >= a.x) return; const d = `M${f(a.x)} ${f(a.y)}${arco3(a, c)}L${f(c2.x)} ${f(c2.y)}C${f(c2.x - c2.hx)} ${f(c2.y - c2.hy)} ${f(a2.x + a2.hx)} ${f(a2.y + a2.hy)} ${f(a2.x)} ${f(a2.y)}Z`, luz = c.y < a.y; forma(g, d, luz ? 'laranja' : media2(COR.laranja, TOM.laranja, .62)); grao(g, d, luz ? TOM.laranja : '#8E2203', (x, y) => (luz ? .15 : .3) + .7 * rampa(y - (a.y + c.y) / 2, 26, 0), { r: [1, 2.6] }); });
    forma(g, vao(-58, 51, 13, 31), 'choco');
    const bor = suave(ondula(volta(p), 21, 3)); V(g, bor, 'amarelo', [-9, -7], .85); const dentro = volta(estrelaForte(.8, 1)); forma(g, dentro, media2(COR.laranja, TOM.laranja, .5)); const rec = volta(estrelaForte(.77, 9)); V(g, rec, 'marrom', [-16, -8], .9); pincel(g, [[-96, -64], [-70, -69], [-46, -80], [-30, -98]], 5, LUZ.marrom, { pico: .5 }); pincel(g, [[58, -78], [84, -71], [106, -69]], 4, LUZ.marrom, { pico: .5 });
    const guarita = i => { const q = p[i], x = q.x * .885, y = -52 + (q.y + 52) * .885, k = .44 + .13 * (q.y + 144) / 184, e = G1(g, { transform: `translate(${f(x)} ${f(y)}) scale(${k.toFixed(2)})` }); naEscala(k, () => { V(e, 'M-26 -36L-26 6C-26 20 26 20 26 6L26 -36Z', 'laranja', [-10, 0], .9); forma(e, vao(x > 30 ? 9 : -9, 11, 8, 26), 'choco'); V(e, GOTA, 'creme', [-9, -8], .9); }); };
    [0, 2, 8].forEach(guarita);
    const k = .47, casa = G1(g, { transform: `translate(0 -44) scale(${k})` }); naEscala(k, () => { V(casa, 'M-88 -92L-91 16C-91 48 91 48 91 16L88 -92Z', 'creme', [-24, -4], .95); forma(casa, 'M-25 39L-25 -14C-25 -44 25 -44 25 -14L25 39C10 41 -10 41 -25 39Z', 'choco'); [-1, 1].forEach(s => forma(casa, `M${-66 * s} 4V-18C${-66 * s} -34 ${-46 * s} -34 ${-46 * s} -18V11C${-53 * s} 10 ${-60 * s} 7 ${-66 * s} 4Z`, 'amarelo')); CHANTILLY.forEach(d => V(casa, d, 'creme', [-14, -12], .95)); pincel(casa, [[-96, -98], [-84, -118], [-52, -126]], 8, '#FFFFFF', { pico: .5 }); pincel(casa, [[-68, -144], [-56, -162], [-26, -168]], 7, '#FFFFFF', { pico: .5 }); });
    [6, 4].forEach(guarita);
    // farelo do arrecife
    [[214, 26, 15], [240, 42, 10], [198, 50, 8], [262, 28, 7]].forEach(([x, y, r]) => { forma(g, oval(x, y + r * .5, r * 1.5, r * .9), 'creme'); V(g, oval(x, y, r, r * .72), DOURADO, [-3, -3], .8); });
  }
  /* ---------- Ponte Newton Navarro: (0, 0) = na água, a P1 do segundo mastro ---------- */
  const TAB = x => -146 + .00047 * (x + 190) ** 2, ESTAI = [28, 52, 76, 100, 124, 148, 172], MASTRO = [-380, 0];
  function ponte(g) {
    const pes = G1(g), tab = G1(g);
    const faixa = (y0, y1) => { let d = ''; for (let x = -760; x <= 420; x += 20) d += `${d ? 'L' : 'M'}${x} ${f(TAB(x) + y0)}`; for (let x = 420; x >= -760; x -= 20) d += `L${x} ${f(TAB(x) + y1)}`; return d + 'Z'; };
    [-660, -590, -520].forEach(x => V(pes, `M${x - 8} ${f(TAB(x) + 14)}L${x - 10} 40H${x + 10}L${x + 8} ${f(TAB(x) + 14)}Z`, DOURADO, [-5, 0], .8));
    V(tab, faixa(0, 21), DOURADO, [0, -6], .8); forma(tab, faixa(8, 13), 'creme'); forma(tab, faixa(-4, 1), LUZ[DOURADO]); for (let x = -750; x < 420; x += 26) risco(tab, `M${x} ${f(TAB(x) + 14)}v6`, TOM[DOURADO], 3);
    const carro = G1(g), buggy = G1(carro); { V(buggy, 'M-25 -8C-26 -17 -18 -20 -8 -20L-2 -20C4 -20 8 -19 14 -17C23 -15 27 -13 26 -7L24 -4H-23Z', 'magenta', [-4, -5], .7); risco(buggy, 'M-19 -19C-17 -33 -12 -36 2 -34L9 -19', 'creme', 3.2); forma(buggy, oval(-4, -25, 4.6, 5), 'marrom'); [-14, 14].forEach(x => { forma(buggy, oval(x, -4, 7.5, 7.5), TOM.choco); forma(buggy, oval(x, -4, 3.2, 3.2), 'creme'); }); }
    const L = MASTRO.map(x => {
      const e = G1(g, { transform: `translate(${x} 0)` }), leque = G1(e); [-1, 1].forEach(s => ESTAI.forEach((a, i) => risco(leque, `M0 ${-298 + (6 - i) * 11}L${s * a} ${f(TAB(x + s * a) - 1)}`, 'creme', 2.3)));
      const m = G1(e), d = 'M-6 -300L-13 44H13L6 -300C4 -306 -4 -306 -6 -300Z'; V(m, d, 'creme', [-7, 0], .8); const c = recorte(m, d); for (let y = -290; y < 60; y += 27) pincel(c, [[-20, y + 14], [0, y + 2], [20, y - 9]], 8.5, 'marrom', { ini: 1, fim: 1 }); V(m, oval(0, -306, 9.5, 9.5), 'amarelo', [-3, -3], .8);
      return { leque, m };
    });
    return { pes, tab, carro, mastros: L };
  }
  function jangada2(pai, casco, vela, faixa) { const g = G1(pai), d = 'M-10 -132C40 -100 66 -50 70 -20C40 -14 10 -14 -10 -18Z'; risco(g, 'M-14 4V-128', 'marrom', 6); V(g, d, vela, [-8, -6], .8); const c = recorte(g, d); pincel(c, [[-12, -76], [20, -72], [72, -64]], 15, faixa, { ini: 1, fim: 1 }); V(g, 'M-62 -6C-30 10 40 10 74 -12L64 14C30 26 -30 26 -54 16Z', casco, [-4, -5], .6); return g; }
  /* ---------- a cena ---------- */
  CENAS.orla = svg => {
    const Q = { x: 0, y: 0, W: 1000, H: 1000 }, B = {}, cam = G1(svg), px = () => [svg.clientWidth || 1440, svg.clientHeight || 340];
    function tamanho(w, h) {
      const s = h / ALTO, q = 1000 / Math.sqrt(w * h), W = w / s, larga = W > 1380, e = -W / 2, d = W / 2; Q.W = w * q; Q.H = h * q;
      Object.assign(B, { s, W, larga, e, d, morro: larga ? e + 168 : e + 84, arena: e + .375 * W, farol: larga ? e + .54 * W : e + .455 * W, forte: larga ? e + .69 * W : e + .69 * W, ponte: larga ? d - 62 : d + 326 }); tr(cam, `scale(${(s * q).toFixed(4)}) translate(${f(W / 2)} ${CIMA})`);
    }
    tamanho(...px()); fino(1 / B.s);
    forma(cam, ret(-4000, -3000, 8000, 6000), 'choco'); const feixe = forma(cam, 'M0 0', media2(COR.choco, COR.amarelo, .26)), halo = forma(cam, 'M0 0', media2(COR.choco, COR.amarelo, .42));
    const gP = G1(cam), P = ponte(G1(gP)), jTab = P.tab;
    const praia = G1(cam), dPraia = 'M-2300 24V-26C-1900 -40 -1500 -22 -1160 -36C-960 -44 -820 -20 -640 -30C-500 -38 -400 -22 -270 -24C-160 -26 -90 -6 0 24Z'; { const q = G1(praia); V(q, dPraia, 'laranja', [0, -12], .85, { caixa: [-1700, -44, 0, 24] }); }
    // casinhas com cobertura, de janela acesa
    const CASAS = [[-148, 62, 104, 'roxo', 3], [-84, 58, 142, 'ciano', 1], [84, 60, 118, 'magenta', 0], [146, 58, 84, 'ciano', 1]].map(([dx, w, h, c, i]) => { const o = G1(cam), q = G1(o); casinha(q, 0, 0, w, h, c, i, true); return { o, dx, i }; });
    const gA = G1(cam), qA = G1(gA); arena(qA); const gF = G1(cam), F = farol(G1(gF)); const gM = G1(cam); careca(G1(gM));
    const COCOS = [[262, -20, 206, 1, .6], [330, -12, 150, -1, .52]].map(([dx, y, h, l, k]) => { const o = G1(cam); let z; naEscala(k, () => { z = coqueiro(G1(o), 0, 0, h, l, k); }); return { o, dx, y, cp: z.cp, h }; });
    // a calda: a onda do selo em cima, pingos de comprimentos diferentes embaixo
    const X = Math.max(1150, B.W * .78), onda = (y, a) => { const L = []; for (let x = -X; x <= X; x += 26) L.push([x, y + a * Math.cos(x / 104 * Math.PI)]); return L; }, r = sorte(17), pingos = []; for (let x = X - 40; x > -X + 40; x -= 62 + r() * 66) { const w = 24 + r() * 17, h = [16, 36, 24, 52, 20][pingos.length % 5] + r() * 12; pingos.push([x, h, w]); }
    const fundo = pingos.flatMap(([x, h, w]) => [[x + w * .95, 56], [x + w * .5, 63], [x + w * .4, 60 + h * .8], [x, 64 + h], [x - w * .4, 60 + h * .8], [x - w * .5, 63], [x - w * .95, 56]]), jM = janela(cam, 'M0 0H1V1Z'), mar = G1(jM.g);
    forma(mar, suave([...onda(6, 3.4), [X, 34], [-X, 34]], true, .9), 'creme'); V(mar, suave([...onda(13, 3.4), [X, 56], ...fundo, [-X, 56]], true, .9), 'ciano', [-6, -9], .85); pingos.forEach(([x, h, w], i) => i % 5 === 1 || i % 5 === 3 ? pincel(mar, [[x - w * .16, 58], [x - w * .17, 58 + h * .4], [x - w * .1, 58 + h * .74]], 5, LUZ.ciano, { pico: .5 }) : 0);
    const ondas2 = [0, 1].map(i => { const q = G1(jM.g); for (let x = -X + i * 118; x < X; x += 236) { const y = 25 + ((x / 236 | 0) % 3) * 5; pincel(q, [[x, y + 3], [x + 14, y - 3], [x + 32, y + 3], [x + 52, y - 2]], 3.6, 'creme'); } return q; });
    const gT = G1(cam); forte(G1(gT)); const J = [jangada2(cam, 'magenta', 'creme', 'laranja'), jangada2(cam, 'laranja', 'amarelo', 'magenta')].map(g => { const o = G1(cam); o.append(g); return { o, g }; });
    const pula = (o, x, y, t, a, w = 7, z = .52, q = 1) => { const k = massa(t - a, w, z); mostra(o, k > .004); tr(o, `translate(${f(x)} ${f(y)}) scale(${esc(q * (1 + (1 - k) * .16))} ${esc(q * k)})`); }; // z = freio: as peças altas passam menos do ponto, para não encostar no alto
    function render(t, T = t) {
      const { e, d, W, larga } = B;
      // 1 · a calda corre da esquerda para a direita e escorre
      { const u = lim(t / 1.45), xf = e - 60 + (W + 520) * (1 - Math.pow(1 - u, 1.7)); if (u >= 1) jM.abre(ret(-4000, -40, 8000, 260)); else { const p = []; for (let x = Math.max(-X, e - 60); x <= Math.min(d + 60, xf); x += 24) { const k = rampa(xf - x, 0, 460); p.push([x, 40 + 118 * k * k + 5 * Math.sin(x / 37)]); } const l = p.at(-1) || [e - 60, 20]; jM.abre(p.length < 2 ? 'M0 0H1V1Z' : `M${f(p[0][0])} -40H${f(l[0] + 4)}Q${f(l[0] + 34)} 4 ${f(l[0])} ${f(l[1])}${p.reverse().map(z => `L${f(z[0])} ${f(z[1])}`).join('')}Z`); } }
      ondas2.forEach((g, i) => tr(g, `translate(${f(11 * Math.sin(T * .9 + i * 2.4))} ${f(1.6 * Math.sin(T * 1.7 + i * 1.9))})`));
      // 2 · a cidade sobe, da esquerda para a direita
      pula(praia, B.forte - 40, 0, t, .5, 6); pula(gM, B.morro, 0, t, .3, 7, .66, larga ? .9 : .86); COCOS.forEach((c, i) => { mostra(c.o, larga); if (larga) pula(c.o, B.morro + c.dx, c.y, t, .75 + i * .1); tr(c.cp, `translate(48 ${-c.h}) rotate(${f(3.2 * Math.sin(T * 1.5 + i * 1.3))})`); });
      mostra(gA, larga); if (larga) pula(gA, B.arena, -10, t, .7); CASAS.forEach((c, i) => { const on = larga || i > 1; mostra(c.o, on); if (on) pula(c.o, B.farol + c.dx, -14, t, .85 + i * .12); }); pula(gF, B.farol, -8, t, 1.15, 7, .78); pula(gT, B.forte, -14, t, 1.4, 6.4);
      // 3 · a ponte: o tabuleiro vem da direita, os canudinhos sobem e os fios abrem como leque
      { const k = E(t, 1.35, 2.25), m = MASTRO.map((_, i) => massa(t - 1.75 - i * .16, 7, .8)); tr(gP, `translate(${f(B.ponte)} 0)`); mostra(P.tab, k > 0); tr(P.tab, `translate(${f((1 - k) * 900)} 0)`); { const p = massa(t - 2, 8, .8); mostra(P.pes, p > .01); tr(P.pes, `translate(0 40) scale(1 ${esc(p)}) translate(0 -40)`); } P.mastros.forEach((q, i) => { mostra(q.m, m[i] > .004); tr(q.m, `translate(0 44) scale(1 ${esc(m[i])}) translate(0 -44)`); const l = massa(t - 2.15 - i * .16, 6, .62); mostra(q.leque, l > .02); tr(q.leque, `scale(${esc(l)} 1)`); });
        // o buggy atravessa, some, e volta depois
        const v = ((T - 2.3) % 11 + 11) % 11, x = -640 + 175 * (v + (T < 13.3 ? 1.26 : 0)), on = t > 2.3 && x < 460; mostra(P.carro, on); if (on) tr(P.carro, `translate(${f(x)} ${f(TAB(x) - 3 + .7 * Math.sin(T * 15))}) rotate(${f(Math.atan(.00094 * (x + 190)) * 57.3)})`); }
      // 4 · as jangadas balançam e andam devagar; o farol acende e gira
      J.forEach((j, i) => { const on = i ? larga : true, k = E(t, 1.7 + i * .3, 2.8 + i * .3), x = (i ? (B.forte + 285 + d - 80) / 2 - 24 : e + (larga ? .185 : .2) * W) + (i ? -18 : larga ? 24 : 18) * Math.sin(T * .24), s = [larga ? .64 : .54, .5][i]; mostra(j.o, on && k > 0); if (on) { tr(j.o, `translate(${f(x)} ${f([36, 27][i] + (1 - k) * 8)}) scale(${esc(s * k)})`); tr(j.g, `translate(0 ${f(2 * Math.sin(T * 1.8 + i))}) rotate(${f(3 * Math.sin(T * 1.3 + i * 2))})`); } });
      const luz = t > 2.05 && !(t > 2.14 && t < 2.22); mostra(F.aceso, luz); mostra(F.vidro, !luz); mostra(feixe, luz); mostra(halo, luz);
      if (luz) { const a = (T - 2.05) * .62 - .35, c0 = Math.cos(a), c = Math.sign(c0) * Math.sqrt(Math.abs(c0)), nasce = E(t, 2.05, 2.8), alc = 470 * nasce, xl = B.farol, yl = -248, meio = 7, D = [1, -1].map(s => { const x = xl + s * c * alc, w = Math.abs(c), R = 34 + 10 * w, y = yl + s * Math.sin(a) * 9; return `M${f(xl)} ${yl - meio}L${f(x)} ${f(y - R)}A${f(R * .42)} ${f(R)} 0 0 ${s * c > 0 ? 1 : 0} ${f(x)} ${f(y + R)}L${f(xl)} ${yl + meio}Z`; }); feixe.setAttribute('d', D.join('')); halo.setAttribute('d', oval(xl, yl, 33 + 9 * (1 - Math.abs(c)))); }
      tr(F.topo, `translate(0 -233) scale(.86 ${(.86 * (1 + .04 * Math.sin((t - 2.05) * 12) * Math.exp(-Math.max(0, t - 2.05) * 4) * (t > 2.05 ? 1 : 0))).toFixed(3)})`);
    }
    return { V: Q, DUR, tamanho, render, B };
  };
})();
