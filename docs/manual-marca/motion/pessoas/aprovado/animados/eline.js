// Eline em movimento (24/12): o desenho aprovado de ../aprovado/eline-coque.js, sem alterar, separado em peças que mexem.
// Ciclo de 7 s sem emenda: olha para nós, leva a xícara perto do rosto, fecha os olhos e sente o café, volta e dá uma piscadela.
// os controles do rosto aprovado: pálpebra, íris, boca e sobrancelha (a ficha de roupas e expressões, pessoas/eline/atriz.js, usa os mesmos)
function rostoEline(P) {
  const tr = (n, v) => n.setAttribute('transform', v);
  // olhos: a pálpebra desce ponto a ponto e o esfumado aparece por baixo dela
  const OLHO = {
    olhoD: { mt: [[418, 474], [430, 449], [448, 432], [474, 423], [506, 427], [534, 443], [552, 460]], mb: [[552, 460], [534, 471], [512, 478], [480, 481], [446, 480], [418, 474]], vt: [[428, 474], [444, 452], [472, 441], [504, 442], [528, 460]], vb: [[528, 460], [510, 474], [478, 478], [448, 478], [428, 474]] },
    olhoE: { mt: [[240, 456], [254, 438], [282, 432], [308, 440], [328, 460], [335, 482]], mb: [[335, 482], [308, 490], [276, 490], [256, 474], [240, 456]], vt: [[261, 468], [274, 452], [294, 448], [314, 456], [330, 480]], vb: [[330, 480], [306, 485], [280, 484], [261, 468]] },
  };
  const naLinha = (L, x) => { const S = L.slice().sort((a, b) => a[0] - b[0]); if (x <= S[0][0]) return S[0][1]; for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const k = (x - S[i - 1][0]) / (S[i][0] - S[i - 1][0]); return S[i - 1][1] + (S[i][1] - S[i - 1][1]) * k; } return S.at(-1)[1]; };
  for (const id in OLHO) { const o = OLHO[id], c = P[id].children; Object.assign(o, { massa: c[2], clip: c[3].querySelector('path'), q: c[4], vao: c[4].children[0], teto: c[4].children[2], fios: [...c].slice(5, -1), prega: c[c.length - 1], iris: P[id + 'Iris'] }); o.lado = id === 'olhoD' ? 1 : -1; o.raiz = o.lado > 0 ? [[530, 442], [542, 451]] : [[252, 448]]; const xs = o.mt.map(p => p[0]), a = Math.min(...xs), b = Math.max(...xs); o.arco = x => Math.sin(Math.PI * lim((x - a) / (b - a))); }
  // f = quanto fecha · s = quanto a bochecha empurra a pálpebra de baixo (sorriso)
  const palpebra = (o, fe, s) => { const baixo = (L, x) => naLinha(L, x) - 13 * s * o.arco(x), M = o.mt.map(([x, y]) => [x, y + (baixo(o.mb, x) - 11 * o.arco(x) - y) * fe]), Mb = o.mb.map(([x]) => [x, baixo(o.mb, x) + 1.5 * fe]), V = o.vt.map(([x, y]) => [x, y + (baixo(o.vb, x) - y) * fe]), Vb = o.vb.map(([x]) => [x, baixo(o.vb, x)]); o.massa.setAttribute('d', uneE(M, Mb)); const dv = uneE(V, Vb); o.clip.setAttribute('d', dv); o.vao.setAttribute('d', dv); o.q.style.display = fe > .93 ? 'none' : ''; tr(o.teto, `translate(0 ${f(20 * fe)})`); o.fios.forEach((n, i) => { const [x, y] = o.raiz[i]; tr(n, `translate(0 ${f((baixo(o.mb, x) - 6 * o.arco(x) - y) * fe)}) rotate(${f((i ? 20 : 34) * fe * o.lado)} ${x} ${y})`); }); tr(o.prega, `translate(0 ${f(5 * fe)})`); };
  // boca: o mesmo desenho, com os cantos subindo e abrindo
  const bo = P.boca, bL = bo.children[0], bClip = bo.children[1].querySelector('path'), bc = bo.children[2], bS = bc.children[0], bBri = bc.children[2], bLin = bo.children[3];
  const estica = (L, u) => L.map(([x, y]) => { const d = (x - 378) / 100, k = Math.min(1, d * d); return [x + d * 13 * u, y - (d > 0 ? 17 : 11) * k * u + 3.5 * (1 - k) * u]; });
  const boca = u => { const e = L => estica(L, u), d = uneE(e([[307, 661], [316, 650], [332, 646], [350, 650], [370, 646], [404, 650], [442, 654], [474, 654]]), e([[474, 654], [456, 684], [418, 709], [380, 722], [344, 716], [320, 698], [313, 676], [307, 661]])); bL.setAttribute('d', d); bClip.setAttribute('d', d); bS.setAttribute('d', uneE([[290, 620], [500, 620]], [[500, 620], ...e([[474, 655], [446, 671], [404, 677], [364, 679], [338, 675], [307, 661]])], [[290, 650], [290, 620]])); const t = el(null, 'g'), l = pincel(t, e([[308, 661], [338, 675], [364, 679], [404, 677], [446, 670], [480, 652]]), 5, '#4A1420', { ini: .5, fim: .3, pico: .4 }); bLin.setAttribute('d', l.getAttribute('d')); tr(bBri, `translate(0 ${f(3 * u)})`); };
  const covinha = P.pinta.previousElementSibling, queixo = P.pinta.nextElementSibling, [sD, sE] = P.sobrancelhas.children;
  return { OLHO, palpebra, boca, bo, covinha, queixo, sD, sE };
}
function elineViva(svg) {
  const P = elineCoque(svg), DUR = 7, G = P.xicara.parentNode, tr = (n, v) => n.setAttribute('transform', v), n2 = v => v.toFixed(2);
  const antes = (alvo, g = el(null, 'g')) => { alvo.before(g); return g; };
  // corpo (pescoço + blusa), cabeça (coque atrás do pescoço + rosto) e braço (xícara + mão)
  const gCoque = antes(P.coque), gCorpo = antes(P.pescoco), gCab = antes(P.cabeca), vapor = antes(P.xicara), braco = antes(P.xicara); gCoque.append(P.coque); gCorpo.append(P.pescoco, P.blusa); gCab.append(P.cabeca); braco.append(P.xicara, P.mao);
  // mão com o antebraço inteiro: o aprovado terminava na borda do quadro
  const somX = P.blusa.children[P.blusa.children.length - 3], velha = P.blusa.lastElementChild, dB = P.blusa.querySelector('clipPath path').getAttribute('d'); velha.remove(); let somM, ma = P.mao;
  naEscala(.78125, () => {
    const dM = uneE([[172, 1580], [206, 1430], [240, 1300], [286, 1204], [288, 1140], [296, 1076], [312, 1040], [346, 1026], [400, 1019], [448, 1027], [482, 1044], [488, 1056], [470, 1068]], [[470, 1068], [496, 1082], [502, 1096], [472, 1110]], [[472, 1110], [492, 1122], [496, 1136], [466, 1149]], [[466, 1149], [476, 1158], [474, 1171], [444, 1183], [410, 1185], [380, 1187]], [[380, 1187], [380, 1218], [366, 1254], [354, 1306], [348, 1430], [356, 1580]], [[356, 1580], [172, 1580]]);
    const q = recorte(P.blusa, dB); somM = el(q, 'g'); projeta(somM, 'M0 850H1000V1700H0Z', dM, [10, 8], TOM.roxo, { borra: 14, k: .8 });
    const unhas = [...ma.children].slice(-4); ma.replaceChildren(); corpo(ma, dM, PE.b, PE.s, [8, -9], { k: .75 }); const cM = recorte(ma, dM); forma(cM, uneE([[336, 1202], [362, 1192], [392, 1184]], [[392, 1184], [392, 1230], [366, 1244]], [[366, 1244], [360, 1216], [336, 1202]]), '#C4773F');
    [[[354, 1063], [400, 1054], [440, 1060], [474, 1070]], [[354, 1106], [400, 1097], [440, 1102], [476, 1112]], [[356, 1148], [400, 1140], [436, 1144], [470, 1151]]].forEach((p, i) => { pincel(cM, p, 7, '#A85F31', { pico: .4, ini: .6 }); mancha(cM, 420, 1078 + i * 42, 40, 9, PE.s, .6); mancha(cM, 330, 1056 + i * 42, 26, 14, PE.l, .6); }); ma.append(...unhas);
  });
  const sX = somX.firstElementChild;
  const { OLHO, palpebra, boca, bo, covinha, queixo, sD, sE } = rostoEline(P);
  // tempo
  const ass = (t, w = 7, z = .7) => t <= 0 ? 0 : massa(t, w, z), pulso = (t, a, b, c, d) => rampa(t, a, b) * (1 - rampa(t, c, d)), volta = t => (t % DUR + DUR) % DUR, pisca = (t, a) => 1 - Math.min(1, Math.abs(t - a) / .1);
  // xícara: sobe até perto do rosto, desce um pouco, faz um brinde pequeno na piscadela e assenta
  const ergue = t => { t = volta(t); return -.05 * pulso(t, .95, 1.15, 1.18, 1.34) + ass(t - 1.2, 5, .8) - .62 * ass(t - 3.12, 5.6, .74) + .14 * pulso(t, 3.98, 4.18, 4.5, 4.9) - .38 * ass(t - 4.9, 5, .8); };
  const baixa = t => { t = volta(t); return ass(t - 1.02, 5, .82) - ass(t - 3, 6.4, .68); }, tomba = t => { t = volta(t); return ass(t - 3.86, 9, .62) - ass(t - 4.62, 6, .8); };
  function pinta(T) {
    const t = volta(T), U = ergue(t), N = baixa(t), W = tomba(t), ar = Math.sin(t / DUR * 4 * Math.PI), insp = pulso(t, 1.75, 2.6, 2.75, 3.3), giro = q => -5.2 * baixa(q) + 3.6 * tomba(q) - 1.3 * pulso(volta(q), 2, 2.7, 2.8, 3.1) * -1, H = giro(t), atraso = giro(t) - giro(t - .11), sobe = -1.5 * ar - 8 * insp;
    tr(gCorpo, `translate(0 ${f(sobe)})`); const cab = `translate(${f(-7 * N)} ${f(9 * N + sobe * .9)}) rotate(${n2(H)} 520 735)`; tr(gCab, cab); tr(gCoque, cab); tr(P.pescoco, `rotate(${n2(H * .5)} 520 910)`);
    [[P.argolaD, 709, 610], [P.argolaE, 304, 626]].forEach(([n, x, y]) => { const s = giro(t - .16) - giro(t - .34); tr(n, `rotate(${n2(-H * .8 - atraso * 2.2 + s * 1.6)} ${x} ${y})`); });
    // rosto: os traços andam um pouco mais que o contorno quando ela baixa a cabeça
    const S = .55 * pulso(t, 1.7, 2.3, 3, 3.3) + pulso(t, 3.15, 3.5, 4.9, 5.4) * (.85 + .15 * W), pD = Math.max(pisca(t, .55), pisca(t, 5.95), 0), dorme = pulso(t, 1.72, 1.98, 3.02, 3.24), meia = .34 * pulso(t, 1, 1.3, 1.9, 2), wink = pulso(t, 3.96, 4.08, 4.42, 4.6);
    const dx = -4 * N - 2 * W, dy = 7 * N - 2 * W, face = (n, a = 1, x = 0, y = 0, r = '') => tr(n, `translate(${f(dx * a + x)} ${f(dy * a + y)})${r}`);
    palpebra(OLHO.olhoD, Math.max(pD, dorme, meia, wink), Math.max(.25 * S, .9 * wink)); palpebra(OLHO.olhoE, Math.max(pD, dorme, meia, .12 * wink), .25 * S + .2 * wink);
    const olha = pulso(t, .98, 1.2, 3.02, 3.2); for (const id in OLHO) { face(P[id]); tr(OLHO[id].iris, `translate(${f(-3 * olha)} ${f(8 * olha)})`); }
    face(P.nariz, 1.35); boca(S); face(bo, 1.1); face(P.pinta, 1.1, 3 * S, -4 * S); face(covinha, 1, 5 * S, -6 * S); face(queixo, 1, 0, 2 * S);
    const ab = pulso(t, 3.2, 3.5, 3.9, 4.05), rx = -4 * dorme; tr(sD, `translate(${f(dx)} ${f(dy - 9 * ab + 7 * wink - rx)}) rotate(${n2(2.5 * dorme)} 480 405)`); tr(sE, `translate(${f(dx)} ${f(dy - 9 * ab - 8 * wink - rx)}) rotate(${n2(-3 * dorme)} 280 412)`);
    // braço: gira no cotovelo, fora do quadro; a sombra na blusa vai junto
    const vU = U - ergue(t - .07), A = `translate(${f(-44 * U)} ${f(-150 * U + sobe * .5)}) rotate(${n2(-3.5 * U + vU * 5)} 300 1500)`; tr(braco, A); tr(sX, A); tr(somM, A);
    vapor.replaceChildren(); const puxa = insp; [[438, 0, 150], [480, 2.2, 190], [526, 4.1, 140]].forEach(([x, fa, alt], j) => { const pts = []; for (let i = 0; i <= 7; i++) { const v = i / 7, U2 = ergue(t - v * .3); pts.push([x - 44 * U2 - 58 * puxa * v * v + Math.sin(v * 5.2 - t / DUR * 2 * Math.PI * 5 + fa) * (4 + 14 * v), 984 - 150 * (U + (U2 - U) * .35) + sobe * .5 - alt * v * (1 - .1 * puxa)]); } pincel(vapor, pts, 13 - j, '#FFF6EA', { pico: .35, ini: .1, fim: .05, at: { opacity: (.66 + .14 * Math.sin(t / DUR * 6 * Math.PI + fa)).toFixed(2) } }); });
  }
  return { pinta, DUR, P };
}
