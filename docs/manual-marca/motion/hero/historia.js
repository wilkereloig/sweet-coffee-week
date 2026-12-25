// Versão A, na rolagem: o que acontece depois de Natal servida. Quatro momentos, um por frase; `marcos` = até onde a cena vai em cada um.
//   1 "O festival que põe Natal à mesa."       a cidade em cima do bolo (servida.js)
//   2 "A cada edição, um tema."                a tampa cai e sobe três vezes: Books, Contos de Fadas e Movies, cada um com o seu céu
//   3 "As casas criam um combo só para ele."   a claquete bate; a fatia, as coxinhas e o café gelado chegam no tema
//   4 "E a cidade sai para provar."            o plano abre, anoitece, a cidade sobe atrás da mesa e o combo é provado
async function conta({ jan, base, tudo, bolo, solto, tudoMesa, estrelas, noite, caf, sal, fat, cor, cede, B }) {
  const D = [4.1, 5.55, 7], CAI = .3, TROCA = .4, SOBE = .6, marcos = [3.9, 8.45, 10.9, 14], CLAP = 8.65, TF = 8.95, TK = 9.1, Z0 = 11.05, troca = D.map(d => d + TROCA);
  cor.remove(); bolo.after(jan); // o barco é do bolo: a tampa passa na frente dele
  // os três bolos ficam no lugar da cidade; a tampa entra na frente do bolo e atrás do combo
  const TE = []; for (const fn of [temaLivros, temaCastelo, temaCinema]) { await cede(); const g = G1(bolo), r = fn(g); TE.push({ g, r }); }
  await cede(); const corC = G1(TE[2].g); corte(corC, 'amarelo');
  await cede(); const tampaG = G1(tudoMesa), tq = G1(tampaG); tampaBolo(tq); bolo.parentNode.parentNode.after(tampaG);
  // o combo
  await cede(); const jf = janela(fat, 'M-400 -400H400V400H-400Z'), miolo = G1(jf.g); fatiaCinema(miolo);
  await cede(); const cx = caixaCoxinha(sal); await cede(); const gel = cafeGelado(caf);
  const frente3 = cx[2], jm = janela(frente3, 'M-400 -400H400V400H-400Z'), inteira = [...frente3.children].filter(n => n.tagName === 'g' && n !== jm.g)[0], miolo3 = G1(null); jm.g.append(inteira); forma(miolo3, oval(0, -88, 23, 9), '#FFE3BC'); riscos(miolo3, [[[-12, -90], [-4, -86], [4, -90]], [[2, -86], [10, -90], [16, -87]]], 4, '#E8813A'); frente3.append(miolo3);
  await cede(); const mig = poeira(solto, 14, 5, (q, i) => forma(q, oval(0, 0, 5 + i % 3 * 2, 4 + i % 2 * 2), [DOURADO, 'creme', 'marrom'][i % 3]));
  // a cidade de noite: as duas versões têm as mesmas peças em lugares diferentes
  await cede(); const C = cidade(noite, B.pc); { const r = sorte(17); for (let i = 0; i < 26; i++) forma(estrelas, estrela(-470 + r() * 1150, -740 + r() * 470, 5 + r() * 6, r()), i % 3 ? 'creme' : 'amarelo'); }
  const Y0 = () => B.t + 60, raio = (t, d) => { const u = suaviza((t - d - CAI) / .75); return u * u * B.r * 1.05; };
  const MORDE = [12.35, 13.05];
  return {
    D, TK, TF, marcos, DUR: 14.2, CAFE: [[-268, 74, .92], [246, 156, 1]], SAL: [[276, 78], [-62, 150]],
    // o céu que a página precisa saber: em (x, y), na escala da cena, já passou qual cor?
    ceu(t, x, y) { let c = 'amarelo'; D.forEach((d, i) => { if (raio(t, d) > Math.hypot(x, y + 290)) c = ['ciano', 'laranja', 'roxo'][i]; }); return c; },
    baque: t => D.reduce((a, d) => a + .55 * pend(t, d + CAI, 1, 15, 6), 0),
    render(t, T, { fest, sol, CEUS, nu }) {
      const pc = B.pc, k = D.findLastIndex(d => t >= d), z = suaviza((t - Z0) / 1), halo = suaviza((t - D[0] - CAI) / .6);
      const n = troca.findLastIndex(x => t > x); mostra(tudo, n < 0); mostra(base, n < 0); TE.forEach((o, i) => { const on = i === n; mostra(o.g, on); if (on) { const v = ass(t - D[i] - SOBE - .04, 12, .42); tr(o.g, `translate(0 ${BB}) scale(${esc(1 + (1 - v) * .06)} ${esc(.9 + .1 * v)}) translate(0 ${-BB})`); } });
      // céus: cada tema abre o seu, a partir da tampa
      CEUS.forEach((c, i) => { const r = raio(t, D[i]), cheio = r >= B.r; mostra(c.g, r > 0); c.abre(cheio ? 'M-9999 -9999H9999V9999H-9999Z' : ondas(0, -290, Math.max(1, r), 40, t * .4)); });
      nu.forEach(q => t > D[0] + CAI + .3 && mostra(q, false));
      // a tampa
      const tp = k >= 0 ? t - D[k] : -1, cai = lim(tp / CAI), v = lim((tp - SOBE) / .42); mostra(tampaG, tp > 0 && v < 1); if (tp > 0 && v < 1) { tr(tampaG, `translate(0 ${f(Y0() * (1 - cai * cai + v * v * (1.4 * v - .4)))}) rotate(${f(5 * v * (k % 2 ? -1 : 1))})`); const q = pend(t, D[k] + CAI, 1, 17, 8); tr(tq, `translate(0 -120) scale(${esc(1 + .03 * q)} ${esc(1 - .05 * q)}) translate(0 120)`); }
      if (k >= 0 && t < CLAP) fest(tp - SOBE - .1, 0, -300, 330, 1, .5);
      // o que respira em cada tema
      const L = TE[0].r; if (n === 0) tr(L, `translate(0 ${BT - 104 + f(2 * Math.sin(T * 1.6)) * 1}) scale(1.2) rotate(${f(1.2 * Math.sin(T * 1.2))})`); if (n === 1) tr(TE[1].r.pano, `skewY(${f(7 * Math.sin(T * 3.2))}) scale(${esc(1 + .08 * Math.sin(T * 4.1))} 1)`);
      const M = TE[2].r, bate = t < CLAP ? 0 : pulso(t, CLAP, CLAP + .1, CLAP + .2, CLAP + .5); if (n === 2) { M.barra.setAttribute('transform', `rotate(${f(-15 + 15 * bate)} -116 -50)`); const tb = t - CLAP - .1; M.P.forEach(({ q, x, y }, i) => { const j = tb > 0 && tb < .7 ? Math.abs(Math.sin(tb / .7 * 3.1416)) * (26 + i * 7 % 30) : 0; tr(q, `translate(${x} ${f(y - j)}) rotate(${f(j * (i % 2 ? 1 : -1))})`); }); }
      mostra(corC, t >= TF); if (t >= TF + .4 && t < Z0) fest(t - TF - .46, pc ? -322 : 6, pc ? 70 : 48, 225, 1.3, .3);
      // o plano abre e a cidade sobe
      const e = 1 - (pc ? .3 : .15) * z - (pc ? 0 : .11 * halo); // no celular o plano já abre um pouco nos temas, para o alto do bolo não encostar na frase
      tr(tudoMesa, `translate(${f(z * (pc ? 34 : 0))} ${f(z * (pc ? 34 : 30))}) scale(${esc(e)})`);
      mostra(noite, t > Z0); mostra(estrelas, z > .02); estrelas.setAttribute('opacity', z.toFixed(2)); const linha = B.m + 6;
      if (t > Z0) {
        const sm = ass(t - Z0 - .1, 7, .8); tr(C.mar, `translate(0 ${f(linha + (1 - sm) * 90)})`); C.ondasM.forEach((q, i) => tr(q, `translate(${f(9 * Math.sin(T * 1.1 + i * 2))} 0)`)); const smo = ass(t - Z0 - .2, 6.5, .7); tr(C.mo, `translate(0 ${f(linha + (1 - smo) * 340)})`);
        C.casas.forEach(({ q, x }, i) => { const u = ass(t - Z0 - .4 - i * .09, 9, .5), pula = MORDE.reduce((a, m) => a + Math.max(0, pend(t, m + .12 + i * .06, 34, 9, 3.2)), 0); tr(q, `translate(${x} ${f(linha + (1 - u) * 360 - pula)})`); }); C.cocos.forEach(({ q, x, cp, h }, i) => { const u = ass(t - Z0 - .75 - i * .12, 9, .5); tr(q, `translate(${x} ${f(linha + (1 - u) * 380)}) rotate(${f(1.4 * Math.sin(T * 1.1 + i * 1.7))})`); tr(cp, `translate(48 ${-h}) rotate(${f(4 * Math.sin(T * 1.5 + i * 2))})`); });
      }
      // o sol do começo vira o fundo claro de cada tema e, à noite, a lua
      const S1 = pc ? [-212, -338, 1] : [236, -318, 1], S2 = pc ? [0, -322, 1.72] : [0, -286, 1.2], S4 = pc ? [-330, -452, .56] : [196, -440, .5]; if (t > D[0] + CAI) { const a = S1.map((q, i) => entre(entre(q, S2[i], halo), S4[i], z)); tr(sol, `translate(${f(a[0])} ${f(a[1])}) scale(${esc(a[2])})`); }
      // a cidade prova: duas mordidas e o café que desce
      const m1 = t > MORDE[0] ? 1 : 0, m2 = t > MORDE[1] ? 1 : 0, dente = x => `M${x} -400H400V400H${x}V40C${x + 16} 30 ${x + 18} 4 ${x + 2} -8C${x + 20} -22 ${x + 22} -46 ${x + 4} -58C${x + 18} -72 ${x + 14} -96 ${x} -104Z`; jf.abre(m1 ? dente(m2 ? -14 : -60) : 'M-400 -400H400V400H-400Z'); jm.abre(m2 ? 'M-400 400V-84H-40C-34 -92 -22 -94 -14 -84C-8 -94 8 -94 14 -84C22 -94 34 -92 40 -84H400V400Z' : 'M-400 -400H400V400H-400Z'); mostra(miolo3, m2);
      const PF = pc ? [-322, 140] : [6, 118]; if (t < MORDE[1]) mig(t - MORDE[0], PF[0] - 90, PF[1] - 60, 120, .8, .8); else mig(t - MORDE[1], pc ? -62 : 276, pc ? -10 : -70, 120, .8, .8); gel.nivel(1 - .62 * suaviza((t - 12.1) / 1.6));
    },
  };
}
