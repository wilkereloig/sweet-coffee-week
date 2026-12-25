// Versão A, na rolagem: o que acontece depois de Natal servida. Quatro momentos, um por frase; `marcos` = até onde a cena vai em cada um.
//   1 "O festival que põe Natal à mesa."       a cidade em cima do bolo (servida.js)
//   2 "A cada edição, um tema."                a tampa cai e sobe três vezes: Books, Contos de Fadas e Movies, cada um com o seu céu
//   3 "As casas criam um combo exclusivo."     a claquete bate; chegam, um de cada vez, a fatia, as coxinhas e o café gelado do tema
//   4 "E a cidade sai para provar."            o bolo sai, a cidade sobe de noite e três pessoas pegam o combo da mesa e provam (provam.js)
const HIST = {
  D: [4.1, 5.7, 7.3], TSOL: 1.7, TP: 8.98, TF: 9.4, TS: 10, TK: 10.6, Z0: 11.8, marcos: [3.9, 8.9, 11.6, 16.6], DUR: 16.8,
  CAFE: [[262, 74, .92], [246, 156, 1]], SAL: [[6, 130], [-62, 150]], FATIA: [[-250, 92], [-322, 106]], // [em pé, deitada]
  // o céu que a página precisa saber: em (x, y), na escala da cena, já passou qual cor?
  raio: (t, d, R) => { const u = suaviza((t - d - .3) / .75); return u * u * R * 1.05; },
  ceu(t, x, y, R) { let c = 'amarelo'; HIST.D.forEach((d, i) => { if (HIST.raio(t, d, R) > Math.hypot(x, y + 290)) c = ['ciano', 'laranja', 'roxo'][i]; }); return c; },
};
// Tudo nasce em `obra`, que não aparece, e só vai para o lugar no fim: o primeiro momento já está tocando na tela enquanto isto é montado.
async function conta({ cam, base, tudo, bol, bolo, solto, tudoMesa, estrelas, noite, gente, caf, sal, fat, cede, B }) {
  const { D, TF, Z0 } = HIST, CAI = .3, TROCA = .4, SOBE = .55, CLAP = 9.1, troca = D.map(d => d + TROCA), obra = G1(cam, { opacity: 0 }), novo = () => G1(obra);
  // os três bolos ficam no lugar da cidade; a tampa entra na frente do bolo e atrás do combo
  const TE = []; for (const fn of [temaLivros, temaCastelo, temaCinema]) { await cede(); const g = novo(), r = fn(g); TE.push({ g, r }); }
  await cede(); const corC = G1(TE[2].g); corte(corC, 'amarelo');
  await cede(); const tampaG = novo(), tq = G1(tampaG); tampaBolo(tq);
  // o combo do tema
  await cede(); const fatN = novo(), jf = janela(fatN, 'M-400 -400H400V400H-400Z'), miolo = G1(jf.g); fatiaCinema(miolo);
  await cede(); const salN = novo(), cx = caixaCoxinha(salN), daFrente = [...cx[2].children].find(n => n.tagName === 'g'); await cede(); const cafN = novo(), gel = cafeGelado(cafN);
  // a cidade de noite: as duas versões têm as mesmas peças em lugares diferentes
  await cede(); const cidN = novo(), C = cidade(cidN, B.pc), estN = novo(), noTitulo = G1(estN); { const r = sorte(17); for (let i = 0; i < 26; i++) { const x = -470 + r() * 1150, y = -740 + r() * 470; forma(x < 150 && y < -390 ? noTitulo : estN, estrela(x, y, 5 + r() * 6, r()), i % 3 ? 'creme' : 'amarelo'); } } // em pé, a frase ocupa esse canto do céu
  // quem prova, atrás da mesa; o que salta da mesa para a mão passa na frente dela
  const genN = novo(), saltoN = novo(), G = await provam(genN, saltoN, cede);
  TE.forEach(o => bolo.append(o.g)); bol.after(tampaG); fat.append(fatN); sal.append(salN); caf.append(cafN); noite.append(cidN); estrelas.append(estN); gente.append(genN); solto.append(saltoN); obra.remove();
  const Y0 = () => B.t + 60;
  return {
    baque: t => D.reduce((a, d) => a + .55 * pend(t, d + CAI, 1, 15, 6), 0),
    // no quarto momento o bolo escorrega para o lado e sai da mesa (0 a 1)
    sai: t => { const u = lim((t - Z0) / .7); return u * u; }, tomba: t => -5 * pulso(t, Z0, Z0 + .2, Z0 + .5, Z0 + .7),
    render(t, T, { fest, sol, CEUS, nu, caf, cafS }) {
      const pc = B.pc, k = D.findLastIndex(d => t >= d), z = suaviza((t - Z0) / 1), halo = suaviza((t - D[0] - CAI) / .6);
      const n = troca.findLastIndex(x => t > x); mostra(tudo, n < 0); mostra(base, n < 0); TE.forEach((o, i) => { const on = i === n; mostra(o.g, on); if (on) { const v = ass(t - D[i] - SOBE - .04, 12, .42); tr(o.g, `translate(0 ${BB}) scale(${esc(1 + (1 - v) * .06)} ${esc(.9 + .1 * v)}) translate(0 ${-BB})`); } });
      // céus: cada tema abre o seu, a partir da tampa
      CEUS.forEach((c, i) => { const r = HIST.raio(t, D[i], B.r), cheio = r >= B.r; mostra(c.g, r > 0); c.abre(cheio ? 'M-9999 -9999H9999V9999H-9999Z' : ondas(0, -290, Math.max(1, r), 40, t * .4)); });
      nu.forEach(q => t > D[0] + CAI + .3 && mostra(q, false));
      // a tampa
      const tp = k >= 0 ? t - D[k] : -1, cai = lim(tp / CAI), v = lim((tp - SOBE) / .42); mostra(tampaG, tp > 0 && v < 1); if (tp > 0 && v < 1) { tr(tampaG, `translate(0 ${f(Y0() * (1 - cai * cai + v * v * (1.4 * v - .4)))}) rotate(${f(5 * v * (k % 2 ? -1 : 1))})`); const q = pend(t, D[k] + CAI, 1, 17, 8); tr(tq, `translate(0 -120) scale(${esc(1 + .03 * q)} ${esc(1 - .05 * q)}) translate(0 120)`); }
      if (k >= 0 && t < CLAP) fest(tp - SOBE - .1, 0, -300, 330, 1, .5);
      // o que respira em cada tema
      const L = TE[0].r; if (n === 0) tr(L, `translate(0 ${BT - 104 + f(2 * Math.sin(T * 1.6)) * 1}) scale(1.2) rotate(${f(1.2 * Math.sin(T * 1.2))})`); if (n === 1) tr(TE[1].r.pano, `skewY(${f(7 * Math.sin(T * 3.2))}) scale(${esc(1 + .08 * Math.sin(T * 4.1))} 1)`);
      const M = TE[2].r, bate = t < CLAP ? 0 : pulso(t, CLAP, CLAP + .1, CLAP + .2, CLAP + .5); if (n === 2) { M.barra.setAttribute('transform', `rotate(${f(-15 + 15 * bate)} -116 -50)`); const tb = t - CLAP - .1; M.P.forEach(({ q, x, y }, i) => { const j = tb > 0 && tb < .7 ? Math.abs(Math.sin(tb / .7 * 3.1416)) * (26 + i * 7 % 30) : 0; tr(q, `translate(${x} ${f(y - j)}) rotate(${f(j * (i % 2 ? 1 : -1))})`); }); }
      mostra(corC, t >= TF); if (t >= TF + .4 && t < Z0) fest(t - TF - .46, HIST.FATIA[+pc][0], HIST.FATIA[+pc][1] - 70, 225, 1.3, .3);
      // no celular o plano abre um pouco nos temas, para o alto do bolo não encostar na frase
      const e = 1 - (pc ? 0 : .11 * halo); tr(tudoMesa, `scale(${esc(e)})`);
      mostra(noite, t > Z0); mostra(estrelas, z > .02); mostra(noTitulo, pc); estrelas.setAttribute('opacity', z.toFixed(2)); const linha = B.m + 6;
      if (t > Z0) {
        const MORDE = [G.MORDE];
        const sm = ass(t - Z0 - .1, 7, .8); tr(C.mar, `translate(0 ${f(linha + (1 - sm) * 90)})`); C.ondasM.forEach((q, i) => tr(q, `translate(${f(9 * Math.sin(T * 1.1 + i * 2))} 0)`)); const smo = ass(t - Z0 - .2, 6.5, .7); tr(C.mo, `translate(0 ${f(linha + (1 - smo) * 340)})`);
        C.casas.forEach(({ q, x }, i) => { const u = ass(t - Z0 - .4 - i * .09, 9, .5), pula = MORDE.reduce((a, m) => a + Math.max(0, pend(t, m + .12 + i * .06, 34, 9, 3.2)), 0); tr(q, `translate(${x} ${f(linha + (1 - u) * 360 - pula)})`); }); C.cocos.forEach(({ q, x, cp, h }, i) => { const u = ass(t - Z0 - .75 - i * .12, 9, .5); tr(q, `translate(${x} ${f(linha + (1 - u) * 380)}) rotate(${f(1.4 * Math.sin(T * 1.1 + i * 1.7))})`); tr(cp, `translate(48 ${-h}) rotate(${f(4 * Math.sin(T * 1.5 + i * 2))})`); });
      }
      // o sol do começo vira o fundo claro de cada tema e, à noite, a lua
      const S1 = pc ? [-212, -338, 1] : [236, -318, 1], S2 = pc ? [0, -322, 1.72] : [0, -286, 1.2], S4 = pc ? [-330, -452, .56] : [272, -622, .44]; if (t > D[0] + CAI) { const a = S1.map((q, i) => entre(entre(q, S2[i], halo), S4[i], z)); tr(sol, `translate(${f(a[0])} ${f(a[1])}) scale(${esc(a[2])})`); }
      // a cidade prova: cada um pega o seu da mesa
      mostra(gente, t > G.CHEGA); const u = G.render(t, T, { fatia: HIST.FATIA[+pc], salgado: HIST.SAL[+pc], cafe: HIST.CAFE[+pc], dx: pc ? -36 : 0, dz: pc ? 0 : 28, e });
      jf.abre(u[0] > 0 ? 'M-60 -400H400V400H-60V40C-44 30 -42 4 -58 -8C-40 -22 -38 -46 -56 -58C-42 -72 -46 -96 -60 -104Z' : 'M-400 -400H400V400H-400Z'); mostra(daFrente, u[1] <= 0); mostra(cafS, t > HIST.TK && u[2] <= 0); if (u[2] > 0) mostra(caf, false);
    },
  };
}
