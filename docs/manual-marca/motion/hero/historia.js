// Versão A, na rolagem: o que acontece depois de Natal servida. Três cenários, um por frase, três rolagens (Wilker, 25/12: "ficou muita rolagem…
// simplificar em três momentos… você recria o cenário"); `marcos` = até onde a cena vai em cada um.
//   1 "O festival que põe Natal à mesa."       dia, céu amarelo: a cidade em cima do bolo (servida.js)
//   2 "A cada tema, um combo exclusivo."       a tampa cai e a sala vira um cinema: cortina laranja, o bolo do tema, a claquete bate e chegam a fatia, as coxinhas e o café gelado
//   3 "E a cidade sai para provar."            a cortina sobe e a cidade está lá, de noite; três pessoas pegam o combo da mesa e provam (provam.js)
const HIST = {
  D: 4.1, TSOL: 1.7, TP: 5.06, TF: 5.48, TS: 6.05, TK: 6.6, Z0: 7.9, marcos: [3.9, 7.7, 12.7], DUR: 12.9,
  CAFE: [[262, 74, .92], [246, 156, 1]], SAL: [[6, 130], [-62, 150]], FATIA: [[-250, 92], [-322, 106]], // [em pé, deitada]
  raio: (t, d, R) => { const u = suaviza((t - d - .3) / .75); return u * u * R * 1.05; }, sobe: (t, R) => { const u = lim((t - HIST.Z0) / .95); return R * 1.15 * u * u * (3 - 2 * u); },
  // o céu que a página precisa saber: em (x, y), na escala da cena, qual cor está atrás do texto agora?
  ceu: (t, x, y, R) => t > HIST.Z0 && HIST.sobe(t, R) > PANO - y ? 'roxo' : HIST.raio(t, HIST.D, R) > Math.hypot(x, y + 290) ? 'laranja' : 'amarelo',
};
// Tudo nasce em `obra`, que não aparece, e só vai para o lugar no fim: o primeiro momento já está tocando na tela enquanto isto é montado.
async function conta({ cam, base, tudo, bol, bolo, solto, tudoMesa, estrelas, noite, gente, caf, sal, fat, cede, B, CEUS }) {
  const { D, TF, Z0 } = HIST, LUA = [-392, -506], CAI = .3, TROCA = .4, SOBE = .55, CLAP = 5.25, A = Z0 - 11.8, /* provam.js conta o tempo dele a partir de 11,8 */ obra = G1(cam, { opacity: 0 }), novo = () => G1(obra);
  // a sala de cinema: o pano com a barra de franja e a bambolina, que mora no alto da tela
  await cede(); const panoN = novo(); cortina(panoN); await cede(); const bocaG = novo(); bocaDeCena(G1(bocaG)); await cede(); const bamb = novo(), bolas = bambolina(bamb);
  // céu que já cobre tudo não precisa de recorte: recortar a tela inteira a cada quadro pesa
  const furo = CEUS[1].g.getAttribute('clip-path'), semFuro = (g, sim) => sim ? g.removeAttribute('clip-path') : g.setAttribute('clip-path', furo); CEUS[0].g.removeAttribute('clip-path');
  // o bolo do tema fica no lugar da cidade; a tampa entra na frente do bolo e atrás do combo
  await cede(); const cineG = novo(), M = temaCinema(cineG);
  await cede(); const corC = G1(cineG); corte(corC, 'amarelo');
  await cede(); const confA = novo(), confG = novo(), chuva = confete(confA, confG, 46, 12); const tampaG = novo(), tq = G1(tampaG); tampaBolo(tq);
  // o combo do tema
  await cede(); const fatN = novo(), jf = janela(fatN, 'M-400 -400H400V400H-400Z'), miolo = G1(jf.g); fatiaCinema(miolo);
  await cede(); const salN = novo(), cx = caixaCoxinha(salN), daFrente = [...cx[2].children].find(n => n.tagName === 'g'); await cede(); const cafN = novo(), gel = cafeGelado(cafN);
  // a cidade de noite: as duas versões têm as mesmas peças em lugares diferentes
  await cede(); const cidN = novo(), C = cidade(cidN, B.pc); C.jan = G1(C.barco); naEscala(.62, () => jangada(G1(C.jan, { transform: 'scale(.62)' }))); const luaG = novo(), luaA = luzOndas(luaG, LUZ_NOITE); const estN = novo(), noTitulo = G1(estN); { const r = sorte(17); for (let i = 0; i < 26; i++) { const x = -470 + r() * 1150, y = -740 + r() * 470; if (B.pc && y < B.t + 24 / B.s) continue; /* cortada pela borda */ forma(x < 150 && y < -390 ? noTitulo : estN, estrela(x, y, 5 + r() * 6, r()), i % 3 ? 'creme' : 'amarelo'); } } // em pé, a frase ocupa esse canto do céu
  // quem prova, atrás da mesa; o que salta da mesa para a mão passa na frente dela
  const genN = novo(), saltoN = novo(), G = await provam(genN, saltoN, cede);
  CEUS[1].g.replaceChildren(...panoN.children); /* soltos: são só quatro traços de cor cheia, pintar na hora é mais leve que uma figura do tamanho da tela */ CEUS[1].g.append(bocaG); CEUS[1].g.after(bamb); bolo.append(cineG); bol.before(confA); bol.after(confG, tampaG); fat.append(fatN); sal.append(salN); caf.append(cafN); noite.append(cidN); estrelas.append(luaG, estN); gente.append(genN); solto.append(saltoN); obra.remove();
  const Y0 = () => B.t + 60;
  return {
    baque: t => .55 * pend(t, D + CAI, 1, 15, 6),
    // no terceiro momento o bolo escorrega para o lado e sai da mesa (0 a 1)
    some: t => suaviza((t - D - .1) / .5), cobre: t => HIST.raio(t, D, B.r) >= B.r,
    sai: t => { const u = lim((t - Z0) / .7); return u * u; }, tomba: t => -5 * pulso(t, Z0, Z0 + .2, Z0 + .5, Z0 + .7),
    render(t, T, { sol, face, conta3, caf, cafS }) {
      const pc = B.pc, z = suaviza((t - Z0) / 1), halo = suaviza((t - D - CAI) / .6), R = B.r;
      const cine = t > D + TROCA; mostra(tudo, !cine); mostra(base, !cine); mostra(cineG, cine); if (cine) { const v = ass(t - D - SOBE - .04, 12, .42); tr(cineG, `translate(0 ${BB}) scale(${esc(1 + (1 - v) * .06)} ${esc(.9 + .1 * v)}) translate(0 ${-BB})`); const cq = ass(t - D - SOBE - .1, 11, .5); tr(M.cl, `translate(0 ${BT}) scale(${esc(1 + (1 - cq) * .1)} ${esc(.3 + .7 * cq)}) translate(0 ${-BT})`); } // a claquete cresce quando a tampa sobe: ela é mais alta que a tampa
      // o cenário: o pano se abre em volta da tampa e, no fim, sobe; atrás dele já é noite na cidade
      const [cNoite, cPano] = CEUS, r = HIST.raio(t, D, R), alto = t > Z0 ? HIST.sobe(t, R) : 0; mostra(cNoite.g, t > Z0 - .1); mostra(cPano.g, r > 0 && alto < R * 1.14); if (r < R) cPano.abre(ondas(0, -290, Math.max(1, r), 40, t * .4)); semFuro(cPano.g, r >= R); tr(cPano.g, `translate(0 ${f(-alto)})`);
      const vb = ass(t - D - .62, 9, .55), px = 1 / B.s; mostra(bamb, t > D + .62 && alto < R); tr(bamb, `translate(0 ${f(B.t - (1 - vb) * 150 * px - alto * 1.1)}) scale(${esc(px * (pc ? 1 : .8))})`); bolas.forEach((q, i) => { const [x, y] = q.em; tr(q.g, `translate(${x} ${y}) rotate(${f(7 * Math.sin(T * 1.7 + i * .8) + pend(t, D + .8 + .02 * i, 24, 9, 2))})`); });
      // a cortina se abre junto com a tampa; em pé, a boca de cena fica abaixo da frase
      { const v = ass(t - D - .5, 5.6, .72), alt = pc ? 1 : Math.min(1, -((B.P.base + .3 * B.P.f - B.P.chao) / B.s) / 742); mostra(bocaG, r > 0); tr(bocaG, `translate(0 ${PANO}) scale(${esc((.34 + .66 * v) * (pc ? .93 : 1))} ${esc(alt)})`); }
      // o disco troca de rosto: tortinha, tela do projetor (que conta até a claquete bater) e lua
      { const a = suaviza((t - D - CAI - .1) / .3), b = suaviza((t - Z0 - .1) / .5); [1 - a, a * (1 - b), b].forEach((o, i) => { mostra(face[i], o > 0); face[i].setAttribute('opacity', f(o * 100) / 100); }); if (a > 0 && b < 1) conta3.setAttribute('d', fatiaLuz(t < CLAP ? lim((t - D - .7) / (CLAP - D - .7)) : (T * .16) % 1)); }
      // a tampa
      const tp = t - D, cai = lim(tp / CAI), v = lim((tp - SOBE) / .42); mostra(tampaG, tp > 0 && v < 1); if (tp > 0 && v < 1) { tr(tampaG, `translate(0 ${f(Y0() * (1 - cai * cai + v * v * (1.4 * v - .4)))}) rotate(${f(-5 * v)})`); const q = pend(t, D + CAI, 1, 17, 8); tr(tq, `translate(0 -120) scale(${esc(1 + .03 * q)} ${esc(1 - .05 * q)}) translate(0 120)`); }
      chuva(tp - SOBE - .27);
      // a claquete bate e a pipoca pula
      const bate = t < CLAP ? 0 : pulso(t, CLAP, CLAP + .1, CLAP + .2, CLAP + .5); if (cine) { M.barra.setAttribute('transform', `rotate(${f(-15 + 15 * bate)} -116 -50)`); const tb = t - CLAP - .1; M.P.forEach(({ q, x, y }, i) => { const j = tb > 0 && tb < .7 ? Math.abs(Math.sin(tb / .7 * 3.1416)) * (26 + i * 7 % 30) : 0; tr(q, `translate(${x} ${f(y - j)}) rotate(${f(j * (i % 2 ? 1 : -1))})`); }); }
      mostra(corC, t >= TF);
      // no cinema o plano abre um pouco: no celular, para o alto do bolo não encostar na frase; no computador, para a claquete ficar abaixo do menu
      const cabe = pc ? Math.min(1, (-B.t - 66 / B.s) / 566) : .89, e = 1 - (1 - cabe) * halo, Z = Z0 - .25; tr(tudoMesa, `scale(${esc(e)})`);
      mostra(noite, t > Z); mostra(estrelas, t > Z); mostra(noTitulo, pc); const linha = B.m + 6;
      if (t > Z) {
        const MORDE = [G.MORDE + A];
        const sm = ass(t - Z - .1, 7, .8); tr(C.mar, `translate(0 ${f(linha + (1 - sm) * 90)})`); if (C.pon) { const sp = ass(t - Z - .15, 6, .78); tr(C.pon, `translate(-462 ${f(linha + (1 - sp) * 400)})`); C.brilho.forEach((q, i) => q.setAttribute('opacity', f(100 * (.62 + .38 * Math.sin(T * 1.7 + i * 2.1))) / 100)); } { luaA.forEach((q, i) => tr(q, `rotate(${f((i % 2 ? -2 : 2) * T)}) scale(${esc(ass(t - Z0 - .25 - .1 * (2 - i), 4.4, .75) * (pc ? 1 : .8) * (1 + .02 * Math.sin(T - i)))})`)); } mostra(C.barco, pc); tr(C.jan, `translate(${f(-600 + 16 * Math.sin(T * .3) + (1 - sm) * -120)} ${f(linha - 26 + 2 * Math.sin(T * 1.6))}) rotate(${f(2 * Math.sin(T * 1.3))})`); C.ondasM.forEach((q, i) => tr(q, `translate(${f(9 * Math.sin(T * 1.1 + i * 2))} 0)`)); const smo = ass(t - Z - .2, 6.5, .7); tr(C.mo, `translate(0 ${f(linha + (1 - smo) * 340)})`);
        C.casas.forEach(({ q, x }, i) => { const u = ass(t - Z - .4 - i * .09, 9, .5), pula = MORDE.reduce((a, m) => a + Math.max(0, pend(t, m + .12 + i * .06, 34, 9, 3.2)), 0); tr(q, `translate(${x} ${f(linha + (1 - u) * 360 - pula)})`); }); C.cocos.forEach(({ q, x, cp, h }, i) => { const u = ass(t - Z - .75 - i * .12, 9, .5); tr(q, `translate(${x} ${f(linha + (1 - u) * 380)}) rotate(${f(1.4 * Math.sin(T * 1.1 + i * 1.7))})`); tr(cp, `translate(48 ${-h}) rotate(${f(4 * Math.sin(T * 1.5 + i * 2))})`); });
      }
      // o sol do começo vira o fundo claro de cada tema e, à noite, a lua
      const S1 = pc ? [-212, -338, 1] : [236, -318, 1], S2 = pc ? [0, -322 * cabe, 1.72 * cabe] : [0, -286, 1.2], S4 = pc ? [...LUA, .56] : [272, -622, .44]; if (t > D + CAI) { const a = S1.map((q, i) => entre(entre(q, S2[i], halo), S4[i], z)); tr(sol, `translate(${f(a[0])} ${f(a[1])}) scale(${esc(a[2])})`); tr(luaG, `translate(${f(a[0])} ${f(a[1])})`); }
      // a cidade prova: cada um pega o seu da mesa
      mostra(gente, t > G.CHEGA + A); const u = G.render(t - A, T, { fatia: HIST.FATIA[+pc], salgado: HIST.SAL[+pc], cafe: HIST.CAFE[+pc], dx: pc ? -36 : 0, dz: pc ? 0 : 28, e });
      jf.abre(u[0] > 0 ? 'M-60 -400H400V400H-60V40C-44 30 -42 4 -58 -8C-40 -22 -38 -46 -56 -58C-42 -72 -46 -96 -60 -104Z' : 'M-400 -400H400V400H-400Z'); mostra(daFrente, u[1] <= 0); mostra(cafS, t > HIST.TK && u[2] <= 0); if (u[2] > 0) mostra(caf, false);
    },
  };
}
