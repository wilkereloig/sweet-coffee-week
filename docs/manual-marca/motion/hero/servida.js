// Versão A · A cidade servida: Natal é o doce do combo, em cima da boleira.
const BX = 245, BR = 36, BT = -255, BB = -128, beira = (x, y = BT) => y + BR * Math.sqrt(Math.max(0, 1 - (x / BX) ** 2));
const cinta = (y, h, a = BX, b = BR) => `M${-a} ${y}A${a} ${b} 0 0 0 ${a} ${y}V${y + h}A${a} ${b} 0 0 1 ${-a} ${y + h}Z`;
// calda que cobre um trecho do topo e escorre pela frente: fundo = contorno de trás, pingos = [x, comprimento, largura]
const calda = (fundo, pingos) => { const P = [...fundo]; pingos.forEach(([x, h, w]) => { const y = beira(x); P.push([x - w * .62, y + 3], [x - w * .42, y + h * .45], [x - w * .34, y + h * .84], [x, y + h], [x + w * .34, y + h * .84], [x + w * .42, y + h * .45], [x + w * .62, y + 3]); }); return suave(P, true, .9); };
function boleira(g) {
  V(g, 'M-104 -6A104 19 0 0 0 104 -6C100 -26 48 -24 30 -58C22 -76 26 -92 40 -108H-40C-26 -92 -22 -76 -30 -58C-48 -24 -100 -26 -104 -6Z', 'creme', [-15, -4], .9); pincel(g, [[-70, -12], [-34, -24], [-16, -52], [-14, -84]], 7, '#FFFFFF', { pico: .5 });
  const n = 15, pt = i => { const a = Math.PI * i / n; return [-304 * Math.cos(a), -114 + 42 * Math.sin(a)]; }; let d = 'M-304 -122V-114'; for (let i = 0; i < n; i++) { const [x0, y0] = pt(i), [x1, y1] = pt(i + 1), h = 21 + 5 * Math.sin(Math.PI * (i + .5) / n); d += `C${f(x0 + (x1 - x0) * .02)} ${f(y0 + h)} ${f(x1 - (x1 - x0) * .02)} ${f(y1 + h)} ${f(x1)} ${f(y1)}`; } d += 'V-122A304 44 0 0 0 -304 -122Z';
  V(g, d, 'creme', [-16, -9], .85); V(g, oval(0, -122, 304, 44), 'creme', [-10, -8], .6); forma(g, oval(0, -120, 270, 35), TOM.creme, { opacity: .38 });
}
function massaBolo(g) {
  V(g, cinta(BT, BB - BT), 'marrom', [-34, 0], .95, { ate: 2.4 }); V(g, cinta(-192, 15), 'creme', [-34, 0], .6); const c = recorte(g, cinta(BT, BB - BT)), r = sorte(4); for (let i = 0; i < 46; i++) { const x = -230 + r() * 460, y = beira(x, r() < .5 ? -222 : -166) + r() * 26; forma(c, oval(x, y, 3 + r() * 3, 2 + r() * 1.6), TOM.marrom); }
  V(g, cinta(BT, 24), 'creme', [-34, -2], .7); V(g, oval(0, BT, BX, BR), 'creme', [-14, -8], .4);
  for (let i = 0; i < 25; i++) { const a = Math.PI * (i + .5) / 25, x = -BX * Math.cos(a); V(g, oval(x, beira(x, BB) - 2, 13 + 4 * Math.sin(a), 13), 'creme', [-4, -4], .7); }
}
function morro(g) {
  const d = 'M-62 -241C-40 -258 -14 -302 20 -346C50 -384 72 -424 114 -432C152 -438 176 -408 198 -380C218 -354 238 -330 246 -296V-262C210 -224 -10 -222 -62 -241Z'; V(g, d, 'mata', [-22, -16], .95, { ate: 2.8 }); const c = recorte(g, d), r = sorte(21);
  for (let i = 0; i < 44; i++) { const x = -60 + r() * 300, y = -424 + r() * 180; pincel(c, [[x - 10, y + 3], [x - 4, y - 5], [x + 4, y - 5], [x + 10, y + 3]], 3.6, r() < .55 ? TOM.mata : LUZ.mata, { at: { opacity: .85 } }); }
}
const desce = L => L.flatMap(([x, h, w]) => { const y = beira(x); return [[x - w * .56, y + 5], [x - w * .4, y + h * .5], [x - w * .32, y + h * .86], [x, y + h], [x + w * .32, y + h * .86], [x + w * .4, y + h * .5], [x + w * .56, y + 5]]; });
const DUNA = suave([[92, -428], [76, -386], [46, -340], [10, -294], [-20, -264], [-42, -246], ...desce([[-26, 30, 22], [-2, 80, 32], [28, 44, 28], [60, 98, 36], [92, 40, 26]]), [112, -240], [112, -272], [126, -312], [138, -352], [146, -394], [142, -430], [116, -440]], true, .9);
const MAR = suave([[-4, -289], [-90, -289], [-180, -280], [-236, -262], [-243, -250], ...desce([[-222, 58, 26], [-190, 92, 34], [-154, 44, 28], [-118, 76, 34], [-84, 36, 26], [-54, 60, 28]]), [-26, -224], [-6, -244], [14, -262], [8, -280]], true, .9);
// contorno que revela a calda: desce em gomos, nunca em linha reta
const frente = (x0, x1, y0, y1, n) => { const w = (x1 - x0) / n, P = []; for (let i = n - 1; i >= 0; i--) { const x = x0 + i * w; P.push(`C${f(x + w)} ${f(y1 + 24)} ${f(x)} ${f(y1 + 24)} ${f(x)} ${f(y1)}`); } return `M${x0} ${y0}H${x1}V${f(y1)}${P.join('')}Z`; };
function jangada(g) { V(g, 'M-62 -6C-30 10 40 10 74 -12L64 14C30 26 -30 26 -54 16Z', 'laranja', [-4, -5], .6); risco(g, 'M-14 4V-128', 'choco', 6); V(g, 'M-10 -132C40 -100 66 -50 70 -20C40 -14 10 -14 -10 -18Z', 'roxo', [-8, -6], .8); pincel(g, [[-9, -72], [16, -70], [50, -66]], 9, 'creme', { ini: 1, fim: .8 }); }
// corte aberto na frente do mar: duas paredes com as camadas à mostra
const COR_ = { a: [-104, -270], l: [-173, beira(-173)], r: [-34, beira(-34)], h: BB - BT };
function corte(g, cor = 'ciano') {
  const { a, l, r, h } = COR_, faixa = (p, q, y0, y1) => `M${p[0]} ${f(p[1] + y0)}L${q[0]} ${f(q[1] + y0)}V${f(q[1] + y1)}L${p[0]} ${f(p[1] + y1)}Z`; V(g, `M${l[0] - 2} ${f(l[1] + h)}L${a[0]} ${a[1] + h}L${r[0] + 2} ${f(r[1] + h)}V${f(r[1] + h + 13)}Q${a[0]} ${f(r[1] + h + 22)} ${l[0] - 2} ${f(l[1] + h + 13)}Z`, 'creme', [-4, -10], .9);
  [[l, a, TOM.marrom, 'choco'], [a, r, 'marrom', TOM.marrom]].forEach(([p, q, c, m], i) => { const d = faixa(p, q, 0, h); forma(g, d, c); grao(g, d, i ? TOM.marrom : 'choco', (x, y) => .7 * rampa(y, p[1] + h * .3, p[1] + h * 1.1)); const z = recorte(g, d), s = sorte(5 + i); for (let n = 0; n < 9; n++) forma(z, oval(p[0] + s() * (q[0] - p[0]), p[1] + 30 + s() * 96, 2 + s() * 2.4, 2 + s() * 1.4), m); forma(g, faixa(p, q, 62, 77), i ? 'creme' : TOM.creme); forma(g, faixa(p, q, 0, 21), i ? 'creme' : TOM.creme); forma(g, faixa(p, q, -1, 9), i ? cor : TOM[cor]); });
}
// fatia de lado, ponta para a esquerda: camadas, mar por cima e a jangada navegando
function fatia(g, cor = 'ciano') {
  const lado = (a, b) => `M-104 ${-88 + a}C-40 ${-84 + a} 40 ${-78 + a} 104 ${-70 + a}V${-70 + b}C40 ${-78 + b} -40 ${-84 + b} -104 ${-88 + b}Z`; V(g, lado(0, 92), 'marrom', [-16, -4], .9); const c = recorte(g, lado(0, 92)), r = sorte(9); for (let i = 0; i < 22; i++) forma(c, oval(-96 + r() * 190, -74 + r() * 80, 2.6 + r() * 3, 2 + r() * 2), TOM.marrom); V(g, lado(40, 53), 'creme', [-10, -2], .5);
  V(g, 'M-104 -90C-50 -104 30 -122 74 -124C98 -112 108 -92 106 -68C40 -78 -40 -86 -104 -90Z', cor, [-10, -8], .8); V(g, suave([[-106, -92], [-60, -88], [0, -84], [60, -78], [106, -72], [106, -48], [96, -36], [86, -48], [78, -64], [62, -60], [54, -28], [42, -20], [32, -34], [24, -64], [4, -62], [-6, -46], [-16, -44], [-26, -56], [-34, -70], [-60, -66], [-68, -40], [-78, -36], [-86, -52], [-90, -74], [-104, -80]], true, .9), cor, [-6, -8], .8);
  pincel(g, [[-66, -97], [-34, -104], [-6, -107]], 6, 'creme', { pico: .5 }); pincel(g, [[66, -90], [80, -96], [94, -90]], 5, 'creme', { pico: .5 });
}
const pratinho = (g, cor, a = 134, b = 24) => { V(g, `M${-a} -4A${a} ${b} 0 0 0 ${a} -4C${a * .8} ${b * .9 + 8} ${-a * .8} ${b * .9 + 8} ${-a} -4Z`, cor, [-8, -5], .8); V(g, oval(0, -6, a, b), cor, [-8, -6], .6); forma(g, oval(0, -5, a * .72, b * .66), TOM[cor], { opacity: .32 }); };

const CEN_LUFA = 5;
// aberta = o céu e a mesa já estão na página (no site): a cena começa pelo que cai na mesa
// historia = na página, a rolagem conta a frase inteira em quatro momentos (Wilker, 25/12): Natal servida, os temas que saem da tampa, o combo do tema
// e a cidade que vem à mesa. `marcos` diz até onde a cena vai em cada um. Sem ela, um momento só: Natal servida, já com o combo (movimento reduzido, celular deitado e a imagem parada).
async function heroServida(svg, { aberta = false, depois = 'roxo', historia = false, cede = () => {} } = {}) {
  const M = quadroHero(svg, historia ? 'h' : 'a'), { B, cam } = M;
  forma(cam, ret(-4000, -4000, 8000, 8000), 'choco'); const pingoG = G1(cam); forma(pingoG, 'M0 -74C10 -40 34 -20 34 8C34 28 18 42 0 42C-18 42 -34 28 -34 8C-34 -20 -10 -40 0 -74Z', 'amarelo');
  await cede(); const J = janela(cam, 'M0 0H1V1Z'), g = J.g; forma(g, ret(-3000, -3000, 6000, 6000), 'amarelo');
  const CEUS = historia ? ['ciano', 'laranja', 'roxo'].map(cor => { const j = janela(g, 'M0 0H1V1Z'); forma(j.g, ret(-3000, -3000, 6000, 6000), cor); return { ...j, cor }; }) : [];
  await cede(); const sol = G1(g), solG = G1(sol); V(solG, selo(0, 0, 132, 30), 'creme', [-16, -14], .7); const nu = [[-262, -560, .62], [452, -392, .8], [560, -700, 1], [240, -490, .8]].map(([x, y, k]) => { const q = G1(g); naEscala(k, () => nuvem(G1(q), x, y, k)); return q; });
  await cede(); const estrelas = G1(null), noite = G1(null); if (historia) { sol.before(estrelas); g.append(noite); }
  // a mesa
  await cede(); const { mesa, barra } = toalha(g, depois), tudoMesa = historia ? G1(cam) : g, solto = historia ? tudoMesa : cam, somb = G1(tudoMesa); forma(somb, oval(26, 6, 190, 27), TOM.magenta, { opacity: .8 });
  await cede(); const bol = G1(tudoMesa), bq = G1(bol), pe = G1(bq); boleira(pe); const bolo = G1(bq), base = G1(bolo), tudo = G1(bolo); massaBolo(G1(base));
  await cede(); const jm = janela(tudo, 'M0 0H1V1Z'); { const q = G1(jm.g); V(q, MAR, 'ciano', [-13, -10], .85); pincel(q, [[-226, -238], [-206, -224], [-190, -196], [-190, -172]], 7, LUZ.ciano); pincel(q, [[-130, -214], [-118, -196], [-118, -172]], 6, LUZ.ciano); }
  await cede(); const on = [0, 1].map(i => { const q = G1(tudo); [[-196, -262], [-120, -272], [-70, -252], [-150, -244]].forEach(([x, y], j) => j % 2 === i && pincel(q, [[x - 22, y + 2], [x - 8, y - 4], [x + 8, y + 2], [x + 24, y - 3]], 4.5, 'creme')); return q; });
  await cede(); const jaS = G1(tudo);
  await cede(); const cor = G1(tudo); corte(cor); const mor = G1(tudo); morro(mor); const cq = G1(tudo), CASA = [[132, -222, 'magenta', 0, 150], [175, -227, 'creme', 1, 214], [216, -236, 'laranja', 3, 164]].map(([x, y, c, i, h]) => { const q = G1(cq); naEscala(.38, () => casinha(G1(q, { transform: 'scale(.38)' }), 0, 0, 112, h, c, i, 0)); return { q, x, y }; });
  await cede(); const jd = janela(tudo, 'M0 0H1V1Z'); { const q = G1(jd.g); V(q, DUNA, 'creme', [-15, -6], .95); riscos(recorte(q, DUNA), [[[110, -420], [92, -372], [54, -314], [6, -256]], [[128, -418], [118, -366], [92, -312], [70, -254]]], 7, TOM.creme, { at: { opacity: .7 } }); pincel(q, [[100, -418], [80, -372], [40, -318], [-6, -274]], 9, '#FFFFFF', { pico: .5 }); }
  await cede(); const cqs = [[-34, -262, 220, -1, .42], [238, -240, 250, 1, .46]].map(([x, y, h, l, k]) => { const fora = G1(tudo, { transform: `translate(${x} ${y})` }), q = G1(fora); let o; naEscala(k, () => { o = coqueiro(q, 0, 0, h, l, k); }); return { fora, q, cp: o.cp, h }; });
  await cede(); const fio = forma(g, 'M0 0', 'ciano'), fio2 = forma(g, 'M0 0', 'creme');
  // o combo na frente da boleira
  await cede(); const cafS = G1(tudoMesa); forma(cafS, oval(16, 8, 134, 21), TOM.magenta, { opacity: .8 }); const caf = G1(solto), cafq = G1(caf), vap = vapor(cafq, 0, -128, 120); const CE = [1, -1].map(asa => { const q = G1(cafq); if (!historia) xicara(q, 0, 0, 1, 'laranja', { asa }); return q; });
  await cede(); const sal = G1(tudoMesa); forma(sal, oval(12, 12, 138, 20), TOM.magenta, { opacity: .8 }); pratinho(sal, 'ciano', 128, 22); const cox = G1(sal), cx2 = G1(sal); if (!historia) { coxinha(cox, -34, 2, .72); coxinha(cx2, 44, 8, .62); }
  await cede(); const pra = G1(tudoMesa); forma(pra, oval(12, 14, 160, 22), TOM.magenta, { opacity: .8 }); pratinho(pra, 'creme', 150, 25); const fat = G1(solto), fatq = G1(fat); if (!historia) fatia(fatq);
  await cede(); const jan = G1(solto), jaq = G1(jan); naEscala(.7, () => jangada(G1(jaq, { transform: 'scale(.7)' })));
  await cede(); const EB = estalo(solto, 0, 0, 150, 14, ['creme', 'laranja', 'ciano']), ebG = solto.lastElementChild, fest = poeira(solto, 26, 8, (q, i) => i % 3 ? risco(q, 'M-9 0H9', ['creme', 'ciano', 'laranja', 'magenta'][i % 4], 8) : V(q, coracao(0, 0, 13), i % 2 ? 'magenta' : 'creme', [-2, -2], 0));
  const H = historia ? await conta({ jan, base, tudo, bolo, bq, solto, tudoMesa, estrelas, noite, caf: cafq, sal: cox, fat: fatq, cor, cede, B }) : null;
  const T0 = .3, TM = .55, TB = .92, TC = 1.3, TA = 1.62, TR = 2.05, TD = 2.42, TH = 2.75, TM2 = 2.85, TK = historia ? H.TK : 3.3, TF = historia ? H.TF : 3.95;
  function render(t, T = t) {
    const pc = B.pc, POSF = pc ? [-322, 140] : [6, 118], CAFE = historia ? H.CAFE[+pc] : pc ? [212, 150, 1] : [-262, 66, 1], SAL = historia ? H.SAL[+pc] : pc ? [-46, 146] : [270, 54], KF = pc ? .84 : .92; if (!historia) { mostra(CE[0], pc); mostra(CE[1], !pc); }
    const m = B.mira || 0, lufa = t < CEN_LUFA ? 0 : pulso(T % 7, 1, 2, 2.6, 4.4); mostra(g, aberta || t >= T0); const cai = lim(t / T0), ab = aberta ? 1 : suaviza((t - T0) / .95); mostra(pingoG, !aberta && t < T0); tr(pingoG, `translate(0 ${f(entre(B.t - 120, -140, cai * cai))}) scale(1 ${f(1 + .5 * cai)})`);
    J.abre(ab >= 1 ? 'M-9999 -9999H9999V9999H-9999Z' : ondas(0, -140, Math.max(1, B.r * ab * ab), 40, t * .5, 1, 1 - ab, t));
    const sm = aberta ? 1 : ass(t - TM, 8, .72); tr(mesa, `translate(0 ${f(B.m + (1 - sm) * (B.b - B.m + 60))})`); tr(barra, `translate(0 ${f(B.barra + (aberta ? 0 : 1 - ass(t - TM - .1, 7, .6)) * 220)})`); const pq = lim((t - TB + .3) / .3), po = pend(t, TB, 1, 13, 5) + (H ? H.baque(t) : 0); mostra(bol, pq > 0); mostra(somb, t > TB - .1); tr(somb, `translate(0 ${f((1 - sm) * (B.b - B.m + 60))})`); tr(bol, `translate(${f(-4 * m)} ${f((1 - pq * pq) * (B.t - 200))}) scale(${(1 + .07 * po).toFixed(3)} ${(1 - .1 * po).toFixed(3)})`);
    const ba = 3.2 * pend(t, TB, 1, 11, 3.4) + 1.6 * pend(t, TF + .1, 1, 12, 4); tr(bq, `rotate(${ba.toFixed(2)})`);
    const bc = ass(t - TC, 10, .42), bx = 1 + (1 - bc) * .3; mostra(bolo, t > TC); tr(bolo, `translate(0 ${BB}) scale(${esc(lim(bx, .7, 1.25))} ${esc(bc)}) translate(0 ${-BB})`);
    // calda azul: cai do alto, abre e escorre
    const m1 = lim((t - TA) / .16), m2 = lim((t - TA - .56) / .2), xf = -128 + 6 * Math.sin(t * 14); mostra(fio, m1 > 0 && m2 < 1); if (m1 > 0 && m2 < 1) { const a = entre(B.t - 60, -262, m2 * m2), b = entre(B.t - 60, -262, m1 * m1), w = 21; fio.setAttribute('d', suave([[xf - w, a], [xf - w * .8, (a + b) / 2], [xf - w - 10 * m1, b], [xf, b + 14], [xf + w + 10 * m1, b], [xf + w * .8, (a + b) / 2], [xf + w, a]], true, .8)); }
    const um = chega((t - TA - .14) / .62), dm = 1 - Math.pow(1 - lim((t - TA - .42) / .85), 2.4); jm.abre(oval(-128, -262, Math.max(.5, 205 * um), Math.max(.5, 74 * um)) + (dm > 0 ? frente(-262, 24, -262, -262 + 145 * dm, 9) : ''));
    on.forEach((q, i) => { mostra(q, t > TA + .7); tr(q, `translate(${f(7 * Math.sin(T * 1.3 + i * 2.2))} ${f(1.6 * Math.sin(T * 2 + i))})`); });
    // o morro brota e o creme desce por ele
    const mo = ass(t - TR, 9, .4), mi = 1 + (1 - mo) * .34; mostra(mor, t > TR); tr(mor, `translate(80 -238) scale(${esc(lim(mi, .7, 1.3))} ${esc(mo)}) translate(-80 238)`); const d1 = lim((t - TD + .12) / .16), d2 = lim((t - TD - .42) / .2); mostra(fio2, d1 > 0 && d2 < 1); if (d1 > 0 && d2 < 1) { const a = entre(B.t - 60, -430, d2 * d2), b = entre(B.t - 60, -430, d1 * d1), x = 118 + 4 * Math.sin(t * 15), w = 17; fio2.setAttribute('d', suave([[x - w, a], [x - w * .8, (a + b) / 2], [x - w - 8 * d1, b], [x, b + 12], [x + w + 8 * d1, b], [x + w * .8, (a + b) / 2], [x + w, a]], true, .8)); }
    const de = suaviza((t - TD) / .85); jd.abre(frente(-90, 190, -480, -462 + 345 * de, 8));
    CASA.forEach(({ q, x, y }, i) => { const v = ass(t - TH - i * .11, 12, .42); mostra(q, v > 0); tr(q, `translate(${x} ${y}) scale(${esc(1 + (1 - v) * .3)} ${esc(v)})`); }); cqs.forEach(({ fora, q, cp, h }, i) => { const v = ass(t - TH - .2 - i * .13, 11, .4); mostra(fora, v > 0); tr(q, `scale(${esc(v)}) rotate(${f(12 * (1 - v) + 1.5 * Math.sin(T * 1.1 + i * 1.7) + 4 * lufa)})`); tr(cp, `translate(48 ${-h}) rotate(${f(4 * Math.sin(T * 1.5 + i * 2) + lufa * (6 + 3 * Math.sin(T * 9 + i)))})`); });
    const so = ass(t - TB - .1, 3.6, .8); mostra(sol, t > TM + .35); tr(sol, B.pc ? `translate(${f(entre(-60, -212, lim(so)) - 12 * m)} ${f(entre(110, -338, so))})` : `translate(${f(entre(120, 236, lim(so)))} ${f(entre(110, -318, so))})`); tr(solG, `rotate(${f(T * 5)})`); nu.forEach((q, i) => { mostra(q, B.pc && !B.P.baixo && i === 3 && B.P.chao - 545 * B.s > 84 /* só quando cabe inteira abaixo do menu */); tr(q, `translate(${f((i % 2 ? 1 : -1) * 700 * (1 - ass(t - 1 - i * .1, 4, .9)) + 18 * Math.sin(T * .22 + i * 2) - (14 + 5 * i) * m - (B.pc ? 0 : 300))} 0)`); });
    // café, salgado e a fatia
    if (H) [caf, cafS, sal, pra].forEach((q, i) => mostra(q, t > (i < 3 ? TK : TF - .42))); const ca = ass(t - TK, 7, .78), frea = pend(t, TK + .22, 1, 12, 4.5); const cx = f(CAFE[0] + 13 * m), cy = f(entre(B.b + (historia ? 330 : 190), CAFE[1], ca)), ck = f(CAFE[2] + .16 * (1 - lim(ca))); tr(caf, `translate(${cx} ${cy}) scale(${ck})`); tr(cafS, `translate(${cx} ${cy}) scale(${ck})`); tr(cafq, `rotate(${f(-3 * frea)})`); vap(T, historia ? 0 : suaviza((t - TK - .5) / .8));
    const sa = ass(t - TK - .14, 7, .78), fr = pend(t, TK + .36, 1, 13, 4.5); tr(sal, `translate(${f(entre(pc ? SAL[0] : B.d + 260, SAL[0], sa) + 5 * m)} ${f(entre(pc ? B.b + (historia ? 300 : 170) : SAL[1], SAL[1], sa))})`); tr(cox, `rotate(${f(-5 * fr)} -34 2)`); tr(cx2, `rotate(${f(-7 * fr)} 44 8)`);
    const pr = ass(t - TF + .42, 8, .74); tr(pra, `translate(${f(POSF[0] + 6 * m)} ${f(entre(B.b + 120, POSF[1], pr))}) scale(${KF} ${(KF * (1 - .12 * pend(t, TF + .5, 1, 15, 7))).toFixed(3)})`);
    const u = lim((t - TF) / .52), [x, y] = curva([[-104, -98], [pc ? -190 : -150, pc ? -262 : -330], [pc ? -326 : -60, pc ? -190 : -300], [POSF[0] + 2 + 6 * m, POSF[1] - 10]], u), sq = pend(t, TF + .52, .16, 15, 6), kf = entre(.62, KF, suaviza(u * 1.5)), gf = -24 * Math.sin(3.1416 * u); if (!historia) mostra(cor, u > 0); mostra(fat, u > 0); tr(fat, `translate(${f(x)} ${f(y)}) rotate(${f(gf)}) scale(${esc(kf * (1 + sq))} ${esc(kf * (1 - sq))})`);
    // a jangada navega no bolo e vai embora com a fatia
    const jv = ass(t - TM2, 6, .8), a = gf * .01745, px = 20 * kf, py = -112 * kf * (1 - sq); mostra(jan, t > TM2 && !(H && t > H.D[0] + .42)); if (u <= 0 || historia) tr(jan, `translate(${f(entre(-216, -112, lim(jv, 0, 1.1)) - 4 * m)} ${f(-262 + 2.4 * Math.sin(T * 1.9))}) scale(${esc(lim(jv * 1.4) * .86)})`); else tr(jan, `translate(${f(x + px * Math.cos(a) - py * Math.sin(a) + (t > TF + .6 ? 3 * Math.sin(T * .9) : 0))} ${f(y + px * Math.sin(a) + py * Math.cos(a) + 1.6 * Math.sin(T * 1.9) - 26 * pulso(t, TF + .5, TF + .62, TF + .64, TF + .8))}) scale(${esc(entre(.86, 1, u))})`); tr(jaq, `rotate(${f(gf * .5 + 3.4 * Math.sin(T * 1.6) + 5 * lufa + 9 * pend(t, TF + .52, 1, 10, 3.2))} 0 6)`);
    tr(ebG, `translate(${POSF[0]} ${POSF[1] - 50})`); EB((t - TF - .48) / .5); if (!historia) fest(t - TF - .46, POSF[0], POSF[1] - 70, 225, 1.3, .3); else H.render(t, T, { fest, sol, CEUS, nu, mesa, tampaSobe: m });
  }
  return { V: M.V, B, tamanho: M.tamanho, render, DUR: H ? H.DUR : 6, ...(H && { marcos: H.marcos, ceu: H.ceu }), fora: () => [cam.querySelector('path'), g.querySelector('path'), mesa, barra, ...nu] }; // fora = o que a página já desenha (céu e mesa) ou mora na tela: não entra na imagem parada
}
