// Terceiro momento da abertura da Home: "E a cidade sai para provar." (Wilker, 25/12: "quero melhorar o roteiro das animações").
// Davi, Zila e a Eline chegam por trás da mesa, cada um pega um item do combo e prova: o doce no garfo, o salgado na mão, a bebida no canudo.
// Braços, copo e comida ficam do lado deles, atrás da borda da mesa; só o que salta da mesa para a mão passa na frente.
Object.assign(ROUPA, { malhaDavi: malha('amarelo', 'laranja'), malhaZila: malha('ciano', 'creme') });
Object.assign(ELENCO, {
  // Davi: vinte e muitos, cachos altos, óculos azuis
  davi: { roupa: 'malhaDavi', porte: 1.04, tez: 'espresso', homem: 1, macio: 1, pesc: 4, corado: 1, batom: ['#5E2416', '#9A5440'], cabelo: topoCacheado(FIO.preto), oculos: armacao('ciano', { rx: 46, ry: 43, w: 8 }), osso: OSSO.largo, manga: { cor: 'amarelo', barra: 'laranja' },
    molde: { y: [-234, -56, 2, 74, 120, 204], x: [1, 1.01, 1.04, 1.09, 1.1, 1.06] }, olho: { w: 54, h: 28, incl: 2, dobra: 6, traco: 7, arco: [.84, 1, .84], ri: 'arco', cor: '#3A1307', fundo: .74 }, a2: [-3, 0], nariz: ['largo', .94], boca: ['aberta', .84, .68, -6], sobr: { a: [[30, -46], [6, -56], [-20, -55], [-43, -42]], b: [[-18, -47], [2, -56], [16, -55], [28, -44]], w: 15 } },
  // Zila: sessenta e poucos, coque prateado, olho vivo
  zila: { roupa: 'malhaZila', porte: 1, tez: 'canela', macio: 1, encova: 1, pesc: -2, corado: 1.4, batom: ['#A5262C', '#DB4B45'], cabelo: coque(FIO.prata), osso: OSSO.cheio, manga: { cor: 'ciano', barra: 'creme' },
    molde: { y: [-236, -56, 3, 74, 120, 196], x: [1, 1.02, 1.05, 1.1, 1.08, 1] }, olho: { w: 58, h: 28, incl: 0, dobra: 7, pesado: 1, traco: 8, cil: 1, arco: [.86, 1, .74], ri: 'arco', cor: '#4A2410', fundo: .72 }, a2: [-2, 0], nariz: ['gota', 1], boca: ['aberta', .74, .66, -6], sobr: { a: [[30, -35], [4, -45], [-24, -45], [-44, -34]], b: [[-18, -36], [2, -45], [18, -43], [29, -34]], w: 12, cor: '#E4D3BF' }, marcas: ELENCO.prateada.marcas },
});
async function provam(g, salto, cede) {
  const K = .46, KE = .47, /* a mesma medida dos dois: cabeça, ombro e mão iguais (25/12) */ DV = [-226, -334], ZI = [0, -352], EL = [224, -344], TC = [12.6, 12.85, 13.1], TG = [13.45, 13.75, 14.05], TB = [14.45, 14.8, 14.95], RI = 15.85, SK = .52;
  await cede(); const zila = pessoa(g, 'zila', { x: ZI[0], y: ZI[1], k: K }); await cede(); const davi = pessoa(g, 'davi', { x: DV[0], y: DV[1], k: K }); await cede(); const eline = atrizEline(g, { k: KE, roupa: ['bufante', 'magenta'], cabelo: 'coque' });
  naEscala(KE * .78125, () => brinco(eline.P, 'leque', ['ciano']));
  const boca = p => { const [x, y] = p.p.W(57, 124), q = G1(p.extra, { transform: `translate(${f(x)} ${f(y)})` }), o = G1(q), h = G1(q); bocaO(o, p.e.batom, .62); bocaFecha(h, p.e.batom, p.p.P, .8); return { o, h }; }, bD = boca(davi), bZ = boca(zila);
  const cinema = q => { V(q, 'M-34 24L-38 -20L34 -26L36 22Z', 'marrom', [6, -5], .8); forma(recorte(q, 'M-34 24L-38 -20L34 -26L36 22Z'), 'M-40 -2L40 -8V4L-40 9Z', 'creme'); V(q, 'M-40 -16C-42 -34 -28 -36 -14 -35L32 -40C42 -38 40 -26 34 -22L14 -20C10 -10 2 -10 -2 -19Z', 'amarelo', [-4, -5], .8); };
  // as mãos: Davi com o garfo, Zila com a coxinha, a Eline com o café gelado (o braço dela vem da direita; o copo não sai espelhado)
  await cede(); const mD = G1(g); let naponta, garfoG; segura(mD, davi.e, 0, 0, q => { garfoG = G1(q, { transform: 'translate(8 -8) rotate(-29)' }); garfo(garfoG); naponta = G1(garfoG, { transform: 'translate(0 -160) rotate(29)' }); cinema(naponta); }, { gesto: 'pinca', ate: 96 });
  await cede(); const mZ = G1(g); let inteira, mordida; segura(mZ, zila.e, 0, 0, q => { const c = G1(q, { transform: 'translate(16 -26) rotate(12)' }); inteira = G1(c); coxinha(inteira, 0, 84, 1.02); mordida = G1(c); coxinha(mordida, 0, 84, 1.02, true); }, { gesto: 'pinca', k: .94, rot: 2, unha: 'laranja', ate: 100, w: .92 });
  await cede(); const mE = G1(g); let copoE, gelo; segura(mE, { tez: 'eline', manga: { cor: 'magenta' } }, 0, 0, q => { copoE = G1(q, { transform: `translate(0 104) scale(${-SK / K} ${SK / K})` }); gelo = cafeGelado(copoE); }, { alto: 1, unha: 'magenta', ate: 110, w: .92 });
  await cede(); const vD = G1(salto), vZ = G1(salto), vE = G1(salto); cinema(G1(vD)); coxinha(G1(vZ), 0, 84, 1.02); cafeGelado(G1(vE));
  const poe = (n, x, y, v, a) => tr(n, `translate(${f(x)} ${f(y)}) scale(${f(v * K * 100) / 100} ${K}) rotate(${f(a)})`), pulo = (n, u, a, b, alto) => { mostra(n, u > 0 && u < 1); if (u > 0 && u < 1) tr(n, `translate(${f(entre(a[0], b[0], u))} ${f(entre(a[1], b[1], u) - alto * 4 * u * (1 - u))}) rotate(${f(entre(a[3] || 0, b[3] || 0, u))}) scale(${esc(entre(a[2], b[2], u))})`); };
  const mao = (x, y, k, a, e) => [x / e, y / e, k / e, a]; // o combo está na mesa, que no celular encolhe um pouco (`e`); as mãos, não
  return {
    MORDE: TB[0], CHEGA: TC[0],
    // devolve quanto cada item já saiu da mesa: [doce, salgado, bebida]
    render(t, T, { fatia, salgado, cafe, dx = 0, dz = 0, e = 1 }) {
      tr(g, `translate(${dx} 0)`); // no computador os três chegam mais para a esquerda, para a Eline aparecer inteira; no celular a Zila fica mais baixa (`dz`), para o coque não encostar na frase
      const c = TC.map((a, i) => ass(t - a, 7.4, .74)), m = TC.map(a => ass(t - a - .28, 7, .78)), u = TG.map(a => lim((t - a) / .4)), ar = i => 2 * Math.sin(T * 1.9 + i * 2), fim = t > 16.9, cc = fim ? T % 13 : 0;
      const leva = [0, 1, 2].map(i => suaviza((t - TG[i] - .44) / .38)), volta = [suaviza((t - TB[0] - .12) / .5), suaviza((t - TB[1] - .2) / .5), 0], L = leva.map((v, i) => v * (1 - volta[i])), mast = i => pulso(t, TB[i] + .1, TB[i] + .22, RI - .25, RI - .05), ri = i => (t > RI + .12 * i && t < RI + 1.7) || (fim && cc > 3 + 2.4 * i && cc < 4.8 + 2.4 * i), olha = TG.map(a => pulso(t, a - .3, a - .1, a + .4, a + .6));
      // Davi e o garfo
      const mo = [-166 + 26 * (1 - L[0]) * -.4, entre(-122, -208, L[0]) + 330 * (1 - m[0]) + ar(0) * .5]; poe(mD, mo[0], mo[1], 1, entre(9, 0, L[0]) + 1.2 * Math.sin(T * 1.2)); mostra(naponta, u[0] >= 1 && t < TB[0]);
      const rD = ri(0), xD = t > TB[0] - .3 && t < TB[0] + .08, hD = !xD && t >= TB[0] + .08 && t < RI, mj = Math.sin(t * 9.4);
      davi.lugar(DV[0], DV[1] + 460 * (1 - c[0])); davi.vivo((T + 1.1) % 6.1, { cab: 5 * olha[0] - 3 * L[0] + 1.6 * mast(0) * mj + 1.3 * Math.sin(T * 1.1) - (rD ? 4 - 2 * Math.sin(T * 7) : 0), dy: ar(0) - 5 * olha[0], rot: 2 * L[0] + 3 * pend(t, TC[0] + .3, 1, 8, 4), ri: rD && !hD && !xD ? 1 : 0, olho: hD ? 'fechado' : undefined, ir: [5 + 3 * olha[0], 9 * olha[0] + 4 * L[0]], so: -7 * olha[0] - 5 * mast(0), solto: 2 * pend(t, TC[0] + .3, 1, 9, 3) }, 1.4, 4.6);
      mostra(bD.o, xD); mostra(bD.h, hD); if (xD || hD) { mostra(davi.p.boca, false); mostra(davi.p.riso, false); } tr(bD.h, `translate(${f(3 * mj)} ${f(2.4 * Math.abs(mj))})`);
      // Zila e a coxinha
      const mz = [entre(44, 6, L[1]), entre(-140, -228, L[1]) + dz + 330 * (1 - m[1]) + ar(1) * .5]; poe(mZ, mz[0], mz[1], 1, entre(4, 0, L[1]) + 1.2 * Math.sin(T * 1.3 + 1)); mostra(inteira, u[1] >= 1 && t < TB[1]); mostra(mordida, u[1] >= 1 && t >= TB[1]);
      const rZ = ri(1), xZ = t > TB[1] - .3 && t < TB[1] + .12, hZ = !xZ && t >= TB[1] + .12 && t < RI + .12, mz1 = Math.sin(t * 8.6 + 1);
      zila.lugar(ZI[0], ZI[1] + dz + 460 * (1 - c[1])); zila.vivo((T + 3) % 7.1, { cab: 5 * olha[1] + 2 * L[1] + 1.5 * mast(1) * mz1 + 1.4 * Math.sin(T * .9 + 2) - (rZ ? 4 - 2 * Math.sin(T * 6.4 + 1) : 0), dy: ar(1) - 5 * olha[1], rot: 1.6 * L[1], ri: rZ && !hZ && !xZ ? 1 : 0, olho: hZ ? 'fechado' : undefined, ir: [4 + 3 * olha[1], 9 * olha[1] + 3 * L[1]], so: -7 * olha[1] - 5 * mast(1), solto: 1.6 * Math.sin(T * 1.3) }, 2.2, 5.4);
      mostra(bZ.o, xZ); mostra(bZ.h, hZ); if (xZ || hZ) { mostra(zila.p.boca, false); mostra(zila.p.riso, false); } tr(bZ.h, `translate(${f(3 * mz1)} ${f(2.4 * Math.abs(mz1))})`);
      // a Eline e o café gelado: bebe de olhos fechados e o nível desce
      const bebe = pulso(t, TB[2], TB[2] + .15, TB[2] + .8, TB[2] + .95), Le = leva[2] * (1 - suaviza((t - TB[2] - .95) / .5)), ce = [entre(EL[0] - 80, EL[0] - 73, Le), entre(-92, EL[1] + 203, Le) + 330 * (1 - m[2]) + ar(2) * .5]; poe(mE, ce[0], ce[1] - 104 * K, -1, -1.2 * Math.sin(T * 1.2) * (1 - Le)); mostra(copoE, u[2] >= 1); gelo.nivel(1 - .55 * suaviza((t - TB[2]) / .9));
      const rE = t > 16.5 && T % 9 > 7.2 /* parada, ela descansa no Sorriso 2 e ri de vez em quando (29/12) */; eline.lugar(EL[0], EL[1] + 460 * (1 - c[2])); eline.vivo((T + 2) % 6.7, { cab: -4 * olha[2] - 3 * Le + 1.2 * Math.sin(T * 1.1 + 1), dy: 1.4 * ar(2) - 6 * olha[2], rot: -1.2 * Le, fecha: Math.max(bebe, 0), sorri: .35 + .5 * bebe, qual: rE ? 'riso' : '', ir: [-9 - 3 * olha[2], 11 * olha[2] + 5 * Le * (1 - bebe)], so: 7 * olha[2] + 4 * rE, solto: 1.6 * Math.sin(T * 1.4) }, 1.2, 5);
      // o que salta da mesa para a mão
      pulo(vD, u[0], [fatia[0] - 78, fatia[1] - 62, .84], mao(mo[0] - 32 + dx, mo[1] - 68, K, 0, e), 70); pulo(vZ, u[1], [salgado[0], salgado[1] - 74, .62], mao(mz[0] + 7 + dx, mz[1] - 12, K * .96, 14, e), 80); pulo(vE, u[2], [cafe[0], cafe[1], cafe[2]], mao(ce[0] + dx, ce[1], SK, 0, e), 60);
      return u;
    },
  };
}
