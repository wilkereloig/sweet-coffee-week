/* A boca da Eline, desenhada a cada quadro. Três desenhos, ponto por ponto: a boca fechada (conferida na foto em três quartos), o sorriso
   entreaberto, que é o jeito dela o tempo todo ("Sorriso 2", Wilker, 29/12), e a risada (conferida na foto em que ela ri).
   Sorrir, falar e rir é ir de um ao outro, sem trocar de imagem.
   Unidades: as da foto em três quartos (1086 × 1448). */
window.Boca = (() => {
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, seno = u => Math.sin(Math.PI * lim(u));
  const COR = { b: '#CB5B63', s: '#A33D4C', l: '#F0A8A4', fio: '#5A1A28', luz: '#C2545F', fundo: '#4A1420', dente: '#FFF6EA', lingua: '#B9505B' };
  // de canto a canto, oito pontos: beira de cima, linha do meio e beira de baixo
  const CIMA = [[307, 661], [315, 651], [329, 646], [346, 651], [365, 646], [402, 649], [442, 654], [474, 655]], MEIO = [[307, 661], [322, 670], [343, 677.5], [366, 679], [398, 677], [430, 672], [455, 664], [474, 655]], BAIXO = [[307, 661], [313, 678], [323, 700], [347, 716], [383, 717], [421, 703], [453, 681], [474, 655]];
  // o sorriso aberto: o lábio de cima afina, o de baixo acompanha a curva dos dentes com a espessura igual
  const RI = { cima: [[295, 652], [309, 646], [325, 643.5], [343, 647.5], [362, 644], [404, 642], [450, 640], [493, 634]], meio: [[295, 652], [311, 660], [332, 665], [358, 666.5], [397, 663.5], [435, 656], [467, 646], [493, 634]], dentro: [[295, 652], [306, 675], [327, 693], [356, 702.5], [398, 699.5], [438, 682.5], [471, 660], [493, 634]], baixo: [[295, 652], [300, 681], [316, 708], [346, 727], [392, 727], [438, 708], [473, 677], [493, 634]] };
  // o sorriso de sempre: a boca entreaberta, com uma faixa lisa de dentes
  const LEVE = { cima: [[302, 655], [313, 649], [328, 646], [345, 650], [363, 646.5], [403, 646.5], [446, 646], [485, 641]], meio: [[302, 655], [317, 663], [338, 668.5], [363, 670], [398, 668], [433, 661], [462, 652], [485, 641]], dentro: [[302, 655], [314, 670], [335, 681.5], [362, 686.5], [398, 684], [434, 673.5], [463, 658.5], [485, 641]], baixo: [[302, 655], [309, 677], [323, 699], [349, 715], [388, 716], [428, 701], [462, 674], [485, 641]] };
  // onde um dente encontra o outro, de 0 (canto de lá) a 1 (canto de cá); a fileira some aos poucos nos dois cantos, sem corte reto
  const DENTES = [.04, .12, .22, .34, .46, .57, .66, .74, .81, .87, .94], some = t => Math.sqrt(lim((.945 - t) / .2)) * Math.sqrt(lim((t - .01) / .12));
  let G; const passa = (P, abre) => { abre ? G.moveTo(...P[0]) : G.lineTo(...P[0]); for (let i = 0; i < P.length - 1; i++) { const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c; G.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); } };
  const caminho = (...L) => { G.beginPath(); L.forEach((P, i) => passa(P, !i)); G.closePath(); }, cheio = (cor, ...L) => { G.fillStyle = cor; caminho(...L); G.fill(); }, volta = P => [...P].reverse();
  const fio = (P, w, cor, perfil = seno, al = 1) => { const A = [], B = [], n = P.length - 1; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], h = Math.hypot(dx, dy) || 1, t = w * perfil(i / n) / 2 + .2; A.push([p[0] - dy / h * t, p[1] + dx / h * t]); B.unshift([p[0] + dy / h * t, p[1] - dx / h * t]); }); G.globalAlpha = al; cheio(cor, A, B); G.globalAlpha = 1; };
  // o ponto da curva em t (0 a 1)
  const em = (P, t) => { const n = P.length - 1, i = Math.min(n - 1, Math.floor(t * n)), k = t * n - i, a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c; return [0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k * k + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k * k * k)); };
  // na fala, quanto o lábio de baixo desce em cada ponto: nada nos cantos, tudo no meio
  const VAO = 40, desce = (x, a) => VAO * a * lim(1 - ((x - 384) / 92) ** 2) ** .62;
  // quanto a abertura é riso (dentes à vista) e quanto é fala
  const parte = (sorri, abre, bico) => { const a = lim(abre), k = lim(sorri) * (1 - bico), q = lim(a / .6); return [k * q * (2 - q) , a * (1 - k)]; };
  // sorri: -1 a 1 · abre: 0 a 1 · bico: 0 a 1 (o, u) · lado: puxa a boca para um lado · leve: 0 (lábios juntos) a 1 (o sorriso de sempre)
  function desenha(g, { sorri = 0, abre = 0, bico = 0, lado = 0, leve = 0, soBoca = false }) {
    G = g; G.lineCap = G.lineJoin = 'round'; const u = sorri * (1 - bico * .7), a = lim(abre), k = lim(sorri), [r, f] = parte(sorri, abre, bico), l = lim(leve) * (1 - lim(bico)), R = Math.max(r, l), sai = 6 * (k - .55) * l;
    // fechada, o sorriso levanta os cantos e abre um pouco a boca para os lados; o bico junta os cantos e arredonda
    const e = (P, n, d) => P.map(([x, y], i) => { const c = (x - 378) / 100, q = Math.min(1, c * c), S = LEVE[n][i], T = RI[n][i], X = mix(mix(x + c * 13 * u, S[0] + c * sai, l), T[0], r), Y = mix(mix(y - (c > 0 ? 13 : 10) * q * u + 3 * (1 - q) * u, S[1] - q * sai * .8, l), T[1], r) + d(x); return [378 + (X - 378) * (1 - .3 * bico) + lado, Y + bico * q * 7]; }), nada = () => 0;
    const cima = e(CIMA, 'cima', nada), meio = e(MEIO, 'meio', nada), dentro = e(MEIO, 'dentro', x => desce(x, f)), baixo = e(BAIXO, 'baixo', x => desce(x, f) + 2 * bico);
    cheio(COR.b, cima, volta(baixo)); G.save(); caminho(cima, volta(baixo)); G.clip();
    // a sombra embaixo do lábio, em faixas que se desmancham
    const fino = mix(1, .72, R); [[0, .3], [5, .3], [10, .28]].forEach(([d, al]) => { G.globalAlpha = al; cheio(COR.s, baixo.map(([x, y]) => [x, y + 12]), volta(baixo.map(([x, y], i) => [x, y - (13 - d) * fino * seno((i + .4) / 7.8)]))); }); G.globalAlpha = 1;
    cheio(COR.s, cima.map(([x, y]) => [x, y - 14]), volta(meio)); [[13, .22], [8, .3], [4, .3]].forEach(([w, al]) => fio([.24, .36, .48, .6, .72, .84].map(t => { const c = em(cima, t), d = em(meio, t); return [mix(c[0], d[0], .42), mix(c[1], d[1], .42)]; }), w, COR.luz, seno, al)); G.restore();
    const vao = dentro[3][1] - meio[3][1];
    if (vao > .8) {
      G.save(); caminho(meio, volta(dentro)); G.clip(); G.fillStyle = COR.fundo; G.fillRect(240, 600, 320, 200); const fala = lim((1 - r) * (1 - l) * 2 - .5); if (vao > 17 && fala > 0) { G.globalAlpha = fala; G.fillStyle = COR.lingua; G.beginPath(); G.ellipse(dentro[3][0] + 10, dentro[3][1] + 7, 48 * (1 - .3 * bico), 6 + vao * .24, 0, 0, 7); G.fill(); G.globalAlpha = 1; }
      // os dentes: uma fileira só, que acompanha a curva do sorriso e some no canto da boca
      const teto = mix(mix(12 * (1 - .55 * bico), 13.5, l), 30, r), parteDe = mix(mix(.66, .8, l), .84, r), pe = t => { const c = em(meio, t), d = em(dentro, t), q = some(t); return [mix(c[0], d[0], .5), c[1] - 3 * (1 - q) + Math.min(teto, (d[1] - c[1]) * parteDe) * q]; }, onda = lim(vao / 26) * .5, n = DENTES.length - 1;
      G.beginPath(); DENTES.forEach((t, i) => { const [x, y] = em(meio, t); G[i ? 'lineTo' : 'moveTo'](x, y - 5); }); for (let i = n; i > 0; i--) { const A = pe(DENTES[i]), B = pe(DENTES[i - 1]), M = pe((DENTES[i] + DENTES[i - 1]) / 2); G.lineTo(A[0], A[1] - 1.7 * onda); G.quadraticCurveTo(2 * M[0] - (A[0] + B[0]) / 2, 2 * M[1] - (A[1] + B[1]) / 2 + 1.6 * onda, B[0], B[1] - 1.7 * onda); } G.closePath(); G.fillStyle = COR.dente; G.fill(); G.clip();
      // a sombra do lábio de cima sobre os dentes e o fundo da boca nos cantos
      G.globalAlpha = .15; cheio(COR.fundo, meio.map(([x, y]) => [x, y - 5]), volta(meio.map(([x, y], i) => [x, y + (i && i < 7 ? 4 : 0)])));
      const x0 = em(meio, .07)[0], x1 = em(meio, .88)[0], L = G.createLinearGradient(x0, 0, x1, 0); L.addColorStop(0, 'rgba(122,58,48,.4)'); L.addColorStop(.14, 'rgba(122,58,48,0)'); L.addColorStop(.6, 'rgba(122,58,48,0)'); L.addColorStop(1, 'rgba(122,58,48,.62)'); G.globalAlpha = lim(vao / 14); G.fillStyle = L; G.fillRect(240, 600, 320, 200); G.globalAlpha = 1; G.restore();
    }
    fio([[meio[0][0] + 1, meio[0][1]], ...meio.slice(1, -1), [meio[7][0] + 3, meio[7][1] - 1]], mix(5, 2.8, lim(vao / 12)), COR.fio, q => .3 + .7 * seno(q));
    if (vao > 3) fio(dentro.slice(1, -1), 2.4, '#8E3340', seno, .6);
    // o brilho acompanha o meio do lábio de baixo
    fio([.36, .45, .54, .63].map(t => { const c = em(dentro, t), d = em(baixo, t); return [mix(c[0], d[0], .4), mix(c[1], d[1], .43)]; }), mix(8, 6.5, R), COR.l, seno, .75);
    // a dobra da bochecha e a pinta sobem com o sorriso e a dobra se alonga; a do queixo desce com a boca
    if (soBoca) return; // nas cenas do site, dobra, pinta e queixo são os do desenho aprovado
    const dx = 4 * u + 7 * R + lado * .4, dy = -5 * u + 4 * f, z = lim(k * .5 + R * .7); fio([[mix(470, 452, z), mix(612, 598, z)], [mix(486, 478, z), mix(624, 612, z)], [493, 634], [495, 652], [486, 670]].map(([x, y]) => [x + dx, y + dy]), 6, '#C27A45', q => seno(.08 + q * .87), .7 + .25 * k);
    G.fillStyle = '#4A1F10'; G.beginPath(); G.arc(430 + dx * .5, 634 + dy * .8 - 3 * R, 5, 0, 7); G.fill(); const q = queixo(abre, sorri, bico, leve) * .9; fio([[352, 742], [378, 748], [408, 740]].map(([x, y]) => [x + lado * .3, y + q]), 5, '#CF8950');
  }
  // quanto o queixo desce, nas unidades da foto
  const queixo = (abre, sorri = 0, bico = 0, leve = 0) => { const [r, f] = parte(sorri, abre, bico); return VAO * f * .62 + 9 * r + 7 * lim(leve) * (1 - lim(bico)) * (1 - r); };
  return { desenha, queixo };
})();
